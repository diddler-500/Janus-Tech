(()=>{var Rh=0,$o=1,Ch=2;var kl=1,Ph=2,_n=3,cn=0,Et=1,Bt=2;var On=0,Ui=1,ec=2,tc=3,nc=4,Nh=5,ii=100,Lh=101,Ih=102,ic=103,sc=104,Dh=200,Oh=201,Uh=202,zh=203,Ea=204,Ta=205,Fh=206,kh=207,Bh=208,Gh=209,Hh=210,Vh=211,Wh=212,qh=213,Xh=214,jh=0,Yh=1,Kh=2,rr=3,Zh=4,Jh=5,Qh=6,$h=7,Bl=0,eu=1,tu=2,Un=0,nu=1,iu=2,su=3,Es=4,ru=5,au=6,rc="attached",ou="detached",Gl=300,ki=301,Bi=302,Ra=303,Ca=304,Lr=306,ci=1e3,Gt=1001,gs=1002,pt=1003,ar=1004;var us=1005;var Nt=1006,co=1007;var Fn=1008;var zn=1009,cu=1010,lu=1011,lo=1012,Hl=1013,In=1014,xn=1015,bs=1016,Vl=1017,Wl=1018,ri=1020,hu=1021,jt=1023,uu=1024,du=1025,ai=1026,Gi=1027,fu=1028,ql=1029,pu=1030,Xl=1031,jl=1033,jr=33776,Yr=33777,Kr=33778,Zr=33779,ac=35840,oc=35841,cc=35842,lc=35843,Yl=36196,hc=37492,uc=37496,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,bc=37813,_c=37814,xc=37815,yc=37816,vc=37817,Mc=37818,Sc=37819,Ac=37820,wc=37821,Jr=36492,Ec=36494,Tc=36495,mu=36283,Rc=36284,Cc=36285,Pc=36286;var Hi=2300,li=2301,Qr=2302,Nc=2400,Lc=2401,Ic=2402,gu=2500;var Kl=0,Ir=1,Ts=2,Zl=3e3,oi=3001,bu=3200,_u=3201,Jl=0,xu=1,Yt="",ct="srgb",mt="srgb-linear",ho="display-p3",Dr="display-p3-linear",or="linear",rt="srgb",cr="rec709",lr="p3";var gi=7680;var Dc=519,yu=512,vu=513,Mu=514,Ql=515,Su=516,Au=517,wu=518,Eu=519,Pa=35044;var Oc="300 es",Na=1035,yn=2e3,hr=2001,kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uc=1234567,ds=Math.PI/180,Vi=180/Math.PI;function sn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[s&255]+St[s>>8&255]+St[s>>16&255]+St[s>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function uo(s,e){return(s%e+e)%e}function Tu(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ru(s,e,t){return s!==e?(t-s)/(e-s):0}function fs(s,e,t){return(1-t)*s+t*e}function Cu(s,e,t,n){return fs(s,e,1-Math.exp(-t*n))}function Pu(s,e=1){return e-Math.abs(uo(s,e*2)-e)}function Nu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Lu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Iu(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Du(s,e){return s+Math.random()*(e-s)}function Ou(s){return s*(.5-Math.random())}function Uu(s){s!==void 0&&(Uc=s);let e=Uc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zu(s){return s*ds}function Fu(s){return s*Vi}function La(s){return(s&s-1)===0&&s!==0}function ku(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ur(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bu(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*h,c*d,o*l);break;case"YZY":s.set(c*d,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*d,o*u,o*l);break;case"XZX":s.set(o*u,c*g,c*m,o*l);break;case"YXY":s.set(c*m,o*u,c*g,o*l);break;case"ZYZ":s.set(c*g,c*m,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function on(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ji={DEG2RAD:ds,RAD2DEG:Vi,generateUUID:sn,clamp:wt,euclideanModulo:uo,mapLinear:Tu,inverseLerp:Ru,lerp:fs,damp:Cu,pingpong:Pu,smoothstep:Nu,smootherstep:Lu,randInt:Iu,randFloat:Du,randFloatSpread:Ou,seededRandom:Uu,degToRad:zu,radToDeg:Fu,isPowerOfTwo:La,ceilPowerOfTwo:ku,floorPowerOfTwo:ur,setQuaternionFromProperEuler:Bu,normalize:nt,denormalize:on},je=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],m=n[5],g=n[8],b=i[0],p=i[3],f=i[6],x=i[1],_=i[4],A=i[7],C=i[2],T=i[5],M=i[8];return r[0]=a*b+o*x+c*C,r[3]=a*p+o*_+c*T,r[6]=a*f+o*A+c*M,r[1]=l*b+u*x+h*C,r[4]=l*p+u*_+h*T,r[7]=l*f+u*A+h*M,r[2]=d*b+m*x+g*C,r[5]=d*p+m*_+g*T,r[8]=d*f+m*A+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,m=l*r-a*c,g=t*h+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(i*l-u*n)*b,e[2]=(o*n-i*a)*b,e[3]=d*b,e[4]=(u*t-i*c)*b,e[5]=(i*r-o*t)*b,e[6]=m*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($r.makeScale(e,t)),this}rotate(e){return this.premultiply($r.makeRotation(-e)),this}translate(e,t){return this.premultiply($r.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$r=new Ve;function $l(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _s(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gu(){let s=_s("canvas");return s.style.display="block",s}var zc={};function ps(s){s in zc||(zc[s]=!0,console.warn(s))}var Fc=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),kc=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ns={[mt]:{transfer:or,primaries:cr,toReference:s=>s,fromReference:s=>s},[ct]:{transfer:rt,primaries:cr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Dr]:{transfer:or,primaries:lr,toReference:s=>s.applyMatrix3(kc),fromReference:s=>s.applyMatrix3(Fc)},[ho]:{transfer:rt,primaries:lr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(kc),fromReference:s=>s.applyMatrix3(Fc).convertLinearToSRGB()}},Hu=new Set([mt,Dr]),Je={enabled:!0,_workingColorSpace:mt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Hu.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Ns[e].toReference,i=Ns[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Ns[s].primaries},getTransfer:function(s){return s===Yt?or:Ns[s].transfer}};function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ea(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bi,dr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bi===void 0&&(bi=_s("canvas")),bi.width=e.width,bi.height=e.height;let n=bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=bi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vu=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=sn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ta(i[a].image)):r.push(ta(i[a]))}else r=ta(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ta(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wu=0,Tt=class s extends kn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Gt,i=Gt,r=Nt,a=Fn,o=jt,c=zn,l=s.DEFAULT_ANISOTROPY,u=Yt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=sn(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(ps("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===oi?ct:Yt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Gt:e.x=e.x<0?0:1;break;case gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Gt:e.y=e.y<0?0:1;break;case gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ps("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ct?oi:Zl}set encoding(e){ps("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===oi?ct:Yt}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Gl;Tt.DEFAULT_ANISOTROPY=1;var it=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],g=c[9],b=c[2],p=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,A=(m+1)/2,C=(f+1)/2,T=(u+d)/4,M=(h+b)/4,F=(g+p)/4;return _>A&&_>C?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=T/n,r=M/n):A>C?A<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(A),n=T/i,r=F/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=M/r,i=F/r),this.set(n,i,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-b)/x,this.z=(d-u)/x,this.w=Math.acos((l+m+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends kn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(ps("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===oi?ct:Yt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Tt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pt,this.minFilter=pt,this.wrapR=Gt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=class extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pt,this.minFilter=pt,this.wrapR=Gt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],m=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=b;return}if(h!==b||c!==d||l!==m||u!==g){let p=1-o,f=c*d+l*m+u*g+h*b,x=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let C=Math.sqrt(_),T=Math.atan2(C,f*x);p=Math.sin(p*T)/C,o=Math.sin(o*T)/C}let A=o*x;if(c=c*p+d*A,l=l*p+m*A,u=u*p+g*A,h=h*p+b*A,p===1-o){let C=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=C,l*=C,u*=C,h*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*m-l*d,e[t+1]=c*g+u*d+l*h-o*m,e[t+2]=l*g+u*m+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),d=c(n/2),m=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"YZX":this._x=d*u*h+l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h-d*m*g;break;case"XZY":this._x=d*u*h-l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-i)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(u-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(r+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(r-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return na.copy(this).projectOnVector(e),this.sub(na)}reflect(e){return this.sub(na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},na=new N,Bc=new rn,It=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$t):$t.fromBufferAttribute(r,a),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ls.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(e.matrixWorld),this.union(Ls)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Is.subVectors(this.max,ss),_i.subVectors(e.a,ss),xi.subVectors(e.b,ss),yi.subVectors(e.c,ss),Rn.subVectors(xi,_i),Cn.subVectors(yi,xi),Qn.subVectors(_i,yi);let t=[0,-Rn.z,Rn.y,0,-Cn.z,Cn.y,0,-Qn.z,Qn.y,Rn.z,0,-Rn.x,Cn.z,0,-Cn.x,Qn.z,0,-Qn.x,-Rn.y,Rn.x,0,-Cn.y,Cn.x,0,-Qn.y,Qn.x,0];return!ia(t,_i,xi,yi,Is)||(t=[1,0,0,0,1,0,0,0,1],!ia(t,_i,xi,yi,Is))?!1:(Ds.crossVectors(Rn,Cn),t=[Ds.x,Ds.y,Ds.z],ia(t,_i,xi,yi,Is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},dn=[new N,new N,new N,new N,new N,new N,new N,new N],$t=new N,Ls=new It,_i=new N,xi=new N,yi=new N,Rn=new N,Cn=new N,Qn=new N,ss=new N,Is=new N,Ds=new N,$n=new N;function ia(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){$n.fromArray(s,r);let o=i.x*Math.abs($n.x)+i.y*Math.abs($n.y)+i.z*Math.abs($n.z),c=e.dot($n),l=t.dot($n),u=n.dot($n);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var qu=new It,rs=new N,sa=new N,Ht=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);let t=rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(rs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(sa)),this.expandByPoint(rs.copy(e.center).sub(sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fn=new N,ra=new N,Os=new N,Pn=new N,aa=new N,Us=new N,oa=new N,Wi=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fn.copy(this.origin).addScaledVector(this.direction,t),fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ra.copy(e).add(t).multiplyScalar(.5),Os.copy(t).sub(e).normalize(),Pn.copy(this.origin).sub(ra);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Os),o=Pn.dot(this.direction),c=-Pn.dot(Os),l=Pn.lengthSq(),u=Math.abs(1-a*a),h,d,m,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let b=1/u;h*=b,d*=b,m=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ra).addScaledVector(Os,d),m}intersectSphere(e,t){fn.subVectors(e.center,this.origin);let n=fn.dot(this.direction),i=fn.dot(fn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,fn)!==null}intersectTriangle(e,t,n,i,r){aa.subVectors(t,e),Us.subVectors(n,e),oa.crossVectors(aa,Us);let a=this.direction.dot(oa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pn.subVectors(this.origin,e);let c=o*this.direction.dot(Us.crossVectors(Pn,Us));if(c<0)return null;let l=o*this.direction.dot(aa.cross(Pn));if(l<0||c+l>a)return null;let u=-o*Pn.dot(oa);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class s{constructor(e,t,n,i,r,a,o,c,l,u,h,d,m,g,b,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,h,d,m,g,b,p)}set(e,t,n,i,r,a,o,c,l,u,h,d,m,g,b,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=g,f[11]=b,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/vi.setFromMatrixColumn(e,0).length(),r=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,m=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,g=l*u,b=l*h;t[0]=d+b*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,g=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,m=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=g*l-m,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,m=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=g*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*h+g,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*c,m=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xu,e,ju)}lookAt(e,t,n){let i=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Nn.crossVectors(n,Ft),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Nn.crossVectors(n,Ft)),Nn.normalize(),zs.crossVectors(Ft,Nn),i[0]=Nn.x,i[4]=zs.x,i[8]=Ft.x,i[1]=Nn.y,i[5]=zs.y,i[9]=Ft.y,i[2]=Nn.z,i[6]=zs.z,i[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],m=n[13],g=n[2],b=n[6],p=n[10],f=n[14],x=n[3],_=n[7],A=n[11],C=n[15],T=i[0],M=i[4],F=i[8],y=i[12],E=i[1],I=i[5],q=i[9],re=i[13],P=i[2],D=i[6],V=i[10],$=i[14],K=i[3],j=i[7],J=i[11],ne=i[15];return r[0]=a*T+o*E+c*P+l*K,r[4]=a*M+o*I+c*D+l*j,r[8]=a*F+o*q+c*V+l*J,r[12]=a*y+o*re+c*$+l*ne,r[1]=u*T+h*E+d*P+m*K,r[5]=u*M+h*I+d*D+m*j,r[9]=u*F+h*q+d*V+m*J,r[13]=u*y+h*re+d*$+m*ne,r[2]=g*T+b*E+p*P+f*K,r[6]=g*M+b*I+p*D+f*j,r[10]=g*F+b*q+p*V+f*J,r[14]=g*y+b*re+p*$+f*ne,r[3]=x*T+_*E+A*P+C*K,r[7]=x*M+_*I+A*D+C*j,r[11]=x*F+_*q+A*V+C*J,r[15]=x*y+_*re+A*$+C*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],g=e[3],b=e[7],p=e[11],f=e[15];return g*(+r*c*h-i*l*h-r*o*d+n*l*d+i*o*m-n*c*m)+b*(+t*c*m-t*l*d+r*a*d-i*a*m+i*l*u-r*c*u)+p*(+t*l*h-t*o*m-r*a*h+n*a*m+r*o*u-n*l*u)+f*(-i*o*u-t*c*h+t*o*d+i*a*h-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],g=e[12],b=e[13],p=e[14],f=e[15],x=h*p*l-b*d*l+b*c*m-o*p*m-h*c*f+o*d*f,_=g*d*l-u*p*l-g*c*m+a*p*m+u*c*f-a*d*f,A=u*b*l-g*h*l+g*o*m-a*b*m-u*o*f+a*h*f,C=g*h*c-u*b*c-g*o*d+a*b*d+u*o*p-a*h*p,T=t*x+n*_+i*A+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/T;return e[0]=x*M,e[1]=(b*d*r-h*p*r-b*i*m+n*p*m+h*i*f-n*d*f)*M,e[2]=(o*p*r-b*c*r+b*i*l-n*p*l-o*i*f+n*c*f)*M,e[3]=(h*c*r-o*d*r-h*i*l+n*d*l+o*i*m-n*c*m)*M,e[4]=_*M,e[5]=(u*p*r-g*d*r+g*i*m-t*p*m-u*i*f+t*d*f)*M,e[6]=(g*c*r-a*p*r-g*i*l+t*p*l+a*i*f-t*c*f)*M,e[7]=(a*d*r-u*c*r+u*i*l-t*d*l-a*i*m+t*c*m)*M,e[8]=A*M,e[9]=(g*h*r-u*b*r-g*n*m+t*b*m+u*n*f-t*h*f)*M,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*f+t*o*f)*M,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*m-t*o*m)*M,e[12]=C*M,e[13]=(u*b*i-g*h*i+g*n*d-t*b*d-u*n*p+t*h*p)*M,e[14]=(g*o*i-a*b*i-g*n*c+t*b*c+a*n*p-t*o*p)*M,e[15]=(a*h*i-u*o*i+u*n*c-t*h*c-a*n*d+t*o*d)*M,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,m=r*u,g=r*h,b=a*u,p=a*h,f=o*h,x=c*l,_=c*u,A=c*h,C=n.x,T=n.y,M=n.z;return i[0]=(1-(b+f))*C,i[1]=(m+A)*C,i[2]=(g-_)*C,i[3]=0,i[4]=(m-A)*T,i[5]=(1-(d+f))*T,i[6]=(p+x)*T,i[7]=0,i[8]=(g+_)*M,i[9]=(p-x)*M,i[10]=(1-(d+b))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=vi.set(i[0],i[1],i[2]).length(),a=vi.set(i[4],i[5],i[6]).length(),o=vi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],en.copy(this);let l=1/r,u=1/a,h=1/o;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=u,en.elements[5]*=u,en.elements[6]*=u,en.elements[8]*=h,en.elements[9]*=h,en.elements[10]*=h,t.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=yn){let c=this.elements,l=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),m,g;if(o===yn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===hr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=yn){let c=this.elements,l=1/(t-e),u=1/(n-i),h=1/(a-r),d=(t+e)*l,m=(n+i)*u,g,b;if(o===yn)g=(a+r)*h,b=-2*h;else if(o===hr)g=r*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vi=new N,en=new We,Xu=new N(0,0,0),ju=new N(1,1,1),Nn=new N,zs=new N,Ft=new N,Gc=new We,Hc=new rn,mr=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yu=0,Vc=new N,Mi=new rn,pn=new We,Fs=new N,as=new N,Ku=new N,Zu=new rn,Wc=new N(1,0,0),qc=new N(0,1,0),Xc=new N(0,0,1),Ju={type:"added"},Qu={type:"removed"},lt=class s extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new mr,n=new rn,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new Ve}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.premultiply(Mi),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return Vc.copy(e).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fs.copy(e):Fs.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(as,Fs,this.up):pn.lookAt(Fs,as,this.up),this.quaternion.setFromRotationMatrix(pn),i&&(pn.extractRotation(i.matrixWorld),Mi.setFromRotationMatrix(pn),this.quaternion.premultiply(Mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Ju)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qu)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,Ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};lt.DEFAULT_UP=new N(0,1,0);lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new N,mn=new N,ca=new N,gn=new N,Si=new N,Ai=new N,jc=new N,la=new N,ha=new N,ua=new N,ks=!1,Ii=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),tn.subVectors(e,t),i.cross(tn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){tn.subVectors(i,t),mn.subVectors(n,t),ca.subVectors(e,t);let a=tn.dot(tn),o=tn.dot(mn),c=tn.dot(ca),l=mn.dot(mn),u=mn.dot(ca),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getUV(e,t,n,i,r,a,o,c){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),this.getInterpolation(e,t,n,i,r,a,o,c)}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gn.x),c.addScaledVector(a,gn.y),c.addScaledVector(o,gn.z),c)}static isFrontFacing(e,t,n,i){return tn.subVectors(n,t),mn.subVectors(e,t),tn.cross(mn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),tn.cross(mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Si.subVectors(i,n),Ai.subVectors(r,n),la.subVectors(e,n);let c=Si.dot(la),l=Ai.dot(la);if(c<=0&&l<=0)return t.copy(n);ha.subVectors(e,i);let u=Si.dot(ha),h=Ai.dot(ha);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Si,a);ua.subVectors(e,r);let m=Si.dot(ua),g=Ai.dot(ua);if(g>=0&&m<=g)return t.copy(r);let b=m*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ai,o);let p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return jc.subVectors(r,i),o=(h-u)/(h-u+(m-g)),t.copy(i).addScaledVector(jc,o);let f=1/(p+b+d);return a=b*f,o=d*f,t.copy(n).addScaledVector(Si,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function da(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=uo(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=da(a,r,e+1/3),this.g=da(a,r,e),this.b=da(a,r,e-1/3)}return Je.toWorkingColorSpace(this,i),this}setStyle(e,t=ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=eh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return Je.fromWorkingColorSpace(At.copy(this),e),Math.round(wt(At.r*255,0,255))*65536+Math.round(wt(At.g*255,0,255))*256+Math.round(wt(At.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(At.copy(this),t);let n=At.r,i=At.g,r=At.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=ct){Je.fromWorkingColorSpace(At.copy(this),e);let t=At.r,n=At.g,i=At.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Bs);let n=fs(Ln.h,Bs.h,t),i=fs(Ln.s,Bs.s,t),r=fs(Ln.l,Bs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new Pe;Pe.NAMES=eh;var $u=0,Vt=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=sn(),this.name="",this.type="Material",this.blending=Ui,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Ta,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ea&&(n.blendSrc=this.blendSrc),this.blendDst!==Ta&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ot=class extends Vt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ft=new N,Gs=new je,at=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gs.fromBufferAttribute(this,t),Gs.applyMatrix3(e),this.setXY(t,Gs.x,Gs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pa&&(e.usage=this.usage),e}};var br=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _r=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Kt=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}};var ed=0,Xt=new We,fa=new lt,wi=new N,kt=new It,os=new It,vt=new N,Ut=class s extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($l(e)?_r:br)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,n){return Xt.makeTranslation(e,t,n),this.applyMatrix4(Xt),this}scale(e,t,n){return Xt.makeScale(e,t,n),this.applyMatrix4(Xt),this}lookAt(e){return fa.lookAt(e),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Kt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];kt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];os.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(kt.min,os.min),kt.expandByPoint(vt),vt.addVectors(kt.max,os.max),kt.expandByPoint(vt)):(kt.expandByPoint(os.min),kt.expandByPoint(os.max))}kt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)vt.fromBufferAttribute(o,l),c&&(wi.fromBufferAttribute(e,l),vt.add(wi)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],u=[];for(let E=0;E<o;E++)l[E]=new N,u[E]=new N;let h=new N,d=new N,m=new N,g=new je,b=new je,p=new je,f=new N,x=new N;function _(E,I,q){h.fromArray(i,E*3),d.fromArray(i,I*3),m.fromArray(i,q*3),g.fromArray(a,E*2),b.fromArray(a,I*2),p.fromArray(a,q*2),d.sub(h),m.sub(h),b.sub(g),p.sub(g);let re=1/(b.x*p.y-p.x*b.y);isFinite(re)&&(f.copy(d).multiplyScalar(p.y).addScaledVector(m,-b.y).multiplyScalar(re),x.copy(m).multiplyScalar(b.x).addScaledVector(d,-p.x).multiplyScalar(re),l[E].add(f),l[I].add(f),l[q].add(f),u[E].add(x),u[I].add(x),u[q].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:n.length}]);for(let E=0,I=A.length;E<I;++E){let q=A[E],re=q.start,P=q.count;for(let D=re,V=re+P;D<V;D+=3)_(n[D+0],n[D+1],n[D+2])}let C=new N,T=new N,M=new N,F=new N;function y(E){M.fromArray(r,E*3),F.copy(M);let I=l[E];C.copy(I),C.sub(M.multiplyScalar(M.dot(I))).normalize(),T.crossVectors(F,I);let re=T.dot(u[E])<0?-1:1;c[E*4]=C.x,c[E*4+1]=C.y,c[E*4+2]=C.z,c[E*4+3]=re}for(let E=0,I=A.length;E<I;++E){let q=A[E],re=q.start,P=q.count;for(let D=re,V=re+P;D<V;D+=3)y(n[D+0]),y(n[D+1]),y(n[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new N,r=new N,a=new N,o=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),b=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),m=0,g=0;for(let b=0,p=c.length;b<p;b++){o.isInterleavedBufferAttribute?m=c[b]*o.data.stride+o.offset:m=c[b]*u;for(let f=0;f<u;f++)d[g++]=l[m++]}return new at(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=e(d,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yc=new We,ei=new Wi,Hs=new Ht,Kc=new N,Ei=new N,Ti=new N,Ri=new N,pa=new N,Vs=new N,Ws=new je,qs=new je,Xs=new je,Zc=new N,Jc=new N,Qc=new N,js=new N,Ys=new N,tt=class extends lt{constructor(e=new Ut,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Vs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(pa.fromBufferAttribute(h,e),a?Vs.addScaledVector(pa,u):Vs.addScaledVector(pa.sub(t),u))}t.add(Vs)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),ei.copy(e.ray).recast(e.near),!(Hs.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Hs,Kc)===null||ei.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&(Yc.copy(r).invert(),ei.copy(e.ray).applyMatrix4(Yc),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ei)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let p=d[g],f=a[p.materialIndex],x=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let A=x,C=_;A<C;A+=3){let T=o.getX(A),M=o.getX(A+1),F=o.getX(A+2);i=Ks(this,f,e,n,l,u,h,T,M,F),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let p=g,f=b;p<f;p+=3){let x=o.getX(p),_=o.getX(p+1),A=o.getX(p+2);i=Ks(this,a,e,n,l,u,h,x,_,A),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let p=d[g],f=a[p.materialIndex],x=Math.max(p.start,m.start),_=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let A=x,C=_;A<C;A+=3){let T=A,M=A+1,F=A+2;i=Ks(this,f,e,n,l,u,h,T,M,F),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let p=g,f=b;p<f;p+=3){let x=p,_=p+1,A=p+2;i=Ks(this,a,e,n,l,u,h,x,_,A),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function td(s,e,t,n,i,r,a,o){let c;if(e.side===Et?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===cn,o),c===null)return null;Ys.copy(o),Ys.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ys);return l<t.near||l>t.far?null:{distance:l,point:Ys.clone(),object:s}}function Ks(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Ei),s.getVertexPosition(c,Ti),s.getVertexPosition(l,Ri);let u=td(s,e,t,n,Ei,Ti,Ri,js);if(u){i&&(Ws.fromBufferAttribute(i,o),qs.fromBufferAttribute(i,c),Xs.fromBufferAttribute(i,l),u.uv=Ii.getInterpolation(js,Ei,Ti,Ri,Ws,qs,Xs,new je)),r&&(Ws.fromBufferAttribute(r,o),qs.fromBufferAttribute(r,c),Xs.fromBufferAttribute(r,l),u.uv1=Ii.getInterpolation(js,Ei,Ti,Ri,Ws,qs,Xs,new je),u.uv2=u.uv1),a&&(Zc.fromBufferAttribute(a,o),Jc.fromBufferAttribute(a,c),Qc.fromBufferAttribute(a,l),u.normal=Ii.getInterpolation(js,Ei,Ti,Ri,Zc,Jc,Qc,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new N,materialIndex:0};Ii.getNormal(Ei,Ti,Ri,h.normal),u.face=h}return u}var hi=class s extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2));function g(b,p,f,x,_,A,C,T,M,F,y){let E=A/M,I=C/F,q=A/2,re=C/2,P=T/2,D=M+1,V=F+1,$=0,K=0,j=new N;for(let J=0;J<V;J++){let ne=J*I-re;for(let ce=0;ce<D;ce++){let G=ce*E-q;j[b]=G*x,j[p]=ne*_,j[f]=P,l.push(j.x,j.y,j.z),j[b]=0,j[p]=0,j[f]=T>0?1:-1,u.push(j.x,j.y,j.z),h.push(ce/M),h.push(1-J/F),$+=1}}for(let J=0;J<F;J++)for(let ne=0;ne<M;ne++){let ce=d+ne+D*J,G=d+ne+D*(J+1),ee=d+(ne+1)+D*(J+1),ue=d+(ne+1)+D*J;c.push(ce,G,ue),c.push(G,ee,ue),K+=6}o.addGroup(m,K,y),m+=K,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Pt(s){let e={};for(let t=0;t<s.length;t++){let n=qi(s[t]);for(let i in n)e[i]=n[i]}return e}function nd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function th(s){return s.getRenderTarget()===null?s.outputColorSpace:Je.workingColorSpace}var id={clone:qi,merge:Pt},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Vt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=nd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xr=class extends lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=yn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},dt=class extends xr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vi*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ds*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ci=-90,Pi=1,Oa=class extends lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dt(Ci,Pi,e,t);i.layers=this.layers,this.add(i);let r=new dt(Ci,Pi,e,t);r.layers=this.layers,this.add(r);let a=new dt(Ci,Pi,e,t);a.layers=this.layers,this.add(a);let o=new dt(Ci,Pi,e,t);o.layers=this.layers,this.add(o);let c=new dt(Ci,Pi,e,t);c.layers=this.layers,this.add(c);let l=new dt(Ci,Pi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yr=class extends Tt{constructor(e,t,n,i,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ki,super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(ps("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===oi?ct:Yt),this.texture=new yr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hi(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:On});r.uniforms.tEquirect.value=t;let a=new tt(i,r),o=t.minFilter;return t.minFilter===Fn&&(t.minFilter=Nt),new Oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ma=new N,ad=new N,od=new Ve,nn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ma.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ma),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||od.getNormalMatrix(e),i=this.coplanarPoint(ma).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ti=new Ht,Zs=new N,xs=class{constructor(e=new nn,t=new nn,n=new nn,i=new nn,r=new nn,a=new nn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],u=i[5],h=i[6],d=i[7],m=i[8],g=i[9],b=i[10],p=i[11],f=i[12],x=i[13],_=i[14],A=i[15];if(n[0].setComponents(c-r,d-l,p-m,A-f).normalize(),n[1].setComponents(c+r,d+l,p+m,A+f).normalize(),n[2].setComponents(c+a,d+u,p+g,A+x).normalize(),n[3].setComponents(c-a,d-u,p-g,A-x).normalize(),n[4].setComponents(c-o,d-h,p-b,A-_).normalize(),t===yn)n[5].setComponents(c+o,d+h,p+b,A+_).normalize();else if(t===hr)n[5].setComponents(o,h,b,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(e){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Zs.x=i.normal.x>0?e.max.x:e.min.x,Zs.y=i.normal.y>0?e.max.y:e.min.y,Zs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nh(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function cd(s,e){let t=e.isWebGL2,n=new WeakMap;function i(l,u){let h=l.array,d=l.usage,m=h.byteLength,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,h,d),l.onUploadCallback();let b;if(h instanceof Float32Array)b=s.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)b=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else b=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)b=s.SHORT;else if(h instanceof Uint32Array)b=s.UNSIGNED_INT;else if(h instanceof Int32Array)b=s.INT;else if(h instanceof Int8Array)b=s.BYTE;else if(h instanceof Uint8Array)b=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)b=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:b,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,u,h){let d=u.array,m=u._updateRange,g=u.updateRanges;if(s.bindBuffer(h,l),m.count===-1&&g.length===0&&s.bufferSubData(h,0,d),g.length!==0){for(let b=0,p=g.length;b<p;b++){let f=g[b];t?s.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):s.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}u.clearUpdateRanges()}m.count!==-1&&(t?s.bufferSubData(h,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):s.bufferSubData(h,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);u&&(s.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);if(h===void 0)n.set(l,i(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,l,u),h.version=l.version}}return{get:a,remove:o,update:c}}var za=class s extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,d=t/c,m=[],g=[],b=[],p=[];for(let f=0;f<u;f++){let x=f*d-a;for(let _=0;_<l;_++){let A=_*h-r;g.push(A,-x,0),b.push(0,0,1),p.push(_/o),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let x=0;x<o;x++){let _=x+l*f,A=x+l*(f+1),C=x+1+l*(f+1),T=x+1+l*f;m.push(_,A,T),m.push(A,C,T)}this.setIndex(m),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(b,3)),this.setAttribute("uv",new Kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bd=`#ifdef USE_BATCHING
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
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Md=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ld=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dd=`vec3 transformedNormal = objectNormal;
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
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`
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
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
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
}`,Jd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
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
#endif`,lf=`struct PhysicalMaterial {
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
}`,hf=`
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ff=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,gf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yf=`#if defined( USE_POINTS_UV )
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
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Af=`#ifdef USE_MORPHNORMALS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ef=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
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
#endif`,If=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yf=`float getShadowMask() {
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
}`,Kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,Jf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,$f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,bp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,wp=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Np=`#define PHONG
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
}`,Lp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Dp=`#define STANDARD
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
}`,Op=`#define TOON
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
}`,Up=`#define TOON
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
}`,zp=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:ld,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:bd,batching_vertex:_d,begin_vertex:xd,beginnormal_vertex:yd,bsdfs:vd,iridescence_fragment:Md,bumpmap_pars_fragment:Sd,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:wd,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:Td,color_fragment:Rd,color_pars_fragment:Cd,color_pars_vertex:Pd,color_vertex:Nd,common:Ld,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Dd,displacementmap_pars_vertex:Od,displacementmap_vertex:Ud,emissivemap_fragment:zd,emissivemap_pars_fragment:Fd,colorspace_fragment:kd,colorspace_pars_fragment:Bd,envmap_fragment:Gd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Vd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:nf,envmap_vertex:qd,fog_vertex:Xd,fog_pars_vertex:jd,fog_fragment:Yd,fog_pars_fragment:Kd,gradientmap_pars_fragment:Zd,lightmap_fragment:Jd,lightmap_pars_fragment:Qd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:ef,lights_pars_begin:tf,lights_toon_fragment:sf,lights_toon_pars_fragment:rf,lights_phong_fragment:af,lights_phong_pars_fragment:of,lights_physical_fragment:cf,lights_physical_pars_fragment:lf,lights_fragment_begin:hf,lights_fragment_maps:uf,lights_fragment_end:df,logdepthbuf_fragment:ff,logdepthbuf_pars_fragment:pf,logdepthbuf_pars_vertex:mf,logdepthbuf_vertex:gf,map_fragment:bf,map_pars_fragment:_f,map_particle_fragment:xf,map_particle_pars_fragment:yf,metalnessmap_fragment:vf,metalnessmap_pars_fragment:Mf,morphcolor_vertex:Sf,morphnormal_vertex:Af,morphtarget_pars_vertex:wf,morphtarget_vertex:Ef,normal_fragment_begin:Tf,normal_fragment_maps:Rf,normal_pars_fragment:Cf,normal_pars_vertex:Pf,normal_vertex:Nf,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:If,clearcoat_normal_fragment_maps:Df,clearcoat_pars_fragment:Of,iridescence_pars_fragment:Uf,opaque_fragment:zf,packing:Ff,premultiplied_alpha_fragment:kf,project_vertex:Bf,dithering_fragment:Gf,dithering_pars_fragment:Hf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:qf,shadowmap_pars_vertex:Xf,shadowmap_vertex:jf,shadowmask_pars_fragment:Yf,skinbase_vertex:Kf,skinning_pars_vertex:Zf,skinning_vertex:Jf,skinnormal_vertex:Qf,specularmap_fragment:$f,specularmap_pars_fragment:ep,tonemapping_fragment:tp,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:ap,uv_vertex:op,worldpos_vertex:cp,background_vert:lp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:bp,distanceRGBA_frag:_p,equirect_vert:xp,equirect_frag:yp,linedashed_vert:vp,linedashed_frag:Mp,meshbasic_vert:Sp,meshbasic_frag:Ap,meshlambert_vert:wp,meshlambert_frag:Ep,meshmatcap_vert:Tp,meshmatcap_frag:Rp,meshnormal_vert:Cp,meshnormal_frag:Pp,meshphong_vert:Np,meshphong_frag:Lp,meshphysical_vert:Ip,meshphysical_frag:Dp,meshtoon_vert:Op,meshtoon_frag:Up,points_vert:zp,points_frag:Fp,shadow_vert:kp,shadow_frag:Bp,sprite_vert:Gp,sprite_frag:Hp},he={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},an={basic:{uniforms:Pt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Pt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Pt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Pt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Pt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Pt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Pt([he.points,he.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Pt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Pt([he.common,he.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Pt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Pt([he.sprite,he.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Pt([he.common,he.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Pt([he.lights,he.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};an.physical={uniforms:Pt([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Js={r:0,b:0,g:0};function Vp(s,e,t,n,i,r,a){let o=new Pe(0),c=r===!0?0:1,l,u,h=null,d=0,m=null;function g(p,f){let x=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?t:e).get(_)),_===null?b(o,c):_&&_.isColor&&(b(_,1),x=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Lr)?(u===void 0&&(u=new tt(new hi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:qi(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,u.material.toneMapped=Je.getTransfer(_.colorSpace)!==rt,(h!==_||d!==_.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,m=s.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new tt(new za(2,2),new Mn({name:"BackgroundMaterial",uniforms:qi(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=Je.getTransfer(_.colorSpace)!==rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,m=s.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function b(p,f){p.getRGB(Js,th(s)),n.buffers.color.setClear(Js.r,Js.g,Js.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(p,f=1){o.set(p),c=f,b(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,b(o,c)},render:g}}function Wp(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=p(null),l=c,u=!1;function h(P,D,V,$,K){let j=!1;if(a){let J=b($,V,D);l!==J&&(l=J,m(l.object)),j=f(P,$,V,K),j&&x(P,$,V,K)}else{let J=D.wireframe===!0;(l.geometry!==$.id||l.program!==V.id||l.wireframe!==J)&&(l.geometry=$.id,l.program=V.id,l.wireframe=J,j=!0)}K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(j||u)&&(u=!1,F(P,D,V,$),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(P){return n.isWebGL2?s.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?s.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function b(P,D,V){let $=V.wireframe===!0,K=o[P.id];K===void 0&&(K={},o[P.id]=K);let j=K[D.id];j===void 0&&(j={},K[D.id]=j);let J=j[$];return J===void 0&&(J=p(d()),j[$]=J),J}function p(P){let D=[],V=[],$=[];for(let K=0;K<i;K++)D[K]=0,V[K]=0,$[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:$,object:P,attributes:{},index:null}}function f(P,D,V,$){let K=l.attributes,j=D.attributes,J=0,ne=V.getAttributes();for(let ce in ne)if(ne[ce].location>=0){let ee=K[ce],ue=j[ce];if(ue===void 0&&(ce==="instanceMatrix"&&P.instanceMatrix&&(ue=P.instanceMatrix),ce==="instanceColor"&&P.instanceColor&&(ue=P.instanceColor)),ee===void 0||ee.attribute!==ue||ue&&ee.data!==ue.data)return!0;J++}return l.attributesNum!==J||l.index!==$}function x(P,D,V,$){let K={},j=D.attributes,J=0,ne=V.getAttributes();for(let ce in ne)if(ne[ce].location>=0){let ee=j[ce];ee===void 0&&(ce==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),ce==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));let ue={};ue.attribute=ee,ee&&ee.data&&(ue.data=ee.data),K[ce]=ue,J++}l.attributes=K,l.attributesNum=J,l.index=$}function _(){let P=l.newAttributes;for(let D=0,V=P.length;D<V;D++)P[D]=0}function A(P){C(P,0)}function C(P,D){let V=l.newAttributes,$=l.enabledAttributes,K=l.attributeDivisors;V[P]=1,$[P]===0&&(s.enableVertexAttribArray(P),$[P]=1),K[P]!==D&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,D),K[P]=D)}function T(){let P=l.newAttributes,D=l.enabledAttributes;for(let V=0,$=D.length;V<$;V++)D[V]!==P[V]&&(s.disableVertexAttribArray(V),D[V]=0)}function M(P,D,V,$,K,j,J){J===!0?s.vertexAttribIPointer(P,D,V,K,j):s.vertexAttribPointer(P,D,V,$,K,j)}function F(P,D,V,$){if(n.isWebGL2===!1&&(P.isInstancedMesh||$.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let K=$.attributes,j=V.getAttributes(),J=D.defaultAttributeValues;for(let ne in j){let ce=j[ne];if(ce.location>=0){let G=K[ne];if(G===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let ee=G.normalized,ue=G.itemSize,ye=t.get(G);if(ye===void 0)continue;let pe=ye.buffer,Te=ye.type,Ne=ye.bytesPerElement,Se=n.isWebGL2===!0&&(Te===s.INT||Te===s.UNSIGNED_INT||G.gpuType===Hl);if(G.isInterleavedBufferAttribute){let Oe=G.data,O=Oe.stride,Ze=G.offset;if(Oe.isInstancedInterleavedBuffer){for(let me=0;me<ce.locationSize;me++)C(ce.location+me,Oe.meshPerAttribute);P.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let me=0;me<ce.locationSize;me++)A(ce.location+me);s.bindBuffer(s.ARRAY_BUFFER,pe);for(let me=0;me<ce.locationSize;me++)M(ce.location+me,ue/ce.locationSize,Te,ee,O*Ne,(Ze+ue/ce.locationSize*me)*Ne,Se)}else{if(G.isInstancedBufferAttribute){for(let Oe=0;Oe<ce.locationSize;Oe++)C(ce.location+Oe,G.meshPerAttribute);P.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Oe=0;Oe<ce.locationSize;Oe++)A(ce.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,pe);for(let Oe=0;Oe<ce.locationSize;Oe++)M(ce.location+Oe,ue/ce.locationSize,Te,ee,ue*Ne,ue/ce.locationSize*Oe*Ne,Se)}}else if(J!==void 0){let ee=J[ne];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(ce.location,ee);break;case 3:s.vertexAttrib3fv(ce.location,ee);break;case 4:s.vertexAttrib4fv(ce.location,ee);break;default:s.vertexAttrib1fv(ce.location,ee)}}}}T()}function y(){q();for(let P in o){let D=o[P];for(let V in D){let $=D[V];for(let K in $)g($[K].object),delete $[K];delete D[V]}delete o[P]}}function E(P){if(o[P.id]===void 0)return;let D=o[P.id];for(let V in D){let $=D[V];for(let K in $)g($[K].object),delete $[K];delete D[V]}delete o[P.id]}function I(P){for(let D in o){let V=o[D];if(V[P.id]===void 0)continue;let $=V[P.id];for(let K in $)g($[K].object),delete $[K];delete V[P.id]}}function q(){re(),u=!0,l!==c&&(l=c,m(l.object))}function re(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:q,resetDefaultState:re,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:A,disableUnusedAttributes:T}}function qp(s,e,t,n){let i=n.isWebGL2,r;function a(u){r=u}function o(u,h){s.drawArrays(r,u,h),t.update(h,r,1)}function c(u,h,d){if(d===0)return;let m,g;if(i)m=s,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,u,h,d),t.update(h,r,d)}function l(u,h,d){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{m.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let b=0;b<d;b++)g+=h[b];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Xp(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),b=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,A=a||e.has("OES_texture_float"),C=_&&A,T=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:b,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:A,floatVertexTextures:C,maxSamples:T}}function jp(s){let e=this,t=null,n=0,i=!1,r=!1,a=new nn,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||i;return i=d,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,b=h.clipIntersection,p=h.clipShadows,f=s.get(h);if(!i||g===null||g.length===0||r&&!p)r?u(null):l();else{let x=r?0:n,_=x*4,A=f.clippingState||null;c.value=A,A=u(g,d,_,m);for(let C=0;C!==_;++C)A[C]=t[C];f.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,m,g){let b=h!==null?h.length:0,p=null;if(b!==0){if(p=c.value,g!==!0||p===null){let f=m+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,A=m;_!==b;++_,A+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(p,A),p[A+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}function Yp(s){let e=new WeakMap;function t(a,o){return o===Ra?a.mapping=ki:o===Ca&&(a.mapping=Bi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ra||o===Ca)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ua(c.height/2);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xi=class extends xr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Di=4,$c=[.125,.215,.35,.446,.526,.582],si=20,ga=new Xi,el=new Pe,ba=null,_a=0,xa=0,ni=(1+Math.sqrt(5))/2,Ni=1/ni,tl=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,ni,Ni),new N(0,ni,-Ni),new N(Ni,0,ni),new N(-Ni,0,ni),new N(ni,Ni,0),new N(-ni,Ni,0)],Bn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ba=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ba,_a,xa),e.scissorTest=!1,Qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ba=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:bs,format:jt,colorSpace:mt,depthBuffer:!1},i=nl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(r)),this._blurMaterial=Zp(r,e,t)}return i}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,ga)}_sceneToCubeUV(e,t,n,i){let o=new dt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(el),u.toneMapping=Un,u.autoClear=!1;let m=new Ot({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),g=new tt(new hi,m),b=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,b=!0):(m.color.copy(el),b=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):x===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let _=this._cubeSize;Qs(i,x*_,f>2?_:0,_,_),u.setRenderTarget(i),b&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ki||e.mapping===Bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=il());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Qs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ga)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=tl[(i-1)%tl.length];this._blur(e,i-1,i,r,a)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new tt(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*si-1),b=r/g,p=isFinite(r)?1+Math.floor(u*b):si;p>si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${si}`);let f=[],x=0;for(let M=0;M<si;++M){let F=M/b,y=Math.exp(-F*F/2);f.push(y),M===0?x+=y:M<p&&(x+=2*y)}for(let M=0;M<f.length;M++)f[M]=f[M]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let A=this._sizeLods[i],C=3*A*(i>_-Di?i-_+Di:0),T=4*(this._cubeSize-A);Qs(t,C,T,3*A,2*A),c.setRenderTarget(t),c.render(h,ga)}};function Kp(s){let e=[],t=[],n=[],i=s,r=s-Di+1+$c.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Di?c=$c[a-s+Di-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,b=3,p=2,f=1,x=new Float32Array(b*g*m),_=new Float32Array(p*g*m),A=new Float32Array(f*g*m);for(let T=0;T<m;T++){let M=T%3*2/3-1,F=T>2?0:-1,y=[M,F,0,M+2/3,F,0,M+2/3,F+1,0,M,F,0,M+2/3,F+1,0,M,F+1,0];x.set(y,b*g*T),_.set(d,p*g*T);let E=[T,T,T,T,T,T];A.set(E,f*g*T)}let C=new Ut;C.setAttribute("position",new at(x,b)),C.setAttribute("uv",new at(_,p)),C.setAttribute("faceIndex",new at(A,f)),e.push(C),i>Di&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nl(s,e,t){let n=new vn(s,e,t);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Zp(s,e,t){let n=new Float32Array(si),i=new N(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:fo(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function il(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fo(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function sl(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function fo(){return`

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
	`}function Jp(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ra||c===Ca,u=c===ki||c===Bi;if(l||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new Bn(s)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(l&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new Bn(s));let d=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Qp(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $p(s,e,t,n){let i={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let b=d.morphAttributes[g];for(let p=0,f=b.length;p<f;p++)e.remove(b[p])}d.removeEventListener("dispose",a),delete i[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let m=h.morphAttributes;for(let g in m){let b=m[g];for(let p=0,f=b.length;p<f;p++)e.update(b[p],s.ARRAY_BUFFER)}}function l(h){let d=[],m=h.index,g=h.attributes.position,b=0;if(m!==null){let x=m.array;b=m.version;for(let _=0,A=x.length;_<A;_+=3){let C=x[_+0],T=x[_+1],M=x[_+2];d.push(C,T,T,M,M,C)}}else if(g!==void 0){let x=g.array;b=g.version;for(let _=0,A=x.length/3-1;_<A;_+=3){let C=_+0,T=_+1,M=_+2;d.push(C,T,T,M,M,C)}}else return;let p=new($l(d)?_r:br)(d,1);p.version=b;let f=r.get(h);f&&e.remove(f),r.set(h,p)}function u(h){let d=r.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function em(s,e,t,n){let i=n.isWebGL2,r;function a(m){r=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function u(m,g){s.drawElements(r,g,o,m*c),t.update(g,r,1)}function h(m,g,b){if(b===0)return;let p,f;if(i)p=s,f="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,g,o,m*c,b),t.update(g,r,b)}function d(m,g,b){if(b===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<b;f++)this.render(m[f]/c,g[f]);else{p.multiDrawElementsWEBGL(r,g,0,o,m,0,b);let f=0;for(let x=0;x<b;x++)f+=g[x];t.update(f,r,1)}}this.setMode=a,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function tm(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function nm(s,e){return s[0]-e[0]}function im(s,e){return Math.abs(e[1])-Math.abs(s[1])}function sm(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,a=new it,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,u,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=m!==void 0?m.length:0,b=r.get(u);if(b===void 0||b.count!==g){let P=function(){q.dispose(),r.delete(u),u.removeEventListener("dispose",P)};b!==void 0&&b.texture.dispose();let x=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,A=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],M=u.morphAttributes.color||[],F=0;x===!0&&(F=1),_===!0&&(F=2),A===!0&&(F=3);let y=u.attributes.position.count*F,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*E*4*g),q=new pr(I,y,E,g);q.type=xn,q.needsUpdate=!0;let re=F*4;for(let D=0;D<g;D++){let V=C[D],$=T[D],K=M[D],j=y*E*4*D;for(let J=0;J<V.count;J++){let ne=J*re;x===!0&&(a.fromBufferAttribute(V,J),I[j+ne+0]=a.x,I[j+ne+1]=a.y,I[j+ne+2]=a.z,I[j+ne+3]=0),_===!0&&(a.fromBufferAttribute($,J),I[j+ne+4]=a.x,I[j+ne+5]=a.y,I[j+ne+6]=a.z,I[j+ne+7]=0),A===!0&&(a.fromBufferAttribute(K,J),I[j+ne+8]=a.x,I[j+ne+9]=a.y,I[j+ne+10]=a.z,I[j+ne+11]=K.itemSize===4?a.w:1)}}b={count:g,texture:q,size:new je(y,E)},r.set(u,b),u.addEventListener("dispose",P)}let p=0;for(let x=0;x<d.length;x++)p+=d[x];let f=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(s,"morphTargetBaseInfluence",f),h.getUniforms().setValue(s,"morphTargetInfluences",d),h.getUniforms().setValue(s,"morphTargetsTexture",b.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",b.size)}else{let m=d===void 0?0:d.length,g=n[u.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<m;_++){let A=g[_];A[0]=_,A[1]=d[_]}g.sort(im);for(let _=0;_<8;_++)_<m&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(nm);let b=u.morphAttributes.position,p=u.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let A=o[_],C=A[0],T=A[1];C!==Number.MAX_SAFE_INTEGER&&T?(b&&u.getAttribute("morphTarget"+_)!==b[C]&&u.setAttribute("morphTarget"+_,b[C]),p&&u.getAttribute("morphNormal"+_)!==p[C]&&u.setAttribute("morphNormal"+_,p[C]),i[_]=T,f+=T):(b&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),p&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),i[_]=0)}let x=u.morphTargetsRelative?1:1-f;h.getUniforms().setValue(s,"morphTargetBaseInfluence",x),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function rm(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var vr=class extends Tt{constructor(e,t,n,i,r,a,o,c,l,u){if(u=u!==void 0?u:ai,u!==ai&&u!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ai&&(n=In),n===void 0&&u===Gi&&(n=ri),super(null,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:pt,this.minFilter=c!==void 0?c:pt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ih=new Tt,sh=new vr(1,1);sh.compareFunction=Ql;var rh=new pr,ah=new Da,oh=new yr,rl=[],al=[],ol=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function Qi(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=rl[i];if(r===void 0&&(r=new Float32Array(i),rl[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Or(s,e){let t=al[e];t===void 0&&(t=new Int32Array(e),al[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function am(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function om(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;s.uniform2fv(this.addr,e),bt(t,e)}}function cm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;s.uniform3fv(this.addr,e),bt(t,e)}}function lm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;s.uniform4fv(this.addr,e),bt(t,e)}}function hm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(gt(t,n))return;ll.set(n),s.uniformMatrix2fv(this.addr,!1,ll),bt(t,n)}}function um(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(gt(t,n))return;cl.set(n),s.uniformMatrix3fv(this.addr,!1,cl),bt(t,n)}}function dm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(gt(t,n))return;ol.set(n),s.uniformMatrix4fv(this.addr,!1,ol),bt(t,n)}}function fm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function pm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;s.uniform2iv(this.addr,e),bt(t,e)}}function mm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;s.uniform3iv(this.addr,e),bt(t,e)}}function gm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;s.uniform4iv(this.addr,e),bt(t,e)}}function bm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function _m(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;s.uniform2uiv(this.addr,e),bt(t,e)}}function xm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;s.uniform3uiv(this.addr,e),bt(t,e)}}function ym(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;s.uniform4uiv(this.addr,e),bt(t,e)}}function vm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?sh:ih;t.setTexture2D(e||r,i)}function Mm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ah,i)}function Sm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||oh,i)}function Am(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||rh,i)}function wm(s){switch(s){case 5126:return am;case 35664:return om;case 35665:return cm;case 35666:return lm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return bm;case 36294:return _m;case 36295:return xm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return Am}}function Em(s,e){s.uniform1fv(this.addr,e)}function Tm(s,e){let t=Qi(e,this.size,2);s.uniform2fv(this.addr,t)}function Rm(s,e){let t=Qi(e,this.size,3);s.uniform3fv(this.addr,t)}function Cm(s,e){let t=Qi(e,this.size,4);s.uniform4fv(this.addr,t)}function Pm(s,e){let t=Qi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Nm(s,e){let t=Qi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Lm(s,e){let t=Qi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Im(s,e){s.uniform1iv(this.addr,e)}function Dm(s,e){s.uniform2iv(this.addr,e)}function Om(s,e){s.uniform3iv(this.addr,e)}function Um(s,e){s.uniform4iv(this.addr,e)}function zm(s,e){s.uniform1uiv(this.addr,e)}function Fm(s,e){s.uniform2uiv(this.addr,e)}function km(s,e){s.uniform3uiv(this.addr,e)}function Bm(s,e){s.uniform4uiv(this.addr,e)}function Gm(s,e,t){let n=this.cache,i=e.length,r=Or(t,i);gt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||ih,r[a])}function Hm(s,e,t){let n=this.cache,i=e.length,r=Or(t,i);gt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ah,r[a])}function Vm(s,e,t){let n=this.cache,i=e.length,r=Or(t,i);gt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||oh,r[a])}function Wm(s,e,t){let n=this.cache,i=e.length,r=Or(t,i);gt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||rh,r[a])}function qm(s){switch(s){case 5126:return Em;case 35664:return Tm;case 35665:return Rm;case 35666:return Cm;case 35674:return Pm;case 35675:return Nm;case 35676:return Lm;case 5124:case 35670:return Im;case 35667:case 35671:return Dm;case 35668:case 35672:return Om;case 35669:case 35673:return Um;case 5125:return zm;case 36294:return Fm;case 36295:return km;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Wm}}var Fa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wm(t.type)}},ka=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qm(t.type)}},Ba=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},ya=/(\w+)(\])?(\[|\.)?/g;function hl(s,e){s.seq.push(e),s.map[e.id]=e}function Xm(s,e,t){let n=s.name,i=n.length;for(ya.lastIndex=0;;){let r=ya.exec(n),a=ya.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){hl(t,l===void 0?new Fa(o,s,e):new ka(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Ba(o),hl(t,h)),t=h}}}var Fi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Xm(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function ul(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var jm=37297,Ym=0;function Km(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Zm(s){let e=Je.getPrimaries(Je.workingColorSpace),t=Je.getPrimaries(s),n;switch(e===t?n="":e===lr&&t===cr?n="LinearDisplayP3ToLinearSRGB":e===cr&&t===lr&&(n="LinearSRGBToLinearDisplayP3"),s){case mt:case Dr:return[n,"LinearTransferOETF"];case ct:case ho:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function dl(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Km(s.getShaderSource(e),a)}else return i}function Jm(s,e){let t=Zm(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Qm(s,e){let t;switch(e){case nu:t="Linear";break;case iu:t="Reinhard";break;case su:t="OptimizedCineon";break;case Es:t="ACESFilmic";break;case au:t="AgX";break;case ru:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function $m(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Oi).join(`
`)}function eg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Oi).join(`
`)}function tg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ng(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Oi(s){return s!==""}function fl(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(s){return s.replace(ig,rg)}var sg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function rg(s,e){let t=Be[e];if(t===void 0){let n=sg.get(e);if(n!==void 0)t=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ga(t)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(s){return s.replace(ag,og)}function og(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gl(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===kl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===_n&&(e="SHADOWMAP_TYPE_VSM"),e}function lg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ki:case Bi:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hg(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Bi&&(e="ENVMAP_MODE_REFRACTION"),e}function ug(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bl:e="ENVMAP_BLENDING_MULTIPLY";break;case eu:e="ENVMAP_BLENDING_MIX";break;case tu:e="ENVMAP_BLENDING_ADD";break}return e}function dg(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fg(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=cg(t),l=lg(t),u=hg(t),h=ug(t),d=dg(t),m=t.isWebGL2?"":$m(t),g=eg(t),b=tg(r),p=i.createProgram(),f,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Oi).join(`
`),f.length>0&&(f+=`
`),x=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Oi).join(`
`),x.length>0&&(x+=`
`)):(f=[gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oi).join(`
`),x=[m,gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Be.tonemapping_pars_fragment:"",t.toneMapping!==Un?Qm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Jm("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oi).join(`
`)),a=Ga(a),a=fl(a,t),a=pl(a,t),o=Ga(o),o=fl(o,t),o=pl(o,t),a=ml(a),o=ml(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let A=_+f+a,C=_+x+o,T=ul(i,i.VERTEX_SHADER,A),M=ul(i,i.FRAGMENT_SHADER,C);i.attachShader(p,T),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function F(q){if(s.debug.checkShaderErrors){let re=i.getProgramInfoLog(p).trim(),P=i.getShaderInfoLog(T).trim(),D=i.getShaderInfoLog(M).trim(),V=!0,$=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,T,M);else{let K=dl(i,T,"vertex"),j=dl(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Program Info Log: `+re+`
`+K+`
`+j)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(P===""||D==="")&&($=!1);$&&(q.diagnostics={runnable:V,programLog:re,vertexShader:{log:P,prefix:f},fragmentShader:{log:D,prefix:x}})}i.deleteShader(T),i.deleteShader(M),y=new Fi(i,p),E=ng(i,p)}let y;this.getUniforms=function(){return y===void 0&&F(this),y};let E;this.getAttributes=function(){return E===void 0&&F(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,jm)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ym++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=M,this}var pg=0,Ha=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Va(e),t.set(e,n)),n}},Va=class{constructor(e){this.id=pg++,this.code=e,this.usedTimes=0}};function mg(s,e,t,n,i,r,a){let o=new gr,c=new Ha,l=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return y===0?"uv":`uv${y}`}function p(y,E,I,q,re){let P=q.fog,D=re.geometry,V=y.isMeshStandardMaterial?q.environment:null,$=(y.isMeshStandardMaterial?t:e).get(y.envMap||V),K=$&&$.mapping===Lr?$.image.height:null,j=g[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=J!==void 0?J.length:0,ce=0;D.morphAttributes.position!==void 0&&(ce=1),D.morphAttributes.normal!==void 0&&(ce=2),D.morphAttributes.color!==void 0&&(ce=3);let G,ee,ue,ye;if(j){let _t=an[j];G=_t.vertexShader,ee=_t.fragmentShader}else G=y.vertexShader,ee=y.fragmentShader,c.update(y),ue=c.getVertexShaderID(y),ye=c.getFragmentShaderID(y);let pe=s.getRenderTarget(),Te=re.isInstancedMesh===!0,Ne=re.isBatchedMesh===!0,Se=!!y.map,Oe=!!y.matcap,O=!!$,Ze=!!y.aoMap,me=!!y.lightMap,Ae=!!y.bumpMap,ge=!!y.normalMap,qe=!!y.displacementMap,Re=!!y.emissiveMap,w=!!y.metalnessMap,v=!!y.roughnessMap,z=y.anisotropy>0,Q=y.clearcoat>0,U=y.iridescence>0,Z=y.sheen>0,ie=y.transmission>0,se=z&&!!y.anisotropyMap,de=Q&&!!y.clearcoatMap,xe=Q&&!!y.clearcoatNormalMap,Ee=Q&&!!y.clearcoatRoughnessMap,te=U&&!!y.iridescenceMap,Xe=U&&!!y.iridescenceThicknessMap,Ie=Z&&!!y.sheenColorMap,Ce=Z&&!!y.sheenRoughnessMap,ve=!!y.specularMap,be=!!y.specularColorMap,De=!!y.specularIntensityMap,Ke=ie&&!!y.transmissionMap,oe=ie&&!!y.thicknessMap,ae=!!y.gradientMap,W=!!y.alphaMap,R=y.alphaTest>0,X=!!y.alphaHash,Y=!!y.extensions,fe=!!D.attributes.uv1,le=!!D.attributes.uv2,we=!!D.attributes.uv3,ze=Un;return y.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(ze=s.toneMapping),{isWebGL2:u,shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:G,fragmentShader:ee,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ne,instancing:Te,instancingColor:Te&&re.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:pe===null?s.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:mt,map:Se,matcap:Oe,envMap:O,envMapMode:O&&$.mapping,envMapCubeUVHeight:K,aoMap:Ze,lightMap:me,bumpMap:Ae,normalMap:ge,displacementMap:d&&qe,emissiveMap:Re,normalMapObjectSpace:ge&&y.normalMapType===xu,normalMapTangentSpace:ge&&y.normalMapType===Jl,metalnessMap:w,roughnessMap:v,anisotropy:z,anisotropyMap:se,clearcoat:Q,clearcoatMap:de,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ee,iridescence:U,iridescenceMap:te,iridescenceThicknessMap:Xe,sheen:Z,sheenColorMap:Ie,sheenRoughnessMap:Ce,specularMap:ve,specularColorMap:be,specularIntensityMap:De,transmission:ie,transmissionMap:Ke,thicknessMap:oe,gradientMap:ae,opaque:y.transparent===!1&&y.blending===Ui,alphaMap:W,alphaTest:R,alphaHash:X,combine:y.combine,mapUv:Se&&b(y.map.channel),aoMapUv:Ze&&b(y.aoMap.channel),lightMapUv:me&&b(y.lightMap.channel),bumpMapUv:Ae&&b(y.bumpMap.channel),normalMapUv:ge&&b(y.normalMap.channel),displacementMapUv:qe&&b(y.displacementMap.channel),emissiveMapUv:Re&&b(y.emissiveMap.channel),metalnessMapUv:w&&b(y.metalnessMap.channel),roughnessMapUv:v&&b(y.roughnessMap.channel),anisotropyMapUv:se&&b(y.anisotropyMap.channel),clearcoatMapUv:de&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:xe&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&b(y.sheenRoughnessMap.channel),specularMapUv:ve&&b(y.specularMap.channel),specularColorMapUv:be&&b(y.specularColorMap.channel),specularIntensityMapUv:De&&b(y.specularIntensityMap.channel),transmissionMapUv:Ke&&b(y.transmissionMap.channel),thicknessMapUv:oe&&b(y.thicknessMap.channel),alphaMapUv:W&&b(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ge||z),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:fe,vertexUv2s:le,vertexUv3s:we,pointsUvs:re.isPoints===!0&&!!D.attributes.uv&&(Se||W),fog:!!P,useFog:y.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:re.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ce,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ze,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&Je.getTransfer(y.map.colorSpace)===rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bt,flipSided:y.side===Et,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:Y&&y.extensions.derivatives===!0,extensionFragDepth:Y&&y.extensions.fragDepth===!0,extensionDrawBuffers:Y&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:Y&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Y&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function f(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)E.push(I),E.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(x(E,y),_(E,y),E.push(s.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function x(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function _(y,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function A(y){let E=g[y.type],I;if(E){let q=an[E];I=id.clone(q.uniforms)}else I=y.uniforms;return I}function C(y,E){let I;for(let q=0,re=l.length;q<re;q++){let P=l[q];if(P.cacheKey===E){I=P,++I.usedTimes;break}}return I===void 0&&(I=new fg(s,E,y,r),l.push(I)),I}function T(y){if(--y.usedTimes===0){let E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),y.destroy()}}function M(y){c.remove(y)}function F(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:A,acquireProgram:C,releaseProgram:T,releaseShaderCache:M,programs:l,dispose:F}}function gg(){let s=new WeakMap;function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function t(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function bg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function bl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function _l(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,d,m,g,b,p){let f=s[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:b,group:p},s[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=b,f.group=p),e++,f}function o(h,d,m,g,b,p){let f=a(h,d,m,g,b,p);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):t.push(f)}function c(h,d,m,g,b,p){let f=a(h,d,m,g,b,p);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||bg),n.length>1&&n.sort(d||bl),i.length>1&&i.sort(d||bl)}function u(){for(let h=e,d=s.length;h<d;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function _g(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new _l,s.set(n,[a])):i>=r.length?(a=new _l,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function xg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Pe};break;case"SpotLight":t={position:new N,direction:new N,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function yg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var vg=0;function Mg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Sg(s,e){let t=new xg,n=yg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new N);let r=new N,a=new We,o=new We;function c(u,h){let d=0,m=0,g=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let b=0,p=0,f=0,x=0,_=0,A=0,C=0,T=0,M=0,F=0,y=0;u.sort(Mg);let E=h===!0?Math.PI:1;for(let q=0,re=u.length;q<re;q++){let P=u[q],D=P.color,V=P.intensity,$=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=D.r*V*E,m+=D.g*V*E,g+=D.b*V*E;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],V);y++}else if(P.isDirectionalLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity*E),P.castShadow){let J=P.shadow,ne=n.get(P);ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,i.directionalShadow[b]=ne,i.directionalShadowMap[b]=K,i.directionalShadowMatrix[b]=P.shadow.matrix,A++}i.directional[b]=j,b++}else if(P.isSpotLight){let j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(D).multiplyScalar(V*E),j.distance=$,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[f]=j;let J=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,J.updateMatrices(P),P.castShadow&&F++),i.spotLightMatrix[f]=J.matrix,P.castShadow){let ne=n.get(P);ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,i.spotShadow[f]=ne,i.spotShadowMap[f]=K,T++}f++}else if(P.isRectAreaLight){let j=t.get(P);j.color.copy(D).multiplyScalar(V),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[x]=j,x++}else if(P.isPointLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity*E),j.distance=P.distance,j.decay=P.decay,P.castShadow){let J=P.shadow,ne=n.get(P);ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,ne.shadowCameraNear=J.camera.near,ne.shadowCameraFar=J.camera.far,i.pointShadow[p]=ne,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=P.shadow.matrix,C++}i.point[p]=j,p++}else if(P.isHemisphereLight){let j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(V*E),j.groundColor.copy(P.groundColor).multiplyScalar(V*E),i.hemi[_]=j,_++}}x>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=g;let I=i.hash;(I.directionalLength!==b||I.pointLength!==p||I.spotLength!==f||I.rectAreaLength!==x||I.hemiLength!==_||I.numDirectionalShadows!==A||I.numPointShadows!==C||I.numSpotShadows!==T||I.numSpotMaps!==M||I.numLightProbes!==y)&&(i.directional.length=b,i.spot.length=f,i.rectArea.length=x,i.point.length=p,i.hemi.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=T+M-F,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=y,I.directionalLength=b,I.pointLength=p,I.spotLength=f,I.rectAreaLength=x,I.hemiLength=_,I.numDirectionalShadows=A,I.numPointShadows=C,I.numSpotShadows=T,I.numSpotMaps=M,I.numLightProbes=y,i.version=vg++)}function l(u,h){let d=0,m=0,g=0,b=0,p=0,f=h.matrixWorldInverse;for(let x=0,_=u.length;x<_;x++){let A=u[x];if(A.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),d++}else if(A.isSpotLight){let C=i.spot[g];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),g++}else if(A.isRectAreaLight){let C=i.rectArea[b];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(f),o.identity(),a.copy(A.matrixWorld),a.premultiply(f),o.extractRotation(a),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),b++}else if(A.isPointLight){let C=i.point[m];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(f),m++}else if(A.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(f),p++}}}return{setup:c,setupView:l,state:i}}function xl(s,e){let t=new Sg(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function a(h){n.push(h)}function o(h){i.push(h)}function c(h){t.setup(n,h)}function l(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ag(s,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),c;return o===void 0?(c=new xl(s,e),t.set(r,[c])):a>=o.length?(c=new xl(s,e),o.push(c)):c=o[a],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var Wa=class extends Vt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qa=class extends Vt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eg=`uniform sampler2D shadow_pass;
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
}`;function Tg(s,e,t){let n=new xs,i=new je,r=new je,a=new it,o=new Wa({depthPacking:_u}),c=new qa,l={},u=t.maxTextureSize,h={[cn]:Et,[Et]:cn,[Bt]:Bt},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:wg,fragmentShader:Eg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new tt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kl;let f=this.type;this.render=function(T,M,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let y=s.getRenderTarget(),E=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),q=s.state;q.setBlending(On),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let re=f!==_n&&this.type===_n,P=f===_n&&this.type!==_n;for(let D=0,V=T.length;D<V;D++){let $=T[D],K=$.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);let j=K.getFrameExtents();if(i.multiply(j),r.copy(K.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/j.x),i.x=r.x*j.x,K.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/j.y),i.y=r.y*j.y,K.mapSize.y=r.y)),K.map===null||re===!0||P===!0){let ne=this.type!==_n?{minFilter:pt,magFilter:pt}:{};K.map!==null&&K.map.dispose(),K.map=new vn(i.x,i.y,ne),K.map.texture.name=$.name+".shadowMap",K.camera.updateProjectionMatrix()}s.setRenderTarget(K.map),s.clear();let J=K.getViewportCount();for(let ne=0;ne<J;ne++){let ce=K.getViewport(ne);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),q.viewport(a),K.updateMatrices($,ne),n=K.getFrustum(),A(M,F,K.camera,$,this.type)}K.isPointLightShadow!==!0&&this.type===_n&&x(K,F),K.needsUpdate=!1}f=this.type,p.needsUpdate=!1,s.setRenderTarget(y,E,I)};function x(T,M){let F=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new vn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(M,null,F,d,b,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(M,null,F,m,b,null)}function _(T,M,F,y){let E=null,I=F.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)E=I;else if(E=F.isPointLight===!0?c:o,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let q=E.uuid,re=M.uuid,P=l[q];P===void 0&&(P={},l[q]=P);let D=P[re];D===void 0&&(D=E.clone(),P[re]=D,M.addEventListener("dispose",C)),E=D}if(E.visible=M.visible,E.wireframe=M.wireframe,y===_n?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:h[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,F.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let q=s.properties.get(E);q.light=F}return E}function A(T,M,F,y,E){if(T.visible===!1)return;if(T.layers.test(M.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===_n)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld);let re=e.update(T),P=T.material;if(Array.isArray(P)){let D=re.groups;for(let V=0,$=D.length;V<$;V++){let K=D[V],j=P[K.materialIndex];if(j&&j.visible){let J=_(T,j,y,E);T.onBeforeShadow(s,T,M,F,re,J,K),s.renderBufferDirect(F,null,re,J,T,K),T.onAfterShadow(s,T,M,F,re,J,K)}}}else if(P.visible){let D=_(T,P,y,E);T.onBeforeShadow(s,T,M,F,re,D,null),s.renderBufferDirect(F,null,re,D,T,null),T.onAfterShadow(s,T,M,F,re,D,null)}}let q=T.children;for(let re=0,P=q.length;re<P;re++)A(q[re],M,F,y,E)}function C(T){T.target.removeEventListener("dispose",C);for(let F in l){let y=l[F],E=T.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}function Rg(s,e,t){let n=t.isWebGL2;function i(){let R=!1,X=new it,Y=null,fe=new it(0,0,0,0);return{setMask:function(le){Y!==le&&!R&&(s.colorMask(le,le,le,le),Y=le)},setLocked:function(le){R=le},setClear:function(le,we,ze,$e,_t){_t===!0&&(le*=$e,we*=$e,ze*=$e),X.set(le,we,ze,$e),fe.equals(X)===!1&&(s.clearColor(le,we,ze,$e),fe.copy(X))},reset:function(){R=!1,Y=null,fe.set(-1,0,0,0)}}}function r(){let R=!1,X=null,Y=null,fe=null;return{setTest:function(le){le?Ne(s.DEPTH_TEST):Se(s.DEPTH_TEST)},setMask:function(le){X!==le&&!R&&(s.depthMask(le),X=le)},setFunc:function(le){if(Y!==le){switch(le){case jh:s.depthFunc(s.NEVER);break;case Yh:s.depthFunc(s.ALWAYS);break;case Kh:s.depthFunc(s.LESS);break;case rr:s.depthFunc(s.LEQUAL);break;case Zh:s.depthFunc(s.EQUAL);break;case Jh:s.depthFunc(s.GEQUAL);break;case Qh:s.depthFunc(s.GREATER);break;case $h:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Y=le}},setLocked:function(le){R=le},setClear:function(le){fe!==le&&(s.clearDepth(le),fe=le)},reset:function(){R=!1,X=null,Y=null,fe=null}}}function a(){let R=!1,X=null,Y=null,fe=null,le=null,we=null,ze=null,$e=null,_t=null;return{setTest:function(et){R||(et?Ne(s.STENCIL_TEST):Se(s.STENCIL_TEST))},setMask:function(et){X!==et&&!R&&(s.stencilMask(et),X=et)},setFunc:function(et,xt,Wt){(Y!==et||fe!==xt||le!==Wt)&&(s.stencilFunc(et,xt,Wt),Y=et,fe=xt,le=Wt)},setOp:function(et,xt,Wt){(we!==et||ze!==xt||$e!==Wt)&&(s.stencilOp(et,xt,Wt),we=et,ze=xt,$e=Wt)},setLocked:function(et){R=et},setClear:function(et){_t!==et&&(s.clearStencil(et),_t=et)},reset:function(){R=!1,X=null,Y=null,fe=null,le=null,we=null,ze=null,$e=null,_t=null}}}let o=new i,c=new r,l=new a,u=new WeakMap,h=new WeakMap,d={},m={},g=new WeakMap,b=[],p=null,f=!1,x=null,_=null,A=null,C=null,T=null,M=null,F=null,y=new Pe(0,0,0),E=0,I=!1,q=null,re=null,P=null,D=null,V=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,j=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=j>=2);let ne=null,ce={},G=s.getParameter(s.SCISSOR_BOX),ee=s.getParameter(s.VIEWPORT),ue=new it().fromArray(G),ye=new it().fromArray(ee);function pe(R,X,Y,fe){let le=new Uint8Array(4),we=s.createTexture();s.bindTexture(R,we),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<Y;ze++)n&&(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)?s.texImage3D(X,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,le):s.texImage2D(X+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,le);return we}let Te={};Te[s.TEXTURE_2D]=pe(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Te[s.TEXTURE_2D_ARRAY]=pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ne(s.DEPTH_TEST),c.setFunc(rr),Re(!1),w($o),Ne(s.CULL_FACE),ge(On);function Ne(R){d[R]!==!0&&(s.enable(R),d[R]=!0)}function Se(R){d[R]!==!1&&(s.disable(R),d[R]=!1)}function Oe(R,X){return m[R]!==X?(s.bindFramebuffer(R,X),m[R]=X,n&&(R===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=X),R===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=X)),!0):!1}function O(R,X){let Y=b,fe=!1;if(R)if(Y=g.get(X),Y===void 0&&(Y=[],g.set(X,Y)),R.isWebGLMultipleRenderTargets){let le=R.texture;if(Y.length!==le.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let we=0,ze=le.length;we<ze;we++)Y[we]=s.COLOR_ATTACHMENT0+we;Y.length=le.length,fe=!0}}else Y[0]!==s.COLOR_ATTACHMENT0&&(Y[0]=s.COLOR_ATTACHMENT0,fe=!0);else Y[0]!==s.BACK&&(Y[0]=s.BACK,fe=!0);fe&&(t.isWebGL2?s.drawBuffers(Y):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y))}function Ze(R){return p!==R?(s.useProgram(R),p=R,!0):!1}let me={[ii]:s.FUNC_ADD,[Lh]:s.FUNC_SUBTRACT,[Ih]:s.FUNC_REVERSE_SUBTRACT};if(n)me[ic]=s.MIN,me[sc]=s.MAX;else{let R=e.get("EXT_blend_minmax");R!==null&&(me[ic]=R.MIN_EXT,me[sc]=R.MAX_EXT)}let Ae={[Dh]:s.ZERO,[Oh]:s.ONE,[Uh]:s.SRC_COLOR,[Ea]:s.SRC_ALPHA,[Hh]:s.SRC_ALPHA_SATURATE,[Bh]:s.DST_COLOR,[Fh]:s.DST_ALPHA,[zh]:s.ONE_MINUS_SRC_COLOR,[Ta]:s.ONE_MINUS_SRC_ALPHA,[Gh]:s.ONE_MINUS_DST_COLOR,[kh]:s.ONE_MINUS_DST_ALPHA,[Vh]:s.CONSTANT_COLOR,[Wh]:s.ONE_MINUS_CONSTANT_COLOR,[qh]:s.CONSTANT_ALPHA,[Xh]:s.ONE_MINUS_CONSTANT_ALPHA};function ge(R,X,Y,fe,le,we,ze,$e,_t,et){if(R===On){f===!0&&(Se(s.BLEND),f=!1);return}if(f===!1&&(Ne(s.BLEND),f=!0),R!==Nh){if(R!==x||et!==I){if((_!==ii||T!==ii)&&(s.blendEquation(s.FUNC_ADD),_=ii,T=ii),et)switch(R){case Ui:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ec:s.blendFunc(s.ONE,s.ONE);break;case tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Ui:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ec:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}A=null,C=null,M=null,F=null,y.set(0,0,0),E=0,x=R,I=et}return}le=le||X,we=we||Y,ze=ze||fe,(X!==_||le!==T)&&(s.blendEquationSeparate(me[X],me[le]),_=X,T=le),(Y!==A||fe!==C||we!==M||ze!==F)&&(s.blendFuncSeparate(Ae[Y],Ae[fe],Ae[we],Ae[ze]),A=Y,C=fe,M=we,F=ze),($e.equals(y)===!1||_t!==E)&&(s.blendColor($e.r,$e.g,$e.b,_t),y.copy($e),E=_t),x=R,I=!1}function qe(R,X){R.side===Bt?Se(s.CULL_FACE):Ne(s.CULL_FACE);let Y=R.side===Et;X&&(Y=!Y),Re(Y),R.blending===Ui&&R.transparent===!1?ge(On):ge(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),c.setFunc(R.depthFunc),c.setTest(R.depthTest),c.setMask(R.depthWrite),o.setMask(R.colorWrite);let fe=R.stencilWrite;l.setTest(fe),fe&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),z(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Ne(s.SAMPLE_ALPHA_TO_COVERAGE):Se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Re(R){q!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),q=R)}function w(R){R!==Rh?(Ne(s.CULL_FACE),R!==re&&(R===$o?s.cullFace(s.BACK):R===Ch?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Se(s.CULL_FACE),re=R}function v(R){R!==P&&(K&&s.lineWidth(R),P=R)}function z(R,X,Y){R?(Ne(s.POLYGON_OFFSET_FILL),(D!==X||V!==Y)&&(s.polygonOffset(X,Y),D=X,V=Y)):Se(s.POLYGON_OFFSET_FILL)}function Q(R){R?Ne(s.SCISSOR_TEST):Se(s.SCISSOR_TEST)}function U(R){R===void 0&&(R=s.TEXTURE0+$-1),ne!==R&&(s.activeTexture(R),ne=R)}function Z(R,X,Y){Y===void 0&&(ne===null?Y=s.TEXTURE0+$-1:Y=ne);let fe=ce[Y];fe===void 0&&(fe={type:void 0,texture:void 0},ce[Y]=fe),(fe.type!==R||fe.texture!==X)&&(ne!==Y&&(s.activeTexture(Y),ne=Y),s.bindTexture(R,X||Te[R]),fe.type=R,fe.texture=X)}function ie(){let R=ce[ne];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function se(){try{s.compressedTexImage2D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function de(){try{s.compressedTexImage3D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xe(){try{s.texSubImage2D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ee(){try{s.texSubImage3D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function te(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Xe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ie(){try{s.texStorage2D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ce(){try{s.texStorage3D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ve(){try{s.texImage2D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function be(){try{s.texImage3D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function De(R){ue.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),ue.copy(R))}function Ke(R){ye.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),ye.copy(R))}function oe(R,X){let Y=h.get(X);Y===void 0&&(Y=new WeakMap,h.set(X,Y));let fe=Y.get(R);fe===void 0&&(fe=s.getUniformBlockIndex(X,R.name),Y.set(R,fe))}function ae(R,X){let fe=h.get(X).get(R);u.get(X)!==fe&&(s.uniformBlockBinding(X,fe,R.__bindingPointIndex),u.set(X,fe))}function W(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},ne=null,ce={},m={},g=new WeakMap,b=[],p=null,f=!1,x=null,_=null,A=null,C=null,T=null,M=null,F=null,y=new Pe(0,0,0),E=0,I=!1,q=null,re=null,P=null,D=null,V=null,ue.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Ne,disable:Se,bindFramebuffer:Oe,drawBuffers:O,useProgram:Ze,setBlending:ge,setMaterial:qe,setFlipSided:Re,setCullFace:w,setLineWidth:v,setPolygonOffset:z,setScissorTest:Q,activeTexture:U,bindTexture:Z,unbindTexture:ie,compressedTexImage2D:se,compressedTexImage3D:de,texImage2D:ve,texImage3D:be,updateUBOMapping:oe,uniformBlockBinding:ae,texStorage2D:Ie,texStorage3D:Ce,texSubImage2D:xe,texSubImage3D:Ee,compressedTexSubImage2D:te,compressedTexSubImage3D:Xe,scissor:De,viewport:Ke,reset:W}}function Cg(s,e,t,n,i,r,a){let o=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return m?new OffscreenCanvas(w,v):_s("canvas")}function b(w,v,z,Q){let U=1;if((w.width>Q||w.height>Q)&&(U=Q/Math.max(w.width,w.height)),U<1||v===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let Z=v?ur:Math.floor,ie=Z(U*w.width),se=Z(U*w.height);h===void 0&&(h=g(ie,se));let de=z?g(ie,se):h;return de.width=ie,de.height=se,de.getContext("2d").drawImage(w,0,0,ie,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+ie+"x"+se+")."),de}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function p(w){return La(w.width)&&La(w.height)}function f(w){return o?!1:w.wrapS!==Gt||w.wrapT!==Gt||w.minFilter!==pt&&w.minFilter!==Nt}function x(w,v){return w.generateMipmaps&&v&&w.minFilter!==pt&&w.minFilter!==Nt}function _(w){s.generateMipmap(w)}function A(w,v,z,Q,U=!1){if(o===!1)return v;if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=v;if(v===s.RED&&(z===s.FLOAT&&(Z=s.R32F),z===s.HALF_FLOAT&&(Z=s.R16F),z===s.UNSIGNED_BYTE&&(Z=s.R8)),v===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.R8UI),z===s.UNSIGNED_SHORT&&(Z=s.R16UI),z===s.UNSIGNED_INT&&(Z=s.R32UI),z===s.BYTE&&(Z=s.R8I),z===s.SHORT&&(Z=s.R16I),z===s.INT&&(Z=s.R32I)),v===s.RG&&(z===s.FLOAT&&(Z=s.RG32F),z===s.HALF_FLOAT&&(Z=s.RG16F),z===s.UNSIGNED_BYTE&&(Z=s.RG8)),v===s.RGBA){let ie=U?or:Je.getTransfer(Q);z===s.FLOAT&&(Z=s.RGBA32F),z===s.HALF_FLOAT&&(Z=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Z=ie===rt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function C(w,v,z){return x(w,z)===!0||w.isFramebufferTexture&&w.minFilter!==pt&&w.minFilter!==Nt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function T(w){return w===pt||w===ar||w===us?s.NEAREST:s.LINEAR}function M(w){let v=w.target;v.removeEventListener("dispose",M),y(v),v.isVideoTexture&&u.delete(v)}function F(w){let v=w.target;v.removeEventListener("dispose",F),I(v)}function y(w){let v=n.get(w);if(v.__webglInit===void 0)return;let z=w.source,Q=d.get(z);if(Q){let U=Q[v.__cacheKey];U.usedTimes--,U.usedTimes===0&&E(w),Object.keys(Q).length===0&&d.delete(z)}n.remove(w)}function E(w){let v=n.get(w);s.deleteTexture(v.__webglTexture);let z=w.source,Q=d.get(z);delete Q[v.__cacheKey],a.memory.textures--}function I(w){let v=w.texture,z=n.get(w),Q=n.get(v);if(Q.__webglTexture!==void 0&&(s.deleteTexture(Q.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(z.__webglFramebuffer[U]))for(let Z=0;Z<z.__webglFramebuffer[U].length;Z++)s.deleteFramebuffer(z.__webglFramebuffer[U][Z]);else s.deleteFramebuffer(z.__webglFramebuffer[U]);z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer[U])}else{if(Array.isArray(z.__webglFramebuffer))for(let U=0;U<z.__webglFramebuffer.length;U++)s.deleteFramebuffer(z.__webglFramebuffer[U]);else s.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let U=0;U<z.__webglColorRenderbuffer.length;U++)z.__webglColorRenderbuffer[U]&&s.deleteRenderbuffer(z.__webglColorRenderbuffer[U]);z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let U=0,Z=v.length;U<Z;U++){let ie=n.get(v[U]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(v[U])}n.remove(v),n.remove(w)}let q=0;function re(){q=0}function P(){let w=q;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),q+=1,w}function D(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function V(w,v){let z=n.get(w);if(w.isVideoTexture&&qe(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){let Q=w.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(z,w,v);return}}t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+v)}function $(w,v){let z=n.get(w);if(w.version>0&&z.__version!==w.version){ue(z,w,v);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+v)}function K(w,v){let z=n.get(w);if(w.version>0&&z.__version!==w.version){ue(z,w,v);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+v)}function j(w,v){let z=n.get(w);if(w.version>0&&z.__version!==w.version){ye(z,w,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+v)}let J={[ci]:s.REPEAT,[Gt]:s.CLAMP_TO_EDGE,[gs]:s.MIRRORED_REPEAT},ne={[pt]:s.NEAREST,[ar]:s.NEAREST_MIPMAP_NEAREST,[us]:s.NEAREST_MIPMAP_LINEAR,[Nt]:s.LINEAR,[co]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},ce={[yu]:s.NEVER,[Eu]:s.ALWAYS,[vu]:s.LESS,[Ql]:s.LEQUAL,[Mu]:s.EQUAL,[wu]:s.GEQUAL,[Su]:s.GREATER,[Au]:s.NOTEQUAL};function G(w,v,z){if(z?(s.texParameteri(w,s.TEXTURE_WRAP_S,J[v.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,J[v.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,J[v.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,ne[v.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,ne[v.minFilter])):(s.texParameteri(w,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(w,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(v.wrapS!==Gt||v.wrapT!==Gt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(w,s.TEXTURE_MAG_FILTER,T(v.magFilter)),s.texParameteri(w,s.TEXTURE_MIN_FILTER,T(v.minFilter)),v.minFilter!==pt&&v.minFilter!==Nt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,ce[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===pt||v.minFilter!==us&&v.minFilter!==Fn||v.type===xn&&e.has("OES_texture_float_linear")===!1||o===!1&&v.type===bs&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||n.get(v).__currentAnisotropy)&&(s.texParameterf(w,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy)}}function ee(w,v){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",M));let Q=v.source,U=d.get(Q);U===void 0&&(U={},d.set(Q,U));let Z=D(v);if(Z!==w.__cacheKey){U[Z]===void 0&&(U[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),U[Z].usedTimes++;let ie=U[w.__cacheKey];ie!==void 0&&(U[w.__cacheKey].usedTimes--,ie.usedTimes===0&&E(v)),w.__cacheKey=Z,w.__webglTexture=U[Z].texture}return z}function ue(w,v,z){let Q=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=s.TEXTURE_3D);let U=ee(w,v),Z=v.source;t.bindTexture(Q,w.__webglTexture,s.TEXTURE0+z);let ie=n.get(Z);if(Z.version!==ie.__version||U===!0){t.activeTexture(s.TEXTURE0+z);let se=Je.getPrimaries(Je.workingColorSpace),de=v.colorSpace===Yt?null:Je.getPrimaries(v.colorSpace),xe=v.colorSpace===Yt||se===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ee=f(v)&&p(v.image)===!1,te=b(v.image,Ee,!1,i.maxTextureSize);te=Re(v,te);let Xe=p(te)||o,Ie=r.convert(v.format,v.colorSpace),Ce=r.convert(v.type),ve=A(v.internalFormat,Ie,Ce,v.colorSpace,v.isVideoTexture);G(Q,v,Xe);let be,De=v.mipmaps,Ke=o&&v.isVideoTexture!==!0&&ve!==Yl,oe=ie.__version===void 0||U===!0,ae=C(v,te,Xe);if(v.isDepthTexture)ve=s.DEPTH_COMPONENT,o?v.type===xn?ve=s.DEPTH_COMPONENT32F:v.type===In?ve=s.DEPTH_COMPONENT24:v.type===ri?ve=s.DEPTH24_STENCIL8:ve=s.DEPTH_COMPONENT16:v.type===xn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===ai&&ve===s.DEPTH_COMPONENT&&v.type!==lo&&v.type!==In&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=In,Ce=r.convert(v.type)),v.format===Gi&&ve===s.DEPTH_COMPONENT&&(ve=s.DEPTH_STENCIL,v.type!==ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=ri,Ce=r.convert(v.type))),oe&&(Ke?t.texStorage2D(s.TEXTURE_2D,1,ve,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,ve,te.width,te.height,0,Ie,Ce,null));else if(v.isDataTexture)if(De.length>0&&Xe){Ke&&oe&&t.texStorage2D(s.TEXTURE_2D,ae,ve,De[0].width,De[0].height);for(let W=0,R=De.length;W<R;W++)be=De[W],Ke?t.texSubImage2D(s.TEXTURE_2D,W,0,0,be.width,be.height,Ie,Ce,be.data):t.texImage2D(s.TEXTURE_2D,W,ve,be.width,be.height,0,Ie,Ce,be.data);v.generateMipmaps=!1}else Ke?(oe&&t.texStorage2D(s.TEXTURE_2D,ae,ve,te.width,te.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,te.width,te.height,Ie,Ce,te.data)):t.texImage2D(s.TEXTURE_2D,0,ve,te.width,te.height,0,Ie,Ce,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ke&&oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,ve,De[0].width,De[0].height,te.depth);for(let W=0,R=De.length;W<R;W++)be=De[W],v.format!==jt?Ie!==null?Ke?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,be.width,be.height,te.depth,Ie,be.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,ve,be.width,be.height,te.depth,0,be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?t.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,be.width,be.height,te.depth,Ie,Ce,be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,W,ve,be.width,be.height,te.depth,0,Ie,Ce,be.data)}else{Ke&&oe&&t.texStorage2D(s.TEXTURE_2D,ae,ve,De[0].width,De[0].height);for(let W=0,R=De.length;W<R;W++)be=De[W],v.format!==jt?Ie!==null?Ke?t.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,be.width,be.height,Ie,be.data):t.compressedTexImage2D(s.TEXTURE_2D,W,ve,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?t.texSubImage2D(s.TEXTURE_2D,W,0,0,be.width,be.height,Ie,Ce,be.data):t.texImage2D(s.TEXTURE_2D,W,ve,be.width,be.height,0,Ie,Ce,be.data)}else if(v.isDataArrayTexture)Ke?(oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,ve,te.width,te.height,te.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Ie,Ce,te.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,ve,te.width,te.height,te.depth,0,Ie,Ce,te.data);else if(v.isData3DTexture)Ke?(oe&&t.texStorage3D(s.TEXTURE_3D,ae,ve,te.width,te.height,te.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Ie,Ce,te.data)):t.texImage3D(s.TEXTURE_3D,0,ve,te.width,te.height,te.depth,0,Ie,Ce,te.data);else if(v.isFramebufferTexture){if(oe)if(Ke)t.texStorage2D(s.TEXTURE_2D,ae,ve,te.width,te.height);else{let W=te.width,R=te.height;for(let X=0;X<ae;X++)t.texImage2D(s.TEXTURE_2D,X,ve,W,R,0,Ie,Ce,null),W>>=1,R>>=1}}else if(De.length>0&&Xe){Ke&&oe&&t.texStorage2D(s.TEXTURE_2D,ae,ve,De[0].width,De[0].height);for(let W=0,R=De.length;W<R;W++)be=De[W],Ke?t.texSubImage2D(s.TEXTURE_2D,W,0,0,Ie,Ce,be):t.texImage2D(s.TEXTURE_2D,W,ve,Ie,Ce,be);v.generateMipmaps=!1}else Ke?(oe&&t.texStorage2D(s.TEXTURE_2D,ae,ve,te.width,te.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ie,Ce,te)):t.texImage2D(s.TEXTURE_2D,0,ve,Ie,Ce,te);x(v,Xe)&&_(Q),ie.__version=Z.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ye(w,v,z){if(v.image.length!==6)return;let Q=ee(w,v),U=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+z);let Z=n.get(U);if(U.version!==Z.__version||Q===!0){t.activeTexture(s.TEXTURE0+z);let ie=Je.getPrimaries(Je.workingColorSpace),se=v.colorSpace===Yt?null:Je.getPrimaries(v.colorSpace),de=v.colorSpace===Yt||ie===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let xe=v.isCompressedTexture||v.image[0].isCompressedTexture,Ee=v.image[0]&&v.image[0].isDataTexture,te=[];for(let W=0;W<6;W++)!xe&&!Ee?te[W]=b(v.image[W],!1,!0,i.maxCubemapSize):te[W]=Ee?v.image[W].image:v.image[W],te[W]=Re(v,te[W]);let Xe=te[0],Ie=p(Xe)||o,Ce=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),be=A(v.internalFormat,Ce,ve,v.colorSpace),De=o&&v.isVideoTexture!==!0,Ke=Z.__version===void 0||Q===!0,oe=C(v,Xe,Ie);G(s.TEXTURE_CUBE_MAP,v,Ie);let ae;if(xe){De&&Ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,be,Xe.width,Xe.height);for(let W=0;W<6;W++){ae=te[W].mipmaps;for(let R=0;R<ae.length;R++){let X=ae[R];v.format!==jt?Ce!==null?De?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,R,0,0,X.width,X.height,Ce,X.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,R,be,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,R,0,0,X.width,X.height,Ce,ve,X.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,R,be,X.width,X.height,0,Ce,ve,X.data)}}}else{ae=v.mipmaps,De&&Ke&&(ae.length>0&&oe++,t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,be,te[0].width,te[0].height));for(let W=0;W<6;W++)if(Ee){De?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,te[W].width,te[W].height,Ce,ve,te[W].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,be,te[W].width,te[W].height,0,Ce,ve,te[W].data);for(let R=0;R<ae.length;R++){let Y=ae[R].image[W].image;De?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,R+1,0,0,Y.width,Y.height,Ce,ve,Y.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,R+1,be,Y.width,Y.height,0,Ce,ve,Y.data)}}else{De?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Ce,ve,te[W]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,be,Ce,ve,te[W]);for(let R=0;R<ae.length;R++){let X=ae[R];De?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,R+1,0,0,Ce,ve,X.image[W]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,R+1,be,Ce,ve,X.image[W])}}}x(v,Ie)&&_(s.TEXTURE_CUBE_MAP),Z.__version=U.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function pe(w,v,z,Q,U,Z){let ie=r.convert(z.format,z.colorSpace),se=r.convert(z.type),de=A(z.internalFormat,ie,se,z.colorSpace);if(!n.get(v).__hasExternalTextures){let Ee=Math.max(1,v.width>>Z),te=Math.max(1,v.height>>Z);U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?t.texImage3D(U,Z,de,Ee,te,v.depth,0,ie,se,null):t.texImage2D(U,Z,de,Ee,te,0,ie,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),ge(v)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,U,n.get(z).__webglTexture,0,Ae(v)):(U===s.TEXTURE_2D||U>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,U,n.get(z).__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(w,v,z){if(s.bindRenderbuffer(s.RENDERBUFFER,w),v.depthBuffer&&!v.stencilBuffer){let Q=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(z||ge(v)){let U=v.depthTexture;U&&U.isDepthTexture&&(U.type===xn?Q=s.DEPTH_COMPONENT32F:U.type===In&&(Q=s.DEPTH_COMPONENT24));let Z=Ae(v);ge(v)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Z,Q,v.width,v.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,Q,v.width,v.height)}else s.renderbufferStorage(s.RENDERBUFFER,Q,v.width,v.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,w)}else if(v.depthBuffer&&v.stencilBuffer){let Q=Ae(v);z&&ge(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,s.DEPTH24_STENCIL8,v.width,v.height):ge(v)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,s.DEPTH24_STENCIL8,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,w)}else{let Q=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let U=0;U<Q.length;U++){let Z=Q[U],ie=r.convert(Z.format,Z.colorSpace),se=r.convert(Z.type),de=A(Z.internalFormat,ie,se,Z.colorSpace),xe=Ae(v);z&&ge(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,de,v.width,v.height):ge(v)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe,de,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,de,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);let Q=n.get(v.depthTexture).__webglTexture,U=Ae(v);if(v.depthTexture.format===ai)ge(v)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,U):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(v.depthTexture.format===Gi)ge(v)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,U):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Se(w){let v=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ne(v.__webglFramebuffer,w)}else if(z){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]=s.createRenderbuffer(),Te(v.__webglDepthbuffer[Q],w,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=s.createRenderbuffer(),Te(v.__webglDepthbuffer,w,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Oe(w,v,z){let Q=n.get(w);v!==void 0&&pe(Q.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Se(w)}function O(w){let v=w.texture,z=n.get(w),Q=n.get(v);w.addEventListener("dispose",F),w.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=v.version,a.memory.textures++);let U=w.isWebGLCubeRenderTarget===!0,Z=w.isWebGLMultipleRenderTargets===!0,ie=p(w)||o;if(U){z.__webglFramebuffer=[];for(let se=0;se<6;se++)if(o&&v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[se]=[];for(let de=0;de<v.mipmaps.length;de++)z.__webglFramebuffer[se][de]=s.createFramebuffer()}else z.__webglFramebuffer[se]=s.createFramebuffer()}else{if(o&&v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)z.__webglFramebuffer[se]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Z)if(i.drawBuffers){let se=w.texture;for(let de=0,xe=se.length;de<xe;de++){let Ee=n.get(se[de]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&ge(w)===!1){let se=Z?v:[v];z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<se.length;de++){let xe=se[de];z.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[de]);let Ee=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),Xe=A(xe.internalFormat,Ee,te,xe.colorSpace,w.isXRRenderTarget===!0),Ie=Ae(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,Xe,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,z.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Te(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(U){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),G(s.TEXTURE_CUBE_MAP,v,ie);for(let se=0;se<6;se++)if(o&&v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)pe(z.__webglFramebuffer[se][de],w,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,de);else pe(z.__webglFramebuffer[se],w,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);x(v,ie)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Z){let se=w.texture;for(let de=0,xe=se.length;de<xe;de++){let Ee=se[de],te=n.get(Ee);t.bindTexture(s.TEXTURE_2D,te.__webglTexture),G(s.TEXTURE_2D,Ee,ie),pe(z.__webglFramebuffer,w,Ee,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,0),x(Ee,ie)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?se=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(se,Q.__webglTexture),G(se,v,ie),o&&v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)pe(z.__webglFramebuffer[de],w,v,s.COLOR_ATTACHMENT0,se,de);else pe(z.__webglFramebuffer,w,v,s.COLOR_ATTACHMENT0,se,0);x(v,ie)&&_(se),t.unbindTexture()}w.depthBuffer&&Se(w)}function Ze(w){let v=p(w)||o,z=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let Q=0,U=z.length;Q<U;Q++){let Z=z[Q];if(x(Z,v)){let ie=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,se=n.get(Z).__webglTexture;t.bindTexture(ie,se),_(ie),t.unbindTexture()}}}function me(w){if(o&&w.samples>0&&ge(w)===!1){let v=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],z=w.width,Q=w.height,U=s.COLOR_BUFFER_BIT,Z=[],ie=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=n.get(w),de=w.isWebGLMultipleRenderTargets===!0;if(de)for(let xe=0;xe<v.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){Z.push(s.COLOR_ATTACHMENT0+xe),w.depthBuffer&&Z.push(ie);let Ee=se.__ignoreDepthValues!==void 0?se.__ignoreDepthValues:!1;if(Ee===!1&&(w.depthBuffer&&(U|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&(U|=s.STENCIL_BUFFER_BIT)),de&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,se.__webglColorRenderbuffer[xe]),Ee===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[ie]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[ie])),de){let te=n.get(v[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,z,Q,0,0,z,Q,U,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Z)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let xe=0;xe<v.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,se.__webglColorRenderbuffer[xe]);let Ee=n.get(v[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,Ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}}function Ae(w){return Math.min(i.maxSamples,w.samples)}function ge(w){let v=n.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function qe(w){let v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function Re(w,v){let z=w.colorSpace,Q=w.format,U=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Na||z!==mt&&z!==Yt&&(Je.getTransfer(z)===rt?o===!1?e.has("EXT_sRGB")===!0&&Q===jt?(w.format=Na,w.minFilter=Nt,w.generateMipmaps=!1):v=dr.sRGBToLinear(v):(Q!==jt||U!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}this.allocateTextureUnit=P,this.resetTextureUnits=re,this.setTexture2D=V,this.setTexture2DArray=$,this.setTexture3D=K,this.setTextureCube=j,this.rebindTextures=Oe,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ge}function Pg(s,e,t){let n=t.isWebGL2;function i(r,a=Yt){let o,c=Je.getTransfer(a);if(r===zn)return s.UNSIGNED_BYTE;if(r===Vl)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Wl)return s.UNSIGNED_SHORT_5_5_5_1;if(r===cu)return s.BYTE;if(r===lu)return s.SHORT;if(r===lo)return s.UNSIGNED_SHORT;if(r===Hl)return s.INT;if(r===In)return s.UNSIGNED_INT;if(r===xn)return s.FLOAT;if(r===bs)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===hu)return s.ALPHA;if(r===jt)return s.RGBA;if(r===uu)return s.LUMINANCE;if(r===du)return s.LUMINANCE_ALPHA;if(r===ai)return s.DEPTH_COMPONENT;if(r===Gi)return s.DEPTH_STENCIL;if(r===Na)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===fu)return s.RED;if(r===ql)return s.RED_INTEGER;if(r===pu)return s.RG;if(r===Xl)return s.RG_INTEGER;if(r===jl)return s.RGBA_INTEGER;if(r===jr||r===Yr||r===Kr||r===Zr)if(c===rt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===jr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Kr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===jr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Yr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Kr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Zr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ac||r===oc||r===cc||r===lc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ac)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===oc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===cc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===lc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yl)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===hc||r===uc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===hc)return c===rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===uc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===dc||r===fc||r===pc||r===mc||r===gc||r===bc||r===_c||r===xc||r===yc||r===vc||r===Mc||r===Sc||r===Ac||r===wc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===dc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===fc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===pc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===mc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===_c)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===vc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Mc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ac)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wc)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Jr||r===Ec||r===Tc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Jr)return c===rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ec)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Tc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mu||r===Rc||r===Cc||r===Pc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Jr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Rc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Cc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Pc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ri?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Xa=class extends dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Lt=class extends lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),f=this._getHandJoint(l,b);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ja=class extends kn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,g=null,b=t.getContextAttributes(),p=null,f=null,x=[],_=[],A=new je,C=null,T=new dt;T.layers.enable(1),T.viewport=new it;let M=new dt;M.layers.enable(2),M.viewport=new it;let F=[T,M],y=new Xa;y.layers.enable(1),y.layers.enable(2);let E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=x[G];return ee===void 0&&(ee=new ms,x[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=x[G];return ee===void 0&&(ee=new ms,x[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=x[G];return ee===void 0&&(ee=new ms,x[G]=ee),ee.getHandSpace()};function q(G){let ee=_.indexOf(G.inputSource);if(ee===-1)return;let ue=x[ee];ue!==void 0&&(ue.update(G.inputSource,G.frame,l||a),ue.dispatchEvent({type:G.type,data:G.inputSource}))}function re(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",re),i.removeEventListener("inputsourceschange",P);for(let G=0;G<x.length;G++){let ee=_[G];ee!==null&&(_[G]=null,x[G].disconnect(ee))}E=null,I=null,e.setRenderTarget(p),m=null,d=null,h=null,i=null,f=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",re),i.addEventListener("inputsourceschange",P),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:i.renderState.layers===void 0?b.antialias:!0,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new vn(m.framebufferWidth,m.framebufferHeight,{format:jt,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil})}else{let ee=null,ue=null,ye=null;b.depth&&(ye=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=b.stencil?Gi:ai,ue=b.stencil?ri:In);let pe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(pe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new vn(d.textureWidth,d.textureHeight,{format:jt,type:zn,depthTexture:new vr(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0});let Te=e.properties.get(f);Te.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function P(G){for(let ee=0;ee<G.removed.length;ee++){let ue=G.removed[ee],ye=_.indexOf(ue);ye>=0&&(_[ye]=null,x[ye].disconnect(ue))}for(let ee=0;ee<G.added.length;ee++){let ue=G.added[ee],ye=_.indexOf(ue);if(ye===-1){for(let Te=0;Te<x.length;Te++)if(Te>=_.length){_.push(ue),ye=Te;break}else if(_[Te]===null){_[Te]=ue,ye=Te;break}if(ye===-1)break}let pe=x[ye];pe&&pe.connect(ue)}}let D=new N,V=new N;function $(G,ee,ue){D.setFromMatrixPosition(ee.matrixWorld),V.setFromMatrixPosition(ue.matrixWorld);let ye=D.distanceTo(V),pe=ee.projectionMatrix.elements,Te=ue.projectionMatrix.elements,Ne=pe[14]/(pe[10]-1),Se=pe[14]/(pe[10]+1),Oe=(pe[9]+1)/pe[5],O=(pe[9]-1)/pe[5],Ze=(pe[8]-1)/pe[0],me=(Te[8]+1)/Te[0],Ae=Ne*Ze,ge=Ne*me,qe=ye/(-Ze+me),Re=qe*-Ze;ee.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Re),G.translateZ(qe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let w=Ne+qe,v=Se+qe,z=Ae-Re,Q=ge+(ye-Re),U=Oe*Se/v*w,Z=O*Se/v*w;G.projectionMatrix.makePerspective(z,Q,U,Z,w,v),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function K(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;y.near=M.near=T.near=G.near,y.far=M.far=T.far=G.far,(E!==y.near||I!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,I=y.far);let ee=G.parent,ue=y.cameras;K(y,ee);for(let ye=0;ye<ue.length;ye++)K(ue[ye],ee);ue.length===2?$(y,T,M):y.projectionMatrix.copy(T.projectionMatrix),j(G,y,ee)};function j(G,ee,ue){ue===null?G.matrix.copy(ee.matrixWorld):(G.matrix.copy(ue.matrixWorld),G.matrix.invert(),G.matrix.multiply(ee.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Vi*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)};let J=null;function ne(G,ee){if(u=ee.getViewerPose(l||a),g=ee,u!==null){let ue=u.views;m!==null&&(e.setRenderTargetFramebuffer(f,m.framebuffer),e.setRenderTarget(f));let ye=!1;ue.length!==y.cameras.length&&(y.cameras.length=0,ye=!0);for(let pe=0;pe<ue.length;pe++){let Te=ue[pe],Ne=null;if(m!==null)Ne=m.getViewport(Te);else{let Oe=h.getViewSubImage(d,Te);Ne=Oe.viewport,pe===0&&(e.setRenderTargetTextures(f,Oe.colorTexture,d.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(f))}let Se=F[pe];Se===void 0&&(Se=new dt,Se.layers.enable(pe),Se.viewport=new it,F[pe]=Se),Se.matrix.fromArray(Te.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Te.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),pe===0&&(y.matrix.copy(Se.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ye===!0&&y.cameras.push(Se)}}for(let ue=0;ue<x.length;ue++){let ye=_[ue],pe=x[ue];ye!==null&&pe!==void 0&&pe.update(ye,ee,l||a)}J&&J(G,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ce=new nh;ce.setAnimationLoop(ne),this.setAnimationLoop=function(G){J=G},this.dispose=function(){}}};function Lg(s,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,th(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,x,_,A){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,A)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),b(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?c(p,f,x,_):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Et&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Et&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let x=e.get(f).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let _=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*_,t(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,x,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=_*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),e.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,x){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Et&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function b(p,f){let x=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ig(s,e,t,n){let i={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,_){let A=_.program;n.uniformBlockBinding(x,A)}function l(x,_){let A=i[x.id];A===void 0&&(g(x),A=u(x),i[x.id]=A,x.addEventListener("dispose",p));let C=_.program;n.updateUBOMapping(x,C);let T=e.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function u(x){let _=h();x.__bindingPointIndex=_;let A=s.createBuffer(),C=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,C,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,A),A}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=i[x.id],A=x.uniforms,C=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,M=A.length;T<M;T++){let F=Array.isArray(A[T])?A[T]:[A[T]];for(let y=0,E=F.length;y<E;y++){let I=F[y];if(m(I,T,y,C)===!0){let q=I.__offset,re=Array.isArray(I.value)?I.value:[I.value],P=0;for(let D=0;D<re.length;D++){let V=re[D],$=b(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,q+P,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,P),P+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,q,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(x,_,A,C){let T=x.value,M=_+"_"+A;if(C[M]===void 0)return typeof T=="number"||typeof T=="boolean"?C[M]=T:C[M]=T.clone(),!0;{let F=C[M];if(typeof T=="number"||typeof T=="boolean"){if(F!==T)return C[M]=T,!0}else if(F.equals(T)===!1)return F.copy(T),!0}return!1}function g(x){let _=x.uniforms,A=0,C=16;for(let M=0,F=_.length;M<F;M++){let y=Array.isArray(_[M])?_[M]:[_[M]];for(let E=0,I=y.length;E<I;E++){let q=y[E],re=Array.isArray(q.value)?q.value:[q.value];for(let P=0,D=re.length;P<D;P++){let V=re[P],$=b(V),K=A%C;K!==0&&C-K<$.boundary&&(A+=C-K),q.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=A,A+=$.storage}}}let T=A%C;return T>0&&(A+=C-T),x.__size=A,x.__cache={},this}function b(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){let _=x.target;_.removeEventListener("dispose",p);let A=a.indexOf(_.__bindingPointIndex);a.splice(A,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function f(){for(let x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:c,update:l,dispose:f}}var ui=class{constructor(e={}){let{canvas:t=Gu(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let m=new Uint32Array(4),g=new Int32Array(4),b=null,p=null,f=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ct,this._useLegacyLights=!1,this.toneMapping=Un,this.toneMappingExposure=1;let _=this,A=!1,C=0,T=0,M=null,F=-1,y=null,E=new it,I=new it,q=null,re=new Pe(0),P=0,D=t.width,V=t.height,$=1,K=null,j=null,J=new it(0,0,D,V),ne=new it(0,0,D,V),ce=!1,G=new xs,ee=!1,ue=!1,ye=null,pe=new We,Te=new je,Ne=new N,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Oe(){return M===null?$:1}let O=n;function Ze(S,L){for(let B=0;B<S.length;B++){let H=S[B],k=t.getContext(H,L);if(k!==null)return k}return null}try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",R,!1),t.addEventListener("webglcontextcreationerror",X,!1),O===null){let L=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&L.shift(),O=Ze(L,S),O===null)throw Ze(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let me,Ae,ge,qe,Re,w,v,z,Q,U,Z,ie,se,de,xe,Ee,te,Xe,Ie,Ce,ve,be,De,Ke;function oe(){me=new Qp(O),Ae=new Xp(O,me,e),me.init(Ae),be=new Pg(O,me,Ae),ge=new Rg(O,me,Ae),qe=new tm(O),Re=new gg,w=new Cg(O,me,ge,Re,Ae,be,qe),v=new Yp(_),z=new Jp(_),Q=new cd(O,Ae),De=new Wp(O,me,Q,Ae),U=new $p(O,Q,qe,De),Z=new rm(O,U,Q,qe),Ie=new sm(O,Ae,w),Ee=new jp(Re),ie=new mg(_,v,z,me,Ae,De,Ee),se=new Lg(_,Re),de=new _g,xe=new Ag(me,Ae),Xe=new Vp(_,v,z,ge,Z,d,c),te=new Tg(_,Z,Ae),Ke=new Ig(O,qe,Ae,ge),Ce=new qp(O,me,qe,Ae),ve=new em(O,me,qe,Ae),qe.programs=ie.programs,_.capabilities=Ae,_.extensions=me,_.properties=Re,_.renderLists=de,_.shadowMap=te,_.state=ge,_.info=qe}oe();let ae=new ja(_,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(S){S!==void 0&&($=S,this.setSize(D,V,!1))},this.getSize=function(S){return S.set(D,V)},this.setSize=function(S,L,B=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=S,V=L,t.width=Math.floor(S*$),t.height=Math.floor(L*$),B===!0&&(t.style.width=S+"px",t.style.height=L+"px"),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(D*$,V*$).floor()},this.setDrawingBufferSize=function(S,L,B){D=S,V=L,$=B,t.width=Math.floor(S*B),t.height=Math.floor(L*B),this.setViewport(0,0,S,L)},this.getCurrentViewport=function(S){return S.copy(E)},this.getViewport=function(S){return S.copy(J)},this.setViewport=function(S,L,B,H){S.isVector4?J.set(S.x,S.y,S.z,S.w):J.set(S,L,B,H),ge.viewport(E.copy(J).multiplyScalar($).floor())},this.getScissor=function(S){return S.copy(ne)},this.setScissor=function(S,L,B,H){S.isVector4?ne.set(S.x,S.y,S.z,S.w):ne.set(S,L,B,H),ge.scissor(I.copy(ne).multiplyScalar($).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(S){ge.setScissorTest(ce=S)},this.setOpaqueSort=function(S){K=S},this.setTransparentSort=function(S){j=S},this.getClearColor=function(S){return S.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(S=!0,L=!0,B=!0){let H=0;if(S){let k=!1;if(M!==null){let _e=M.texture.format;k=_e===jl||_e===Xl||_e===ql}if(k){let _e=M.texture.type,Me=_e===zn||_e===In||_e===lo||_e===ri||_e===Vl||_e===Wl,Le=Xe.getClearColor(),Ue=Xe.getClearAlpha(),Ge=Le.r,Fe=Le.g,ke=Le.b;Me?(m[0]=Ge,m[1]=Fe,m[2]=ke,m[3]=Ue,O.clearBufferuiv(O.COLOR,0,m)):(g[0]=Ge,g[1]=Fe,g[2]=ke,g[3]=Ue,O.clearBufferiv(O.COLOR,0,g))}else H|=O.COLOR_BUFFER_BIT}L&&(H|=O.DEPTH_BUFFER_BIT),B&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",R,!1),t.removeEventListener("webglcontextcreationerror",X,!1),de.dispose(),xe.dispose(),Re.dispose(),v.dispose(),z.dispose(),Z.dispose(),De.dispose(),Ke.dispose(),ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",_t),ae.removeEventListener("sessionend",et),ye&&(ye.dispose(),ye=null),xt.stop()};function W(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=qe.autoReset,L=te.enabled,B=te.autoUpdate,H=te.needsUpdate,k=te.type;oe(),qe.autoReset=S,te.enabled=L,te.autoUpdate=B,te.needsUpdate=H,te.type=k}function X(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Y(S){let L=S.target;L.removeEventListener("dispose",Y),fe(L)}function fe(S){le(S),Re.remove(S)}function le(S){let L=Re.get(S).programs;L!==void 0&&(L.forEach(function(B){ie.releaseProgram(B)}),S.isShaderMaterial&&ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,B,H,k,_e){L===null&&(L=Se);let Me=k.isMesh&&k.matrixWorld.determinant()<0,Le=Ah(S,L,B,H,k);ge.setMaterial(H,Me);let Ue=B.index,Ge=1;if(H.wireframe===!0){if(Ue=U.getWireframeAttribute(B),Ue===void 0)return;Ge=2}let Fe=B.drawRange,ke=B.attributes.position,ut=Fe.start*Ge,zt=(Fe.start+Fe.count)*Ge;_e!==null&&(ut=Math.max(ut,_e.start*Ge),zt=Math.min(zt,(_e.start+_e.count)*Ge)),Ue!==null?(ut=Math.max(ut,0),zt=Math.min(zt,Ue.count)):ke!=null&&(ut=Math.max(ut,0),zt=Math.min(zt,ke.count));let yt=zt-ut;if(yt<0||yt===1/0)return;De.setup(k,H,Le,B,Ue);let un,ot=Ce;if(Ue!==null&&(un=Q.get(Ue),ot=ve,ot.setIndex(un)),k.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*Oe()),ot.setMode(O.LINES)):ot.setMode(O.TRIANGLES);else if(k.isLine){let He=H.linewidth;He===void 0&&(He=1),ge.setLineWidth(He*Oe()),k.isLineSegments?ot.setMode(O.LINES):k.isLineLoop?ot.setMode(O.LINE_LOOP):ot.setMode(O.LINE_STRIP)}else k.isPoints?ot.setMode(O.POINTS):k.isSprite&&ot.setMode(O.TRIANGLES);if(k.isBatchedMesh)ot.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)ot.renderInstances(ut,yt,k.count);else if(B.isInstancedBufferGeometry){let He=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Vr=Math.min(B.instanceCount,He);ot.renderInstances(ut,yt,Vr)}else ot.render(ut,yt)};function we(S,L,B){S.transparent===!0&&S.side===Bt&&S.forceSinglePass===!1?(S.side=Et,S.needsUpdate=!0,Ps(S,L,B),S.side=cn,S.needsUpdate=!0,Ps(S,L,B),S.side=Bt):Ps(S,L,B)}this.compile=function(S,L,B=null){B===null&&(B=S),p=xe.get(B),p.init(),x.push(p),B.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),S!==B&&S.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights(_._useLegacyLights);let H=new Set;return S.traverse(function(k){let _e=k.material;if(_e)if(Array.isArray(_e))for(let Me=0;Me<_e.length;Me++){let Le=_e[Me];we(Le,B,k),H.add(Le)}else we(_e,B,k),H.add(_e)}),x.pop(),p=null,H},this.compileAsync=function(S,L,B=null){let H=this.compile(S,L,B);return new Promise(k=>{function _e(){if(H.forEach(function(Me){Re.get(Me).currentProgram.isReady()&&H.delete(Me)}),H.size===0){k(S);return}setTimeout(_e,10)}me.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ze=null;function $e(S){ze&&ze(S)}function _t(){xt.stop()}function et(){xt.start()}let xt=new nh;xt.setAnimationLoop($e),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(S){ze=S,ae.setAnimationLoop(S),S===null?xt.stop():xt.start()},ae.addEventListener("sessionstart",_t),ae.addEventListener("sessionend",et),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,L,M),p=xe.get(S,x.length),p.init(),x.push(p),pe.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),G.setFromProjectionMatrix(pe),ue=this.localClippingEnabled,ee=Ee.init(this.clippingPlanes,ue),b=de.get(S,f.length),b.init(),f.push(b),Wt(S,L,0,_.sortObjects),b.finish(),_.sortObjects===!0&&b.sort(K,j),this.info.render.frame++,ee===!0&&Ee.beginShadows();let B=p.state.shadowsArray;if(te.render(B,S,L),ee===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),Xe.render(b,S),p.setupLights(_._useLegacyLights),L.isArrayCamera){let H=L.cameras;for(let k=0,_e=H.length;k<_e;k++){let Me=H[k];hn(b,S,Me,Me.viewport)}}else hn(b,S,L);M!==null&&(w.updateMultisampleRenderTarget(M),w.updateRenderTargetMipmap(M)),S.isScene===!0&&S.onAfterRender(_,S,L),De.resetDefaultState(),F=-1,y=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,f.pop(),f.length>0?b=f[f.length-1]:b=null};function Wt(S,L,B,H){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||G.intersectsSprite(S)){H&&Ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pe);let Me=Z.update(S),Le=S.material;Le.visible&&b.push(S,Me,Le,B,Ne.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||G.intersectsObject(S))){let Me=Z.update(S),Le=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ne.copy(S.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ne.copy(Me.boundingSphere.center)),Ne.applyMatrix4(S.matrixWorld).applyMatrix4(pe)),Array.isArray(Le)){let Ue=Me.groups;for(let Ge=0,Fe=Ue.length;Ge<Fe;Ge++){let ke=Ue[Ge],ut=Le[ke.materialIndex];ut&&ut.visible&&b.push(S,Me,ut,B,Ne.z,ke)}}else Le.visible&&b.push(S,Me,Le,B,Ne.z,null)}}let _e=S.children;for(let Me=0,Le=_e.length;Me<Le;Me++)Wt(_e[Me],L,B,H)}function hn(S,L,B,H){let k=S.opaque,_e=S.transmissive,Me=S.transparent;p.setupLightsView(B),ee===!0&&Ee.setGlobalState(_.clippingPlanes,B),_e.length>0&&Hr(k,_e,L,B),H&&ge.viewport(E.copy(H)),k.length>0&&Tn(k,L,B),_e.length>0&&Tn(_e,L,B),Me.length>0&&Tn(Me,L,B),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Hr(S,L,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;let _e=Ae.isWebGL2;ye===null&&(ye=new vn(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")?bs:zn,minFilter:Fn,samples:_e?4:0})),_.getDrawingBufferSize(Te),_e?ye.setSize(Te.x,Te.y):ye.setSize(ur(Te.x),ur(Te.y));let Me=_.getRenderTarget();_.setRenderTarget(ye),_.getClearColor(re),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let Le=_.toneMapping;_.toneMapping=Un,Tn(S,B,H),w.updateMultisampleRenderTarget(ye),w.updateRenderTargetMipmap(ye);let Ue=!1;for(let Ge=0,Fe=L.length;Ge<Fe;Ge++){let ke=L[Ge],ut=ke.object,zt=ke.geometry,yt=ke.material,un=ke.group;if(yt.side===Bt&&ut.layers.test(H.layers)){let ot=yt.side;yt.side=Et,yt.needsUpdate=!0,Yo(ut,B,H,zt,yt,un),yt.side=ot,yt.needsUpdate=!0,Ue=!0}}Ue===!0&&(w.updateMultisampleRenderTarget(ye),w.updateRenderTargetMipmap(ye)),_.setRenderTarget(Me),_.setClearColor(re,P),_.toneMapping=Le}function Tn(S,L,B){let H=L.isScene===!0?L.overrideMaterial:null;for(let k=0,_e=S.length;k<_e;k++){let Me=S[k],Le=Me.object,Ue=Me.geometry,Ge=H===null?Me.material:H,Fe=Me.group;Le.layers.test(B.layers)&&Yo(Le,L,B,Ue,Ge,Fe)}}function Yo(S,L,B,H,k,_e){S.onBeforeRender(_,L,B,H,k,_e),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(_,L,B,H,S,_e),k.transparent===!0&&k.side===Bt&&k.forceSinglePass===!1?(k.side=Et,k.needsUpdate=!0,_.renderBufferDirect(B,L,H,k,S,_e),k.side=cn,k.needsUpdate=!0,_.renderBufferDirect(B,L,H,k,S,_e),k.side=Bt):_.renderBufferDirect(B,L,H,k,S,_e),S.onAfterRender(_,L,B,H,k,_e)}function Ps(S,L,B){L.isScene!==!0&&(L=Se);let H=Re.get(S),k=p.state.lights,_e=p.state.shadowsArray,Me=k.state.version,Le=ie.getParameters(S,k.state,_e,L,B),Ue=ie.getProgramCacheKey(Le),Ge=H.programs;H.environment=S.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(S.isMeshStandardMaterial?z:v).get(S.envMap||H.environment),Ge===void 0&&(S.addEventListener("dispose",Y),Ge=new Map,H.programs=Ge);let Fe=Ge.get(Ue);if(Fe!==void 0){if(H.currentProgram===Fe&&H.lightsStateVersion===Me)return Zo(S,Le),Fe}else Le.uniforms=ie.getUniforms(S),S.onBuild(B,Le,_),S.onBeforeCompile(Le,_),Fe=ie.acquireProgram(Le,Ue),Ge.set(Ue,Fe),H.uniforms=Le.uniforms;let ke=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ke.clippingPlanes=Ee.uniform),Zo(S,Le),H.needsLights=Eh(S),H.lightsStateVersion=Me,H.needsLights&&(ke.ambientLightColor.value=k.state.ambient,ke.lightProbe.value=k.state.probe,ke.directionalLights.value=k.state.directional,ke.directionalLightShadows.value=k.state.directionalShadow,ke.spotLights.value=k.state.spot,ke.spotLightShadows.value=k.state.spotShadow,ke.rectAreaLights.value=k.state.rectArea,ke.ltc_1.value=k.state.rectAreaLTC1,ke.ltc_2.value=k.state.rectAreaLTC2,ke.pointLights.value=k.state.point,ke.pointLightShadows.value=k.state.pointShadow,ke.hemisphereLights.value=k.state.hemi,ke.directionalShadowMap.value=k.state.directionalShadowMap,ke.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ke.spotShadowMap.value=k.state.spotShadowMap,ke.spotLightMatrix.value=k.state.spotLightMatrix,ke.spotLightMap.value=k.state.spotLightMap,ke.pointShadowMap.value=k.state.pointShadowMap,ke.pointShadowMatrix.value=k.state.pointShadowMatrix),H.currentProgram=Fe,H.uniformsList=null,Fe}function Ko(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=Fi.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function Zo(S,L){let B=Re.get(S);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function Ah(S,L,B,H,k){L.isScene!==!0&&(L=Se),w.resetTextureUnits();let _e=L.fog,Me=H.isMeshStandardMaterial?L.environment:null,Le=M===null?_.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:mt,Ue=(H.isMeshStandardMaterial?z:v).get(H.envMap||Me),Ge=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Fe=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ke=!!B.morphAttributes.position,ut=!!B.morphAttributes.normal,zt=!!B.morphAttributes.color,yt=Un;H.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(yt=_.toneMapping);let un=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ot=un!==void 0?un.length:0,He=Re.get(H),Vr=p.state.lights;if(ee===!0&&(ue===!0||S!==y)){let qt=S===y&&H.id===F;Ee.setState(H,S,qt)}let ht=!1;H.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Vr.state.version||He.outputColorSpace!==Le||k.isBatchedMesh&&He.batching===!1||!k.isBatchedMesh&&He.batching===!0||k.isInstancedMesh&&He.instancing===!1||!k.isInstancedMesh&&He.instancing===!0||k.isSkinnedMesh&&He.skinning===!1||!k.isSkinnedMesh&&He.skinning===!0||k.isInstancedMesh&&He.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&He.instancingColor===!1&&k.instanceColor!==null||He.envMap!==Ue||H.fog===!0&&He.fog!==_e||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ee.numPlanes||He.numIntersection!==Ee.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==Fe||He.morphTargets!==ke||He.morphNormals!==ut||He.morphColors!==zt||He.toneMapping!==yt||Ae.isWebGL2===!0&&He.morphTargetsCount!==ot)&&(ht=!0):(ht=!0,He.__version=H.version);let Zn=He.currentProgram;ht===!0&&(Zn=Ps(H,L,k));let Jo=!1,is=!1,Wr=!1,Mt=Zn.getUniforms(),Jn=He.uniforms;if(ge.useProgram(Zn.program)&&(Jo=!0,is=!0,Wr=!0),H.id!==F&&(F=H.id,is=!0),Jo||y!==S){Mt.setValue(O,"projectionMatrix",S.projectionMatrix),Mt.setValue(O,"viewMatrix",S.matrixWorldInverse);let qt=Mt.map.cameraPosition;qt!==void 0&&qt.setValue(O,Ne.setFromMatrixPosition(S.matrixWorld)),Ae.logarithmicDepthBuffer&&Mt.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Mt.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,is=!0,Wr=!0)}if(k.isSkinnedMesh){Mt.setOptional(O,k,"bindMatrix"),Mt.setOptional(O,k,"bindMatrixInverse");let qt=k.skeleton;qt&&(Ae.floatVertexTextures?(qt.boneTexture===null&&qt.computeBoneTexture(),Mt.setValue(O,"boneTexture",qt.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(Mt.setOptional(O,k,"batchingTexture"),Mt.setValue(O,"batchingTexture",k._matricesTexture,w));let qr=B.morphAttributes;if((qr.position!==void 0||qr.normal!==void 0||qr.color!==void 0&&Ae.isWebGL2===!0)&&Ie.update(k,B,Zn),(is||He.receiveShadow!==k.receiveShadow)&&(He.receiveShadow=k.receiveShadow,Mt.setValue(O,"receiveShadow",k.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Jn.envMap.value=Ue,Jn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),is&&(Mt.setValue(O,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&wh(Jn,Wr),_e&&H.fog===!0&&se.refreshFogUniforms(Jn,_e),se.refreshMaterialUniforms(Jn,H,$,V,ye),Fi.upload(O,Ko(He),Jn,w)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Fi.upload(O,Ko(He),Jn,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Mt.setValue(O,"center",k.center),Mt.setValue(O,"modelViewMatrix",k.modelViewMatrix),Mt.setValue(O,"normalMatrix",k.normalMatrix),Mt.setValue(O,"modelMatrix",k.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let qt=H.uniformsGroups;for(let Xr=0,Th=qt.length;Xr<Th;Xr++)if(Ae.isWebGL2){let Qo=qt[Xr];Ke.update(Qo,Zn),Ke.bind(Qo,Zn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Zn}function wh(S,L){S.ambientLightColor.needsUpdate=L,S.lightProbe.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function Eh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(S,L,B){Re.get(S.texture).__webglTexture=L,Re.get(S.depthTexture).__webglTexture=B;let H=Re.get(S);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,L){let B=Re.get(S);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,B=0){M=S,C=L,T=B;let H=!0,k=null,_e=!1,Me=!1;if(S){let Ue=Re.get(S);Ue.__useDefaultFramebuffer!==void 0?(ge.bindFramebuffer(O.FRAMEBUFFER,null),H=!1):Ue.__webglFramebuffer===void 0?w.setupRenderTarget(S):Ue.__hasExternalTextures&&w.rebindTextures(S,Re.get(S.texture).__webglTexture,Re.get(S.depthTexture).__webglTexture);let Ge=S.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Me=!0);let Fe=Re.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Fe[L])?k=Fe[L][B]:k=Fe[L],_e=!0):Ae.isWebGL2&&S.samples>0&&w.useMultisampledRTT(S)===!1?k=Re.get(S).__webglMultisampledFramebuffer:Array.isArray(Fe)?k=Fe[B]:k=Fe,E.copy(S.viewport),I.copy(S.scissor),q=S.scissorTest}else E.copy(J).multiplyScalar($).floor(),I.copy(ne).multiplyScalar($).floor(),q=ce;if(ge.bindFramebuffer(O.FRAMEBUFFER,k)&&Ae.drawBuffers&&H&&ge.drawBuffers(S,k),ge.viewport(E),ge.scissor(I),ge.setScissorTest(q),_e){let Ue=Re.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ue.__webglTexture,B)}else if(Me){let Ue=Re.get(S.texture),Ge=L||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.__webglTexture,B||0,Ge)}F=-1},this.readRenderTargetPixels=function(S,L,B,H,k,_e,Me){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Me!==void 0&&(Le=Le[Me]),Le){ge.bindFramebuffer(O.FRAMEBUFFER,Le);try{let Ue=S.texture,Ge=Ue.format,Fe=Ue.type;if(Ge!==jt&&be.convert(Ge)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ke=Fe===bs&&(me.has("EXT_color_buffer_half_float")||Ae.isWebGL2&&me.has("EXT_color_buffer_float"));if(Fe!==zn&&be.convert(Fe)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Fe===xn&&(Ae.isWebGL2||me.has("OES_texture_float")||me.has("WEBGL_color_buffer_float")))&&!ke){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-H&&B>=0&&B<=S.height-k&&O.readPixels(L,B,H,k,be.convert(Ge),be.convert(Fe),_e)}finally{let Ue=M!==null?Re.get(M).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Ue)}}},this.copyFramebufferToTexture=function(S,L,B=0){let H=Math.pow(2,-B),k=Math.floor(L.image.width*H),_e=Math.floor(L.image.height*H);w.setTexture2D(L,0),O.copyTexSubImage2D(O.TEXTURE_2D,B,0,0,S.x,S.y,k,_e),ge.unbindTexture()},this.copyTextureToTexture=function(S,L,B,H=0){let k=L.image.width,_e=L.image.height,Me=be.convert(B.format),Le=be.convert(B.type);w.setTexture2D(B,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment),L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,H,S.x,S.y,k,_e,Me,Le,L.image.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,H,S.x,S.y,L.mipmaps[0].width,L.mipmaps[0].height,Me,L.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,H,S.x,S.y,Me,Le,L.image),H===0&&B.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),ge.unbindTexture()},this.copyTextureToTexture3D=function(S,L,B,H,k=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let _e=S.max.x-S.min.x+1,Me=S.max.y-S.min.y+1,Le=S.max.z-S.min.z+1,Ue=be.convert(H.format),Ge=be.convert(H.type),Fe;if(H.isData3DTexture)w.setTexture3D(H,0),Fe=O.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)w.setTexture2DArray(H,0),Fe=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let ke=O.getParameter(O.UNPACK_ROW_LENGTH),ut=O.getParameter(O.UNPACK_IMAGE_HEIGHT),zt=O.getParameter(O.UNPACK_SKIP_PIXELS),yt=O.getParameter(O.UNPACK_SKIP_ROWS),un=O.getParameter(O.UNPACK_SKIP_IMAGES),ot=B.isCompressedTexture?B.mipmaps[k]:B.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,ot.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ot.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,S.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,S.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,S.min.z),B.isDataTexture||B.isData3DTexture?O.texSubImage3D(Fe,k,L.x,L.y,L.z,_e,Me,Le,Ue,Ge,ot.data):B.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(Fe,k,L.x,L.y,L.z,_e,Me,Le,Ue,ot.data)):O.texSubImage3D(Fe,k,L.x,L.y,L.z,_e,Me,Le,Ue,Ge,ot),O.pixelStorei(O.UNPACK_ROW_LENGTH,ke),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut),O.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),O.pixelStorei(O.UNPACK_SKIP_ROWS,yt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,un),k===0&&H.generateMipmaps&&O.generateMipmap(Fe),ge.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),ge.unbindTexture()},this.resetState=function(){C=0,T=0,M=null,ge.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ho?"display-p3":"srgb",t.unpackColorSpace=Je.workingColorSpace===Dr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ct?oi:Zl}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===oi?ct:mt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ya=class extends ui{};Ya.prototype.isWebGL1Renderer=!0;var Gn=class extends lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ct=new N,vs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=on(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=on(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=on(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=on(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var yl=new N,vl=new it,Ml=new it,Dg=new N,Sl=new We,$s=new N,va=new Ht,Al=new We,Ma=new Wi,Mr=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rc,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new It),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$s),this.boundingBox.expandByPoint($s)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$s),this.boundingSphere.expandByPoint($s)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),e.ray.intersectsSphere(va)!==!1&&(Al.copy(i).invert(),Ma.copy(e.ray).applyMatrix4(Al),!(this.boundingBox!==null&&Ma.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ma)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ou?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;vl.fromBufferAttribute(i.attributes.skinIndex,e),Ml.fromBufferAttribute(i.attributes.skinWeight,e),yl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Ml.getComponent(r);if(a!==0){let o=vl.getComponent(r);Sl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Dg.copy(yl).applyMatrix4(Sl),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Ms=class extends lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ka=class extends Tt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=pt,u=pt,h,d){super(null,a,o,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wl=new We,Og=new We,Sr=class s{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Og;wl.multiplyMatrices(o,t[r]),wl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ka(t,e,e,jt,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ms),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},di=class extends at{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Li=new We,El=new We,er=[],Tl=new It,Ug=new We,cs=new tt,ls=new Ht,Ar=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ug)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new It),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Li),Tl.copy(e.boundingBox).applyMatrix4(Li),this.boundingBox.union(Tl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Li),ls.copy(e.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(n),e.ray.intersectsSphere(ls)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Li),El.multiplyMatrices(n,Li),cs.matrixWorld=El,cs.raycast(e,er);for(let a=0,o=er.length;a<o;a++){let c=er[a];c.instanceId=r,c.object=this,t.push(c)}er.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ss=class extends Vt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rl=new N,Cl=new N,Pl=new We,Sa=new Wi,tr=new Ht,ji=class extends lt{constructor(e=new Ut,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Rl.fromBufferAttribute(t,i-1),Cl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Rl.distanceTo(Cl);e.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(i),tr.radius+=r,e.ray.intersectsSphere(tr)===!1)return;Pl.copy(i).invert(),Sa.copy(e.ray).applyMatrix4(Pl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new N,u=new N,h=new N,d=new N,m=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let f=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let _=f,A=x-1;_<A;_+=m){let C=g.getX(_),T=g.getX(_+1);if(l.fromBufferAttribute(p,C),u.fromBufferAttribute(p,T),Sa.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let F=e.ray.origin.distanceTo(d);F<e.near||F>e.far||t.push({distance:F,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,a.start),x=Math.min(p.count,a.start+a.count);for(let _=f,A=x-1;_<A;_+=m){if(l.fromBufferAttribute(p,_),u.fromBufferAttribute(p,_+1),Sa.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(d);T<e.near||T>e.far||t.push({distance:T,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Nl=new N,Ll=new N,wr=class extends ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Nl.fromBufferAttribute(t,i),Ll.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nl.distanceTo(Ll);e.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Er=class extends ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fi=class extends Vt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Il=new We,Za=new Wi,nr=new Ht,ir=new N,Yi=class extends lt{constructor(e=new Ut,t=new fi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(i),nr.radius+=r,e.ray.intersectsSphere(nr)===!1)return;Il.copy(i).invert(),Za.copy(e.ray).applyMatrix4(Il);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=d,b=m;g<b;g++){let p=l.getX(g);ir.fromBufferAttribute(h,p),Dl(ir,p,c,i,e,t,this)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=d,b=m;g<b;g++)ir.fromBufferAttribute(h,g),Dl(ir,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dl(s,e,t,n,i,r,a){let o=Za.distanceSqToPoint(s);if(o<t){let c=new N;Za.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var Sn=class extends Vt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zt=class extends Sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function sr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function zg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ol(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function ch(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Hn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ja=class extends Hn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=e,o=2*t-n;break;case Ic:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lc:a=e,c=2*n-t;break;case Ic:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),b=g*g,p=b*g,f=-d*p+2*d*b-d*g,x=(1+d)*p+(-1.5-2*d)*b+(-.5+d)*g+1,_=(-1-m)*p+(1.5+m)*b+.5*g,A=m*p-m*b;for(let C=0;C!==o;++C)r[C]=f*a[u+C]+x*a[l+C]+_*a[c+C]+A*a[h+C];return r}},Qa=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},$a=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sr(t,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sr(e.times,Array),values:sr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hi:t=this.InterpolantFactoryMethodDiscrete;break;case li:t=this.InterpolantFactoryMethodLinear;break;case Qr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hi;case this.InterpolantFactoryMethodLinear:return li;case this.InterpolantFactoryMethodSmooth:return Qr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&zg(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,m=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[d+g]||b!==t[m+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=li;var Vn=class extends Jt{};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=Hi;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Jt{};Tr.prototype.ValueTypeName="color";var An=class extends Jt{};An.prototype.ValueTypeName="number";var eo=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ln=class extends Jt{InterpolantFactoryMethodLinear(e){return new eo(this.times,this.values,this.getValueSize(),e)}};ln.prototype.ValueTypeName="quaternion";ln.prototype.DefaultInterpolation=li;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Jt{};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Hi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends Jt{};wn.prototype.ValueTypeName="vector";var Rr=class{constructor(e,t=-1,n,i=gu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=sn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Bg(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Jt.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Fg(c);c=Ol(c,1,u),l=Ol(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new An(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,m,g,b){if(m.length!==0){let p=[],f=[];ch(m,p,f,g),p.length!==0&&b.push(new h(d,p,f))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let m={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)m[d[g].morphTargets[b]]=-1;for(let b in m){let p=[],f=[];for(let x=0;x!==d[g].morphTargets.length;++x){let _=d[g];p.push(_.time),f.push(_.morphTarget===b?1:0)}i.push(new An(".morphTargetInfluence["+b+"]",p,f))}c=m.length*a}else{let m=".bones["+t[h].name+"]";n(wn,m+".position",d,"pos",i),n(ln,m+".quaternion",d,"rot",i),n(wn,m+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function kg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return An;case"vector":case"vector2":case"vector3":case"vector4":return wn;case"color":return Tr;case"quaternion":return ln;case"bool":case"boolean":return Vn;case"string":return Wn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Bg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=kg(s.type);if(s.times===void 0){let t=[],n=[];ch(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Dn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},to=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},Gg=new to,En=class{constructor(e){this.manager=e!==void 0?e:Gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};En.DEFAULT_MATERIAL_NAME="__DEFAULT";var bn={},no=class extends Error{constructor(e,t){super(e),this.response=t}},As=class extends En{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Dn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(bn[e]!==void 0){bn[e].push({onLoad:t,onProgress:n,onError:i});return}bn[e]=[],bn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=bn[e],h=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),m=d?parseInt(d):0,g=m!==0,b=0,p=new ReadableStream({start(f){x();function x(){h.read().then(({done:_,value:A})=>{if(_)f.close();else{b+=A.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:m});for(let T=0,M=u.length;T<M;T++){let F=u[T];F.onProgress&&F.onProgress(C)}f.enqueue(A),x()}})}}});return new Response(p)}else throw new no(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(d);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{Dn.add(e,l);let u=bn[e];delete bn[e];for(let h=0,d=u.length;h<d;h++){let m=u[h];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=bn[e];if(u===void 0)throw this.manager.itemError(e),l;delete bn[e];for(let h=0,d=u.length;h<d;h++){let m=u[h];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var io=class extends En{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Dn.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=_s("img");function c(){u(),Dn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Cr=class extends En{constructor(e){super(e)}load(e,t,n,i){let r=new Tt,a=new io(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ki=class extends lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Zi=class extends Ki{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Aa=new We,Ul=new N,zl=new N,ws=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ul),zl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zl),t.updateMatrixWorld(),Aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},so=class extends ws{constructor(){super(new dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Vi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pr=class extends Ki{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new so}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Fl=new We,hs=new N,wa=new N,ro=class extends ws{constructor(){super(new dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hs.setFromMatrixPosition(e.matrixWorld),n.position.copy(hs),wa.copy(n.position),wa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wa),n.updateMatrixWorld(),i.makeTranslation(-hs.x,-hs.y,-hs.z),Fl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl)}},qn=class extends Ki{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ro}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ao=class extends ws{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xn=class extends Ki{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.shadow=new ao}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var jn=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nr=class extends En{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Dn.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Dn.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Dn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Dn.add(e,c),r.manager.itemStart(e)}};var po="\\[\\]\\.:\\/",Hg=new RegExp("["+po+"]","g"),mo="[^"+po+"]",Vg="[^"+po.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",mo),qg=/(WCOD+)?/.source.replace("WCOD",Vg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mo),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mo),Yg=new RegExp("^"+Wg+qg+Xg+jg+"$"),Kg=["material","materials","bones","map"],oo=class{constructor(e,t,n){let i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hg,"")}static parseTrackName(e){let t=Yg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=oo;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function go(s,e){if(e===Kl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ts||e===Ir){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ts)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var mi=class extends En{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new So(t)}),this.register(function(t){return new Lo(t)}),this.register(function(t){return new Io(t)}),this.register(function(t){return new Do(t)}),this.register(function(t){return new wo(t)}),this.register(function(t){return new Eo(t)}),this.register(function(t){return new To(t)}),this.register(function(t){return new Ro(t)}),this.register(function(t){return new Mo(t)}),this.register(function(t){return new Co(t)}),this.register(function(t){return new Ao(t)}),this.register(function(t){return new No(t)}),this.register(function(t){return new Po(t)}),this.register(function(t){return new yo(t)}),this.register(function(t){return new Oo(t)}),this.register(function(t){return new Uo(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=jn.extractUrlBase(e);a=jn.resolveURL(l,this.path)}else a=jn.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new As(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ph){try{a[Ye.KHR_BINARY_GLTF]=new zo(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Wo(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ye.KHR_MATERIALS_UNLIT:a[h]=new vo;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[h]=new Fo(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[h]=new ko;break;case Ye.KHR_MESH_QUANTIZATION:a[h]=new Bo;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Zg(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yo=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Pe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],mt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qn(u),l.distance=h;break;case"spot":l=new Pr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Kn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},vo=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let i=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],mt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ct))}return Promise.all(i)}},Mo=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},So=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(o,o)}return Promise.all(r)}},Ao=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},wo=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],mt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,ct)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Eo=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},To=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(o[0],o[1],o[2],mt),Promise.all(r)}},Ro=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Co=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(o[0],o[1],o[2],mt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,ct)),Promise.all(r)}},Po=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},No=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Lo=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Io=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Do=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Oo=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(m),u,h,d,i.mode,i.filter),m})})}else return null}},Uo=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Qt.TRIANGLES&&l.mode!==Qt.TRIANGLE_STRIP&&l.mode!==Qt.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,m=[];for(let g of h){let b=new We,p=new N,f=new rn,x=new N(1,1,1),_=new Ar(g.geometry,g.material,d);for(let A=0;A<d;A++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,A),c.SCALE&&x.fromBufferAttribute(c.SCALE,A),_.setMatrixAt(A,b.compose(p,f,x));for(let A in c)if(A==="_COLOR_0"){let C=c[A];_.instanceColor=new di(C.array,C.itemSize,C.normalized)}else A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"&&g.geometry.setAttribute(A,c[A]);lt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),m.push(_)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},ph="glTF",Rs=12,hh={JSON:1313821514,BIN:5130562},zo=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ph)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Rs,r=new DataView(e,Rs),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===hh.JSON){let l=new Uint8Array(e,Rs+a,o);this.content=n.decode(l)}else if(c===hh.BIN){let l=Rs+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fo=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=Ho[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Ho[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],m=$i[d.componentType];l[h]=m.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(m){for(let g in m.attributes){let b=m.attributes[g],p=c[g];p!==void 0&&(b.normalized=p)}h(m)},o,l,mt,d)})})}},ko=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Bo=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Ur=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,d=h*h,m=d*h,g=e*l,b=g-l,p=-2*m+3*d,f=m-d,x=1-p,_=f-d+h;for(let A=0;A!==o;A++){let C=a[b+A+o],T=a[b+A+c]*u,M=a[g+A+o],F=a[g+A]*u;r[A]=x*C+_*T+p*M+f*F}return r}},Jg=new rn,Go=class extends Ur{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Jg.fromArray(r).normalize().toArray(r),r}},Qt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$i={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uh={9728:pt,9729:Nt,9984:ar,9985:co,9986:us,9987:Fn},dh={33071:Gt,33648:gs,10497:ci},bo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ho={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Qg={CUBICSPLINE:void 0,LINEAR:li,STEP:Hi},_o={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $g(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cn})),s.DefaultMaterial}function pi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Kn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function e0(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function t0(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function n0(s){let e,t=s.extensions&&s.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xo(t.attributes):e=s.indices+":"+xo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+xo(s.targets[n]);return e}function xo(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Vo(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function i0(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var s0=new We,Wo=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Zg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new Cr(this.options.manager):this.textureLoader=new Nr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new As(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return pi(r,o,i),Kn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(jn.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=bo[i.type],o=$i[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new at(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=bo[i.type],l=$i[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,b,p;if(m&&m!==h){let f=Math.floor(d/m),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,_=t.cache.get(x);_||(b=new l(o,f*m,i.count*m/u),_=new ys(b,m/u),t.cache.add(x,_)),p=new vs(_,c,d%m/u,g)}else o===null?b=new l(i.count*c):b=new l(o,d,i.count*c),p=new at(b,c,g);if(i.sparse!==void 0){let f=bo.SCALAR,x=$i[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,A=i.sparse.values.byteOffset||0,C=new x(a[1],_,i.sparse.count*f),T=new l(a[2],A,i.sparse.count*c);o!==null&&(p=new at(p.array.slice(),p.itemSize,p.normalized));for(let M=0,F=C.length;M<F;M++){let y=C[M];if(p.setX(y,T[M*c]),c>=2&&p.setY(y,T[M*c+1]),c>=3&&p.setZ(y,T[M*c+2]),c>=4&&p.setW(y,T[M*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=uh[d.magFilter]||Nt,u.minFilter=uh[d.minFilter]||Fn,u.wrapS=dh[d.wrapS]||ci,u.wrapT=dh[d.wrapT]||ci,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,m){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){let p=new Tt(b);p.needsUpdate=!0,d(p)}),t.load(jn.resolveURL(h,r.path),g,void 0,m)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),h.userData.mimeType=a.mimeType||i0(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new fi,Vt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ss,Vt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Sn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ye.KHR_MATERIALS_UNLIT]){let h=i[Ye.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],mt),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,ct)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Bt);let u=r.alphaMode||_o.OPAQUE;if(u===_o.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===_o.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ot&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Ot&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ot){let h=r.emissiveFactor;o.emissive=new Pe().setRGB(h[0],h[1],h[2],mt)}return r.emissiveTexture!==void 0&&a!==Ot&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,ct)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Kn(h,r),t.associations.set(h,{materials:e}),r.extensions&&pi(i,h,r),h})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return fh(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=n0(l),h=i[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=fh(new Ut,l,t),i[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?$g(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let m=0,g=u.length;m<g;m++){let b=u[m],p=a[m],f,x=l[m];if(p.mode===Qt.TRIANGLES||p.mode===Qt.TRIANGLE_STRIP||p.mode===Qt.TRIANGLE_FAN||p.mode===void 0)f=r.isSkinnedMesh===!0?new Mr(b,x):new tt(b,x),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),p.mode===Qt.TRIANGLE_STRIP?f.geometry=go(f.geometry,Ir):p.mode===Qt.TRIANGLE_FAN&&(f.geometry=go(f.geometry,Ts));else if(p.mode===Qt.LINES)f=new wr(b,x);else if(p.mode===Qt.LINE_STRIP)f=new ji(b,x);else if(p.mode===Qt.LINE_LOOP)f=new Er(b,x);else if(p.mode===Qt.POINTS)f=new Yi(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(f.geometry.morphAttributes).length>0&&t0(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Kn(f,r),p.extensions&&pi(i,f,p),t.assignFinalMaterial(f),h.push(f)}for(let m=0,g=h.length;m<g;m++)t.associations.set(h[m],{meshes:e,primitives:m});if(h.length===1)return r.extensions&&pi(i,h[0],r),h[0];let d=new Lt;r.extensions&&pi(i,d,r),t.associations.set(d,{meshes:e});for(let m=0,g=h.length;m<g;m++)d.add(h[m]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dt(Ji.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Xi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Kn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new We;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sr(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let m=i.channels[h],g=i.samplers[m.sampler],b=m.target,p=b.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],m=h[1],g=h[2],b=h[3],p=h[4],f=[];for(let x=0,_=d.length;x<_;x++){let A=d[x],C=m[x],T=g[x],M=b[x],F=p[x];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let y=n._createAnimationTracks(A,C,T,M,F);if(y)for(let E=0;E<y.length;E++)f.push(y[E])}return new Rr(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(d,s0)});for(let m=0,g=h.length;m<g;m++)u.add(h[m]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Ms:l.length>1?u=new Lt:l.length===1?u=l[0]:u=new lt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Kn(u,r),r.extensions&&pi(n,u,r),r.matrix!==void 0){let h=new We;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Lt;n.name&&(r.name=i.createUniqueName(n.name)),Kn(r,n),n.extensions&&pi(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,m]of i.associations)(d instanceof Vt||d instanceof Tt)&&h.set(d,m);return u.traverse(d=>{let m=i.associations.get(d);m!=null&&h.set(d,m)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];Yn[r.path]===Yn.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Yn[r.path]){case Yn.weights:l=An;break;case Yn.rotation:l=ln;break;case Yn.position:case Yn.scale:l=wn;break;default:n.itemSize===1?l=An:l=wn;break}let u=i.interpolation!==void 0?Qg[i.interpolation]:li,h=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let g=new l(c[d]+"."+Yn[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vo(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ln?Go:Ur;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function r0(s,e,t){let n=e.attributes,i=new It;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),o.normalized){let u=Vo($i[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,c=new N;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){let b=Vo($i[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Ht;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function fh(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=Ho[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Je.workingColorSpace!==mt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),Kn(s,e),r0(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?e0(s,e.targets,t):s})}var ts=class extends Gn{constructor(e=null){super();let t=new hi;t.deleteAttribute("uv");let n=new Sn({side:Et}),i=new Sn,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new qn(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new tt(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let c=new tt(t,i);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new tt(t,i);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let u=new tt(t,i);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let h=new tt(t,i);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let d=new tt(t,i);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let m=new tt(t,i);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let g=new tt(t,es(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let b=new tt(t,es(50));b.position.set(-16.109,18.021,-8.207),b.scale.set(.1,2.425,2.751),this.add(b);let p=new tt(t,es(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let f=new tt(t,es(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let x=new tt(t,es(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let _=new tt(t,es(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function es(s){let e=new Ot;return e.color.setScalar(s),e}var zr="data:image/png;base64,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";var mh=702/1e3,qo=[56,44,34,26,20,15,11,8,6,4,3,2,1],Fr=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),gh=(s,e,t)=>{let n=Fr((t-s)/(e-s));return n*n*(3-2*n)},o0=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,ns=()=>document.createElement("canvas");function bh({canvas:s,wrap:e,motion:t}){let n=s.getContext("2d"),i=new Image,r=new Promise((re,P)=>{i.onload=re,i.onerror=()=>P(new Error("icon image failed"))});i.src=zr;let a=ns(),o=ns(),c=ns(),l=ns(),u=[ns(),ns()],h=0,d=0,m=0,g=0,b=1,p=8,f=0,x=0,_=null,A=null,C=-1,T=0;function M(){b=Math.min(window.devicePixelRatio||1,2);let re=Math.min(innerWidth*.72,400,innerHeight*.46/mh);h=Math.round(re*b),d=Math.round(h*mh),m=s.width=Math.round(innerWidth*b),g=s.height=Math.round(innerHeight*b),s.style.width=innerWidth+"px",s.style.height=innerHeight+"px",e.style.setProperty("--ih",d/b+"px"),[a,c,l].forEach(P=>{P.width=h,P.height=d}),u.forEach(P=>{P.width=m,P.height=g}),a.getContext("2d").drawImage(i,0,0,h,d),p=Math.max(6,Math.round(h/56)),f=Math.ceil(h/p),x=Math.ceil(d/p),_=new Float32Array(f*x);for(let P=0;P<x;P++)for(let D=0;D<f;D++)_[P*f+D]=Math.random()*.7+.3*(P/x);A=new Uint8Array(f*x),C=-1,T=0,l.getContext("2d").clearRect(0,0,h,d)}function F(){M(),n.clearRect(0,0,m,g)}function y(re){let P=1-Math.pow(1-Fr(re),1.35),D=Fr(P*1.18+.04),V=l.getContext("2d");V.fillStyle="#000";for(let J=0;J<_.length;J++)if(!A[J]&&_[J]<=D){A[J]=1;let ne=J%f*p,ce=Math.floor(J/f)*p;V.fillRect(ne,ce,p,p)}let $=Math.min(qo.length-1,Math.floor(P*(qo.length-1)+1e-4)),K=Math.max(1,Math.round(qo[$]*(h/800))),j=c.getContext("2d");if(j.globalCompositeOperation="source-over",j.clearRect(0,0,h,d),K>1){K!==C&&(o.width=Math.ceil(h/K),o.height=Math.ceil(d/K),C=K);let J=o.getContext("2d");J.clearRect(0,0,o.width,o.height),J.imageSmoothingEnabled=!0,J.imageSmoothingQuality="high",J.drawImage(a,0,0,o.width,o.height),j.imageSmoothingEnabled=!1,j.drawImage(o,0,0,o.width,o.height,0,0,o.width*K,o.height*K)}else j.drawImage(a,0,0);j.globalCompositeOperation="destination-in",j.drawImage(l,0,0),n.clearRect(0,0,m,g),n.drawImage(c,Math.round((m-h)/2),Math.round((g-d)/2)),T=re}function E(re,P,D,V,$){if($<=.01||D<=0)return;let K=n.createLinearGradient(re-D,0,re+D,0);K.addColorStop(0,"rgba(39,144,255,0)"),K.addColorStop(.22,"rgba(39,144,255,.95)"),K.addColorStop(.5,"rgba(255,255,255,1)"),K.addColorStop(.78,"rgba(39,144,255,.95)"),K.addColorStop(1,"rgba(39,144,255,0)"),n.save(),n.globalAlpha=$,n.globalCompositeOperation="lighter",n.fillStyle=K,n.shadowColor="rgba(39,144,255,.9)",n.shadowBlur=40*b,n.fillRect(re-D,P-V/2,D*2,V),n.restore()}function I(re){return new Promise(P=>{let D=t.reduced;y(1),e.classList.add("done");let V=D?150:450,$=D?450:2e3,K=performance.now(),j=!1,J=m/2,ne=g/2,ce=h/2,G=h*1.2,ee=110;(function ue(ye){let pe=ye-K;if(pe<V)return n.clearRect(0,0,m,g),n.drawImage(c,Math.round((m-h)/2),Math.round((g-d)/2)),E(J,ne,2.5*b+3*b*(pe/V),d*.98,.35+.5*(pe/V)),requestAnimationFrame(ue);j||(j=!0,re&&re());let Te=Fr((pe-V)/$),Ne=o0(Te);if(n.clearRect(0,0,m,g),D)n.globalAlpha=1-Te,n.drawImage(c,Math.round((m-h)/2),Math.round((g-d)/2)),n.globalAlpha=1;else{let Se=(1-Math.cos(Math.PI*Te))/2,Oe=Math.PI/2*Se,O=1+1.6*Se,Ze=Math.cos(Oe),me=Math.sin(Oe),Ae=Re=>{let w=G/(G-ce*me);return[J+Re*O*(ce-ce*Ze)*w,w]},[,ge]=Ae(1);E(J,ne,Math.max(2.5*b,O*(ce-ce*Ze)*ge),d*O*ge*.98,1-gh(0,.3,Te));let qe=1-gh(.6,.9,Te);[-1,1].forEach((Re,w)=>{let v=u[w],z=v.getContext("2d");z.globalCompositeOperation="source-over",z.clearRect(0,0,m,g),z.imageSmoothingEnabled=!0;let Q=ie=>{let se=G/(G-ie*me);return[J+O*(Re<0?-ce+ie*Ze:ce-ie*Ze)*se,se]},[U,Z]=Q(0);for(let ie=0;ie<ee;ie++){let se=ie*ce/ee,de=(ie+1)*ce/ee,[xe,Ee]=Q(de),te=(Z+Ee)/2,Xe=Re<0?se:h-de,Ie=Math.min(ce/ee+.6,h-Xe);z.drawImage(c,Xe,0,Ie,d,Math.min(U,xe),ne-d*O*te/2,Math.abs(xe-U)+.8,d*O*te),U=xe,Z=Ee}z.globalCompositeOperation="source-atop",z.fillStyle=`rgba(11,12,14,${(.6*me).toFixed(3)})`,z.fillRect(0,0,m,g),n.save(),n.globalAlpha=qe,n.drawImage(v,0,0),n.restore()})}Te<1?requestAnimationFrame(ue):(n.clearRect(0,0,m,g),s.style.display="none",P())})(K)})}function q(){s.style.display="block",e.classList.remove("done"),F()}return addEventListener("resize",()=>{if(s.style.display!=="none"&&h){let re=T;M(),y(re)}}),{ready:r,init:()=>{M(),s.style.display="block"},draw:y,open:I,show:q}}var _h=(function(){"use strict";var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var x=new Uint8Array(f.length),_=0;_<f.length;++_){var A=f.charCodeAt(_);x[_]=A>96?A-97:A>64?A-39:A+4}for(var C=0,_=0;_<f.length;++_)x[C++]=x[_]<60?n[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,C)}function c(f,x,_,A,C,T){var M=r.exports.sbrk,F=_+3&-4,y=M(F*A),E=M(C.length),I=new Uint8Array(r.exports.memory.buffer);I.set(C,E);var q=f(y,_,A,E,C.length);if(q==0&&T&&T(y,F,A),x.set(I.subarray(y,y+_*A)),M(y-M(0)),q!=0)throw new Error("Malformed buffer data: "+q)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function m(f){var x={object:new Worker(f),pending:0,requests:{}};return x.object.onmessage=function(_){var A=_.data;x.pending-=A.count,x.requests[A.id][A.action](A.value),delete x.requests[A.id]},x}function g(f){for(var x="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+p.toString(),_=new Blob([x],{type:"text/javascript"}),A=URL.createObjectURL(_),C=0;C<f;++C)h[C]=m(A);URL.revokeObjectURL(A)}function b(f,x,_,A,C){for(var T=h[0],M=1;M<h.length;++M)h[M].pending<T.pending&&(T=h[M]);return new Promise(function(F,y){var E=new Uint8Array(_),I=d++;T.pending+=f,T.requests[I]={resolve:F,reject:y},T.object.postMessage({id:I,count:f,size:x,source:E,mode:A,filter:C},[E.buffer])})}function p(f){a.then(function(){var x=f.data;try{var _=new Uint8Array(x.count*x.size);c(r.exports[x.mode],_,x.count,x.size,x.source,r.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(A){self.postMessage({id:x.id,count:x.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,x,_,A,C){c(r.exports.meshopt_decodeVertexBuffer,f,x,_,A,r.exports[l[C]])},decodeIndexBuffer:function(f,x,_,A){c(r.exports.meshopt_decodeIndexBuffer,f,x,_,A)},decodeIndexSequence:function(f,x,_,A){c(r.exports.meshopt_decodeIndexSequence,f,x,_,A)},decodeGltfBuffer:function(f,x,_,A,C,T){c(r.exports[u[C]],f,x,_,A,r.exports[l[T]])},decodeGltfBufferAsync:function(f,x,_,A,C){return h.length>0?b(f,x,_,u[A],l[C]):a.then(function(){var T=new Uint8Array(f*x);return c(r.exports[u[A]],T,f,x,_,r.exports[l[C]]),T})}}})();var c0=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),Cs=(s,e,t)=>s+(e-s)*t;async function Xo(s){let{b64:e}=await(await fetch(s)).json(),t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n.buffer}function xh(s){let e;try{e=new ui({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch{return null}if(!e.getContext())return null;e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.toneMapping=Es,e.toneMappingExposure=1.05;let t=new Gn;t.environment=new Bn(e).fromScene(new ts,.04).texture;let n=new dt(30,1,.1,4e3),i=new Xn(16777215,2.4);i.position.set(4,8,5),t.add(i),t.add(new Zi(14674175,1710621,.5));let r={w:0,h:0};function a(){let o=s.clientWidth,c=s.clientHeight;!o||!c||o===r.w&&c===r.h||(r.w=o,r.h=c,e.setSize(o,c,!1),n.aspect=o/c,n.updateProjectionMatrix())}return{renderer:e,scene:t,camera:n,sun:i,resize:a}}function yh(s,{sleekUrl:e,explodedUrl:t}){let n=xh(s);if(!n)return null;let{renderer:i,scene:r,camera:a}=n,o=new mi,c=new Lt,l=new Lt;c.add(l),r.add(c);let u=[],h=!1,d,m,g=()=>{},b={explode:0,yaw:0,focus:null,nx:0,ny:0,cur:0,curYaw:0,active:!1};Promise.all([Xo(e),Xo(t)]).then(([x,_])=>Promise.all([o.parseAsync(x,""),o.parseAsync(_,"")])).then(([x,_])=>{let A=[],C=[];x.scene.traverse(T=>T.isMesh&&A.push(T)),_.scene.traverse(T=>T.isMesh&&C.push(T)),d=new It,m=new It,A.forEach((T,M)=>{let F=T.geometry,y=F.attributes.position,E=C[M]&&C[M].geometry.attributes.position;if(T.geometry.computeBoundingBox(),d.union(T.geometry.boundingBox),E&&E.count===y.count){let I=new Float32Array(y.count*3);for(let q=0;q<y.count;q++)I[q*3]=E.getX(q)-y.getX(q),I[q*3+1]=E.getY(q)-y.getY(q),I[q*3+2]=E.getZ(q)-y.getZ(q);F.morphAttributes.position=[new at(I,3)],F.morphTargetsRelative=!0,T.morphTargetInfluences=[0],T.morphTargetDictionary={ex:0},C[M].geometry.computeBoundingBox(),m.union(C[M].geometry.boundingBox)}else m.union(T.geometry.boundingBox);T.material=T.material.clone(),T.material.transparent=!0,T.material.envMapIntensity=1.2,T.userData.op=1}),x.scene.rotation.x=-Math.PI/2,l.add(x.scene),u=A,h=!0,g()}).catch(x=>{console.warn("H1 model failed",x)});let p=new N;function f(x){if(n.resize(),!h){i.clear();return}b.cur+=(b.explode-b.cur)*.12,b.curYaw+=(b.yaw-b.curYaw)*.1;let _=b.cur;u.forEach(P=>{P.morphTargetInfluences&&(P.morphTargetInfluences[0]=_);let V=!b.focus||b.focus.includes(P.userData.module)?1:.07;P.userData.op+=(V-P.userData.op)*.14,P.material.opacity=P.userData.op,P.visible=P.userData.op>.02});let A=new N;d.getCenter(A);let C=new N;m.getCenter(C),A.lerp(C,_),l.position.set(-A.x,-A.z,A.y);let T=d.getSize(new N).length()/2,M=m.getSize(new N).length()/2,F=Cs(T,M,_),y=Ji.degToRad(a.fov),E=2*Math.atan(Math.tan(y/2)*a.aspect),I=Math.min(y,E),q=F/Math.tan(I/2)*(a.aspect<1?.62:.78);c.rotation.y=b.curYaw+b.nx*.45,c.rotation.x=b.ny*.1;let re=.3;a.position.set(0,Math.sin(re)*q,Math.cos(re)*q),a.lookAt(0,0,0),a.aspect>=1?a.setViewOffset(s.clientWidth,s.clientHeight,-s.clientWidth*.24,s.clientHeight*.04,s.clientWidth,s.clientHeight):a.clearViewOffset(),i.render(r,a)}return{state:b,onReady:x=>{g=x,h&&x()},frame:f,isReady:()=>h,snap(x,_,A,C){i.setSize(x,_,!1),a.aspect=x/_,a.updateProjectionMatrix(),b.explode=b.cur=A,b.yaw=b.curYaw=C,b.nx=b.ny=0,b.focus=null,u.forEach(M=>{M.userData.op=1}),f(0);let T=s.toDataURL("image/png");return i.setSize(s.clientWidth,s.clientHeight,!1),a.aspect=s.clientWidth/s.clientHeight,a.updateProjectionMatrix(),T}}}var kr=[{x:0,z:0,dist:640,az:.55},{x:-189,z:-15,dist:210,az:.6},{x:3,z:-170,dist:200,az:-.45},{x:64,z:-10,dist:170,az:.5},{x:203,z:-6,dist:170,az:-.5},{x:81,z:180,dist:190,az:.35}];function vh(s,{url:e}){let t=xh(s);if(!t)return null;let{renderer:n,scene:i,camera:r,sun:a}=t,o=new mi().setMeshoptDecoder(_h),c=!1,l=()=>{},u={stage:0,nx:0,ny:0,active:!1},h={x:0,z:0,dist:640,az:.55};Xo(e).then(m=>o.parseAsync(m,"")).then(m=>{i.add(m.scene),a.position.set(240,360,200),c=!0,l()}).catch(m=>console.warn("Plant model failed",m));function d(m){if(t.resize(),!c){n.clear();return}let g=c0(u.stage,0,kr.length-1),b=Math.min(Math.floor(g),kr.length-2),p=g-b,f=kr[b],x=kr[b+1],_=p*p*(3-2*p),A=Cs(f.x,x.x,_),C=Cs(f.z,x.z,_),T=Cs(f.dist,x.dist,_),M=Cs(f.az,x.az,_),F=.08;h.x+=(A-h.x)*F,h.z+=(C-h.z)*F,h.dist+=(T-h.dist)*F,h.az+=(M-h.az)*F;let y=h.az+u.nx*.35+Math.sin(m/5200)*.05,E=.62-u.ny*.12+(h.dist>400?.08:0);r.position.set(h.x+Math.sin(y)*Math.cos(E)*h.dist,Math.sin(E)*h.dist,h.z+Math.cos(y)*Math.cos(E)*h.dist),r.lookAt(h.x,6,h.z),r.far=5e3,r.updateProjectionMatrix(),n.render(i,r)}return{state:u,onReady:m=>{l=m,c&&m()},frame:d,isReady:()=>c}}var Dt=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),Br=(s,e,t)=>Dt((s-e)/(t-e)),l0=(s,e,t)=>{let n=Br(t,s,e);return n*n*(3-2*n)},Qe=(s,e=document)=>e.querySelector(s),Rt=(s,e=document)=>Array.from(e.querySelectorAll(s));function Mh(s,e){let t=s.textContent.trim().replace(/\s+/g," ");return s.setAttribute("aria-label",t),s.textContent="",t.split(" ").forEach((n,i)=>{let r=document.createElement("span"),a=document.createElement("span");a.textContent=n,r.setAttribute("aria-hidden","true"),e==="w"?(r.className="w",a.style.setProperty("--d",Math.min(i*60,600)+"ms"),r.appendChild(a)):(r.className="sw",r.textContent=n),s.appendChild(r),s.appendChild(document.createTextNode(" "))}),Rt(e==="w"?".w":".sw",s)}function h0(s,e){let t=s.getContext("2d"),n=0,i=0,r=1,a=[],o=!1,c=0,l=null,u=0,h={x:-999,y:-999};function d(){let p=s.getBoundingClientRect();if(!p.width)return;r=Math.min(devicePixelRatio||1,2),n=p.width,i=p.height,s.width=Math.round(n*r),s.height=Math.round(i*r),t.setTransform(r,0,0,r,0,0);let f=n<420?26:38;a=Array.from({length:f},()=>({x:20+Math.random()*(n-40),y:20+Math.random()*(i-40),vx:(Math.random()-.5)*.16,vy:(Math.random()-.5)*.16,lit:0})),l=null}function m(p){let f=Math.min(n,i)*.36,x=[Math.floor(Math.random()*a.length)];for(let _=0;_<4;_++){let A=a[x[x.length-1]],C=-1,T=1e9;if(a.forEach((M,F)=>{if(x.includes(F))return;let y=Math.hypot(A.x-M.x,A.y-M.y);y<T&&y<f&&(T=y,C=F)}),C<0)break;x.push(C)}l={ids:x,t0:p}}function g(p){let f=Math.min(48,p-u||16);u=p,t.clearRect(0,0,n,i);let x=n/2,_=i/2,A=p/3200%1*Math.PI*2,C=Math.min(n,i)*.26;if(t.strokeStyle="rgba(201,209,220,.08)",t.lineWidth=1,[.18,.34,.5].forEach(M=>{t.beginPath(),t.arc(x,_,Math.min(n,i)*M,0,7),t.stroke()}),t.createConicGradient){let M=t.createConicGradient(A,x,_);M.addColorStop(0,"rgba(39,144,255,0)"),M.addColorStop(.86,"rgba(39,144,255,0)"),M.addColorStop(1,"rgba(39,144,255,.24)"),t.fillStyle=M,t.fillRect(0,0,n,i)}a.forEach(M=>{M.x+=M.vx*f/16,M.y+=M.vy*f/16,(M.x<12||M.x>n-12)&&(M.vx*=-1),(M.y<12||M.y>i-12)&&(M.vy*=-1);let F=Math.hypot(M.x-h.x,M.y-h.y);F<90&&(M.x+=(M.x-h.x)/F*.6,M.y+=(M.y-h.y)/F*.6);let y=(A-Math.atan2(M.y-_,M.x-x))%(Math.PI*2);y<0&&(y+=Math.PI*2),y<.22&&(M.lit=1),M.lit*=.975}),t.lineWidth=1;for(let M=0;M<a.length;M++)for(let F=M+1;F<a.length;F++){let y=Math.hypot(a[M].x-a[F].x,a[M].y-a[F].y);y<C&&(t.strokeStyle=`rgba(201,209,220,${(1-y/C)*.2})`,t.beginPath(),t.moveTo(a[M].x,a[M].y),t.lineTo(a[F].x,a[F].y),t.stroke())}a.forEach(M=>{let F=Math.hypot(M.x-h.x,M.y-h.y);F<150&&(t.strokeStyle=`rgba(140,196,255,${(1-F/150)*.7})`,t.beginPath(),t.moveTo(M.x,M.y),t.lineTo(h.x,h.y),t.stroke())}),l||m(p);let T=l.ids.length-1;if(T>0){let M=Dt((p-l.t0)/(900*T)),F=M*T;t.lineWidth=2,t.strokeStyle="#2790ff",t.shadowColor="rgba(39,144,255,.9)",t.shadowBlur=12;for(let y=0;y<T;y++){let E=Dt(F-y);if(E<=0)break;let I=a[l.ids[y]],q=a[l.ids[y+1]];t.beginPath(),t.moveTo(I.x,I.y),t.lineTo(I.x+(q.x-I.x)*E,I.y+(q.y-I.y)*E),t.stroke()}t.shadowBlur=0,l.ids.forEach((y,E)=>{if(F<E-.01)return;let I=a[y];t.fillStyle="#2790ff",t.beginPath(),t.arc(I.x,I.y,4,0,7),t.fill(),t.strokeStyle="rgba(39,144,255,.5)",t.beginPath(),t.arc(I.x,I.y,8+4*Math.sin(p/240+E),0,7),t.stroke();let q=E===0?"ENTRY":E===T&&M>=1?"TARGET":"";q&&(t.fillStyle="#8cc4ff",t.font="600 10px sans-serif","letterSpacing"in t&&(t.letterSpacing="2px"),t.fillText(q,Math.min(I.x+12,n-70),I.y-10))}),p-l.t0>900*T+1800&&(l=null)}a.forEach(M=>{t.fillStyle=M.lit>.15?`rgba(140,196,255,${.5+M.lit*.5})`:"rgba(201,209,220,.55)",t.beginPath(),t.arc(M.x,M.y,2+M.lit*2.2,0,7),t.fill()})}function b(p){if(o){if(g(p),e.reduced){o=!1;return}c=requestAnimationFrame(b)}}new ResizeObserver(d).observe(s),d(),s.addEventListener("pointermove",p=>{let f=s.getBoundingClientRect();h.x=p.clientX-f.left,h.y=p.clientY-f.top},{passive:!0}),s.addEventListener("pointerleave",()=>{h.x=h.y=-999}),new IntersectionObserver(p=>{let f=p[0].isIntersecting;f&&!o&&(o=!0,e.reduced&&m(performance.now()-5e3),c=requestAnimationFrame(b)),f||(o=!1,cancelAnimationFrame(c))},{root:s.closest(".scroller")}).observe(s)}function Sh({scroller:s,motion:e}){let t=document.documentElement,n=document.body,i=innerWidth,r=innerHeight;Rt(".split").forEach(U=>Mh(U,"w"));let a=Mh(Qe("#scrub"),"sw");Rt("img[data-icon]").forEach(U=>{let Z=Qe("#brandimg");Z&&(U.src=Z.src)});let o=new IntersectionObserver(U=>U.forEach(Z=>{Z.isIntersecting&&(Z.target.classList.add("in"),o.unobserve(Z.target))}),{root:s,threshold:.18,rootMargin:"0px 0px -6% 0px"});Rt("[data-reveal], .split, .cap").forEach((U,Z)=>{U.hasAttribute("data-reveal")&&!U.style.getPropertyValue("--d")&&U.style.setProperty("--d","0s"),o.observe(U)}),Rt(".cap").forEach((U,Z)=>{U.style.transitionDelay=Z*.12+"s"});let c=Qe("#nav"),l=Qe("#prog"),u=Rt("#navlinks a"),h=Qe("#herostick"),d=Qe("#cue"),m=Qe("#pin1"),g=Qe("#track"),b=Rt(".card"),p=Qe("#pfill"),f=Qe("#pcount"),x=Qe("#flow"),_=Rt(".step"),A=["A","B","C"].map(U=>Qe(".g"+U)),C=Qe("#rot"),T=Qe("#core"),M=Qe("#recycle"),F=Qe("#geopin"),y=Qe("#geocv"),E=Qe("#geoh"),I=Qe("#geop"),q=Rt("#geodots button"),re=Qe("#h1pin"),P=Qe("#h1cv"),D=Qe("#h1h"),V=Qe("#h1p"),$=Rt("#mods button"),K=Qe("#exrange"),j=Qe("#sentframe"),J,ne,ce=null,G=null,ee=[["The whole site","Scroll to fly through the plant, or move your mouse to look around."],["Geothermal island and power","Production wells feed a separator and a heat-exchanger bank. Steam drives the turbine-generator, and cooled fluid goes back down through its own reinjection wells."],["Water treatment","Seawater is pretreated and passed through reverse osmosis. The purified water is stored for the electrolysers, and brine goes to a lined pond."],["Hydrogen hall","Electrolysers split purified water into hydrogen and oxygen. The hydrogen is purified and dried, and the oxygen is collected as a by-product."],["Storage and dispatch","Hydrogen goes to a storage farm with pressure control and a truck loading gantry."],["Control and utilities","A control building, a workshop and utilities run the site."]],ue=[{h:"Sleek assembly",p:"Scroll to pull the car apart, one system at a time.",f:null},{h:"Hydrogen and fuel cell",p:"Three composite hydrogen storage vessels in a crash cage, an isolation and monitoring module, the fuel-cell stack, an air compressor and a water separator.",f:["Hydrogen","FuelCell"]},{h:"Battery and electrical",p:"A six-module battery pack in an armoured enclosure, with its controller, a power distribution unit, a DC-DC converter and the traction inverter.",f:["Battery","Electrical"]},{h:"Drivetrain",p:"A front traction motor, a reduction gearbox and two halfshafts.",f:["Drivetrain"]},{h:"Thermal",p:"A low-temperature radiator, a fuel-cell coolant heat exchanger and a coolant pump.",f:["Thermal"]},{h:"Chassis and body",p:"A monocoque safety floor with crossmembers and side-impact sills, under a sculpted body shell, roof crown and panoramic glass.",f:["Chassis","Body","Panels","Glasswork","Doors"]}],ye=Qe("#scrub"),pe=Rt("[data-par]"),Te=Rt(".mag"),Ne=Qe(".mq"),Se=Rt(".scroller > section[id]");A.forEach(U=>{U.drs=Rt(".dr",U),U.dots=Rt(".dot",U)}),Ne.innerHTML+=Ne.innerHTML;let Oe=0,O=0;function Ze(){i=innerWidth,r=innerHeight,t.style.setProperty("--vh",r+"px"),m.style.height=e.reduced?"auto":r+Math.max(0,g.scrollWidth-i)+"px",O=Ne.scrollWidth/2}addEventListener("resize",Ze),addEventListener("load",Ze),Ze(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(Ze);let me={x:-999,y:-999,nx:0,ny:0};addEventListener("pointermove",U=>{me.x=U.clientX,me.y=U.clientY,me.nx=U.clientX/i*2-1,me.ny=U.clientY/r*2-1},{passive:!0}),b.forEach(U=>{U.__x=.3,U.addEventListener("pointermove",Z=>{let ie=U.getBoundingClientRect(),se=(Z.clientX-ie.left)/ie.width,de=(Z.clientY-ie.top)/ie.height;U.style.setProperty("--mx",se*100+"%"),U.style.setProperty("--my",de*100+"%");let xe=Qe(".stack",U);U.style.setProperty("--px",se),U.style.setProperty("--py",de),xe&&(xe.style.setProperty("--ry",(se-.5)*26+"deg"),xe.style.setProperty("--rx",-(de-.5)*14+"deg")),U.dataset.h="1"}),U.addEventListener("pointerleave",()=>{let Z=Qe(".stack",U);U.style.setProperty("--px",.5),U.style.setProperty("--py",.5),Z&&(Z.style.setProperty("--ry","0deg"),Z.style.setProperty("--rx","0deg")),U.dataset.h=""})}),Rt('a[href^="#"]').forEach(U=>U.addEventListener("click",Z=>{let ie=U.getAttribute("href").slice(1),se=ie==="top"?s:document.getElementById(ie);if(!se)return;Z.preventDefault();let de=ie==="top"?0:se.getBoundingClientRect().top+s.scrollTop;s.scrollTo({top:de,behavior:e.reduced?"auto":"smooth"})}));let Ae=0,ge=0,qe=0,Re=!1,w=null,v=0;function z(U){requestAnimationFrame(z);let Z=Math.min(48,U-v||16);v=U;let ie=e.reduced;ie!==w&&(w=ie,n.classList.toggle("calm",ie),Ze());let se=s.scrollTop,de=Math.max(1,s.scrollHeight-r);ge+=(se-Ae-ge)*.2,Ae=se,l.style.transform=`scaleX(${Dt(se/de)})`,c.classList.toggle("solid",se>40),se>qe+6?Re=!0:se<qe-6&&(Re=!1),Math.abs(se-qe)>6&&(qe=se),c.classList.toggle("hide",Re&&se>r*.7);let xe=null;Se.forEach(X=>{let Y=X.getBoundingClientRect();Y.top<=r*.5&&Y.bottom>r*.5&&(xe=X.id)}),u.forEach(X=>X.classList.toggle("on",X.getAttribute("href")==="#"+xe));let Ee=Dt(se/(r*.55));h.style.opacity=(1-Ee).toFixed(3),h.style.transform=`translateY(${(-Ee*50).toFixed(1)}px)`,d.style.visibility=se>30?"hidden":"",ie?Ne.style.transform="":(Oe-=(.5+Math.abs(ge)*.35)*Z/16,O&&Oe<=-O&&(Oe+=O),Ne.style.transform=`translate3d(${Oe.toFixed(1)}px,0,0)`),pe.forEach(X=>{let Y=X.parentElement.getBoundingClientRect();Y.bottom<-200||Y.top>r+200||(X.style.transform=ie?"":`translate3d(0,${(-(Y.top+Y.height/2-r/2)*parseFloat(X.dataset.par)).toFixed(1)}px,0)`)});let te=m.getBoundingClientRect(),Xe=Math.max(1,m.offsetHeight-r),Ie=ie?0:Dt(-te.top/Xe),Ce=Math.max(0,g.scrollWidth-i);g.style.transform=ie?"":`translate3d(${(-Ie*Ce).toFixed(1)}px,0,0)`,te.bottom>-50&&te.top<r+50&&(b.forEach(X=>{let Y=X.getBoundingClientRect(),fe=1-Dt(Math.abs(Y.left+Y.width/2-i/2)/(i*.5)),le=ie?.85:Math.max(.22+.78*l0(0,1,fe),X.dataset.h?1:0);X.__x+=(le-X.__x)*.12,X.style.setProperty("--x",X.__x.toFixed(3))}),p.style.transform=`scaleX(${Ie})`,f.textContent=String(Math.round(Ie*(b.length-1))+1).padStart(2,"0")+" / "+String(b.length).padStart(2,"0"));let ve=x.getBoundingClientRect(),be=ie?1:Dt((r*.9-ve.top)/(r*.45));x.style.setProperty("--p",be.toFixed(3)),_.forEach((X,Y)=>X.classList.toggle("on",be>(Y+.4)/_.length||ie));let De=X=>X.bottom>-r*.2&&X.top<r*1.4,Ke=F.getBoundingClientRect(),oe=re.getBoundingClientRect();if(J===void 0&&Ke.top<r*2.2&&(J=vh(y,{url:"assets/plant.json"}),J||y.closest(".vstage").classList.add("nogl")),ne===void 0&&oe.top<r*2.2&&(ne=yh(P,{sleekUrl:"assets/h1-sleek.json",explodedUrl:"assets/h1-exploded.json"}),ne||P.closest(".h1sticky").classList.add("nogl"),window.__janusH1=ne),J&&De(Ke)){let X=ie?0:Dt(-Ke.top/Math.max(1,Ke.height-r)),Y=ce??Dt((X-.04)/.9)*5,fe=Math.round(Y);J.state.stage=Y,J.state.nx=me.nx,J.state.ny=me.ny,J.frame(U),E.dataset.i!==String(fe)&&(E.dataset.i=fe,E.textContent=ee[fe][0],I.textContent=ee[fe][1],q.forEach((le,we)=>le.classList.toggle("on",we===fe)))}if(ne&&De(oe)){let X=ie?0:Dt(-oe.top/Math.max(1,oe.height-r)),Y,fe;G!=null||ie?(Y=G||0,fe=+K.value/100):(Y=X<.4?0:Math.min(5,1+Math.floor((X-.4)/.12)),fe=Br(X,.1,.38));let le=ne.state;le.explode=fe,le.yaw=ie?U/9e3:-.5+X*2.2,le.focus=ue[Y].f,le.nx=me.nx,le.ny=me.ny,ne.frame(U);let we=Y+(Y===0&&fe>.5?"x":"");D.dataset.i!==we&&(D.dataset.i=we,D.textContent=Y===0&&fe>.5?"Exploded assembly":ue[Y].h,V.textContent=Y===0&&fe>.5?"Every part, pulled apart.":ue[Y].p,$.forEach((ze,$e)=>ze.classList.toggle("on",$e===Y)))}j&&!j.getAttribute("src")&&Qe("#sentinel").getBoundingClientRect().top<r*1.6&&j.setAttribute("src",j.dataset.src);let ae=M.getBoundingClientRect(),W=ie?1:Dt((r*.9-ae.top)/(r*1.1));if(ae.bottom>-50&&ae.top<r+50){let X=[[0,.4],[.3,.7],[.6,1]];A.forEach((Y,fe)=>{let le=ie?1:Br(W,X[fe][0],X[fe][1]);Y.drs.forEach((we,ze)=>{we.style.strokeDashoffset=(1-Dt(le*(1+Y.drs.length*.25)-ze*.25)).toFixed(3)}),Y.dots.forEach((we,ze)=>{let $e=Dt(le*1.6-.6-ze*.08);we.style.transform=`scale(${$e.toFixed(3)})`,we.style.opacity=$e})}),C.style.transform=ie?"":`rotate(${(W*80+me.nx*6).toFixed(2)}deg) scale(${(1+me.ny*.02).toFixed(3)})`,T.style.transform=`scale(${(1+W*1.8).toFixed(3)})`}let R=ye.getBoundingClientRect();if(R.bottom>-100&&R.top<r+100){let X=ie?1:Dt((r*.85-R.top)/(r*.45+R.height*.5)),Y=a.length;a.forEach((fe,le)=>{let we=le/Y*.8;fe.style.opacity=(.16+.84*Br(X,we,we+.2)).toFixed(2)})}Te.forEach(X=>{let Y=X.getBoundingClientRect();if(Y.bottom<0||Y.top>r)return;let fe=me.x-(Y.left+Y.width/2),le=me.y-(Y.top+Y.height/2),we=Math.hypot(fe,le),ze=ie||we>130?0:fe*.3,$e=ie||we>130?0:le*.3;X.__x=(X.__x||0)+(ze-(X.__x||0))*.15,X.__y=(X.__y||0)+($e-(X.__y||0))*.15,X.style.transform=`translate3d(${X.__x.toFixed(1)}px,${X.__y.toFixed(1)}px,0)`})}requestAnimationFrame(z);let Q=(U,Z)=>{let ie=U.getBoundingClientRect().top+s.scrollTop+Z*(U.offsetHeight-r);s.scrollTo({top:ie,behavior:e.reduced?"auto":"smooth"})};return q.forEach((U,Z)=>U.addEventListener("click",()=>{e.reduced?ce=Z:Q(F,.04+.9*Z/5+.01)})),$.forEach((U,Z)=>U.addEventListener("click",()=>{e.reduced?G=Z:Q(re,Z===0?.02:.4+.12*(Z-1)+.06)})),K.addEventListener("input",()=>{G=G||0}),h0(Qe("#net"),e),{start(){setTimeout(()=>c.classList.add("settled"),3600)},reset(){c.classList.remove("settled","hide"),Re=!1,qe=0}}}var Gr=s=>{let e=document.getElementById("status");e&&(e.textContent=s)};Gr("Script started");{let s=document.getElementById("status");s&&(s.style.opacity=0)}function jo(s){let e=document.getElementById("fallback");e&&(e.querySelector("p").textContent="The intro could not start: "+(s&&s.message?s.message:s),e.classList.add("on"));let t=document.getElementById("loader");t&&t.classList.add("done");let n=document.getElementById("pxstage");n&&(n.style.display="none"),document.documentElement.classList.remove("lock")}addEventListener("error",s=>jo(s.error||s.message));addEventListener("unhandledrejection",s=>jo(s.reason));(async()=>{try{let s=h=>document.getElementById(h),e=(h,d=0,m=1)=>Math.min(m,Math.max(d,h)),t=(h,d,m)=>e((h-d)/(m-d)),n={out:h=>1-Math.pow(1-h,3),inOut:h=>h<.5?4*h*h*h:1-Math.pow(-2*h+2,3)/2},i={reduced:matchMedia("(prefers-reduced-motion: reduce)").matches};try{localStorage.getItem("janusFull")==="1"&&(i.reduced=!1)}catch{}if(i.reduced){let h=document.getElementById("rm");h&&(h.hidden=!1)}let r=5200,a=3e3;{let h=document.getElementById("brandimg");h&&(h.src=zr)}let o=bh({canvas:s("pxstage"),wrap:s("loader"),motion:i}),c=s("scroller"),l=Sh({scroller:c,motion:i}),u;try{u=new ui({canvas:s("stage"),antialias:!0,alpha:!1})}catch{s("loader").classList.add("done"),s("pxstage").style.display="none",s("stage").style.display="none",document.body.classList.add("site-on"),c.classList.remove("locked"),l.start()}if(u){let ce=function(oe){return oe.traverse(ae=>{if(!ae.isMesh)return;ae.material=ae.material.clone();let W=ae.material;W.transparent=!0,W.depthWrite=!0,ae.name==="Chrome"?(W.metalness=h.environment?1:.6,W.roughness=h.environment?.16:.35,W.envMapIntensity=1.9,W.color.set(15659768)):(W.metalness=.35,W.roughness=.26,W.envMapIntensity=.9,W.emissive=new Pe(737279),W.emissiveIntensity=.35)}),oe},qe=function(oe){if(Ze=oe,me=!1,ge=0,oe===2)h.environment=null,g.intensity=2.2,O.forEach(ae=>{ae.name==="Chrome"&&(ae.material.metalness=.6,ae.material.roughness=.35),ae.material.needsUpdate=!0});else if(oe===3){let ae={Chrome:13226460,Blue:2593023};O.forEach(W=>{let R=W.material;W.material=new Ot({color:ae[W.name]||13226460,transparent:!0,opacity:R.opacity,side:R.side,clippingPlanes:R.clippingPlanes})})}},Re=function(){let oe=u.getContext(),ae=oe.drawingBufferWidth,W=oe.drawingBufferHeight,R=new Uint8Array(4),[X,Y]=xe(pe,0,0,0),fe=X/innerWidth,le=1-Y/innerHeight;for(let we=0;we<9;we++)for(let ze=0;ze<5;ze++)if(oe.readPixels(Math.floor(ae*e(fe-.15+we*.0375)),Math.floor(W*e(le-.04+ze*.02)),1,1,oe.RGBA,oe.UNSIGNED_BYTE,R),Math.max(R[0],R[1],R[2])>45)return!0;return!1},z=function(){let oe=innerWidth,ae=innerHeight,W=oe/ae;u.setSize(oe,ae,!1),b.aspect=W,b.updateProjectionMatrix();let R=W>1.15;v=R?11.4:Math.max(9,10.6/W);let X=2*v*Math.tan(Ji.degToRad(17.5)),Y=R?.15:(.5-.3)*X;p.position.set(R?(.7-.5)*X*W:0,Y,0),p.userData={y:Y,vh:X}},De=function(oe){if(requestAnimationFrame(De),Ce)return;let ae=i.reduced?r:oe-Ee,W=n.inOut(t(ae,2500,3900)),R=n.out(t(ae,3e3,4700)),X=t(ae,3500,r);Oe.forEach(({g:hn})=>{hn.visible=!1});let Y=c.scrollTop,fe=e(Y/innerHeight),le=i.reduced?0:n.inOut(fe),we=t(fe,.55,1);pe.position.z=-1.3*(1-R),pe.scale.setScalar(ue*(.82+.18*R)*(1-.2*le));let ze=R*(1-we);w(pe,ze),pe.visible=ze>.01,Z.style.opacity=0;let $e=Math.sin(Math.PI*W);ie.style.opacity=(($e*.95+.16*R*(1-.4*X))*(1-we)).toFixed(3),ie.style.transform=`translate(-50%,-50%) scale(${.12+W*.9+.1*R})`,M.material.opacity=.75*t(ae,2600,3700)*(1-we),!se&&ae>=r&&(se=!0,c.classList.remove("locked"));let _t=t(ae,3e3,4500)*(i.reduced?0:1);Q.x+=(Q.tx-Q.x)*.06,Q.y+=(Q.ty-Q.y)*.06;let et=Q.active?0:Math.sin(oe/1900)*.5,xt=Q.active?0:Math.cos(oe/2300)*.3;p.rotation.y=(Q.x+et)*.4*_t*(1-le)+le*Math.PI*2,p.rotation.x=-(Q.y+xt)*.22*_t*(1-le),p.position.y=p.userData.y+le*p.userData.vh*.3,f.position.set((Q.active?Q.x:et)*4.5,(Q.active?Q.y:xt)*2.6,2.6),f.intensity=20+35*R;let Wt=i.reduced?1e9:ae-a;if(b.position.set(0,0,v*(1-.16*(1-n.inOut(e(Wt/3500))))),b.lookAt(0,0,0),p.updateMatrixWorld(!0),Oe.forEach(({g:hn,dir:Hr,plane:Tn})=>{Tn.normal.set(-Hr,0,0),Tn.constant=0,Tn.applyMatrix4(hn.matrixWorld)}),Y<innerHeight*1.4&&u.render(h,b),!Ae&&R>.98&&se&&fe<.05&&(me?Ze<3&&qe(Ze+1):++ge>10&&(ge=0,Re()?Ae=!0:Ze<3&&qe(Ze+1))),ve%30===0){let hn=document.getElementById("status");hn&&(hn.style.opacity=Ze>1||!Ae&&performance.now()-Ee>9e3?.75:0)}ve++%30===0&&Gr(`Mode ${Ze} of 3 \xB7 ${Ae?"logo drawn":"checking"} \xB7 ${u.info.render.triangles} triangles${Ae?"":" \xB7 "+be}`)};u.setPixelRatio(Math.min(devicePixelRatio,2)),u.setClearColor(723982,1),u.toneMapping=Es,u.toneMappingExposure=1.05,u.localClippingEnabled=!0,await o.ready,o.init(),o.draw(0);let h=new Gn,d=new Bn(u),m=u.capabilities.isWebGL2||u.extensions.has("EXT_color_buffer_half_float")||u.extensions.has("EXT_color_buffer_float");try{m&&(h.environment=d.fromScene(new ts,.04).texture)}catch{h.environment=null}let g=new Zi(14674431,659480,h.environment?.25:2.2);h.add(g),Gr("WebGL ready"+(h.environment?"":" (no reflections)")+", loading logo files");let b=new dt(35,1,.1,100),p=new Lt;h.add(p);let f=new qn(10274559,60,18,1.6);f.position.set(0,0,3),h.add(f);let x=new Xn(14674431,1.2);x.position.set(-3,4,4),h.add(x);let _=260,A=new Float32Array(_*3),C=new Float32Array(_*3);for(let oe=0;oe<_;oe++){A.set([(Math.random()-.5)*26,(Math.random()-.5)*14,-Math.random()*14-1],oe*3);let ae=Math.random()<.35?[.15,.56,1]:[.78,.82,.86];C.set(ae,oe*3)}let T=new Ut;T.setAttribute("position",new at(A,3)),T.setAttribute("color",new at(C,3));let M=new Yi(T,new fi({size:.045,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1}));h.add(M);let F=performance.now(),y=[1098295,331331],E=[0,0],I=0,q=0,re=0,P=s("loadpct"),D=s("loader"),V=oe=>{I=Math.max(I,Math.min(1,oe))},$=()=>{let oe=Math.min(I,e((performance.now()-F)/(i.reduced?1600:3500)));q+=(oe-q)*.12,oe-q<.002&&(q=oe),o.draw(q);let ae=Math.round(q*100);P.textContent=ae,D.setAttribute("aria-valuenow",ae),re=requestAnimationFrame($)};$();let K=new mi,j=async(oe,ae)=>{let W=await fetch(oe);if(!W.ok)throw new Error("Could not load "+oe+" ("+W.status+")");let R;if(W.body&&W.body.getReader){let le=W.body.getReader(),we=[];for(;;){let{done:ze,value:$e}=await le.read();if(ze)break;we.push($e),E[ae]=Math.min(y[ae],E[ae]+$e.length),V(.85*(E[0]+E[1])/(y[0]+y[1]))}R=new TextDecoder().decode(await new Blob(we).arrayBuffer())}else R=await W.text(),E[ae]=y[ae],V(.85*(E[0]+E[1])/(y[0]+y[1]));let{glb:X}=JSON.parse(R),Y=atob(X),fe=new Uint8Array(Y.length);for(let le=0;le<Y.length;le++)fe[le]=Y.charCodeAt(le);return K.parseAsync(fe.buffer,"")},[J,ne]=await Promise.all([j("assets/janus-primary.json",0),j("assets/janus-secondary.json",1)]);V(.95);let G=oe=>{let ae=oe.clone(!0);return ae.traverse(W=>{W.isMesh&&(W.material=W.material.clone())}),ae},ee=5.2,ue=ee/.212,ye=3.1/.111,pe=ce(J.scene);pe.scale.setScalar(ue),p.add(pe);let Te=pe.getObjectByName("Chrome"),Ne=pe.getObjectByName("Blue"),Se=ce(ne.scene),Oe=[-1,1].map(oe=>{let ae=G(Se);ae.scale.setScalar(ye);let W=new nn(new N(-oe,0,0),0);return ae.traverse(R=>{R.isMesh&&(R.material.clippingPlanes=[W],R.material.side=Bt)}),ae.visible=!1,p.add(ae),{g:ae,plane:W,dir:oe}}),O=[];[pe,...Oe.map(oe=>oe.g)].forEach(oe=>oe.traverse(ae=>{ae.isMesh&&O.push(ae)}));let Ze=1,me=!1,Ae=!1,ge=0;u.debug.onShaderError=()=>{me=!0};let w=(oe,ae)=>oe.traverse(W=>{W.isMesh&&(W.material.opacity=ae)}),v=9;addEventListener("resize",z),z();let Q={x:0,y:0,tx:0,ty:0,active:!1};addEventListener("pointermove",oe=>{Q.tx=oe.clientX/innerWidth*2-1,Q.ty=-(oe.clientY/innerHeight*2-1),Q.active=!0},{passive:!0});let U=s("replay"),Z=s("seam"),ie=s("flood"),se=!1,de=new N,xe=(oe,ae,W,R)=>(de.set(ae,W,R),oe.localToWorld(de),de.project(b),[(de.x*.5+.5)*innerWidth,(-de.y*.5+.5)*innerHeight]),Ee=performance.now(),te=!1;async function Xe(){if(te)return;te=!0,Ce=!0,se=!1,c.classList.add("locked"),c.scrollTop=0,l.reset(),document.body.classList.remove("site-on"),ie.style.opacity=0,M.material.opacity=0,u.setClearColor(723982,1),u.clear(),o.show(),P.textContent=0;let oe=performance.now(),ae=i.reduced?400:3500;await new Promise(W=>{(function R(X){let Y=e((X-oe)/ae);o.draw(Y),P.textContent=Math.round(Y*100),Y<1?requestAnimationFrame(R):W()})(oe)}),await o.open(),Ee=performance.now()-a,Ce=!1,document.body.classList.add("site-on"),l.start(),te=!1}U.addEventListener("click",Xe);let Ie=!1;s("rmfull").addEventListener("click",()=>{i.reduced=!1,s("rm").hidden=!0;try{localStorage.setItem("janusFull","1")}catch{}Ie&&Xe()});let Ce=!0,ve=0,be="GPU unknown";try{let oe=u.getContext().getExtension("WEBGL_debug_renderer_info");oe&&(be=u.getContext().getParameter(oe.UNMASKED_RENDERER_WEBGL))}catch{}V(1),await(async(oe,ae)=>{let W=performance.now()+ae;for(;!oe()&&performance.now()<W;)await new Promise(R=>setTimeout(R,30))})(()=>q>=.995,12e4),cancelAnimationFrame(re),o.draw(1),P.textContent=100,w(pe,0),pe.visible=!0,b.position.set(0,0,v),b.lookAt(0,0,0),u.render(h,b),requestAnimationFrame(De),await o.open(),Ee=performance.now()-a,Ce=!1,document.body.classList.add("site-on"),l.start(),Ie=!0,Gr("Logo files loaded: 2 of 2"),window.__janus={force:oe=>{oe>=2&&qe(2),oe>=3&&qe(3)},get t(){return performance.now()-Ee},set(oe){Ee=performance.now()-oe}}}}catch(s){jo(s)}})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
