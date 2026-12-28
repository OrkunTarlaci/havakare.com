import{d as tl,h as ls}from"./chunk-MSP6267A.js";var Gc=1,Yh=2,iA=3,Lt=0,bt=1,jc=2;var kA=100;var Ys=204,Zs=205;var Wc=0,Zh=1,Qh=2,_A=0,$h=1,eu=2,tu=3,eo=4,Au=5,nu=6,iu=7,Al="attached",ru="detached",Kc=300,Sn=301,Tn=302,Qs=303,$s=304,zn=306,zA=1e3,BA=1001,oi=1002,gt=1003,to=1004;var mn=1005;var mt=1006,ni=1007;var aA=1008;var HA=1009;var qc=1012,Xc=1013,En=1014,Wt=1015,Bn=1016,Jc=1017,Yc=1018,wi=1020;var wt=1023;var xn=1026,li=1027,Zc=1028,Qc=1029;var $c=1031,eh=1033,cs=33776,hs=33777,us=33778,ds=33779,nl=35840,il=35841,rl=35842,sl=35843,al=36196,ol=37492,ll=37496,cl=37808,hl=37809,ul=37810,dl=37811,pl=37812,fl=37813,ml=37814,gl=37815,bl=37816,vl=37817,xl=37818,yl=37819,_l=37820,Ml=37821,ps=36492,Sl=36494,Tl=36495;var El=36284,wl=36285,Rl=36286;var th=2201;var wn=2300,VA=2301,fs=2302,gn=2400,bn=2401,pr=2402,su=2500,au=2501,Ah=0,Zr=1,Ri=2;var fn="",it="srgb",st="srgb-linear",Ao="display-p3",Qr="display-p3-linear",fr="linear",Ge="srgb",mr="rec709",gr="p3";var ZA=7680;var ea=35044;var Cl="300 es",Rn=2e3,br=2001,oA=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[e]===void 0&&(A[e]=[]),A[e].indexOf(t)===-1&&A[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let A=this._listeners;return A[e]!==void 0&&A[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let A=this._listeners[e];if(A!==void 0){let n=A.indexOf(t);n!==-1&&A.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let A=t.slice(0);for(let n=0,i=A.length;n<i;n++)A[n].call(this,e);e.target=null}}},ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ll=1234567,yn=Math.PI/180,Cn=180/Math.PI;function Rt(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,A=4294967295*Math.random()|0;return(ct[255&r]+ct[r>>8&255]+ct[r>>16&255]+ct[r>>24&255]+"-"+ct[255&e]+ct[e>>8&255]+"-"+ct[e>>16&15|64]+ct[e>>24&255]+"-"+ct[63&t|128]+ct[t>>8&255]+"-"+ct[t>>16&255]+ct[t>>24&255]+ct[255&A]+ct[A>>8&255]+ct[A>>16&255]+ct[A>>24&255]).toLowerCase()}function Ze(r,e,t){return Math.max(e,Math.min(t,r))}function ta(r,e){return(r%e+e)%e}function ii(r,e,t){return(1-t)*r+t*e}function Ht(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Oe(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var nh={DEG2RAD:yn,RAD2DEG:Cn,generateUUID:Rt,clamp:Ze,euclideanModulo:ta,mapLinear:function(r,e,t,A,n){return A+(r-e)*(n-A)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:ii,damp:function(r,e,t,A){return ii(r,e,1-Math.exp(-t*A))},pingpong:function(r,e=1){return e-Math.abs(ta(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Ll=r);let e=Ll+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*yn},radToDeg:function(r){return r*Cn},isPowerOfTwo:function(r){return(r&r-1)==0&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,A,n){let i=Math.cos,s=Math.sin,a=i(t/2),o=s(t/2),l=i((e+A)/2),c=s((e+A)/2),h=i((e-A)/2),u=s((e-A)/2),d=i((A-e)/2),f=s((A-e)/2);switch(n){case"XYX":r.set(a*c,o*h,o*u,a*l);break;case"YZY":r.set(o*u,a*c,o*h,a*l);break;case"ZXZ":r.set(o*h,o*u,a*c,a*l);break;case"XZX":r.set(a*c,o*f,o*d,a*l);break;case"YXY":r.set(o*d,a*c,o*f,a*l);break;case"ZYZ":r.set(o*f,o*d,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:Oe,denormalize:Ht},te=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,A=this.y,n=e.elements;return this.x=n[0]*t+n[3]*A+n[6],this.y=n[1]*t+n[4]*A+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Math.max(e,Math.min(t,A)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(Ze(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y;return t*t+A*A}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let A=Math.cos(t),n=Math.sin(t),i=this.x-e.x,s=this.y-e.y;return this.x=i*A-s*n+e.x,this.y=i*n+s*A+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class r{constructor(e,t,A,n,i,s,a,o,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,A,n,i,s,a,o,l)}set(e,t,A,n,i,s,a,o,l){let c=this.elements;return c[0]=e,c[1]=n,c[2]=a,c[3]=t,c[4]=i,c[5]=o,c[6]=A,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],this}extractBasis(e,t,A){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,n=t.elements,i=this.elements,s=A[0],a=A[3],o=A[6],l=A[1],c=A[4],h=A[7],u=A[2],d=A[5],f=A[8],v=n[0],p=n[3],b=n[6],m=n[1],g=n[4],x=n[7],w=n[2],S=n[5],R=n[8];return i[0]=s*v+a*m+o*w,i[3]=s*p+a*g+o*S,i[6]=s*b+a*x+o*R,i[1]=l*v+c*m+h*w,i[4]=l*p+c*g+h*S,i[7]=l*b+c*x+h*R,i[2]=u*v+d*m+f*w,i[5]=u*p+d*g+f*S,i[8]=u*b+d*x+f*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[1],n=e[2],i=e[3],s=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*s*c-t*a*l-A*i*c+A*a*o+n*i*l-n*s*o}invert(){let e=this.elements,t=e[0],A=e[1],n=e[2],i=e[3],s=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*s-a*l,u=a*o-c*i,d=l*i-s*o,f=t*h+A*u+n*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=h*v,e[1]=(n*l-c*A)*v,e[2]=(a*A-n*s)*v,e[3]=u*v,e[4]=(c*t-n*o)*v,e[5]=(n*i-a*t)*v,e[6]=d*v,e[7]=(A*o-l*t)*v,e[8]=(s*t-A*i)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,A,n,i,s,a){let o=Math.cos(i),l=Math.sin(i);return this.set(A*o,A*l,-A*(o*s+l*a)+s+e,-n*l,n*o,-n*(-l*s+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ms.makeScale(e,t)),this}rotate(e){return this.premultiply(ms.makeRotation(-e)),this}translate(e,t){return this.premultiply(ms.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,A,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,A=e.elements;for(let n=0;n<9;n++)if(t[n]!==A[n])return!1;return!0}fromArray(e,t=0){for(let A=0;A<9;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ms=new Me;function ih(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ci(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ou(){let r=ci("canvas");return r.style.display="block",r}var Pl={};function rh(r){r in Pl||(Pl[r]=!0,console.warn(r))}var Il=new Me().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Nl=new Me().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ui={[st]:{transfer:fr,primaries:mr,toReference:r=>r,fromReference:r=>r},[it]:{transfer:Ge,primaries:mr,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Qr]:{transfer:fr,primaries:gr,toReference:r=>r.applyMatrix3(Nl),fromReference:r=>r.applyMatrix3(Il)},[Ao]:{transfer:Ge,primaries:gr,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Nl),fromReference:r=>r.applyMatrix3(Il).convertLinearToSRGB()}},lu=new Set([st,Qr]),Ue={enabled:!0,_workingColorSpace:st,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!lu.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let A=Ui[e].toReference;return(0,Ui[t].fromReference)(A(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Ui[r].primaries},getTransfer:function(r){return r===fn?fr:Ui[r].transfer}};function _n(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function gs(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var QA,Aa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{QA===void 0&&(QA=ci("canvas")),QA.width=e.width,QA.height=e.height;let A=QA.getContext("2d");e instanceof ImageData?A.putImageData(e,0,0):A.drawImage(e,0,0,e.width,e.height),t=QA}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ci("canvas");t.width=e.width,t.height=e.height;let A=t.getContext("2d");A.drawImage(e,0,0,e.width,e.height);let n=A.getImageData(0,0,e.width,e.height),i=n.data;for(let s=0;s<i.length;s++)i[s]=255*_n(i[s]/255);return A.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let A=0;A<t.length;A++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[A]=Math.floor(255*_n(t[A]/255)):t[A]=_n(t[A]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cu=0,vr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Rt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let A={uuid:this.uuid,url:""},n=this.data;if(n!==null){let i;if(Array.isArray(n)){i=[];for(let s=0,a=n.length;s<a;s++)n[s].isDataTexture?i.push(bs(n[s].image)):i.push(bs(n[s]))}else i=bs(n);A.url=i}return t||(e.images[this.uuid]=A),A}};function bs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Aa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hu=0,rt=class r extends oA{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,A=1001,n=1001,i=1006,s=1008,a=1023,o=1009,l=r.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Rt(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=A,this.wrapT=n,this.magFilter=i,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let A={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),t||(e.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zA:e.x=e.x-Math.floor(e.x);break;case BA:e.x=e.x<0?0:1;break;case oi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case zA:e.y=e.y-Math.floor(e.y);break;case BA:e.y=e.y<0?0:1;break;case oi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rt.DEFAULT_IMAGE=null,rt.DEFAULT_MAPPING=Kc,rt.DEFAULT_ANISOTROPY=1;var Be=class r{constructor(e=0,t=0,A=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=A,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,A,n){return this.x=e,this.y=t,this.z=A,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,A=this.y,n=this.z,i=this.w,s=e.elements;return this.x=s[0]*t+s[4]*A+s[8]*n+s[12]*i,this.y=s[1]*t+s[5]*A+s[9]*n+s[13]*i,this.z=s[2]*t+s[6]*A+s[10]*n+s[14]*i,this.w=s[3]*t+s[7]*A+s[11]*n+s[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,A,n,i,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],f=o[9],v=o[2],p=o[6],b=o[10];if(Math.abs(c-u)<.01&&Math.abs(h-v)<.01&&Math.abs(f-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+v)<.1&&Math.abs(f+p)<.1&&Math.abs(l+d+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(l+1)/2,x=(d+1)/2,w=(b+1)/2,S=(c+u)/4,R=(h+v)/4,L=(f+p)/4;return g>x&&g>w?g<.01?(A=0,n=.707106781,i=.707106781):(A=Math.sqrt(g),n=S/A,i=R/A):x>w?x<.01?(A=.707106781,n=0,i=.707106781):(n=Math.sqrt(x),A=S/n,i=L/n):w<.01?(A=.707106781,n=.707106781,i=0):(i=Math.sqrt(w),A=R/i,n=L/i),this.set(A,n,i,t),this}let m=Math.sqrt((p-f)*(p-f)+(h-v)*(h-v)+(u-c)*(u-c));return Math.abs(m)<.001&&(m=1),this.x=(p-f)/m,this.y=(h-v)/m,this.z=(u-c)/m,this.w=Math.acos((l+d+b-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Math.max(e,Math.min(t,A)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this.w=e.w+(t.w-e.w)*A,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na=class extends oA{constructor(e=1,t=1,A={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Be(0,0,e,t),this.scissorTest=!1,this.viewport=new Be(0,0,e,t);let n={width:e,height:t,depth:1};A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},A);let i=new rt(n,A.mapping,A.wrapS,A.wrapT,A.magFilter,A.minFilter,A.format,A.type,A.anisotropy,A.colorSpace);i.flipY=!1,i.generateMipmaps=A.generateMipmaps,i.internalFormat=A.internalFormat,this.textures=[];let s=A.count;for(let a=0;a<s;a++)this.textures[a]=i.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.depthTexture=A.depthTexture,this.samples=A.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,A=1){if(this.width!==e||this.height!==t||this.depth!==A){this.width=e,this.height=t,this.depth=A;for(let n=0,i=this.textures.length;n<i;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=A;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let A=0,n=e.textures.length;A<n;A++)this.textures[A]=e.textures[A].clone(),this.textures[A].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},lA=class extends na{constructor(e=1,t=1,A={}){super(e,t,A),this.isWebGLRenderTarget=!0}},xr=class extends rt{constructor(e=null,t=1,A=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:A,depth:n},this.magFilter=gt,this.minFilter=gt,this.wrapR=BA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ia=class extends rt{constructor(e=null,t=1,A=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:A,depth:n},this.magFilter=gt,this.minFilter=gt,this.wrapR=BA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ot=class{constructor(e=0,t=0,A=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=A,this._w=n}static slerpFlat(e,t,A,n,i,s,a){let o=A[n+0],l=A[n+1],c=A[n+2],h=A[n+3],u=i[s+0],d=i[s+1],f=i[s+2],v=i[s+3];if(a===0)return e[t+0]=o,e[t+1]=l,e[t+2]=c,void(e[t+3]=h);if(a===1)return e[t+0]=u,e[t+1]=d,e[t+2]=f,void(e[t+3]=v);if(h!==v||o!==u||l!==d||c!==f){let p=1-a,b=o*u+l*d+c*f+h*v,m=b>=0?1:-1,g=1-b*b;if(g>Number.EPSILON){let w=Math.sqrt(g),S=Math.atan2(w,b*m);p=Math.sin(p*S)/w,a=Math.sin(a*S)/w}let x=a*m;if(o=o*p+u*x,l=l*p+d*x,c=c*p+f*x,h=h*p+v*x,p===1-a){let w=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=w,l*=w,c*=w,h*=w}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,A,n,i,s){let a=A[n],o=A[n+1],l=A[n+2],c=A[n+3],h=i[s],u=i[s+1],d=i[s+2],f=i[s+3];return e[t]=a*f+c*h+o*d-l*u,e[t+1]=o*f+c*u+l*h-a*d,e[t+2]=l*f+c*d+a*u-o*h,e[t+3]=c*f-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,A,n){return this._x=e,this._y=t,this._z=A,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let A=e._x,n=e._y,i=e._z,s=e._order,a=Math.cos,o=Math.sin,l=a(A/2),c=a(n/2),h=a(i/2),u=o(A/2),d=o(n/2),f=o(i/2);switch(s){case"XYZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"YXZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"ZXY":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"ZYX":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"YZX":this._x=u*c*h+l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h-u*d*f;break;case"XZY":this._x=u*c*h-l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h+u*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let A=t/2,n=Math.sin(A);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,A=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=A+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(i-l)*d,this._z=(s-n)*d}else if(A>a&&A>h){let d=2*Math.sqrt(1+A-a-h);this._w=(c-o)/d,this._x=.25*d,this._y=(n+s)/d,this._z=(i+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-A-h);this._w=(i-l)/d,this._x=(n+s)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-A-a);this._w=(s-n)/d,this._x=(i+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let A=e.dot(t)+1;return A<Number.EPSILON?(A=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=A):(this._x=0,this._y=-e.z,this._z=e.y,this._w=A)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=A),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let A=this.angleTo(e);if(A===0)return this;let n=Math.min(1,t/A);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let A=e._x,n=e._y,i=e._z,s=e._w,a=t._x,o=t._y,l=t._z,c=t._w;return this._x=A*c+s*a+n*l-i*o,this._y=n*c+s*o+i*a-A*l,this._z=i*c+s*l+A*o-n*a,this._w=s*c-A*a-n*o-i*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let A=this._x,n=this._y,i=this._z,s=this._w,a=s*e._w+A*e._x+n*e._y+i*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=A,this._y=n,this._z=i,this;let o=1-a*a;if(o<=Number.EPSILON){let d=1-t;return this._w=d*s+t*this._w,this._x=d*A+t*this._x,this._y=d*n+t*this._y,this._z=d*i+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-t)*c)/l,u=Math.sin(t*c)/l;return this._w=s*h+this._w*u,this._x=A*h+this._x*u,this._y=n*h+this._y*u,this._z=i*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,A){return this.copy(e).slerp(t,A)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),A=Math.random(),n=Math.sqrt(1-A),i=Math.sqrt(A);return this.set(n*Math.sin(e),n*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class r{constructor(e=0,t=0,A=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=A}set(e,t,A){return A===void 0&&(A=this.z),this.x=e,this.y=t,this.z=A,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ul.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,A=this.y,n=this.z,i=e.elements;return this.x=i[0]*t+i[3]*A+i[6]*n,this.y=i[1]*t+i[4]*A+i[7]*n,this.z=i[2]*t+i[5]*A+i[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,A=this.y,n=this.z,i=e.elements,s=1/(i[3]*t+i[7]*A+i[11]*n+i[15]);return this.x=(i[0]*t+i[4]*A+i[8]*n+i[12])*s,this.y=(i[1]*t+i[5]*A+i[9]*n+i[13])*s,this.z=(i[2]*t+i[6]*A+i[10]*n+i[14])*s,this}applyQuaternion(e){let t=this.x,A=this.y,n=this.z,i=e.x,s=e.y,a=e.z,o=e.w,l=2*(s*n-a*A),c=2*(a*t-i*n),h=2*(i*A-s*t);return this.x=t+o*l+s*h-a*c,this.y=A+o*c+a*l-i*h,this.z=n+o*h+i*c-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,A=this.y,n=this.z,i=e.elements;return this.x=i[0]*t+i[4]*A+i[8]*n,this.y=i[1]*t+i[5]*A+i[9]*n,this.z=i[2]*t+i[6]*A+i[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Math.max(e,Math.min(t,A)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let A=e.x,n=e.y,i=e.z,s=t.x,a=t.y,o=t.z;return this.x=n*o-i*a,this.y=i*s-A*o,this.z=A*a-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let A=e.dot(this)/t;return this.copy(e).multiplyScalar(A)}projectOnPlane(e){return vs.copy(this).projectOnVector(e),this.sub(vs)}reflect(e){return this.sub(vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(Ze(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y,n=this.z-e.z;return t*t+A*A+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,A){let n=Math.sin(t)*e;return this.x=n*Math.sin(A),this.y=Math.cos(t)*e,this.z=n*Math.cos(A),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,A){return this.x=e*Math.sin(t),this.y=A,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),A=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=A,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,A=Math.sqrt(1-t*t);return this.x=A*Math.cos(e),this.y=t,this.z=A*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vs=new _,Ul=new ot,et=class{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t+=3)this.expandByPoint(Ft.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,A=e.count;t<A;t++)this.expandByPoint(Ft.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let A=Ft.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(A),this.max.copy(e).add(A),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let A=e.geometry;if(A!==void 0){let i=A.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=i.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Ft):Ft.fromBufferAttribute(i,s),Ft.applyMatrix4(e.matrixWorld),this.expandByPoint(Ft);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Di.copy(e.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),Di.copy(A.boundingBox)),Di.applyMatrix4(e.matrixWorld),this.union(Di)}let n=e.children;for(let i=0,s=n.length;i<s;i++)this.expandByObject(n[i],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ft),Ft.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,A;return e.normal.x>0?(t=e.normal.x*this.min.x,A=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,A=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,A+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,A+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,A+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,A+=e.normal.z*this.min.z),t<=-e.constant&&A>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qn),Oi.subVectors(this.max,qn),$A.subVectors(e.a,qn),en.subVectors(e.b,qn),tn.subVectors(e.c,qn),dA.subVectors(en,$A),pA.subVectors(tn,en),LA.subVectors($A,tn);let t=[0,-dA.z,dA.y,0,-pA.z,pA.y,0,-LA.z,LA.y,dA.z,0,-dA.x,pA.z,0,-pA.x,LA.z,0,-LA.x,-dA.y,dA.x,0,-pA.y,pA.x,0,-LA.y,LA.x,0];return!!xs(t,$A,en,tn,Oi)&&(t=[1,0,0,0,1,0,0,0,1],!!xs(t,$A,en,tn,Oi)&&(ki.crossVectors(dA,pA),t=[ki.x,ki.y,ki.z],xs(t,$A,en,tn,Oi)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ft).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ft).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Qt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qt=[new _,new _,new _,new _,new _,new _,new _,new _],Ft=new _,Di=new et,$A=new _,en=new _,tn=new _,dA=new _,pA=new _,LA=new _,qn=new _,Oi=new _,ki=new _,PA=new _;function xs(r,e,t,A,n){for(let i=0,s=r.length-3;i<=s;i+=3){PA.fromArray(r,i);let a=n.x*Math.abs(PA.x)+n.y*Math.abs(PA.y)+n.z*Math.abs(PA.z),o=e.dot(PA),l=t.dot(PA),c=A.dot(PA);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}var uu=new et,Xn=new _,ys=new _,dt=class{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let A=this.center;t!==void 0?A.copy(t):uu.setFromPoints(e).getCenter(A);let n=0;for(let i=0,s=e.length;i<s;i++)n=Math.max(n,A.distanceToSquared(e[i]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let A=this.center.distanceToSquared(e);return t.copy(e),A>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xn.subVectors(e,this.center);let t=Xn.lengthSq();if(t>this.radius*this.radius){let A=Math.sqrt(t),n=.5*(A-this.radius);this.center.addScaledVector(Xn,n/A),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ys.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xn.copy(e.center).add(ys)),this.expandByPoint(Xn.copy(e.center).sub(ys))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$t=new _,_s=new _,Fi=new _,fA=new _,Ms=new _,zi=new _,Ss=new _,Ln=class{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$t)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let A=t.dot(this.direction);return A<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$t.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($t.copy(this.origin).addScaledVector(this.direction,t),$t.distanceToSquared(e))}distanceSqToSegment(e,t,A,n){_s.copy(e).add(t).multiplyScalar(.5),Fi.copy(t).sub(e).normalize(),fA.copy(this.origin).sub(_s);let i=.5*e.distanceTo(t),s=-this.direction.dot(Fi),a=fA.dot(this.direction),o=-fA.dot(Fi),l=fA.lengthSq(),c=Math.abs(1-s*s),h,u,d,f;if(c>0)if(h=s*o-a,u=s*a-o,f=i*c,h>=0)if(u>=-f)if(u<=f){let v=1/c;h*=v,u*=v,d=h*(h+s*u+2*a)+u*(s*h+u+2*o)+l}else u=i,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u=-i,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u<=-f?(h=Math.max(0,-(-s*i+a)),u=h>0?-i:Math.min(Math.max(-i,-o),i),d=-h*h+u*(u+2*o)+l):u<=f?(h=0,u=Math.min(Math.max(-i,-o),i),d=u*(u+2*o)+l):(h=Math.max(0,-(s*i+a)),u=h>0?i:Math.min(Math.max(-i,-o),i),d=-h*h+u*(u+2*o)+l);else u=s>0?-i:i,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;return A&&A.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(_s).addScaledVector(Fi,u),d}intersectSphere(e,t){$t.subVectors(e.center,this.origin);let A=$t.dot(this.direction),n=$t.dot($t)-A*A,i=e.radius*e.radius;if(n>i)return null;let s=Math.sqrt(i-n),a=A-s,o=A+s;return o<0?null:a<0?this.at(o,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(e.normal)+e.constant)/t;return A>=0?A:null}intersectPlane(e,t){let A=this.distanceToPlane(e);return A===null?null:this.at(A,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let A,n,i,s,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(A=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(A=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),c>=0?(i=(e.min.y-u.y)*c,s=(e.max.y-u.y)*c):(i=(e.max.y-u.y)*c,s=(e.min.y-u.y)*c),A>s||i>n?null:((i>A||isNaN(A))&&(A=i),(s<n||isNaN(n))&&(n=s),h>=0?(a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h),A>o||a>n?null:((a>A||A!=A)&&(A=a),(o<n||n!=n)&&(n=o),n<0?null:this.at(A>=0?A:n,t)))}intersectsBox(e){return this.intersectBox(e,$t)!==null}intersectTriangle(e,t,A,n,i){Ms.subVectors(t,e),zi.subVectors(A,e),Ss.crossVectors(Ms,zi);let s,a=this.direction.dot(Ss);if(a>0){if(n)return null;s=1}else{if(!(a<0))return null;s=-1,a=-a}fA.subVectors(this.origin,e);let o=s*this.direction.dot(zi.crossVectors(fA,zi));if(o<0)return null;let l=s*this.direction.dot(Ms.cross(fA));if(l<0||o+l>a)return null;let c=-s*fA.dot(Ss);return c<0?null:this.at(c/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class r{constructor(e,t,A,n,i,s,a,o,l,c,h,u,d,f,v,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,A,n,i,s,a,o,l,c,h,u,d,f,v,p)}set(e,t,A,n,i,s,a,o,l,c,h,u,d,f,v,p){let b=this.elements;return b[0]=e,b[4]=t,b[8]=A,b[12]=n,b[1]=i,b[5]=s,b[9]=a,b[13]=o,b[2]=l,b[6]=c,b[10]=h,b[14]=u,b[3]=d,b[7]=f,b[11]=v,b[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],t[9]=A[9],t[10]=A[10],t[11]=A[11],t[12]=A[12],t[13]=A[13],t[14]=A[14],t[15]=A[15],this}copyPosition(e){let t=this.elements,A=e.elements;return t[12]=A[12],t[13]=A[13],t[14]=A[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,A){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(e,t,A){return this.set(e.x,t.x,A.x,0,e.y,t.y,A.y,0,e.z,t.z,A.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,A=e.elements,n=1/An.setFromMatrixColumn(e,0).length(),i=1/An.setFromMatrixColumn(e,1).length(),s=1/An.setFromMatrixColumn(e,2).length();return t[0]=A[0]*n,t[1]=A[1]*n,t[2]=A[2]*n,t[3]=0,t[4]=A[4]*i,t[5]=A[5]*i,t[6]=A[6]*i,t[7]=0,t[8]=A[8]*s,t[9]=A[9]*s,t[10]=A[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,A=e.x,n=e.y,i=e.z,s=Math.cos(A),a=Math.sin(A),o=Math.cos(n),l=Math.sin(n),c=Math.cos(i),h=Math.sin(i);if(e.order==="XYZ"){let u=s*c,d=s*h,f=a*c,v=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+f*l,t[5]=u-v*l,t[9]=-a*o,t[2]=v-u*l,t[6]=f+d*l,t[10]=s*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,f=l*c,v=l*h;t[0]=u+v*a,t[4]=f*a-d,t[8]=s*l,t[1]=s*h,t[5]=s*c,t[9]=-a,t[2]=d*a-f,t[6]=v+u*a,t[10]=s*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,f=l*c,v=l*h;t[0]=u-v*a,t[4]=-s*h,t[8]=f+d*a,t[1]=d+f*a,t[5]=s*c,t[9]=v-u*a,t[2]=-s*l,t[6]=a,t[10]=s*o}else if(e.order==="ZYX"){let u=s*c,d=s*h,f=a*c,v=a*h;t[0]=o*c,t[4]=f*l-d,t[8]=u*l+v,t[1]=o*h,t[5]=v*l+u,t[9]=d*l-f,t[2]=-l,t[6]=a*o,t[10]=s*o}else if(e.order==="YZX"){let u=s*o,d=s*l,f=a*o,v=a*l;t[0]=o*c,t[4]=v-u*h,t[8]=f*h+d,t[1]=h,t[5]=s*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+f,t[10]=u-v*h}else if(e.order==="XZY"){let u=s*o,d=s*l,f=a*o,v=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+v,t[5]=s*c,t[9]=d*h-f,t[2]=f*h-d,t[6]=a*c,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(du,e,pu)}lookAt(e,t,A){let n=this.elements;return vt.subVectors(e,t),vt.lengthSq()===0&&(vt.z=1),vt.normalize(),mA.crossVectors(A,vt),mA.lengthSq()===0&&(Math.abs(A.z)===1?vt.x+=1e-4:vt.z+=1e-4,vt.normalize(),mA.crossVectors(A,vt)),mA.normalize(),Bi.crossVectors(vt,mA),n[0]=mA.x,n[4]=Bi.x,n[8]=vt.x,n[1]=mA.y,n[5]=Bi.y,n[9]=vt.y,n[2]=mA.z,n[6]=Bi.z,n[10]=vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,n=t.elements,i=this.elements,s=A[0],a=A[4],o=A[8],l=A[12],c=A[1],h=A[5],u=A[9],d=A[13],f=A[2],v=A[6],p=A[10],b=A[14],m=A[3],g=A[7],x=A[11],w=A[15],S=n[0],R=n[4],L=n[8],B=n[12],F=n[1],P=n[5],U=n[9],G=n[13],X=n[2],Q=n[6],Z=n[10],ee=n[14],$=n[3],ce=n[7],ue=n[11],J=n[15];return i[0]=s*S+a*F+o*X+l*$,i[4]=s*R+a*P+o*Q+l*ce,i[8]=s*L+a*U+o*Z+l*ue,i[12]=s*B+a*G+o*ee+l*J,i[1]=c*S+h*F+u*X+d*$,i[5]=c*R+h*P+u*Q+d*ce,i[9]=c*L+h*U+u*Z+d*ue,i[13]=c*B+h*G+u*ee+d*J,i[2]=f*S+v*F+p*X+b*$,i[6]=f*R+v*P+p*Q+b*ce,i[10]=f*L+v*U+p*Z+b*ue,i[14]=f*B+v*G+p*ee+b*J,i[3]=m*S+g*F+x*X+w*$,i[7]=m*R+g*P+x*Q+w*ce,i[11]=m*L+g*U+x*Z+w*ue,i[15]=m*B+g*G+x*ee+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[4],n=e[8],i=e[12],s=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14];return e[3]*(+i*o*h-n*l*h-i*a*u+A*l*u+n*a*d-A*o*d)+e[7]*(+t*o*d-t*l*u+i*s*u-n*s*d+n*l*c-i*o*c)+e[11]*(+t*l*h-t*a*d-i*s*h+A*s*d+i*a*c-A*l*c)+e[15]*(-n*a*c-t*o*h+t*a*u+n*s*h-A*s*u+A*o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,A){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=A),this}invert(){let e=this.elements,t=e[0],A=e[1],n=e[2],i=e[3],s=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],f=e[12],v=e[13],p=e[14],b=e[15],m=h*p*l-v*u*l+v*o*d-a*p*d-h*o*b+a*u*b,g=f*u*l-c*p*l-f*o*d+s*p*d+c*o*b-s*u*b,x=c*v*l-f*h*l+f*a*d-s*v*d-c*a*b+s*h*b,w=f*h*o-c*v*o-f*a*u+s*v*u+c*a*p-s*h*p,S=t*m+A*g+n*x+i*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=m*R,e[1]=(v*u*i-h*p*i-v*n*d+A*p*d+h*n*b-A*u*b)*R,e[2]=(a*p*i-v*o*i+v*n*l-A*p*l-a*n*b+A*o*b)*R,e[3]=(h*o*i-a*u*i-h*n*l+A*u*l+a*n*d-A*o*d)*R,e[4]=g*R,e[5]=(c*p*i-f*u*i+f*n*d-t*p*d-c*n*b+t*u*b)*R,e[6]=(f*o*i-s*p*i-f*n*l+t*p*l+s*n*b-t*o*b)*R,e[7]=(s*u*i-c*o*i+c*n*l-t*u*l-s*n*d+t*o*d)*R,e[8]=x*R,e[9]=(f*h*i-c*v*i-f*A*d+t*v*d+c*A*b-t*h*b)*R,e[10]=(s*v*i-f*a*i+f*A*l-t*v*l-s*A*b+t*a*b)*R,e[11]=(c*a*i-s*h*i-c*A*l+t*h*l+s*A*d-t*a*d)*R,e[12]=w*R,e[13]=(c*v*n-f*h*n+f*A*u-t*v*u-c*A*p+t*h*p)*R,e[14]=(f*a*n-s*v*n-f*A*o+t*v*o+s*A*p-t*a*p)*R,e[15]=(s*h*n-c*a*n+c*A*o-t*h*o-s*A*u+t*a*u)*R,this}scale(e){let t=this.elements,A=e.x,n=e.y,i=e.z;return t[0]*=A,t[4]*=n,t[8]*=i,t[1]*=A,t[5]*=n,t[9]*=i,t[2]*=A,t[6]*=n,t[10]*=i,t[3]*=A,t[7]*=n,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],A=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,A,n))}makeTranslation(e,t,A){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,A,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),A=Math.sin(e);return this.set(1,0,0,0,0,t,-A,0,0,A,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,0,A,0,0,1,0,0,-A,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,0,A,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let A=Math.cos(t),n=Math.sin(t),i=1-A,s=e.x,a=e.y,o=e.z,l=i*s,c=i*a;return this.set(l*s+A,l*a-n*o,l*o+n*a,0,l*a+n*o,c*a+A,c*o-n*s,0,l*o-n*a,c*o+n*s,i*o*o+A,0,0,0,0,1),this}makeScale(e,t,A){return this.set(e,0,0,0,0,t,0,0,0,0,A,0,0,0,0,1),this}makeShear(e,t,A,n,i,s){return this.set(1,A,i,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,A){let n=this.elements,i=t._x,s=t._y,a=t._z,o=t._w,l=i+i,c=s+s,h=a+a,u=i*l,d=i*c,f=i*h,v=s*c,p=s*h,b=a*h,m=o*l,g=o*c,x=o*h,w=A.x,S=A.y,R=A.z;return n[0]=(1-(v+b))*w,n[1]=(d+x)*w,n[2]=(f-g)*w,n[3]=0,n[4]=(d-x)*S,n[5]=(1-(u+b))*S,n[6]=(p+m)*S,n[7]=0,n[8]=(f+g)*R,n[9]=(p-m)*R,n[10]=(1-(u+v))*R,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,A){let n=this.elements,i=An.set(n[0],n[1],n[2]).length(),s=An.set(n[4],n[5],n[6]).length(),a=An.set(n[8],n[9],n[10]).length();this.determinant()<0&&(i=-i),e.x=n[12],e.y=n[13],e.z=n[14],zt.copy(this);let o=1/i,l=1/s,c=1/a;return zt.elements[0]*=o,zt.elements[1]*=o,zt.elements[2]*=o,zt.elements[4]*=l,zt.elements[5]*=l,zt.elements[6]*=l,zt.elements[8]*=c,zt.elements[9]*=c,zt.elements[10]*=c,t.setFromRotationMatrix(zt),A.x=i,A.y=s,A.z=a,this}makePerspective(e,t,A,n,i,s,a=2e3){let o=this.elements,l=2*i/(t-e),c=2*i/(A-n),h=(t+e)/(t-e),u=(A+n)/(A-n),d,f;if(a===Rn)d=-(s+i)/(s-i),f=-2*s*i/(s-i);else{if(a!==br)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-s/(s-i),f=-s*i/(s-i)}return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=c,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=d,o[14]=f,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,A,n,i,s,a=2e3){let o=this.elements,l=1/(t-e),c=1/(A-n),h=1/(s-i),u=(t+e)*l,d=(A+n)*c,f,v;if(a===Rn)f=(s+i)*h,v=-2*h;else{if(a!==br)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);f=i*h,v=-1*h}return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-u,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-d,o[2]=0,o[6]=0,o[10]=v,o[14]=-f,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,A=e.elements;for(let n=0;n<16;n++)if(t[n]!==A[n])return!1;return!0}fromArray(e,t=0){for(let A=0;A<16;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e[t+9]=A[9],e[t+10]=A[10],e[t+11]=A[11],e[t+12]=A[12],e[t+13]=A[13],e[t+14]=A[14],e[t+15]=A[15],e}},An=new _,zt=new he,du=new _(0,0,0),pu=new _(1,1,1),mA=new _,Bi=new _,vt=new _,Dl=new he,Ol=new ot,Kt=class r{constructor(e=0,t=0,A=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=A,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,A,n=this._order){return this._x=e,this._y=t,this._z=A,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,A=!0){let n=e.elements,i=n[0],s=n[4],a=n[8],o=n[1],l=n[5],c=n[9],h=n[2],u=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,i)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,i),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,i));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,i)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,i)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,i)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,A===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,A){return Dl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dl,t,A)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},fu=0,kl=new _,nn=new ot,eA=new he,Hi=new _,Jn=new _,mu=new _,gu=new ot,Fl=new _(1,0,0),zl=new _(0,1,0),Bl=new _(0,0,1),Hl={type:"added"},bu={type:"removed"},rn={type:"childadded",child:null},Ts={type:"childremoved",child:null},Ke=class r extends oA{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Rt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new _,t=new Kt,A=new ot,n=new _(1,1,1);t._onChange((function(){A.setFromEuler(t,!1)})),A._onChange((function(){t.setFromQuaternion(A,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new he},normalMatrix:{value:new Me}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.multiply(nn),this}rotateOnWorldAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.premultiply(nn),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(zl,e)}rotateZ(e){return this.rotateOnAxis(Bl,e)}translateOnAxis(e,t){return kl.copy(e).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(zl,e)}translateZ(e){return this.translateOnAxis(Bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(eA.copy(this.matrixWorld).invert())}lookAt(e,t,A){e.isVector3?Hi.copy(e):Hi.set(e,t,A);let n=this.parent;this.updateWorldMatrix(!0,!1),Jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?eA.lookAt(Jn,Hi,this.up):eA.lookAt(Hi,Jn,this.up),this.quaternion.setFromRotationMatrix(eA),n&&(eA.extractRotation(n.matrixWorld),nn.setFromRotationMatrix(eA),this.quaternion.premultiply(nn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hl),rn.child=e,this.dispatchEvent(rn),rn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bu),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),eA.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),eA.multiply(e.parent.matrixWorld)),e.applyMatrix4(eA),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hl),rn.child=e,this.dispatchEvent(rn),rn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let A=0,n=this.children.length;A<n;A++){let i=this.children[A].getObjectByProperty(e,t);if(i!==void 0)return i}}getObjectsByProperty(e,t,A=[]){this[e]===t&&A.push(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].getObjectsByProperty(e,t,A);return A}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jn,e,mu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jn,gu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let A=0,n=t.length;A<n;A++)t[A].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let A=0,n=t.length;A<n;A++)t[A].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let A=0,n=t.length;A<n;A++){let i=t[A];i.matrixWorldAutoUpdate!==!0&&e!==!0||i.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let A=this.parent;if(e===!0&&A!==null&&A.matrixWorldAutoUpdate===!0&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let i=0,s=n.length;i<s;i++){let a=n[i];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",A={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function i(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(e)),o.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=i(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];i(e.shapes,h)}else i(e.shapes,o)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(i(e.materials,this.material[o]));n.material=a}else n.material=i(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];n.animations.push(i(e.animations,o))}}if(t){let a=s(e.geometries),o=s(e.materials),l=s(e.textures),c=s(e.images),h=s(e.shapes),u=s(e.skeletons),d=s(e.animations),f=s(e.nodes);a.length>0&&(A.geometries=a),o.length>0&&(A.materials=o),l.length>0&&(A.textures=l),c.length>0&&(A.images=c),h.length>0&&(A.shapes=h),u.length>0&&(A.skeletons=u),d.length>0&&(A.animations=d),f.length>0&&(A.nodes=f)}return A.object=n,A;function s(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let A=0;A<e.children.length;A++){let n=e.children[A];this.add(n.clone())}return this}};Ke.DEFAULT_UP=new _(0,1,0),Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=new _,tA=new _,Es=new _,AA=new _,sn=new _,an=new _,Vl=new _,ws=new _,Rs=new _,Cs=new _,FA=class r{constructor(e=new _,t=new _,A=new _){this.a=e,this.b=t,this.c=A}static getNormal(e,t,A,n){n.subVectors(A,t),Bt.subVectors(e,t),n.cross(Bt);let i=n.lengthSq();return i>0?n.multiplyScalar(1/Math.sqrt(i)):n.set(0,0,0)}static getBarycoord(e,t,A,n,i){Bt.subVectors(n,t),tA.subVectors(A,t),Es.subVectors(e,t);let s=Bt.dot(Bt),a=Bt.dot(tA),o=Bt.dot(Es),l=tA.dot(tA),c=tA.dot(Es),h=s*l-a*a;if(h===0)return i.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,f=(s*c-a*o)*u;return i.set(1-d-f,f,d)}static containsPoint(e,t,A,n){return this.getBarycoord(e,t,A,n,AA)!==null&&AA.x>=0&&AA.y>=0&&AA.x+AA.y<=1}static getInterpolation(e,t,A,n,i,s,a,o){return this.getBarycoord(e,t,A,n,AA)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(i,AA.x),o.addScaledVector(s,AA.y),o.addScaledVector(a,AA.z),o)}static isFrontFacing(e,t,A,n){return Bt.subVectors(A,t),tA.subVectors(e,t),Bt.cross(tA).dot(n)<0}set(e,t,A){return this.a.copy(e),this.b.copy(t),this.c.copy(A),this}setFromPointsAndIndices(e,t,A,n){return this.a.copy(e[t]),this.b.copy(e[A]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,A,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,A),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bt.subVectors(this.c,this.b),tA.subVectors(this.a,this.b),.5*Bt.cross(tA).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,A,n,i){return r.getInterpolation(e,this.a,this.b,this.c,t,A,n,i)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let A=this.a,n=this.b,i=this.c,s,a;sn.subVectors(n,A),an.subVectors(i,A),ws.subVectors(e,A);let o=sn.dot(ws),l=an.dot(ws);if(o<=0&&l<=0)return t.copy(A);Rs.subVectors(e,n);let c=sn.dot(Rs),h=an.dot(Rs);if(c>=0&&h<=c)return t.copy(n);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0)return s=o/(o-c),t.copy(A).addScaledVector(sn,s);Cs.subVectors(e,i);let d=sn.dot(Cs),f=an.dot(Cs);if(f>=0&&d<=f)return t.copy(i);let v=d*l-o*f;if(v<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(A).addScaledVector(an,a);let p=c*f-d*h;if(p<=0&&h-c>=0&&d-f>=0)return Vl.subVectors(i,n),a=(h-c)/(h-c+(d-f)),t.copy(n).addScaledVector(Vl,a);let b=1/(p+v+u);return s=v*b,a=u*b,t.copy(A).addScaledVector(sn,s).addScaledVector(an,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gA={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function Ls(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var ge=class{constructor(e,t,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,A)}set(e,t,A){if(t===void 0&&A===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,A);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=it){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ue.toWorkingColorSpace(this,t),this}setRGB(e,t,A,n=Ue.workingColorSpace){return this.r=e,this.g=t,this.b=A,Ue.toWorkingColorSpace(this,n),this}setHSL(e,t,A,n=Ue.workingColorSpace){if(e=ta(e,1),t=Ze(t,0,1),A=Ze(A,0,1),t===0)this.r=this.g=this.b=A;else{let i=A<=.5?A*(1+t):A+t-A*t,s=2*A-i;this.r=Ls(s,i,e+1/3),this.g=Ls(s,i,e),this.b=Ls(s,i,e-1/3)}return Ue.toWorkingColorSpace(this,n),this}setStyle(e,t=it){function A(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,s=n[1],a=n[2];switch(s){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return A(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return A(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return A(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=n[1],s=i.length;if(s===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(i,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=it){let A=sh[e.toLowerCase()];return A!==void 0?this.setHex(A,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=it){return Ue.fromWorkingColorSpace(ht.copy(this),e),65536*Math.round(Ze(255*ht.r,0,255))+256*Math.round(Ze(255*ht.g,0,255))+Math.round(Ze(255*ht.b,0,255))}getHexString(e=it){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ue.workingColorSpace){Ue.fromWorkingColorSpace(ht.copy(this),t);let A=ht.r,n=ht.g,i=ht.b,s=Math.max(A,n,i),a=Math.min(A,n,i),o,l,c=(a+s)/2;if(a===s)o=0,l=0;else{let h=s-a;switch(l=c<=.5?h/(s+a):h/(2-s-a),s){case A:o=(n-i)/h+(n<i?6:0);break;case n:o=(i-A)/h+2;break;case i:o=(A-n)/h+4}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(ht.copy(this),t),e.r=ht.r,e.g=ht.g,e.b=ht.b,e}getStyle(e=it){Ue.fromWorkingColorSpace(ht.copy(this),e);let t=ht.r,A=ht.g,n=ht.b;return e!==it?`color(${e} ${t.toFixed(3)} ${A.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*A)},${Math.round(255*n)})`}offsetHSL(e,t,A){return this.getHSL(gA),this.setHSL(gA.h+e,gA.s+t,gA.l+A)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,A){return this.r=e.r+(t.r-e.r)*A,this.g=e.g+(t.g-e.g)*A,this.b=e.b+(t.b-e.b)*A,this}lerpHSL(e,t){this.getHSL(gA),e.getHSL(Vi);let A=ii(gA.h,Vi.h,t),n=ii(gA.s,Vi.s,t),i=ii(gA.l,Vi.l,t);return this.setHSL(A,n,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,A=this.g,n=this.b,i=e.elements;return this.r=i[0]*t+i[3]*A+i[6]*n,this.g=i[1]*t+i[4]*A+i[7]*n,this.b=i[2]*t+i[5]*A+i[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ht=new ge;ge.NAMES=sh;var vu=0,yt=class extends oA{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Rt(),this.name="",this.type="Material",this.blending=1,this.side=Lt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ys,this.blendDst=Zs,this.blendEquation=kA,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ZA,this.stencilZFail=ZA,this.stencilZPass=ZA,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(A):n&&n.isVector3&&A&&A.isVector3?n.copy(A):this[t]=A:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let A={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(i){let s=[];for(let a in i){let o=i[a];delete o.metadata,s.push(o)}return s}if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(e).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(e).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(e).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(e).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(e).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(A.blending=this.blending),this.side!==Lt&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==Ys&&(A.blendSrc=this.blendSrc),this.blendDst!==Zs&&(A.blendDst=this.blendDst),this.blendEquation!==kA&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ZA&&(A.stencilFail=this.stencilFail),this.stencilZFail!==ZA&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==ZA&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData),t){let i=n(e.textures),s=n(e.images);i.length>0&&(A.textures=i),s.length>0&&(A.images=s)}return A}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,A=null;if(t!==null){let n=t.length;A=new Array(n);for(let i=0;i!==n;++i)A[i]=t[i].clone()}return this.clippingPlanes=A,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends yt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sA=xu();function xu(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),A=new Uint32Array(512),n=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(A[o]=0,A[256|o]=32768,n[o]=24,n[256|o]=24):l<-14?(A[o]=1024>>-l-14,A[256|o]=1024>>-l-14|32768,n[o]=-l-1,n[256|o]=-l-1):l<=15?(A[o]=l+15<<10,A[256|o]=l+15<<10|32768,n[o]=13,n[256|o]=13):l<128?(A[o]=31744,A[256|o]=64512,n[o]=24,n[256|o]=24):(A[o]=31744,A[256|o]=64512,n[o]=13,n[256|o]=13)}let i=new Uint32Array(2048),s=new Uint32Array(64),a=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,c=0;for(;(8388608&l)==0;)l<<=1,c-=8388608;l&=-8388609,c+=947912704,i[o]=l|c}for(let o=1024;o<2048;++o)i[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)s[o]=o<<23;s[31]=1199570944,s[32]=2147483648;for(let o=33;o<63;++o)s[o]=2147483648+(o-32<<23);s[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(a[o]=1024);return{floatView:e,uint32View:t,baseTable:A,shiftTable:n,mantissaTable:i,exponentTable:s,offsetTable:a}}function yu(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Ze(r,-65504,65504),sA.floatView[0]=r;let e=sA.uint32View[0],t=e>>23&511;return sA.baseTable[t]+((8388607&e)>>sA.shiftTable[t])}function _u(r){let e=r>>10;return sA.uint32View[0]=sA.mantissaTable[sA.offsetTable[e]+(1023&r)]+sA.exponentTable[e],sA.floatView[0]}var ah={toHalfFloat:yu,fromHalfFloat:_u},Ye=new _,Gi=new te,qe=class{constructor(e,t,A=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=A,this.usage=ea,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Wt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return rh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,A){e*=this.itemSize,A*=t.itemSize;for(let n=0,i=this.itemSize;n<i;n++)this.array[e+n]=t.array[A+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,A=this.count;t<A;t++)Gi.fromBufferAttribute(this,t),Gi.applyMatrix3(e),this.setXY(t,Gi.x,Gi.y);else if(this.itemSize===3)for(let t=0,A=this.count;t<A;t++)Ye.fromBufferAttribute(this,t),Ye.applyMatrix3(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(e){for(let t=0,A=this.count;t<A;t++)Ye.fromBufferAttribute(this,t),Ye.applyMatrix4(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)Ye.fromBufferAttribute(this,t),Ye.applyNormalMatrix(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)Ye.fromBufferAttribute(this,t),Ye.transformDirection(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let A=this.array[e*this.itemSize+t];return this.normalized&&(A=Ht(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Oe(A,this.array)),this.array[e*this.itemSize+t]=A,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ht(t,this.array)),t}setX(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ht(t,this.array)),t}setY(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ht(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ht(t,this.array)),t}setW(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,A){return e*=this.itemSize,this.normalized&&(t=Oe(t,this.array),A=Oe(A,this.array)),this.array[e+0]=t,this.array[e+1]=A,this}setXYZ(e,t,A,n){return e*=this.itemSize,this.normalized&&(t=Oe(t,this.array),A=Oe(A,this.array),n=Oe(n,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=n,this}setXYZW(e,t,A,n,i){return e*=this.itemSize,this.normalized&&(t=Oe(t,this.array),A=Oe(A,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=n,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ea&&(e.usage=this.usage),e}};var _r=class extends qe{constructor(e,t,A){super(new Uint16Array(e),t,A)}};var Mr=class extends qe{constructor(e,t,A){super(new Uint32Array(e),t,A)}};var be=class extends qe{constructor(e,t,A){super(new Float32Array(e),t,A)}},Mu=0,Et=new he,Ps=new Ke,on=new _,xt=new et,Yn=new et,nt=new _,Fe=class r extends oA{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Rt(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ih(e)?Mr:_r)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,A=0){this.groups.push({start:e,count:t,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let i=new Me().getNormalMatrix(e);A.applyNormalMatrix(i),A.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Et.makeRotationFromQuaternion(e),this.applyMatrix4(Et),this}rotateX(e){return Et.makeRotationX(e),this.applyMatrix4(Et),this}rotateY(e){return Et.makeRotationY(e),this.applyMatrix4(Et),this}rotateZ(e){return Et.makeRotationZ(e),this.applyMatrix4(Et),this}translate(e,t,A){return Et.makeTranslation(e,t,A),this.applyMatrix4(Et),this}scale(e,t,A){return Et.makeScale(e,t,A),this.applyMatrix4(Et),this}lookAt(e){return Ps.lookAt(e),Ps.updateMatrix(),this.applyMatrix4(Ps.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(on).negate(),this.translate(on.x,on.y,on.z),this}setFromPoints(e){let t=[];for(let A=0,n=e.length;A<n;A++){let i=e[A];t.push(i.x,i.y,i.z||0)}return this.setAttribute("position",new be(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let A=0,n=t.length;A<n;A++){let i=t[A];xt.setFromBufferAttribute(i),this.morphTargetsRelative?(nt.addVectors(this.boundingBox.min,xt.min),this.boundingBox.expandByPoint(nt),nt.addVectors(this.boundingBox.max,xt.max),this.boundingBox.expandByPoint(nt)):(this.boundingBox.expandByPoint(xt.min),this.boundingBox.expandByPoint(xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new _,1/0);if(e){let A=this.boundingSphere.center;if(xt.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Yn.setFromBufferAttribute(a),this.morphTargetsRelative?(nt.addVectors(xt.min,Yn.min),xt.expandByPoint(nt),nt.addVectors(xt.max,Yn.max),xt.expandByPoint(nt)):(xt.expandByPoint(Yn.min),xt.expandByPoint(Yn.max))}xt.getCenter(A);let n=0;for(let i=0,s=e.count;i<s;i++)nt.fromBufferAttribute(e,i),n=Math.max(n,A.distanceToSquared(nt));if(t)for(let i=0,s=t.length;i<s;i++){let a=t[i],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)nt.fromBufferAttribute(a,l),o&&(on.fromBufferAttribute(e,l),nt.add(on)),n=Math.max(n,A.distanceToSquared(nt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let A=t.position,n=t.normal,i=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*A.count),4));let s=this.getAttribute("tangent"),a=[],o=[];for(let L=0;L<A.count;L++)a[L]=new _,o[L]=new _;let l=new _,c=new _,h=new _,u=new te,d=new te,f=new te,v=new _,p=new _;function b(L,B,F){l.fromBufferAttribute(A,L),c.fromBufferAttribute(A,B),h.fromBufferAttribute(A,F),u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,B),f.fromBufferAttribute(i,F),c.sub(l),h.sub(l),d.sub(u),f.sub(u);let P=1/(d.x*f.y-f.x*d.y);isFinite(P)&&(v.copy(c).multiplyScalar(f.y).addScaledVector(h,-d.y).multiplyScalar(P),p.copy(h).multiplyScalar(d.x).addScaledVector(c,-f.x).multiplyScalar(P),a[L].add(v),a[B].add(v),a[F].add(v),o[L].add(p),o[B].add(p),o[F].add(p))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let L=0,B=m.length;L<B;++L){let F=m[L],P=F.start;for(let U=P,G=P+F.count;U<G;U+=3)b(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let g=new _,x=new _,w=new _,S=new _;function R(L){w.fromBufferAttribute(n,L),S.copy(w);let B=a[L];g.copy(B),g.sub(w.multiplyScalar(w.dot(B))).normalize(),x.crossVectors(S,B);let F=x.dot(o[L])<0?-1:1;s.setXYZW(L,g.x,g.y,g.z,F)}for(let L=0,B=m.length;L<B;++L){let F=m[L],P=F.start;for(let U=P,G=P+F.count;U<G;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new qe(new Float32Array(3*t.count),3),this.setAttribute("normal",A);else for(let u=0,d=A.count;u<d;u++)A.setXYZ(u,0,0,0);let n=new _,i=new _,s=new _,a=new _,o=new _,l=new _,c=new _,h=new _;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);n.fromBufferAttribute(t,f),i.fromBufferAttribute(t,v),s.fromBufferAttribute(t,p),c.subVectors(s,i),h.subVectors(n,i),c.cross(h),a.fromBufferAttribute(A,f),o.fromBufferAttribute(A,v),l.fromBufferAttribute(A,p),a.add(c),o.add(c),l.add(c),A.setXYZ(f,a.x,a.y,a.z),A.setXYZ(v,o.x,o.y,o.z),A.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)n.fromBufferAttribute(t,u+0),i.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),c.subVectors(s,i),h.subVectors(n,i),c.cross(h),A.setXYZ(u+0,c.x,c.y,c.z),A.setXYZ(u+1,c.x,c.y,c.z),A.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,A=e.count;t<A;t++)nt.fromBufferAttribute(e,t),nt.normalize(),e.setXYZ(t,nt.x,nt.y,nt.z)}toNonIndexed(){function e(a,o){let l=a.array,c=a.itemSize,h=a.normalized,u=new l.constructor(o.length*c),d=0,f=0;for(let v=0,p=o.length;v<p;v++){d=a.isInterleavedBufferAttribute?o[v]*a.data.stride+a.offset:o[v]*c;for(let b=0;b<c;b++)u[f++]=l[d++]}return new qe(u,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,A=this.index.array,n=this.attributes;for(let a in n){let o=e(n[a],A);t.setAttribute(a,o)}let i=this.morphAttributes;for(let a in i){let o=[],l=i[a];for(let c=0,h=l.length;c<h;c++){let u=e(l[c],A);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,o=s.length;a<o;a++){let l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let A=this.attributes;for(let o in A){let l=A[o];e.data.attributes[o]=l.toJSON(e.data)}let n={},i=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}c.length>0&&(n[o]=c,i=!0)}i&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let A=e.index;A!==null&&this.setIndex(A.clone(t));let n=e.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(t))}let i=e.morphAttributes;for(let l in i){let c=[],h=i[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,c=s.length;l<c;l++){let h=s[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gl=new he,IA=new Ln,ji=new dt,jl=new _,ln=new _,cn=new _,hn=new _,Is=new _,Wi=new _,Ki=new te,qi=new te,Xi=new te,Wl=new _,Kl=new _,ql=new _,Ji=new _,Yi=new _,$e=class extends Ke{constructor(e=new Fe,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let A=e[t[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,i=A.length;n<i;n++){let s=A[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){let A=this.geometry,n=A.attributes.position,i=A.morphAttributes.position,s=A.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(i&&a){Wi.set(0,0,0);for(let o=0,l=i.length;o<l;o++){let c=a[o],h=i[o];c!==0&&(Is.fromBufferAttribute(h,e),s?Wi.addScaledVector(Is,c):Wi.addScaledVector(Is.sub(t),c))}t.add(Wi)}return t}raycast(e,t){let A=this.geometry,n=this.material,i=this.matrixWorld;if(n!==void 0){if(A.boundingSphere===null&&A.computeBoundingSphere(),ji.copy(A.boundingSphere),ji.applyMatrix4(i),IA.copy(e.ray).recast(e.near),ji.containsPoint(IA.origin)===!1&&(IA.intersectSphere(ji,jl)===null||IA.origin.distanceToSquared(jl)>(e.far-e.near)**2))return;Gl.copy(i).invert(),IA.copy(e.ray).applyMatrix4(Gl),A.boundingBox!==null&&IA.intersectsBox(A.boundingBox)===!1||this._computeIntersections(e,t,IA)}}_computeIntersections(e,t,A){let n,i=this.geometry,s=this.material,a=i.index,o=i.attributes.position,l=i.attributes.uv,c=i.attributes.uv1,h=i.attributes.normal,u=i.groups,d=i.drawRange;if(a!==null)if(Array.isArray(s))for(let f=0,v=u.length;f<v;f++){let p=u[f],b=s[p.materialIndex];for(let m=Math.max(p.start,d.start),g=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));m<g;m+=3)n=Zi(this,b,e,A,l,c,h,a.getX(m),a.getX(m+1),a.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),n.face.materialIndex=p.materialIndex,t.push(n))}else for(let f=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);f<v;f+=3)n=Zi(this,s,e,A,l,c,h,a.getX(f),a.getX(f+1),a.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(o!==void 0)if(Array.isArray(s))for(let f=0,v=u.length;f<v;f++){let p=u[f],b=s[p.materialIndex];for(let m=Math.max(p.start,d.start),g=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));m<g;m+=3)n=Zi(this,b,e,A,l,c,h,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),n.face.materialIndex=p.materialIndex,t.push(n))}else for(let f=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);f<v;f+=3)n=Zi(this,s,e,A,l,c,h,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Zi(r,e,t,A,n,i,s,a,o,l){r.getVertexPosition(a,ln),r.getVertexPosition(o,cn),r.getVertexPosition(l,hn);let c=(function(h,u,d,f,v,p,b,m){let g;if(g=u.side===bt?f.intersectTriangle(b,p,v,!0,m):f.intersectTriangle(v,p,b,u.side===Lt,m),g===null)return null;Yi.copy(m),Yi.applyMatrix4(h.matrixWorld);let x=d.ray.origin.distanceTo(Yi);return x<d.near||x>d.far?null:{distance:x,point:Yi.clone(),object:h}})(r,e,t,A,ln,cn,hn,Ji);if(c){n&&(Ki.fromBufferAttribute(n,a),qi.fromBufferAttribute(n,o),Xi.fromBufferAttribute(n,l),c.uv=FA.getInterpolation(Ji,ln,cn,hn,Ki,qi,Xi,new te)),i&&(Ki.fromBufferAttribute(i,a),qi.fromBufferAttribute(i,o),Xi.fromBufferAttribute(i,l),c.uv1=FA.getInterpolation(Ji,ln,cn,hn,Ki,qi,Xi,new te)),s&&(Wl.fromBufferAttribute(s,a),Kl.fromBufferAttribute(s,o),ql.fromBufferAttribute(s,l),c.normal=FA.getInterpolation(Ji,ln,cn,hn,Wl,Kl,ql,new _),c.normal.dot(A.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:o,c:l,normal:new _,materialIndex:0};FA.getNormal(ln,cn,hn,h.normal),c.face=h}return c}var Pn=class r extends Fe{constructor(e=1,t=1,A=1,n=1,i=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:A,widthSegments:n,heightSegments:i,depthSegments:s};let a=this;n=Math.floor(n),i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=0,d=0;function f(v,p,b,m,g,x,w,S,R,L,B){let F=x/R,P=w/L,U=x/2,G=w/2,X=S/2,Q=R+1,Z=L+1,ee=0,$=0,ce=new _;for(let ue=0;ue<Z;ue++){let J=ue*P-G;for(let ie=0;ie<Q;ie++){let le=ie*F-U;ce[v]=le*m,ce[p]=J*g,ce[b]=X,l.push(ce.x,ce.y,ce.z),ce[v]=0,ce[p]=0,ce[b]=S>0?1:-1,c.push(ce.x,ce.y,ce.z),h.push(ie/R),h.push(1-ue/L),ee+=1}}for(let ue=0;ue<L;ue++)for(let J=0;J<R;J++){let ie=u+J+Q*ue,le=u+J+Q*(ue+1),M=u+(J+1)+Q*(ue+1),T=u+(J+1)+Q*ue;o.push(ie,le,T),o.push(le,M,T),$+=6}a.addGroup(d,$,B),d+=$,u+=ee}f("z","y","x",-1,-1,A,t,e,s,i,0),f("z","y","x",1,-1,A,t,-e,s,i,1),f("x","z","y",1,1,e,A,t,n,s,2),f("x","z","y",1,-1,e,A,-t,n,s,3),f("x","y","z",1,-1,e,t,A,n,i,4),f("x","y","z",-1,-1,e,t,-A,n,i,5),this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function In(r){let e={};for(let t in r){e[t]={};for(let A in r[t]){let n=r[t][A];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][A]=null):e[t][A]=n.clone():Array.isArray(n)?e[t][A]=n.slice():e[t][A]=n}}return e}function ft(r){let e={};for(let t=0;t<r.length;t++){let A=In(r[t]);for(let n in A)e[n]=A[n]}return e}function oh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}var Su={clone:In,merge:ft},Xt=class extends yt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=In(e.uniforms),this.uniformsGroups=(function(t){let A=[];for(let n=0;n<t.length;n++)A.push(t[n].clone());return A})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let i=this.uniforms[n].value;i&&i.isTexture?t.uniforms[n]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[n]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[n]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[n]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[n]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[n]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[n]={type:"m4",value:i.toArray()}:t.uniforms[n]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let A={};for(let n in this.extensions)this.extensions[n]===!0&&(A[n]=!0);return Object.keys(A).length>0&&(t.extensions=A),t}},hi=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Rn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bA=new _,Xl=new te,Jl=new te,at=class extends hi{constructor(e=50,t=1,A=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=A,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Cn*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*yn*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Cn*Math.atan(Math.tan(.5*yn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,A){bA.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bA.x,bA.y).multiplyScalar(-e/bA.z),bA.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(bA.x,bA.y).multiplyScalar(-e/bA.z)}getViewSize(e,t){return this.getViewBounds(e,Xl,Jl),t.subVectors(Jl,Xl)}setViewOffset(e,t,A,n,i,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=n,this.view.width=i,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*yn*this.fov)/this.zoom,A=2*t,n=this.aspect*A,i=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;i+=s.offsetX*n/o,t-=s.offsetY*A/l,n*=s.width/o,A*=s.height/l}let a=this.filmOffset;a!==0&&(i+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+n,t,t-A,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},un=-90,ra=class extends Ke{constructor(e,t,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new at(un,1,e,t);n.layers=this.layers,this.add(n);let i=new at(un,1,e,t);i.layers=this.layers,this.add(i);let s=new at(un,1,e,t);s.layers=this.layers,this.add(s);let a=new at(un,1,e,t);a.layers=this.layers,this.add(a);let o=new at(un,1,e,t);o.layers=this.layers,this.add(o);let l=new at(un,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[A,n,i,s,a,o]=t;for(let l of t)this.remove(l);if(e===Rn)A.up.set(0,1,0),A.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==br)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);A.up.set(0,-1,0),A.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,s,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,e.setRenderTarget(A,0,n),e.render(t,i),e.setRenderTarget(A,1,n),e.render(t,s),e.setRenderTarget(A,2,n),e.render(t,a),e.setRenderTarget(A,3,n),e.render(t,o),e.setRenderTarget(A,4,n),e.render(t,l),A.texture.generateMipmaps=v,e.setRenderTarget(A,5,n),e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=f,A.texture.needsPMREMUpdate=!0}},Sr=class extends rt{constructor(e,t,A,n,i,s,a,o,l,c){super(e=e!==void 0?e:[],t=t!==void 0?t:Sn,A,n,i,s,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sa=class extends lA{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let A={width:e,height:e,depth:1},n=[A,A,A,A,A,A];this.texture=new Sr(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Pn(5,5,5),i=new Xt({name:"CubemapFromEquirect",uniforms:In(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:bt,blending:0});i.uniforms.tEquirect.value=t;let s=new $e(n,i),a=t.minFilter;return t.minFilter===aA&&(t.minFilter=mt),new ra(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,A,n){let i=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,A,n);e.setRenderTarget(i)}},Ns=new _,Tu=new _,Eu=new Me,rA=class{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,A,n){return this.normal.set(e,t,A),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,A){let n=Ns.subVectors(A,t).cross(Tu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let A=e.delta(Ns),n=this.normal.dot(A);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/n;return i<0||i>1?null:t.copy(e.start).addScaledVector(A,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),A=this.distanceToPoint(e.end);return t<0&&A>0||A<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let A=t||Eu.getNormalMatrix(e),n=this.coplanarPoint(Ns).applyMatrix4(e),i=this.normal.applyMatrix3(A).normalize();return this.constant=-n.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},NA=new dt,Qi=new _,Nn=class{constructor(e=new rA,t=new rA,A=new rA,n=new rA,i=new rA,s=new rA){this.planes=[e,t,A,n,i,s]}set(e,t,A,n,i,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(A),a[3].copy(n),a[4].copy(i),a[5].copy(s),this}copy(e){let t=this.planes;for(let A=0;A<6;A++)t[A].copy(e.planes[A]);return this}setFromProjectionMatrix(e,t=2e3){let A=this.planes,n=e.elements,i=n[0],s=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],u=n[7],d=n[8],f=n[9],v=n[10],p=n[11],b=n[12],m=n[13],g=n[14],x=n[15];if(A[0].setComponents(o-i,u-l,p-d,x-b).normalize(),A[1].setComponents(o+i,u+l,p+d,x+b).normalize(),A[2].setComponents(o+s,u+c,p+f,x+m).normalize(),A[3].setComponents(o-s,u-c,p-f,x-m).normalize(),A[4].setComponents(o-a,u-h,p-v,x-g).normalize(),t===Rn)A[5].setComponents(o+a,u+h,p+v,x+g).normalize();else{if(t!==br)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);A[5].setComponents(a,h,v,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),NA.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),NA.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(NA)}intersectsSprite(e){return NA.center.set(0,0,0),NA.radius=.7071067811865476,NA.applyMatrix4(e.matrixWorld),this.intersectsSphere(NA)}intersectsSphere(e){let t=this.planes,A=e.center,n=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(A)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let A=0;A<6;A++){let n=t[A];if(Qi.x=n.normal.x>0?e.max.x:e.min.x,Qi.y=n.normal.y>0?e.max.y:e.min.y,Qi.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Qi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let A=0;A<6;A++)if(t[A].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lh(){let r=null,e=!1,t=null,A=null;function n(i,s){t(i,s),A=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(A=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(A),e=!1},setAnimationLoop:function(i){t=i},setContext:function(i){r=i}}}function wu(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let A=e.get(t);A&&(r.deleteBuffer(A.buffer),e.delete(t))},update:function(t,A){if(t.isGLBufferAttribute){let i=e.get(t);return void((!i||i.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);if(n===void 0)e.set(t,(function(i,s){let a=i.array,o=i.usage,l=a.byteLength,c=r.createBuffer(),h;if(r.bindBuffer(s,c),r.bufferData(s,a,o),i.onUploadCallback(),a instanceof Float32Array)h=r.FLOAT;else if(a instanceof Uint16Array)h=i.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(a instanceof Int16Array)h=r.SHORT;else if(a instanceof Uint32Array)h=r.UNSIGNED_INT;else if(a instanceof Int32Array)h=r.INT;else if(a instanceof Int8Array)h=r.BYTE;else if(a instanceof Uint8Array)h=r.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);h=r.UNSIGNED_BYTE}return{buffer:c,type:h,bytesPerElement:a.BYTES_PER_ELEMENT,version:i.version,size:l}})(t,A));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(i,s,a){let o=s.array,l=s._updateRange,c=s.updateRanges;if(r.bindBuffer(a,i),l.count===-1&&c.length===0&&r.bufferSubData(a,0,o),c.length!==0){for(let h=0,u=c.length;h<u;h++){let d=c[h];r.bufferSubData(a,d.start*o.BYTES_PER_ELEMENT,o,d.start,d.count)}s.clearUpdateRanges()}l.count!==-1&&(r.bufferSubData(a,l.offset*o.BYTES_PER_ELEMENT,o,l.offset,l.count),l.count=-1),s.onUploadCallback()})(n.buffer,t,A),n.version=t.version}}}}var ui=class r extends Fe{constructor(e=1,t=1,A=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:A,heightSegments:n};let i=e/2,s=t/2,a=Math.floor(A),o=Math.floor(n),l=a+1,c=o+1,h=e/a,u=t/o,d=[],f=[],v=[],p=[];for(let b=0;b<c;b++){let m=b*u-s;for(let g=0;g<l;g++){let x=g*h-i;f.push(x,-m,0),v.push(0,0,1),p.push(g/a),p.push(1-b/o)}}for(let b=0;b<o;b++)for(let m=0;m<a;m++){let g=m+l*b,x=m+l*(b+1),w=m+1+l*(b+1),S=m+1+l*b;d.push(g,x,S),d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},_e={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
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
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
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
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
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
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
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
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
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
		return shadow;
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
}`},ae={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},jt={basic:{uniforms:ft([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:ft([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ge(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:ft([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:ft([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:ft([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ge(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:ft([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:ft([ae.points,ae.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:ft([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:ft([ae.common,ae.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:ft([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:ft([ae.sprite,ae.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:ft([ae.common,ae.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:ft([ae.lights,ae.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};jt.physical={uniforms:ft([jt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var $i={r:0,b:0,g:0},UA=new Kt,Ru=new he;function Cu(r,e,t,A,n,i,s){let a=new ge(0),o,l,c=i===!0?0:1,h=null,u=0,d=null;function f(p){let b=p.isScene===!0?p.background:null;return b&&b.isTexture&&(b=(p.backgroundBlurriness>0?t:e).get(b)),b}function v(p,b){p.getRGB($i,oh(r)),A.buffers.color.setClear($i.r,$i.g,$i.b,b,s)}return{getClearColor:function(){return a},setClearColor:function(p,b=1){a.set(p),c=b,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,v(a,c)},render:function(p){let b=!1,m=f(p);m===null?v(a,c):m&&m.isColor&&(v(m,1),b=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?A.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil)},addToRenderList:function(p,b){let m=f(b);m&&(m.isCubeTexture||m.mapping===zn)?(l===void 0&&(l=new $e(new Pn(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:In(jt.backgroundCube.uniforms),vertexShader:jt.backgroundCube.vertexShader,fragmentShader:jt.backgroundCube.fragmentShader,side:bt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(g,x,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),UA.copy(b.backgroundRotation),UA.x*=-1,UA.y*=-1,UA.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(UA.y*=-1,UA.z*=-1),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ru.makeRotationFromEuler(UA)),l.material.toneMapped=Ue.getTransfer(m.colorSpace)!==Ge,h===m&&u===m.version&&d===r.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,d=r.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new $e(new ui(2,2),new Xt({name:"BackgroundMaterial",uniforms:In(jt.background.uniforms),vertexShader:jt.background.vertexShader,fragmentShader:jt.background.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=Ue.getTransfer(m.colorSpace)!==Ge,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&d===r.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,d=r.toneMapping),o.layers.enableAll(),p.unshift(o,o.geometry,o.material,0,0,null))}}}function Lu(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),A={},n=l(null),i=n,s=!1;function a(b){return r.bindVertexArray(b)}function o(b){return r.deleteVertexArray(b)}function l(b){let m=[],g=[],x=[];for(let w=0;w<t;w++)m[w]=0,g[w]=0,x[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:m,enabledAttributes:g,attributeDivisors:x,object:b,attributes:{},index:null}}function c(){let b=i.newAttributes;for(let m=0,g=b.length;m<g;m++)b[m]=0}function h(b){u(b,0)}function u(b,m){let g=i.newAttributes,x=i.enabledAttributes,w=i.attributeDivisors;g[b]=1,x[b]===0&&(r.enableVertexAttribArray(b),x[b]=1),w[b]!==m&&(r.vertexAttribDivisor(b,m),w[b]=m)}function d(){let b=i.newAttributes,m=i.enabledAttributes;for(let g=0,x=m.length;g<x;g++)m[g]!==b[g]&&(r.disableVertexAttribArray(g),m[g]=0)}function f(b,m,g,x,w,S,R){R===!0?r.vertexAttribIPointer(b,m,g,w,S):r.vertexAttribPointer(b,m,g,x,w,S)}function v(){p(),s=!0,i!==n&&(i=n,a(i.object))}function p(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(b,m,g,x,w){let S=!1,R=(function(L,B,F){let P=F.wireframe===!0,U=A[L.id];U===void 0&&(U={},A[L.id]=U);let G=U[B.id];G===void 0&&(G={},U[B.id]=G);let X=G[P];return X===void 0&&(X=l(r.createVertexArray()),G[P]=X),X})(x,g,m);i!==R&&(i=R,a(i.object)),S=(function(L,B,F,P){let U=i.attributes,G=B.attributes,X=0,Q=F.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let ee=U[Z],$=G[Z];if($===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),ee===void 0||ee.attribute!==$||$&&ee.data!==$.data)return!0;X++}return i.attributesNum!==X||i.index!==P})(b,x,g,w),S&&(function(L,B,F,P){let U={},G=B.attributes,X=0,Q=F.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let ee=G[Z];ee===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));let $={};$.attribute=ee,ee&&ee.data&&($.data=ee.data),U[Z]=$,X++}i.attributes=U,i.attributesNum=X,i.index=P})(b,x,g,w),w!==null&&e.update(w,r.ELEMENT_ARRAY_BUFFER),(S||s)&&(s=!1,(function(L,B,F,P){c();let U=P.attributes,G=F.getAttributes(),X=B.defaultAttributeValues;for(let Q in G){let Z=G[Q];if(Z.location>=0){let ee=U[Q];if(ee===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),ee!==void 0){let $=ee.normalized,ce=ee.itemSize,ue=e.get(ee);if(ue===void 0)continue;let J=ue.buffer,ie=ue.type,le=ue.bytesPerElement,M=ie===r.INT||ie===r.UNSIGNED_INT||ee.gpuType===Xc;if(ee.isInterleavedBufferAttribute){let T=ee.data,O=T.stride,j=ee.offset;if(T.isInstancedInterleavedBuffer){for(let N=0;N<Z.locationSize;N++)u(Z.location+N,T.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let N=0;N<Z.locationSize;N++)h(Z.location+N);r.bindBuffer(r.ARRAY_BUFFER,J);for(let N=0;N<Z.locationSize;N++)f(Z.location+N,ce/Z.locationSize,ie,$,O*le,(j+ce/Z.locationSize*N)*le,M)}else{if(ee.isInstancedBufferAttribute){for(let T=0;T<Z.locationSize;T++)u(Z.location+T,ee.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let T=0;T<Z.locationSize;T++)h(Z.location+T);r.bindBuffer(r.ARRAY_BUFFER,J);for(let T=0;T<Z.locationSize;T++)f(Z.location+T,ce/Z.locationSize,ie,$,ce*le,ce/Z.locationSize*T*le,M)}}else if(X!==void 0){let $=X[Q];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(Z.location,$);break;case 3:r.vertexAttrib3fv(Z.location,$);break;case 4:r.vertexAttrib4fv(Z.location,$);break;default:r.vertexAttrib1fv(Z.location,$)}}}}d()})(b,m,g,x),w!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))},reset:v,resetDefaultState:p,dispose:function(){v();for(let b in A){let m=A[b];for(let g in m){let x=m[g];for(let w in x)o(x[w].object),delete x[w];delete m[g]}delete A[b]}},releaseStatesOfGeometry:function(b){if(A[b.id]===void 0)return;let m=A[b.id];for(let g in m){let x=m[g];for(let w in x)o(x[w].object),delete x[w];delete m[g]}delete A[b.id]},releaseStatesOfProgram:function(b){for(let m in A){let g=A[m];if(g[b.id]===void 0)continue;let x=g[b.id];for(let w in x)o(x[w].object),delete x[w];delete g[b.id]}},initAttributes:c,enableAttribute:h,disableUnusedAttributes:d}}function Pu(r,e,t){let A;function n(i,s,a){a!==0&&(r.drawArraysInstanced(A,i,s,a),t.update(s,A,a))}this.setMode=function(i){A=i},this.render=function(i,s){r.drawArrays(A,i,s),t.update(s,A,1)},this.renderInstances=n,this.renderMultiDraw=function(i,s,a){if(a===0)return;let o=e.get("WEBGL_multi_draw");if(o===null)for(let l=0;l<a;l++)this.render(i[l],s[l]);else{o.multiDrawArraysWEBGL(A,i,0,s,0,a);let l=0;for(let c=0;c<a;c++)l+=s[c];t.update(l,A,1)}},this.renderMultiDrawInstances=function(i,s,a,o){if(a===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let c=0;c<i.length;c++)n(i[c],s[c],o[c]);else{l.multiDrawArraysInstancedWEBGL(A,i,0,s,0,o,0,a);let c=0;for(let h=0;h<a;h++)c+=s[h];for(let h=0;h<o.length;h++)t.update(c,A,o[h])}}}function Iu(r,e,t,A){let n;function i(h){if(h==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",a=i(s);a!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",a,"instead."),s=a);let o=t.logarithmicDepthBuffer===!0,l=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),c=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,textureFormatReadable:function(h){return h===wt||A.convert(h)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==HA&&A.convert(h)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&h!==Wt&&!u)},precision:s,logarithmicDepthBuffer:o,maxTextures:l,maxVertexTextures:c,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:c>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Nu(r){let e=this,t=null,A=0,n=!1,i=!1,s=new rA,a=new Me,o={value:null,needsUpdate:!1};function l(c,h,u,d){let f=c!==null?c.length:0,v=null;if(f!==0){if(v=o.value,d!==!0||v===null){let p=u+4*f,b=h.matrixWorldInverse;a.getNormalMatrix(b),(v===null||v.length<p)&&(v=new Float32Array(p));for(let m=0,g=u;m!==f;++m,g+=4)s.copy(c[m]).applyMatrix4(b,a),s.normal.toArray(v,g),v[g+3]=s.constant}o.value=v,o.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(c,h){let u=c.length!==0||h||A!==0||n;return n=h,A=c.length,u},this.beginShadows=function(){i=!0,l(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(c,h){t=l(c,h,0)},this.setState=function(c,h,u){let d=c.clippingPlanes,f=c.clipIntersection,v=c.clipShadows,p=r.get(c);if(!n||d===null||d.length===0||i&&!v)i?l(null):(function(){o.value!==t&&(o.value=t,o.needsUpdate=A>0),e.numPlanes=A,e.numIntersection=0})();else{let b=i?0:A,m=4*b,g=p.clippingState||null;o.value=g,g=l(d,h,m,u);for(let x=0;x!==m;++x)g[x]=t[x];p.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=b}}}function Uu(r){let e=new WeakMap;function t(n,i){return i===Qs?n.mapping=Sn:i===$s&&(n.mapping=Tn),n}function A(n){let i=n.target;i.removeEventListener("dispose",A);let s=e.get(i);s!==void 0&&(e.delete(i),s.dispose())}return{get:function(n){if(n&&n.isTexture){let i=n.mapping;if(i===Qs||i===$s){if(e.has(n))return t(e.get(n).texture,n.mapping);{let s=n.image;if(s&&s.height>0){let a=new sa(s.height);return a.fromEquirectangularTexture(r,n),e.set(n,a),n.addEventListener("dispose",A),t(a.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Un=class extends hi{constructor(e=-1,t=1,A=1,n=-1,i=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=A,this.bottom=n,this.near=i,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,A,n,i,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=n,this.view.width=i,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,n=(this.top+this.bottom)/2,i=A-e,s=A+e,a=n+t,o=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=l*this.view.offsetX,s=i+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(i,s,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=[.125,.215,.35,.446,.526,.582],Zn=20,Us=new Un,Zl=new ge,Ds=null,Os=0,ks=0,Fs=!1,OA=(1+Math.sqrt(5))/2,dn=1/OA,Ql=[new _(-OA,dn,0),new _(OA,dn,0),new _(-dn,0,OA),new _(dn,0,OA),new _(0,OA,-dn),new _(0,OA,dn),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)],Tr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,A=.1,n=100){Ds=this._renderer.getRenderTarget(),Os=this._renderer.getActiveCubeFace(),ks=this._renderer.getActiveMipmapLevel(),Fs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,A,n,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ds,Os,ks),this._renderer.xr.enabled=Fs,e.scissorTest=!1,er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sn||e.mapping===Tn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ds=this._renderer.getRenderTarget(),Os=this._renderer.getActiveCubeFace(),ks=this._renderer.getActiveMipmapLevel(),Fs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let A=t||this._allocateTargets();return this._textureToCubeUV(e,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,A={magFilter:mt,minFilter:mt,generateMipmaps:!1,type:Bn,format:wt,colorSpace:st,depthBuffer:!1},n=$l(e,t,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(e,t,A);let{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let a=[],o=[],l=[],c=s,h=s-4+1+Yl.length;for(let u=0;u<h;u++){let d=Math.pow(2,c);o.push(d);let f=1/d;u>s-4?f=Yl[u-s+4-1]:u===0&&(f=0),l.push(f);let v=1/(d-2),p=-v,b=1+v,m=[p,p,b,p,b,b,p,p,b,b,p,b],g=6,x=6,w=3,S=2,R=1,L=new Float32Array(w*x*g),B=new Float32Array(S*x*g),F=new Float32Array(R*x*g);for(let U=0;U<g;U++){let G=U%3*2/3-1,X=U>2?0:-1,Q=[G,X,0,G+2/3,X,0,G+2/3,X+1,0,G,X,0,G+2/3,X+1,0,G,X+1,0];L.set(Q,w*x*U),B.set(m,S*x*U);let Z=[U,U,U,U,U,U];F.set(Z,R*x*U)}let P=new Fe;P.setAttribute("position",new qe(L,w)),P.setAttribute("uv",new qe(B,S)),P.setAttribute("faceIndex",new qe(F,R)),a.push(P),c>4&&c--}return{lodPlanes:a,sizeLods:o,sigmas:l}})(i)),this._blurMaterial=(function(s,a,o){let l=new Float32Array(Zn),c=new _(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/o,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:no(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(i,e,t)}return n}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Us)}_sceneToCubeUV(e,t,A,n){let i=new at(90,1,t,A),s=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,c=o.toneMapping;o.getClearColor(Zl),o.toneMapping=_A,o.autoClear=!1;let h=new qt({name:"PMREM.Background",side:bt,depthWrite:!1,depthTest:!1}),u=new $e(new Pn,h),d=!1,f=e.background;f?f.isColor&&(h.color.copy(f),e.background=null,d=!0):(h.color.copy(Zl),d=!0);for(let v=0;v<6;v++){let p=v%3;p===0?(i.up.set(0,s[v],0),i.lookAt(a[v],0,0)):p===1?(i.up.set(0,0,s[v]),i.lookAt(0,a[v],0)):(i.up.set(0,s[v],0),i.lookAt(0,0,a[v]));let b=this._cubeSize;er(n,p*b,v>2?b:0,b,b),o.setRenderTarget(n),d&&o.render(u,i),o.render(e,i)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=c,o.autoClear=l,e.background=f}_textureToCubeUV(e,t){let A=this._renderer,n=e.mapping===Sn||e.mapping===Tn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ec());let i=n?this._cubemapMaterial:this._equirectMaterial,s=new $e(this._lodPlanes[0],i);i.uniforms.envMap.value=e;let a=this._cubeSize;er(t,0,0,3*a,2*a),A.setRenderTarget(t),A.render(s,Us)}_applyPMREM(e){let t=this._renderer,A=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let i=1;i<n;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Ql[(n-i-1)%Ql.length];this._blur(e,i-1,i,s,a)}t.autoClear=A}_blur(e,t,A,n,i){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,A,n,"latitudinal",i),this._halfBlur(s,e,A,A,n,"longitudinal",i)}_halfBlur(e,t,A,n,i,s,a){let o=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new $e(this._lodPlanes[n],l),h=l.uniforms,u=this._sizeLods[A]-1,d=isFinite(i)?Math.PI/(2*u):2*Math.PI/39,f=i/d,v=isFinite(i)?1+Math.floor(3*f):Zn;v>Zn&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let p=[],b=0;for(let x=0;x<Zn;++x){let w=x/f,S=Math.exp(-w*w/2);p.push(S),x===0?b+=S:x<v&&(b+=2*S)}for(let x=0;x<p.length;x++)p[x]=p[x]/b;h.envMap.value=e.texture,h.samples.value=v,h.weights.value=p,h.latitudinal.value=s==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:m}=this;h.dTheta.value=d,h.mipInt.value=m-A;let g=this._sizeLods[n];er(t,3*g*(n>m-4?n-m+4:0),4*(this._cubeSize-g),3*g,2*g),o.setRenderTarget(t),o.render(c,Us)}};function $l(r,e,t){let A=new lA(r,e,t);return A.texture.mapping=zn,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function er(r,e,t,A,n){r.viewport.set(e,t,A,n),r.scissor.set(e,t,A,n)}function ec(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:no(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function tc(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:no(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function no(){return`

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
	`}function Du(r){let e=new WeakMap,t=null;function A(n){let i=n.target;i.removeEventListener("dispose",A);let s=e.get(i);s!==void 0&&(e.delete(i),s.dispose())}return{get:function(n){if(n&&n.isTexture){let i=n.mapping,s=i===Qs||i===$s,a=i===Sn||i===Tn;if(s||a){let o=e.get(n),l=o!==void 0?o.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==l)return t===null&&(t=new Tr(r)),o=s?t.fromEquirectangular(n,o):t.fromCubemap(n,o),o.texture.pmremVersion=n.pmremVersion,e.set(n,o),o.texture;if(o!==void 0)return o.texture;{let c=n.image;return s&&c&&c.height>0||a&&c&&(function(h){let u=0,d=6;for(let f=0;f<d;f++)h[f]!==void 0&&u++;return u===d})(c)?(t===null&&(t=new Tr(r)),o=s?t.fromEquirectangular(n):t.fromCubemap(n),o.texture.pmremVersion=n.pmremVersion,e.set(n,o),n.addEventListener("dispose",A),o.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Ou(r){let e={};function t(A){if(e[A]!==void 0)return e[A];let n;switch(A){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(A)}return e[A]=n,n}return{has:function(A){return t(A)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(A){let n=t(A);return n===null&&console.warn("THREE.WebGLRenderer: "+A+" extension not supported."),n}}}function ku(r,e,t,A){let n={},i=new WeakMap;function s(o){let l=o.target;l.index!==null&&e.remove(l.index);for(let h in l.attributes)e.remove(l.attributes[h]);for(let h in l.morphAttributes){let u=l.morphAttributes[h];for(let d=0,f=u.length;d<f;d++)e.remove(u[d])}l.removeEventListener("dispose",s),delete n[l.id];let c=i.get(l);c&&(e.remove(c),i.delete(l)),A.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function a(o){let l=[],c=o.index,h=o.attributes.position,u=0;if(c!==null){let v=c.array;u=c.version;for(let p=0,b=v.length;p<b;p+=3){let m=v[p+0],g=v[p+1],x=v[p+2];l.push(m,g,g,x,x,m)}}else{if(h===void 0)return;{let v=h.array;u=h.version;for(let p=0,b=v.length/3-1;p<b;p+=3){let m=p+0,g=p+1,x=p+2;l.push(m,g,g,x,x,m)}}}let d=new(ih(l)?Mr:_r)(l,1);d.version=u;let f=i.get(o);f&&e.remove(f),i.set(o,d)}return{get:function(o,l){return n[l.id]===!0||(l.addEventListener("dispose",s),n[l.id]=!0,t.memory.geometries++),l},update:function(o){let l=o.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER);let c=o.morphAttributes;for(let h in c){let u=c[h];for(let d=0,f=u.length;d<f;d++)e.update(u[d],r.ARRAY_BUFFER)}},getWireframeAttribute:function(o){let l=i.get(o);if(l){let c=o.index;c!==null&&l.version<c.version&&a(o)}else a(o);return i.get(o)}}}function Fu(r,e,t){let A,n,i;function s(a,o,l){l!==0&&(r.drawElementsInstanced(A,o,n,a*i,l),t.update(o,A,l))}this.setMode=function(a){A=a},this.setIndex=function(a){n=a.type,i=a.bytesPerElement},this.render=function(a,o){r.drawElements(A,o,n,a*i),t.update(o,A,1)},this.renderInstances=s,this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h]/i,o[h]);else{c.multiDrawElementsWEBGL(A,o,0,n,a,0,l);let h=0;for(let u=0;u<l;u++)h+=o[u];t.update(h,A,1)}},this.renderMultiDrawInstances=function(a,o,l,c){if(l===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<a.length;u++)s(a[u]/i,o[u],c[u]);else{h.multiDrawElementsInstancedWEBGL(A,o,0,n,a,0,c,0,l);let u=0;for(let d=0;d<l;d++)u+=o[d];for(let d=0;d<c.length;d++)t.update(u,A,c[d])}}}function zu(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,A,n){switch(e.calls++,A){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",A)}}}}function Bu(r,e,t){let A=new WeakMap,n=new Be;return{update:function(i,s,a){let o=i.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,c=l!==void 0?l.length:0,h=A.get(s);if(h===void 0||h.count!==c){let L=function(){S.dispose(),A.delete(s),s.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let u=s.morphAttributes.position!==void 0,d=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],b=s.morphAttributes.color||[],m=0;u===!0&&(m=1),d===!0&&(m=2),f===!0&&(m=3);let g=s.attributes.position.count*m,x=1;g>e.maxTextureSize&&(x=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let w=new Float32Array(g*x*4*c),S=new xr(w,g,x,c);S.type=Wt,S.needsUpdate=!0;let R=4*m;for(let B=0;B<c;B++){let F=v[B],P=p[B],U=b[B],G=g*x*4*B;for(let X=0;X<F.count;X++){let Q=X*R;u===!0&&(n.fromBufferAttribute(F,X),w[G+Q+0]=n.x,w[G+Q+1]=n.y,w[G+Q+2]=n.z,w[G+Q+3]=0),d===!0&&(n.fromBufferAttribute(P,X),w[G+Q+4]=n.x,w[G+Q+5]=n.y,w[G+Q+6]=n.z,w[G+Q+7]=0),f===!0&&(n.fromBufferAttribute(U,X),w[G+Q+8]=n.x,w[G+Q+9]=n.y,w[G+Q+10]=n.z,w[G+Q+11]=U.itemSize===4?n.w:1)}}h={count:c,texture:S,size:new te(g,x)},A.set(s,h),s.addEventListener("dispose",L)}if(i.isInstancedMesh===!0&&i.morphTexture!==null)a.getUniforms().setValue(r,"morphTexture",i.morphTexture,t);else{let u=0;for(let f=0;f<o.length;f++)u+=o[f];let d=s.morphTargetsRelative?1:1-u;a.getUniforms().setValue(r,"morphTargetBaseInfluence",d),a.getUniforms().setValue(r,"morphTargetInfluences",o)}a.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}}}function Hu(r,e,t,A){let n=new WeakMap;function i(s){let a=s.target;a.removeEventListener("dispose",i),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:function(s){let a=A.render.frame,o=s.geometry,l=e.get(s,o);if(n.get(l)!==a&&(e.update(l),n.set(l,a)),s.isInstancedMesh&&(s.hasEventListener("dispose",i)===!1&&s.addEventListener("dispose",i),n.get(s)!==a&&(t.update(s.instanceMatrix,r.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,r.ARRAY_BUFFER),n.set(s,a))),s.isSkinnedMesh){let c=s.skeleton;n.get(c)!==a&&(c.update(),n.set(c,a))}return l},dispose:function(){n=new WeakMap}}}var Er=class extends rt{constructor(e,t,A,n,i,s,a,o,l,c){if((c=c!==void 0?c:xn)!==xn&&c!==li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");A===void 0&&c===xn&&(A=En),A===void 0&&c===li&&(A=wi),super(null,n,i,s,a,o,c,A,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gt,this.minFilter=o!==void 0?o:gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ch=new rt,hh=new Er(1,1);hh.compareFunction=515;var uh=new xr,dh=new ia,ph=new Sr,Ac=[],nc=[],ic=new Float32Array(16),rc=new Float32Array(9),sc=new Float32Array(4);function Hn(r,e,t){let A=r[0];if(A<=0||A>0)return r;let n=e*t,i=Ac[n];if(i===void 0&&(i=new Float32Array(n),Ac[n]=i),e!==0){A.toArray(i,0);for(let s=1,a=0;s!==e;++s)a+=t,r[s].toArray(i,a)}return i}function tt(r,e){if(r.length!==e.length)return!1;for(let t=0,A=r.length;t<A;t++)if(r[t]!==e[t])return!1;return!0}function At(r,e){for(let t=0,A=e.length;t<A;t++)r[t]=e[t]}function $r(r,e){let t=nc[e];t===void 0&&(t=new Int32Array(e),nc[e]=t);for(let A=0;A!==e;++A)t[A]=r.allocateTextureUnit();return t}function Vu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Gu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tt(t,e))return;r.uniform2fv(this.addr,e),At(t,e)}}function ju(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tt(t,e))return;r.uniform3fv(this.addr,e),At(t,e)}}function Wu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tt(t,e))return;r.uniform4fv(this.addr,e),At(t,e)}}function Ku(r,e){let t=this.cache,A=e.elements;if(A===void 0){if(tt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(tt(t,A))return;sc.set(A),r.uniformMatrix2fv(this.addr,!1,sc),At(t,A)}}function qu(r,e){let t=this.cache,A=e.elements;if(A===void 0){if(tt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(tt(t,A))return;rc.set(A),r.uniformMatrix3fv(this.addr,!1,rc),At(t,A)}}function Xu(r,e){let t=this.cache,A=e.elements;if(A===void 0){if(tt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(tt(t,A))return;ic.set(A),r.uniformMatrix4fv(this.addr,!1,ic),At(t,A)}}function Ju(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Yu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tt(t,e))return;r.uniform2iv(this.addr,e),At(t,e)}}function Zu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tt(t,e))return;r.uniform3iv(this.addr,e),At(t,e)}}function Qu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tt(t,e))return;r.uniform4iv(this.addr,e),At(t,e)}}function $u(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ed(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tt(t,e))return;r.uniform2uiv(this.addr,e),At(t,e)}}function td(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tt(t,e))return;r.uniform3uiv(this.addr,e),At(t,e)}}function Ad(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tt(t,e))return;r.uniform4uiv(this.addr,e),At(t,e)}}function nd(r,e,t){let A=this.cache,n=t.allocateTextureUnit();A[0]!==n&&(r.uniform1i(this.addr,n),A[0]=n);let i=this.type===r.SAMPLER_2D_SHADOW?hh:ch;t.setTexture2D(e||i,n)}function id(r,e,t){let A=this.cache,n=t.allocateTextureUnit();A[0]!==n&&(r.uniform1i(this.addr,n),A[0]=n),t.setTexture3D(e||dh,n)}function rd(r,e,t){let A=this.cache,n=t.allocateTextureUnit();A[0]!==n&&(r.uniform1i(this.addr,n),A[0]=n),t.setTextureCube(e||ph,n)}function sd(r,e,t){let A=this.cache,n=t.allocateTextureUnit();A[0]!==n&&(r.uniform1i(this.addr,n),A[0]=n),t.setTexture2DArray(e||uh,n)}function ad(r,e){r.uniform1fv(this.addr,e)}function od(r,e){let t=Hn(e,this.size,2);r.uniform2fv(this.addr,t)}function ld(r,e){let t=Hn(e,this.size,3);r.uniform3fv(this.addr,t)}function cd(r,e){let t=Hn(e,this.size,4);r.uniform4fv(this.addr,t)}function hd(r,e){let t=Hn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ud(r,e){let t=Hn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function dd(r,e){let t=Hn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function pd(r,e){r.uniform1iv(this.addr,e)}function fd(r,e){r.uniform2iv(this.addr,e)}function md(r,e){r.uniform3iv(this.addr,e)}function gd(r,e){r.uniform4iv(this.addr,e)}function bd(r,e){r.uniform1uiv(this.addr,e)}function vd(r,e){r.uniform2uiv(this.addr,e)}function xd(r,e){r.uniform3uiv(this.addr,e)}function yd(r,e){r.uniform4uiv(this.addr,e)}function _d(r,e,t){let A=this.cache,n=e.length,i=$r(t,n);tt(A,i)||(r.uniform1iv(this.addr,i),At(A,i));for(let s=0;s!==n;++s)t.setTexture2D(e[s]||ch,i[s])}function Md(r,e,t){let A=this.cache,n=e.length,i=$r(t,n);tt(A,i)||(r.uniform1iv(this.addr,i),At(A,i));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||dh,i[s])}function Sd(r,e,t){let A=this.cache,n=e.length,i=$r(t,n);tt(A,i)||(r.uniform1iv(this.addr,i),At(A,i));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||ph,i[s])}function Td(r,e,t){let A=this.cache,n=e.length,i=$r(t,n);tt(A,i)||(r.uniform1iv(this.addr,i),At(A,i));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||uh,i[s])}var aa=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Vu;case 35664:return Gu;case 35665:return ju;case 35666:return Wu;case 35674:return Ku;case 35675:return qu;case 35676:return Xu;case 5124:case 35670:return Ju;case 35667:case 35671:return Yu;case 35668:case 35672:return Zu;case 35669:case 35673:return Qu;case 5125:return $u;case 36294:return ed;case 36295:return td;case 36296:return Ad;case 35678:case 36198:case 36298:case 36306:case 35682:return nd;case 35679:case 36299:case 36307:return id;case 35680:case 36300:case 36308:case 36293:return rd;case 36289:case 36303:case 36311:case 36292:return sd}})(t.type)}},oa=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return ad;case 35664:return od;case 35665:return ld;case 35666:return cd;case 35674:return hd;case 35675:return ud;case 35676:return dd;case 5124:case 35670:return pd;case 35667:case 35671:return fd;case 35668:case 35672:return md;case 35669:case 35673:return gd;case 5125:return bd;case 36294:return vd;case 36295:return xd;case 36296:return yd;case 35678:case 36198:case 36298:case 36306:case 35682:return _d;case 35679:case 36299:case 36307:return Md;case 35680:case 36300:case 36308:case 36293:return Sd;case 36289:case 36303:case 36311:case 36292:return Td}})(t.type)}},la=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,A){let n=this.seq;for(let i=0,s=n.length;i!==s;++i){let a=n[i];a.setValue(e,t[a.id],A)}}},zs=/(\w+)(\])?(\[|\.)?/g;function ac(r,e){r.seq.push(e),r.map[e.id]=e}function Ed(r,e,t){let A=r.name,n=A.length;for(zs.lastIndex=0;;){let i=zs.exec(A),s=zs.lastIndex,a=i[1],o=i[2]==="]",l=i[3];if(o&&(a|=0),l===void 0||l==="["&&s+2===n){ac(t,l===void 0?new aa(a,r,e):new oa(a,r,e));break}{let c=t.map[a];c===void 0&&(c=new la(a),ac(t,c)),t=c}}}var Mn=class{constructor(e,t){this.seq=[],this.map={};let A=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<A;++n){let i=e.getActiveUniform(t,n);Ed(i,e.getUniformLocation(t,i.name),this)}}setValue(e,t,A,n){let i=this.map[t];i!==void 0&&i.setValue(e,A,n)}setOptional(e,t,A){let n=t[A];n!==void 0&&this.setValue(e,A,n)}static upload(e,t,A,n){for(let i=0,s=t.length;i!==s;++i){let a=t[i],o=A[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,n)}}static seqWithValue(e,t){let A=[];for(let n=0,i=e.length;n!==i;++n){let s=e[n];s.id in t&&A.push(s)}return A}};function oc(r,e,t){let A=r.createShader(e);return r.shaderSource(A,t),r.compileShader(A),A}var wd=37297,Rd=0;function lc(r,e,t){let A=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(A&&n==="")return"";let i=/ERROR: 0:(\d+)/.exec(n);if(i){let s=parseInt(i[1]);return t.toUpperCase()+`

`+n+`

`+(function(a,o){let l=a.split(`
`),c=[],h=Math.max(o-6,0),u=Math.min(o+6,l.length);for(let d=h;d<u;d++){let f=d+1;c.push(`${f===o?">":" "} ${f}: ${l[d]}`)}return c.join(`
`)})(r.getShaderSource(e),s)}return n}function Cd(r,e){let t=(function(A){let n=Ue.getPrimaries(Ue.workingColorSpace),i=Ue.getPrimaries(A),s;switch(n===i?s="":n===gr&&i===mr?s="LinearDisplayP3ToLinearSRGB":n===mr&&i===gr&&(s="LinearSRGBToLinearDisplayP3"),A){case st:case Qr:return[s,"LinearTransferOETF"];case it:case Ao:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",A),[s,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Ld(r,e){let t;switch(e){case $h:t="Linear";break;case eu:t="Reinhard";break;case tu:t="OptimizedCineon";break;case eo:t="ACESFilmic";break;case nu:t="AgX";break;case iu:t="Neutral";break;case Au:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Qn(r){return r!==""}function cc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pd=/^[ \t]*#include +<([\w\d./]+)>/gm;function ca(r){return r.replace(Pd,Nd)}var Id=new Map;function Nd(r,e){let t=_e[e];if(t===void 0){let A=Id.get(e);if(A===void 0)throw new Error("Can not resolve #include <"+e+">");t=_e[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,A)}return ca(t)}var Ud=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(r){return r.replace(Ud,Dd)}function Dd(r,e,t,A){let n="";for(let i=parseInt(e);i<parseInt(t);i++)n+=A.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return n}function dc(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Od(r,e,t,A){let n=r.getContext(),i=t.defines,s=t.vertexShader,a=t.fragmentShader,o=(function(P){let U="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===Gc?U="SHADOWMAP_TYPE_PCF":P.shadowMapType===Yh?U="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===iA&&(U="SHADOWMAP_TYPE_VSM"),U})(t),l=(function(P){let U="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case Sn:case Tn:U="ENVMAP_TYPE_CUBE";break;case zn:U="ENVMAP_TYPE_CUBE_UV"}return U})(t),c=(function(P){let U="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===Tn&&(U="ENVMAP_MODE_REFRACTION"),U})(t),h=(function(P){let U="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case Wc:U="ENVMAP_BLENDING_MULTIPLY";break;case Zh:U="ENVMAP_BLENDING_MIX";break;case Qh:U="ENVMAP_BLENDING_ADD"}return U})(t),u=(function(P){let U=P.envMapCubeUVHeight;if(U===null)return null;let G=Math.log2(U)-2,X=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:X,maxMip:G}})(t),d=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",P.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qn).join(`
`)})(t),f=(function(P){let U=[];for(let G in P){let X=P[G];X!==!1&&U.push("#define "+G+" "+X)}return U.join(`
`)})(i),v=n.createProgram(),p,b,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qn).join(`
`),p.length>0&&(p+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qn).join(`
`),b.length>0&&(b+=`
`)):(p=[dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qn).join(`
`),b=[dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_A?"#define TONE_MAPPING":"",t.toneMapping!==_A?_e.tonemapping_pars_fragment:"",t.toneMapping!==_A?Ld("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Cd("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qn).join(`
`)),s=ca(s),s=cc(s,t),s=hc(s,t),a=ca(a),a=cc(a,t),a=hc(a,t),s=uc(s),a=uc(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,b=["#define varying in",t.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let g=m+p+s,x=m+b+a,w=oc(n,n.VERTEX_SHADER,g),S=oc(n,n.FRAGMENT_SHADER,x);function R(P){if(r.debug.checkShaderErrors){let U=n.getProgramInfoLog(v).trim(),G=n.getShaderInfoLog(w).trim(),X=n.getShaderInfoLog(S).trim(),Q=!0,Z=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,w,S);else{let ee=lc(n,w,"vertex"),$=lc(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+ee+`
`+$)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):G!==""&&X!==""||(Z=!1);Z&&(P.diagnostics={runnable:Q,programLog:U,vertexShader:{log:G,prefix:p},fragmentShader:{log:X,prefix:b}})}n.deleteShader(w),n.deleteShader(S),L=new Mn(n,v),B=(function(U,G){let X={},Q=U.getProgramParameter(G,U.ACTIVE_ATTRIBUTES);for(let Z=0;Z<Q;Z++){let ee=U.getActiveAttrib(G,Z),$=ee.name,ce=1;ee.type===U.FLOAT_MAT2&&(ce=2),ee.type===U.FLOAT_MAT3&&(ce=3),ee.type===U.FLOAT_MAT4&&(ce=4),X[$]={type:ee.type,location:U.getAttribLocation(G,$),locationSize:ce}}return X})(n,v)}let L,B;n.attachShader(v,w),n.attachShader(v,S),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v),this.getUniforms=function(){return L===void 0&&R(this),L},this.getAttributes=function(){return B===void 0&&R(this),B};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=n.getProgramParameter(v,wd)),F},this.destroy=function(){A.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rd++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}var kd=0,ha=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,A=e.fragmentShader,n=this._getShaderStage(t),i=this._getShaderStage(A),s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let A of t)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,A=t.get(e);return A===void 0&&(A=new Set,t.set(e,A)),A}_getShaderStage(e){let t=this.shaderCache,A=t.get(e);return A===void 0&&(A=new ua(e),t.set(e,A)),A}},ua=class{constructor(e){this.id=kd++,this.code=e,this.usedTimes=0}};function Fd(r,e,t,A,n,i,s){let a=new yr,o=new ha,l=new Set,c=[],h=n.logarithmicDepthBuffer,u=n.vertexTextures,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,b,m,g,x){let w=g.fog,S=x.geometry,R=p.isMeshStandardMaterial?g.environment:null,L=(p.isMeshStandardMaterial?t:e).get(p.envMap||R),B=L&&L.mapping===zn?L.image.height:null,F=f[p.type];p.precision!==null&&(d=n.getMaxPrecision(p.precision),d!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",d,"instead."));let P=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,U=P!==void 0?P.length:0,G,X,Q,Z,ee=0;if(S.morphAttributes.position!==void 0&&(ee=1),S.morphAttributes.normal!==void 0&&(ee=2),S.morphAttributes.color!==void 0&&(ee=3),F){let Wn=jt[F];G=Wn.vertexShader,X=Wn.fragmentShader}else G=p.vertexShader,X=p.fragmentShader,o.update(p),Q=o.getVertexShaderID(p),Z=o.getFragmentShaderID(p);let $=r.getRenderTarget(),ce=x.isInstancedMesh===!0,ue=x.isBatchedMesh===!0,J=!!p.map,ie=!!p.matcap,le=!!L,M=!!p.aoMap,T=!!p.lightMap,O=!!p.bumpMap,j=!!p.normalMap,N=!!p.displacementMap,C=!!p.emissiveMap,D=!!p.metalnessMap,y=!!p.roughnessMap,I=p.anisotropy>0,z=p.clearcoat>0,k=p.dispersion>0,V=p.iridescence>0,re=p.sheen>0,Ae=p.transmission>0,ne=I&&!!p.anisotropyMap,xe=z&&!!p.clearcoatMap,oe=z&&!!p.clearcoatNormalMap,de=z&&!!p.clearcoatRoughnessMap,Se=V&&!!p.iridescenceMap,Ie=V&&!!p.iridescenceThicknessMap,fe=re&&!!p.sheenColorMap,Te=re&&!!p.sheenRoughnessMap,Ne=!!p.specularMap,Qe=!!p.specularColorMap,ve=!!p.specularIntensityMap,He=Ae&&!!p.transmissionMap,ke=Ae&&!!p.thicknessMap,Nt=!!p.gradientMap,Ut=!!p.alphaMap,YA=p.alphaTest>0,W=!!p.alphaHash,Gn=!!p.extensions,jn=_A;p.toneMapped&&($!==null&&$.isXRRenderTarget!==!0||(jn=r.toneMapping));let Xe={shaderID:F,shaderType:p.type,shaderName:p.name,vertexShader:G,fragmentShader:X,defines:p.defines,customVertexShaderID:Q,customFragmentShaderID:Z,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:d,batching:ue,instancing:ce,instancingColor:ce&&x.instanceColor!==null,instancingMorph:ce&&x.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?r.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:st,alphaToCoverage:!!p.alphaToCoverage,map:J,matcap:ie,envMap:le,envMapMode:le&&L.mapping,envMapCubeUVHeight:B,aoMap:M,lightMap:T,bumpMap:O,normalMap:j,displacementMap:u&&N,emissiveMap:C,normalMapObjectSpace:j&&p.normalMapType===1,normalMapTangentSpace:j&&p.normalMapType===0,metalnessMap:D,roughnessMap:y,anisotropy:I,anisotropyMap:ne,clearcoat:z,clearcoatMap:xe,clearcoatNormalMap:oe,clearcoatRoughnessMap:de,dispersion:k,iridescence:V,iridescenceMap:Se,iridescenceThicknessMap:Ie,sheen:re,sheenColorMap:fe,sheenRoughnessMap:Te,specularMap:Ne,specularColorMap:Qe,specularIntensityMap:ve,transmission:Ae,transmissionMap:He,thicknessMap:ke,gradientMap:Nt,opaque:p.transparent===!1&&p.blending===1&&p.alphaToCoverage===!1,alphaMap:Ut,alphaTest:YA,alphaHash:W,combine:p.combine,mapUv:J&&v(p.map.channel),aoMapUv:M&&v(p.aoMap.channel),lightMapUv:T&&v(p.lightMap.channel),bumpMapUv:O&&v(p.bumpMap.channel),normalMapUv:j&&v(p.normalMap.channel),displacementMapUv:N&&v(p.displacementMap.channel),emissiveMapUv:C&&v(p.emissiveMap.channel),metalnessMapUv:D&&v(p.metalnessMap.channel),roughnessMapUv:y&&v(p.roughnessMap.channel),anisotropyMapUv:ne&&v(p.anisotropyMap.channel),clearcoatMapUv:xe&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&v(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(p.sheenRoughnessMap.channel),specularMapUv:Ne&&v(p.specularMap.channel),specularColorMapUv:Qe&&v(p.specularColorMap.channel),specularIntensityMapUv:ve&&v(p.specularIntensityMap.channel),transmissionMapUv:He&&v(p.transmissionMap.channel),thicknessMapUv:ke&&v(p.thicknessMap.channel),alphaMapUv:Ut&&v(p.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(j||I),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!S.attributes.uv&&(J||Ut),fog:!!w,useFog:p.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:x.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:ee,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&m.length>0,shadowMapType:r.shadowMap.type,toneMapping:jn,useLegacyLights:r._useLegacyLights,decodeVideoTexture:J&&p.map.isVideoTexture===!0&&Ue.getTransfer(p.map.colorSpace)===Ge,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===2,flipSided:p.side===bt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Gn&&p.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Gn&&p.extensions.multiDraw===!0&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe},getProgramCacheKey:function(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let m in p.defines)b.push(m),b.push(p.defines[m]);return p.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapCubeUVHeight),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.morphAttributeCount),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(b,p),(function(m,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),m.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.skinning&&a.enable(4),g.morphTargets&&a.enable(5),g.morphNormals&&a.enable(6),g.morphColors&&a.enable(7),g.premultipliedAlpha&&a.enable(8),g.shadowMapEnabled&&a.enable(9),g.useLegacyLights&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.alphaToCoverage&&a.enable(20),m.push(a.mask)})(b,p),b.push(r.outputColorSpace)),b.push(p.customProgramCacheKey),b.join()},getUniforms:function(p){let b=f[p.type],m;if(b){let g=jt[b];m=Su.clone(g.uniforms)}else m=p.uniforms;return m},acquireProgram:function(p,b){let m;for(let g=0,x=c.length;g<x;g++){let w=c[g];if(w.cacheKey===b){m=w,++m.usedTimes;break}}return m===void 0&&(m=new Od(r,b,p,i),c.push(m)),m},releaseProgram:function(p){if(--p.usedTimes==0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function zd(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,A){r.get(e)[t]=A},dispose:function(){r=new WeakMap}}}function Bd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function pc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function fc(){let r=[],e=0,t=[],A=[],n=[];function i(s,a,o,l,c,h){let u=r[e];return u===void 0?(u={id:s.id,object:s,geometry:a,material:o,groupOrder:l,renderOrder:s.renderOrder,z:c,group:h},r[e]=u):(u.id=s.id,u.object=s,u.geometry=a,u.material=o,u.groupOrder=l,u.renderOrder=s.renderOrder,u.z=c,u.group=h),e++,u}return{opaque:t,transmissive:A,transparent:n,init:function(){e=0,t.length=0,A.length=0,n.length=0},push:function(s,a,o,l,c,h){let u=i(s,a,o,l,c,h);o.transmission>0?A.push(u):o.transparent===!0?n.push(u):t.push(u)},unshift:function(s,a,o,l,c,h){let u=i(s,a,o,l,c,h);o.transmission>0?A.unshift(u):o.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let s=e,a=r.length;s<a;s++){let o=r[s];if(o.id===null)break;o.id=null,o.object=null,o.geometry=null,o.material=null,o.group=null}},sort:function(s,a){t.length>1&&t.sort(s||Bd),A.length>1&&A.sort(a||pc),n.length>1&&n.sort(a||pc)}}}function Hd(){let r=new WeakMap;return{get:function(e,t){let A=r.get(e),n;return A===void 0?(n=new fc,r.set(e,[n])):t>=A.length?(n=new fc,A.push(n)):n=A[t],n},dispose:function(){r=new WeakMap}}}function Vd(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new _,color:new ge};break;case"SpotLight":t={position:new _,direction:new _,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new _,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new _,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new _,halfWidth:new _,halfHeight:new _}}return r[e.id]=t,t}}}var Gd=0;function jd(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Wd(r){let e=new Vd,t=(function(){let a={};return{get:function(o){if(a[o.id]!==void 0)return a[o.id];let l;switch(o.type){case"DirectionalLight":case"SpotLight":l={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":l={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3}}return a[o.id]=l,l}}})(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)A.probe.push(new _);let n=new _,i=new he,s=new he;return{setup:function(a,o){let l=0,c=0,h=0;for(let B=0;B<9;B++)A.probe[B].set(0,0,0);let u=0,d=0,f=0,v=0,p=0,b=0,m=0,g=0,x=0,w=0,S=0;a.sort(jd);let R=o===!0?Math.PI:1;for(let B=0,F=a.length;B<F;B++){let P=a[B],U=P.color,G=P.intensity,X=P.distance,Q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=U.r*G*R,c+=U.g*G*R,h+=U.b*G*R;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)A.probe[Z].addScaledVector(P.sh.coefficients[Z],G);S++}else if(P.isDirectionalLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity*R),P.castShadow){let ee=P.shadow,$=t.get(P);$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,A.directionalShadow[u]=$,A.directionalShadowMap[u]=Q,A.directionalShadowMatrix[u]=P.shadow.matrix,b++}A.directional[u]=Z,u++}else if(P.isSpotLight){let Z=e.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(U).multiplyScalar(G*R),Z.distance=X,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,A.spot[f]=Z;let ee=P.shadow;if(P.map&&(A.spotLightMap[x]=P.map,x++,ee.updateMatrices(P),P.castShadow&&w++),A.spotLightMatrix[f]=ee.matrix,P.castShadow){let $=t.get(P);$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,A.spotShadow[f]=$,A.spotShadowMap[f]=Q,g++}f++}else if(P.isRectAreaLight){let Z=e.get(P);Z.color.copy(U).multiplyScalar(G),Z.halfWidth.set(.5*P.width,0,0),Z.halfHeight.set(0,.5*P.height,0),A.rectArea[v]=Z,v++}else if(P.isPointLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity*R),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let ee=P.shadow,$=t.get(P);$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,$.shadowCameraNear=ee.camera.near,$.shadowCameraFar=ee.camera.far,A.pointShadow[d]=$,A.pointShadowMap[d]=Q,A.pointShadowMatrix[d]=P.shadow.matrix,m++}A.point[d]=Z,d++}else if(P.isHemisphereLight){let Z=e.get(P);Z.skyColor.copy(P.color).multiplyScalar(G*R),Z.groundColor.copy(P.groundColor).multiplyScalar(G*R),A.hemi[p]=Z,p++}}v>0&&(r.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=ae.LTC_FLOAT_1,A.rectAreaLTC2=ae.LTC_FLOAT_2):(A.rectAreaLTC1=ae.LTC_HALF_1,A.rectAreaLTC2=ae.LTC_HALF_2)),A.ambient[0]=l,A.ambient[1]=c,A.ambient[2]=h;let L=A.hash;L.directionalLength===u&&L.pointLength===d&&L.spotLength===f&&L.rectAreaLength===v&&L.hemiLength===p&&L.numDirectionalShadows===b&&L.numPointShadows===m&&L.numSpotShadows===g&&L.numSpotMaps===x&&L.numLightProbes===S||(A.directional.length=u,A.spot.length=f,A.rectArea.length=v,A.point.length=d,A.hemi.length=p,A.directionalShadow.length=b,A.directionalShadowMap.length=b,A.pointShadow.length=m,A.pointShadowMap.length=m,A.spotShadow.length=g,A.spotShadowMap.length=g,A.directionalShadowMatrix.length=b,A.pointShadowMatrix.length=m,A.spotLightMatrix.length=g+x-w,A.spotLightMap.length=x,A.numSpotLightShadowsWithMaps=w,A.numLightProbes=S,L.directionalLength=u,L.pointLength=d,L.spotLength=f,L.rectAreaLength=v,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=m,L.numSpotShadows=g,L.numSpotMaps=x,L.numLightProbes=S,A.version=Gd++)},setupView:function(a,o){let l=0,c=0,h=0,u=0,d=0,f=o.matrixWorldInverse;for(let v=0,p=a.length;v<p;v++){let b=a[v];if(b.isDirectionalLight){let m=A.directional[l];m.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),m.direction.sub(n),m.direction.transformDirection(f),l++}else if(b.isSpotLight){let m=A.spot[h];m.position.setFromMatrixPosition(b.matrixWorld),m.position.applyMatrix4(f),m.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),m.direction.sub(n),m.direction.transformDirection(f),h++}else if(b.isRectAreaLight){let m=A.rectArea[u];m.position.setFromMatrixPosition(b.matrixWorld),m.position.applyMatrix4(f),s.identity(),i.copy(b.matrixWorld),i.premultiply(f),s.extractRotation(i),m.halfWidth.set(.5*b.width,0,0),m.halfHeight.set(0,.5*b.height,0),m.halfWidth.applyMatrix4(s),m.halfHeight.applyMatrix4(s),u++}else if(b.isPointLight){let m=A.point[c];m.position.setFromMatrixPosition(b.matrixWorld),m.position.applyMatrix4(f),c++}else if(b.isHemisphereLight){let m=A.hemi[d];m.direction.setFromMatrixPosition(b.matrixWorld),m.direction.transformDirection(f),d++}}},state:A}}function mc(r){let e=new Wd(r),t=[],A=[],n={lightsArray:t,shadowsArray:A,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(i){n.camera=i,t.length=0,A.length=0},state:n,setupLights:function(i){e.setup(t,i)},setupLightsView:function(i){e.setupView(t,i)},pushLight:function(i){t.push(i)},pushShadow:function(i){A.push(i)}}}function Kd(r){let e=new WeakMap;return{get:function(t,A=0){let n=e.get(t),i;return n===void 0?(i=new mc(r),e.set(t,[i])):A>=n.length?(i=new mc(r),n.push(i)):i=n[A],i},dispose:function(){e=new WeakMap}}}var da=class extends yt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends yt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qd(r,e,t){let A=new Nn,n=new te,i=new te,s=new Be,a=new da({depthPacking:3201}),o=new pa,l={},c=t.maxTextureSize,h={[Lt]:bt,[bt]:Lt,2:2},u=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:`void main() {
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
}`}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let f=new Fe;f.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(f,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gc;let b=this.type;function m(S,R){let L=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new lA(n.x,n.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(R,null,L,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(R,null,L,d,v,null)}function g(S,R,L,B){let F=null,P=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)F=P;else if(F=L.isPointLight===!0?o:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let U=F.uuid,G=R.uuid,X=l[U];X===void 0&&(X={},l[U]=X);let Q=X[G];Q===void 0&&(Q=F.clone(),X[G]=Q,R.addEventListener("dispose",w)),F=Q}return F.visible=R.visible,F.wireframe=R.wireframe,F.side=B===iA?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:h[R.side],F.alphaMap=R.alphaMap,F.alphaTest=R.alphaTest,F.map=R.map,F.clipShadows=R.clipShadows,F.clippingPlanes=R.clippingPlanes,F.clipIntersection=R.clipIntersection,F.displacementMap=R.displacementMap,F.displacementScale=R.displacementScale,F.displacementBias=R.displacementBias,F.wireframeLinewidth=R.wireframeLinewidth,F.linewidth=R.linewidth,L.isPointLight===!0&&F.isMeshDistanceMaterial===!0&&(r.properties.get(F).light=L),F}function x(S,R,L,B,F){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===iA)&&(!S.frustumCulled||A.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let U=e.update(S),G=S.material;if(Array.isArray(G)){let X=U.groups;for(let Q=0,Z=X.length;Q<Z;Q++){let ee=X[Q],$=G[ee.materialIndex];if($&&$.visible){let ce=g(S,$,B,F);S.onBeforeShadow(r,S,R,L,U,ce,ee),r.renderBufferDirect(L,null,U,ce,S,ee),S.onAfterShadow(r,S,R,L,U,ce,ee)}}}else if(G.visible){let X=g(S,G,B,F);S.onBeforeShadow(r,S,R,L,U,X,null),r.renderBufferDirect(L,null,U,X,S,null),S.onAfterShadow(r,S,R,L,U,X,null)}}let P=S.children;for(let U=0,G=P.length;U<G;U++)x(P[U],R,L,B,F)}function w(S){S.target.removeEventListener("dispose",w);for(let R in l){let L=l[R],B=S.target.uuid;B in L&&(L[B].dispose(),delete L[B])}}this.render=function(S,R,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let B=r.getRenderTarget(),F=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),U=r.state;U.setBlending(0),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=b!==iA&&this.type===iA,X=b===iA&&this.type!==iA;for(let Q=0,Z=S.length;Q<Z;Q++){let ee=S[Q],$=ee.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;n.copy($.mapSize);let ce=$.getFrameExtents();if(n.multiply(ce),i.copy($.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(i.x=Math.floor(c/ce.x),n.x=i.x*ce.x,$.mapSize.x=i.x),n.y>c&&(i.y=Math.floor(c/ce.y),n.y=i.y*ce.y,$.mapSize.y=i.y)),$.map===null||G===!0||X===!0){let J=this.type!==iA?{minFilter:gt,magFilter:gt}:{};$.map!==null&&$.map.dispose(),$.map=new lA(n.x,n.y,J),$.map.texture.name=ee.name+".shadowMap",$.camera.updateProjectionMatrix()}r.setRenderTarget($.map),r.clear();let ue=$.getViewportCount();for(let J=0;J<ue;J++){let ie=$.getViewport(J);s.set(i.x*ie.x,i.y*ie.y,i.x*ie.z,i.y*ie.w),U.viewport(s),$.updateMatrices(ee,J),A=$.getFrustum(),x(R,L,$.camera,ee,this.type)}$.isPointLightShadow!==!0&&this.type===iA&&m($,L),$.needsUpdate=!1}b=this.type,p.needsUpdate=!1,r.setRenderTarget(B,F,P)}}function Xd(r){let e=new function(){let y=!1,I=new Be,z=null,k=new Be(0,0,0,0);return{setMask:function(V){z===V||y||(r.colorMask(V,V,V,V),z=V)},setLocked:function(V){y=V},setClear:function(V,re,Ae,ne,xe){xe===!0&&(V*=ne,re*=ne,Ae*=ne),I.set(V,re,Ae,ne),k.equals(I)===!1&&(r.clearColor(V,re,Ae,ne),k.copy(I))},reset:function(){y=!1,z=null,k.set(-1,0,0,0)}}},t=new function(){let y=!1,I=null,z=null,k=null;return{setTest:function(V){V?le(r.DEPTH_TEST):M(r.DEPTH_TEST)},setMask:function(V){I===V||y||(r.depthMask(V),I=V)},setFunc:function(V){if(z!==V){switch(V){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}z=V}},setLocked:function(V){y=V},setClear:function(V){k!==V&&(r.clearDepth(V),k=V)},reset:function(){y=!1,I=null,z=null,k=null}}},A=new function(){let y=!1,I=null,z=null,k=null,V=null,re=null,Ae=null,ne=null,xe=null;return{setTest:function(oe){y||(oe?le(r.STENCIL_TEST):M(r.STENCIL_TEST))},setMask:function(oe){I===oe||y||(r.stencilMask(oe),I=oe)},setFunc:function(oe,de,Se){z===oe&&k===de&&V===Se||(r.stencilFunc(oe,de,Se),z=oe,k=de,V=Se)},setOp:function(oe,de,Se){re===oe&&Ae===de&&ne===Se||(r.stencilOp(oe,de,Se),re=oe,Ae=de,ne=Se)},setLocked:function(oe){y=oe},setClear:function(oe){xe!==oe&&(r.clearStencil(oe),xe=oe)},reset:function(){y=!1,I=null,z=null,k=null,V=null,re=null,Ae=null,ne=null,xe=null}}},n=new WeakMap,i=new WeakMap,s={},a={},o=new WeakMap,l=[],c=null,h=!1,u=null,d=null,f=null,v=null,p=null,b=null,m=null,g=new ge(0,0,0),x=0,w=!1,S=null,R=null,L=null,B=null,F=null,P=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),U=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),U=G>=2);let Q=null,Z={},ee=r.getParameter(r.SCISSOR_BOX),$=r.getParameter(r.VIEWPORT),ce=new Be().fromArray(ee),ue=new Be().fromArray($);function J(y,I,z,k){let V=new Uint8Array(4),re=r.createTexture();r.bindTexture(y,re),r.texParameteri(y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ae=0;Ae<z;Ae++)y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?r.texImage3D(I,0,r.RGBA,1,1,k,0,r.RGBA,r.UNSIGNED_BYTE,V):r.texImage2D(I+Ae,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,V);return re}let ie={};function le(y){s[y]!==!0&&(r.enable(y),s[y]=!0)}function M(y){s[y]!==!1&&(r.disable(y),s[y]=!1)}ie[r.TEXTURE_2D]=J(r.TEXTURE_2D,r.TEXTURE_2D,1),ie[r.TEXTURE_CUBE_MAP]=J(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[r.TEXTURE_2D_ARRAY]=J(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ie[r.TEXTURE_3D]=J(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),t.setClear(1),A.setClear(0),le(r.DEPTH_TEST),t.setFunc(3),N(!1),C(1),le(r.CULL_FACE),j(0);let T={[kA]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};T[103]=r.MIN,T[104]=r.MAX;let O={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Ys]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Zs]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function j(y,I,z,k,V,re,Ae,ne,xe,oe){if(y!==0){if(h===!1&&(le(r.BLEND),h=!0),y===5)V=V||I,re=re||z,Ae=Ae||k,I===d&&V===p||(r.blendEquationSeparate(T[I],T[V]),d=I,p=V),z===f&&k===v&&re===b&&Ae===m||(r.blendFuncSeparate(O[z],O[k],O[re],O[Ae]),f=z,v=k,b=re,m=Ae),ne.equals(g)!==!1&&xe===x||(r.blendColor(ne.r,ne.g,ne.b,xe),g.copy(ne),x=xe),u=y,w=!1;else if(y!==u||oe!==w){if(d===kA&&p===kA||(r.blendEquation(r.FUNC_ADD),d=kA,p=kA),oe)switch(y){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}else switch(y){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}f=null,v=null,b=null,m=null,g.set(0,0,0),x=0,u=y,w=oe}}else h===!0&&(M(r.BLEND),h=!1)}function N(y){S!==y&&(y?r.frontFace(r.CW):r.frontFace(r.CCW),S=y)}function C(y){y!==0?(le(r.CULL_FACE),y!==R&&(y===1?r.cullFace(r.BACK):y===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):M(r.CULL_FACE),R=y}function D(y,I,z){y?(le(r.POLYGON_OFFSET_FILL),B===I&&F===z||(r.polygonOffset(I,z),B=I,F=z)):M(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:t,stencil:A},enable:le,disable:M,bindFramebuffer:function(y,I){return a[y]!==I&&(r.bindFramebuffer(y,I),a[y]=I,y===r.DRAW_FRAMEBUFFER&&(a[r.FRAMEBUFFER]=I),y===r.FRAMEBUFFER&&(a[r.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(y,I){let z=l,k=!1;if(y){z=o.get(I),z===void 0&&(z=[],o.set(I,z));let V=y.textures;if(z.length!==V.length||z[0]!==r.COLOR_ATTACHMENT0){for(let re=0,Ae=V.length;re<Ae;re++)z[re]=r.COLOR_ATTACHMENT0+re;z.length=V.length,k=!0}}else z[0]!==r.BACK&&(z[0]=r.BACK,k=!0);k&&r.drawBuffers(z)},useProgram:function(y){return c!==y&&(r.useProgram(y),c=y,!0)},setBlending:j,setMaterial:function(y,I){y.side===2?M(r.CULL_FACE):le(r.CULL_FACE);let z=y.side===bt;I&&(z=!z),N(z),y.blending===1&&y.transparent===!1?j(0):j(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),t.setFunc(y.depthFunc),t.setTest(y.depthTest),t.setMask(y.depthWrite),e.setMask(y.colorWrite);let k=y.stencilWrite;A.setTest(k),k&&(A.setMask(y.stencilWriteMask),A.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),A.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),D(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):M(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:N,setCullFace:C,setLineWidth:function(y){y!==L&&(U&&r.lineWidth(y),L=y)},setPolygonOffset:D,setScissorTest:function(y){y?le(r.SCISSOR_TEST):M(r.SCISSOR_TEST)},activeTexture:function(y){y===void 0&&(y=r.TEXTURE0+P-1),Q!==y&&(r.activeTexture(y),Q=y)},bindTexture:function(y,I,z){z===void 0&&(z=Q===null?r.TEXTURE0+P-1:Q);let k=Z[z];k===void 0&&(k={type:void 0,texture:void 0},Z[z]=k),k.type===y&&k.texture===I||(Q!==z&&(r.activeTexture(z),Q=z),r.bindTexture(y,I||ie[y]),k.type=y,k.texture=I)},unbindTexture:function(){let y=Z[Q];y!==void 0&&y.type!==void 0&&(r.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},updateUBOMapping:function(y,I){let z=i.get(I);z===void 0&&(z=new WeakMap,i.set(I,z));let k=z.get(y);k===void 0&&(k=r.getUniformBlockIndex(I,y.name),z.set(y,k))},uniformBlockBinding:function(y,I){let z=i.get(I).get(y);n.get(I)!==z&&(r.uniformBlockBinding(I,z,y.__bindingPointIndex),n.set(I,z))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},scissor:function(y){ce.equals(y)===!1&&(r.scissor(y.x,y.y,y.z,y.w),ce.copy(y))},viewport:function(y){ue.equals(y)===!1&&(r.viewport(y.x,y.y,y.z,y.w),ue.copy(y))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),s={},Q=null,Z={},a={},o=new WeakMap,l=[],c=null,h=!1,u=null,d=null,f=null,v=null,p=null,b=null,m=null,g=new ge(0,0,0),x=0,w=!1,S=null,R=null,L=null,B=null,F=null,ce.set(0,0,r.canvas.width,r.canvas.height),ue.set(0,0,r.canvas.width,r.canvas.height),e.reset(),t.reset(),A.reset()}}}function Jd(r,e,t,A,n,i,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new te,c=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(M,T){return d?new OffscreenCanvas(M,T):ci("canvas")}function v(M,T,O){let j=1,N=le(M);if((N.width>O||N.height>O)&&(j=O/Math.max(N.width,N.height)),j<1){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let C=Math.floor(j*N.width),D=Math.floor(j*N.height);h===void 0&&(h=f(C,D));let y=T?f(C,D):h;return y.width=C,y.height=D,y.getContext("2d").drawImage(M,0,0,C,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+C+"x"+D+")."),y}return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),M}return M}function p(M){return M.generateMipmaps&&M.minFilter!==gt&&M.minFilter!==mt}function b(M){r.generateMipmap(M)}function m(M,T,O,j,N=!1){if(M!==null){if(r[M]!==void 0)return r[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let C=T;if(T===r.RED&&(O===r.FLOAT&&(C=r.R32F),O===r.HALF_FLOAT&&(C=r.R16F),O===r.UNSIGNED_BYTE&&(C=r.R8)),T===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(C=r.R8UI),O===r.UNSIGNED_SHORT&&(C=r.R16UI),O===r.UNSIGNED_INT&&(C=r.R32UI),O===r.BYTE&&(C=r.R8I),O===r.SHORT&&(C=r.R16I),O===r.INT&&(C=r.R32I)),T===r.RG&&(O===r.FLOAT&&(C=r.RG32F),O===r.HALF_FLOAT&&(C=r.RG16F),O===r.UNSIGNED_BYTE&&(C=r.RG8)),T===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(C=r.RG8UI),O===r.UNSIGNED_SHORT&&(C=r.RG16UI),O===r.UNSIGNED_INT&&(C=r.RG32UI),O===r.BYTE&&(C=r.RG8I),O===r.SHORT&&(C=r.RG16I),O===r.INT&&(C=r.RG32I)),T===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(C=r.RGB9_E5),T===r.RGBA){let D=N?fr:Ue.getTransfer(j);O===r.FLOAT&&(C=r.RGBA32F),O===r.HALF_FLOAT&&(C=r.RGBA16F),O===r.UNSIGNED_BYTE&&(C=D===Ge?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(C=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(C=r.RGB5_A1)}return C!==r.R16F&&C!==r.R32F&&C!==r.RG16F&&C!==r.RG32F&&C!==r.RGBA16F&&C!==r.RGBA32F||e.get("EXT_color_buffer_float"),C}function g(M,T){return p(M)===!0||M.isFramebufferTexture&&M.minFilter!==gt&&M.minFilter!==mt?Math.log2(Math.max(T.width,T.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?T.mipmaps.length:1}function x(M){let T=M.target;T.removeEventListener("dispose",x),(function(O){let j=A.get(O);if(j.__webglInit===void 0)return;let N=O.source,C=u.get(N);if(C){let D=C[j.__cacheKey];D.usedTimes--,D.usedTimes===0&&S(O),Object.keys(C).length===0&&u.delete(N)}A.remove(O)})(T),T.isVideoTexture&&c.delete(T)}function w(M){let T=M.target;T.removeEventListener("dispose",w),(function(O){let j=A.get(O);if(O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(j.__webglFramebuffer[C]))for(let D=0;D<j.__webglFramebuffer[C].length;D++)r.deleteFramebuffer(j.__webglFramebuffer[C][D]);else r.deleteFramebuffer(j.__webglFramebuffer[C]);j.__webglDepthbuffer&&r.deleteRenderbuffer(j.__webglDepthbuffer[C])}else{if(Array.isArray(j.__webglFramebuffer))for(let C=0;C<j.__webglFramebuffer.length;C++)r.deleteFramebuffer(j.__webglFramebuffer[C]);else r.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&r.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&r.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let C=0;C<j.__webglColorRenderbuffer.length;C++)j.__webglColorRenderbuffer[C]&&r.deleteRenderbuffer(j.__webglColorRenderbuffer[C]);j.__webglDepthRenderbuffer&&r.deleteRenderbuffer(j.__webglDepthRenderbuffer)}let N=O.textures;for(let C=0,D=N.length;C<D;C++){let y=A.get(N[C]);y.__webglTexture&&(r.deleteTexture(y.__webglTexture),s.memory.textures--),A.remove(N[C])}A.remove(O)})(T)}function S(M){let T=A.get(M);r.deleteTexture(T.__webglTexture);let O=M.source;delete u.get(O)[T.__cacheKey],s.memory.textures--}let R=0;function L(M,T){let O=A.get(M);if(M.isVideoTexture&&(function(j){let N=s.render.frame;c.get(j)!==N&&(c.set(j,N),j.update())})(M),M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){let j=M.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(j.complete!==!1)return void X(O,M,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+T)}let B={[zA]:r.REPEAT,[BA]:r.CLAMP_TO_EDGE,[oi]:r.MIRRORED_REPEAT},F={[gt]:r.NEAREST,[to]:r.NEAREST_MIPMAP_NEAREST,[mn]:r.NEAREST_MIPMAP_LINEAR,[mt]:r.LINEAR,[ni]:r.LINEAR_MIPMAP_NEAREST,[aA]:r.LINEAR_MIPMAP_LINEAR},P={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function U(M,T){if(T.type!==Wt||e.has("OES_texture_float_linear")!==!1||T.magFilter!==mt&&T.magFilter!==ni&&T.magFilter!==mn&&T.magFilter!==aA&&T.minFilter!==mt&&T.minFilter!==ni&&T.minFilter!==mn&&T.minFilter!==aA||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(M,r.TEXTURE_WRAP_S,B[T.wrapS]),r.texParameteri(M,r.TEXTURE_WRAP_T,B[T.wrapT]),M!==r.TEXTURE_3D&&M!==r.TEXTURE_2D_ARRAY||r.texParameteri(M,r.TEXTURE_WRAP_R,B[T.wrapR]),r.texParameteri(M,r.TEXTURE_MAG_FILTER,F[T.magFilter]),r.texParameteri(M,r.TEXTURE_MIN_FILTER,F[T.minFilter]),T.compareFunction&&(r.texParameteri(M,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(M,r.TEXTURE_COMPARE_FUNC,P[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gt||T.minFilter!==mn&&T.minFilter!==aA||T.type===Wt&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||A.get(T).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(M,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),A.get(T).__currentAnisotropy=T.anisotropy}}}function G(M,T){let O=!1;M.__webglInit===void 0&&(M.__webglInit=!0,T.addEventListener("dispose",x));let j=T.source,N=u.get(j);N===void 0&&(N={},u.set(j,N));let C=(function(D){let y=[];return y.push(D.wrapS),y.push(D.wrapT),y.push(D.wrapR||0),y.push(D.magFilter),y.push(D.minFilter),y.push(D.anisotropy),y.push(D.internalFormat),y.push(D.format),y.push(D.type),y.push(D.generateMipmaps),y.push(D.premultiplyAlpha),y.push(D.flipY),y.push(D.unpackAlignment),y.push(D.colorSpace),y.join()})(T);if(C!==M.__cacheKey){N[C]===void 0&&(N[C]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,O=!0),N[C].usedTimes++;let D=N[M.__cacheKey];D!==void 0&&(N[M.__cacheKey].usedTimes--,D.usedTimes===0&&S(T)),M.__cacheKey=C,M.__webglTexture=N[C].texture}return O}function X(M,T,O){let j=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=r.TEXTURE_3D);let N=G(M,T),C=T.source;t.bindTexture(j,M.__webglTexture,r.TEXTURE0+O);let D=A.get(C);if(C.version!==D.__version||N===!0){t.activeTexture(r.TEXTURE0+O);let y=Ue.getPrimaries(Ue.workingColorSpace),I=T.colorSpace===fn?null:Ue.getPrimaries(T.colorSpace),z=T.colorSpace===fn||y===I?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let k=v(T.image,!1,n.maxTextureSize);k=ie(T,k);let V=i.convert(T.format,T.colorSpace),re=i.convert(T.type),Ae,ne=m(T.internalFormat,V,re,T.colorSpace,T.isVideoTexture);U(j,T);let xe=T.mipmaps,oe=T.isVideoTexture!==!0,de=D.__version===void 0||N===!0,Se=C.dataReady,Ie=g(T,k);if(T.isDepthTexture)ne=r.DEPTH_COMPONENT16,T.type===Wt?ne=r.DEPTH_COMPONENT32F:T.type===En?ne=r.DEPTH_COMPONENT24:T.type===wi&&(ne=r.DEPTH24_STENCIL8),de&&(oe?t.texStorage2D(r.TEXTURE_2D,1,ne,k.width,k.height):t.texImage2D(r.TEXTURE_2D,0,ne,k.width,k.height,0,V,re,null));else if(T.isDataTexture)if(xe.length>0){oe&&de&&t.texStorage2D(r.TEXTURE_2D,Ie,ne,xe[0].width,xe[0].height);for(let fe=0,Te=xe.length;fe<Te;fe++)Ae=xe[fe],oe?Se&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,Ae.width,Ae.height,V,re,Ae.data):t.texImage2D(r.TEXTURE_2D,fe,ne,Ae.width,Ae.height,0,V,re,Ae.data);T.generateMipmaps=!1}else oe?(de&&t.texStorage2D(r.TEXTURE_2D,Ie,ne,k.width,k.height),Se&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,k.width,k.height,V,re,k.data)):t.texImage2D(r.TEXTURE_2D,0,ne,k.width,k.height,0,V,re,k.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&de&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,ne,xe[0].width,xe[0].height,k.depth);for(let fe=0,Te=xe.length;fe<Te;fe++)Ae=xe[fe],T.format!==wt?V!==null?oe?Se&&t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,Ae.width,Ae.height,k.depth,V,Ae.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,fe,ne,Ae.width,Ae.height,k.depth,0,Ae.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Se&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,Ae.width,Ae.height,k.depth,V,re,Ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,fe,ne,Ae.width,Ae.height,k.depth,0,V,re,Ae.data)}else{oe&&de&&t.texStorage2D(r.TEXTURE_2D,Ie,ne,xe[0].width,xe[0].height);for(let fe=0,Te=xe.length;fe<Te;fe++)Ae=xe[fe],T.format!==wt?V!==null?oe?Se&&t.compressedTexSubImage2D(r.TEXTURE_2D,fe,0,0,Ae.width,Ae.height,V,Ae.data):t.compressedTexImage2D(r.TEXTURE_2D,fe,ne,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Se&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,Ae.width,Ae.height,V,re,Ae.data):t.texImage2D(r.TEXTURE_2D,fe,ne,Ae.width,Ae.height,0,V,re,Ae.data)}else if(T.isDataArrayTexture)oe?(de&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,ne,k.width,k.height,k.depth),Se&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,V,re,k.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ne,k.width,k.height,k.depth,0,V,re,k.data);else if(T.isData3DTexture)oe?(de&&t.texStorage3D(r.TEXTURE_3D,Ie,ne,k.width,k.height,k.depth),Se&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,V,re,k.data)):t.texImage3D(r.TEXTURE_3D,0,ne,k.width,k.height,k.depth,0,V,re,k.data);else if(T.isFramebufferTexture){if(de)if(oe)t.texStorage2D(r.TEXTURE_2D,Ie,ne,k.width,k.height);else{let fe=k.width,Te=k.height;for(let Ne=0;Ne<Ie;Ne++)t.texImage2D(r.TEXTURE_2D,Ne,ne,fe,Te,0,V,re,null),fe>>=1,Te>>=1}}else if(xe.length>0){if(oe&&de){let fe=le(xe[0]);t.texStorage2D(r.TEXTURE_2D,Ie,ne,fe.width,fe.height)}for(let fe=0,Te=xe.length;fe<Te;fe++)Ae=xe[fe],oe?Se&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,V,re,Ae):t.texImage2D(r.TEXTURE_2D,fe,ne,V,re,Ae);T.generateMipmaps=!1}else if(oe){if(de){let fe=le(k);t.texStorage2D(r.TEXTURE_2D,Ie,ne,fe.width,fe.height)}Se&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,V,re,k)}else t.texImage2D(r.TEXTURE_2D,0,ne,V,re,k);p(T)&&b(j),D.__version=C.version,T.onUpdate&&T.onUpdate(T)}M.__version=T.version}function Q(M,T,O,j,N,C){let D=i.convert(O.format,O.colorSpace),y=i.convert(O.type),I=m(O.internalFormat,D,y,O.colorSpace);if(!A.get(T).__hasExternalTextures){let z=Math.max(1,T.width>>C),k=Math.max(1,T.height>>C);N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?t.texImage3D(N,C,I,z,k,T.depth,0,D,y,null):t.texImage2D(N,C,I,z,k,0,D,y,null)}t.bindFramebuffer(r.FRAMEBUFFER,M),J(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,N,A.get(O).__webglTexture,0,ue(T)):(N===r.TEXTURE_2D||N>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,N,A.get(O).__webglTexture,C),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Z(M,T,O){if(r.bindRenderbuffer(r.RENDERBUFFER,M),T.depthBuffer&&!T.stencilBuffer){let j=r.DEPTH_COMPONENT24;if(O||J(T)){let N=T.depthTexture;N&&N.isDepthTexture&&(N.type===Wt?j=r.DEPTH_COMPONENT32F:N.type===En&&(j=r.DEPTH_COMPONENT24));let C=ue(T);J(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,C,j,T.width,T.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,C,j,T.width,T.height)}else r.renderbufferStorage(r.RENDERBUFFER,j,T.width,T.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,M)}else if(T.depthBuffer&&T.stencilBuffer){let j=ue(T);O&&J(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,j,r.DEPTH24_STENCIL8,T.width,T.height):J(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,j,r.DEPTH24_STENCIL8,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,M)}else{let j=T.textures;for(let N=0;N<j.length;N++){let C=j[N],D=i.convert(C.format,C.colorSpace),y=i.convert(C.type),I=m(C.internalFormat,D,y,C.colorSpace),z=ue(T);O&&J(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,z,I,T.width,T.height):J(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,z,I,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,I,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ee(M){let T=A.get(M),O=M.isWebGLCubeRenderTarget===!0;if(M.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(j,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,j),!N.depthTexture||!N.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");A.get(N.depthTexture).__webglTexture&&N.depthTexture.image.width===N.width&&N.depthTexture.image.height===N.height||(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),L(N.depthTexture,0);let C=A.get(N.depthTexture).__webglTexture,D=ue(N);if(N.depthTexture.format===xn)J(N)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,C,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,C,0);else{if(N.depthTexture.format!==li)throw new Error("Unknown depthTexture format");J(N)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,C,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,C,0)}})(T.__webglFramebuffer,M)}else if(O){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]=r.createRenderbuffer(),Z(T.__webglDepthbuffer[j],M,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=r.createRenderbuffer(),Z(T.__webglDepthbuffer,M,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}let $=[],ce=[];function ue(M){return Math.min(n.maxSamples,M.samples)}function J(M){let T=A.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ie(M,T){let O=M.colorSpace,j=M.format,N=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||O!==st&&O!==fn&&(Ue.getTransfer(O)===Ge?j===wt&&N===HA||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function le(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=function(){let M=R;return M>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+n.maxTextures),R+=1,M},this.resetTextureUnits=function(){R=0},this.setTexture2D=L,this.setTexture2DArray=function(M,T){let O=A.get(M);M.version>0&&O.__version!==M.version?X(O,M,T):t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+T)},this.setTexture3D=function(M,T){let O=A.get(M);M.version>0&&O.__version!==M.version?X(O,M,T):t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+T)},this.setTextureCube=function(M,T){let O=A.get(M);M.version>0&&O.__version!==M.version?(function(j,N,C){if(N.image.length!==6)return;let D=G(j,N),y=N.source;t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+C);let I=A.get(y);if(y.version!==I.__version||D===!0){t.activeTexture(r.TEXTURE0+C);let z=Ue.getPrimaries(Ue.workingColorSpace),k=N.colorSpace===fn?null:Ue.getPrimaries(N.colorSpace),V=N.colorSpace===fn||z===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,N.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,N.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let re=N.isCompressedTexture||N.image[0].isCompressedTexture,Ae=N.image[0]&&N.image[0].isDataTexture,ne=[];for(let ve=0;ve<6;ve++)ne[ve]=re||Ae?Ae?N.image[ve].image:N.image[ve]:v(N.image[ve],!0,n.maxCubemapSize),ne[ve]=ie(N,ne[ve]);let xe=ne[0],oe=i.convert(N.format,N.colorSpace),de=i.convert(N.type),Se=m(N.internalFormat,oe,de,N.colorSpace),Ie=N.isVideoTexture!==!0,fe=I.__version===void 0||D===!0,Te=y.dataReady,Ne,Qe=g(N,xe);if(U(r.TEXTURE_CUBE_MAP,N),re){Ie&&fe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Qe,Se,xe.width,xe.height);for(let ve=0;ve<6;ve++){Ne=ne[ve].mipmaps;for(let He=0;He<Ne.length;He++){let ke=Ne[He];N.format!==wt?oe!==null?Ie?Te&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,0,0,ke.width,ke.height,oe,ke.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,Se,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,0,0,ke.width,ke.height,oe,de,ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,Se,ke.width,ke.height,0,oe,de,ke.data)}}}else{if(Ne=N.mipmaps,Ie&&fe){Ne.length>0&&Qe++;let ve=le(ne[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Qe,Se,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ae){Ie?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ne[ve].width,ne[ve].height,oe,de,ne[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Se,ne[ve].width,ne[ve].height,0,oe,de,ne[ve].data);for(let He=0;He<Ne.length;He++){let ke=Ne[He].image[ve].image;Ie?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,0,0,ke.width,ke.height,oe,de,ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,Se,ke.width,ke.height,0,oe,de,ke.data)}}else{Ie?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,oe,de,ne[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Se,oe,de,ne[ve]);for(let He=0;He<Ne.length;He++){let ke=Ne[He];Ie?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,0,0,oe,de,ke.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,Se,oe,de,ke.image[ve])}}}p(N)&&b(r.TEXTURE_CUBE_MAP),I.__version=y.version,N.onUpdate&&N.onUpdate(N)}j.__version=N.version})(O,M,T):t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+T)},this.rebindTextures=function(M,T,O){let j=A.get(M);T!==void 0&&Q(j.__webglFramebuffer,M,M.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&ee(M)},this.setupRenderTarget=function(M){let T=M.texture,O=A.get(M),j=A.get(T);M.addEventListener("dispose",w);let N=M.textures,C=M.isWebGLCubeRenderTarget===!0,D=N.length>1;if(D||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=T.version,s.memory.textures++),C){O.__webglFramebuffer=[];for(let y=0;y<6;y++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[y]=[];for(let I=0;I<T.mipmaps.length;I++)O.__webglFramebuffer[y][I]=r.createFramebuffer()}else O.__webglFramebuffer[y]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let y=0;y<T.mipmaps.length;y++)O.__webglFramebuffer[y]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(D)for(let y=0,I=N.length;y<I;y++){let z=A.get(N[y]);z.__webglTexture===void 0&&(z.__webglTexture=r.createTexture(),s.memory.textures++)}if(M.samples>0&&J(M)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let y=0;y<N.length;y++){let I=N[y];O.__webglColorRenderbuffer[y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[y]);let z=i.convert(I.format,I.colorSpace),k=i.convert(I.type),V=m(I.internalFormat,z,k,I.colorSpace,M.isXRRenderTarget===!0),re=ue(M);r.renderbufferStorageMultisample(r.RENDERBUFFER,re,V,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+y,r.RENDERBUFFER,O.__webglColorRenderbuffer[y])}r.bindRenderbuffer(r.RENDERBUFFER,null),M.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),Z(O.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(C){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),U(r.TEXTURE_CUBE_MAP,T);for(let y=0;y<6;y++)if(T.mipmaps&&T.mipmaps.length>0)for(let I=0;I<T.mipmaps.length;I++)Q(O.__webglFramebuffer[y][I],M,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+y,I);else Q(O.__webglFramebuffer[y],M,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+y,0);p(T)&&b(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(D){for(let y=0,I=N.length;y<I;y++){let z=N[y],k=A.get(z);t.bindTexture(r.TEXTURE_2D,k.__webglTexture),U(r.TEXTURE_2D,z),Q(O.__webglFramebuffer,M,z,r.COLOR_ATTACHMENT0+y,r.TEXTURE_2D,0),p(z)&&b(r.TEXTURE_2D)}t.unbindTexture()}else{let y=r.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(y=M.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(y,j.__webglTexture),U(y,T),T.mipmaps&&T.mipmaps.length>0)for(let I=0;I<T.mipmaps.length;I++)Q(O.__webglFramebuffer[I],M,T,r.COLOR_ATTACHMENT0,y,I);else Q(O.__webglFramebuffer,M,T,r.COLOR_ATTACHMENT0,y,0);p(T)&&b(y),t.unbindTexture()}M.depthBuffer&&ee(M)},this.updateRenderTargetMipmap=function(M){let T=M.textures;for(let O=0,j=T.length;O<j;O++){let N=T[O];if(p(N)){let C=M.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,D=A.get(N).__webglTexture;t.bindTexture(C,D),b(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(M){if(M.samples>0){if(J(M)===!1){let T=M.textures,O=M.width,j=M.height,N=r.COLOR_BUFFER_BIT,C=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=A.get(M),y=T.length>1;if(y)for(let I=0;I<T.length;I++)t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let I=0;I<T.length;I++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(N|=r.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(N|=r.STENCIL_BUFFER_BIT)),y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,D.__webglColorRenderbuffer[I]);let z=A.get(T[I]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,z,0)}r.blitFramebuffer(0,0,O,j,0,0,O,j,N,r.NEAREST),o===!0&&($.length=0,ce.length=0,$.push(r.COLOR_ATTACHMENT0+I),M.depthBuffer&&M.resolveDepthBuffer===!1&&($.push(C),ce.push(C),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ce)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),y)for(let I=0;I<T.length;I++){t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,D.__webglColorRenderbuffer[I]);let z=A.get(T[I]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.TEXTURE_2D,z,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&o){let T=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=J}function Yd(r,e){return{convert:function(t,A=""){let n,i=Ue.getTransfer(A);if(t===HA)return r.UNSIGNED_BYTE;if(t===Jc)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Yc)return r.UNSIGNED_SHORT_5_5_5_1;if(t===35902)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===1010)return r.BYTE;if(t===1011)return r.SHORT;if(t===qc)return r.UNSIGNED_SHORT;if(t===Xc)return r.INT;if(t===En)return r.UNSIGNED_INT;if(t===Wt)return r.FLOAT;if(t===Bn)return r.HALF_FLOAT;if(t===1021)return r.ALPHA;if(t===1022)return r.RGB;if(t===wt)return r.RGBA;if(t===1024)return r.LUMINANCE;if(t===1025)return r.LUMINANCE_ALPHA;if(t===xn)return r.DEPTH_COMPONENT;if(t===li)return r.DEPTH_STENCIL;if(t===Zc)return r.RED;if(t===Qc)return r.RED_INTEGER;if(t===1030)return r.RG;if(t===$c)return r.RG_INTEGER;if(t===eh)return r.RGBA_INTEGER;if(t===cs||t===hs||t===us||t===ds)if(i===Ge){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===cs)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===hs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===us)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===ds)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===cs)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===hs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===us)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===ds)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===nl||t===il||t===rl||t===sl){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===nl)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===il)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===rl)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===sl)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===al||t===ol||t===ll){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===al||t===ol)return i===Ge?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===ll)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===cl||t===hl||t===ul||t===dl||t===pl||t===fl||t===ml||t===gl||t===bl||t===vl||t===xl||t===yl||t===_l||t===Ml){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===cl)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===hl)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===ul)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===dl)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===pl)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===fl)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ml)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===gl)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===bl)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===vl)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===xl)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===yl)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===_l)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ml)return i===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ps||t===Sl||t===Tl){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===ps)return i===Ge?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Sl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Tl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===36283||t===El||t===wl||t===Rl){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===ps)return n.COMPRESSED_RED_RGTC1_EXT;if(t===El)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===wl)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Rl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===wi?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var fa=class extends at{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ut=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zd={type:"move"},ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let A of e.hand.values())this._getHandJoint(t,A)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,A){let n=null,i=null,s=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,A),b=this._getHandJoint(l,v);p!==null&&(b.matrix.fromArray(p.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=p.radius),b.visible=p!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,f=.005;l.inputState.pinching&&u>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,A),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1));a!==null&&(n=t.getPose(e.targetRaySpace,A),n===null&&i!==null&&(n=i),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return a!==null&&(a.visible=n!==null),o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let A=new ut;A.matrixAutoUpdate=!1,A.visible=!1,e.joints[t.jointName]=A,e.add(A)}return e.joints[t.jointName]}},ma=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,A){if(this.texture===null){let n=new rt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==A.depthNear&&t.depthFar==A.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}render(e,t){if(this.texture!==null){if(this.mesh===null){let A=t.cameras[0].viewport,n=new Xt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:A.z},depthHeight:{value:A.w}}});this.mesh=new $e(new ui(20,20),n)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},ga=class extends oA{constructor(e,t){super();let A=this,n=null,i=1,s=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,f=null,v=new ma,p=t.getContextAttributes(),b=null,m=null,g=[],x=[],w=new te,S=null,R=new at;R.layers.enable(1),R.viewport=new Be;let L=new at;L.layers.enable(2),L.viewport=new Be;let B=[R,L],F=new fa;F.layers.enable(1),F.layers.enable(2);let P=null,U=null;function G(J){let ie=x.indexOf(J.inputSource);if(ie===-1)return;let le=g[ie];le!==void 0&&(le.update(J.inputSource,J.frame,l||s),le.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",Q);for(let J=0;J<g.length;J++){let ie=x[J];ie!==null&&(x[J]=null,g[J].disconnect(ie))}P=null,U=null,v.reset(),e.setRenderTarget(b),d=null,u=null,h=null,n=null,m=null,ue.stop(),A.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),A.dispatchEvent({type:"sessionend"})}function Q(J){for(let ie=0;ie<J.removed.length;ie++){let le=J.removed[ie],M=x.indexOf(le);M>=0&&(x[M]=null,g[M].disconnect(le))}for(let ie=0;ie<J.added.length;ie++){let le=J.added[ie],M=x.indexOf(le);if(M===-1){for(let O=0;O<g.length;O++){if(O>=x.length){x.push(le),M=O;break}if(x[O]===null){x[O]=le,M=O;break}}if(M===-1)break}let T=g[M];T&&T.connect(le)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=g[J];return ie===void 0&&(ie=new ri,g[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=g[J];return ie===void 0&&(ie=new ri,g[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=g[J];return ie===void 0&&(ie=new ri,g[J]=ie),ie.getHandSpace()},this.setFramebufferScaleFactor=function(J){i=J,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(b=e.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",X),n.addEventListener("inputsourceschange",Q),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),n.renderState.layers===void 0){let ie={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:i};d=new XRWebGLLayer(n,t,ie),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new lA(d.framebufferWidth,d.framebufferHeight,{format:wt,type:HA,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ie=null,le=null,M=null;p.depth&&(M=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=p.stencil?li:xn,le=p.stencil?wi:En);let T={colorFormat:t.RGBA8,depthFormat:M,scaleFactor:i};h=new XRWebGLBinding(n,t),u=h.createProjectionLayer(T),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),m=new lA(u.textureWidth,u.textureHeight,{format:wt,type:HA,depthTexture:new Er(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await n.requestReferenceSpace(a),ue.setContext(n),ue.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let Z=new _,ee=new _;function $(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;v.texture!==null&&(J.near=v.depthNear,J.far=v.depthFar),F.near=L.near=R.near=J.near,F.far=L.far=R.far=J.far,P===F.near&&U===F.far||(n.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,U=F.far,R.near=P,R.far=U,L.near=P,L.far=U,R.updateProjectionMatrix(),L.updateProjectionMatrix(),J.updateProjectionMatrix());let ie=J.parent,le=F.cameras;$(F,ie);for(let M=0;M<le.length;M++)$(le[M],ie);le.length===2?(function(M,T,O){Z.setFromMatrixPosition(T.matrixWorld),ee.setFromMatrixPosition(O.matrixWorld);let j=Z.distanceTo(ee),N=T.projectionMatrix.elements,C=O.projectionMatrix.elements,D=N[14]/(N[10]-1),y=N[14]/(N[10]+1),I=(N[9]+1)/N[5],z=(N[9]-1)/N[5],k=(N[8]-1)/N[0],V=(C[8]+1)/C[0],re=D*k,Ae=D*V,ne=j/(-k+V),xe=ne*-k;T.matrixWorld.decompose(M.position,M.quaternion,M.scale),M.translateX(xe),M.translateZ(ne),M.matrixWorld.compose(M.position,M.quaternion,M.scale),M.matrixWorldInverse.copy(M.matrixWorld).invert();let oe=D+ne,de=y+ne,Se=re-xe,Ie=Ae+(j-xe),fe=I*y/de*oe,Te=z*y/de*oe;M.projectionMatrix.makePerspective(Se,Ie,fe,Te,oe,de),M.projectionMatrixInverse.copy(M.projectionMatrix).invert()})(F,R,L):F.projectionMatrix.copy(R.projectionMatrix),(function(M,T,O){O===null?M.matrix.copy(T.matrixWorld):(M.matrix.copy(O.matrixWorld),M.matrix.invert(),M.matrix.multiply(T.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(T.projectionMatrix),M.projectionMatrixInverse.copy(T.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=2*Cn*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)})(J,F,ie)},this.getCamera=function(){return F},this.getFoveation=function(){if(u!==null||d!==null)return o},this.setFoveation=function(J){o=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null};let ce=null,ue=new lh;ue.setAnimationLoop((function(J,ie){if(c=ie.getViewerPose(l||s),f=ie,c!==null){let le=c.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let M=!1;le.length!==F.cameras.length&&(F.cameras.length=0,M=!0);for(let O=0;O<le.length;O++){let j=le[O],N=null;if(d!==null)N=d.getViewport(j);else{let D=h.getViewSubImage(u,j);N=D.viewport,O===0&&(e.setRenderTargetTextures(m,D.colorTexture,u.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(m))}let C=B[O];C===void 0&&(C=new at,C.layers.enable(O),C.viewport=new Be,B[O]=C),C.matrix.fromArray(j.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(j.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(N.x,N.y,N.width,N.height),O===0&&(F.matrix.copy(C.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),M===!0&&F.cameras.push(C)}let T=n.enabledFeatures;if(T&&T.includes("depth-sensing")){let O=h.getDepthInformation(le[0]);O&&O.isValid&&O.texture&&v.init(e,O,n.renderState)}}for(let le=0;le<g.length;le++){let M=x[le],T=g[le];M!==null&&T!==void 0&&T.update(M,ie,l||s)}v.render(e,F),ce&&ce(J,ie),ie.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:ie}),f=null})),this.setAnimationLoop=function(J){ce=J},this.dispose=function(){}}},DA=new Kt,Qd=new he;function $d(r,e){function t(n,i){n.matrixAutoUpdate===!0&&n.updateMatrix(),i.value.copy(n.matrix)}function A(n,i){n.opacity.value=i.opacity,i.color&&n.diffuse.value.copy(i.color),i.emissive&&n.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(n.map.value=i.map,t(i.map,n.mapTransform)),i.alphaMap&&(n.alphaMap.value=i.alphaMap,t(i.alphaMap,n.alphaMapTransform)),i.bumpMap&&(n.bumpMap.value=i.bumpMap,t(i.bumpMap,n.bumpMapTransform),n.bumpScale.value=i.bumpScale,i.side===bt&&(n.bumpScale.value*=-1)),i.normalMap&&(n.normalMap.value=i.normalMap,t(i.normalMap,n.normalMapTransform),n.normalScale.value.copy(i.normalScale),i.side===bt&&n.normalScale.value.negate()),i.displacementMap&&(n.displacementMap.value=i.displacementMap,t(i.displacementMap,n.displacementMapTransform),n.displacementScale.value=i.displacementScale,n.displacementBias.value=i.displacementBias),i.emissiveMap&&(n.emissiveMap.value=i.emissiveMap,t(i.emissiveMap,n.emissiveMapTransform)),i.specularMap&&(n.specularMap.value=i.specularMap,t(i.specularMap,n.specularMapTransform)),i.alphaTest>0&&(n.alphaTest.value=i.alphaTest);let s=e.get(i),a=s.envMap,o=s.envMapRotation;if(a&&(n.envMap.value=a,DA.copy(o),DA.x*=-1,DA.y*=-1,DA.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(DA.y*=-1,DA.z*=-1),n.envMapRotation.value.setFromMatrix4(Qd.makeRotationFromEuler(DA)),n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=i.reflectivity,n.ior.value=i.ior,n.refractionRatio.value=i.refractionRatio),i.lightMap){n.lightMap.value=i.lightMap;let l=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=i.lightMapIntensity*l,t(i.lightMap,n.lightMapTransform)}i.aoMap&&(n.aoMap.value=i.aoMap,n.aoMapIntensity.value=i.aoMapIntensity,t(i.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,i){i.color.getRGB(n.fogColor.value,oh(r)),i.isFog?(n.fogNear.value=i.near,n.fogFar.value=i.far):i.isFogExp2&&(n.fogDensity.value=i.density)},refreshMaterialUniforms:function(n,i,s,a,o){i.isMeshBasicMaterial||i.isMeshLambertMaterial?A(n,i):i.isMeshToonMaterial?(A(n,i),(function(l,c){c.gradientMap&&(l.gradientMap.value=c.gradientMap)})(n,i)):i.isMeshPhongMaterial?(A(n,i),(function(l,c){l.specular.value.copy(c.specular),l.shininess.value=Math.max(c.shininess,1e-4)})(n,i)):i.isMeshStandardMaterial?(A(n,i),(function(l,c){l.metalness.value=c.metalness,c.metalnessMap&&(l.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,l.metalnessMapTransform)),l.roughness.value=c.roughness,c.roughnessMap&&(l.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,l.roughnessMapTransform)),c.envMap&&(l.envMapIntensity.value=c.envMapIntensity)})(n,i),i.isMeshPhysicalMaterial&&(function(l,c,h){l.ior.value=c.ior,c.sheen>0&&(l.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),l.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(l.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,l.sheenColorMapTransform)),c.sheenRoughnessMap&&(l.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,l.sheenRoughnessMapTransform))),c.clearcoat>0&&(l.clearcoat.value=c.clearcoat,l.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(l.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,l.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(l.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===bt&&l.clearcoatNormalScale.value.negate())),c.dispersion>0&&(l.dispersion.value=c.dispersion),c.iridescence>0&&(l.iridescence.value=c.iridescence,l.iridescenceIOR.value=c.iridescenceIOR,l.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(l.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,l.iridescenceMapTransform)),c.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),c.transmission>0&&(l.transmission.value=c.transmission,l.transmissionSamplerMap.value=h.texture,l.transmissionSamplerSize.value.set(h.width,h.height),c.transmissionMap&&(l.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,l.transmissionMapTransform)),l.thickness.value=c.thickness,c.thicknessMap&&(l.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=c.attenuationDistance,l.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(l.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(l.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=c.specularIntensity,l.specularColor.value.copy(c.specularColor),c.specularColorMap&&(l.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,l.specularColorMapTransform)),c.specularIntensityMap&&(l.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,l.specularIntensityMapTransform))})(n,i,o)):i.isMeshMatcapMaterial?(A(n,i),(function(l,c){c.matcap&&(l.matcap.value=c.matcap)})(n,i)):i.isMeshDepthMaterial?A(n,i):i.isMeshDistanceMaterial?(A(n,i),(function(l,c){let h=e.get(c).light;l.referencePosition.value.setFromMatrixPosition(h.matrixWorld),l.nearDistance.value=h.shadow.camera.near,l.farDistance.value=h.shadow.camera.far})(n,i)):i.isMeshNormalMaterial?A(n,i):i.isLineBasicMaterial?((function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform))})(n,i),i.isLineDashedMaterial&&(function(l,c){l.dashSize.value=c.dashSize,l.totalSize.value=c.dashSize+c.gapSize,l.scale.value=c.scale})(n,i)):i.isPointsMaterial?(function(l,c,h,u){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.size.value=c.size*h,l.scale.value=.5*u,c.map&&(l.map.value=c.map,t(c.map,l.uvTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)})(n,i,s,a):i.isSpriteMaterial?(function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.rotation.value=c.rotation,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)})(n,i):i.isShadowMaterial?(n.color.value.copy(i.color),n.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ep(r,e,t,A){let n={},i={},s=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function o(h,u,d,f){let v=h.value,p=u+"_"+d;if(f[p]===void 0)return f[p]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let b=f[p];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return f[p]=v,!0}else if(b.equals(v)===!1)return b.copy(v),!0}return!1}function l(h){let u={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(u.boundary=4,u.storage=4):h.isVector2?(u.boundary=8,u.storage=8):h.isVector3||h.isColor?(u.boundary=16,u.storage=12):h.isVector4?(u.boundary=16,u.storage=16):h.isMatrix3?(u.boundary=48,u.storage=48):h.isMatrix4?(u.boundary=64,u.storage=64):h.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",h),u}function c(h){let u=h.target;u.removeEventListener("dispose",c);let d=s.indexOf(u.__bindingPointIndex);s.splice(d,1),r.deleteBuffer(n[u.id]),delete n[u.id],delete i[u.id]}return{bind:function(h,u){let d=u.program;A.uniformBlockBinding(h,d)},update:function(h,u){let d=n[h.id];d===void 0&&((function(p){let b=p.uniforms,m=0,g=16;for(let w=0,S=b.length;w<S;w++){let R=Array.isArray(b[w])?b[w]:[b[w]];for(let L=0,B=R.length;L<B;L++){let F=R[L],P=Array.isArray(F.value)?F.value:[F.value];for(let U=0,G=P.length;U<G;U++){let X=l(P[U]),Q=m%g;Q!==0&&g-Q<X.boundary&&(m+=g-Q),F.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=m,m+=X.storage}}}let x=m%g;x>0&&(m+=g-x),p.__size=m,p.__cache={}})(h),d=(function(p){let b=(function(){for(let w=0;w<a;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();p.__bindingPointIndex=b;let m=r.createBuffer(),g=p.__size,x=p.usage;return r.bindBuffer(r.UNIFORM_BUFFER,m),r.bufferData(r.UNIFORM_BUFFER,g,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,m),m})(h),n[h.id]=d,h.addEventListener("dispose",c));let f=u.program;A.updateUBOMapping(h,f);let v=e.render.frame;i[h.id]!==v&&((function(p){let b=n[p.id],m=p.uniforms,g=p.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let x=0,w=m.length;x<w;x++){let S=Array.isArray(m[x])?m[x]:[m[x]];for(let R=0,L=S.length;R<L;R++){let B=S[R];if(o(B,x,R,g)===!0){let F=B.__offset,P=Array.isArray(B.value)?B.value:[B.value],U=0;for(let G=0;G<P.length;G++){let X=P[G],Q=l(X);typeof X=="number"||typeof X=="boolean"?(B.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,F+U,B.__data)):X.isMatrix3?(B.__data[0]=X.elements[0],B.__data[1]=X.elements[1],B.__data[2]=X.elements[2],B.__data[3]=0,B.__data[4]=X.elements[3],B.__data[5]=X.elements[4],B.__data[6]=X.elements[5],B.__data[7]=0,B.__data[8]=X.elements[6],B.__data[9]=X.elements[7],B.__data[10]=X.elements[8],B.__data[11]=0):(X.toArray(B.__data,U),U+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,B.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(h),i[h.id]=v)},dispose:function(){for(let h in n)r.deleteBuffer(n[h]);s=[],n={},i={}}}}var wr=class{constructor(e={}){let{canvas:t=ou(),context:A=null,depth:n=!0,stencil:i=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1}=e,u;if(this.isWebGLRenderer=!0,A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=A.getContextAttributes().alpha}else u=s;let d=new Uint32Array(4),f=new Int32Array(4),v=null,p=null,b=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=it,this._useLegacyLights=!1,this.toneMapping=_A,this.toneMappingExposure=1;let g=this,x=!1,w=0,S=0,R=null,L=-1,B=null,F=new Be,P=new Be,U=null,G=new ge(0),X=0,Q=t.width,Z=t.height,ee=1,$=null,ce=null,ue=new Be(0,0,Q,Z),J=new Be(0,0,Q,Z),ie=!1,le=new Nn,M=!1,T=!1,O=new he,j=new _,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function C(){return R===null?ee:1}let D,y,I,z,k,V,re,Ae,ne,xe,oe,de,Se,Ie,fe,Te,Ne,Qe,ve,He,ke,Nt,Ut,YA,W=A;function Gn(E,H){return t.getContext(E,H)}try{let E={alpha:!0,depth:n,stencil:i,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r164"),t.addEventListener("webglcontextlost",Wn,!1),t.addEventListener("webglcontextrestored",zo,!1),t.addEventListener("webglcontextcreationerror",Bo,!1),W===null){let H="webgl2";if(W=Gn(H,E),W===null)throw Gn(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function jn(){D=new Ou(W),D.init(),Nt=new Yd(W,D),y=new Iu(W,D,e,Nt),I=new Xd(W),z=new zu(W),k=new zd,V=new Jd(W,D,I,k,y,Nt,z),re=new Uu(g),Ae=new Du(g),ne=new wu(W),Ut=new Lu(W,ne),xe=new ku(W,ne,z,Ut),oe=new Hu(W,xe,ne,z),ve=new Bu(W,y,V),Te=new Nu(k),de=new Fd(g,re,Ae,D,y,Ut,Te),Se=new $d(g,k),Ie=new Hd,fe=new Kd(D),Qe=new Cu(g,re,Ae,I,oe,u,o),Ne=new qd(g,oe,y),YA=new ep(W,z,y,I),He=new Pu(W,D,z),ke=new Fu(W,D,z),z.programs=de.programs,g.capabilities=y,g.extensions=D,g.properties=k,g.renderLists=Ie,g.shadowMap=Ne,g.state=I,g.info=z}jn();let Xe=new ga(g,W);function Wn(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function zo(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let E=z.autoReset,H=Ne.enabled,K=Ne.autoUpdate,Y=Ne.needsUpdate,q=Ne.type;jn(),z.autoReset=E,Ne.enabled=H,Ne.autoUpdate=K,Ne.needsUpdate=Y,Ne.type=q}function Bo(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ho(E){let H=E.target;H.removeEventListener("dispose",Ho),(function(K){(function(Y){let q=k.get(Y).programs;q!==void 0&&(q.forEach((function(se){de.releaseProgram(se)})),Y.isShaderMaterial&&de.releaseShaderCache(Y))})(K),k.remove(K)})(H)}function Vo(E,H,K){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=bt,E.needsUpdate=!0,Ii(E,H,K),E.side=Lt,E.needsUpdate=!0,Ii(E,H,K),E.side=2):Ii(E,H,K)}this.xr=Xe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=D.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=D.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(E){E!==void 0&&(ee=E,this.setSize(Q,Z,!1))},this.getSize=function(E){return E.set(Q,Z)},this.setSize=function(E,H,K=!0){Xe.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Q=E,Z=H,t.width=Math.floor(E*ee),t.height=Math.floor(H*ee),K===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H))},this.getDrawingBufferSize=function(E){return E.set(Q*ee,Z*ee).floor()},this.setDrawingBufferSize=function(E,H,K){Q=E,Z=H,ee=K,t.width=Math.floor(E*K),t.height=Math.floor(H*K),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,H,K,Y){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,H,K,Y),I.viewport(F.copy(ue).multiplyScalar(ee).round())},this.getScissor=function(E){return E.copy(J)},this.setScissor=function(E,H,K,Y){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,H,K,Y),I.scissor(P.copy(J).multiplyScalar(ee).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(E){I.setScissorTest(ie=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){ce=E},this.getClearColor=function(E){return E.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(E=!0,H=!0,K=!0){let Y=0;if(E){let q=!1;if(R!==null){let se=R.texture.format;q=se===eh||se===$c||se===Qc}if(q){let se=R.texture.type,me=se===HA||se===En||se===qc||se===wi||se===Jc||se===Yc,pe=Qe.getClearColor(),ye=Qe.getClearAlpha(),Ee=pe.r,Pe=pe.g,Ce=pe.b;me?(d[0]=Ee,d[1]=Pe,d[2]=Ce,d[3]=ye,W.clearBufferuiv(W.COLOR,0,d)):(f[0]=Ee,f[1]=Pe,f[2]=Ce,f[3]=ye,W.clearBufferiv(W.COLOR,0,f))}else Y|=W.COLOR_BUFFER_BIT}H&&(Y|=W.DEPTH_BUFFER_BIT),K&&(Y|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Wn,!1),t.removeEventListener("webglcontextrestored",zo,!1),t.removeEventListener("webglcontextcreationerror",Bo,!1),Ie.dispose(),fe.dispose(),k.dispose(),re.dispose(),Ae.dispose(),oe.dispose(),Ut.dispose(),YA.dispose(),de.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",Go),Xe.removeEventListener("sessionend",jo),RA.stop()},this.renderBufferDirect=function(E,H,K,Y,q,se){H===null&&(H=N);let me=q.isMesh&&q.matrixWorld.determinant()<0,pe=(function(Je,Zt,Dt,Re,De){Zt.isScene!==!0&&(Zt=N),V.resetTextureUnits();let rs=Zt.fog,Bh=Re.isMeshStandardMaterial?Zt.environment:null,Hh=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:st,Ni=(Re.isMeshStandardMaterial?Ae:re).get(Re.envMap||Bh),Vh=Re.vertexColors===!0&&!!Dt.attributes.color&&Dt.attributes.color.itemSize===4,Gh=!!Dt.attributes.tangent&&(!!Re.normalMap||Re.anisotropy>0),jh=!!Dt.morphAttributes.position,Wh=!!Dt.morphAttributes.normal,Kh=!!Dt.morphAttributes.color,Zo=_A;Re.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(Zo=g.toneMapping));let Qo=Dt.morphAttributes.position||Dt.morphAttributes.normal||Dt.morphAttributes.color,qh=Qo!==void 0?Qo.length:0,Le=k.get(Re),Xh=p.state.lights;if(M===!0&&(T===!0||Je!==B)){let Tt=Je===B&&Re.id===L;Te.setState(Re,Je,Tt)}let Ot=!1;Re.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Xh.state.version||Le.outputColorSpace!==Hh||De.isBatchedMesh&&Le.batching===!1?Ot=!0:De.isBatchedMesh||Le.batching!==!0?De.isInstancedMesh&&Le.instancing===!1?Ot=!0:De.isInstancedMesh||Le.instancing!==!0?De.isSkinnedMesh&&Le.skinning===!1?Ot=!0:De.isSkinnedMesh||Le.skinning!==!0?De.isInstancedMesh&&Le.instancingColor===!0&&De.instanceColor===null||De.isInstancedMesh&&Le.instancingColor===!1&&De.instanceColor!==null||De.isInstancedMesh&&Le.instancingMorph===!0&&De.morphTexture===null||De.isInstancedMesh&&Le.instancingMorph===!1&&De.morphTexture!==null||Le.envMap!==Ni||Re.fog===!0&&Le.fog!==rs?Ot=!0:Le.numClippingPlanes===void 0||Le.numClippingPlanes===Te.numPlanes&&Le.numIntersection===Te.numIntersection?(Le.vertexAlphas!==Vh||Le.vertexTangents!==Gh||Le.morphTargets!==jh||Le.morphNormals!==Wh||Le.morphColors!==Kh||Le.toneMapping!==Zo||Le.morphTargetsCount!==qh)&&(Ot=!0):Ot=!0:Ot=!0:Ot=!0:Ot=!0:(Ot=!0,Le.__version=Re.version);let CA=Le.currentProgram;Ot===!0&&(CA=Ii(Re,Zt,De));let $o=!1,Kn=!1,ss=!1,lt=CA.getUniforms(),uA=Le.uniforms;if(I.useProgram(CA.program)&&($o=!0,Kn=!0,ss=!0),Re.id!==L&&(L=Re.id,Kn=!0),$o||B!==Je){lt.setValue(W,"projectionMatrix",Je.projectionMatrix),lt.setValue(W,"viewMatrix",Je.matrixWorldInverse);let Tt=lt.map.cameraPosition;Tt!==void 0&&Tt.setValue(W,j.setFromMatrixPosition(Je.matrixWorld)),y.logarithmicDepthBuffer&&lt.setValue(W,"logDepthBufFC",2/(Math.log(Je.far+1)/Math.LN2)),(Re.isMeshPhongMaterial||Re.isMeshToonMaterial||Re.isMeshLambertMaterial||Re.isMeshBasicMaterial||Re.isMeshStandardMaterial||Re.isShaderMaterial)&&lt.setValue(W,"isOrthographic",Je.isOrthographicCamera===!0),B!==Je&&(B=Je,Kn=!0,ss=!0)}if(De.isSkinnedMesh){lt.setOptional(W,De,"bindMatrix"),lt.setOptional(W,De,"bindMatrixInverse");let Tt=De.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),lt.setValue(W,"boneTexture",Tt.boneTexture,V))}De.isBatchedMesh&&(lt.setOptional(W,De,"batchingTexture"),lt.setValue(W,"batchingTexture",De._matricesTexture,V));let as=Dt.morphAttributes;as.position===void 0&&as.normal===void 0&&as.color===void 0||ve.update(De,Dt,CA),(Kn||Le.receiveShadow!==De.receiveShadow)&&(Le.receiveShadow=De.receiveShadow,lt.setValue(W,"receiveShadow",De.receiveShadow)),Re.isMeshGouraudMaterial&&Re.envMap!==null&&(uA.envMap.value=Ni,uA.flipEnvMap.value=Ni.isCubeTexture&&Ni.isRenderTargetTexture===!1?-1:1),Re.isMeshStandardMaterial&&Re.envMap===null&&Zt.environment!==null&&(uA.envMapIntensity.value=Zt.environmentIntensity),Kn&&(lt.setValue(W,"toneMappingExposure",g.toneMappingExposure),Le.needsLights&&(kt=ss,(Gt=uA).ambientLightColor.needsUpdate=kt,Gt.lightProbe.needsUpdate=kt,Gt.directionalLights.needsUpdate=kt,Gt.directionalLightShadows.needsUpdate=kt,Gt.pointLights.needsUpdate=kt,Gt.pointLightShadows.needsUpdate=kt,Gt.spotLights.needsUpdate=kt,Gt.spotLightShadows.needsUpdate=kt,Gt.rectAreaLights.needsUpdate=kt,Gt.hemisphereLights.needsUpdate=kt),rs&&Re.fog===!0&&Se.refreshFogUniforms(uA,rs),Se.refreshMaterialUniforms(uA,Re,ee,Z,p.state.transmissionRenderTarget[Je.id]),Mn.upload(W,Jo(Le),uA,V));var Gt,kt;if(Re.isShaderMaterial&&Re.uniformsNeedUpdate===!0&&(Mn.upload(W,Jo(Le),uA,V),Re.uniformsNeedUpdate=!1),Re.isSpriteMaterial&&lt.setValue(W,"center",De.center),lt.setValue(W,"modelViewMatrix",De.modelViewMatrix),lt.setValue(W,"normalMatrix",De.normalMatrix),lt.setValue(W,"modelMatrix",De.matrixWorld),Re.isShaderMaterial||Re.isRawShaderMaterial){let Tt=Re.uniformsGroups;for(let os=0,Jh=Tt.length;os<Jh;os++){let el=Tt[os];YA.update(el,CA),YA.bind(el,CA)}}return CA})(E,H,K,Y,q);I.setMaterial(Y,me);let ye=K.index,Ee=1;if(Y.wireframe===!0){if(ye=xe.getWireframeAttribute(K),ye===void 0)return;Ee=2}let Pe=K.drawRange,Ce=K.attributes.position,Ve=Pe.start*Ee,Mt=(Pe.start+Pe.count)*Ee;se!==null&&(Ve=Math.max(Ve,se.start*Ee),Mt=Math.min(Mt,(se.start+se.count)*Ee)),ye!==null?(Ve=Math.max(Ve,0),Mt=Math.min(Mt,ye.count)):Ce!=null&&(Ve=Math.max(Ve,0),Mt=Math.min(Mt,Ce.count));let Yt=Mt-Ve;if(Yt<0||Yt===1/0)return;let St;Ut.setup(q,Y,pe,K,ye);let We=He;if(ye!==null&&(St=ne.get(ye),We=ke,We.setIndex(St)),q.isMesh)Y.wireframe===!0?(I.setLineWidth(Y.wireframeLinewidth*C()),We.setMode(W.LINES)):We.setMode(W.TRIANGLES);else if(q.isLine){let Je=Y.linewidth;Je===void 0&&(Je=1),I.setLineWidth(Je*C()),q.isLineSegments?We.setMode(W.LINES):q.isLineLoop?We.setMode(W.LINE_LOOP):We.setMode(W.LINE_STRIP)}else q.isPoints?We.setMode(W.POINTS):q.isSprite&&We.setMode(W.TRIANGLES);if(q.isBatchedMesh)q._multiDrawInstances!==null?We.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances):We.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)We.renderInstances(Ve,Yt,q.count);else if(K.isInstancedBufferGeometry){let Je=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Zt=Math.min(K.instanceCount,Je);We.renderInstances(Ve,Yt,Zt)}else We.render(Ve,Yt)},this.compile=function(E,H,K=null){K===null&&(K=E),p=fe.get(K),p.init(H),m.push(p),K.traverseVisible((function(q){q.isLight&&q.layers.test(H.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))})),E!==K&&E.traverseVisible((function(q){q.isLight&&q.layers.test(H.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))})),p.setupLights(g._useLegacyLights);let Y=new Set;return E.traverse((function(q){let se=q.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){let pe=se[me];Vo(pe,K,q),Y.add(pe)}else Vo(se,K,q),Y.add(se)})),m.pop(),p=null,Y},this.compileAsync=function(E,H,K=null){let Y=this.compile(E,H,K);return new Promise((q=>{function se(){Y.forEach((function(me){k.get(me).currentProgram.isReady()&&Y.delete(me)})),Y.size!==0?setTimeout(se,10):q(E)}D.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)}))};let is=null;function Go(){RA.stop()}function jo(){RA.start()}let RA=new lh;function Wo(E,H,K,Y){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||le.intersectsSprite(E)){Y&&j.setFromMatrixPosition(E.matrixWorld).applyMatrix4(O);let se=oe.update(E),me=E.material;me.visible&&v.push(E,se,me,K,j.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||le.intersectsObject(E))){let se=oe.update(E),me=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),j.copy(E.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),j.copy(se.boundingSphere.center)),j.applyMatrix4(E.matrixWorld).applyMatrix4(O)),Array.isArray(me)){let pe=se.groups;for(let ye=0,Ee=pe.length;ye<Ee;ye++){let Pe=pe[ye],Ce=me[Pe.materialIndex];Ce&&Ce.visible&&v.push(E,se,Ce,K,j.z,Pe)}}else me.visible&&v.push(E,se,me,K,j.z,null)}}let q=E.children;for(let se=0,me=q.length;se<me;se++)Wo(q[se],H,K,Y)}function Ko(E,H,K,Y){let q=E.opaque,se=E.transmissive,me=E.transparent;p.setupLightsView(K),M===!0&&Te.setGlobalState(g.clippingPlanes,K),Y&&I.viewport(F.copy(Y)),q.length>0&&Pi(q,H,K),se.length>0&&Pi(se,H,K),me.length>0&&Pi(me,H,K),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function qo(E,H,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new lA(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?Bn:HA,minFilter:aA,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1}));let q=p.state.transmissionRenderTarget[Y.id],se=Y.viewport||F;q.setSize(se.z,se.w);let me=g.getRenderTarget();g.setRenderTarget(q),g.getClearColor(G),X=g.getClearAlpha(),X<1&&g.setClearColor(16777215,.5),g.clear();let pe=g.toneMapping;g.toneMapping=_A;let ye=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),M===!0&&Te.setGlobalState(g.clippingPlanes,Y),Pi(E,K,Y),V.updateMultisampleRenderTarget(q),V.updateRenderTargetMipmap(q),D.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Pe=0,Ce=H.length;Pe<Ce;Pe++){let Ve=H[Pe],Mt=Ve.object,Yt=Ve.geometry,St=Ve.material,We=Ve.group;if(St.side===2&&Mt.layers.test(Y.layers)){let Je=St.side;St.side=bt,St.needsUpdate=!0,Xo(Mt,K,Y,Yt,St,We),St.side=Je,St.needsUpdate=!0,Ee=!0}}Ee===!0&&(V.updateMultisampleRenderTarget(q),V.updateRenderTargetMipmap(q))}g.setRenderTarget(me),g.setClearColor(G,X),ye!==void 0&&(Y.viewport=ye),g.toneMapping=pe}function Pi(E,H,K){let Y=H.isScene===!0?H.overrideMaterial:null;for(let q=0,se=E.length;q<se;q++){let me=E[q],pe=me.object,ye=me.geometry,Ee=Y===null?me.material:Y,Pe=me.group;pe.layers.test(K.layers)&&Xo(pe,H,K,ye,Ee,Pe)}}function Xo(E,H,K,Y,q,se){E.onBeforeRender(g,H,K,Y,q,se),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(g,H,K,Y,E,se),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1?(q.side=bt,q.needsUpdate=!0,g.renderBufferDirect(K,H,Y,q,E,se),q.side=Lt,q.needsUpdate=!0,g.renderBufferDirect(K,H,Y,q,E,se),q.side=2):g.renderBufferDirect(K,H,Y,q,E,se),E.onAfterRender(g,H,K,Y,q,se)}function Ii(E,H,K){H.isScene!==!0&&(H=N);let Y=k.get(E),q=p.state.lights,se=p.state.shadowsArray,me=q.state.version,pe=de.getParameters(E,q.state,se,H,K),ye=de.getProgramCacheKey(pe),Ee=Y.programs;Y.environment=E.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(E.isMeshStandardMaterial?Ae:re).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Ee===void 0&&(E.addEventListener("dispose",Ho),Ee=new Map,Y.programs=Ee);let Pe=Ee.get(ye);if(Pe!==void 0){if(Y.currentProgram===Pe&&Y.lightsStateVersion===me)return Yo(E,pe),Pe}else pe.uniforms=de.getUniforms(E),E.onBuild(K,pe,g),E.onBeforeCompile(pe,g),Pe=de.acquireProgram(pe,ye),Ee.set(ye,Pe),Y.uniforms=pe.uniforms;let Ce=Y.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Ce.clippingPlanes=Te.uniform),Yo(E,pe),Y.needsLights=(function(Ve){return Ve.isMeshLambertMaterial||Ve.isMeshToonMaterial||Ve.isMeshPhongMaterial||Ve.isMeshStandardMaterial||Ve.isShadowMaterial||Ve.isShaderMaterial&&Ve.lights===!0})(E),Y.lightsStateVersion=me,Y.needsLights&&(Ce.ambientLightColor.value=q.state.ambient,Ce.lightProbe.value=q.state.probe,Ce.directionalLights.value=q.state.directional,Ce.directionalLightShadows.value=q.state.directionalShadow,Ce.spotLights.value=q.state.spot,Ce.spotLightShadows.value=q.state.spotShadow,Ce.rectAreaLights.value=q.state.rectArea,Ce.ltc_1.value=q.state.rectAreaLTC1,Ce.ltc_2.value=q.state.rectAreaLTC2,Ce.pointLights.value=q.state.point,Ce.pointLightShadows.value=q.state.pointShadow,Ce.hemisphereLights.value=q.state.hemi,Ce.directionalShadowMap.value=q.state.directionalShadowMap,Ce.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ce.spotShadowMap.value=q.state.spotShadowMap,Ce.spotLightMatrix.value=q.state.spotLightMatrix,Ce.spotLightMap.value=q.state.spotLightMap,Ce.pointShadowMap.value=q.state.pointShadowMap,Ce.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.currentProgram=Pe,Y.uniformsList=null,Pe}function Jo(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Mn.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Yo(E,H){let K=k.get(E);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}RA.setAnimationLoop((function(E){is&&is(E)})),typeof self<"u"&&RA.setContext(self),this.setAnimationLoop=function(E){is=E,Xe.setAnimationLoop(E),E===null?RA.stop():RA.start()},Xe.addEventListener("sessionstart",Go),Xe.addEventListener("sessionend",jo),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(x===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(H),H=Xe.getCamera()),E.isScene===!0&&E.onBeforeRender(g,E,H,R),p=fe.get(E,m.length),p.init(H),m.push(p),O.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),le.setFromProjectionMatrix(O),T=this.localClippingEnabled,M=Te.init(this.clippingPlanes,T),v=Ie.get(E,b.length),v.init(),b.push(v),Wo(E,H,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort($,ce);let K=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1;K&&Qe.addToRenderList(v,E),this.info.render.frame++,M===!0&&Te.beginShadows();let Y=p.state.shadowsArray;Ne.render(Y,E,H),M===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=v.opaque,se=v.transmissive;if(p.setupLights(g._useLegacyLights),H.isArrayCamera){let me=H.cameras;if(se.length>0)for(let pe=0,ye=me.length;pe<ye;pe++)qo(q,se,E,me[pe]);K&&Qe.render(E);for(let pe=0,ye=me.length;pe<ye;pe++){let Ee=me[pe];Ko(v,E,Ee,Ee.viewport)}}else se.length>0&&qo(q,se,E,H),K&&Qe.render(E),Ko(v,E,H);R!==null&&(V.updateMultisampleRenderTarget(R),V.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(g,E,H),Ut.resetDefaultState(),L=-1,B=null,m.pop(),m.length>0?(p=m[m.length-1],M===!0&&Te.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,b.pop(),v=b.length>0?b[b.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,H,K){k.get(E.texture).__webglTexture=H,k.get(E.depthTexture).__webglTexture=K;let Y=k.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=K===void 0,Y.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){let K=k.get(E);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,K=0){R=E,w=H,S=K;let Y=!0,q=null,se=!1,me=!1;if(E){let pe=k.get(E);pe.__useDefaultFramebuffer!==void 0?(I.bindFramebuffer(W.FRAMEBUFFER,null),Y=!1):pe.__webglFramebuffer===void 0?V.setupRenderTarget(E):pe.__hasExternalTextures&&V.rebindTextures(E,k.get(E.texture).__webglTexture,k.get(E.depthTexture).__webglTexture);let ye=E.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(me=!0);let Ee=k.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(q=Array.isArray(Ee[H])?Ee[H][K]:Ee[H],se=!0):q=E.samples>0&&V.useMultisampledRTT(E)===!1?k.get(E).__webglMultisampledFramebuffer:Array.isArray(Ee)?Ee[K]:Ee,F.copy(E.viewport),P.copy(E.scissor),U=E.scissorTest}else F.copy(ue).multiplyScalar(ee).floor(),P.copy(J).multiplyScalar(ee).floor(),U=ie;if(I.bindFramebuffer(W.FRAMEBUFFER,q)&&Y&&I.drawBuffers(E,q),I.viewport(F),I.scissor(P),I.setScissorTest(U),se){let pe=k.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,pe.__webglTexture,K)}else if(me){let pe=k.get(E.texture),ye=H||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,pe.__webglTexture,K||0,ye)}L=-1},this.readRenderTargetPixels=function(E,H,K,Y,q,se,me){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(pe=pe[me]),pe){I.bindFramebuffer(W.FRAMEBUFFER,pe);try{let ye=E.texture,Ee=ye.format,Pe=ye.type;if(!y.textureFormatReadable(Ee))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!y.textureTypeReadable(Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=E.width-Y&&K>=0&&K<=E.height-q&&W.readPixels(H,K,Y,q,Nt.convert(Ee),Nt.convert(Pe),se)}finally{let ye=R!==null?k.get(R).__webglFramebuffer:null;I.bindFramebuffer(W.FRAMEBUFFER,ye)}}},this.copyFramebufferToTexture=function(E,H,K=0){let Y=Math.pow(2,-K),q=Math.floor(H.image.width*Y),se=Math.floor(H.image.height*Y);V.setTexture2D(H,0),W.copyTexSubImage2D(W.TEXTURE_2D,K,0,0,E.x,E.y,q,se),I.unbindTexture()},this.copyTextureToTexture=function(E,H,K,Y=0){let q=H.image.width,se=H.image.height,me=Nt.convert(K.format),pe=Nt.convert(K.type);V.setTexture2D(K,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,K.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,K.unpackAlignment),H.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Y,E.x,E.y,q,se,me,pe,H.image.data):H.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Y,E.x,E.y,H.mipmaps[0].width,H.mipmaps[0].height,me,H.mipmaps[0].data):W.texSubImage2D(W.TEXTURE_2D,Y,E.x,E.y,me,pe,H.image),Y===0&&K.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),I.unbindTexture()},this.copyTextureToTexture3D=function(E,H,K,Y,q=0){let se=E.max.x-E.min.x,me=E.max.y-E.min.y,pe=E.max.z-E.min.z,ye=Nt.convert(Y.format),Ee=Nt.convert(Y.type),Pe;if(Y.isData3DTexture)V.setTexture3D(Y,0),Pe=W.TEXTURE_3D;else{if(!Y.isDataArrayTexture&&!Y.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");V.setTexture2DArray(Y,0),Pe=W.TEXTURE_2D_ARRAY}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);let Ce=W.getParameter(W.UNPACK_ROW_LENGTH),Ve=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Mt=W.getParameter(W.UNPACK_SKIP_PIXELS),Yt=W.getParameter(W.UNPACK_SKIP_ROWS),St=W.getParameter(W.UNPACK_SKIP_IMAGES),We=K.isCompressedTexture?K.mipmaps[q]:K.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,We.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,We.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,E.min.x),W.pixelStorei(W.UNPACK_SKIP_ROWS,E.min.y),W.pixelStorei(W.UNPACK_SKIP_IMAGES,E.min.z),K.isDataTexture||K.isData3DTexture?W.texSubImage3D(Pe,q,H.x,H.y,H.z,se,me,pe,ye,Ee,We.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(Pe,q,H.x,H.y,H.z,se,me,pe,ye,We.data):W.texSubImage3D(Pe,q,H.x,H.y,H.z,se,me,pe,ye,Ee,We),W.pixelStorei(W.UNPACK_ROW_LENGTH,Ce),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ve),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Mt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Yt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,St),q===0&&Y.generateMipmaps&&W.generateMipmap(Pe),I.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?V.setTextureCube(E,0):E.isData3DTexture?V.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?V.setTexture2DArray(E,0):V.setTexture2D(E,0),I.unbindTexture()},this.resetState=function(){w=0,S=0,R=null,I.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ao?"display-p3":"srgb",t.unpackColorSpace=Ue.workingColorSpace===Qr?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}};var gc=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ea,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Rt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return rh("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,A){e*=this.stride,A*=t.stride;for(let n=0,i=this.stride;n<i;n++)this.array[e+n]=t.array[A+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),A=new this.constructor(t,this.stride);return A.setUsage(this.usage),A}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pt=new _,pi=class r{constructor(e,t,A,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=A,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,A=this.data.count;t<A;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}getComponent(e,t){let A=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(A=Ht(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Oe(A,this.array)),this.data.array[e*this.data.stride+this.offset+t]=A,this}setX(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ht(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ht(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ht(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ht(t,this.array)),t}setXY(e,t,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=Oe(t,this.array),A=Oe(A,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this}setXYZ(e,t,A,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Oe(t,this.array),A=Oe(A,this.array),n=Oe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=n,this}setXYZW(e,t,A,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Oe(t,this.array),A=Oe(A,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=A,this.data.array[e+2]=n,this.data.array[e+3]=i,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let n=A*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)t.push(this.data.array[n+i])}return new qe(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let A=0;A<this.count;A++){let n=A*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)t.push(this.data.array[n+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Kp=new _,qp=new _,Xp=new _,Jp=new te,Yp=new te,Zp=new he,Qp=new _,$p=new _,ef=new _,tf=new te,Af=new te,nf=new te;var rf=new _,sf=new _;var bc=new _,vc=new Be,xc=new Be,tp=new _,yc=new he,tr=new _,Bs=new dt,_c=new he,Hs=new Ln,Rr=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Al,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new et),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let A=0;A<t.count;A++)this.getVertexPosition(A,tr),this.boundingBox.expandByPoint(tr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let A=0;A<t.count;A++)this.getVertexPosition(A,tr),this.boundingSphere.expandByPoint(tr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let A=this.material,n=this.matrixWorld;A!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),e.ray.intersectsSphere(Bs)!==!1&&(_c.copy(n).invert(),Hs.copy(e.ray).applyMatrix4(_c),this.boundingBox!==null&&Hs.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Hs)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Be,t=this.geometry.attributes.skinWeight;for(let A=0,n=t.count;A<n;A++){e.fromBufferAttribute(t,A);let i=1/e.manhattanLength();i!==1/0?e.multiplyScalar(i):e.set(1,0,0,0),t.setXYZW(A,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ru?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let A=this.skeleton,n=this.geometry;vc.fromBufferAttribute(n.attributes.skinIndex,e),xc.fromBufferAttribute(n.attributes.skinWeight,e),bc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let i=0;i<4;i++){let s=xc.getComponent(i);if(s!==0){let a=vc.getComponent(i);yc.multiplyMatrices(A.bones[a].matrixWorld,A.boneInverses[a]),t.addScaledVector(tp.copy(bc).applyMatrix4(yc),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},fi=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dn=class extends rt{constructor(e=null,t=1,A=1,n,i,s,a,o,l=1003,c=1003,h,u){super(null,s,a,o,l,c,n,i,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:A},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mc=new he,Ap=new he,Cr=class r{constructor(e=[],t=[]){this.uuid=Rt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let A=0,n=this.bones.length;A<n;A++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let A=new he;this.bones[e]&&A.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(A)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let A=this.bones[e];A&&A.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let A=this.bones[e];A&&(A.parent&&A.parent.isBone?(A.matrix.copy(A.parent.matrixWorld).invert(),A.matrix.multiply(A.matrixWorld)):A.matrix.copy(A.matrixWorld),A.matrix.decompose(A.position,A.quaternion,A.scale))}}update(){let e=this.bones,t=this.boneInverses,A=this.boneMatrices,n=this.boneTexture;for(let i=0,s=e.length;i<s;i++){let a=e[i]?e[i].matrixWorld:Ap;Mc.multiplyMatrices(a,t[i]),Mc.toArray(A,16*i)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let A=new Dn(t,e,e,wt,Wt);return A.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=A,this}getBoneByName(e){for(let t=0,A=this.bones.length;t<A;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let A=0,n=e.bones.length;A<n;A++){let i=e.bones[A],s=t[i];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",i),s=new fi),this.bones.push(s),this.boneInverses.push(new he().fromArray(e.boneInverses[A]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,A=this.boneInverses;for(let n=0,i=t.length;n<i;n++){let s=t[n];e.bones.push(s.uuid);let a=A[n];e.boneInverses.push(a.toArray())}return e}},GA=class extends qe{constructor(e,t,A,n=1){super(e,t,A),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pn=new he,Sc=new he,Ar=[],Tc=new et,np=new he,$n=new $e,ei=new dt,Lr=class extends $e{constructor(e,t,A){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new GA(new Float32Array(16*A),16),this.instanceColor=null,this.morphTexture=null,this.count=A,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<A;n++)this.setMatrixAt(n,np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new et),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let A=0;A<t;A++)this.getMatrixAt(A,pn),Tc.copy(e.boundingBox).applyMatrix4(pn),this.boundingBox.union(Tc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let A=0;A<t;A++)this.getMatrixAt(A,pn),ei.copy(e.boundingSphere).applyMatrix4(pn),this.boundingSphere.union(ei)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let A=t.morphTargetInfluences,n=this.morphTexture.source.data.data,i=e*(A.length+1)+1;for(let s=0;s<A.length;s++)A[s]=n[i+s]}raycast(e,t){let A=this.matrixWorld,n=this.count;if($n.geometry=this.geometry,$n.material=this.material,$n.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ei.copy(this.boundingSphere),ei.applyMatrix4(A),e.ray.intersectsSphere(ei)!==!1))for(let i=0;i<n;i++){this.getMatrixAt(i,pn),Sc.multiplyMatrices(A,pn),$n.matrixWorld=Sc,$n.raycast(e,Ar);for(let s=0,a=Ar.length;s<a;s++){let o=Ar[s];o.instanceId=i,o.object=this,t.push(o)}Ar.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new GA(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let A=t.morphTargetInfluences,n=A.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(n*this.count),n,this.count,Zc,Wt));let i=this.morphTexture.source.data.data,s=0;for(let l=0;l<A.length;l++)s+=A[l];let a=this.geometry.morphTargetsRelative?1:1-s,o=n*e;i[o]=a,i.set(A,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ba=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let A=this.pool,n=this.list;this.index>=A.length&&A.push({start:-1,count:-1,z:-1});let i=A[this.index];n.push(i),this.index++,i.start=e.start,i.count=e.count,i.z=t}reset(){this.list.length=0,this.index=0}};var af=new he,of=new he,lf=new he,cf=new he,hf=new Nn,uf=new et,df=new dt,pf=new _,ff=new ba,mf=new $e;var On=class extends yt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pr=new _,Ir=new _,Ec=new he,ti=new Ln,nr=new dt,Vs=new _,wc=new _,kn=class extends Ke{constructor(e=new Fe,t=new On){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,A=[0];for(let n=1,i=t.count;n<i;n++)Pr.fromBufferAttribute(t,n-1),Ir.fromBufferAttribute(t,n),A[n]=A[n-1],A[n]+=Pr.distanceTo(Ir);e.setAttribute("lineDistance",new be(A,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let A=this.geometry,n=this.matrixWorld,i=e.params.Line.threshold,s=A.drawRange;if(A.boundingSphere===null&&A.computeBoundingSphere(),nr.copy(A.boundingSphere),nr.applyMatrix4(n),nr.radius+=i,e.ray.intersectsSphere(nr)===!1)return;Ec.copy(n).invert(),ti.copy(e.ray).applyMatrix4(Ec);let a=i/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=this.isLineSegments?2:1,c=A.index,h=A.attributes.position;if(c!==null){let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);for(let f=u,v=d-1;f<v;f+=l){let p=c.getX(f),b=c.getX(f+1),m=ir(this,e,ti,o,p,b);m&&t.push(m)}if(this.isLineLoop){let f=c.getX(d-1),v=c.getX(u),p=ir(this,e,ti,o,f,v);p&&t.push(p)}}else{let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let f=u,v=d-1;f<v;f+=l){let p=ir(this,e,ti,o,f,f+1);p&&t.push(p)}if(this.isLineLoop){let f=ir(this,e,ti,o,d-1,u);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let A=e[t[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,i=A.length;n<i;n++){let s=A[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}};function ir(r,e,t,A,n,i){let s=r.geometry.attributes.position;if(Pr.fromBufferAttribute(s,n),Ir.fromBufferAttribute(s,i),t.distanceSqToSegment(Pr,Ir,Vs,wc)>A)return;Vs.applyMatrix4(r.matrixWorld);let a=e.ray.origin.distanceTo(Vs);return a<e.near||a>e.far?void 0:{distance:a,point:wc.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,object:r}}var Rc=new _,Cc=new _,mi=class extends kn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,A=[];for(let n=0,i=t.count;n<i;n+=2)Rc.fromBufferAttribute(t,n),Cc.fromBufferAttribute(t,n+1),A[n]=n===0?0:A[n-1],A[n+1]=A[n]+Rc.distanceTo(Cc);e.setAttribute("lineDistance",new be(A,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nr=class extends kn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},gi=class extends yt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lc=new he,va=new Ln,rr=new dt,sr=new _,Ur=class extends Ke{constructor(e=new Fe,t=new gi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let A=this.geometry,n=this.matrixWorld,i=e.params.Points.threshold,s=A.drawRange;if(A.boundingSphere===null&&A.computeBoundingSphere(),rr.copy(A.boundingSphere),rr.applyMatrix4(n),rr.radius+=i,e.ray.intersectsSphere(rr)===!1)return;Lc.copy(n).invert(),va.copy(e.ray).applyMatrix4(Lc);let a=i/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=A.index,c=A.attributes.position;if(l!==null)for(let h=Math.max(0,s.start),u=Math.min(l.count,s.start+s.count);h<u;h++){let d=l.getX(h);sr.fromBufferAttribute(c,d),Pc(sr,d,o,n,e,t,this)}else for(let h=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);h<u;h++)sr.fromBufferAttribute(c,h),Pc(sr,h,o,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let A=e[t[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,i=A.length;n<i;n++){let s=A[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}};function Pc(r,e,t,A,n,i,s){let a=va.distanceSqToPoint(r);if(a<t){let o=new _;va.closestPointToPoint(r,o),o.applyMatrix4(A);let l=n.ray.origin.distanceTo(o);if(l<n.near||l>n.far)return;i.push({distance:l,distanceToRay:Math.sqrt(a),point:o,index:e,face:null,object:s})}}var Ic=class extends rt{constructor(e,t,A,n,i,s,a,o,l){super(e,t,A,n,i,s,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let A=this.getUtoTmapping(e);return this.getPoint(A,t)}getPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return t}getSpacedPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPointAt(A/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],A,n=this.getPoint(0),i=0;t.push(0);for(let s=1;s<=e;s++)A=this.getPoint(s/e),i+=A.distanceTo(n),t.push(i),n=A;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let A=this.getLengths(),n=0,i=A.length,s;s=t||e*A[i-1];let a,o=0,l=i-1;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),a=A[n]-s,a<0)o=n+1;else{if(!(a>0)){l=n;break}l=n-1}if(n=l,A[n]===s)return n/(i-1);let c=A[n];return(n+(s-c)/(A[n+1]-c))/(i-1)}getTangent(e,t){let n=e-1e-4,i=e+1e-4;n<0&&(n=0),i>1&&(i=1);let s=this.getPoint(n),a=this.getPoint(i),o=t||(s.isVector2?new te:new _);return o.copy(a).sub(s).normalize(),o}getTangentAt(e,t){let A=this.getUtoTmapping(e);return this.getTangent(A,t)}computeFrenetFrames(e,t){let A=new _,n=[],i=[],s=[],a=new _,o=new he;for(let d=0;d<=e;d++){let f=d/e;n[d]=this.getTangentAt(f,new _)}i[0]=new _,s[0]=new _;let l=Number.MAX_VALUE,c=Math.abs(n[0].x),h=Math.abs(n[0].y),u=Math.abs(n[0].z);c<=l&&(l=c,A.set(1,0,0)),h<=l&&(l=h,A.set(0,1,0)),u<=l&&A.set(0,0,1),a.crossVectors(n[0],A).normalize(),i[0].crossVectors(n[0],a),s[0].crossVectors(n[0],i[0]);for(let d=1;d<=e;d++){if(i[d]=i[d-1].clone(),s[d]=s[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ze(n[d-1].dot(n[d]),-1,1));i[d].applyMatrix4(o.makeRotationAxis(a,f))}s[d].crossVectors(n[d],i[d])}if(t===!0){let d=Math.acos(Ze(i[0].dot(i[e]),-1,1));d/=e,n[0].dot(a.crossVectors(i[0],i[e]))>0&&(d=-d);for(let f=1;f<=e;f++)i[f].applyMatrix4(o.makeRotationAxis(n[f],d*f)),s[f].crossVectors(n[f],i[f])}return{tangents:n,normals:i,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bi=class extends Pt{constructor(e=0,t=0,A=1,n=1,i=0,s=2*Math.PI,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=A,this.yRadius=n,this.aStartAngle=i,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new te){let A=t,n=2*Math.PI,i=this.aEndAngle-this.aStartAngle,s=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=n;for(;i>n;)i-=n;i<Number.EPSILON&&(i=s?0:n),this.aClockwise!==!0||s||(i===n?i=-n:i-=n);let a=this.aStartAngle+e*i,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return A.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xa=class extends bi{constructor(e,t,A,n,i,s){super(e,t,A,A,n,i,s),this.isArcCurve=!0,this.type="ArcCurve"}};function io(){let r=0,e=0,t=0,A=0;function n(i,s,a,o){r=i,e=a,t=-3*i+3*s-2*a-o,A=2*i-2*s+a+o}return{initCatmullRom:function(i,s,a,o,l){n(s,a,l*(a-i),l*(o-s))},initNonuniformCatmullRom:function(i,s,a,o,l,c,h){let u=(s-i)/l-(a-i)/(l+c)+(a-s)/c,d=(a-s)/c-(o-s)/(c+h)+(o-a)/h;u*=c,d*=c,n(s,a,u,d)},calc:function(i){let s=i*i;return r+e*i+t*s+A*(s*i)}}}var ar=new _,Gs=new io,js=new io,Ws=new io,ya=class extends Pt{constructor(e=[],t=!1,A="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=A,this.tension=n}getPoint(e,t=new _){let A=t,n=this.points,i=n.length,s=(i-(this.closed?0:1))*e,a,o,l=Math.floor(s),c=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/i)+1)*i:c===0&&l===i-1&&(l=i-2,c=1),this.closed||l>0?a=n[(l-1)%i]:(ar.subVectors(n[0],n[1]).add(n[0]),a=ar);let h=n[l%i],u=n[(l+1)%i];if(this.closed||l+2<i?o=n[(l+2)%i]:(ar.subVectors(n[i-1],n[i-2]).add(n[i-1]),o=ar),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(a.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(o),d);v<1e-4&&(v=1),f<1e-4&&(f=v),p<1e-4&&(p=v),Gs.initNonuniformCatmullRom(a.x,h.x,u.x,o.x,f,v,p),js.initNonuniformCatmullRom(a.y,h.y,u.y,o.y,f,v,p),Ws.initNonuniformCatmullRom(a.z,h.z,u.z,o.z,f,v,p)}else this.curveType==="catmullrom"&&(Gs.initCatmullRom(a.x,h.x,u.x,o.x,this.tension),js.initCatmullRom(a.y,h.y,u.y,o.y,this.tension),Ws.initCatmullRom(a.z,h.z,u.z,o.z,this.tension));return A.set(Gs.calc(c),js.calc(c),Ws.calc(c)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let n=e.points[t];this.points.push(new _().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nc(r,e,t,A,n){let i=.5*(A-e),s=.5*(n-t),a=r*r;return(2*t-2*A+i+s)*(r*a)+(-3*t+3*A-2*i-s)*a+i*r+t}function si(r,e,t,A){return(function(n,i){let s=1-n;return s*s*i})(r,e)+(function(n,i){return 2*(1-n)*n*i})(r,t)+(function(n,i){return n*n*i})(r,A)}function ai(r,e,t,A,n){return(function(i,s){let a=1-i;return a*a*a*s})(r,e)+(function(i,s){let a=1-i;return 3*a*a*i*s})(r,t)+(function(i,s){return 3*(1-i)*i*i*s})(r,A)+(function(i,s){return i*i*i*s})(r,n)}var Dr=class extends Pt{constructor(e=new te,t=new te,A=new te,n=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=A,this.v3=n}getPoint(e,t=new te){let A=t,n=this.v0,i=this.v1,s=this.v2,a=this.v3;return A.set(ai(e,n.x,i.x,s.x,a.x),ai(e,n.y,i.y,s.y,a.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Pt{constructor(e=new _,t=new _,A=new _,n=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=A,this.v3=n}getPoint(e,t=new _){let A=t,n=this.v0,i=this.v1,s=this.v2,a=this.v3;return A.set(ai(e,n.x,i.x,s.x,a.x),ai(e,n.y,i.y,s.y,a.y),ai(e,n.z,i.z,s.z,a.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends Pt{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Pt{constructor(e=new _,t=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new _){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends Pt{constructor(e=new te,t=new te,A=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new te){let A=t,n=this.v0,i=this.v1,s=this.v2;return A.set(si(e,n.x,i.x,s.x),si(e,n.y,i.y,s.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends Pt{constructor(e=new _,t=new _,A=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new _){let A=t,n=this.v0,i=this.v1,s=this.v2;return A.set(si(e,n.x,i.x,s.x),si(e,n.y,i.y,s.y),si(e,n.z,i.z,s.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends Pt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let A=t,n=this.points,i=(n.length-1)*e,s=Math.floor(i),a=i-s,o=n[s===0?s:s-1],l=n[s],c=n[s>n.length-2?n.length-1:s+1],h=n[s>n.length-3?n.length-1:s+2];return A.set(Nc(a,o.x,l.x,c.x,h.x),Nc(a,o.y,l.y,c.y,h.y)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let n=e.points[t];this.points.push(new te().fromArray(n))}return this}},Br=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:ya,CubicBezierCurve:Dr,CubicBezierCurve3:_a,EllipseCurve:bi,LineCurve:Or,LineCurve3:Ma,QuadraticBezierCurve:kr,QuadraticBezierCurve3:Fr,SplineCurve:zr}),Sa=class extends Pt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let A=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Br[A](t,e))}return this}getPoint(e,t){let A=e*this.getLength(),n=this.getCurveLengths(),i=0;for(;i<n.length;){if(n[i]>=A){let s=n[i]-A,a=this.curves[i],o=a.getLength(),l=o===0?0:1-s/o;return a.getPointAt(l,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let A=0,n=this.curves.length;A<n;A++)t+=this.curves[A].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],A;for(let n=0,i=this.curves;n<i.length;n++){let s=i[n],a=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];A&&A.equals(c)||(t.push(c),A=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,A=this.curves.length;t<A;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,A=e.curves.length;t<A;t++){let n=e.curves[t];this.curves.push(new Br[n.type]().fromJSON(n))}return this}},vi=class extends Sa{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,A=e.length;t<A;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let A=new Or(this.currentPoint.clone(),new te(e,t));return this.curves.push(A),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,A,n){let i=new kr(this.currentPoint.clone(),new te(e,t),new te(A,n));return this.curves.push(i),this.currentPoint.set(A,n),this}bezierCurveTo(e,t,A,n,i,s){let a=new Dr(this.currentPoint.clone(),new te(e,t),new te(A,n),new te(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),A=new zr(t);return this.curves.push(A),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,A,n,i,s){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,A,n,i,s),this}absarc(e,t,A,n,i,s){return this.absellipse(e,t,A,A,n,i,s),this}ellipse(e,t,A,n,i,s,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,A,n,i,s,a,o),this}absellipse(e,t,A,n,i,s,a,o){let l=new bi(e,t,A,n,i,s,a,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hr=class r extends Fe{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,A=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:A,phiLength:n},t=Math.floor(t),n=Ze(n,0,2*Math.PI);let i=[],s=[],a=[],o=[],l=[],c=1/t,h=new _,u=new te,d=new _,f=new _,v=new _,p=0,b=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:p=e[m+1].x-e[m].x,b=e[m+1].y-e[m].y,d.x=1*b,d.y=-p,d.z=0*b,v.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case e.length-1:o.push(v.x,v.y,v.z);break;default:p=e[m+1].x-e[m].x,b=e[m+1].y-e[m].y,d.x=1*b,d.y=-p,d.z=0*b,f.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),o.push(d.x,d.y,d.z),v.copy(f)}for(let m=0;m<=t;m++){let g=A+m*c*n,x=Math.sin(g),w=Math.cos(g);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*x,h.y=e[S].y,h.z=e[S].x*w,s.push(h.x,h.y,h.z),u.x=m/t,u.y=S/(e.length-1),a.push(u.x,u.y);let R=o[3*S+0]*x,L=o[3*S+1],B=o[3*S+0]*w;l.push(R,L,B)}}for(let m=0;m<t;m++)for(let g=0;g<e.length-1;g++){let x=g+m*e.length,w=x,S=x+e.length,R=x+e.length+1,L=x+1;i.push(w,S,L),i.push(R,L,S)}this.setIndex(i),this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(a,2)),this.setAttribute("normal",new be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ta=class r extends Hr{constructor(e=1,t=1,A=4,n=8){let i=new vi;i.absarc(0,-t/2,e,1.5*Math.PI,0),i.absarc(0,t/2,e,0,.5*Math.PI),super(i.getPoints(A),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:A,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Ea=class r extends Fe{constructor(e=1,t=32,A=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:A,thetaLength:n},t=Math.max(3,t);let i=[],s=[],a=[],o=[],l=new _,c=new te;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=A+h/t*n;l.x=e*Math.cos(d),l.y=e*Math.sin(d),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[u]/e+1)/2,c.y=(s[u+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)i.push(h,h+1,0);this.setIndex(i),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vr=class r extends Fe{constructor(e=1,t=1,A=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:A,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o};let l=this;n=Math.floor(n),i=Math.floor(i);let c=[],h=[],u=[],d=[],f=0,v=[],p=A/2,b=0;function m(g){let x=f,w=new te,S=new _,R=0,L=g===!0?e:t,B=g===!0?1:-1;for(let P=1;P<=n;P++)h.push(0,p*B,0),u.push(0,B,0),d.push(.5,.5),f++;let F=f;for(let P=0;P<=n;P++){let U=P/n*o+a,G=Math.cos(U),X=Math.sin(U);S.x=L*X,S.y=p*B,S.z=L*G,h.push(S.x,S.y,S.z),u.push(0,B,0),w.x=.5*G+.5,w.y=.5*X*B+.5,d.push(w.x,w.y),f++}for(let P=0;P<n;P++){let U=x+P,G=F+P;g===!0?c.push(G,G+1,U):c.push(G+1,G,U),R+=3}l.addGroup(b,R,g===!0?1:2),b+=R}(function(){let g=new _,x=new _,w=0,S=(t-e)/A;for(let R=0;R<=i;R++){let L=[],B=R/i,F=B*(t-e)+e;for(let P=0;P<=n;P++){let U=P/n,G=U*o+a,X=Math.sin(G),Q=Math.cos(G);x.x=F*X,x.y=-B*A+p,x.z=F*Q,h.push(x.x,x.y,x.z),g.set(X,S,Q).normalize(),u.push(g.x,g.y,g.z),d.push(U,1-B),L.push(f++)}v.push(L)}for(let R=0;R<n;R++)for(let L=0;L<i;L++){let B=v[L][R],F=v[L+1][R],P=v[L+1][R+1],U=v[L][R+1];c.push(B,F,U),c.push(F,P,U),w+=6}l.addGroup(b,w,0),b+=w})(),s===!1&&(e>0&&m(!0),t>0&&m(!1)),this.setIndex(c),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wa=class r extends Vr{constructor(e=1,t=1,A=32,n=1,i=!1,s=0,a=2*Math.PI){super(0,e,t,A,n,i,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:A,heightSegments:n,openEnded:i,thetaStart:s,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jA=class r extends Fe{constructor(e=[],t=[],A=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:A,detail:n};let i=[],s=[];function a(u,d,f,v){let p=v+1,b=[];for(let m=0;m<=p;m++){b[m]=[];let g=u.clone().lerp(f,m/p),x=d.clone().lerp(f,m/p),w=p-m;for(let S=0;S<=w;S++)b[m][S]=S===0&&m===p?g:g.clone().lerp(x,S/w)}for(let m=0;m<p;m++)for(let g=0;g<2*(p-m)-1;g++){let x=Math.floor(g/2);g%2==0?(o(b[m][x+1]),o(b[m+1][x]),o(b[m][x])):(o(b[m][x+1]),o(b[m+1][x+1]),o(b[m+1][x]))}}function o(u){i.push(u.x,u.y,u.z)}function l(u,d){let f=3*u;d.x=e[f+0],d.y=e[f+1],d.z=e[f+2]}function c(u,d,f,v){v<0&&u.x===1&&(s[d]=u.x-1),f.x===0&&f.z===0&&(s[d]=v/2/Math.PI+.5)}function h(u){return Math.atan2(u.z,-u.x)}(function(u){let d=new _,f=new _,v=new _;for(let p=0;p<t.length;p+=3)l(t[p+0],d),l(t[p+1],f),l(t[p+2],v),a(d,f,v,u)})(n),(function(u){let d=new _;for(let f=0;f<i.length;f+=3)d.x=i[f+0],d.y=i[f+1],d.z=i[f+2],d.normalize().multiplyScalar(u),i[f+0]=d.x,i[f+1]=d.y,i[f+2]=d.z})(A),(function(){let u=new _;for(let f=0;f<i.length;f+=3){u.x=i[f+0],u.y=i[f+1],u.z=i[f+2];let v=h(u)/2/Math.PI+.5,p=(d=u,Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))/Math.PI+.5);s.push(v,1-p)}var d;(function(){let f=new _,v=new _,p=new _,b=new _,m=new te,g=new te,x=new te;for(let w=0,S=0;w<i.length;w+=9,S+=6){f.set(i[w+0],i[w+1],i[w+2]),v.set(i[w+3],i[w+4],i[w+5]),p.set(i[w+6],i[w+7],i[w+8]),m.set(s[S+0],s[S+1]),g.set(s[S+2],s[S+3]),x.set(s[S+4],s[S+5]),b.copy(f).add(v).add(p).divideScalar(3);let R=h(b);c(m,S+0,f,R),c(g,S+2,v,R),c(x,S+4,p,R)}})(),(function(){for(let f=0;f<s.length;f+=6){let v=s[f+0],p=s[f+2],b=s[f+4],m=Math.max(v,p,b),g=Math.min(v,p,b);m>.9&&g<.1&&(v<.2&&(s[f+0]+=1),p<.2&&(s[f+2]+=1),b<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new be(i,3)),this.setAttribute("normal",new be(i.slice(),3)),this.setAttribute("uv",new be(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Ra=class r extends jA{constructor(e=1,t=0){let A=(1+Math.sqrt(5))/2,n=1/A;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-A,0,-n,A,0,n,-A,0,n,A,-n,-A,0,-n,A,0,n,-A,0,n,A,0,-A,0,-n,A,0,-n,-A,0,n,A,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},or=new _,lr=new _,Ks=new _,cr=new FA,Ca=class extends Fe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),i=Math.cos(yn*t),s=e.getIndex(),a=e.getAttribute("position"),o=s?s.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),u={},d=[];for(let f=0;f<o;f+=3){s?(l[0]=s.getX(f),l[1]=s.getX(f+1),l[2]=s.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:v,b:p,c:b}=cr;if(v.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),b.fromBufferAttribute(a,l[2]),cr.getNormal(Ks),h[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,h[1]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,h[2]=`${Math.round(b.x*n)},${Math.round(b.y*n)},${Math.round(b.z*n)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let m=0;m<3;m++){let g=(m+1)%3,x=h[m],w=h[g],S=cr[c[m]],R=cr[c[g]],L=`${x}_${w}`,B=`${w}_${x}`;B in u&&u[B]?(Ks.dot(u[B].normal)<=i&&(d.push(S.x,S.y,S.z),d.push(R.x,R.y,R.z)),u[B]=null):L in u||(u[L]={index0:l[m],index1:l[g],normal:Ks.clone()})}}for(let f in u)if(u[f]){let{index0:v,index1:p}=u[f];or.fromBufferAttribute(a,v),lr.fromBufferAttribute(a,p),d.push(or.x,or.y,or.z),d.push(lr.x,lr.y,lr.z)}this.setAttribute("position",new be(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Gr=class extends vi{constructor(e){super(e),this.uuid=Rt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let A=0,n=this.holes.length;A<n;A++)t[A]=this.holes[A].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,A=this.holes.length;t<A;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,A=e.holes.length;t<A;t++){let n=e.holes[t];this.holes.push(new vi().fromJSON(n))}return this}},ip=function(r,e,t=2){let A=e&&e.length,n=A?e[0]*t:r.length,i=Uc(r,0,n,t,!0),s=[];if(!i||i.next===i.prev)return s;let a,o,l,c,h,u,d;if(A&&(i=(function(f,v,p,b){let m=[],g,x,w,S,R;for(g=0,x=v.length;g<x;g++)w=v[g]*b,S=g<x-1?v[g+1]*b:f.length,R=Uc(f,w,S,b,!1),R===R.next&&(R.steiner=!0),m.push(up(R));for(m.sort(lp),g=0;g<m.length;g++)p=cp(m[g],p);return p})(r,e,i,t)),r.length>80*t){a=l=r[0],o=c=r[1];for(let f=t;f<n;f+=t)h=r[f],u=r[f+1],h<a&&(a=h),u<o&&(o=u),h>l&&(l=h),u>c&&(c=u);d=Math.max(l-a,c-o),d=d!==0?32767/d:0}return xi(i,s,t,a,o,d,0),s};function Uc(r,e,t,A,n){let i,s;if(n===(function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,A)>0)for(i=e;i<t;i+=A)s=Dc(i,r[i],r[i+1],s);else for(i=t-A;i>=e;i-=A)s=Dc(i,r[i],r[i+1],s);return s&&es(s,s.next)&&(_i(s),s=s.next),s}function WA(r,e){if(!r)return r;e||(e=r);let t,A=r;do if(t=!1,A.steiner||!es(A,A.next)&&je(A.prev,A,A.next)!==0)A=A.next;else{if(_i(A),A=e=A.prev,A===A.next)break;t=!0}while(t||A!==e);return e}function xi(r,e,t,A,n,i,s){if(!r)return;!s&&i&&(function(c,h,u,d){let f=c;do f.z===0&&(f.z=La(f.x,f.y,h,u,d)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==c);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let p,b,m,g,x,w,S,R,L=1;do{for(b=v,v=null,x=null,w=0;b;){for(w++,m=b,S=0,p=0;p<L&&(S++,m=m.nextZ,m);p++);for(R=L;S>0||R>0&&m;)S!==0&&(R===0||!m||b.z<=m.z)?(g=b,b=b.nextZ,S--):(g=m,m=m.nextZ,R--),x?x.nextZ=g:v=g,g.prevZ=x,x=g;b=m}x.nextZ=null,L*=2}while(w>1)})(f)})(r,A,n,i);let a,o,l=r;for(;r.prev!==r.next;)if(a=r.prev,o=r.next,i?sp(r,A,n,i):rp(r))e.push(a.i/t|0),e.push(r.i/t|0),e.push(o.i/t|0),_i(r),r=o.next,l=o.next;else if((r=o)===l){s?s===1?xi(r=ap(WA(r),e,t),e,t,A,n,i,2):s===2&&op(r,e,t,A,n,i):xi(WA(r),e,t,A,n,i,1);break}}function rp(r){let e=r.prev,t=r,A=r.next;if(je(e,t,A)>=0)return!1;let n=e.x,i=t.x,s=A.x,a=e.y,o=t.y,l=A.y,c=n<i?n<s?n:s:i<s?i:s,h=a<o?a<l?a:l:o<l?o:l,u=n>i?n>s?n:s:i>s?i:s,d=a>o?a>l?a:l:o>l?o:l,f=A.next;for(;f!==e;){if(f.x>=c&&f.x<=u&&f.y>=h&&f.y<=d&&vn(n,a,i,o,s,l,f.x,f.y)&&je(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function sp(r,e,t,A){let n=r.prev,i=r,s=r.next;if(je(n,i,s)>=0)return!1;let a=n.x,o=i.x,l=s.x,c=n.y,h=i.y,u=s.y,d=a<o?a<l?a:l:o<l?o:l,f=c<h?c<u?c:u:h<u?h:u,v=a>o?a>l?a:l:o>l?o:l,p=c>h?c>u?c:u:h>u?h:u,b=La(d,f,e,t,A),m=La(v,p,e,t,A),g=r.prevZ,x=r.nextZ;for(;g&&g.z>=b&&x&&x.z<=m;){if(g.x>=d&&g.x<=v&&g.y>=f&&g.y<=p&&g!==n&&g!==s&&vn(a,c,o,h,l,u,g.x,g.y)&&je(g.prev,g,g.next)>=0||(g=g.prevZ,x.x>=d&&x.x<=v&&x.y>=f&&x.y<=p&&x!==n&&x!==s&&vn(a,c,o,h,l,u,x.x,x.y)&&je(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;g&&g.z>=b;){if(g.x>=d&&g.x<=v&&g.y>=f&&g.y<=p&&g!==n&&g!==s&&vn(a,c,o,h,l,u,g.x,g.y)&&je(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;x&&x.z<=m;){if(x.x>=d&&x.x<=v&&x.y>=f&&x.y<=p&&x!==n&&x!==s&&vn(a,c,o,h,l,u,x.x,x.y)&&je(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ap(r,e,t){let A=r;do{let n=A.prev,i=A.next.next;!es(n,i)&&fh(n,A,A.next,i)&&yi(n,i)&&yi(i,n)&&(e.push(n.i/t|0),e.push(A.i/t|0),e.push(i.i/t|0),_i(A),_i(A.next),A=r=i),A=A.next}while(A!==r);return WA(A)}function op(r,e,t,A,n,i){let s=r;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&dp(s,a)){let o=mh(s,a);return s=WA(s,s.next),o=WA(o,o.next),xi(s,e,t,A,n,i,0),void xi(o,e,t,A,n,i,0)}a=a.next}s=s.next}while(s!==r)}function lp(r,e){return r.x-e.x}function cp(r,e){let t=(function(n,i){let s,a=i,o=-1/0,l=n.x,c=n.y;do{if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let p=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(p<=l&&p>o&&(o=p,s=a.x<a.next.x?a:a.next,p===l))return s}a=a.next}while(a!==i);if(!s)return null;let h=s,u=s.x,d=s.y,f,v=1/0;a=s;do l>=a.x&&a.x>=u&&l!==a.x&&vn(c<d?l:o,c,u,d,c<d?o:l,c,a.x,a.y)&&(f=Math.abs(c-a.y)/(l-a.x),yi(a,n)&&(f<v||f===v&&(a.x>s.x||a.x===s.x&&hp(s,a)))&&(s=a,v=f)),a=a.next;while(a!==h);return s})(r,e);if(!t)return e;let A=mh(t,r);return WA(A,A.next),WA(t,t.next)}function hp(r,e){return je(r.prev,r,e.prev)<0&&je(e.next,r,r.next)<0}function La(r,e,t,A,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-A)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function up(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function vn(r,e,t,A,n,i,s,a){return(n-s)*(e-a)>=(r-s)*(i-a)&&(r-s)*(A-a)>=(t-s)*(e-a)&&(t-s)*(i-a)>=(n-s)*(A-a)}function dp(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,A){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==A.i&&n.next.i!==A.i&&fh(n,n.next,t,A))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(yi(r,e)&&yi(e,r)&&(function(t,A){let n=t,i=!1,s=(t.x+A.x)/2,a=(t.y+A.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i})(r,e)&&(je(r.prev,r,e.prev)||je(r,e.prev,e))||es(r,e)&&je(r.prev,r,r.next)>0&&je(e.prev,e,e.next)>0)}function je(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function es(r,e){return r.x===e.x&&r.y===e.y}function fh(r,e,t,A){let n=ur(je(r,e,t)),i=ur(je(r,e,A)),s=ur(je(t,A,r)),a=ur(je(t,A,e));return n!==i&&s!==a||!(n!==0||!hr(r,t,e))||!(i!==0||!hr(r,A,e))||!(s!==0||!hr(t,r,A))||!(a!==0||!hr(t,e,A))}function hr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ur(r){return r>0?1:r<0?-1:0}function yi(r,e){return je(r.prev,r,r.next)<0?je(r,e,r.next)>=0&&je(r,r.prev,e)>=0:je(r,e,r.prev)<0||je(r,r.next,e)<0}function mh(r,e){let t=new Pa(r.i,r.x,r.y),A=new Pa(e.i,e.x,e.y),n=r.next,i=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,A.next=t,t.prev=A,i.next=A,A.prev=i,A}function Dc(r,e,t,A){let n=new Pa(r,e,t);return A?(n.next=A.next,n.prev=A,A.next.prev=n,A.next=n):(n.prev=n,n.next=n),n}function _i(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Pa(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var MA=class r{static area(e){let t=e.length,A=0;for(let n=t-1,i=0;i<t;n=i++)A+=e[n].x*e[i].y-e[i].x*e[n].y;return .5*A}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let A=[],n=[],i=[];Oc(e),kc(A,e);let s=e.length;t.forEach(Oc);for(let o=0;o<t.length;o++)n.push(s),s+=t[o].length,kc(A,t[o]);let a=ip(A,n);for(let o=0;o<a.length;o+=3)i.push(a.slice(o,o+3));return i}};function Oc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function kc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Ia=class r extends Fe{constructor(e=new Gr([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let A=this,n=[],i=[];for(let a=0,o=e.length;a<o;a++)s(e[a]);function s(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,b=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:pp,g,x,w,S,R,L=!1;b&&(g=b.getSpacedPoints(c),L=!0,u=!1,x=b.computeFrenetFrames(c,!1),w=new _,S=new _,R=new _),u||(p=0,d=0,f=0,v=0);let B=a.extractPoints(l),F=B.shape,P=B.holes;if(!MA.isClockWise(F)){F=F.reverse();for(let C=0,D=P.length;C<D;C++){let y=P[C];MA.isClockWise(y)&&(P[C]=y.reverse())}}let U=MA.triangulateShape(F,P),G=F;for(let C=0,D=P.length;C<D;C++){let y=P[C];F=F.concat(y)}function X(C,D,y){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(D,y)}let Q=F.length,Z=U.length;function ee(C,D,y){let I,z,k,V=C.x-D.x,re=C.y-D.y,Ae=y.x-C.x,ne=y.y-C.y,xe=V*V+re*re,oe=V*ne-re*Ae;if(Math.abs(oe)>Number.EPSILON){let de=Math.sqrt(xe),Se=Math.sqrt(Ae*Ae+ne*ne),Ie=D.x-re/de,fe=D.y+V/de,Te=((y.x-ne/Se-Ie)*ne-(y.y+Ae/Se-fe)*Ae)/(V*ne-re*Ae);I=Ie+V*Te-C.x,z=fe+re*Te-C.y;let Ne=I*I+z*z;if(Ne<=2)return new te(I,z);k=Math.sqrt(Ne/2)}else{let de=!1;V>Number.EPSILON?Ae>Number.EPSILON&&(de=!0):V<-Number.EPSILON?Ae<-Number.EPSILON&&(de=!0):Math.sign(re)===Math.sign(ne)&&(de=!0),de?(I=-re,z=V,k=Math.sqrt(xe)):(I=V,z=re,k=Math.sqrt(xe/2))}return new te(I/k,z/k)}let $=[];for(let C=0,D=G.length,y=D-1,I=C+1;C<D;C++,y++,I++)y===D&&(y=0),I===D&&(I=0),$[C]=ee(G[C],G[y],G[I]);let ce=[],ue,J=$.concat();for(let C=0,D=P.length;C<D;C++){let y=P[C];ue=[];for(let I=0,z=y.length,k=z-1,V=I+1;I<z;I++,k++,V++)k===z&&(k=0),V===z&&(V=0),ue[I]=ee(y[I],y[k],y[V]);ce.push(ue),J=J.concat(ue)}for(let C=0;C<p;C++){let D=C/p,y=d*Math.cos(D*Math.PI/2),I=f*Math.sin(D*Math.PI/2)+v;for(let z=0,k=G.length;z<k;z++){let V=X(G[z],$[z],I);M(V.x,V.y,-y)}for(let z=0,k=P.length;z<k;z++){let V=P[z];ue=ce[z];for(let re=0,Ae=V.length;re<Ae;re++){let ne=X(V[re],ue[re],I);M(ne.x,ne.y,-y)}}}let ie=f+v;for(let C=0;C<Q;C++){let D=u?X(F[C],J[C],ie):F[C];L?(S.copy(x.normals[0]).multiplyScalar(D.x),w.copy(x.binormals[0]).multiplyScalar(D.y),R.copy(g[0]).add(S).add(w),M(R.x,R.y,R.z)):M(D.x,D.y,0)}for(let C=1;C<=c;C++)for(let D=0;D<Q;D++){let y=u?X(F[D],J[D],ie):F[D];L?(S.copy(x.normals[C]).multiplyScalar(y.x),w.copy(x.binormals[C]).multiplyScalar(y.y),R.copy(g[C]).add(S).add(w),M(R.x,R.y,R.z)):M(y.x,y.y,h/c*C)}for(let C=p-1;C>=0;C--){let D=C/p,y=d*Math.cos(D*Math.PI/2),I=f*Math.sin(D*Math.PI/2)+v;for(let z=0,k=G.length;z<k;z++){let V=X(G[z],$[z],I);M(V.x,V.y,h+y)}for(let z=0,k=P.length;z<k;z++){let V=P[z];ue=ce[z];for(let re=0,Ae=V.length;re<Ae;re++){let ne=X(V[re],ue[re],I);L?M(ne.x,ne.y+g[c-1].y,g[c-1].x+y):M(ne.x,ne.y,h+y)}}}function le(C,D){let y=C.length;for(;--y>=0;){let I=y,z=y-1;z<0&&(z=C.length-1);for(let k=0,V=c+2*p;k<V;k++){let re=Q*k,Ae=Q*(k+1);O(D+I+re,D+z+re,D+z+Ae,D+I+Ae)}}}function M(C,D,y){o.push(C),o.push(D),o.push(y)}function T(C,D,y){j(C),j(D),j(y);let I=n.length/3,z=m.generateTopUV(A,n,I-3,I-2,I-1);N(z[0]),N(z[1]),N(z[2])}function O(C,D,y,I){j(C),j(D),j(I),j(D),j(y),j(I);let z=n.length/3,k=m.generateSideWallUV(A,n,z-6,z-3,z-2,z-1);N(k[0]),N(k[1]),N(k[3]),N(k[1]),N(k[2]),N(k[3])}function j(C){n.push(o[3*C+0]),n.push(o[3*C+1]),n.push(o[3*C+2])}function N(C){i.push(C.x),i.push(C.y)}(function(){let C=n.length/3;if(u){let D=0,y=Q*D;for(let I=0;I<Z;I++){let z=U[I];T(z[2]+y,z[1]+y,z[0]+y)}D=c+2*p,y=Q*D;for(let I=0;I<Z;I++){let z=U[I];T(z[0]+y,z[1]+y,z[2]+y)}}else{for(let D=0;D<Z;D++){let y=U[D];T(y[2],y[1],y[0])}for(let D=0;D<Z;D++){let y=U[D];T(y[0]+Q*c,y[1]+Q*c,y[2]+Q*c)}}A.addGroup(C,n.length/3-C,0)})(),(function(){let C=n.length/3,D=0;le(G,D),D+=G.length;for(let y=0,I=P.length;y<I;y++){let z=P[y];le(z,D),D+=z.length}A.addGroup(C,n.length/3-C,1)})()}this.setAttribute("position",new be(n,3)),this.setAttribute("uv",new be(i,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,A,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},A),A.extrudePath!==void 0&&(n.options.extrudePath=A.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let A=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];A.push(a)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Br[n.type]().fromJSON(n)),new r(A,e.options)}},pp={generateTopUV:function(r,e,t,A,n){let i=e[3*t],s=e[3*t+1],a=e[3*A],o=e[3*A+1],l=e[3*n],c=e[3*n+1];return[new te(i,s),new te(a,o),new te(l,c)]},generateSideWallUV:function(r,e,t,A,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*t+2],l=e[3*A],c=e[3*A+1],h=e[3*A+2],u=e[3*n],d=e[3*n+1],f=e[3*n+2],v=e[3*i],p=e[3*i+1],b=e[3*i+2];return Math.abs(a-c)<Math.abs(s-l)?[new te(s,1-o),new te(l,1-h),new te(u,1-f),new te(v,1-b)]:[new te(a,1-o),new te(c,1-h),new te(d,1-f),new te(p,1-b)]}},Na=class r extends jA{constructor(e=1,t=0){let A=(1+Math.sqrt(5))/2;super([-1,A,0,1,A,0,-1,-A,0,1,-A,0,0,-1,A,0,1,A,0,-1,-A,0,1,-A,A,0,-1,A,0,1,-A,0,-1,-A,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ua=class r extends jA{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Da=class r extends Fe{constructor(e=.5,t=1,A=32,n=1,i=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:A,phiSegments:n,thetaStart:i,thetaLength:s},A=Math.max(3,A);let a=[],o=[],l=[],c=[],h=e,u=(t-e)/(n=Math.max(1,n)),d=new _,f=new te;for(let v=0;v<=n;v++){for(let p=0;p<=A;p++){let b=i+p/A*s;d.x=h*Math.cos(b),d.y=h*Math.sin(b),o.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,c.push(f.x,f.y)}h+=u}for(let v=0;v<n;v++){let p=v*(A+1);for(let b=0;b<A;b++){let m=b+p,g=m,x=m+A+1,w=m+A+2,S=m+1;a.push(g,x,S),a.push(x,w,S)}}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Oa=class r extends Fe{constructor(e=new Gr([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let A=[],n=[],i=[],s=[],a=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(a,o,c),a+=o,o=0;function l(c){let h=n.length/3,u=c.extractPoints(t),d=u.shape,f=u.holes;MA.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,b=f.length;p<b;p++){let m=f[p];MA.isClockWise(m)===!0&&(f[p]=m.reverse())}let v=MA.triangulateShape(d,f);for(let p=0,b=f.length;p<b;p++){let m=f[p];d=d.concat(m)}for(let p=0,b=d.length;p<b;p++){let m=d[p];n.push(m.x,m.y,0),i.push(0,0,1),s.push(m.x,m.y)}for(let p=0,b=v.length;p<b;p++){let m=v[p],g=m[0]+h,x=m[1]+h,w=m[2]+h;A.push(g,x,w),o+=3}}this.setIndex(A),this.setAttribute("position",new be(n,3)),this.setAttribute("normal",new be(i,3)),this.setAttribute("uv",new be(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,A){if(A.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];A.shapes.push(s.uuid)}else A.shapes.push(t.uuid);return A})(this.parameters.shapes,e)}static fromJSON(e,t){let A=[];for(let n=0,i=e.shapes.length;n<i;n++){let s=t[e.shapes[n]];A.push(s)}return new r(A,e.curveSegments)}},ka=class r extends Fe{constructor(e=1,t=32,A=16,n=0,i=2*Math.PI,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:A,phiStart:n,phiLength:i,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),A=Math.max(2,Math.floor(A));let o=Math.min(s+a,Math.PI),l=0,c=[],h=new _,u=new _,d=[],f=[],v=[],p=[];for(let b=0;b<=A;b++){let m=[],g=b/A,x=0;b===0&&s===0?x=.5/t:b===A&&o===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let S=w/t;h.x=-e*Math.cos(n+S*i)*Math.sin(s+g*a),h.y=e*Math.cos(s+g*a),h.z=e*Math.sin(n+S*i)*Math.sin(s+g*a),f.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),p.push(S+x,1-g),m.push(l++)}c.push(m)}for(let b=0;b<A;b++)for(let m=0;m<t;m++){let g=c[b][m+1],x=c[b][m],w=c[b+1][m],S=c[b+1][m+1];(b!==0||s>0)&&d.push(g,x,S),(b!==A-1||o<Math.PI)&&d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Fa=class r extends jA{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},za=class r extends Fe{constructor(e=1,t=.4,A=12,n=48,i=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:A,tubularSegments:n,arc:i},A=Math.floor(A),n=Math.floor(n);let s=[],a=[],o=[],l=[],c=new _,h=new _,u=new _;for(let d=0;d<=A;d++)for(let f=0;f<=n;f++){let v=f/n*i,p=d/A*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),c.x=e*Math.cos(v),c.y=e*Math.sin(v),u.subVectors(h,c).normalize(),o.push(u.x,u.y,u.z),l.push(f/n),l.push(d/A)}for(let d=1;d<=A;d++)for(let f=1;f<=n;f++){let v=(n+1)*d+f-1,p=(n+1)*(d-1)+f-1,b=(n+1)*(d-1)+f,m=(n+1)*d+f;s.push(v,p,m),s.push(p,b,m)}this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ba=class r extends Fe{constructor(e=1,t=.4,A=64,n=8,i=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:A,radialSegments:n,p:i,q:s},A=Math.floor(A),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new _,u=new _,d=new _,f=new _,v=new _,p=new _,b=new _;for(let g=0;g<=A;++g){let x=g/A*i*Math.PI*2;m(x,i,s,e,d),m(x+.01,i,s,e,f),p.subVectors(f,d),b.addVectors(f,d),v.crossVectors(p,b),b.crossVectors(v,p),v.normalize(),b.normalize();for(let w=0;w<=n;++w){let S=w/n*Math.PI*2,R=-t*Math.cos(S),L=t*Math.sin(S);h.x=d.x+(R*b.x+L*v.x),h.y=d.y+(R*b.y+L*v.y),h.z=d.z+(R*b.z+L*v.z),o.push(h.x,h.y,h.z),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/A),c.push(w/n)}}for(let g=1;g<=A;g++)for(let x=1;x<=n;x++){let w=(n+1)*(g-1)+(x-1),S=(n+1)*g+(x-1),R=(n+1)*g+x,L=(n+1)*(g-1)+x;a.push(w,S,L),a.push(S,R,L)}function m(g,x,w,S,R){let L=Math.cos(g),B=Math.sin(g),F=w/x*g,P=Math.cos(F);R.x=S*(2+P)*.5*L,R.y=S*(2+P)*B*.5,R.z=S*Math.sin(F)*.5}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ha=class r extends Fe{constructor(e=new Fr(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),t=64,A=1,n=8,i=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:A,radialSegments:n,closed:i};let s=e.computeFrenetFrames(t,i);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new _,o=new _,l=new te,c=new _,h=[],u=[],d=[],f=[];function v(p){c=e.getPointAt(p/t,c);let b=s.normals[p],m=s.binormals[p];for(let g=0;g<=n;g++){let x=g/n*Math.PI*2,w=Math.sin(x),S=-Math.cos(x);o.x=S*b.x+w*m.x,o.y=S*b.y+w*m.y,o.z=S*b.z+w*m.z,o.normalize(),u.push(o.x,o.y,o.z),a.x=c.x+A*o.x,a.y=c.y+A*o.y,a.z=c.z+A*o.z,h.push(a.x,a.y,a.z)}}(function(){for(let p=0;p<t;p++)v(p);v(i===!1?t:0),(function(){for(let p=0;p<=t;p++)for(let b=0;b<=n;b++)l.x=p/t,l.y=b/n,d.push(l.x,l.y)})(),(function(){for(let p=1;p<=t;p++)for(let b=1;b<=n;b++){let m=(n+1)*(p-1)+(b-1),g=(n+1)*p+(b-1),x=(n+1)*p+b,w=(n+1)*(p-1)+b;f.push(m,g,w),f.push(g,x,w)}})()})(),this.setIndex(f),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Br[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Va=class extends Fe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],A=new Set,n=new _,i=new _;if(e.index!==null){let s=e.attributes.position,a=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,c=o.length;l<c;++l){let h=o[l],u=h.start;for(let d=u,f=u+h.count;d<f;d+=3)for(let v=0;v<3;v++){let p=a.getX(d+v),b=a.getX(d+(v+1)%3);n.fromBufferAttribute(s,p),i.fromBufferAttribute(s,b),Fc(n,i,A)===!0&&(t.push(n.x,n.y,n.z),t.push(i.x,i.y,i.z))}}}else{let s=e.attributes.position;for(let a=0,o=s.count/3;a<o;a++)for(let l=0;l<3;l++){let c=3*a+l,h=3*a+(l+1)%3;n.fromBufferAttribute(s,c),i.fromBufferAttribute(s,h),Fc(n,i,A)===!0&&(t.push(n.x,n.y,n.z),t.push(i.x,i.y,i.z))}}this.setAttribute("position",new be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Fc(r,e,t){let A=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(A)!==!0&&t.has(n)!==!0&&(t.add(A),t.add(n),!0)}var gf=Object.freeze({__proto__:null,BoxGeometry:Pn,CapsuleGeometry:Ta,CircleGeometry:Ea,ConeGeometry:wa,CylinderGeometry:Vr,DodecahedronGeometry:Ra,EdgesGeometry:Ca,ExtrudeGeometry:Ia,IcosahedronGeometry:Na,LatheGeometry:Hr,OctahedronGeometry:Ua,PlaneGeometry:ui,PolyhedronGeometry:jA,RingGeometry:Da,ShapeGeometry:Oa,SphereGeometry:ka,TetrahedronGeometry:Fa,TorusGeometry:za,TorusKnotGeometry:Ba,TubeGeometry:Ha,WireframeGeometry:Va});var Fn=class extends yt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_t=class extends Fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function dr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function fp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function mp(r){let e=r.length,t=new Array(e);for(let A=0;A!==e;++A)t[A]=A;return t.sort((function(A,n){return r[A]-r[n]})),t}function zc(r,e,t){let A=r.length,n=new r.constructor(A);for(let i=0,s=0;s!==A;++i){let a=t[i]*e;for(let o=0;o!==e;++o)n[s++]=r[a+o]}return n}function gh(r,e,t,A){let n=1,i=r[0];for(;i!==void 0&&i[A]===void 0;)i=r[n++];if(i===void 0)return;let s=i[A];if(s!==void 0)if(Array.isArray(s))do s=i[A],s!==void 0&&(e.push(i.time),t.push.apply(t,s)),i=r[n++];while(i!==void 0);else if(s.toArray!==void 0)do s=i[A],s!==void 0&&(e.push(i.time),s.toArray(t,t.length)),i=r[n++];while(i!==void 0);else do s=i[A],s!==void 0&&(e.push(i.time),t.push(s)),i=r[n++];while(i!==void 0)}var SA=class{constructor(e,t,A,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(A),this.sampleValues=t,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,A=this._cachedIndex,n=t[A],i=t[A-1];e:{t:{let s;A:{n:if(!(e<n)){for(let a=A+2;;){if(n===void 0){if(e<i)break n;return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===a)break;if(i=n,n=t[++A],e<n)break t}s=t.length;break A}if(e>=i)break e;{let a=t[1];e<a&&(A=2,i=a);for(let o=A-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===o)break;if(n=i,i=t[--A-1],e>=i)break t}s=A,A=0}}for(;A<s;){let a=A+s>>>1;e<t[a]?s=a:A=a+1}if(n=t[A],i=t[A-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,i,n)}return this.interpolate_(A,i,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,n=this.valueSize,i=e*n;for(let s=0;s!==n;++s)t[s]=A[i+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends SA{constructor(e,t,A,n){super(e,t,A,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gn,endingEnd:gn}}intervalChanged_(e,t,A){let n=this.parameterPositions,i=e-2,s=e+1,a=n[i],o=n[s];if(a===void 0)switch(this.getSettings_().endingStart){case bn:i=e,a=2*t-A;break;case pr:i=n.length-2,a=t+n[i]-n[i+1];break;default:i=e,a=A}if(o===void 0)switch(this.getSettings_().endingEnd){case bn:s=e,o=2*A-t;break;case pr:s=1,o=A+n[1]-n[0];break;default:s=e-1,o=t}let l=.5*(A-t),c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-A),this._offsetPrev=i*c,this._offsetNext=s*c}interpolate_(e,t,A,n){let i=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(A-t)/(n-t),v=f*f,p=v*f,b=-u*p+2*u*v-u*f,m=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*f+1,g=(-1-d)*p+(1.5+d)*v+.5*f,x=d*p-d*v;for(let w=0;w!==a;++w)i[w]=b*s[c+w]+m*s[l+w]+g*s[o+w]+x*s[h+w];return i}},jr=class extends SA{constructor(e,t,A,n){super(e,t,A,n)}interpolate_(e,t,A,n){let i=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(A-t)/(n-t),h=1-c;for(let u=0;u!==a;++u)i[u]=s[l+u]*h+s[o+u]*c;return i}},ja=class extends SA{constructor(e,t,A,n){super(e,t,A,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Ct=class{constructor(e,t,A,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(A,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,A;if(t.toJSON!==this.toJSON)A=t.toJSON(e);else{A={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(A.interpolation=n)}return A.type=e.ValueTypeName,A}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wn:t=this.InterpolantFactoryMethodDiscrete;break;case VA:t=this.InterpolantFactoryMethodLinear;break;case fs:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(A);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",A),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wn;case this.InterpolantFactoryMethodLinear:return VA;case this.InterpolantFactoryMethodSmooth:return fs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let A=0,n=t.length;A!==n;++A)t[A]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let A=0,n=t.length;A!==n;++A)t[A]*=e}return this}trim(e,t){let A=this.times,n=A.length,i=0,s=n-1;for(;i!==n&&A[i]<e;)++i;for(;s!==-1&&A[s]>t;)--s;if(++s,i!==0||s!==n){i>=s&&(s=Math.max(s,1),i=s-1);let a=this.getValueSize();this.times=A.slice(i,s),this.values=this.values.slice(i*a,s*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let A=this.times,n=this.values,i=A.length;i===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let a=0;a!==i;a++){let o=A[a];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(s!==null&&s>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,s),e=!1;break}s=o}if(n!==void 0&&fp(n))for(let a=0,o=n.length;a!==o;++a){let l=n[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),A=this.getValueSize(),n=this.getInterpolation()===fs,i=e.length-1,s=1;for(let a=1;a<i;++a){let o=!1,l=e[a];if(l!==e[a+1]&&(a!==1||l!==e[0]))if(n)o=!0;else{let c=a*A,h=c-A,u=c+A;for(let d=0;d!==A;++d){let f=t[c+d];if(f!==t[h+d]||f!==t[u+d]){o=!0;break}}}if(o){if(a!==s){e[s]=e[a];let c=a*A,h=s*A;for(let u=0;u!==A;++u)t[h+u]=t[c+u]}++s}}if(i>0){e[s]=e[i];for(let a=i*A,o=s*A,l=0;l!==A;++l)t[o+l]=t[a+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*A)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),A=new this.constructor(this.name,e,t);return A.createInterpolant=this.createInterpolant,A}};Ct.prototype.TimeBufferType=Float32Array,Ct.prototype.ValueBufferType=Float32Array,Ct.prototype.DefaultInterpolation=VA;var vA=class extends Ct{};vA.prototype.ValueTypeName="bool",vA.prototype.ValueBufferType=Array,vA.prototype.DefaultInterpolation=wn,vA.prototype.InterpolantFactoryMethodLinear=void 0,vA.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends Ct{};Wr.prototype.ValueTypeName="color";var cA=class extends Ct{};cA.prototype.ValueTypeName="number";var Wa=class extends SA{constructor(e,t,A,n){super(e,t,A,n)}interpolate_(e,t,A,n){let i=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(A-t)/(n-t),l=e*a;for(let c=l+a;l!==c;l+=4)ot.slerpFlat(i,0,s,l-a,s,l,o);return i}},Vt=class extends Ct{InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}};Vt.prototype.ValueTypeName="quaternion",Vt.prototype.DefaultInterpolation=VA,Vt.prototype.InterpolantFactoryMethodSmooth=void 0;var xA=class extends Ct{};xA.prototype.ValueTypeName="string",xA.prototype.ValueBufferType=Array,xA.prototype.DefaultInterpolation=wn,xA.prototype.InterpolantFactoryMethodLinear=void 0,xA.prototype.InterpolantFactoryMethodSmooth=void 0;var Jt=class extends Ct{};Jt.prototype.ValueTypeName="vector";var KA=class{constructor(e="",t=-1,A=[],n=2500){this.name=e,this.tracks=A,this.duration=t,this.blendMode=n,this.uuid=Rt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],A=e.tracks,n=1/(e.fps||1);for(let s=0,a=A.length;s!==a;++s)t.push(gp(A[s]).scale(n));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i}static toJSON(e){let t=[],A=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let i=0,s=A.length;i!==s;++i)t.push(Ct.toJSON(A[i]));return n}static CreateFromMorphTargetSequence(e,t,A,n){let i=t.length,s=[];for(let a=0;a<i;a++){let o=[],l=[];o.push((a+i-1)%i,a,(a+1)%i),l.push(0,1,0);let c=mp(o);o=zc(o,1,c),l=zc(l,1,c),n||o[0]!==0||(o.push(i),l.push(l[0])),s.push(new cA(".morphTargetInfluences["+t[a].name+"]",o,l).scale(1/A))}return new this(e,-1,s)}static findByName(e,t){let A=e;if(!Array.isArray(e)){let n=e;A=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<A.length;n++)if(A[n].name===t)return A[n];return null}static CreateClipsFromMorphTargetSequences(e,t,A){let n={},i=/^([\w-]*?)([\d]+)$/;for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.name.match(i);if(c&&c.length>1){let h=c[1],u=n[h];u||(n[h]=u=[]),u.push(l)}}let s=[];for(let a in n)s.push(this.CreateFromMorphTargetSequence(a,n[a],t,A));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let A=function(c,h,u,d,f){if(u.length!==0){let v=[],p=[];gh(u,v,p,d),v.length!==0&&f.push(new c(h,v,p))}},n=[],i=e.name||"default",s=e.fps||30,a=e.blendMode,o=e.length||-1,l=e.hierarchy||[];for(let c=0;c<l.length;c++){let h=l[c].keys;if(h&&h.length!==0)if(h[0].morphTargets){let u={},d;for(d=0;d<h.length;d++)if(h[d].morphTargets)for(let f=0;f<h[d].morphTargets.length;f++)u[h[d].morphTargets[f]]=-1;for(let f in u){let v=[],p=[];for(let b=0;b!==h[d].morphTargets.length;++b){let m=h[d];v.push(m.time),p.push(m.morphTarget===f?1:0)}n.push(new cA(".morphTargetInfluence["+f+"]",v,p))}o=u.length*s}else{let u=".bones["+t[c].name+"]";A(Jt,u+".position",h,"pos",n),A(Vt,u+".quaternion",h,"rot",n),A(Jt,u+".scale",h,"scl",n)}}return n.length===0?null:new this(i,o,n,a)}resetDuration(){let e=0;for(let t=0,A=this.tracks.length;t!==A;++t){let n=this.tracks[t];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function gp(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cA;case"vector":case"vector2":case"vector3":case"vector4":return Jt;case"color":return Wr;case"quaternion":return Vt;case"bool":case"boolean":return vA;case"string":return xA}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],A=[];gh(r.keys,t,A,"value"),r.times=t,r.values=A}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var yA={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Ka=class{constructor(e,t,A){let n=this,i,s=!1,a=0,o=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=A,this.itemStart=function(c){o++,s===!1&&n.onStart!==void 0&&n.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return i?i(c):c},this.setURLModifier=function(c){return i=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],f=l[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return f}return null}}},bp=new Ka,hA=class{constructor(e){this.manager=e!==void 0?e:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let A=this;return new Promise((function(n,i){A.load(e,n,t,i)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hA.DEFAULT_MATERIAL_NAME="__DEFAULT";var nA={},qa=class extends Error{constructor(e,t){super(e),this.response=t}},Mi=class extends hA{constructor(e){super(e)}load(e,t,A,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=yA.get(e);if(i!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(i),this.manager.itemEnd(e)}),0),i;if(nA[e]!==void 0)return void nA[e].push({onLoad:t,onProgress:A,onError:n});nA[e]=[],nA[e].push({onLoad:t,onProgress:A,onError:n});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,o=this.responseType;fetch(s).then((l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=nA[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,f=d!==0,v=0,p=new ReadableStream({start(b){(function m(){h.read().then((({done:g,value:x})=>{if(g)b.close();else{v+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:f,loaded:v,total:d});for(let S=0,R=c.length;S<R;S++){let L=c[S];L.onProgress&&L.onProgress(w)}b.enqueue(x),m()}}))})()}});return new Response(p)}throw new qa(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)})).then((l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then((c=>new DOMParser().parseFromString(c,a)));case"json":return l.json();default:if(a===void 0)return l.text();{let c=/charset="?([^;"\s]*)"?/i.exec(a),h=c&&c[1]?c[1].toLowerCase():void 0,u=new TextDecoder(h);return l.arrayBuffer().then((d=>u.decode(d)))}}})).then((l=>{yA.add(e,l);let c=nA[e];delete nA[e];for(let h=0,u=c.length;h<u;h++){let d=c[h];d.onLoad&&d.onLoad(l)}})).catch((l=>{let c=nA[e];if(c===void 0)throw this.manager.itemError(e),l;delete nA[e];for(let h=0,u=c.length;h<u;h++){let d=c[h];d.onError&&d.onError(l)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Xa=class extends hA{constructor(e){super(e)}load(e,t,A,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,s=yA.get(e);if(s!==void 0)return i.manager.itemStart(e),setTimeout((function(){t&&t(s),i.manager.itemEnd(e)}),0),s;let a=ci("img");function o(){c(),yA.add(e,this),t&&t(this),i.manager.itemEnd(e)}function l(h){c(),n&&n(h),i.manager.itemError(e),i.manager.itemEnd(e)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),i.manager.itemStart(e),a.src=e,a}};var Kr=class extends hA{constructor(e){super(e)}load(e,t,A,n){let i=new rt,s=new Xa(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(a){i.image=a,i.needsUpdate=!0,t!==void 0&&t(i)}),A,n),i}},Si=class extends Ke{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var qs=new he,Bc=new _,Hc=new _,Ti=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nn,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,A=this.matrix;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),Hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hc),t.updateMatrixWorld(),qs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qs),A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(qs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ja=class extends Ti{constructor(){super(new at(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,A=2*Cn*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,i=e.distance||t.far;A===t.fov&&n===t.aspect&&i===t.far||(t.fov=A,t.aspect=n,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},qr=class extends Si{constructor(e,t,A=0,n=Math.PI/3,i=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=A,this.angle=n,this.penumbra=i,this.decay=s,this.map=null,this.shadow=new Ja}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vc=new he,Ai=new _,Xs=new _,Ya=class extends Ti{constructor(){super(new at(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new _(1,0,0),new _(-1,0,0),new _(0,0,1),new _(0,0,-1),new _(0,1,0),new _(0,-1,0)],this._cubeUps=[new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,0,1),new _(0,0,-1)]}updateMatrices(e,t=0){let A=this.camera,n=this.matrix,i=e.distance||A.far;i!==A.far&&(A.far=i,A.updateProjectionMatrix()),Ai.setFromMatrixPosition(e.matrixWorld),A.position.copy(Ai),Xs.copy(A.position),Xs.add(this._cubeDirections[t]),A.up.copy(this._cubeUps[t]),A.lookAt(Xs),A.updateMatrixWorld(),n.makeTranslation(-Ai.x,-Ai.y,-Ai.z),Vc.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc)}},Xr=class extends Si{constructor(e,t,A=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=A,this.decay=n,this.shadow=new Ya}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Za=class extends Ti{constructor(){super(new Un(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qA=class extends Si{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Za}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var TA=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let A=0,n=e.length;A<n;A++)t+=String.fromCharCode(e[A]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Jr=class extends hA{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,A,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,s=yA.get(e);if(s!==void 0)return i.manager.itemStart(e),s.then?void s.then((l=>{t&&t(l),i.manager.itemEnd(e)})).catch((l=>{n&&n(l)})):(setTimeout((function(){t&&t(s),i.manager.itemEnd(e)}),0),s);let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let o=fetch(e,a).then((function(l){return l.blob()})).then((function(l){return createImageBitmap(l,Object.assign(i.options,{colorSpaceConversion:"none"}))})).then((function(l){return yA.add(e,l),t&&t(l),i.manager.itemEnd(e),l})).catch((function(l){n&&n(l),yA.remove(e),i.manager.itemError(e),i.manager.itemEnd(e)}));yA.add(e,o),i.manager.itemStart(e)}};var bf=new he,vf=new he,xf=new he;var yf=new _,_f=new ot,Mf=new _,Sf=new _;var Tf=new _,Ef=new ot,wf=new _,Rf=new _;var Qa=class{constructor(e,t,A){let n,i,s;switch(this.binding=e,this.valueSize=A,t){case"quaternion":n=this._slerp,i=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*A),this._workIndex=5;break;case"string":case"bool":n=this._select,i=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*A);break;default:n=this._lerp,i=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*A)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=i,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let A=this.buffer,n=this.valueSize,i=e*n+n,s=this.cumulativeWeight;if(s===0){for(let a=0;a!==n;++a)A[i+a]=A[a];s=t}else{s+=t;let a=t/s;this._mixBufferRegion(A,i,0,a,n)}this.cumulativeWeight=s}accumulateAdditive(e){let t=this.buffer,A=this.valueSize,n=A*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,A),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,A=this.buffer,n=e*t+t,i=this.cumulativeWeight,s=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let o=t*this._origIndex;this._mixBufferRegion(A,n,o,1-i,t)}s>0&&this._mixBufferRegionAdditive(A,n,this._addIndex*t,1,t);for(let o=t,l=t+t;o!==l;++o)if(A[o]!==A[o+t]){a.setValue(A,n);break}}saveOriginalState(){let e=this.binding,t=this.buffer,A=this.valueSize,n=A*this._origIndex;e.getValue(t,n);for(let i=A,s=n;i!==s;++i)t[i]=t[n+i%A];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let A=e;A<t;A++)this.buffer[A]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let A=0;A<this.valueSize;A++)this.buffer[t+A]=this.buffer[e+A]}_select(e,t,A,n,i){if(n>=.5)for(let s=0;s!==i;++s)e[t+s]=e[A+s]}_slerp(e,t,A,n){ot.slerpFlat(e,t,e,t,e,A,n)}_slerpAdditive(e,t,A,n,i){let s=this._workIndex*i;ot.multiplyQuaternionsFlat(e,s,e,t,e,A),ot.slerpFlat(e,t,e,t,e,s,n)}_lerp(e,t,A,n,i){let s=1-n;for(let a=0;a!==i;++a){let o=t+a;e[o]=e[o]*s+e[A+a]*n}}_lerpAdditive(e,t,A,n,i){for(let s=0;s!==i;++s){let a=t+s;e[a]=e[a]+e[A+s]*n}}},ro="\\[\\]\\.:\\/",vp=new RegExp("["+ro+"]","g"),Js="[^"+ro+"]",xp="[^"+ro.replace("\\.","")+"]",yp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Js)+/(WCOD+)?/.source.replace("WCOD",xp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Js)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Js)+"$"),_p=["material","materials","bones","map"],ze=class r{constructor(e,t,A){this.path=t,this.parsedPath=A||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,A){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,A):new r(e,t,A)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(e){let t=yp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let A={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=A.nodeName&&A.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let i=A.nodeName.substring(n+1);_p.indexOf(i)!==-1&&(A.nodeName=A.nodeName.substring(0,n),A.objectName=i)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return A}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let A=e.skeleton.getBoneByName(t);if(A!==void 0)return A}if(e.children){let A=function(i){for(let s=0;s<i.length;s++){let a=i[s];if(a.name===t||a.uuid===t)return a;let o=A(a.children);if(o)return o}return null},n=A(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let A=this.resolvedProperty;for(let n=0,i=A.length;n!==i;++n)e[t++]=A[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let A=this.resolvedProperty;for(let n=0,i=A.length;n!==i;++n)A[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let A=this.resolvedProperty;for(let n=0,i=A.length;n!==i;++n)A[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let A=this.resolvedProperty;for(let n=0,i=A.length;n!==i;++n)A[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,A=t.objectName,n=t.propertyName,i=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(A){let l=t.objectIndex;switch(A){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[A]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[A]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[n];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e)}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(i!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[i]!==void 0&&(i=e.morphTargetDictionary[i])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=i}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=class{constructor(r,e,t){let A=t||ze.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,A)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,A=this._bindings[t];A!==void 0&&A.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let A=this._targetGroup.nCachedObjects_,n=t.length;A!==n;++A)t[A].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray],ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $a=class{constructor(e,t,A=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=A,this.blendMode=n;let i=t.tracks,s=i.length,a=new Array(s),o={endingStart:gn,endingEnd:gn};for(let l=0;l!==s;++l){let c=i[l].createInterpolant(null);a[l]=c,c.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,A){if(e.fadeOut(t),this.fadeIn(t),A){let n=this._clip.duration,i=e._clip.duration,s=i/n,a=n/i;e.warp(1,s,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,A){return e.crossFadeFrom(this,t,A)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,A){let n=this._mixer,i=n.time,s=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=n._lendControlInterpolant(),this._timeScaleInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=i,o[1]=i+A,l[0]=e/s,l[1]=t/s,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,A,n){if(!this.enabled)return void this._updateWeight(e);let i=this._startTime;if(i!==null){let o=(e-i)*A;o<0||A===0?t=0:(this._startTime=null,t=A*o)}t*=this._updateTimeScale(e);let s=this._updateTime(t),a=this._updateWeight(e);if(a>0){let o=this._interpolants,l=this._propertyBindings;if(this.blendMode===au)for(let c=0,h=o.length;c!==h;++c)o[c].evaluate(s),l[c].accumulateAdditive(a);else for(let c=0,h=o.length;c!==h;++c)o[c].evaluate(s),l[c].accumulate(n,a)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let A=this._weightInterpolant;if(A!==null){let n=A.evaluate(e)[0];t*=n,e>A.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let A=this._timeScaleInterpolant;A!==null&&(t*=A.evaluate(e)[0],e>A.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,A=this.loop,n=this.time+e,i=this._loopCount,s=A===2202;if(e===0)return i===-1?n:s&&(1&i)==1?t-n:n;if(A===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else{if(!(n<0)){this.time=n;break e}n=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),n>=t||n<0){let a=Math.floor(n/t);n-=t*a,i+=Math.abs(a);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let l=e<0;this._setEndings(l,!l,s)}else this._setEndings(!1,!1,s);this._loopCount=i,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=n;if(s&&(1&i)==1)return t-n}return n}_setEndings(e,t,A){let n=this._interpolantSettings;A?(n.endingStart=bn,n.endingEnd=bn):(n.endingStart=e?this.zeroSlopeAtStart?bn:gn:pr,n.endingEnd=t?this.zeroSlopeAtEnd?bn:gn:pr)}_scheduleFading(e,t,A){let n=this._mixer,i=n.time,s=this._weightInterpolant;s===null&&(s=n._lendControlInterpolant(),this._weightInterpolant=s);let a=s.parameterPositions,o=s.sampleValues;return a[0]=i,o[0]=t,a[1]=i+e,o[1]=A,this}},Mp=new Float32Array(1),Ei=class extends oA{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let A=e._localRoot||this._root,n=e._clip.tracks,i=n.length,s=e._propertyBindings,a=e._interpolants,o=A.uuid,l=this._bindingsByRootAndName,c=l[o];c===void 0&&(c={},l[o]=c);for(let h=0;h!==i;++h){let u=n[h],d=u.name,f=c[d];if(f!==void 0)++f.referenceCount,s[h]=f;else{if(f=s[h],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,o,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;f=new Qa(ze.create(A,d,v),u.ValueTypeName,u.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,o,d),s[h]=f}a[h].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let A=(e._localRoot||this._root).uuid,n=e._clip.uuid,i=this._actionsByClip[n];this._bindAction(e,i&&i.knownActions[0]),this._addInactiveAction(e,n,A)}let t=e._propertyBindings;for(let A=0,n=t.length;A!==n;++A){let i=t[A];i.useCount++==0&&(this._lendBinding(i),i.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let A=0,n=t.length;A!==n;++A){let i=t[A];--i.useCount==0&&(i.restoreOriginalState(),this._takeBackBinding(i))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,A){let n=this._actions,i=this._actionsByClip,s=i[t];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=s;else{let a=s.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=n.length,n.push(e),s.actionByRoot[A]=e}_removeInactiveAction(e){let t=this._actions,A=t[t.length-1],n=e._cacheIndex;A._cacheIndex=n,t[n]=A,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,s=this._actionsByClip,a=s[i],o=a.knownActions,l=o[o.length-1],c=e._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),e._byClipCacheIndex=null,delete a.actionByRoot[(e._localRoot||this._root).uuid],o.length===0&&delete s[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let A=0,n=t.length;A!==n;++A){let i=t[A];--i.referenceCount==0&&this._removeInactiveBinding(i)}}_lendAction(e){let t=this._actions,A=e._cacheIndex,n=this._nActiveActions++,i=t[n];e._cacheIndex=n,t[n]=e,i._cacheIndex=A,t[A]=i}_takeBackAction(e){let t=this._actions,A=e._cacheIndex,n=--this._nActiveActions,i=t[n];e._cacheIndex=n,t[n]=e,i._cacheIndex=A,t[A]=i}_addInactiveBinding(e,t,A){let n=this._bindingsByRootAndName,i=this._bindings,s=n[t];s===void 0&&(s={},n[t]=s),s[A]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,A=e.binding,n=A.rootNode.uuid,i=A.path,s=this._bindingsByRootAndName,a=s[n],o=t[t.length-1],l=e._cacheIndex;o._cacheIndex=l,t[l]=o,t.pop(),delete a[i],Object.keys(a).length===0&&delete s[n]}_lendBinding(e){let t=this._bindings,A=e._cacheIndex,n=this._nActiveBindings++,i=t[n];e._cacheIndex=n,t[n]=e,i._cacheIndex=A,t[A]=i}_takeBackBinding(e){let t=this._bindings,A=e._cacheIndex,n=--this._nActiveBindings,i=t[n];e._cacheIndex=n,t[n]=e,i._cacheIndex=A,t[A]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,A=e[t];return A===void 0&&(A=new jr(new Float32Array(2),new Float32Array(2),1,Mp),A.__cacheIndex=t,e[t]=A),A}_takeBackControlInterpolant(e){let t=this._controlInterpolants,A=e.__cacheIndex,n=--this._nActiveControlInterpolants,i=t[n];e.__cacheIndex=n,t[n]=e,i.__cacheIndex=A,t[A]=i}clipAction(e,t,A){let n=t||this._root,i=n.uuid,s=typeof e=="string"?KA.findByName(n,e):e,a=s!==null?s.uuid:e,o=this._actionsByClip[a],l=null;if(A===void 0&&(A=s!==null?s.blendMode:su),o!==void 0){let h=o.actionByRoot[i];if(h!==void 0&&h.blendMode===A)return h;l=o.knownActions[0],s===null&&(s=l._clip)}if(s===null)return null;let c=new $a(this,s,t,A);return this._bindAction(c,l),this._addInactiveAction(c,a,i),c}existingAction(e,t){let A=t||this._root,n=A.uuid,i=typeof e=="string"?KA.findByName(A,e):e,s=i?i.uuid:e,a=this._actionsByClip[s];return a!==void 0&&a.actionByRoot[n]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,A=this._nActiveActions,n=this.time+=e,i=Math.sign(e),s=this._accuIndex^=1;for(let l=0;l!==A;++l)t[l]._update(n,e,i,s);let a=this._bindings,o=this._nActiveBindings;for(let l=0;l!==o;++l)a[l].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,A=e.uuid,n=this._actionsByClip,i=n[A];if(i!==void 0){let s=i.knownActions;for(let a=0,o=s.length;a!==o;++a){let l=s[a];this._deactivateAction(l);let c=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=c,t[c]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete n[A]}}uncacheRoot(e){let t=e.uuid,A=this._actionsByClip;for(let i in A){let s=A[i].actionByRoot[t];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let n=this._bindingsByRootAndName[t];if(n!==void 0)for(let i in n){let s=n[i];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let A=this.existingAction(e,t);A!==null&&(this._deactivateAction(A),this._removeInactiveAction(A))}};var Cf=new he;var Lf=new te;var Pf=new _,If=new _;var Nf=new _;var Uf=new _,Df=new he,Of=new he;var kf=new _,Ff=new ge,zf=new ge;var Bf=new _,Hf=new _,Vf=new _;var Gf=new _,jf=new hi;var Wf=new et;var Kf=new _;var Yr=class extends mi{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],A=new Fe;A.setAttribute("position",new be(t,3)),A.setAttribute("color",new be([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3)),super(A,new On({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(e,t,A){let n=new ge,i=this.geometry.attributes.color.array;return n.set(e),n.toArray(i,0),n.toArray(i,3),n.set(t),n.toArray(i,6),n.toArray(i,9),n.set(A),n.toArray(i,12),n.toArray(i,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"164"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="164");var bh="KyoqKiopKSkpKCgoKCgoKCgoKCgoKCgpKSkpKioqKivU09PMwrGcgmZSS0tLS0xMTExLS0tLS0tLSkpKSkpJSSsqKioqKSkpKSgoKCgoKCgoKCgoKCgoKSkpKSoqKiorAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKysrKyoqKikpKSkpKCgoKCgoKCgpKSkpKSoqKisrKyvU1NTTzcKxmn5gTUxMTExMTExMTExMS0tLS0tKSkpKSSsrKysqKiopKSkpKSgoKCgoKCgoKSkpKSkqKiorKysrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALCwrKysrKioqKikpKSkpKSkpKSkpKSoqKiorKysrLCzU1NTU087DsJh7Xk1MTExMTExMTExMTExLS0tLSkpKSywsKysrKyoqKiopKSkpKSkpKSkpKSkqKioqKysrKywsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALSwsLCwrKysqKioqKioqKSkqKioqKioqKysrLCwsLC3U1NTU1NPPw7CWeFtNTU1NTU1NTU1MTExMS0tLS0xNWC0sLCwsKysrKioqKioqKikpKioqKioqKisrKywsLCwtAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALS0tLSwsLCsrKysrKioqKioqKiorKysrKywsLC0tLS3U1NTU1NTUz8OwlHJXTU1NTU1NTU1NTUxMTExLTlRgbC0tLS0sLCwrKysrKyoqKioqKioqKysrKyssLCwtLS0tAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALi4tLS0tLCwsLCwrKysrKysrKysrLCwsLCwtLS0tLi7U1NTU1NTU1NHAqYpoUk5PT05OTk1NTU1MTE1TXWl2gi4uLS0tLSwsLCwsKysrKysrKysrKywsLCwsLS0tLS4uAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALy4uLi4uLS0tLSwsLCwsLCwsLCwsLC0tLS0uLi4uLi/U1NTU1NTV087DrpV8amNkZGJeWE9OTU1NUFpndYGMli8uLi4uLi0tLS0sLCwsLCwsLCwsLCwtLS0tLi4uLi4vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALy8vLy8uLi4uLS0tLS0tLS0tLS0tLS0uLi4uLy8vLy/U1NTU1NXTzcO0ppWLiImLi4d/cmJYTk5UYG+AjJefpS8vLy8vLi4uLi0tLS0tLS0tLS0tLS0tLi4uLi8vLy8vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAwMC8vLy8vLi4uLi4uLi4uLi4uLi4vLy8vLzAwMDDU1NTU1NTOw7KjmJecpaywsKyilYNtXFNfb4OSn6arrTAwMDAvLy8vLy4uLi4uLi4uLi4uLi4uLy8vLy8wMDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMTExMDAwMDAwLy8vLy8vLy8vLy8vLy8wMDAwMDAxMTHU1NTU1dDGtKOYmKa0v8fJyce/tKKLcmFjd4udqa2vrzExMTAwMDAwMC8vLy8vLy8vLy8vLy8vMDAwMDAwMTExAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMjIyMTExMTExMDAwMDAwMDAwMDAwMDAxMTExMTEyMjLU1NTU08u7p5iYqrvJztHR0dHOybuni29ndYucp62urzIyMjExMTExMTAwMDAwMDAwMDAwMDAwMTExMTExMjIyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMzMyMjIyMjIyMTExMTExMTExMTExMTEyMjIyMjIyMzPU1NTV0MSwnJimu8rR0dHR0dHR0cq7ooRobIOWo62urzMzMjIyMjIyMjExMTExMTExMTExMTExMjIyMjIyMjMzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMzMzMzMzMzMzMzIyMjIyMjIyMjIyMjMzMzMzMzMzMzPT1NTVzb2nmJ20ydHR0dHR0dHR0dHJtJV0anqPoKqurzMzMzMzMzMzMzMyMjIyMjIyMjIyMjIzMzMzMzMzMzMzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANDQ0NDQ0NDQ0NDQ0MzMzMzMzMzM0NDQ0NDQ0NDQ0NDTGzNHSy7ahmKa/ztHR0dHR0dHR0dHOv6KAaXOKnaitrDQ0NDQ0NDQ0NDQ0NDMzMzMzMzMzNDQ0NDQ0NDQ0NDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1Njatt8DGw7GcmK3H0dHR0dHR0dHR0dHRx6yIaG2Flp+joDY2NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANjY2NjY2NjY2NjY2NjY2NjY2OT1BQkJCQ0NDQ0NERUaLl6KrraOVl7DJ0dHR0dHQ0NHR0dHRybCLZ2d6h42PjEZEQkA8Ojs/Q0VFRUVFREREREVFRUVFQz87NzY2NjY2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj4+Pj4+Pj4+Pj4+Pj4+Pj5BVGt5fXx8e3p5eHh3dnRlb3uGjIqIlbDJ0dHR0dHQ0NHR0dHRybCLZl9qcnV1cXV1cWleUUtUXWJjY2NjY2NjY2NjY2NiXVRJQT4+Pj4+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz8/Pz8/Pz8/Pz8/Pz8/Pz9HbJKorayrqaempKKhn5xOUVdcZWp1jazH0dHR0dHR0dHR0dHRx6yHY1VZWlpZV52dmI16ZFZhbnV2dnd3d3d3d3d3dnZ1bmFSREA/Pz8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBBQUFBQUFBQUFNfKrEysnIx8XEwsG/vblLTExNTlBff6O/ztHR0dHR0dHR0dHOv6J+XE5OTk1MTLq8taaQc15odXt7e3t7e3p6e3t7e3t7dWhXR0FAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQUFBREVDQkJCQkJCQkJCQkJSg7HL0tHR0dHR0NDQzstLTExNTU5Uao+zydHR0dHR0dHR0dHJs49qVE5NTUxMS8zMxbWcfGFkbnFwb25tbGxsbG1ub3BxbmRWSUJBQUFBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWVtbXFhPRENDQ0NDQ0NERERXibXN0tLS0tLS0tLS0dBLTExNTU1OUm2TscjR0NHQ0NHQ0cixk21STk1NTUxMS9HQyLiggGFZXl5cW1lYV1dXV1hZW1xeXllRSENCQkJCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgYeHgndkTERERERERUVFRUZej7jO0tLS0tLS0tLS0tFLTExMTU1OTlNYeJWlsq2Zma2ypZV4WFNOTk1NTExMS9LRybqjhGBNTUxLSklISEhISEhJSktMTU1KR0RDQ0NDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAqK6tppZ8W0VFRUVGRkZGRkhmlrzP09PT09LS0tLS0tJMTExMTU1NTk5PT1NdXE9WVk9cXVNPT05OTU1NTExLS9LSyr2niGNHRUVFRkZGRkZGRkZGRkVFRUZGRUVEREREAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAx8zKwq+TbktGRkZHR0dHR0pvncDQ09PT09PT09PS0tJOTUxMTE1NTU5OTk9PT09PT09PT09OTk5NTU1MTExLS9LSzL+rjmpKRkZGR0dHR0dHR0dHR0ZGRkZGRUVFRUVEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA297a0r+kgFpHR0dHSEhISE54pcTS09PT09PT09PT09JUT0xMTExNTU1OTk5OTk9PT09OTk5OTk1NTUxMTEtLS9PTzcKvlHJQR0dHR0hISEhISEhIR0dHR0dHRkZGRkVFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA5eXh2cmxkWxMSEhISEhJSVWCrMjS09PT09PT09PT09NiUk9LTExMTU1NTk5OTk5OTk5OTk5OTU1NTExMS0tLStPTzsW0m3tZSEhISEhISUlJSUhISEhISEhHR0dHRkZGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA5eXj3M+5m3lZSUlJSUlJSV+MssvT1NTT09PT09PT09NxYVFOTExMTE1NTU1OTk5OTk5OTk1NTU1MTExMTExLStPT0Me4oYNiSklJSUlJSUlJSUlJSUlJSEhISEhHR0dHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA5OPh18q3m31hTkpKSkpKS2qWuM7U1NTU1NTT09PT09N/cF1RTkxMTExNTU1NTU1NTU1NTU1NTUxMTExNTk9OS9PT0cq8p4xsT0lJSkpKSkpKSkpKSklJSUlJSEhISEhHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA39nTybuoknhhUUtKSkpKUXafvtDU1NTU1NTU1NTT09OQfW5bUU5LTExMTE1NTU1NTU1NTU1MTExMS05QVVlWT9PT0szArZR2WEpKSkpKSktLSkpKSkpKSkpJSUlJSEhIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0ci+sqSSfmtaT0tLS0tLWoGnw9LU1NTU1NTU1NTU1NOejnxuXVFPTExMTExMTExMTExMTExMTExMT1FbZWhjWNPU0s7Es5x/YU1LS0tLS0tLS0tLS0tKSkpKSklJSUlIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvLCkloZ3Z1hPTEtLS0tNZIyvx9PU1NTU1NTU1NTU1NSqnY59cGJSUE5MTExMTExMTExMTExMTE5QUmJvd3lzaNTU08/HuKOJa1NLS0tLTExMTEtLS0tLS0tKSkpKSUlJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAApJaHeGtcUU5MS0xMTExScJa1y9TU1NTU1NTU1NTU1NS2qp6QgHVpW1JQTk1MS0xMTExLTE1OUFJbaXWAioyHedTU1NHKvaqSdltNTExMTExMTExMTExLS0tLS0pKSkpJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKyoqKiopKSkpKCgoKCgoKCgoKCgoKCgpKSkpKioqKisrKysqKioqKSkpKSgoKCgoKCgoKCgpKSkpKioqKisrKysqKioqKSkpKSgoKCgoKCgoKCgoKCgoKSkpKSoqKiorAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKysrKyoqKikpKSkpKCgoKCgoKCgpKSkpKSoqKisrKysrKyoqKikpKSkoKCgoKCgoKCgoKCgoKCkpKSkqKiorKysrKysqKiopKSkpKSgoKCgoKCgoKSkpKSkqKiorKysrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALCwrKysrKioqKikpKSkpKSkpKSkpKSoqKiorKysrLCwrKioqKSkpKCgoKCcnJycnJycnJycoKCgoKSkpKioqKywsKysrKyoqKiopKSkpKSkpKSkpKSkqKioqKysrKywsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALSwsLCwrKysqKioqKioqKSkqKioqKioqKysrLCwsLC0qKiopKSkoKCgnJycnJiYmJiYmJycnJygoKCkpKSoqKi0sLCwsKysrKioqKioqKikpKioqKioqKisrKywsLCwtAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALS0tLSwsLCsrKysrKioqKioqKiorKysrKywsLC0tLS0qKikpKSgoJycnJiYmJiYmJiYmJiYmJycnKCgpKSkqKi0tLS0sLCwrKysrKyoqKioqKioqKysrKyssLCwtLS0tAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALi4tLS0tLCwsLCwrKysrKysrKysrLCwsLCwtLS0tLi4qKSkpKCgnJycmJiYlJSUlJSUlJSYmJicnJygoKSkpKi4uLS0tLSwsLCwsKysrKysrKysrKywsLCwsLS0tLS4uAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALy4uLi4uLS0tLSwsLCwsLCwsLCwsLC0tLS0uLi4uLi8qKSkoKCcnJiYmJSUlJCQkJCQkJSUlJiYmJycoKCkpKi8uLi4uLi0tLS0sLCwsLCwsLCwsLCwtLS0tLi4uLi4vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALy8vLy8uLi4uLS0tLS0tLS0tLS0tLS0uLi4uLy8vLy8pKSgoJycmJiUlJSQkJCQjIyQkJCQlJSUmJicnKCgpKS8vLy8vLi4uLi0tLS0tLS0tLS0tLS0tLi4uLi8vLy8vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMTAvLi4uLi4uLi4uLi4uLi4vLy8vLzAwMDApKSgoJycmJSUkJCQjIyMjIyMjIyQkJCUlJicnKCgpKTAwMDAvLy8vLy4uLi4uLi4uLi4uLi4uLy8vLy8wMDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMTExMDE2PD47Ozg2NTMxLy8vLy8vLy8wMDAwMDAxMTEpKCgnJyYmJSQkIyMjIiIiIiIiIyMjJCQlJiYnJygoKTExMTAwMDAwMC8vLy8vLy8vLy8vLy8vMDAwMDAwMTExAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMjIyMTM8TFlfX1tWU01CNzAwMDAwMDAxMTExMTEyMjIpKCgnJiYlJSQjIyIiIiIhISIiIiIjIyQlJSYmJygoKTIyMjExMTExMTAwMDAwMDAwMDAwMDAwMTExMTExMjIyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMzMyMjVCWnB/g4B9e3JeQzExMTExMTEyMjIyMjIyMzMoKCcnJiYlJCQjIiIiISEhISEhIiIiIyQkJSYmJycoKDMzMjIyMjIyMjExMTExMTExMTExMTExMjIyMjIyMjMzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMzMzMzZEY3+UnZybmo9zTTIyMjIyMjMzMzMzMzMzMzMoKCcnJiUlJCMjIiIhISAgICAhISIiIyMkJSUmJycoKDMzMzMzMzMzMzMyMjIyMjIyMjIyMjIzMzMzMzMzMzMzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANDQ0NDdEZYSbpqenp5t9UDMzMzM0NDQ0NDQ0NDQ0NDQoKCcmJiUkJCMiIiEhICAgICAgISEiIiMkJCUmJicoKDQ0NDQ0NDQ0NDQ0NDMzMzMzMzMzNDQ0NDQ0NDQ0NDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANTU1NTdEZIScp6ioqJx8UDU1NTU1NTU1NTU1NTU1NTUoKCcmJiUkJCMiIiEgICAgICAgICEiIiMkJCUmJicoKDU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANjY2NjhEZIScp6ioqJx8UDY2NjY2NjY2NjY2NjY2NjYoKCcmJiUkIyMiISEgICAfHyAgICEhIiMjJCUmJicoKDY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj4+PkBKaIeeqqqqqp5/VT4+Pj4+Pj4+Pj4+Pj4+Pj4oKCcmJiUkIyMiISEgICAfHyAgICEhIiMjJCUmJicoKD4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz8/P0FMaYifqqurq5+BVz8/Pz8/Pz8/Pz8/Pz8/Pz8oKCcmJiUkJCMiIiEgICAgICAgICEiIiMkJCUmJicoKD8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEJOa4mgqqurq6CCWUFBQUFBQUFBQEBAQEBAQEAoKCcmJiUkJCMiIiEhICAgICAgISEiIiMkJCUmJicoKEBAQEBAQEBAQUFBQUFBQUFBQUFBQUFBQUBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQUFBQURQbYqhq6urq6GEXEJCQkJCQkJCQkJBQUFBQUEoKCcnJiUlJCMjIiIhISAgICAhISIiIyMkJSUmJycoKEFBQUJESE9VWVxfYWVoa2xsa2hlYV9cWVZSTkpGQUFBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQkJCQkVTcIyiq6ysrKKHYEREQ0NDQ0NDQ0NDQkJCQkIoKCcnJiYlJCQjIiIiISEhISEhIiIiIyQkJSYmJycoKEJCQ0dTZXeGjZOYnaGkpqenpqShnZiTjYeAeXFpYV1XAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ0NDQ0dWc46jrKysrKOJZEZFRUVEREREREREQ0NDQ0MpKCgnJiYlJSQjIyIiIiIhISIiIiIjIyQlJSYmJygoKUNDR1VuiqS1vMHFyczO0NHR0M7MycXBvLavqKCYkYl/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAREREREhZdpCkrK2traWMaElGRkZGRUVFRUVFREREREQpKCgnJyYmJSQkIyMjIiIiIiIiIyMjJCQlJiYnJygoKUREUGiKrMfW2tze4OHi4+Pj4+Lh4N7c2tbQy8W/uLCmAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAREVFRUpdeZOlra2traaPbU1HR0dHRkZGRkZFRUVFRUUpKSgoJycmJSUkJCQjIyMjIyMjIyQkJCUlJicnKCgpKUVGXX6jxNvk5eXl5eXl5eXl5eXl5eXl5eTh39zZ083GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARUVGRkxhfJWmra2traeSclFISEhHR0dHR0dGRkZGR0opKSgoJycmJiUlJSQkJCQjIyQkJCQlJSUmJicnKCgpKUZNbJC00eLl5eXk5OPj4+Li4+Pj5OTl5eXl5eXk4d7bAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARkZGSE9lgJenra2urqiVd1VJSEhISEhISEdHR0dHSlMqKSkoKCcnJiYmJSUlJCQkJCQkJSUlJiYmJycoKCkpKklYe5+/1+Pj4t7a19PRz87Oz9HT19re4uPk5eXl5eXlAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAR0dHSVNpg5mprq6urqqYe1tKSUlJSUlISEhISEdJTmAqKSkpKCgnJycmJiYlJSUlJSUlJSYmJicnJygoKSkpKk1liarH2dvW0crDvbezsK6usLO3vcPK0dbb4OPk5eXlAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAR0hIS1duh5yqrq6urquagGBMSkpKSUlJSUlISEhOWW4qKikpKSgoJycnJiYmJiYmJiYmJiYmJycnKCgpKSkqKlZ0lrDDzci/tayjm5SOioiIio6Um6Ostb/I0Nbc4ePkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASEhITVtyip6qrq6urqudhGZPSkpKSkpKSklJSUtVZHoqKiopKSkoKCgnJycnJiYmJiYmJycnJygoKCkpKSoqKmB+ma63tqyglYl9dnBqZ2RkZ2pwdn2JlaCst8HL09nfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASElJT192jaCrrq6urqyfiGtSS0tLS0pKSkpKSlBcbYIrKioqKSkpKCgoKCcnJycnJycnJycoKCgoKSkpKioqK2qDlaCimox9c2hdU1FQUE9PUFBRU11oc32MmqayvsjRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASUlKUmR6kKGsr6+vr62hjHFWTEtLS0tLS0pKTFJfcIIrKyoqKikpKSkoKCgoKCgoKCgoKCgoKCkpKSkqKiorK26Bi4yGeW1gUlBPTUxLTExMTEtMTU9QUmBteYeXpLC8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASUpLVWh+k6Otr66urqyij3VbTUxMTEtLS0tLTFNda30rKysqKioqKSkpKSgoKCgoKCgoKCgpKSkpKioqKisrK253eXRrXFFPTkxMTExMTExMTExMTExMTk9RXGt4h5akAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKyopKSgoJycnJygoKSkqK9DItpdxVUxLS0tLS0pKS00rKikpKCgnJycnKCgpKSorKyopKSgoKCcnKCgoKSoqK8vCspl6YFNPTk5NTEtMT1UrKiopKCgoJycoKCgpKiorKyoqKSkoKCgoKCgpKSorLLy0qZuMfG9lYF1aWVpdYWcsKyopKSgoKCgoKCkpKywvLi0sKysqKiorKywtLi8wMqqmoZmRiIB5dHBubW1vcHIyMC8tLCwrKyorLC0vMjU5NTMxMC8vLy8wMTM0Njc4OpybmJSQi4WAfHl2dXRzc3Q7ODUzMTAvLy8vMDI0Njk8PDo4NzY1NTY3ODo7PT9AQpaVk5GPjIiFgX58eXh3dnVDQD06ODY0MzM0NTY4Oz0/Pz08Ozo6Ojo7PD0+QEJDRZCQj46MioiFgoB9e3l4d3VFQ0E+PDo5ODc4OTo8PkBCLCsrKiopKSkpKSkqKisrLNPSyreTalJNTExMS0tNUFwsKysqKikpKSkpKSoqKyssLCsrKiopKSkpKSkqKisrLNDMw7GUc15WVVNQTk5RWGQsKysqKikpKSkpKSoqKywtLCwrKioqKSkpKSoqKywtLcK8tKeYiHpwamZjYWFlanEuLCsrKiopKSkpKiorLC8yMS8uLS0sLCwtLi8wMTI0Na6rp6GZkYmCfHh1dHR0dnc2MzIwLy4tLCwtLS8yNTk9ODY0MzIxMTIzNTY4Ojs9Pp+enJmVkIuGgn57eXh3d3c/PDk2NDIxMTExMjQ2OTw/Pz07Ojk4ODk6PD5AQkNFR5iYl5WTkI2JhYJ/fXt6eXhHREE+Ozk3NjU2Nzk7PUBCQ0E/Pj09PT4+P0FCREZHSZOTkpGQjouJhoOAfnx6eXdKR0RCPz07Ojo6Oz0/QUNFLS0sLCsrKioqKisrLCwtLdTU0su0jGNTUlBOTU5UYXUtLSwsKysqKioqKyssLC0tLS0sLCsrKioqKisrLCwtLdLQzMGtjnFmY19ZVVVda3ktLSwsKysqKioqKyssLC0vLi0tLCsrKysrKywsLS4wMcbCvLKll4l/eXNvbGxwdXwxLy4tLCsrKysrKywtLzI3NDMxMC8vLy8wMTM0NTc4OrGvrKihmpKLhoF+fHt7e3w6ODU0MjEwLy8vMDI1OD1BPDo4NjU0NTY3OTs9P0FCRKKhoJ6bl5KNiISBf318e3pFQT47ODY0MzM0NTc5PEBDQ0E/Pj08PD0/QUNFR0lKTJqampmXlZGOioaDgX59e3pNSUZDQD06OTg5Ojw+QUNGR0VDQUBAQUJDREVHSUtMTpSVlZSTko+NiYaEgX99e3lOTElGREE/PT09PkBCREZILy4uLS0sLCwsLCwtLS4uL9TU08/Do39yb2ZYUlluhJMvLi4tLSwsLCwsLC0tLi4vLy4uLS0sLCwsLCwtLS4uL9LRzse6po+DgHhrY2Vzgo8vLy4tLSwsLCwsLC0tLjAzMC8uLi0tLS0tLi8wMTM0NsbFwbqxpZqSjIZ/enl8gYY3NDEwLi4tLS0tLS4vMjY8OTc1MzIyMjM1Nzk6PD0+P7GysK2po52WkYyIhIKBgYFAPTo4NjU0MzIyMzY5PUJGQT88Ozk5OTs9QEJERkhJSqOkpKKgnZmUkIuIhYKAf31LSERAPTo4Nzc3ODo9QERISEZEQkFBQUNFR0lMTk9RUpucnZybmZaTj4uIhYKAfnxTUExJRUI/PTw8PT9CREdKS0lHRkVFRkdISUtNT1BSU5aXl5eXlZOQjYqHhIF/fXtUUU9MSUZDQUBAQUNFR0pMMDAvLy8uLi4uLi4vLy8wMNTU0cq3o6KqqJl8ZHKPoacwMC8vLy4uLi4uLi8vLzAxMTAwLy8uLi4uLi8vMDAxMs/PzMW6r6uopJmGeXuJlp0yMTAvLy4uLi4uLi8vMDM4MzIxMC8vLy8wMjU3OTs9P8PDwr64sqynopuSioeIi45AOzg1MzIxMTExMTIzNjtCPz07ODc2Nzk8P0FDRUZGR7CxsrGuq6ahnJeSjYqHhoRJREE+PDs5ODc3ODo+QkdMR0VCQD8/P0JESEtNT1BRUqOkpaWkop+bl5KOioeEgoBUUExHQ0A+PDs7PD5BRUlMTkxKSEdHSElMT1FTVVdYWJydnp+enZuXlJCMiIWCgH5aV1NPTEhEQkFAQUNGSUtOUU9NS0pKS01OT1JUVldYWZaYmZmZmJeUkY6Kh4SBf31aWFVST0xJRkVFRUdJS05QMjIxMTEwMDAwMDAxMTEyMtHTzr2nscXLy8KogH2ZqawyMjExMTAwMDAwMDExMTIzMzIyMTExMDAxMjM0NTY3OcjKxr20tsDGxbumj4qUnaI6NjQzMjIxMTEyMjIyMzY9ODY1NDMyMjQ3PEBER0lKS7q9vr28urq6t6+jmZKQkZFOSEM+Ozg3Nzc3Nzc4O0FJR0VCQD49PkFFSk5QUVFRUKyvsLGxsK6rp6GblY+LiIZTTklFQ0JBPz09PkBDSExRTkxJR0ZGR0pOUlZYWltbW6KkpaanpqShnZmUj4uHhIFdWVVQTEdEQkFAQUNGSk5SVFJQT05OT1FUWFpdXl9gYJydn6CgoJ6cmJSQjIiEgn9hXltXU09LSEZFRkhLTVBSV1VTUlFRUVNWWFpcXl9fYJaYmpubm5qXlZGOioaDgX5hX1xZVlJPTEpKSkxOUFJUNDQzMzMzMzMzMzM0NDQ1OMLKxrCqxc7Q0c/DmnqSpqc5NTQ0NDQ0MzM0NDQzNDQ1NjU1NDQzMzQ3O0FER0hISbe8urSzwMvOzsu6no6QmJtMRUA8Ojo6OTo6Ojk4NzpCQT88Ojg3ODxDTFRZXV5dXK2xtbe7v8PGxL2xo5iTkI5fWlNMR0NCQUFBQD8/QUdPUU9MSUZFR0xSWF1gYWFfXaaprK+xsrOxrqihmZONiYVhXFZPS0xLSEZFRUZJTlJXVlRSUE9PUVRZXmJlZmZmZZ+hpKanp6elop2Yko2JhYJnY19bVlFNSUdGRkhMUFRXW1lYVlZWWFteYmVnaGhoaJqcnqChoaCem5eSjoqGg4BpZ2RgXFdTT0xLTE1QUlVXXVxaWVlZWlxgY2VmZ2dnZ5aYmZucnJual5SQjIiFgn9oZmRhXlpWU1BPT1FSVFZYNzc3NzY2NjY3QElNT1BQUZyqraKwy9DR0dHMqXaCk5JUTUQ+QkNDQ0NDREI8ODc4PDw6OTg4ODtFVWJpa2tpZZyipKaxxM7Q0M7CpoqDiIlrY1lQTExMTExMS0dCPj9GT0xIREA+P0dUYm51d3Z0cJygpq21vsbKycO2ppiOiYZ0b2deVlFPTk5NS0hGSE1VXVpXVFFQUlhhaW9zdHJwbZ6ipamssLKzsKqjmpKMhoNxbWdgV1hXUU5MTE1PU1hcXl1bWllZW2Bla29yc3Jxb5ueoKOlpqemo56Zk46JhYFxbmtmYVtWUk9OTE9TVllcYmFgX15fYWVpbG9xcnJxb5ianJ6goaGfnJiUj4qGg4Bxb21pZWBbVlNRUVNVV1lbZGNiYWFhY2ZqbW9wcG9vbpSWmJqcnJybmJWRjYmFgn9vbWtpZmJeWldVVVZXWVpcPz8+Pj4+Pj9JepaYlpSRiWt1fYasy9HR0dHMqW1lbGqQi3VaYmpra2tqaWFOQT4+TEtIREA+PkVbepCYmZaQhnyBhpKowMzOzszAo4JycHGPh3lpYGBhYmJhX1dNRURJYl9aVE1HSVRne4mRkpCKg4iMk52qt8LGxcCzoZCDfHmJhHxxZl5aWFhWU09NTVJaaWZjYFxbXmVweoKGhoWCfpaZnaGlqq2uraegl4+Ign6Bf3t3clpZV1VTUlJUWFxgZ2ZlZGNkZmxyeH1/f357eZeZnJ6ho6SkoZ2Yko2Ig4B7eXZybGVfWlZUUVVZW15haWloZ2hpa29zd3p7e3t5d5WXmZydn5+enJiUj4qGg395d3VybmljXlpYV1haXF5famppaWlqbG9zdnh5eHd2dJKUl5mam5uamJWRjYmFgn92dXNxbmpmYV5cW1tcXl9gU1JPSEJCQkNZnsXJx8XCtVBSV2mVv83OzszClWBRUVK9uZtvam5ubW1tbWdTRUFBaWZhV0xERE9tlrG7u7iwomNmbX2XscDExL+xlXZjXV2spZN7aWRkZGRkYltRSEdMd3RuZltSU2F3j5+oqaWelXZ6gIqYp7O4uLOlk4J2b2ublo2AcmZfXFtZVlNQUVZedHJua2dmaXJ9iZGWlpSRjY6RlJicoaSmpaCZkYmCfXmPjouFeWRbWVdWVVZZXGBkcG9ubW1ucXd9hIiKioiFgpKVl5qcnqCfnpqVkIuGgn6EgoB7dm5nYFtXVlhcX2JkcXBwcHFydXl8gIOFhIOBfpGUlpianJycmpaSjomFgn+Af316dnFrZmFeXV5fYWJjcHBwcXFzdXh8f4CBgH99e5CSlJaYmZmZl5SQjIiFgn98e3p4dXFtaWVjYWFhYmNkhod8YEpEREdlqs3S0dHPxE1NTlRsj6eoqKmMaFZNTEzNxqh1V1NSUVFSVFNNRkNEjYqCcVxMSVd6pcDKy8nBtFpbX2t+kqCkpKGSfWhZU1G+tqKEaFtYV1dXV1ROSUlOioeAdmhdXGuEnK63uLSsomxucnmEj5mfn5mOgXRqY2CppJqLempeWVdWVFJSVFlhfXt4dHBvc3yIlJ2hoqCcl4iLjpGVmJucm5eSi4R+eXWamZWMfm1hW1lYWFlcYGRoeHd2dnZ3e4CHjZGTkpCNiY+Rk5aYmpubmZaSjYiEgHyMioiDfXZtZmBcW11gY2Vod3d3eHl7foKFiYyMjIqHhI+Rk5WXmZmZl5SRjYiEgX6GhYSBfXhzbWhlZGNkZWZndnZ3eHl6fYCDhoeHhoWDgI6QkpSWl5eWlZKPi4eEgX6CgYB+fHh0cGxpZ2dmZ2dnu72sgVZIR0tyss/T09LRyVhSTk1QVlxbWlxbVU5MTEvRya59UkhISEhISEhHRkVHrKmdhmlTTl+ErcbP0c/JvGFhX2BncHd4eHdwZlxUUE3HvqqKaFNOTU1NTUxKSEpRmZSMgHBkY3SNpbe/wb22q2xub3J2e4GIiIB5cWliXVqzraKTgG1eVlNSUVFSVVxjhIJ+end3fIWRnKSpqqiknoWHio2PkpOUk5CMh4F7dnKioJuRhHVoYFxbW1xfY2drfn59fX1/goiOlJiZmZeTj4yOkZOVl5eXlpOPi4eCfnuSkI6KhHx0bGZjYWJkZmlqfX19foCChIeMkJKSkY+MiY2PkZOVlpeWlZKPi4eDgH2Li4mHg355dG9samlpampre3x8fX+Bg4aJjI2NjIqIhYyOkJKTlJWUk5CNioaDgH2GhoWEgX56dnNwbWxra2tr1tXCl2JNSVGAudHT09PSy3BhU05NTk5OTk5OTU1PTkvRy7SJWkpISUlISEhHR0dJvbiojm9YVGiOs8jQ0tHMwXNxaWFcW1tbW1tbWllWU0/Lwq+RbVRLSkpKSklJSUxToJqQgnJnaXqTqrvDxsK7sXR2dnZ0dHZ5eXVwa2ZhXVm5sqiYhXJhV1JRUFFTV15miYaDf31+g4yXoamurqyoo4WHiYyOj5CQj42KhYB7dnGnpJ6ViXxwaGJgX2FjZ2ptg4OCgoOFiY6UmZ2enZuYlIuNj5GTlZWVlJGOioaBfnqWlZOOiYJ6c25qaGhpamxtgYKCg4WHiYyRlJaXlZORjouNj5GTlJSUk5GOioaDf3yPj46LiIR/enZycG9ubm5uf4CBgoSGiYuOkJGRkI6MiYuMjpCRkpOSkY+MiYWCf32KiomIhoOAfHh1c3Fwb29u2NC7lWdNS1uPwNLU1NPSzI15YlNOTU1NTU1NTVFWWFHSzbuWaE5KSkpKSklJSElMvrWjiW1ZWnKWt8rR09LNxImEem1jXFhWVVdaX2NjXVfNxbWZd1pOS0tKSkpJSk5WoZmNfnBpb4GYrbzFx8S+tYCCgn98eHZ2dnV0cW1oY169tqudi3hnXFdUU1NVWmFoi4iFgoGDiJGbpKywsa+rpoaIi42Oj5CPj42Kh4J9d3Kqp6GZjoN5cGpnZmZoa21wh4eGhoiKjpOYnaChoJ6bmIqMjpGSlJSUk5CNioaCfnqamZaSjYeAenVxb25ub3BxhYaGh4mLjZGVmJmamZeUkYqMjpCRkpOSkY+MiYaCf3yTkpGPjIiEgHx4dnRzcnJyg4SFh4iKjY+Sk5SUk5GPjImLjY6PkJGQj42LiIWCf3yOjo2MioeEgX57eHZ1c3JyxLOZeVxNTmidxdLU1NTTzqeTe2VWT01NTExNUFhmamLSzsCieFdMS0tLS0pKSktQs6WSemVaYXudusrR0tLOxp2XjYB0a2VhYWRpcHV2b2XOx7mhgmRUT05NTEtLTFFZnJKGeG1rdYecr7zEx8W/t42PjouGgn9+fn5/fXp1bme/uK6gkH5wZV9cWllaXmRrjImHhYWHjZWep62xsrCtqIiLjY+RkZGRkI+NiYWAenWsqKOck4mBeXNvbW1tb3FzioqKiouOkpabn6Kjo6GemoqMjpCSk5STkpCOioaCfnqdm5mVkYuGgHx4dnRzc3N0iImKi4yOkZSYmpycm5mXlImLjY6QkZGRkI6LiIWCf3yWlZSSj4yIhYF+e3l3dnV1hoeJioyOkJKUlpaWlZSSj4iKi4yOjo+OjYyJh4SBfnyQkJCPjYuIhYJ/fXp5d3Z1oolxXFBNVXeox9LU1NTTz7ysmYRxY1pVVFVaZ3uKj3PTz8OsiWVRTExMTEtLTE5ToJB+bF9caIKgucjO0dHOyKynnpSJgHl1dXd9hYqLhXfOyLyojG5cVlVTUE5OT1RdlIp+c21ve42gsLvCxcS/uZeZmJaSjouJiYqMi4iCenK/uK+jlIZ5b2pmY2FhY2dtjIqIh4iMkpmhqK6xsrCuqYuOkJKUlJSUk5KPjIiDfXitqqWel4+IgXx4dXRzdHV2jIyMjY+SlZmdoaOkpKKgnYqMjpCSk5OTkpCOi4eDf3ufnZuYlI+LhoJ+fHp4d3d3iouMjY+RlJeanJ2dnZuZloiKjI2PkJCQj42LiIWCfnyYl5aVko+MiYWCgH18enl4iYqLjY+QkpSWl5iYl5aUkYeIiouMjY2MjIqIhoOAfnuTkpKRj42LiIaDgX58e3l4KyopKSgoJycnJygoKSkqKywrKiopKSkpKSkpKSoqKywrKikpKCgnJycnKCgpKSorKyoqKSkoKCgnKCgoKSoqKywrKiopKSkpKSkpKSorKywrKiopKCgoJycoKCgpKiorLi4uLS0sKikpKCkpKSoqKywrKyoqKSkpKSkpKiorKywrKiopKSgoKCgoKCkpKiorNzc3NjY1MzIwLi0sLCwtLjAvLi0sLCsrKywsLS4uLzAuLSwsKysqKioqKisrLC0uOzo6Ojo5ODc1NDMyMjIzNDc2NTMyMTEwMDAxMjM0NTY0MzIxMC8uLi4uLzAxMjM0Pz49PTw8Ozs6OTg3Nzc4OT49Ozo5ODc2NjY2Nzc5Ojs5ODY1NDMzMzM0NTY3ODo7QkFAQD8+Pj08PDs7Ozw9PkFAPz49PDs7Ozs7PD0+P0A+PTs6OTg4ODg4OTo7PD0/LCsrKiopKSkpKSkqKisrLCsqKikoKCcnJycoKCkqKissKysqKikpKSkpKSoqKyssLCwrKyoqKSkpKSkqKisrLCsqKikoKCgnJygoKCkqKissKysqKikpKSkpKSoqKyssMDEyMjEwLiwrKioqKyssLCsrKikpKCgoKCgoKSkqKyssLCsrKiopKSkpKiorKywsOjs7Ozs6ODYzMS8uLi4vMC8uLSwrKioqKiorKywtLi8wLy8uLS0sLCsrLCwtLi8xPj4+Pj09PDo5NzY1NTU2NzU0MjEwLy4uLi4vMDEyNDU3NjQzMjExMDAxMjM0NTY4QUFBQEA/Pj49PDo6OTo7PDw7OTg2NTQzMzMzNDU3ODo8Ojk4NzY2NjY3ODk7PD0/RERDQ0JBQUA/Pj49Pj4/QUA+PTs6OTg4Nzg4OTo8PT9BPz49PDs7Ozs7PD0+P0FCLS0sLCsrKioqKisrLCwtLSoqKSgnJyYmJiYnJygpKiotLSwsKysqKioqKyssLC0tLi4uLi4tLCsrKisrLCwtLSoqKSgnJyYmJiYnJygpKistLSwsKysqKioqKyssLC0tNDU3ODg3NDEuLSwsLC0tLisqKSgoJycmJicnKCkpKisuLS0sKysrKysrKyssLS0uPz9AQEBAPjs4NTIxMDAxMy4tKyoqKSgoKCkpKissLS4zMjExMC8vLi4uLi8wMTM0QUJCQkJCQT89Ozk4Nzg5OjQyMC8uLSwsLCwtLi8xMzU6OTg3NjU0MzQ0NTc4OTo8RURERENDQkJBPz08PD0+Pzs5NzUzMjEwMDAxMjQ1Nzk/Pj07Ozo6Ojs7PD4/QEJDSEdHRkZFRENCQUFAQUFDRD48Ojk3NjU0NDU2Nzg6PD5EQ0JAQD8/Pz9AQEFCREVGLy4uLi4tLCwsLCwtLS4uLyopKCcmJSUkJCUlJicoKSovLi4tLSwsLCwsLC0tLi4vMTIzNjc2NDEuLSwtLS4uLyopKCcmJSUlJSUlJicoKSovLi4tLSwsLCwsLC0tLi4vODo+QUJCPjk0MS8uLi4vMCopKCgnJiUlJSUmJygpKSowLy4uLS0tLCwtLS0uLy8wQ0RGR0hHRUI9OTY0MzM1Ny0sKikoKCcnJycoKSorLC42NTU1NTQzMTExMTM0Njc5RUZHSEhIRkRCPz07Ozs9PjIwLy0sKyoqKiorLC4wMjQ+PTw7Ojk4ODg6Ozw9Pj9BSEhISEhHR0ZFQ0FAQEBCQzk3NTMxLy4uLS4vMDI1NzlDQkFAPz8/P0BBQkNERUdIS0tLSkpKSUhHRUREREVGSD07OTY1MzIxMTIzNTc5Oz1IRkZFRERERERFRkdISUpLMDEzOTw6NjEuLi4vLzAwMCkoJyYlJCMjIyMkJSYnKCkwMDAvLy4uLi4uLi8vMDAwNDc8RElLRj00MC8vLzAwMCkoJyYlJCMjIyMkJSYnKCowMDAvLy4uLi4uLi8vMDAwPUFGTFBRTUU9NjIwMDAxMiopKCcmJSQkJCQlJicoKSoyMTEwMC8vLy8vMDAxMTIzSEpMT1BQTkpEPzo3Njc5OywrKignJiYlJSYnJykqLC46Ojo7PDs5NzY2Nzg6PD0/SktMTk5OTUtIREFAP0BBQzEvLSwqKSgoKCgqKy0wMjVCQkFBQD8/Pj9BQ0RFRUZGTE1NTU1NTEtKR0VEREVGSDk2MzEvLSwrKywtLzI0NzpIR0ZGRUVGRkdISUpLS0xNT09PT09PTk1LSklISElKTD06NzUyMS8vLzAxMzY4Oz1MS0pKSkpKS0tMTE1OTk9QMjM6T2RoX0ozMDAxMTEyMikoJyUkIyIiIiIjJCUnKCkyMjExMTAwMDAwMDExMTIyNzxHVmRpYlE+NDExMTIyMikoJyUkIyIiIiIjJCUnKCkyMjIxMTEwMDAwMTExMjIzQkhPWF9iXlRIPTYzMzM0NikoJyYlJCMiIiMkJSYnKSo1NTU1NDQ0MzM0NDU2Njc4TlBTV1laWFNNRkA8Ozs9QCwqKSgmJSUkJCUmJygqLS8+P0FDRUVCPj09P0FDRUZGT1FSVFVWVVJOSkdFREVGSTEvLSspKCcmJycpKy0wMzZIR0hISEdHR0hKTU5NTU1NUVFSU1NTUlFOTEpJSUpMTTg1MjAtKyopKissLzE0ODpNTExMTU1OT1BRUlJSU1NTU1NUVFRUVFNRT05NTU5PUTw5NjQxLy0tLS4wMjU4Oz5QUFBQUFFSU1NUVFRVVVZWNDVAY4qXkGc4MzMzMzM0NCknJiUjIiEgICEiIyUmJyk0NDMzMzMzMzMzMzMzMzQ0O0FQZnuGf2ZIODQ0NDQ1NSkoJiUjIiEhISEiJCUmKCk1NTQ0NDQ0MzM0NDQ1NTU2SE9YZG5zb2NTRDs3Nzc5OykoJyUkIyIhISIjJCUnKCo6Ojs9PT49PT0+Pz9AQEBAU1ZaXmJjYl1VTUZCQEFDRiwqKScmJSQjIyQlJikrLjFERUdMUVJMSEhKTE5PUFBQVFZZW11dXFpVUU1LSktNTzEvLCooJyYlJicoKi0wNDdNTk9QUVJSUlJVWVlXVlVVVVZYWVpaWllVUlBPT1BRUzg1Mi8sKikoKSosLzI1ODxSUlNUVVZYWVpbW1tbWlpaV1dYWVpaWllXVVNSUlNVVj06NjMwLiwrKy0vMjU4Oz5VVVZXWFlaXFxdXV1cXFxcODhDaZWlnm8+NjY2Njc3NyknJiQjISAgICAiIyQmJyk3Nzc2NjY2NjY2Njc3Nzc3P0ZWb4mWj3NQPTg4ODg4OSknJiUjIiEgICEiIyUmJyk5OTo6Ozw8Ozw8PDw8PDw8TVVgbXmAfW9cS0A8Oz1ARCkoJiUkIiEhISEiJCUnKStBQ0dLTlBRUVFSUlJSUU9NWFxhZmpsa2VdVExIR0dJTCwqKScmJCMjIyQlJyksMDNKTE5SWmBWWFpcXl9fXlxbWlxfYWRlZGFcV1NRUVFTVTIvLSooJyYlJSYoKy4yNTlUVVdaXF5fYGBgZWNhX15dWVtdX2BhYWBcWFZVVlZYWTk2Mi8sKigoKCosLzI2Oj1YWVpcXmFjZWZmZmVkY2JhW1xdXmBgYF9dW1lYWFlaWz06NzMwLSsrKy0vMjU5PD9aW1xeYGJjZWZmZmVlZGNjPT5IbZioonRFPj4+Pj49PSknJiQjISAgICAiIyQmJyk9PT4/QEFCQkNCQkFBQD8+Q0padI6clnlWQz49PT0+QCknJiUjIiEgICEiIyUmJyk+QEVLUFNUVVVVVFNST01KUlpmdIGIhXdiUEVBQkVKTykoJiUkIiEhISEiJCUnKSxKUFhfZ2xub29vbm1rZ2NeXGFmbHFzcm1kWlJOTk9RVC0rKScmJCMjIyQlJyouMTVRVFhcY3VxcXNzc3JvbGlmXmFkZ2lramdjXlpYV1laXDMwLSsoJyYlJScpLC8zNzpaXWBkaGxvcXJzdW5samhmXmBiZGZnZ2ZiX11cXF1eXzo3MzAtKikoKCotMDM3Oj5eYGJkZ2ttcHFxcW9ta2poX2BiY2VmZmVjYV9eXl9gYT47NzQwLiwrKy0wMzY6PUBgYWNlZ2psbm9vb25ta2ppQUJMcJqpo3dJQkJBQUFBQSknJiUjIiEgICEiIyUmJylAQUhWY2ltcXJvbGhiXFVQR01dd5GfmX1bR0JBQUNHTCkoJiUkIiEhISEiJCUmKClGTVpreYGFhoaFgn96c2xkVl5qeIWNinxnVUlGSU9WXSkoJyUkIyIhISIjJCYoKi5VX2t3goqOkJCPjYqGgHlyYGVrcHZ4d3JpYFlVVVdaXS4rKScmJSQjIyQmKCsvMzdZXmRseIOIiYmIhoN/enVxYmVoa25wb21pZGFfX2BiZDQxLiwpJyYmJicqLTA0ODthZGluc3l9gIKCgHx4dHFvYmRmaWtsbGtoZWNjY2NkZTw4NTEuKyopKSstMTQ4Oz5kZmlscHR3eXt7enh2c3FvY2RmaGlqa2tpZmVkZGVmZj88ODUyLy0sLC4wNDc6PkFlZ2lsb3J0dnd4d3V0cnFwQ0VQdJ2qpXxNRERERENDRykoJyUkIyIhISIjJCUnKClDSGmZs73DxcXBu7OpnY9/SU9gepShm4BfS0VERUpSXSkoJyUkIyIiIiIjJCYnKCpRYHiUqbO4ubm3s6+nnpKFWWFtfImQjX9rWE1LUFhhaiooJyYlJCMiIiMkJSYpLC9gbXyLmKKmqKinpaKdlo6FY2hudHl8e3ZuZV9cXV9jZi4sKignJiUkJCUnKSwwNTlhaHB6hY2SlpeWk4+KhH96ZWhsb3J0dHJuamdlZWZoajYzMC0qKScnJygrLjE1OT1na3B2fIKHiouLiIWBfXl2ZWhqbW9xcXBua2ppaWlqaz06NjMwLSsqKywvMjU5PD9pbG9zd3t+gYKCgX99enh2ZmhqbG1vb29tbGtqamtra0A9OjczMS8uLi8yNTg7PkFqbG9ydXh7fX5+fnx6eXd1RUhUep+rpoJSR0ZGRkZHVCkoJyYlJCMjIyMkJSYnKClGWZbO3+Dh4ODf3t3Y0caySlJjfZejnYRkT0hHSlJgbykoJyYlJCQjIyQkJSYnKSpedJOxw8vMy8vLysjEvbKjW2RwfouRjoFuXFFPVV9qdCopKCcmJSQkJCQlJicpLTFpd4eXpKuur6+vrq2qpJyTZmtxd3x+fnlyamRiY2Zqbi8tKykoJyYmJiYoKi0xNjpob3iCi5KWmpubmZaRi4aAaGtvcnV3d3Zzb21ra2xucDg0MS4sKikoKSosLzI2Oj1tcXZ8goiMj5CQjouHhIB8aWxucXN1dXRzcW9vbm9vcD88ODUyLy0sLS4wMzY5PD9ucXR4fYCEhoiIh4WDgH58amxucHFyc3RzcnFwcHBwcEI/PDg1MzEwMDEzNjk8P0JvcXR3en2AgoOEg4KAfnx6R0tagKKsqIhZSUhISEpPaiopKCcmJSUkJCUlJicoKSpNcbPa29PMx8fK0Nfc3tzQS1RngZmkn4hpU0pJTllrfSopKCcmJiUlJSUmJicoKStogZ+3wcK+u7u9wcXHxsC0XWdzgIySj4NxYFVSWGJueispKCcnJiUlJSUmJygqLTJufIuYoqepqKipqqyrqKKZaW50en6BgHx2b2lnaGtvczEuLCspKCcnJygpKy4yNjtudX2GjZOWmZqbmpeTj4qFa29ydnl7e3p3dHJxcXJzdDk2MzAuLCsqKystMDM2Oj5ydnuAhouPkZKSkY6MiIWCbW9ydXd4eXl3dnV0c3N0dEE+Ojc0MS8vLzAyNDc6PUBydnl9gYWIiouMi4mHhYOAbnBxc3V3eHh4d3Z1dHR0dENAPTo4NTMyMjM1Nzo9QEJzdXh7f4KEhoeIh4aEgoF/SE5ghaStqY5gTEpJS1FafSoqKSgnJyYmJiYnJygpKipYh7m9rZuOh4iQna2+zNXTTVhshZukn4tuV01MUV1vgysqKSgnJyYmJiYnJygpKituhZynqKKbl5ico6y1ury2YGl1go2Sj4V1ZFlVWWJveysqKSgoJycmJicnKCkrLTJve4eSmZubmpqbnqGko6CabHF3fIGDg396dG9sbW9zdzIwLiwrKikpKSkqLC8zNztyeYCHjJGUlpeYl5aTkIyIbnJ2eXx+fn58eXd2dXZ3eDs3NTIwLi0sLC0vMTQ3Oj52en6DiIyQkpOTkpCOi4iFcHN2eHp8fHx8enl4eHh4eEM/PDk2NDIxMTIzNTg7PkB2en2BhIiLjY6OjYyKiIaEcXN1d3l6fHx8e3p5eXh4eEVCPz06ODY1NTY3OTs+QUN3eXx/goWHiYqLiomIhoSDSlJmi6atqpNoT0tLTFVmiSsqKikoKCcnJycoKCkqKitgj5KBbFxVVFZcZnaLobbBUFxwiJuinIpwW1BNUVttgisqKikoKCgnJygoKCkqKyxugIqMh395dXZ6goyYo6usY2x4g42Rj4Z4al5YWmFseCwrKikpKCgoKCgoKSorLTFud4CHi4yLioqMj5OXmZmWb3V6f4OGhYN+eXRxcXN2ejMxLy4tLCsrKissLTAzNzt1e4GGi4+Rk5SUlJOSj4yJcnV5fH+BgoGAfnx6enp7fDw5NjQyMC8uLy8wMjU3Oj55fYGGio2QkpOTk5KQjYuIdHZ5e31/gIB/fn18fHx7e0RBPjs4NjQzMzQ1Nzk8PkF6fYCEh4qNjpCQj46Ni4mHdHZ4enx+f39/fn59fHx7e0dEQT88Ojk4Nzg5Oz0/QUR6fX+ChYiKi4yNjYyLiYiGTFhwjaOppJFtVE1LTFRmdywrKiopKSkpKSkpKSoqKyxsZ2RYT01NTU1NT1VhdIugU2B0iZidl4dxXlRQUVlneiwrKyoqKSkpKSkpKiorKyxqc3d0b2lkYmJla3N9iZScZm96hI2Rj4h9cGVeXGBodC0sKyoqKSkpKSkpKissLjBrcXd8fn9/fn+AgoaKjY+Pc3h9goaIiIaCfnl2dXZ5fDQyMTAvLi0sLCwtLzEzNzp4fYKGio2PkJGSkpGQjoyKdXl8f4KEhYWDgoB+fn1+fj07ODU0MjExMTEyNDU4Oz58gISHi46RkpOUk5KRj42Ld3p8foCCg4OCgoGAf39/fkZDQD07ODc2NTY3ODo8P0F9gIOGiYyOkJGRkZCPjYyKeHp8fX+BgoKCgYGAf39+fkhGQ0E/PTs6Ojo7PD5AQkR9f4KFh4qMjY6Pjo6NjIqJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";function Zf(){let r=new wr({antialias:ls.aa,alpha:!0,stencil:!1,powerPreference:ls.power});return r.debug.checkShaderErrors=!1,r.outputColorSpace=it,r.toneMapping=eo,r.toneMappingExposure=1.05,r}var XA=null;function Sp(){if(!XA){let e=new Uint16Array(256).map((A,n)=>ah.toHalfFloat(6*Math.pow(n/255,2.2))),t=atob(bh);XA=new Uint16Array(336*128*4);for(let A=0,n=0;A<t.length;A++,n+=4)XA[n]=XA[n+1]=XA[n+2]=e[t.charCodeAt(A)],XA[n+3]=15360}let r=new Dn(XA,336,128,wt,Bn);return r.mapping=zn,r.minFilter=r.magFilter=mt,r.needsUpdate=!0,r}function Qf(r,{dark:e=!1}={}){let t=Sp();r.environment=t,r.environmentIntensity=e?.95:.85;let A=new qA(16777215,1.35);A.position.set(3.2,4.2,3.6);let n=new qA(e?16773602:16777215,e?2.2:1.1);return n.position.set(-2,2.4,-4),r.add(A,n),t}var Tp=()=>new Promise(r=>setTimeout(r,0));async function $f(r,e,t,A){let n=A.visible;A.visible=!0;let i=r.compileAsync(e,t).catch(()=>{});A.visible=n,await i;let s=[];A.traverse(a=>{a.isMesh&&s.push([a,a.visible,a.frustumCulled])});for(let[a]of s)s.forEach(([o])=>{o.visible=o===a}),a.frustumCulled=!1,A.visible=!0,r.render(e,t),A.visible=n,s.forEach(([o,l,c])=>{o.visible=l,o.frustumCulled=c}),await Tp()}function ao(r,e){if(e===Ah)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Ri||e===Zr){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let A=t.count-2,n=[];if(e===Ri)for(let s=1;s<=A;s++)n.push(t.getX(0)),n.push(t.getX(s)),n.push(t.getX(s+1));else for(let s=0;s<A;s++)s%2===0?(n.push(t.getX(s)),n.push(t.getX(s+1)),n.push(t.getX(s+2))):(n.push(t.getX(s+2)),n.push(t.getX(s+1)),n.push(t.getX(s)));n.length/3!==A&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let i=r.clone();return i.setIndex(n),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var ts=class extends hA{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fo(t)}),this.register(function(t){return new mo(t)}),this.register(function(t){return new To(t)}),this.register(function(t){return new Eo(t)}),this.register(function(t){return new wo(t)}),this.register(function(t){return new bo(t)}),this.register(function(t){return new vo(t)}),this.register(function(t){return new xo(t)}),this.register(function(t){return new yo(t)}),this.register(function(t){return new po(t)}),this.register(function(t){return new _o(t)}),this.register(function(t){return new go(t)}),this.register(function(t){return new So(t)}),this.register(function(t){return new Mo(t)}),this.register(function(t){return new ho(t)}),this.register(function(t){return new Ro(t)}),this.register(function(t){return new Co(t)})}load(e,t,A,n){let i=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let l=TA.extractUrlBase(e);s=TA.resolveURL(l,this.path)}else s=TA.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){n?n(l):console.error(l),i.manager.itemError(e),i.manager.itemEnd(e)},o=new Mi(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{i.parse(l,s,function(c){t(c),i.manager.itemEnd(e)},a)}catch(c){a(c)}},A,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,A,n){let i,s={},a={},o=new TextDecoder;if(typeof e=="string")i=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Th){try{s[we.KHR_BINARY_GLTF]=new Lo(e)}catch(h){n&&n(h);return}i=JSON.parse(s[we.KHR_BINARY_GLTF].content)}else i=JSON.parse(o.decode(e));else i=e;if(i.asset===void 0||i.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ko(i,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let h=this.pluginCallbacks[c](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,s[h.name]=!0}if(i.extensionsUsed)for(let c=0;c<i.extensionsUsed.length;++c){let h=i.extensionsUsed[c],u=i.extensionsRequired||[];switch(h){case we.KHR_MATERIALS_UNLIT:s[h]=new uo;break;case we.KHR_DRACO_MESH_COMPRESSION:s[h]=new Po(i,this.dracoLoader);break;case we.KHR_TEXTURE_TRANSFORM:s[h]=new Io;break;case we.KHR_MESH_QUANTIZATION:s[h]=new No;break;default:u.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(s),l.setPlugins(a),l.parse(A,n)}parseAsync(e,t){let A=this;return new Promise(function(n,i){A.parse(e,t,n,i)})}};function Ep(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var we={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ho=class{constructor(e){this.parser=e,this.name=we.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let A=0,n=t.length;A<n;A++){let i=t[A];i.extensions&&i.extensions[this.name]&&i.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,i.extensions[this.name].light)}}_loadLight(e){let t=this.parser,A="light:"+e,n=t.cache.get(A);if(n)return n;let i=t.json,o=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],l,c=new ge(16777215);o.color!==void 0&&c.setRGB(o.color[0],o.color[1],o.color[2],st);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":l=new qA(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xr(c),l.distance=h;break;case"spot":l=new qr(c),l.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,l.angle=o.spot.outerConeAngle,l.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return l.position.set(0,0,0),l.decay=2,wA(l,o),o.intensity!==void 0&&(l.intensity=o.intensity),l.name=t.createUniqueName(o.name||"light_"+e),n=Promise.resolve(l),t.cache.add(A,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,A=this.parser,i=A.json.nodes[e],a=(i.extensions&&i.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(o){return A._getNodeRef(t.cache,a,o)})}},uo=class{constructor(){this.name=we.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(e,t,A){let n=[];e.color=new ge(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let s=i.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],st),e.opacity=s[3]}i.baseColorTexture!==void 0&&n.push(A.assignTexture(e,"map",i.baseColorTexture,it))}return Promise.all(n)}},po=class{constructor(e){this.parser=e,this.name=we.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=n.extensions[this.name].emissiveStrength;return i!==void 0&&(t.emissiveIntensity=i),Promise.resolve()}},fo=class{constructor(e){this.parser=e,this.name=we.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let A=this.parser.json.materials[e];return!A.extensions||!A.extensions[this.name]?null:_t}extendMaterialParams(e,t){let A=this.parser,n=A.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&i.push(A.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&i.push(A.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(i.push(A.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let a=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new te(a,a)}return Promise.all(i)}},mo=class{constructor(e){this.parser=e,this.name=we.KHR_MATERIALS_DISPERSION}getMaterialType(e){let A=this.parser.json.materials[e];return!A.extensions||!A.extensions[this.name]?null:_t}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=n.extensions[this.name];return t.dispersion=i.dispersion!==void 0?i.dispersion:0,Promise.resolve()}},go=class{constructor(e){this.parser=e,this.name=we.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let A=this.parser.json.materials[e];return!A.extensions||!A.extensions[this.name]?null:_t}extendMaterialParams(e,t){let A=this.parser,n=A.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&i.push(A.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&i.push(A.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(i)}},bo=class{constructor(e){this.parser=e,this.name=we.KHR_MATERIALS_SHEEN}getMaterialType(e){let A=this.parser.json.materials[e];return!A.extensions||!A.extensions[this.name]?null:_t}extendMaterialParams(e,t){let A=this.parser,n=A.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=n.extensions[this.name];if(s.sheenColorFactor!==void 0){let a=s.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],st)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&i.push(A.assignTexture(t,"sheenColorMap",s.sheenColorTexture,it)),s.sheenRoughnessTexture!==void 0&&i.push(A.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(i)}},vo=class{constructor(e){this.parser=e,this.name=we.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let A=this.parser.json.materials[e];return!A.extensions||!A.extensions[this.name]?null:_t}extendMaterialParams(e,t){let A=this.parser,n=A.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&i.push(A.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(i)}},xo=class{constructor(e){this.parser=e,this.name=we.KHR_MATERIALS_VOLUME}getMaterialType(e){let A=this.parser.json.materials[e];return!A.extensions||!A.extensions[this.name]?null:_t}extendMaterialParams(e,t){let A=this.parser,n=A.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&i.push(A.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let a=s.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(a[0],a[1],a[2],st),Promise.all(i)}},yo=class{constructor(e){this.parser=e,this.name=we.KHR_MATERIALS_IOR}getMaterialType(e){let A=this.parser.json.materials[e];return!A.extensions||!A.extensions[this.name]?null:_t}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=n.extensions[this.name];return t.ior=i.ior!==void 0?i.ior:1.5,Promise.resolve()}},_o=class{constructor(e){this.parser=e,this.name=we.KHR_MATERIALS_SPECULAR}getMaterialType(e){let A=this.parser.json.materials[e];return!A.extensions||!A.extensions[this.name]?null:_t}extendMaterialParams(e,t){let A=this.parser,n=A.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&i.push(A.assignTexture(t,"specularIntensityMap",s.specularTexture));let a=s.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(a[0],a[1],a[2],st),s.specularColorTexture!==void 0&&i.push(A.assignTexture(t,"specularColorMap",s.specularColorTexture,it)),Promise.all(i)}},Mo=class{constructor(e){this.parser=e,this.name=we.EXT_MATERIALS_BUMP}getMaterialType(e){let A=this.parser.json.materials[e];return!A.extensions||!A.extensions[this.name]?null:_t}extendMaterialParams(e,t){let A=this.parser,n=A.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&i.push(A.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(i)}},So=class{constructor(e){this.parser=e,this.name=we.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let A=this.parser.json.materials[e];return!A.extensions||!A.extensions[this.name]?null:_t}extendMaterialParams(e,t){let A=this.parser,n=A.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&i.push(A.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(i)}},To=class{constructor(e){this.parser=e,this.name=we.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,A=t.json,n=A.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let i=n.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(A.extensionsRequired&&A.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,i.source,s)}},Eo=class{constructor(e){this.parser=e,this.name=we.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,A=this.parser,n=A.json,i=n.textures[e];if(!i.extensions||!i.extensions[t])return null;let s=i.extensions[t],a=n.images[s.source],o=A.textureLoader;if(a.uri){let l=A.options.manager.getHandler(a.uri);l!==null&&(o=l)}return this.detectSupport().then(function(l){if(l)return A.loadTextureImage(e,s.source,o);if(n.extensionsRequired&&n.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return A.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wo=class{constructor(e){this.parser=e,this.name=we.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,A=this.parser,n=A.json,i=n.textures[e];if(!i.extensions||!i.extensions[t])return null;let s=i.extensions[t],a=n.images[s.source],o=A.textureLoader;if(a.uri){let l=A.options.manager.getHandler(a.uri);l!==null&&(o=l)}return this.detectSupport().then(function(l){if(l)return A.loadTextureImage(e,s.source,o);if(n.extensionsRequired&&n.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return A.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ro=class{constructor(e){this.name=we.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,A=t.bufferViews[e];if(A.extensions&&A.extensions[this.name]){let n=A.extensions[this.name],i=this.parser.getDependency("buffer",n.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return i.then(function(a){let o=n.byteOffset||0,l=n.byteLength||0,c=n.count,h=n.byteStride,u=new Uint8Array(a,o,l);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(c,h,u,n.mode,n.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(c*h);return s.decodeGltfBuffer(new Uint8Array(d),c,h,u,n.mode,n.filter),d})})}else return null}},Co=class{constructor(e){this.name=we.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,A=t.nodes[e];if(!A.extensions||!A.extensions[this.name]||A.mesh===void 0)return null;let n=t.meshes[A.mesh];for(let l of n.primitives)if(l.mode!==It.TRIANGLES&&l.mode!==It.TRIANGLE_STRIP&&l.mode!==It.TRIANGLE_FAN&&l.mode!==void 0)return null;let s=A.extensions[this.name].attributes,a=[],o={};for(let l in s)a.push(this.parser.getDependency("accessor",s[l]).then(c=>(o[l]=c,o[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let c=l.pop(),h=c.isGroup?c.children:[c],u=l[0].count,d=[];for(let f of h){let v=new he,p=new _,b=new ot,m=new _(1,1,1),g=new Lr(f.geometry,f.material,u);for(let x=0;x<u;x++)o.TRANSLATION&&p.fromBufferAttribute(o.TRANSLATION,x),o.ROTATION&&b.fromBufferAttribute(o.ROTATION,x),o.SCALE&&m.fromBufferAttribute(o.SCALE,x),g.setMatrixAt(x,v.compose(p,b,m));for(let x in o)if(x==="_COLOR_0"){let w=o[x];g.instanceColor=new GA(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&f.geometry.setAttribute(x,o[x]);Ke.prototype.copy.call(g,f),this.parser.assignFinalMaterial(g),d.push(g)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}},Th="glTF",Ci=12,yh={JSON:1313821514,BIN:5130562},Lo=class{constructor(e){this.name=we.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ci),A=new TextDecoder;if(this.header={magic:A.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Th)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-Ci,i=new DataView(e,Ci),s=0;for(;s<n;){let a=i.getUint32(s,!0);s+=4;let o=i.getUint32(s,!0);if(s+=4,o===yh.JSON){let l=new Uint8Array(e,Ci+s,a);this.content=A.decode(l)}else if(o===yh.BIN){let l=Ci+s;this.body=e.slice(l,l+a)}s+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Po=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=we.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let A=this.json,n=this.dracoLoader,i=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,a={},o={},l={};for(let c in s){let h=Do[c]||c.toLowerCase();a[h]=s[c]}for(let c in e.attributes){let h=Do[c]||c.toLowerCase();if(s[c]!==void 0){let u=A.accessors[e.attributes[c]],d=Vn[u.componentType];l[h]=d.name,o[h]=u.normalized===!0}}return t.getDependency("bufferView",i).then(function(c){return new Promise(function(h,u){n.decodeDracoFile(c,function(d){for(let f in d.attributes){let v=d.attributes[f],p=o[f];p!==void 0&&(v.normalized=p)}h(d)},a,l,st,u)})})}},Io=class{constructor(){this.name=we.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},No=class{constructor(){this.name=we.KHR_MESH_QUANTIZATION}},As=class extends SA{constructor(e,t,A,n){super(e,t,A,n)}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,n=this.valueSize,i=e*n*3+n;for(let s=0;s!==n;s++)t[s]=A[i+s];return t}interpolate_(e,t,A,n){let i=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=a*2,l=a*3,c=n-t,h=(A-t)/c,u=h*h,d=u*h,f=e*l,v=f-l,p=-2*d+3*u,b=d-u,m=1-p,g=b-u+h;for(let x=0;x!==a;x++){let w=s[v+x+a],S=s[v+x+o]*c,R=s[f+x+a],L=s[f+x]*c;i[x]=m*w+g*S+p*R+b*L}return i}},wp=new ot,Uo=class extends As{interpolate_(e,t,A,n){let i=super.interpolate_(e,t,A,n);return wp.fromArray(i).normalize().toArray(i),i}},It={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Vn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_h={9728:gt,9729:mt,9984:to,9985:ni,9986:mn,9987:aA},Mh={33071:BA,33648:oi,10497:zA},oo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Do={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},EA={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rp={CUBICSPLINE:void 0,LINEAR:VA,STEP:wn},lo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cp(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Fn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Lt})),r.DefaultMaterial}function JA(r,e,t){for(let A in t.extensions)r[A]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[A]=t.extensions[A])}function wA(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Lp(r,e,t){let A=!1,n=!1,i=!1;for(let l=0,c=e.length;l<c;l++){let h=e[l];if(h.POSITION!==void 0&&(A=!0),h.NORMAL!==void 0&&(n=!0),h.COLOR_0!==void 0&&(i=!0),A&&n&&i)break}if(!A&&!n&&!i)return Promise.resolve(r);let s=[],a=[],o=[];for(let l=0,c=e.length;l<c;l++){let h=e[l];if(A){let u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;s.push(u)}if(n){let u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(u)}if(i){let u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;o.push(u)}}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(o)]).then(function(l){let c=l[0],h=l[1],u=l[2];return A&&(r.morphAttributes.position=c),n&&(r.morphAttributes.normal=h),i&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function Pp(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,A=e.weights.length;t<A;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let A=0,n=t.length;A<n;A++)r.morphTargetDictionary[t[A]]=A}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ip(r){let e,t=r.extensions&&r.extensions[we.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+co(t.attributes):e=r.indices+":"+co(r.attributes)+":"+r.mode,r.targets!==void 0)for(let A=0,n=r.targets.length;A<n;A++)e+=":"+co(r.targets[A]);return e}function co(r){let e="",t=Object.keys(r).sort();for(let A=0,n=t.length;A<n;A++)e+=t[A]+":"+r[t[A]]+";";return e}function Oo(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Np(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Up=new he,ko=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ep,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let A=!1,n=!1,i=-1;typeof navigator<"u"&&(A=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,n=navigator.userAgent.indexOf("Firefox")>-1,i=n?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||A||n&&i<98?this.textureLoader=new Kr(this.options.manager):this.textureLoader=new Jr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let A=this,n=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([A.getDependencies("scene"),A.getDependencies("animation"),A.getDependencies("camera")])}).then(function(s){let a={scene:s[0][n.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:n.asset,parser:A,userData:{}};return JA(i,a,n),wA(a,n),Promise.all(A._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],A=this.json.meshes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n].joints;for(let a=0,o=s.length;a<o;a++)e[s[a]].isBone=!0}for(let n=0,i=e.length;n<i;n++){let s=e[n];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(A[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,A){if(e.refs[t]<=1)return A;let n=A.clone(),i=(s,a)=>{let o=this.associations.get(s);o!=null&&this.associations.set(a,o);for(let[l,c]of s.children.entries())i(c,a.children[l])};return i(A,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let A=0;A<t.length;A++){let n=e(t[A]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let A=[];for(let n=0;n<t.length;n++){let i=e(t[n]);i&&A.push(i)}return A}getDependency(e,t){let A=e+":"+t,n=this.cache.get(A);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(i){return i.loadNode&&i.loadNode(t)});break;case"mesh":n=this._invokeOne(function(i){return i.loadMesh&&i.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(i){return i.loadBufferView&&i.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(i){return i.loadMaterial&&i.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(i){return i.loadTexture&&i.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(i){return i.loadAnimation&&i.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(i){return i!=this&&i.getDependency&&i.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(A,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let A=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(i,s){return A.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],A=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[we.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(i,s){A.load(TA.resolveURL(t.uri,n.path),i,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(A){let n=t.byteLength||0,i=t.byteOffset||0;return A.slice(i,i+n)})}loadAccessor(e){let t=this,A=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let s=oo[n.type],a=Vn[n.componentType],o=n.normalized===!0,l=new a(n.count*s);return Promise.resolve(new qe(l,s,o))}let i=[];return n.bufferView!==void 0?i.push(this.getDependency("bufferView",n.bufferView)):i.push(null),n.sparse!==void 0&&(i.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),i.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(i).then(function(s){let a=s[0],o=oo[n.type],l=Vn[n.componentType],c=l.BYTES_PER_ELEMENT,h=c*o,u=n.byteOffset||0,d=n.bufferView!==void 0?A.bufferViews[n.bufferView].byteStride:void 0,f=n.normalized===!0,v,p;if(d&&d!==h){let b=Math.floor(u/d),m="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+b+":"+n.count,g=t.cache.get(m);g||(v=new l(a,b*d,n.count*d/c),g=new di(v,d/c),t.cache.add(m,g)),p=new pi(g,o,u%d/c,f)}else a===null?v=new l(n.count*o):v=new l(a,u,n.count*o),p=new qe(v,o,f);if(n.sparse!==void 0){let b=oo.SCALAR,m=Vn[n.sparse.indices.componentType],g=n.sparse.indices.byteOffset||0,x=n.sparse.values.byteOffset||0,w=new m(s[1],g,n.sparse.count*b),S=new l(s[2],x,n.sparse.count*o);a!==null&&(p=new qe(p.array.slice(),p.itemSize,p.normalized));for(let R=0,L=w.length;R<L;R++){let B=w[R];if(p.setX(B,S[R*o]),o>=2&&p.setY(B,S[R*o+1]),o>=3&&p.setZ(B,S[R*o+2]),o>=4&&p.setW(B,S[R*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,A=this.options,i=t.textures[e].source,s=t.images[i],a=this.textureLoader;if(s.uri){let o=A.manager.getHandler(s.uri);o!==null&&(a=o)}return this.loadTextureImage(e,i,a)}loadTextureImage(e,t,A){let n=this,i=this.json,s=i.textures[e],a=i.images[t],o=(a.uri||a.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,A).then(function(c){c.flipY=!1,c.name=s.name||a.name||"",c.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(c.name=a.uri);let u=(i.samplers||{})[s.sampler]||{};return c.magFilter=_h[u.magFilter]||mt,c.minFilter=_h[u.minFilter]||aA,c.wrapS=Mh[u.wrapS]||zA,c.wrapT=Mh[u.wrapT]||zA,n.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let A=this,n=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let s=n.images[e],a=self.URL||self.webkitURL,o=s.uri||"",l=!1;if(s.bufferView!==void 0)o=A.getDependency("bufferView",s.bufferView).then(function(h){l=!0;let u=new Blob([h],{type:s.mimeType});return o=a.createObjectURL(u),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let c=Promise.resolve(o).then(function(h){return new Promise(function(u,d){let f=u;t.isImageBitmapLoader===!0&&(f=function(v){let p=new rt(v);p.needsUpdate=!0,u(p)}),t.load(TA.resolveURL(h,i.path),f,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(o),h.userData.mimeType=s.mimeType||Np(s.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),h});return this.sourceCache[e]=c,c}assignTexture(e,t,A,n){let i=this;return this.getDependency("texture",A.index).then(function(s){if(!s)return null;if(A.texCoord!==void 0&&A.texCoord>0&&(s=s.clone(),s.channel=A.texCoord),i.extensions[we.KHR_TEXTURE_TRANSFORM]){let a=A.extensions!==void 0?A.extensions[we.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=i.associations.get(s);s=i.extensions[we.KHR_TEXTURE_TRANSFORM].extendTexture(s,a),i.associations.set(s,o)}}return n!==void 0&&(s.colorSpace=n),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,A=e.material,n=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+A.uuid,o=this.cache.get(a);o||(o=new gi,yt.prototype.copy.call(o,A),o.color.copy(A.color),o.map=A.map,o.sizeAttenuation=!1,this.cache.add(a,o)),A=o}else if(e.isLine){let a="LineBasicMaterial:"+A.uuid,o=this.cache.get(a);o||(o=new On,yt.prototype.copy.call(o,A),o.color.copy(A.color),o.map=A.map,this.cache.add(a,o)),A=o}if(n||i||s){let a="ClonedMaterial:"+A.uuid+":";n&&(a+="derivative-tangents:"),i&&(a+="vertex-colors:"),s&&(a+="flat-shading:");let o=this.cache.get(a);o||(o=A.clone(),i&&(o.vertexColors=!0),s&&(o.flatShading=!0),n&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(a,o),this.associations.set(o,this.associations.get(A))),A=o}e.material=A}getMaterialType(){return Fn}loadMaterial(e){let t=this,A=this.json,n=this.extensions,i=A.materials[e],s,a={},o=i.extensions||{},l=[];if(o[we.KHR_MATERIALS_UNLIT]){let h=n[we.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),l.push(h.extendParams(a,i,t))}else{let h=i.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],st),a.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,it)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}i.doubleSided===!0&&(a.side=jc);let c=i.alphaMode||lo.OPAQUE;if(c===lo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,c===lo.MASK&&(a.alphaTest=i.alphaCutoff!==void 0?i.alphaCutoff:.5)),i.normalTexture!==void 0&&s!==qt&&(l.push(t.assignTexture(a,"normalMap",i.normalTexture)),a.normalScale=new te(1,1),i.normalTexture.scale!==void 0)){let h=i.normalTexture.scale;a.normalScale.set(h,h)}if(i.occlusionTexture!==void 0&&s!==qt&&(l.push(t.assignTexture(a,"aoMap",i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&s!==qt){let h=i.emissiveFactor;a.emissive=new ge().setRGB(h[0],h[1],h[2],st)}return i.emissiveTexture!==void 0&&s!==qt&&l.push(t.assignTexture(a,"emissiveMap",i.emissiveTexture,it)),Promise.all(l).then(function(){let h=new s(a);return i.name&&(h.name=i.name),wA(h,i),t.associations.set(h,{materials:e}),i.extensions&&JA(n,h,i),h})}createUniqueName(e){let t=ze.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,A=this.extensions,n=this.primitiveCache;function i(a){return A[we.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(o){return Sh(o,a,t)})}let s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a],c=Ip(l),h=n[c];if(h)s.push(h.promise);else{let u;l.extensions&&l.extensions[we.KHR_DRACO_MESH_COMPRESSION]?u=i(l):u=Sh(new Fe,l,t),n[c]={primitive:l,promise:u},s.push(u)}}return Promise.all(s)}loadMesh(e){let t=this,A=this.json,n=this.extensions,i=A.meshes[e],s=i.primitives,a=[];for(let o=0,l=s.length;o<l;o++){let c=s[o].material===void 0?Cp(this.cache):this.getDependency("material",s[o].material);a.push(c)}return a.push(t.loadGeometries(s)),Promise.all(a).then(function(o){let l=o.slice(0,o.length-1),c=o[o.length-1],h=[];for(let d=0,f=c.length;d<f;d++){let v=c[d],p=s[d],b,m=l[d];if(p.mode===It.TRIANGLES||p.mode===It.TRIANGLE_STRIP||p.mode===It.TRIANGLE_FAN||p.mode===void 0)b=i.isSkinnedMesh===!0?new Rr(v,m):new $e(v,m),b.isSkinnedMesh===!0&&b.normalizeSkinWeights(),p.mode===It.TRIANGLE_STRIP?b.geometry=ao(b.geometry,Zr):p.mode===It.TRIANGLE_FAN&&(b.geometry=ao(b.geometry,Ri));else if(p.mode===It.LINES)b=new mi(v,m);else if(p.mode===It.LINE_STRIP)b=new kn(v,m);else if(p.mode===It.LINE_LOOP)b=new Nr(v,m);else if(p.mode===It.POINTS)b=new Ur(v,m);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(b.geometry.morphAttributes).length>0&&Pp(b,i),b.name=t.createUniqueName(i.name||"mesh_"+e),wA(b,i),p.extensions&&JA(n,b,p),t.assignFinalMaterial(b),h.push(b)}for(let d=0,f=h.length;d<f;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return i.extensions&&JA(n,h[0],i),h[0];let u=new ut;i.extensions&&JA(n,u,i),t.associations.set(u,{meshes:e});for(let d=0,f=h.length;d<f;d++)u.add(h[d]);return u})}loadCamera(e){let t,A=this.json.cameras[e],n=A[A.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return A.type==="perspective"?t=new at(nh.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):A.type==="orthographic"&&(t=new Un(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),A.name&&(t.name=this.createUniqueName(A.name)),wA(t,A),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],A=[];for(let n=0,i=t.joints.length;n<i;n++)A.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?A.push(this.getDependency("accessor",t.inverseBindMatrices)):A.push(null),Promise.all(A).then(function(n){let i=n.pop(),s=n,a=[],o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l];if(h){a.push(h);let u=new he;i!==null&&u.fromArray(i.array,l*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Cr(a,o)})}loadAnimation(e){let t=this.json,A=this,n=t.animations[e],i=n.name?n.name:"animation_"+e,s=[],a=[],o=[],l=[],c=[];for(let h=0,u=n.channels.length;h<u;h++){let d=n.channels[h],f=n.samplers[d.sampler],v=d.target,p=v.node,b=n.parameters!==void 0?n.parameters[f.input]:f.input,m=n.parameters!==void 0?n.parameters[f.output]:f.output;v.node!==void 0&&(s.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",b)),o.push(this.getDependency("accessor",m)),l.push(f),c.push(v))}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c)]).then(function(h){let u=h[0],d=h[1],f=h[2],v=h[3],p=h[4],b=[];for(let m=0,g=u.length;m<g;m++){let x=u[m],w=d[m],S=f[m],R=v[m],L=p[m];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let B=A._createAnimationTracks(x,w,S,R,L);if(B)for(let F=0;F<B.length;F++)b.push(B[F])}return new KA(i,void 0,b)})}createNodeMesh(e){let t=this.json,A=this,n=t.nodes[e];return n.mesh===void 0?null:A.getDependency("mesh",n.mesh).then(function(i){let s=A._getNodeRef(A.meshCache,n.mesh,i);return n.weights!==void 0&&s.traverse(function(a){if(a.isMesh)for(let o=0,l=n.weights.length;o<l;o++)a.morphTargetInfluences[o]=n.weights[o]}),s})}loadNode(e){let t=this.json,A=this,n=t.nodes[e],i=A._loadNodeShallow(e),s=[],a=n.children||[];for(let l=0,c=a.length;l<c;l++)s.push(A.getDependency("node",a[l]));let o=n.skin===void 0?Promise.resolve(null):A.getDependency("skin",n.skin);return Promise.all([i,Promise.all(s),o]).then(function(l){let c=l[0],h=l[1],u=l[2];u!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(u,Up)});for(let d=0,f=h.length;d<f;d++)c.add(h[d]);return c})}_loadNodeShallow(e){let t=this.json,A=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],s=i.name?n.createUniqueName(i.name):"",a=[],o=n._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&a.push(o),i.camera!==void 0&&a.push(n.getDependency("camera",i.camera).then(function(l){return n._getNodeRef(n.cameraCache,i.camera,l)})),n._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let c;if(i.isBone===!0?c=new fi:l.length>1?c=new ut:l.length===1?c=l[0]:c=new Ke,c!==l[0])for(let h=0,u=l.length;h<u;h++)c.add(l[h]);if(i.name&&(c.userData.name=i.name,c.name=s),wA(c,i),i.extensions&&JA(A,c,i),i.matrix!==void 0){let h=new he;h.fromArray(i.matrix),c.applyMatrix4(h)}else i.translation!==void 0&&c.position.fromArray(i.translation),i.rotation!==void 0&&c.quaternion.fromArray(i.rotation),i.scale!==void 0&&c.scale.fromArray(i.scale);return n.associations.has(c)||n.associations.set(c,{}),n.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,A=this.json.scenes[e],n=this,i=new ut;A.name&&(i.name=n.createUniqueName(A.name)),wA(i,A),A.extensions&&JA(t,i,A);let s=A.nodes||[],a=[];for(let o=0,l=s.length;o<l;o++)a.push(n.getDependency("node",s[o]));return Promise.all(a).then(function(o){for(let c=0,h=o.length;c<h;c++)i.add(o[c]);let l=c=>{let h=new Map;for(let[u,d]of n.associations)(u instanceof yt||u instanceof rt)&&h.set(u,d);return c.traverse(u=>{let d=n.associations.get(u);d!=null&&h.set(u,d)}),h};return n.associations=l(i),i})}_createAnimationTracks(e,t,A,n,i){let s=[],a=e.name?e.name:e.uuid,o=[];EA[i.path]===EA.weights?e.traverse(function(u){u.morphTargetInfluences&&o.push(u.name?u.name:u.uuid)}):o.push(a);let l;switch(EA[i.path]){case EA.weights:l=cA;break;case EA.rotation:l=Vt;break;case EA.position:case EA.scale:l=Jt;break;default:A.itemSize===1?l=cA:l=Jt;break}let c=n.interpolation!==void 0?Rp[n.interpolation]:VA,h=this._getArrayFromAccessor(A);for(let u=0,d=o.length;u<d;u++){let f=new l(o[u]+"."+EA[i.path],t.array,h,c);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),s.push(f)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let A=Oo(t.constructor),n=new Float32Array(t.length);for(let i=0,s=t.length;i<s;i++)n[i]=t[i]*A;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(A){let n=this instanceof Vt?Uo:As;return new n(this.times,this.values,this.getValueSize()/3,A)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Dp(r,e,t){let A=e.attributes,n=new et;if(A.POSITION!==void 0){let a=t.json.accessors[A.POSITION],o=a.min,l=a.max;if(o!==void 0&&l!==void 0){if(n.set(new _(o[0],o[1],o[2]),new _(l[0],l[1],l[2])),a.normalized){let c=Oo(Vn[a.componentType]);n.min.multiplyScalar(c),n.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let i=e.targets;if(i!==void 0){let a=new _,o=new _;for(let l=0,c=i.length;l<c;l++){let h=i[l];if(h.POSITION!==void 0){let u=t.json.accessors[h.POSITION],d=u.min,f=u.max;if(d!==void 0&&f!==void 0){if(o.setX(Math.max(Math.abs(d[0]),Math.abs(f[0]))),o.setY(Math.max(Math.abs(d[1]),Math.abs(f[1]))),o.setZ(Math.max(Math.abs(d[2]),Math.abs(f[2]))),u.normalized){let v=Oo(Vn[u.componentType]);o.multiplyScalar(v)}a.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(a)}r.boundingBox=n;let s=new dt;n.getCenter(s.center),s.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=s}function Sh(r,e,t){let A=e.attributes,n=[];function i(s,a){return t.getDependency("accessor",s).then(function(o){r.setAttribute(a,o)})}for(let s in A){let a=Do[s]||s.toLowerCase();a in r.attributes||n.push(i(A[s],a))}if(e.indices!==void 0&&!r.index){let s=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});n.push(s)}return Ue.workingColorSpace!==st&&"COLOR_0"in A&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ue.workingColorSpace}" not supported.`),wA(r,e),Dp(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Lp(r,e.targets,t):r})}var Eh=(function(){"use strict";var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),A=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?e:r,i,s=WebAssembly.instantiate(a(n),{}).then(function(b){i=b.instance,i.exports.__wasm_call_ctors()});function a(b){for(var m=new Uint8Array(b.length),g=0;g<b.length;++g){var x=b.charCodeAt(g);m[g]=x>96?x-97:x>64?x-39:x+4}for(var w=0,g=0;g<b.length;++g)m[w++]=m[g]<60?A[m[g]]:(m[g]-60)*64+m[++g];return m.buffer.slice(0,w)}function o(b,m,g,x,w,S){var R=i.exports.sbrk,L=g+3&-4,B=R(L*x),F=R(w.length),P=new Uint8Array(i.exports.memory.buffer);P.set(w,F);var U=b(B,g,x,F,w.length);if(U==0&&S&&S(B,L,x),m.set(P.subarray(B,B+g*x)),R(B-R(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},c={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function d(b){var m={object:new Worker(b),pending:0,requests:{}};return m.object.onmessage=function(g){var x=g.data;m.pending-=x.count,m.requests[x.id][x.action](x.value),delete m.requests[x.id]},m}function f(b){for(var m="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a(n))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+o.toString()+p.toString(),g=new Blob([m],{type:"text/javascript"}),x=URL.createObjectURL(g),w=0;w<b;++w)h[w]=d(x);URL.revokeObjectURL(x)}function v(b,m,g,x,w){for(var S=h[0],R=1;R<h.length;++R)h[R].pending<S.pending&&(S=h[R]);return new Promise(function(L,B){var F=new Uint8Array(g),P=u++;S.pending+=b,S.requests[P]={resolve:L,reject:B},S.object.postMessage({id:P,count:b,size:m,source:F,mode:x,filter:w},[F.buffer])})}function p(b){s.then(function(){var m=b.data;try{var g=new Uint8Array(m.count*m.size);o(i.exports[m.mode],g,m.count,m.size,m.source,i.exports[m.filter]),self.postMessage({id:m.id,count:m.count,action:"resolve",value:g},[g.buffer])}catch(x){self.postMessage({id:m.id,count:m.count,action:"reject",value:x})}})}return{ready:s,supported:!0,useWorkers:function(b){f(b)},decodeVertexBuffer:function(b,m,g,x,w){o(i.exports.meshopt_decodeVertexBuffer,b,m,g,x,i.exports[l[w]])},decodeIndexBuffer:function(b,m,g,x){o(i.exports.meshopt_decodeIndexBuffer,b,m,g,x)},decodeIndexSequence:function(b,m,g,x){o(i.exports.meshopt_decodeIndexSequence,b,m,g,x)},decodeGltfBuffer:function(b,m,g,x,w,S){o(i.exports[c[w]],b,m,g,x,i.exports[l[S]])},decodeGltfBufferAsync:function(b,m,g,x,w){return h.length>0?v(b,m,g,c[x],l[w]):s.then(function(){var S=new Uint8Array(b*m);return o(i.exports[c[x]],S,b,m,g,i.exports[l[w]]),S})}}})();function wh(r){let e=new Map,t=new Map,A=r.clone();return Rh(r,A,function(n,i){e.set(i,n),t.set(n,i)}),A.traverse(function(n){if(!n.isSkinnedMesh)return;let i=n,s=e.get(n),a=s.skeleton.bones;i.skeleton=s.skeleton.clone(),i.bindMatrix.copy(s.bindMatrix),i.skeleton.bones=a.map(function(o){return t.get(o)}),i.bind(i.skeleton,i.bindMatrix)}),A}function Rh(r,e,t){t(r,e);for(let A=0;A<r.children.length;A++)Rh(r.children[A],e.children[A],t)}var Fo={"black-paint":[0,867,4,828,2,840,3,827,1,833,0,6571],waike:[0,430,4,552,0,1017,2,519,0,508,3,531,1,560,0,522,1,14,0,11236],jinshu:[4,962,2,1066,3,957,1,953,0,166]};var Op=[{name:"FL",x:-.1216,y:.0237,z:.0387,dir:-1},{name:"FR",x:.1206,y:.0237,z:.0387,dir:1},{name:"RL",x:-.0871,y:.0509,z:-.1222,dir:1},{name:"RR",x:.0861,y:.0509,z:-.1222,dir:-1}],Ch=38,kp={2:Ch,3:42,4:22};function Lh(r){return r&&r.userData&&r.userData.isPropPivot===!0}function Ph(r,e=Op){r.updateMatrixWorld(!0);let t=new he().copy(r.matrixWorld).invert(),A=e.map(s=>{let a=new ut;return a.name="PROP_"+s.name,a.position.set(s.x,s.y,s.z),a.userData.isPropPivot=!0,a.userData.propDir=s.dir,a}),n=[];r.traverse(s=>{s.isMesh&&Fo[s.material.name]&&n.push(s)});let i=new _;for(let s of n){let a=s.geometry,o=a.attributes.position,l=o.count,c=a.index.array,h=new he().multiplyMatrices(t,s.matrixWorld),u=Fo[s.material.name],d=e.map(()=>[]),f=[];for(let p=0,b=0;p<u.length;p+=2){let m=u[p]?d[u[p]-1]:f,g=b+u[p+1]*3;for(;b<g;b++)m.push(c[b])}if(d.every(p=>p.length===0))continue;let v=l>65535?Uint32Array:Uint16Array;d.forEach((p,b)=>{if(!p.length)return;let m=new Fe;for(let S of Object.keys(a.attributes))m.setAttribute(S,a.attributes[S]);m.setIndex(new qe(new v(p),1));let g=new et;for(let S=0;S<p.length;S++)g.expandByPoint(i.set(o.getX(p[S]),o.getY(p[S]),o.getZ(p[S])));m.boundingBox=g,m.boundingSphere=g.getBoundingSphere(new dt);let x=new $e(m,s.material);x.name=s.name+"_prop_"+e[b].name,x.castShadow=s.castShadow,x.receiveShadow=s.receiveShadow,new he().makeTranslation(-e[b].x,-e[b].y,-e[b].z).multiply(h).decompose(x.position,x.quaternion,x.scale),A[b].add(x)}),a.boundingBox||a.computeBoundingBox(),a.boundingSphere||a.computeBoundingSphere(),a.setIndex(new qe(new v(f),1))}return A.forEach(s=>{s.children.length&&r.add(s)}),A}function Ih(r){let e=[];if(r.traverse(A=>{Lh(A)&&e.push(A)}),!e.length)return null;let t=performance.now();return function(){let n=performance.now(),i=Math.min(Math.max((n-t)/1e3,0),.05);t=n;for(let s=0;s<e.length;s++){let{propDir:a,propBlades:o=2}=e[s].userData,l=Math.min(kp[o]*i,Math.PI*2/o/3);e[s].rotation.y+=a*l}}}function Nh(r,e,t=.5){let A=new Ei(r);e.forEach(i=>{i.tracks.forEach(a=>{let o=r.getObjectByName(a.name.split(".")[0]);o&&(o.userData.isPropPivot=!0)});let s=A.clipAction(i);s.setLoop(th,1/0),s.play()}),A.timeScale=Ch/(Math.PI*2/t);let n=performance.now();return function(){let s=performance.now(),a=Math.min(Math.max((s-n)/1e3,0),.05);n=s,A.update(a)}}function Uh(r){let e=[];return r.traverse(t=>{Lh(t)&&(e.push([t,t.rotation.y]),t.rotation.y=0)}),e.length&&r.updateMatrixWorld(!0),()=>{e.forEach(([t,A])=>{t.rotation.y=A}),e.length&&r.updateMatrixWorld(!0)}}var Dh="./models/dji_mini_3_pro.glb?h=915f2ea2",bm="./models/dji_mavic_3.glb?h=015baf0d",vm="./models/fpv.glb?h=ca3dea96",xm="./models/avata.glb?h=742953c5",Fp=1.6,zp=0,ym=0,ns=new URLSearchParams(window.location.search).has("debug");function Bp(r){let e=r.toLowerCase();return e.includes("vision")||e.includes("front_rear")||e.includes("front_cg")}function Hp(r){let e=r.toLowerCase();return e.includes("bat_top_cover")||e.includes("bat_bot_cover")||e.includes("power_button")}var Li=new Map,Fh=new WeakMap,Vp=15e3;async function Gp(r,e){let t=typeof AbortController<"u"?new AbortController:null,A=null,n=()=>{clearTimeout(A),A=setTimeout(()=>t&&t.abort(),Vp)};n();let i=performance.now();try{let s=await fetch(r,{signal:t?t.signal:void 0,priority:e,credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status+" "+r);let a;if(s.body&&s.body.getReader){let c=s.body.getReader(),h=[],u=0;for(;;){let{done:v,value:p}=await c.read();if(v)break;h.push(p),u+=p.length,n()}let d=new Uint8Array(u),f=0;for(let v of h)d.set(v,f),f+=v.length;a=d.buffer}else a=await s.arrayBuffer();let o=performance.now()-i,l=a.byteLength;try{let c=new URL(r,location.href).href,h=performance.getEntriesByName(c).filter(u=>u.responseEnd>0).pop();h&&(o=h.responseEnd-h.startTime,l=h.transferSize||0)}catch{}return tl(l,o),a}finally{clearTimeout(A)}}function zh(r,e="auto"){return Li.has(r)||Li.set(r,new Promise((t,A)=>{let n=new ts;n.setMeshoptDecoder(Eh);let i=s=>{Li.delete(r),A(s)};Gp(r,e).then(s=>n.parse(s,r.replace(/[^/]*$/,""),a=>{if(r.includes("dji_mini_3_pro"))try{Ph(a.scene)}catch(o){console.warn("Propeller split failed:",o)}Fh.set(a.scene,a.animations||[]),t(a.scene)},i)).catch(i)})),Li.get(r)}function _m(r){return zh(r).catch(()=>{Li.delete(r)})}async function Mm(r=Dh,e=zp){let t=await zh(r,r===Dh?"high":"auto"),A=wh(t);return jp(A,e,Fh.get(t)||[])}function jp(r,e,t=[]){let A=new et().setFromObject(r),n=new _,i=new _;A.getSize(n),A.getCenter(i);let s=Math.max(n.x,n.y,n.z),a=s>0?Fp/s:1,o=[],l=[],c=new Set,h=new WeakMap;r.traverse(p=>{if(p.isMesh){let b=new _;p.getWorldPosition(b),Bp(p.name)&&o.push(b),Hp(p.name)&&l.push(b),Wp(p,h,c)}});let u=0;if(o.length&&l.length){let p=Oh(o),b=Oh(l),m=new _().subVectors(p,b);m.y=0,m.lengthSq()>1e-6&&(u=Math.atan2(m.x,m.z))}ns&&(console.log("[Drone Orientation] front hint meshes:",o.length),console.log("[Drone Orientation] rear hint meshes:",l.length),console.log("[Drone Orientation] auto yaw correction (rad):",u),console.log("[Drone BBox] size:",n,"center:",i,"scaleFactor:",a),console.log(`[AERON Drone Axis] Detected forward axis: +Z (canonical, after orientationGroup correction)
  Forward correction yaw (rad): ${(u+e).toFixed(3)} (auto ${u.toFixed(3)} + manual ${e.toFixed(3)})
  Each drone stage adds its own static three-quarter offset + animated spin on top of this.`));let d=new ut;d.name="normalizedDroneModel",r.position.sub(i);let f=new ut;f.add(r),f.scale.setScalar(a),d.add(f);let v=new ut;if(v.name="orientationGroup",v.rotation.y=u+e,v.add(d),ns){let p=new Yr(1.2);v.add(p),console.log(`[Drone Material] ${c.size} unique materials logged above.`)}return{orientationGroup:v,normalizedDroneModel:d,autoYawCorrection:u,animateProps:t.length?Nh(r,t):Ih(r)}}function Sm(r){let e=Uh(r);r.updateWorldMatrix(!0,!0);let t=new et().setFromObject(r);e();let A=new _,n=new _;return t.getSize(A),t.getCenter(n),{box:t,size:A,center:n}}function Oh(r){let e=new _;return r.forEach(t=>e.add(t)),e.divideScalar(r.length),e}function Wp(r,e,t){(Array.isArray(r.material)?r.material:[r.material]).forEach((n,i)=>{if(!n)return;let s=`${r.name} ${n.name||""}`.toLowerCase(),a=/glass|crystal|optic|lens|sensor/.test(s),o=n;a||(e.has(n)||e.set(n,n.clone()),o=e.get(n),o.transparent&&!a&&(o.transparent=!1,o.opacity=1),o.depthWrite=!0,o.depthTest=!0,o.side=Lt),Array.isArray(r.material)?r.material[i]=o:r.material=o,ns&&!t.has(o.uuid)&&(t.add(o.uuid),console.log(`[Drone Material] name="${o.name||"(unnamed)"}" transparent=${o.transparent} opacity=${o.opacity} side=${o.side} depthWrite=${o.depthWrite} hasMap=${!!o.map} hasNormalMap=${!!o.normalMap} roughness=${o.roughness} metalness=${o.metalness}`))})}var kh=0;function Tm(r,e,t="MANUAL_ORIENTATION_OFFSET_Y"){if(!ns)return;let A=16+kh*190;kh+=1;let n=document.createElement("div");n.style.cssText=`
    position: fixed; left: 16px; bottom: ${A}px; z-index: 9998;
    background: rgba(20,20,15,0.9); color: #F2F2F0; padding: 14px 16px;
    font-family: monospace; font-size: 12px; border-radius: 8px; width: 280px;
  `,n.innerHTML=`
    <div style="margin-bottom:8px;">DEBUG: forward-axis calibration (${t})</div>
    <label>Yaw correction (rad): <span id="dbg-yaw-val-${t}">${r.rotation.y.toFixed(3)}</span></label><br/>
    <input id="dbg-yaw-${t}" type="range" min="-3.1416" max="3.1416" step="0.01"
      value="${r.rotation.y}" style="width:100%" />
    <div style="margin-top:8px;opacity:0.7;">Auto-detected: ${e.toFixed(3)} rad.<br/>
    Copy the final value into <strong>${t}</strong> in droneModel.js.<br/>
    Per-stage three-quarter start angles live in droneStage.js.</div>
  `,document.body.appendChild(n);let i=n.querySelector(`#dbg-yaw-${t}`),s=n.querySelector(`#dbg-yaw-val-${t}`);i.addEventListener("input",()=>{r.rotation.y=parseFloat(i.value),s.textContent=i.value,console.log(`[Drone Orientation] ${t} manual yaw ->`,i.value)})}export{it as a,nh as b,_ as c,et as d,qt as e,$e as f,at as g,ui as h,ut as i,gc as j,Ic as k,ya as l,_a as m,Zf as n,Qf as o,$f as p,Uh as q,Dh as r,bm as s,vm as t,xm as u,zp as v,ym as w,_m as x,Mm as y,Sm as z,Tm as A};
