(()=>{var Ao="160",di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ih=0,el=1,Lh=2;var Rc=1,Ro=2,Sn=3,Hn=0,It=1,Gt=2;var kn=0,Vi=1,tl=2,nl=3,il=4,Uh=5,ii=100,Nh=101,Dh=102,sl=103,rl=104,Oh=200,Fh=201,zh=202,kh=203,Fa=204,za=205,Bh=206,Vh=207,Hh=208,Gh=209,Wh=210,Xh=211,qh=212,Yh=213,Zh=214,jh=0,$h=1,Jh=2,ur=3,Kh=4,Qh=5,eu=6,tu=7,Cc=0,nu=1,iu=2,Bn=0,su=1,ru=2,au=3,ou=4,lu=5,cu=6;var Pc=300,Wi=301,Xi=302,ka=303,Ba=304,Hr=306,Va=1e3,tn=1001,Ha=1002,wt=1003,al=1004;var sa=1005;var Ht=1006,hu=1007;var vs=1008;var Vn=1009,uu=1010,du=1011,Co=1012,Ic=1013,Fn=1014,zn=1015,Ms=1016,Lc=1017,Uc=1018,ri=1020,fu=1021,nn=1023,pu=1024,mu=1025,ai=1026,qi=1027,gu=1028,Nc=1029,_u=1030,Dc=1031,Oc=1033,ra=33776,aa=33777,oa=33778,la=33779,ol=35840,ll=35841,cl=35842,hl=35843,Fc=36196,ul=37492,dl=37496,fl=37808,pl=37809,ml=37810,gl=37811,_l=37812,xl=37813,yl=37814,vl=37815,Ml=37816,Sl=37817,bl=37818,El=37819,Tl=37820,wl=37821,ca=36492,Al=36494,Rl=36495,xu=36283,Cl=36284,Pl=36285,Il=36286;var dr=2300,fr=2301,ha=2302,Ll=2400,Ul=2401,Nl=2402;var zc=3e3,oi=3001,yu=3200,vu=3201,kc=0,Mu=1,Wt="",rt="srgb",En="srgb-linear",Po="display-p3",Gr="display-p3-linear",pr="linear",Je="srgb",mr="rec709",gr="p3";var vi=7680;var Dl=519,Su=512,bu=513,Eu=514,Bc=515,Tu=516,wu=517,Au=518,Ru=519,Ol=35044;var Fl="300 es",Ga=1035,bn=2e3,_r=2001,fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zl=1234567,ps=Math.PI/180,Ss=180/Math.PI;function es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xt[i&255]+xt[i>>8&255]+xt[i>>16&255]+xt[i>>24&255]+"-"+xt[e&255]+xt[e>>8&255]+"-"+xt[e>>16&15|64]+xt[e>>24&255]+"-"+xt[t&63|128]+xt[t>>8&255]+"-"+xt[t>>16&255]+xt[t>>24&255]+xt[n&255]+xt[n>>8&255]+xt[n>>16&255]+xt[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Io(i,e){return(i%e+e)%e}function Cu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pu(i,e,t){return i!==e?(t-i)/(e-i):0}function ms(i,e,t){return(1-t)*i+t*e}function Iu(i,e,t,n){return ms(i,e,1-Math.exp(-t*n))}function Lu(i,e=1){return e-Math.abs(Io(i,e*2)-e)}function Uu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Nu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Du(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ou(i,e){return i+Math.random()*(e-i)}function Fu(i){return i*(.5-Math.random())}function zu(i){i!==void 0&&(zl=i);let e=zl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ku(i){return i*ps}function Bu(i){return i*Ss}function Wa(i){return(i&i-1)===0&&i!==0}function Vu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hu(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vc={DEG2RAD:ps,RAD2DEG:Ss,generateUUID:es,clamp:pt,euclideanModulo:Io,mapLinear:Cu,inverseLerp:Pu,lerp:ms,damp:Iu,pingpong:Lu,smoothstep:Uu,smootherstep:Nu,randInt:Du,randFloat:Ou,randFloatSpread:Fu,seededRandom:zu,degToRad:ku,radToDeg:Bu,isPowerOfTwo:Wa,ceilPowerOfTwo:Vu,floorPowerOfTwo:xr,setQuaternionFromProperEuler:Hu,normalize:Et,denormalize:Fi},fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],g=n[8],x=s[0],p=s[3],u=s[6],S=s[1],_=s[4],T=s[7],P=s[2],C=s[5],w=s[8];return r[0]=o*x+a*S+l*P,r[3]=o*p+a*_+l*C,r[6]=o*u+a*T+l*w,r[1]=c*x+h*S+d*P,r[4]=c*p+h*_+d*C,r[7]=c*u+h*T+d*w,r[2]=f*x+m*S+g*P,r[5]=f*p+m*_+g*C,r[8]=f*u+m*T+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,m=c*r-o*l,g=t*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ua.makeScale(e,t)),this}rotate(e){return this.premultiply(ua.makeRotation(-e)),this}translate(e,t){return this.premultiply(ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ua=new Ve;function Hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){let i=yr("canvas");return i.style.display="block",i}var kl={};function gs(i){i in kl||(kl[i]=!0,console.warn(i))}var Bl=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vl=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Bs={[En]:{transfer:pr,primaries:mr,toReference:i=>i,fromReference:i=>i},[rt]:{transfer:Je,primaries:mr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Gr]:{transfer:pr,primaries:gr,toReference:i=>i.applyMatrix3(Vl),fromReference:i=>i.applyMatrix3(Bl)},[Po]:{transfer:Je,primaries:gr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Vl),fromReference:i=>i.applyMatrix3(Bl).convertLinearToSRGB()}},Wu=new Set([En,Gr]),Ze={enabled:!0,_workingColorSpace:En,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Wu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Bs[e].toReference,s=Bs[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Bs[i].primaries},getTransfer:function(i){return i===Wt?pr:Bs[i].transfer}};function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function da(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mi,vr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mi===void 0&&(Mi=yr("canvas")),Mi.width=e.width,Mi.height=e.height;let n=Mi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Mi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xu=0,Mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=es(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fa(s[o].image)):r.push(fa(s[o]))}else r=fa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qu=0,Xt=class i extends fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=tn,s=tn,r=Ht,o=vs,a=nn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=Wt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=es(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(gs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===oi?rt:Wt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Va:e.x=e.x-Math.floor(e.x);break;case tn:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Va:e.y=e.y-Math.floor(e.y);break;case tn:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return gs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===rt?oi:zc}set encoding(e){gs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===oi?rt:Wt}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Pc;Xt.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],g=l[9],x=l[2],p=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,T=(m+1)/2,P=(u+1)/2,C=(h+f)/4,w=(d+x)/4,W=(g+p)/4;return _>T&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=C/n,r=w/n):T>P?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=C/s,r=W/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=w/r,s=W/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(d-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends fn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(gs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===oi?rt:Wt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Xt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Mr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qa=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==f||c!==m||h!==g){let p=1-a,u=l*f+c*m+h*g+d*x,S=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let P=Math.sqrt(_),C=Math.atan2(P,u*S);p=Math.sin(p*C)/P,a=Math.sin(a*C)/P}let T=a*S;if(l=l*p+f*T,c=c*p+m*T,h=h*p+g*T,d=d*p+x*T,p===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*m-c*f,e[t+1]=l*g+h*f+c*d-a*m,e[t+2]=c*g+h*m+a*f-l*d,e[t+3]=h*g-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"YZX":this._x=f*h*d+c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d-f*m*g;break;case"XZY":this._x=f*h*d-c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pa.copy(this).projectOnVector(e),this.sub(pa)}reflect(e){return this.sub(pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new L,Hl=new sn,wn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jt):Jt.fromBufferAttribute(r,o),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),Hs.subVectors(this.max,ls),Si.subVectors(e.a,ls),bi.subVectors(e.b,ls),Ei.subVectors(e.c,ls),Ln.subVectors(bi,Si),Un.subVectors(Ei,bi),Kn.subVectors(Si,Ei);let t=[0,-Ln.z,Ln.y,0,-Un.z,Un.y,0,-Kn.z,Kn.y,Ln.z,0,-Ln.x,Un.z,0,-Un.x,Kn.z,0,-Kn.x,-Ln.y,Ln.x,0,-Un.y,Un.x,0,-Kn.y,Kn.x,0];return!ma(t,Si,bi,Ei,Hs)||(t=[1,0,0,0,1,0,0,0,1],!ma(t,Si,bi,Ei,Hs))?!1:(Gs.crossVectors(Ln,Un),t=[Gs.x,Gs.y,Gs.z],ma(t,Si,bi,Ei,Hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_n=[new L,new L,new L,new L,new L,new L,new L,new L],Jt=new L,Vs=new wn,Si=new L,bi=new L,Ei=new L,Ln=new L,Un=new L,Kn=new L,ls=new L,Hs=new L,Gs=new L,Qn=new L;function ma(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qn.fromArray(i,r);let a=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=e.dot(Qn),c=t.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yu=new wn,cs=new L,ga=new L,li=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(ga)),this.expandByPoint(cs.copy(e.center).sub(ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xn=new L,_a=new L,Ws=new L,Nn=new L,xa=new L,Xs=new L,ya=new L,Yi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_a.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(_a);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ws),a=Nn.dot(this.direction),l=-Nn.dot(Ws),c=Nn.lengthSq(),h=Math.abs(1-o*o),d,f,m,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_a).addScaledVector(Ws,f),m}intersectSphere(e,t){xn.subVectors(e.center,this.origin);let n=xn.dot(this.direction),s=xn.dot(xn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,s,r){xa.subVectors(t,e),Xs.subVectors(n,e),ya.crossVectors(xa,Xs);let o=this.direction.dot(ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,e);let l=a*this.direction.dot(Xs.crossVectors(Nn,Xs));if(l<0)return null;let c=a*this.direction.dot(xa.cross(Nn));if(c<0||l+c>o)return null;let h=-a*Nn.dot(ya);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,f,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,f,m,g,x,p)}set(e,t,n,s,r,o,a,l,c,h,d,f,m,g,x,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=x,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ti.setFromMatrixColumn(e,0).length(),r=1/Ti.setFromMatrixColumn(e,1).length(),o=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,m=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,m=l*d,g=c*h,x=c*d;t[0]=f+x*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,m=l*d,g=c*h,x=c*d;t[0]=f-x*a,t[4]=-o*d,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,m=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*d,t[8]=g*d+m,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=o*h,t[9]=m*d-g,t[2]=g*d-m,t[6]=a*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zu,e,ju)}lookAt(e,t,n){let s=this.elements;return Dt.subVectors(e,t),Dt.lengthSq()===0&&(Dt.z=1),Dt.normalize(),Dn.crossVectors(n,Dt),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Dt.x+=1e-4:Dt.z+=1e-4,Dt.normalize(),Dn.crossVectors(n,Dt)),Dn.normalize(),qs.crossVectors(Dt,Dn),s[0]=Dn.x,s[4]=qs.x,s[8]=Dt.x,s[1]=Dn.y,s[5]=qs.y,s[9]=Dt.y,s[2]=Dn.z,s[6]=qs.z,s[10]=Dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],g=n[2],x=n[6],p=n[10],u=n[14],S=n[3],_=n[7],T=n[11],P=n[15],C=s[0],w=s[4],W=s[8],v=s[12],E=s[1],O=s[5],Y=s[9],ee=s[13],U=s[2],R=s[6],N=s[10],V=s[14],B=s[3],X=s[7],Z=s[11],ne=s[15];return r[0]=o*C+a*E+l*U+c*B,r[4]=o*w+a*O+l*R+c*X,r[8]=o*W+a*Y+l*N+c*Z,r[12]=o*v+a*ee+l*V+c*ne,r[1]=h*C+d*E+f*U+m*B,r[5]=h*w+d*O+f*R+m*X,r[9]=h*W+d*Y+f*N+m*Z,r[13]=h*v+d*ee+f*V+m*ne,r[2]=g*C+x*E+p*U+u*B,r[6]=g*w+x*O+p*R+u*X,r[10]=g*W+x*Y+p*N+u*Z,r[14]=g*v+x*ee+p*V+u*ne,r[3]=S*C+_*E+T*U+P*B,r[7]=S*w+_*O+T*R+P*X,r[11]=S*W+_*Y+T*N+P*Z,r[15]=S*v+_*ee+T*V+P*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],m=e[14],g=e[3],x=e[7],p=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*m-n*l*m)+x*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+p*(+t*c*d-t*a*m-r*o*d+n*o*m+r*a*h-n*c*h)+u*(-s*a*h-t*l*d+t*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],m=e[11],g=e[12],x=e[13],p=e[14],u=e[15],S=d*p*c-x*f*c+x*l*m-a*p*m-d*l*u+a*f*u,_=g*f*c-h*p*c-g*l*m+o*p*m+h*l*u-o*f*u,T=h*x*c-g*d*c+g*a*m-o*x*m-h*a*u+o*d*u,P=g*d*l-h*x*l-g*a*f+o*x*f+h*a*p-o*d*p,C=t*S+n*_+s*T+r*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/C;return e[0]=S*w,e[1]=(x*f*r-d*p*r-x*s*m+n*p*m+d*s*u-n*f*u)*w,e[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*u+n*l*u)*w,e[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*m-n*l*m)*w,e[4]=_*w,e[5]=(h*p*r-g*f*r+g*s*m-t*p*m-h*s*u+t*f*u)*w,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*u-t*l*u)*w,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*m+t*l*m)*w,e[8]=T*w,e[9]=(g*d*r-h*x*r-g*n*m+t*x*m+h*n*u-t*d*u)*w,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*u+t*a*u)*w,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*m-t*a*m)*w,e[12]=P*w,e[13]=(h*x*s-g*d*s+g*n*f-t*x*f-h*n*p+t*d*p)*w,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*p-t*a*p)*w,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,m=r*h,g=r*d,x=o*h,p=o*d,u=a*d,S=l*c,_=l*h,T=l*d,P=n.x,C=n.y,w=n.z;return s[0]=(1-(x+u))*P,s[1]=(m+T)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(m-T)*C,s[5]=(1-(f+u))*C,s[6]=(p+S)*C,s[7]=0,s[8]=(g+_)*w,s[9]=(p-S)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ti.set(s[0],s[1],s[2]).length(),o=Ti.set(s[4],s[5],s[6]).length(),a=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Kt.copy(this);let c=1/r,h=1/o,d=1/a;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=h,Kt.elements[5]*=h,Kt.elements[6]*=h,Kt.elements[8]*=d,Kt.elements[9]*=d,Kt.elements[10]*=d,t.setFromRotationMatrix(Kt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=bn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(a===bn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===_r)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=bn){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(o-r),f=(t+e)*c,m=(n+s)*h,g,x;if(a===bn)g=(o+r)*d,x=-2*d;else if(a===_r)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ti=new L,Kt=new nt,Zu=new L(0,0,0),ju=new L(1,1,1),Dn=new L,qs=new L,Dt=new L,Gl=new nt,Wl=new sn,br=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$u=0,Xl=new L,wi=new sn,yn=new nt,Ys=new L,hs=new L,Ju=new L,Ku=new sn,ql=new L(1,0,0),Yl=new L(0,1,0),Zl=new L(0,0,1),Qu={type:"added"},ed={type:"removed"},ot=class i extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new br,n=new sn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Ve}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(Yl,e)}rotateZ(e){return this.rotateOnAxis(Zl,e)}translateOnAxis(e,t){return Xl.copy(e).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(Yl,e)}translateZ(e){return this.translateOnAxis(Zl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ys.copy(e):Ys.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(hs,Ys,this.up):yn.lookAt(Ys,hs,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(yn),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Qu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ed)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,Ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ot.DEFAULT_UP=new L(0,1,0);ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=new L,vn=new L,va=new L,Mn=new L,Ai=new L,Ri=new L,jl=new L,Ma=new L,Sa=new L,ba=new L,Zs=!1,zi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qt.subVectors(e,t),s.cross(Qt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qt.subVectors(s,t),vn.subVectors(n,t),va.subVectors(e,t);let o=Qt.dot(Qt),a=Qt.dot(vn),l=Qt.dot(va),c=vn.dot(vn),h=vn.dot(va),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getUV(e,t,n,s,r,o,a,l){return Zs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zs=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mn.x),l.addScaledVector(o,Mn.y),l.addScaledVector(a,Mn.z),l)}static isFrontFacing(e,t,n,s){return Qt.subVectors(n,t),vn.subVectors(e,t),Qt.cross(vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),Qt.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Zs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zs=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ai.subVectors(s,n),Ri.subVectors(r,n),Ma.subVectors(e,n);let l=Ai.dot(Ma),c=Ri.dot(Ma);if(l<=0&&c<=0)return t.copy(n);Sa.subVectors(e,s);let h=Ai.dot(Sa),d=Ri.dot(Sa);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ai,o);ba.subVectors(e,r);let m=Ai.dot(ba),g=Ri.dot(ba);if(g>=0&&m<=g)return t.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ri,a);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return jl.subVectors(r,s),a=(d-h)/(d-h+(m-g)),t.copy(s).addScaledVector(jl,a);let u=1/(p+x+f);return o=x*u,a=f*u,t.copy(n).addScaledVector(Ai,o).addScaledVector(Ri,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},js={h:0,s:0,l:0};function Ea(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=Io(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ea(o,r,e+1/3),this.g=Ea(o,r,e),this.b=Ea(o,r,e-1/3)}return Ze.toWorkingColorSpace(this,s),this}setStyle(e,t=rt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let n=Gc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return Ze.fromWorkingColorSpace(yt.copy(this),e),Math.round(pt(yt.r*255,0,255))*65536+Math.round(pt(yt.g*255,0,255))*256+Math.round(pt(yt.b*255,0,255))}getHexString(e=rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(yt.copy(this),t);let n=yt.r,s=yt.g,r=yt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(yt.copy(this),t),e.r=yt.r,e.g=yt.g,e.b=yt.b,e}getStyle(e=rt){Ze.fromWorkingColorSpace(yt.copy(this),e);let t=yt.r,n=yt.g,s=yt.b;return e!==rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(js);let n=ms(On.h,js.h,t),s=ms(On.s,js.s,t),r=ms(On.l,js.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yt=new Ue;Ue.NAMES=Gc;var td=0,Gn=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Vi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=za,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var st=new L,$s=new fe,zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)st.fromBufferAttribute(this,t),st.applyMatrix3(e),this.setXYZ(t,st.x,st.y,st.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)st.fromBufferAttribute(this,t),st.applyMatrix4(e),this.setXYZ(t,st.x,st.y,st.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)st.fromBufferAttribute(this,t),st.applyNormalMatrix(e),this.setXYZ(t,st.x,st.y,st.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)st.fromBufferAttribute(this,t),st.transformDirection(e),this.setXYZ(t,st.x,st.y,st.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}};var Er=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var nd=0,Vt=new nt,Ta=new ot,Ci=new L,Ot=new wn,us=new wn,ft=new L,kt=class i extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hc(e)?Tr:Er)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,n){return Vt.makeTranslation(e,t,n),this.applyMatrix4(Vt),this}scale(e,t,n){return Vt.makeScale(e,t,n),this.applyMatrix4(Vt),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ot.setFromBufferAttribute(r),this.morphTargetsRelative?(ft.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(ft),ft.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(ft)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];us.setFromBufferAttribute(a),this.morphTargetsRelative?(ft.addVectors(Ot.min,us.min),Ot.expandByPoint(ft),ft.addVectors(Ot.max,us.max),Ot.expandByPoint(ft)):(Ot.expandByPoint(us.min),Ot.expandByPoint(us.max))}Ot.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ft.fromBufferAttribute(a,c),l&&(Ci.fromBufferAttribute(e,c),ft.add(Ci)),s=Math.max(s,n.distanceToSquared(ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new L,h[E]=new L;let d=new L,f=new L,m=new L,g=new fe,x=new fe,p=new fe,u=new L,S=new L;function _(E,O,Y){d.fromArray(s,E*3),f.fromArray(s,O*3),m.fromArray(s,Y*3),g.fromArray(o,E*2),x.fromArray(o,O*2),p.fromArray(o,Y*2),f.sub(d),m.sub(d),x.sub(g),p.sub(g);let ee=1/(x.x*p.y-p.x*x.y);isFinite(ee)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(m,-x.y).multiplyScalar(ee),S.copy(m).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(ee),c[E].add(u),c[O].add(u),c[Y].add(u),h[E].add(S),h[O].add(S),h[Y].add(S))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let E=0,O=T.length;E<O;++E){let Y=T[E],ee=Y.start,U=Y.count;for(let R=ee,N=ee+U;R<N;R+=3)_(n[R+0],n[R+1],n[R+2])}let P=new L,C=new L,w=new L,W=new L;function v(E){w.fromArray(r,E*3),W.copy(w);let O=c[E];P.copy(O),P.sub(w.multiplyScalar(w.dot(O))).normalize(),C.crossVectors(W,O);let ee=C.dot(h[E])<0?-1:1;l[E*4]=P.x,l[E*4+1]=P.y,l[E*4+2]=P.z,l[E*4+3]=ee}for(let E=0,O=T.length;E<O;++E){let Y=T[E],ee=Y.start,U=Y.count;for(let R=ee,N=ee+U;R<N;R+=3)v(n[R+0]),v(n[R+1]),v(n[R+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,d=new L;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ft.fromBufferAttribute(e,t),ft.normalize(),e.setXYZ(t,ft.x,ft.y,ft.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let u=0;u<h;u++)f[g++]=c[m++]}return new zt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$l=new nt,ei=new Yi,Js=new li,Jl=new L,Pi=new L,Ii=new L,Li=new L,wa=new L,Ks=new L,Qs=new fe,er=new fe,tr=new fe,Kl=new L,Ql=new L,ec=new L,nr=new L,ir=new L,at=class extends ot{constructor(e=new kt,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ks.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(wa.fromBufferAttribute(d,e),o?Ks.addScaledVector(wa,h):Ks.addScaledVector(wa.sub(t),h))}t.add(Ks)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),ei.copy(e.ray).recast(e.near),!(Js.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Js,Jl)===null||ei.origin.distanceToSquared(Jl)>(e.far-e.near)**2))&&($l.copy(r).invert(),ei.copy(e.ray).applyMatrix4($l),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ei)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],u=o[p.materialIndex],S=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let T=S,P=_;T<P;T+=3){let C=a.getX(T),w=a.getX(T+1),W=a.getX(T+2);s=sr(this,u,e,n,c,h,d,C,w,W),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,u=x;p<u;p+=3){let S=a.getX(p),_=a.getX(p+1),T=a.getX(p+2);s=sr(this,o,e,n,c,h,d,S,_,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],u=o[p.materialIndex],S=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let T=S,P=_;T<P;T+=3){let C=T,w=T+1,W=T+2;s=sr(this,u,e,n,c,h,d,C,w,W),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,u=x;p<u;p+=3){let S=p,_=p+1,T=p+2;s=sr(this,o,e,n,c,h,d,S,_,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function id(i,e,t,n,s,r,o,a){let l;if(e.side===It?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Hn,a),l===null)return null;ir.copy(a),ir.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ir);return c<t.near||c>t.far?null:{distance:c,point:ir.clone(),object:i}}function sr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Pi),i.getVertexPosition(l,Ii),i.getVertexPosition(c,Li);let h=id(i,e,t,n,Pi,Ii,Li,nr);if(h){s&&(Qs.fromBufferAttribute(s,a),er.fromBufferAttribute(s,l),tr.fromBufferAttribute(s,c),h.uv=zi.getInterpolation(nr,Pi,Ii,Li,Qs,er,tr,new fe)),r&&(Qs.fromBufferAttribute(r,a),er.fromBufferAttribute(r,l),tr.fromBufferAttribute(r,c),h.uv1=zi.getInterpolation(nr,Pi,Ii,Li,Qs,er,tr,new fe),h.uv2=h.uv1),o&&(Kl.fromBufferAttribute(o,a),Ql.fromBufferAttribute(o,l),ec.fromBufferAttribute(o,c),h.normal=zi.getInterpolation(nr,Pi,Ii,Li,Kl,Ql,ec,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};zi.getNormal(Pi,Ii,Li,d.normal),h.face=d}return h}var Lt=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function g(x,p,u,S,_,T,P,C,w,W,v){let E=T/w,O=P/W,Y=T/2,ee=P/2,U=C/2,R=w+1,N=W+1,V=0,B=0,X=new L;for(let Z=0;Z<N;Z++){let ne=Z*O-ee;for(let ue=0;ue<R;ue++){let q=ue*E-Y;X[x]=q*S,X[p]=ne*_,X[u]=U,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[u]=C>0?1:-1,h.push(X.x,X.y,X.z),d.push(ue/w),d.push(1-Z/W),V+=1}}for(let Z=0;Z<W;Z++)for(let ne=0;ne<w;ne++){let ue=f+ne+R*Z,q=f+ne+R*(Z+1),$=f+(ne+1)+R*(Z+1),he=f+(ne+1)+R*Z;l.push(ue,q,he),l.push(q,$,he),B+=6}a.addGroup(m,B,v),m+=B,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Tt(i){let e={};for(let t=0;t<i.length;t++){let n=Zi(i[t]);for(let s in n)e[s]=n[s]}return e}function sd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wc(i){return i.getRenderTarget()===null?i.outputColorSpace:Ze.workingColorSpace}var rd={clone:Zi,merge:Tt},ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wr=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},At=class extends wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ps*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ui=-90,Ni=1,Ya=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new At(Ui,Ni,e,t);s.layers=this.layers,this.add(s);let r=new At(Ui,Ni,e,t);r.layers=this.layers,this.add(r);let o=new At(Ui,Ni,e,t);o.layers=this.layers,this.add(o);let a=new At(Ui,Ni,e,t);a.layers=this.layers,this.add(a);let l=new At(Ui,Ni,e,t);l.layers=this.layers,this.add(l);let c=new At(Ui,Ni,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ar=class extends Xt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Wi,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Za=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(gs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===oi?rt:Wt),this.texture=new Ar(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ht}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:It,blending:kn});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===vs&&(t.minFilter=Ht),new Ya(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Aa=new L,ld=new L,cd=new Ve,en=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Aa.subVectors(n,t).cross(ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cd.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ti=new li,rr=new L,Es=class{constructor(e=new en,t=new en,n=new en,s=new en,r=new en,o=new en){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],g=s[9],x=s[10],p=s[11],u=s[12],S=s[13],_=s[14],T=s[15];if(n[0].setComponents(l-r,f-c,p-m,T-u).normalize(),n[1].setComponents(l+r,f+c,p+m,T+u).normalize(),n[2].setComponents(l+o,f+h,p+g,T+S).normalize(),n[3].setComponents(l-o,f-h,p-g,T-S).normalize(),n[4].setComponents(l-a,f-d,p-x,T-_).normalize(),t===bn)n[5].setComponents(l+a,f+d,p+x,T+_).normalize();else if(t===_r)n[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(e){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rr.x=s.normal.x>0?e.max.x:e.min.x,rr.y=s.normal.y>0?e.max.y:e.min.y,rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hd(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,f=c.usage,m=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,f),c.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,d){let f=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,c),m.count===-1&&g.length===0&&i.bufferSubData(d,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let u=g[x];t?i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}var Rn=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,f=t/l,m=[],g=[],x=[],p=[];for(let u=0;u<h;u++){let S=u*f-o;for(let _=0;_<c;_++){let T=_*d-r;g.push(T,-S,0),x.push(0,0,1),p.push(_/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let S=0;S<a;S++){let _=S+c*u,T=S+c*(u+1),P=S+1+c*(u+1),C=S+1+c*u;m.push(_,T,C),m.push(T,P,C)}this.setIndex(m),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Dd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`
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
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,Qd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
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
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hf=`PhysicalMaterial material;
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
#endif`,uf=`struct PhysicalMaterial {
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
}`,df=`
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wf=`#ifdef USE_MORPHNORMALS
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
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nf=`#ifdef USE_NORMALMAP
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
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`float getShadowMask() {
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
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Up=`#define PHONG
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
}`,Np=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,zp=`#define TOON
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
}`,kp=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:ud,alphahash_pars_fragment:dd,alphamap_fragment:fd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:_d,aomap_pars_fragment:xd,batching_pars_vertex:yd,batching_vertex:vd,begin_vertex:Md,beginnormal_vertex:Sd,bsdfs:bd,iridescence_fragment:Ed,bumpmap_pars_fragment:Td,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Cd,color_fragment:Pd,color_pars_fragment:Id,color_pars_vertex:Ld,color_vertex:Ud,common:Nd,cube_uv_reflection_fragment:Dd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Fd,displacementmap_vertex:zd,emissivemap_fragment:kd,emissivemap_pars_fragment:Bd,colorspace_fragment:Vd,colorspace_pars_fragment:Hd,envmap_fragment:Gd,envmap_common_pars_fragment:Wd,envmap_pars_fragment:Xd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:rf,envmap_vertex:Yd,fog_vertex:Zd,fog_pars_vertex:jd,fog_fragment:$d,fog_pars_fragment:Jd,gradientmap_pars_fragment:Kd,lightmap_fragment:Qd,lightmap_pars_fragment:ef,lights_lambert_fragment:tf,lights_lambert_pars_fragment:nf,lights_pars_begin:sf,lights_toon_fragment:af,lights_toon_pars_fragment:of,lights_phong_fragment:lf,lights_phong_pars_fragment:cf,lights_physical_fragment:hf,lights_physical_pars_fragment:uf,lights_fragment_begin:df,lights_fragment_maps:ff,lights_fragment_end:pf,logdepthbuf_fragment:mf,logdepthbuf_pars_fragment:gf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:xf,map_fragment:yf,map_pars_fragment:vf,map_particle_fragment:Mf,map_particle_pars_fragment:Sf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:Ef,morphcolor_vertex:Tf,morphnormal_vertex:wf,morphtarget_pars_vertex:Af,morphtarget_vertex:Rf,normal_fragment_begin:Cf,normal_fragment_maps:Pf,normal_pars_fragment:If,normal_pars_vertex:Lf,normal_vertex:Uf,normalmap_pars_fragment:Nf,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:Ff,iridescence_pars_fragment:zf,opaque_fragment:kf,packing:Bf,premultiplied_alpha_fragment:Vf,project_vertex:Hf,dithering_fragment:Gf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:Zf,shadowmap_vertex:jf,shadowmask_pars_fragment:$f,skinbase_vertex:Jf,skinning_pars_vertex:Kf,skinning_vertex:Qf,skinnormal_vertex:ep,specularmap_fragment:tp,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:op,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:dp,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:_p,depth_frag:xp,distanceRGBA_vert:yp,distanceRGBA_frag:vp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:bp,linedashed_frag:Ep,meshbasic_vert:Tp,meshbasic_frag:wp,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:Ip,meshnormal_frag:Lp,meshphong_vert:Up,meshphong_frag:Np,meshphysical_vert:Dp,meshphysical_frag:Op,meshtoon_vert:Fp,meshtoon_frag:zp,points_vert:kp,points_frag:Bp,shadow_vert:Vp,shadow_frag:Hp,sprite_vert:Gp,sprite_frag:Wp},le={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},dn={basic:{uniforms:Tt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Tt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Tt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Tt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Tt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Tt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Tt([le.points,le.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Tt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Tt([le.common,le.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Tt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Tt([le.sprite,le.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Tt([le.common,le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Tt([le.lights,le.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};dn.physical={uniforms:Tt([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var ar={r:0,b:0,g:0};function Xp(i,e,t,n,s,r,o){let a=new Ue(0),l=r===!0?0:1,c,h,d=null,f=0,m=null;function g(p,u){let S=!1,_=u.isScene===!0?u.background:null;_&&_.isTexture&&(_=(u.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Hr)?(h===void 0&&(h=new at(new Lt(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Zi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=Ze.getTransfer(_.colorSpace)!==Je,(d!==_||f!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new at(new Rn(2,2),new An({name:"BackgroundMaterial",uniforms:Zi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(_.colorSpace)!==Je,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,u){p.getRGB(ar,Wc(i)),n.buffers.color.setClear(ar.r,ar.g,ar.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),l=u,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function qp(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function d(U,R,N,V,B){let X=!1;if(o){let Z=x(V,N,R);c!==Z&&(c=Z,m(c.object)),X=u(U,V,N,B),X&&S(U,V,N,B)}else{let Z=R.wireframe===!0;(c.geometry!==V.id||c.program!==N.id||c.wireframe!==Z)&&(c.geometry=V.id,c.program=N.id,c.wireframe=Z,X=!0)}B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,W(U,R,N,V),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function x(U,R,N){let V=N.wireframe===!0,B=a[U.id];B===void 0&&(B={},a[U.id]=B);let X=B[R.id];X===void 0&&(X={},B[R.id]=X);let Z=X[V];return Z===void 0&&(Z=p(f()),X[V]=Z),Z}function p(U){let R=[],N=[],V=[];for(let B=0;B<s;B++)R[B]=0,N[B]=0,V[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:V,object:U,attributes:{},index:null}}function u(U,R,N,V){let B=c.attributes,X=R.attributes,Z=0,ne=N.getAttributes();for(let ue in ne)if(ne[ue].location>=0){let $=B[ue],he=X[ue];if(he===void 0&&(ue==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),ue==="instanceColor"&&U.instanceColor&&(he=U.instanceColor)),$===void 0||$.attribute!==he||he&&$.data!==he.data)return!0;Z++}return c.attributesNum!==Z||c.index!==V}function S(U,R,N,V){let B={},X=R.attributes,Z=0,ne=N.getAttributes();for(let ue in ne)if(ne[ue].location>=0){let $=X[ue];$===void 0&&(ue==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),ue==="instanceColor"&&U.instanceColor&&($=U.instanceColor));let he={};he.attribute=$,$&&$.data&&(he.data=$.data),B[ue]=he,Z++}c.attributes=B,c.attributesNum=Z,c.index=V}function _(){let U=c.newAttributes;for(let R=0,N=U.length;R<N;R++)U[R]=0}function T(U){P(U,0)}function P(U,R){let N=c.newAttributes,V=c.enabledAttributes,B=c.attributeDivisors;N[U]=1,V[U]===0&&(i.enableVertexAttribArray(U),V[U]=1),B[U]!==R&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,R),B[U]=R)}function C(){let U=c.newAttributes,R=c.enabledAttributes;for(let N=0,V=R.length;N<V;N++)R[N]!==U[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function w(U,R,N,V,B,X,Z){Z===!0?i.vertexAttribIPointer(U,R,N,B,X):i.vertexAttribPointer(U,R,N,V,B,X)}function W(U,R,N,V){if(n.isWebGL2===!1&&(U.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let B=V.attributes,X=N.getAttributes(),Z=R.defaultAttributeValues;for(let ne in X){let ue=X[ne];if(ue.location>=0){let q=B[ne];if(q===void 0&&(ne==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),ne==="instanceColor"&&U.instanceColor&&(q=U.instanceColor)),q!==void 0){let $=q.normalized,he=q.itemSize,ye=t.get(q);if(ye===void 0)continue;let _e=ye.buffer,Ce=ye.type,Pe=ye.bytesPerElement,Ee=n.isWebGL2===!0&&(Ce===i.INT||Ce===i.UNSIGNED_INT||q.gpuType===Ic);if(q.isInterleavedBufferAttribute){let He=q.data,F=He.stride,ht=q.offset;if(He.isInstancedInterleavedBuffer){for(let Se=0;Se<ue.locationSize;Se++)P(ue.location+Se,He.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=He.meshPerAttribute*He.count)}else for(let Se=0;Se<ue.locationSize;Se++)T(ue.location+Se);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Se=0;Se<ue.locationSize;Se++)w(ue.location+Se,he/ue.locationSize,Ce,$,F*Pe,(ht+he/ue.locationSize*Se)*Pe,Ee)}else{if(q.isInstancedBufferAttribute){for(let He=0;He<ue.locationSize;He++)P(ue.location+He,q.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let He=0;He<ue.locationSize;He++)T(ue.location+He);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let He=0;He<ue.locationSize;He++)w(ue.location+He,he/ue.locationSize,Ce,$,he*Pe,he/ue.locationSize*He*Pe,Ee)}}else if(Z!==void 0){let $=Z[ne];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(ue.location,$);break;case 3:i.vertexAttrib3fv(ue.location,$);break;case 4:i.vertexAttrib4fv(ue.location,$);break;default:i.vertexAttrib1fv(ue.location,$)}}}}C()}function v(){Y();for(let U in a){let R=a[U];for(let N in R){let V=R[N];for(let B in V)g(V[B].object),delete V[B];delete R[N]}delete a[U]}}function E(U){if(a[U.id]===void 0)return;let R=a[U.id];for(let N in R){let V=R[N];for(let B in V)g(V[B].object),delete V[B];delete R[N]}delete a[U.id]}function O(U){for(let R in a){let N=a[R];if(N[U.id]===void 0)continue;let V=N[U.id];for(let B in V)g(V[B].object),delete V[B];delete N[U.id]}}function Y(){ee(),h=!0,c!==l&&(c=l,m(c.object))}function ee(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:ee,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:T,disableUnusedAttributes:C}}function Yp(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,f){if(f===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,d,f),t.update(d,r,f)}function c(h,d,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=d[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Zp(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,T=o||e.has("OES_texture_float"),P=_&&T,C=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:S,vertexTextures:_,floatFragmentTextures:T,floatVertexTextures:P,maxSamples:C}}function jp(i){let e=this,t=null,n=0,s=!1,r=!1,o=new en,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,_=S*4,T=u.clippingState||null;l.value=T,T=h(g,f,_,m);for(let P=0;P!==_;++P)T[P]=t[P];u.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,m,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let u=m+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<u)&&(p=new Float32Array(u));for(let _=0,T=m;_!==x;++_,T+=4)o.copy(d[_]).applyMatrix4(S,a),o.normal.toArray(p,T),p[T+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function $p(i){let e=new WeakMap;function t(o,a){return a===ka?o.mapping=Wi:a===Ba&&(o.mapping=Xi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ka||a===Ba)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Za(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Rr=class extends wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ki=4,tc=[.125,.215,.35,.446,.526,.582],si=20,Ra=new Rr,nc=new Ue,Ca=null,Pa=0,Ia=0,ni=(1+Math.sqrt(5))/2,Di=1/ni,ic=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,ni,Di),new L(0,ni,-Di),new L(Di,0,ni),new L(-Di,0,ni),new L(ni,Di,0),new L(-ni,Di,0)],Cr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ca,Pa,Ia),e.scissorTest=!1,or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:Ms,format:nn,colorSpace:En,depthBuffer:!1},s=sc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(r)),this._blurMaterial=Kp(r,e,t)}return s}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,Ra)}_sceneToCubeUV(e,t,n,s){let a=new At(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(nc),h.toneMapping=Bn,h.autoClear=!1;let m=new ci({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1}),g=new at(new Lt,m),x=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(nc),x=!0);for(let u=0;u<6;u++){let S=u%3;S===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):S===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let _=this._cubeSize;or(s,S*_,u>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Wi||e.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;or(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ra)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ic[(s-1)%ic.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new at(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*si-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):si;p>si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${si}`);let u=[],S=0;for(let w=0;w<si;++w){let W=w/x,v=Math.exp(-W*W/2);u.push(v),w===0?S+=v:w<p&&(S+=2*v)}for(let w=0;w<u.length;w++)u[w]=u[w]/S;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let T=this._sizeLods[s],P=3*T*(s>_-ki?s-_+ki:0),C=4*(this._cubeSize-T);or(t,P,C,3*T,2*T),l.setRenderTarget(t),l.render(d,Ra)}};function Jp(i){let e=[],t=[],n=[],s=i,r=i-ki+1+tc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ki?l=tc[o-i+ki-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,x=3,p=2,u=1,S=new Float32Array(x*g*m),_=new Float32Array(p*g*m),T=new Float32Array(u*g*m);for(let C=0;C<m;C++){let w=C%3*2/3-1,W=C>2?0:-1,v=[w,W,0,w+2/3,W,0,w+2/3,W+1,0,w,W,0,w+2/3,W+1,0,w,W+1,0];S.set(v,x*g*C),_.set(f,p*g*C);let E=[C,C,C,C,C,C];T.set(E,u*g*C)}let P=new kt;P.setAttribute("position",new zt(S,x)),P.setAttribute("uv",new zt(_,p)),P.setAttribute("faceIndex",new zt(T,u)),e.push(P),s>ki&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sc(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=Hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function or(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Kp(i,e,t){let n=new Float32Array(si),s=new L(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function rc(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function ac(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Lo(){return`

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
	`}function Qp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ka||l===Ba,h=l===Wi||l===Xi;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new Cr(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new Cr(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function em(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tm(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,u=x.length;p<u;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let x=m[g];for(let p=0,u=x.length;p<u;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,g=d.attributes.position,x=0;if(m!==null){let S=m.array;x=m.version;for(let _=0,T=S.length;_<T;_+=3){let P=S[_+0],C=S[_+1],w=S[_+2];f.push(P,C,C,w,w,P)}}else if(g!==void 0){let S=g.array;x=g.version;for(let _=0,T=S.length/3-1;_<T;_+=3){let P=_+0,C=_+1,w=_+2;f.push(P,C,C,w,w,P)}}else return;let p=new(Hc(f)?Tr:Er)(f,1);p.version=x;let u=r.get(d);u&&e.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function nm(i,e,t,n){let s=n.isWebGL2,r;function o(m){r=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,a,m*l),t.update(g,r,1)}function d(m,g,x){if(x===0)return;let p,u;if(s)p=i,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,g,a,m*l,x),t.update(g,r,x)}function f(m,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<x;u++)this.render(m[u]/l,g[u]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,x);let u=0;for(let S=0;S<x;S++)u+=g[S];t.update(u,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function im(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sm(i,e){return i[0]-e[0]}function rm(i,e){return Math.abs(e[1])-Math.abs(i[1])}function am(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new mt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,x=r.get(h);if(x===void 0||x.count!==g){let U=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let S=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],W=0;S===!0&&(W=1),_===!0&&(W=2),T===!0&&(W=3);let v=h.attributes.position.count*W,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let O=new Float32Array(v*E*4*g),Y=new Sr(O,v,E,g);Y.type=zn,Y.needsUpdate=!0;let ee=W*4;for(let R=0;R<g;R++){let N=P[R],V=C[R],B=w[R],X=v*E*4*R;for(let Z=0;Z<N.count;Z++){let ne=Z*ee;S===!0&&(o.fromBufferAttribute(N,Z),O[X+ne+0]=o.x,O[X+ne+1]=o.y,O[X+ne+2]=o.z,O[X+ne+3]=0),_===!0&&(o.fromBufferAttribute(V,Z),O[X+ne+4]=o.x,O[X+ne+5]=o.y,O[X+ne+6]=o.z,O[X+ne+7]=0),T===!0&&(o.fromBufferAttribute(B,Z),O[X+ne+8]=o.x,O[X+ne+9]=o.y,O[X+ne+10]=o.z,O[X+ne+11]=B.itemSize===4?o.w:1)}}x={count:g,texture:Y,size:new fe(v,E)},r.set(h,x),h.addEventListener("dispose",U)}let p=0;for(let S=0;S<f.length;S++)p+=f[S];let u=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",u),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let m=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<m;_++){let T=g[_];T[0]=_,T[1]=f[_]}g.sort(rm);for(let _=0;_<8;_++)_<m&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(sm);let x=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let _=0;_<8;_++){let T=a[_],P=T[0],C=T[1];P!==Number.MAX_SAFE_INTEGER&&C?(x&&h.getAttribute("morphTarget"+_)!==x[P]&&h.setAttribute("morphTarget"+_,x[P]),p&&h.getAttribute("morphNormal"+_)!==p[P]&&h.setAttribute("morphNormal"+_,p[P]),s[_]=C,u+=C):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let S=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",S),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function om(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Pr=class extends Xt{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:ai,h!==ai&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ai&&(n=Fn),n===void 0&&h===qi&&(n=ri),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wt,this.minFilter=l!==void 0?l:wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qc=new Xt,Yc=new Pr(1,1);Yc.compareFunction=Bc;var Zc=new Sr,jc=new qa,$c=new Ar,oc=[],lc=[],cc=new Float32Array(16),hc=new Float32Array(9),uc=new Float32Array(4);function ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=oc[s];if(r===void 0&&(r=new Float32Array(s),oc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wr(i,e){let t=lc[e];t===void 0&&(t=new Int32Array(e),lc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(lt(t,e))return;i.uniform2fv(this.addr,e),ct(t,e)}}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(lt(t,e))return;i.uniform3fv(this.addr,e),ct(t,e)}}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(lt(t,e))return;i.uniform4fv(this.addr,e),ct(t,e)}}function dm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ct(t,e)}else{if(lt(t,n))return;uc.set(n),i.uniformMatrix2fv(this.addr,!1,uc),ct(t,n)}}function fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ct(t,e)}else{if(lt(t,n))return;hc.set(n),i.uniformMatrix3fv(this.addr,!1,hc),ct(t,n)}}function pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ct(t,e)}else{if(lt(t,n))return;cc.set(n),i.uniformMatrix4fv(this.addr,!1,cc),ct(t,n)}}function mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(lt(t,e))return;i.uniform2iv(this.addr,e),ct(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(lt(t,e))return;i.uniform3iv(this.addr,e),ct(t,e)}}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(lt(t,e))return;i.uniform4iv(this.addr,e),ct(t,e)}}function ym(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(lt(t,e))return;i.uniform2uiv(this.addr,e),ct(t,e)}}function Mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(lt(t,e))return;i.uniform3uiv(this.addr,e),ct(t,e)}}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(lt(t,e))return;i.uniform4uiv(this.addr,e),ct(t,e)}}function bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Yc:qc;t.setTexture2D(e||r,s)}function Em(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jc,s)}function Tm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||$c,s)}function wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zc,s)}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return ym;case 36294:return vm;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return wm}}function Rm(i,e){i.uniform1fv(this.addr,e)}function Cm(i,e){let t=ts(e,this.size,2);i.uniform2fv(this.addr,t)}function Pm(i,e){let t=ts(e,this.size,3);i.uniform3fv(this.addr,t)}function Im(i,e){let t=ts(e,this.size,4);i.uniform4fv(this.addr,t)}function Lm(i,e){let t=ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Um(i,e){let t=ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nm(i,e){let t=ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dm(i,e){i.uniform1iv(this.addr,e)}function Om(i,e){i.uniform2iv(this.addr,e)}function Fm(i,e){i.uniform3iv(this.addr,e)}function zm(i,e){i.uniform4iv(this.addr,e)}function km(i,e){i.uniform1uiv(this.addr,e)}function Bm(i,e){i.uniform2uiv(this.addr,e)}function Vm(i,e){i.uniform3uiv(this.addr,e)}function Hm(i,e){i.uniform4uiv(this.addr,e)}function Gm(i,e,t){let n=this.cache,s=e.length,r=Wr(t,s);lt(n,r)||(i.uniform1iv(this.addr,r),ct(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||qc,r[o])}function Wm(i,e,t){let n=this.cache,s=e.length,r=Wr(t,s);lt(n,r)||(i.uniform1iv(this.addr,r),ct(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||jc,r[o])}function Xm(i,e,t){let n=this.cache,s=e.length,r=Wr(t,s);lt(n,r)||(i.uniform1iv(this.addr,r),ct(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||$c,r[o])}function qm(i,e,t){let n=this.cache,s=e.length,r=Wr(t,s);lt(n,r)||(i.uniform1iv(this.addr,r),ct(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zc,r[o])}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Dm;case 35667:case 35671:return Om;case 35668:case 35672:return Fm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Bm;case 36295:return Vm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var ja=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Am(t.type)}},$a=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ym(t.type)}},Ja=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},La=/(\w+)(\])?(\[|\.)?/g;function dc(i,e){i.seq.push(e),i.map[e.id]=e}function Zm(i,e,t){let n=i.name,s=n.length;for(La.lastIndex=0;;){let r=La.exec(n),o=La.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dc(t,c===void 0?new ja(a,i,e):new $a(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Ja(a),dc(t,d)),t=d}}}var Gi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Zm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function fc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jm=37297,$m=0;function Jm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Km(i){let e=Ze.getPrimaries(Ze.workingColorSpace),t=Ze.getPrimaries(i),n;switch(e===t?n="":e===gr&&t===mr?n="LinearDisplayP3ToLinearSRGB":e===mr&&t===gr&&(n="LinearSRGBToLinearDisplayP3"),i){case En:case Gr:return[n,"LinearTransferOETF"];case rt:case Po:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function pc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Jm(i.getShaderSource(e),o)}else return s}function Qm(i,e){let t=Km(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function eg(i,e){let t;switch(e){case su:t="Linear";break;case ru:t="Reinhard";break;case au:t="OptimizedCineon";break;case ou:t="ACESFilmic";break;case cu:t="AgX";break;case lu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function tg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Bi).join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Bi).join(`
`)}function ig(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Bi(i){return i!==""}function mc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ka(i){return i.replace(rg,og)}var ag=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function og(i,e){let t=Oe[e];if(t===void 0){let n=ag.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ka(t)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _c(i){return i.replace(lg,cg)}function cg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xc(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ro?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Sn&&(e="SHADOWMAP_TYPE_VSM"),e}function ug(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wi:case Xi:e="ENVMAP_TYPE_CUBE";break;case Hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xi:e="ENVMAP_MODE_REFRACTION";break}return e}function fg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:e="ENVMAP_BLENDING_MULTIPLY";break;case nu:e="ENVMAP_BLENDING_MIX";break;case iu:e="ENVMAP_BLENDING_ADD";break}return e}function pg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function mg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=hg(t),c=ug(t),h=dg(t),d=fg(t),f=pg(t),m=t.isWebGL2?"":tg(t),g=ng(t),x=ig(r),p=s.createProgram(),u,S,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bi).join(`
`),u.length>0&&(u+=`
`),S=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bi).join(`
`),S.length>0&&(S+=`
`)):(u=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bi).join(`
`),S=[m,xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Bn?eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Qm("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bi).join(`
`)),o=Ka(o),o=mc(o,t),o=gc(o,t),a=Ka(a),a=mc(a,t),a=gc(a,t),o=_c(o),a=_c(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,S=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let T=_+u+o,P=_+S+a,C=fc(s,s.VERTEX_SHADER,T),w=fc(s,s.FRAGMENT_SHADER,P);s.attachShader(p,C),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function W(Y){if(i.debug.checkShaderErrors){let ee=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(C).trim(),R=s.getShaderInfoLog(w).trim(),N=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,C,w);else{let B=pc(s,C,"vertex"),X=pc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+B+`
`+X)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(U===""||R==="")&&(V=!1);V&&(Y.diagnostics={runnable:N,programLog:ee,vertexShader:{log:U,prefix:u},fragmentShader:{log:R,prefix:S}})}s.deleteShader(C),s.deleteShader(w),v=new Gi(s,p),E=sg(s,p)}let v;this.getUniforms=function(){return v===void 0&&W(this),v};let E;this.getAttributes=function(){return E===void 0&&W(this),E};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,jm)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$m++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=w,this}var gg=0,Qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eo(e),t.set(e,n)),n}},eo=class{constructor(e){this.id=gg++,this.code=e,this.usedTimes=0}};function _g(i,e,t,n,s,r,o){let a=new bs,l=new Qa,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,E,O,Y,ee){let U=Y.fog,R=ee.geometry,N=v.isMeshStandardMaterial?Y.environment:null,V=(v.isMeshStandardMaterial?t:e).get(v.envMap||N),B=V&&V.mapping===Hr?V.image.height:null,X=g[v.type];v.precision!==null&&(m=s.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let Z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ne=Z!==void 0?Z.length:0,ue=0;R.morphAttributes.position!==void 0&&(ue=1),R.morphAttributes.normal!==void 0&&(ue=2),R.morphAttributes.color!==void 0&&(ue=3);let q,$,he,ye;if(X){let St=dn[X];q=St.vertexShader,$=St.fragmentShader}else q=v.vertexShader,$=v.fragmentShader,l.update(v),he=l.getVertexShaderID(v),ye=l.getFragmentShaderID(v);let _e=i.getRenderTarget(),Ce=ee.isInstancedMesh===!0,Pe=ee.isBatchedMesh===!0,Ee=!!v.map,He=!!v.matcap,F=!!V,ht=!!v.aoMap,Se=!!v.lightMap,Ae=!!v.bumpMap,me=!!v.normalMap,$e=!!v.displacementMap,Ie=!!v.emissiveMap,b=!!v.metalnessMap,y=!!v.roughnessMap,z=v.anisotropy>0,te=v.clearcoat>0,K=v.iridescence>0,Q=v.sheen>0,ge=v.transmission>0,ce=z&&!!v.anisotropyMap,pe=te&&!!v.clearcoatMap,Te=te&&!!v.clearcoatNormalMap,Ne=te&&!!v.clearcoatRoughnessMap,J=K&&!!v.iridescenceMap,Ge=K&&!!v.iridescenceThicknessMap,A=Q&&!!v.sheenColorMap,j=Q&&!!v.sheenRoughnessMap,oe=!!v.specularMap,ie=!!v.specularColorMap,xe=!!v.specularIntensityMap,ke=ge&&!!v.transmissionMap,We=ge&&!!v.thicknessMap,Fe=!!v.gradientMap,ae=!!v.alphaMap,I=v.alphaTest>0,se=!!v.alphaHash,re=!!v.extensions,be=!!R.attributes.uv1,ve=!!R.attributes.uv2,qe=!!R.attributes.uv3,Ye=Bn;return v.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Ye=i.toneMapping),{isWebGL2:h,shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:$,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:Pe,instancing:Ce,instancingColor:Ce&&ee.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:En,map:Ee,matcap:He,envMap:F,envMapMode:F&&V.mapping,envMapCubeUVHeight:B,aoMap:ht,lightMap:Se,bumpMap:Ae,normalMap:me,displacementMap:f&&$e,emissiveMap:Ie,normalMapObjectSpace:me&&v.normalMapType===Mu,normalMapTangentSpace:me&&v.normalMapType===kc,metalnessMap:b,roughnessMap:y,anisotropy:z,anisotropyMap:ce,clearcoat:te,clearcoatMap:pe,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ne,iridescence:K,iridescenceMap:J,iridescenceThicknessMap:Ge,sheen:Q,sheenColorMap:A,sheenRoughnessMap:j,specularMap:oe,specularColorMap:ie,specularIntensityMap:xe,transmission:ge,transmissionMap:ke,thicknessMap:We,gradientMap:Fe,opaque:v.transparent===!1&&v.blending===Vi,alphaMap:ae,alphaTest:I,alphaHash:se,combine:v.combine,mapUv:Ee&&x(v.map.channel),aoMapUv:ht&&x(v.aoMap.channel),lightMapUv:Se&&x(v.lightMap.channel),bumpMapUv:Ae&&x(v.bumpMap.channel),normalMapUv:me&&x(v.normalMap.channel),displacementMapUv:$e&&x(v.displacementMap.channel),emissiveMapUv:Ie&&x(v.emissiveMap.channel),metalnessMapUv:b&&x(v.metalnessMap.channel),roughnessMapUv:y&&x(v.roughnessMap.channel),anisotropyMapUv:ce&&x(v.anisotropyMap.channel),clearcoatMapUv:pe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Te&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:A&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&x(v.sheenRoughnessMap.channel),specularMapUv:oe&&x(v.specularMap.channel),specularColorMapUv:ie&&x(v.specularColorMap.channel),specularIntensityMapUv:xe&&x(v.specularIntensityMap.channel),transmissionMapUv:ke&&x(v.transmissionMap.channel),thicknessMapUv:We&&x(v.thicknessMap.channel),alphaMapUv:ae&&x(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(me||z),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUv1s:be,vertexUv2s:ve,vertexUv3s:qe,pointsUvs:ee.isPoints===!0&&!!R.attributes.uv&&(Ee||ae),fog:!!U,useFog:v.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:ee.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ue,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===Je,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Gt,flipSided:v.side===It,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:re&&v.extensions.derivatives===!0,extensionFragDepth:re&&v.extensions.fragDepth===!0,extensionDrawBuffers:re&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:re&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:re&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function u(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)E.push(O),E.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(S(E,v),_(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function S(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function _(v,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function T(v){let E=g[v.type],O;if(E){let Y=dn[E];O=rd.clone(Y.uniforms)}else O=v.uniforms;return O}function P(v,E){let O;for(let Y=0,ee=c.length;Y<ee;Y++){let U=c[Y];if(U.cacheKey===E){O=U,++O.usedTimes;break}}return O===void 0&&(O=new mg(i,E,v,r),c.push(O)),O}function C(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),v.destroy()}}function w(v){l.remove(v)}function W(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:T,acquireProgram:P,releaseProgram:C,releaseShaderCache:w,programs:c,dispose:W}}function xg(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,m,g,x,p){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=x,u.group=p),e++,u}function a(d,f,m,g,x,p){let u=o(d,f,m,g,x,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(d,f,m,g,x,p){let u=o(d,f,m,g,x,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||yg),n.length>1&&n.sort(f||yc),s.length>1&&s.sort(f||yc)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function vg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new vc,i.set(n,[o])):s>=r.length?(o=new vc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Sg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bg=0;function Eg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tg(i,e){let t=new Mg,n=Sg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,o=new nt,a=new nt;function l(h,d){let f=0,m=0,g=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let x=0,p=0,u=0,S=0,_=0,T=0,P=0,C=0,w=0,W=0,v=0;h.sort(Eg);let E=d===!0?Math.PI:1;for(let Y=0,ee=h.length;Y<ee;Y++){let U=h[Y],R=U.color,N=U.intensity,V=U.distance,B=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=R.r*N*E,m+=R.g*N*E,g+=R.b*N*E;else if(U.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(U.sh.coefficients[X],N);v++}else if(U.isDirectionalLight){let X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity*E),U.castShadow){let Z=U.shadow,ne=n.get(U);ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,s.directionalShadow[x]=ne,s.directionalShadowMap[x]=B,s.directionalShadowMatrix[x]=U.shadow.matrix,T++}s.directional[x]=X,x++}else if(U.isSpotLight){let X=t.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(R).multiplyScalar(N*E),X.distance=V,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,s.spot[u]=X;let Z=U.shadow;if(U.map&&(s.spotLightMap[w]=U.map,w++,Z.updateMatrices(U),U.castShadow&&W++),s.spotLightMatrix[u]=Z.matrix,U.castShadow){let ne=n.get(U);ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,s.spotShadow[u]=ne,s.spotShadowMap[u]=B,C++}u++}else if(U.isRectAreaLight){let X=t.get(U);X.color.copy(R).multiplyScalar(N),X.halfWidth.set(U.width*.5,0,0),X.halfHeight.set(0,U.height*.5,0),s.rectArea[S]=X,S++}else if(U.isPointLight){let X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity*E),X.distance=U.distance,X.decay=U.decay,U.castShadow){let Z=U.shadow,ne=n.get(U);ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,ne.shadowCameraNear=Z.camera.near,ne.shadowCameraFar=Z.camera.far,s.pointShadow[p]=ne,s.pointShadowMap[p]=B,s.pointShadowMatrix[p]=U.shadow.matrix,P++}s.point[p]=X,p++}else if(U.isHemisphereLight){let X=t.get(U);X.skyColor.copy(U.color).multiplyScalar(N*E),X.groundColor.copy(U.groundColor).multiplyScalar(N*E),s.hemi[_]=X,_++}}S>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=le.LTC_FLOAT_1,s.rectAreaLTC2=le.LTC_FLOAT_2):(s.rectAreaLTC1=le.LTC_HALF_1,s.rectAreaLTC2=le.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=le.LTC_FLOAT_1,s.rectAreaLTC2=le.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=le.LTC_HALF_1,s.rectAreaLTC2=le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==x||O.pointLength!==p||O.spotLength!==u||O.rectAreaLength!==S||O.hemiLength!==_||O.numDirectionalShadows!==T||O.numPointShadows!==P||O.numSpotShadows!==C||O.numSpotMaps!==w||O.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=u,s.rectArea.length=S,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=C+w-W,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=v,O.directionalLength=x,O.pointLength=p,O.spotLength=u,O.rectAreaLength=S,O.hemiLength=_,O.numDirectionalShadows=T,O.numPointShadows=P,O.numSpotShadows=C,O.numSpotMaps=w,O.numLightProbes=v,s.version=bg++)}function c(h,d){let f=0,m=0,g=0,x=0,p=0,u=d.matrixWorldInverse;for(let S=0,_=h.length;S<_;S++){let T=h[S];if(T.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(u),f++}else if(T.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(u),g++}else if(T.isRectAreaLight){let P=s.rectArea[x];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),a.identity(),o.copy(T.matrixWorld),o.premultiply(u),a.extractRotation(o),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let P=s.point[m];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),m++}else if(T.isHemisphereLight){let P=s.hemi[p];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(u),p++}}}return{setup:l,setupView:c,state:s}}function Mc(i,e){let t=new Tg(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wg(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Mc(i,e),t.set(r,[l])):o>=a.length?(l=new Mc(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var to=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},no=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Cg(i,e,t){let n=new Es,s=new fe,r=new fe,o=new mt,a=new to({depthPacking:vu}),l=new no,c={},h=t.maxTextureSize,d={[Hn]:It,[It]:Hn,[Gt]:Gt},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new kt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new at(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let u=this.type;this.render=function(C,w,W){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let v=i.getRenderTarget(),E=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(kn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ee=u!==Sn&&this.type===Sn,U=u===Sn&&this.type!==Sn;for(let R=0,N=C.length;R<N;R++){let V=C[R],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();if(s.multiply(X),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,B.mapSize.y=r.y)),B.map===null||ee===!0||U===!0){let ne=this.type!==Sn?{minFilter:wt,magFilter:wt}:{};B.map!==null&&B.map.dispose(),B.map=new Tn(s.x,s.y,ne),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let Z=B.getViewportCount();for(let ne=0;ne<Z;ne++){let ue=B.getViewport(ne);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),Y.viewport(o),B.updateMatrices(V,ne),n=B.getFrustum(),T(w,W,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===Sn&&S(B,W),B.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(v,E,O)};function S(C,w){let W=e.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(w,null,W,f,x,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(w,null,W,m,x,null)}function _(C,w,W,v){let E=null,O=W.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(O!==void 0)E=O;else if(E=W.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let Y=E.uuid,ee=w.uuid,U=c[Y];U===void 0&&(U={},c[Y]=U);let R=U[ee];R===void 0&&(R=E.clone(),U[ee]=R,w.addEventListener("dispose",P)),E=R}if(E.visible=w.visible,E.wireframe=w.wireframe,v===Sn?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:d[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,W.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Y=i.properties.get(E);Y.light=W}return E}function T(C,w,W,v,E){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&E===Sn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld);let ee=e.update(C),U=C.material;if(Array.isArray(U)){let R=ee.groups;for(let N=0,V=R.length;N<V;N++){let B=R[N],X=U[B.materialIndex];if(X&&X.visible){let Z=_(C,X,v,E);C.onBeforeShadow(i,C,w,W,ee,Z,B),i.renderBufferDirect(W,null,ee,Z,C,B),C.onAfterShadow(i,C,w,W,ee,Z,B)}}}else if(U.visible){let R=_(C,U,v,E);C.onBeforeShadow(i,C,w,W,ee,R,null),i.renderBufferDirect(W,null,ee,R,C,null),C.onAfterShadow(i,C,w,W,ee,R,null)}}let Y=C.children;for(let ee=0,U=Y.length;ee<U;ee++)T(Y[ee],w,W,v,E)}function P(C){C.target.removeEventListener("dispose",P);for(let W in c){let v=c[W],E=C.target.uuid;E in v&&(v[E].dispose(),delete v[E])}}}function Pg(i,e,t){let n=t.isWebGL2;function s(){let I=!1,se=new mt,re=null,be=new mt(0,0,0,0);return{setMask:function(ve){re!==ve&&!I&&(i.colorMask(ve,ve,ve,ve),re=ve)},setLocked:function(ve){I=ve},setClear:function(ve,qe,Ye,ut,St){St===!0&&(ve*=ut,qe*=ut,Ye*=ut),se.set(ve,qe,Ye,ut),be.equals(se)===!1&&(i.clearColor(ve,qe,Ye,ut),be.copy(se))},reset:function(){I=!1,re=null,be.set(-1,0,0,0)}}}function r(){let I=!1,se=null,re=null,be=null;return{setTest:function(ve){ve?Pe(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(ve){se!==ve&&!I&&(i.depthMask(ve),se=ve)},setFunc:function(ve){if(re!==ve){switch(ve){case jh:i.depthFunc(i.NEVER);break;case $h:i.depthFunc(i.ALWAYS);break;case Jh:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case Kh:i.depthFunc(i.EQUAL);break;case Qh:i.depthFunc(i.GEQUAL);break;case eu:i.depthFunc(i.GREATER);break;case tu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=ve}},setLocked:function(ve){I=ve},setClear:function(ve){be!==ve&&(i.clearDepth(ve),be=ve)},reset:function(){I=!1,se=null,re=null,be=null}}}function o(){let I=!1,se=null,re=null,be=null,ve=null,qe=null,Ye=null,ut=null,St=null;return{setTest:function(je){I||(je?Pe(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(je){se!==je&&!I&&(i.stencilMask(je),se=je)},setFunc:function(je,bt,un){(re!==je||be!==bt||ve!==un)&&(i.stencilFunc(je,bt,un),re=je,be=bt,ve=un)},setOp:function(je,bt,un){(qe!==je||Ye!==bt||ut!==un)&&(i.stencilOp(je,bt,un),qe=je,Ye=bt,ut=un)},setLocked:function(je){I=je},setClear:function(je){St!==je&&(i.clearStencil(je),St=je)},reset:function(){I=!1,se=null,re=null,be=null,ve=null,qe=null,Ye=null,ut=null,St=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,d=new WeakMap,f={},m={},g=new WeakMap,x=[],p=null,u=!1,S=null,_=null,T=null,P=null,C=null,w=null,W=null,v=new Ue(0,0,0),E=0,O=!1,Y=null,ee=null,U=null,R=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=X>=1):Z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=X>=2);let ne=null,ue={},q=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),he=new mt().fromArray(q),ye=new mt().fromArray($);function _e(I,se,re,be){let ve=new Uint8Array(4),qe=i.createTexture();i.bindTexture(I,qe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<re;Ye++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(se,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(se+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return qe}let Ce={};Ce[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ce[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Pe(i.DEPTH_TEST),l.setFunc(ur),Ie(!1),b(el),Pe(i.CULL_FACE),me(kn);function Pe(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function Ee(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function He(I,se){return m[I]!==se?(i.bindFramebuffer(I,se),m[I]=se,n&&(I===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=se),I===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=se)),!0):!1}function F(I,se){let re=x,be=!1;if(I)if(re=g.get(se),re===void 0&&(re=[],g.set(se,re)),I.isWebGLMultipleRenderTargets){let ve=I.texture;if(re.length!==ve.length||re[0]!==i.COLOR_ATTACHMENT0){for(let qe=0,Ye=ve.length;qe<Ye;qe++)re[qe]=i.COLOR_ATTACHMENT0+qe;re.length=ve.length,be=!0}}else re[0]!==i.COLOR_ATTACHMENT0&&(re[0]=i.COLOR_ATTACHMENT0,be=!0);else re[0]!==i.BACK&&(re[0]=i.BACK,be=!0);be&&(t.isWebGL2?i.drawBuffers(re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(re))}function ht(I){return p!==I?(i.useProgram(I),p=I,!0):!1}let Se={[ii]:i.FUNC_ADD,[Nh]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};if(n)Se[sl]=i.MIN,Se[rl]=i.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(Se[sl]=I.MIN_EXT,Se[rl]=I.MAX_EXT)}let Ae={[Oh]:i.ZERO,[Fh]:i.ONE,[zh]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[Hh]:i.DST_COLOR,[Bh]:i.DST_ALPHA,[kh]:i.ONE_MINUS_SRC_COLOR,[za]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[Xh]:i.CONSTANT_COLOR,[qh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function me(I,se,re,be,ve,qe,Ye,ut,St,je){if(I===kn){u===!0&&(Ee(i.BLEND),u=!1);return}if(u===!1&&(Pe(i.BLEND),u=!0),I!==Uh){if(I!==S||je!==O){if((_!==ii||C!==ii)&&(i.blendEquation(i.FUNC_ADD),_=ii,C=ii),je)switch(I){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFunc(i.ONE,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,P=null,w=null,W=null,v.set(0,0,0),E=0,S=I,O=je}return}ve=ve||se,qe=qe||re,Ye=Ye||be,(se!==_||ve!==C)&&(i.blendEquationSeparate(Se[se],Se[ve]),_=se,C=ve),(re!==T||be!==P||qe!==w||Ye!==W)&&(i.blendFuncSeparate(Ae[re],Ae[be],Ae[qe],Ae[Ye]),T=re,P=be,w=qe,W=Ye),(ut.equals(v)===!1||St!==E)&&(i.blendColor(ut.r,ut.g,ut.b,St),v.copy(ut),E=St),S=I,O=!1}function $e(I,se){I.side===Gt?Ee(i.CULL_FACE):Pe(i.CULL_FACE);let re=I.side===It;se&&(re=!re),Ie(re),I.blending===Vi&&I.transparent===!1?me(kn):me(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),a.setMask(I.colorWrite);let be=I.stencilWrite;c.setTest(be),be&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),z(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(I){Y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),Y=I)}function b(I){I!==Ih?(Pe(i.CULL_FACE),I!==ee&&(I===el?i.cullFace(i.BACK):I===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),ee=I}function y(I){I!==U&&(B&&i.lineWidth(I),U=I)}function z(I,se,re){I?(Pe(i.POLYGON_OFFSET_FILL),(R!==se||N!==re)&&(i.polygonOffset(se,re),R=se,N=re)):Ee(i.POLYGON_OFFSET_FILL)}function te(I){I?Pe(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function K(I){I===void 0&&(I=i.TEXTURE0+V-1),ne!==I&&(i.activeTexture(I),ne=I)}function Q(I,se,re){re===void 0&&(ne===null?re=i.TEXTURE0+V-1:re=ne);let be=ue[re];be===void 0&&(be={type:void 0,texture:void 0},ue[re]=be),(be.type!==I||be.texture!==se)&&(ne!==re&&(i.activeTexture(re),ne=re),i.bindTexture(I,se||Ce[I]),be.type=I,be.texture=se)}function ge(){let I=ue[ne];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ne(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function A(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(I){he.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),he.copy(I))}function ke(I){ye.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function We(I,se){let re=d.get(se);re===void 0&&(re=new WeakMap,d.set(se,re));let be=re.get(I);be===void 0&&(be=i.getUniformBlockIndex(se,I.name),re.set(I,be))}function Fe(I,se){let be=d.get(se).get(I);h.get(se)!==be&&(i.uniformBlockBinding(se,be,I.__bindingPointIndex),h.set(se,be))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ne=null,ue={},m={},g=new WeakMap,x=[],p=null,u=!1,S=null,_=null,T=null,P=null,C=null,w=null,W=null,v=new Ue(0,0,0),E=0,O=!1,Y=null,ee=null,U=null,R=null,N=null,he.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Pe,disable:Ee,bindFramebuffer:He,drawBuffers:F,useProgram:ht,setBlending:me,setMaterial:$e,setFlipSided:Ie,setCullFace:b,setLineWidth:y,setPolygonOffset:z,setScissorTest:te,activeTexture:K,bindTexture:Q,unbindTexture:ge,compressedTexImage2D:ce,compressedTexImage3D:pe,texImage2D:oe,texImage3D:ie,updateUBOMapping:We,uniformBlockBinding:Fe,texStorage2D:A,texStorage3D:j,texSubImage2D:Te,texSubImage3D:Ne,compressedTexSubImage2D:J,compressedTexSubImage3D:Ge,scissor:xe,viewport:ke,reset:ae}}function Ig(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,y){return m?new OffscreenCanvas(b,y):yr("canvas")}function x(b,y,z,te){let K=1;if((b.width>te||b.height>te)&&(K=te/Math.max(b.width,b.height)),K<1||y===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let Q=y?xr:Math.floor,ge=Q(K*b.width),ce=Q(K*b.height);d===void 0&&(d=g(ge,ce));let pe=z?g(ge,ce):d;return pe.width=ge,pe.height=ce,pe.getContext("2d").drawImage(b,0,0,ge,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+ge+"x"+ce+")."),pe}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return Wa(b.width)&&Wa(b.height)}function u(b){return a?!1:b.wrapS!==tn||b.wrapT!==tn||b.minFilter!==wt&&b.minFilter!==Ht}function S(b,y){return b.generateMipmaps&&y&&b.minFilter!==wt&&b.minFilter!==Ht}function _(b){i.generateMipmap(b)}function T(b,y,z,te,K=!1){if(a===!1)return y;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Q=y;if(y===i.RED&&(z===i.FLOAT&&(Q=i.R32F),z===i.HALF_FLOAT&&(Q=i.R16F),z===i.UNSIGNED_BYTE&&(Q=i.R8)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.R8UI),z===i.UNSIGNED_SHORT&&(Q=i.R16UI),z===i.UNSIGNED_INT&&(Q=i.R32UI),z===i.BYTE&&(Q=i.R8I),z===i.SHORT&&(Q=i.R16I),z===i.INT&&(Q=i.R32I)),y===i.RG&&(z===i.FLOAT&&(Q=i.RG32F),z===i.HALF_FLOAT&&(Q=i.RG16F),z===i.UNSIGNED_BYTE&&(Q=i.RG8)),y===i.RGBA){let ge=K?pr:Ze.getTransfer(te);z===i.FLOAT&&(Q=i.RGBA32F),z===i.HALF_FLOAT&&(Q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Q=ge===Je?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function P(b,y,z){return S(b,z)===!0||b.isFramebufferTexture&&b.minFilter!==wt&&b.minFilter!==Ht?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function C(b){return b===wt||b===al||b===sa?i.NEAREST:i.LINEAR}function w(b){let y=b.target;y.removeEventListener("dispose",w),v(y),y.isVideoTexture&&h.delete(y)}function W(b){let y=b.target;y.removeEventListener("dispose",W),O(y)}function v(b){let y=n.get(b);if(y.__webglInit===void 0)return;let z=b.source,te=f.get(z);if(te){let K=te[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(b),Object.keys(te).length===0&&f.delete(z)}n.remove(b)}function E(b){let y=n.get(b);i.deleteTexture(y.__webglTexture);let z=b.source,te=f.get(z);delete te[y.__cacheKey],o.memory.textures--}function O(b){let y=b.texture,z=n.get(b),te=n.get(y);if(te.__webglTexture!==void 0&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(z.__webglFramebuffer[K]))for(let Q=0;Q<z.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(z.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(z.__webglFramebuffer[K]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[K])}else{if(Array.isArray(z.__webglFramebuffer))for(let K=0;K<z.__webglFramebuffer.length;K++)i.deleteFramebuffer(z.__webglFramebuffer[K]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let K=0;K<z.__webglColorRenderbuffer.length;K++)z.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[K]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let K=0,Q=y.length;K<Q;K++){let ge=n.get(y[K]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(y[K])}n.remove(y),n.remove(b)}let Y=0;function ee(){Y=0}function U(){let b=Y;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),Y+=1,b}function R(b){let y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function N(b,y){let z=n.get(b);if(b.isVideoTexture&&$e(b),b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){let te=b.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(z,b,y);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function V(b,y){let z=n.get(b);if(b.version>0&&z.__version!==b.version){he(z,b,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function B(b,y){let z=n.get(b);if(b.version>0&&z.__version!==b.version){he(z,b,y);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function X(b,y){let z=n.get(b);if(b.version>0&&z.__version!==b.version){ye(z,b,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let Z={[Va]:i.REPEAT,[tn]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},ne={[wt]:i.NEAREST,[al]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[hu]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},ue={[Su]:i.NEVER,[Ru]:i.ALWAYS,[bu]:i.LESS,[Bc]:i.LEQUAL,[Eu]:i.EQUAL,[Au]:i.GEQUAL,[Tu]:i.GREATER,[wu]:i.NOTEQUAL};function q(b,y,z){if(z?(i.texParameteri(b,i.TEXTURE_WRAP_S,Z[y.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Z[y.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Z[y.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ne[y.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ne[y.minFilter])):(i.texParameteri(b,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(b,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==tn||y.wrapT!==tn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,i.TEXTURE_MAG_FILTER,C(y.magFilter)),i.texParameteri(b,i.TEXTURE_MIN_FILTER,C(y.minFilter)),y.minFilter!==wt&&y.minFilter!==Ht&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ue[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let te=e.get("EXT_texture_filter_anisotropic");if(y.magFilter===wt||y.minFilter!==sa&&y.minFilter!==vs||y.type===zn&&e.has("OES_texture_float_linear")===!1||a===!1&&y.type===Ms&&e.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(b,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function $(b,y){let z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",w));let te=y.source,K=f.get(te);K===void 0&&(K={},f.set(te,K));let Q=R(y);if(Q!==b.__cacheKey){K[Q]===void 0&&(K[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),K[Q].usedTimes++;let ge=K[b.__cacheKey];ge!==void 0&&(K[b.__cacheKey].usedTimes--,ge.usedTimes===0&&E(y)),b.__cacheKey=Q,b.__webglTexture=K[Q].texture}return z}function he(b,y,z){let te=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=i.TEXTURE_3D);let K=$(b,y),Q=y.source;t.bindTexture(te,b.__webglTexture,i.TEXTURE0+z);let ge=n.get(Q);if(Q.version!==ge.__version||K===!0){t.activeTexture(i.TEXTURE0+z);let ce=Ze.getPrimaries(Ze.workingColorSpace),pe=y.colorSpace===Wt?null:Ze.getPrimaries(y.colorSpace),Te=y.colorSpace===Wt||ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ne=u(y)&&p(y.image)===!1,J=x(y.image,Ne,!1,s.maxTextureSize);J=Ie(y,J);let Ge=p(J)||a,A=r.convert(y.format,y.colorSpace),j=r.convert(y.type),oe=T(y.internalFormat,A,j,y.colorSpace,y.isVideoTexture);q(te,y,Ge);let ie,xe=y.mipmaps,ke=a&&y.isVideoTexture!==!0&&oe!==Fc,We=ge.__version===void 0||K===!0,Fe=P(y,J,Ge);if(y.isDepthTexture)oe=i.DEPTH_COMPONENT,a?y.type===zn?oe=i.DEPTH_COMPONENT32F:y.type===Fn?oe=i.DEPTH_COMPONENT24:y.type===ri?oe=i.DEPTH24_STENCIL8:oe=i.DEPTH_COMPONENT16:y.type===zn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===ai&&oe===i.DEPTH_COMPONENT&&y.type!==Co&&y.type!==Fn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Fn,j=r.convert(y.type)),y.format===qi&&oe===i.DEPTH_COMPONENT&&(oe=i.DEPTH_STENCIL,y.type!==ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=ri,j=r.convert(y.type))),We&&(ke?t.texStorage2D(i.TEXTURE_2D,1,oe,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,oe,J.width,J.height,0,A,j,null));else if(y.isDataTexture)if(xe.length>0&&Ge){ke&&We&&t.texStorage2D(i.TEXTURE_2D,Fe,oe,xe[0].width,xe[0].height);for(let ae=0,I=xe.length;ae<I;ae++)ie=xe[ae],ke?t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ie.width,ie.height,A,j,ie.data):t.texImage2D(i.TEXTURE_2D,ae,oe,ie.width,ie.height,0,A,j,ie.data);y.generateMipmaps=!1}else ke?(We&&t.texStorage2D(i.TEXTURE_2D,Fe,oe,J.width,J.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,J.width,J.height,A,j,J.data)):t.texImage2D(i.TEXTURE_2D,0,oe,J.width,J.height,0,A,j,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ke&&We&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,oe,xe[0].width,xe[0].height,J.depth);for(let ae=0,I=xe.length;ae<I;ae++)ie=xe[ae],y.format!==nn?A!==null?ke?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,ie.width,ie.height,J.depth,A,ie.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,oe,ie.width,ie.height,J.depth,0,ie.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,ie.width,ie.height,J.depth,A,j,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,oe,ie.width,ie.height,J.depth,0,A,j,ie.data)}else{ke&&We&&t.texStorage2D(i.TEXTURE_2D,Fe,oe,xe[0].width,xe[0].height);for(let ae=0,I=xe.length;ae<I;ae++)ie=xe[ae],y.format!==nn?A!==null?ke?t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,ie.width,ie.height,A,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,oe,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ie.width,ie.height,A,j,ie.data):t.texImage2D(i.TEXTURE_2D,ae,oe,ie.width,ie.height,0,A,j,ie.data)}else if(y.isDataArrayTexture)ke?(We&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,oe,J.width,J.height,J.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,A,j,J.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,J.width,J.height,J.depth,0,A,j,J.data);else if(y.isData3DTexture)ke?(We&&t.texStorage3D(i.TEXTURE_3D,Fe,oe,J.width,J.height,J.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,A,j,J.data)):t.texImage3D(i.TEXTURE_3D,0,oe,J.width,J.height,J.depth,0,A,j,J.data);else if(y.isFramebufferTexture){if(We)if(ke)t.texStorage2D(i.TEXTURE_2D,Fe,oe,J.width,J.height);else{let ae=J.width,I=J.height;for(let se=0;se<Fe;se++)t.texImage2D(i.TEXTURE_2D,se,oe,ae,I,0,A,j,null),ae>>=1,I>>=1}}else if(xe.length>0&&Ge){ke&&We&&t.texStorage2D(i.TEXTURE_2D,Fe,oe,xe[0].width,xe[0].height);for(let ae=0,I=xe.length;ae<I;ae++)ie=xe[ae],ke?t.texSubImage2D(i.TEXTURE_2D,ae,0,0,A,j,ie):t.texImage2D(i.TEXTURE_2D,ae,oe,A,j,ie);y.generateMipmaps=!1}else ke?(We&&t.texStorage2D(i.TEXTURE_2D,Fe,oe,J.width,J.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,A,j,J)):t.texImage2D(i.TEXTURE_2D,0,oe,A,j,J);S(y,Ge)&&_(te),ge.__version=Q.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function ye(b,y,z){if(y.image.length!==6)return;let te=$(b,y),K=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+z);let Q=n.get(K);if(K.version!==Q.__version||te===!0){t.activeTexture(i.TEXTURE0+z);let ge=Ze.getPrimaries(Ze.workingColorSpace),ce=y.colorSpace===Wt?null:Ze.getPrimaries(y.colorSpace),pe=y.colorSpace===Wt||ge===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Te=y.isCompressedTexture||y.image[0].isCompressedTexture,Ne=y.image[0]&&y.image[0].isDataTexture,J=[];for(let ae=0;ae<6;ae++)!Te&&!Ne?J[ae]=x(y.image[ae],!1,!0,s.maxCubemapSize):J[ae]=Ne?y.image[ae].image:y.image[ae],J[ae]=Ie(y,J[ae]);let Ge=J[0],A=p(Ge)||a,j=r.convert(y.format,y.colorSpace),oe=r.convert(y.type),ie=T(y.internalFormat,j,oe,y.colorSpace),xe=a&&y.isVideoTexture!==!0,ke=Q.__version===void 0||te===!0,We=P(y,Ge,A);q(i.TEXTURE_CUBE_MAP,y,A);let Fe;if(Te){xe&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ie,Ge.width,Ge.height);for(let ae=0;ae<6;ae++){Fe=J[ae].mipmaps;for(let I=0;I<Fe.length;I++){let se=Fe[I];y.format!==nn?j!==null?xe?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,I,0,0,se.width,se.height,j,se.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,I,ie,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,I,0,0,se.width,se.height,j,oe,se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,I,ie,se.width,se.height,0,j,oe,se.data)}}}else{Fe=y.mipmaps,xe&&ke&&(Fe.length>0&&We++,t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ie,J[0].width,J[0].height));for(let ae=0;ae<6;ae++)if(Ne){xe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,J[ae].width,J[ae].height,j,oe,J[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ie,J[ae].width,J[ae].height,0,j,oe,J[ae].data);for(let I=0;I<Fe.length;I++){let re=Fe[I].image[ae].image;xe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,I+1,0,0,re.width,re.height,j,oe,re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,I+1,ie,re.width,re.height,0,j,oe,re.data)}}else{xe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,j,oe,J[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ie,j,oe,J[ae]);for(let I=0;I<Fe.length;I++){let se=Fe[I];xe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,I+1,0,0,j,oe,se.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,I+1,ie,j,oe,se.image[ae])}}}S(y,A)&&_(i.TEXTURE_CUBE_MAP),Q.__version=K.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function _e(b,y,z,te,K,Q){let ge=r.convert(z.format,z.colorSpace),ce=r.convert(z.type),pe=T(z.internalFormat,ge,ce,z.colorSpace);if(!n.get(y).__hasExternalTextures){let Ne=Math.max(1,y.width>>Q),J=Math.max(1,y.height>>Q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,Q,pe,Ne,J,y.depth,0,ge,ce,null):t.texImage2D(K,Q,pe,Ne,J,0,ge,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),me(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,K,n.get(z).__webglTexture,0,Ae(y)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,K,n.get(z).__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(b,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,b),y.depthBuffer&&!y.stencilBuffer){let te=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(z||me(y)){let K=y.depthTexture;K&&K.isDepthTexture&&(K.type===zn?te=i.DEPTH_COMPONENT32F:K.type===Fn&&(te=i.DEPTH_COMPONENT24));let Q=Ae(y);me(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,te,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,te,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,te,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b)}else if(y.depthBuffer&&y.stencilBuffer){let te=Ae(y);z&&me(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,i.DEPTH24_STENCIL8,y.width,y.height):me(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,b)}else{let te=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let K=0;K<te.length;K++){let Q=te[K],ge=r.convert(Q.format,Q.colorSpace),ce=r.convert(Q.type),pe=T(Q.internalFormat,ge,ce,Q.colorSpace),Te=Ae(y);z&&me(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,pe,y.width,y.height):me(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,pe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,pe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(b,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),N(y.depthTexture,0);let te=n.get(y.depthTexture).__webglTexture,K=Ae(y);if(y.depthTexture.format===ai)me(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(y.depthTexture.format===qi)me(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ee(b){let y=n.get(b),z=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Pe(y.__webglFramebuffer,b)}else if(z){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]=i.createRenderbuffer(),Ce(y.__webglDepthbuffer[te],b,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),Ce(y.__webglDepthbuffer,b,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(b,y,z){let te=n.get(b);y!==void 0&&_e(te.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ee(b)}function F(b){let y=b.texture,z=n.get(b),te=n.get(y);b.addEventListener("dispose",W),b.isWebGLMultipleRenderTargets!==!0&&(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=y.version,o.memory.textures++);let K=b.isWebGLCubeRenderTarget===!0,Q=b.isWebGLMultipleRenderTargets===!0,ge=p(b)||a;if(K){z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(a&&y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[ce]=[];for(let pe=0;pe<y.mipmaps.length;pe++)z.__webglFramebuffer[ce][pe]=i.createFramebuffer()}else z.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)z.__webglFramebuffer[ce]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Q)if(s.drawBuffers){let ce=b.texture;for(let pe=0,Te=ce.length;pe<Te;pe++){let Ne=n.get(ce[pe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&me(b)===!1){let ce=Q?y:[y];z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pe=0;pe<ce.length;pe++){let Te=ce[pe];z.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[pe]);let Ne=r.convert(Te.format,Te.colorSpace),J=r.convert(Te.type),Ge=T(Te.internalFormat,Ne,J,Te.colorSpace,b.isXRRenderTarget===!0),A=Ae(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,A,Ge,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,z.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(z.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),q(i.TEXTURE_CUBE_MAP,y,ge);for(let ce=0;ce<6;ce++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)_e(z.__webglFramebuffer[ce][pe],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else _e(z.__webglFramebuffer[ce],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);S(y,ge)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let ce=b.texture;for(let pe=0,Te=ce.length;pe<Te;pe++){let Ne=ce[pe],J=n.get(Ne);t.bindTexture(i.TEXTURE_2D,J.__webglTexture),q(i.TEXTURE_2D,Ne,ge),_e(z.__webglFramebuffer,b,Ne,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),S(Ne,ge)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?ce=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ce,te.__webglTexture),q(ce,y,ge),a&&y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)_e(z.__webglFramebuffer[pe],b,y,i.COLOR_ATTACHMENT0,ce,pe);else _e(z.__webglFramebuffer,b,y,i.COLOR_ATTACHMENT0,ce,0);S(y,ge)&&_(ce),t.unbindTexture()}b.depthBuffer&&Ee(b)}function ht(b){let y=p(b)||a,z=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let te=0,K=z.length;te<K;te++){let Q=z[te];if(S(Q,y)){let ge=b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ce=n.get(Q).__webglTexture;t.bindTexture(ge,ce),_(ge),t.unbindTexture()}}}function Se(b){if(a&&b.samples>0&&me(b)===!1){let y=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],z=b.width,te=b.height,K=i.COLOR_BUFFER_BIT,Q=[],ge=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(b),pe=b.isWebGLMultipleRenderTargets===!0;if(pe)for(let Te=0;Te<y.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<y.length;Te++){Q.push(i.COLOR_ATTACHMENT0+Te),b.depthBuffer&&Q.push(ge);let Ne=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(Ne===!1&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),pe&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]),Ne===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ge]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ge])),pe){let J=n.get(y[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,z,te,0,0,z,te,K,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Te=0;Te<y.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]);let Ne=n.get(y[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function Ae(b){return Math.min(s.maxSamples,b.samples)}function me(b){let y=n.get(b);return a&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function $e(b){let y=o.render.frame;h.get(b)!==y&&(h.set(b,y),b.update())}function Ie(b,y){let z=b.colorSpace,te=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Ga||z!==En&&z!==Wt&&(Ze.getTransfer(z)===Je?a===!1?e.has("EXT_sRGB")===!0&&te===nn?(b.format=Ga,b.minFilter=Ht,b.generateMipmaps=!1):y=vr.sRGBToLinear(y):(te!==nn||K!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}this.allocateTextureUnit=U,this.resetTextureUnits=ee,this.setTexture2D=N,this.setTexture2DArray=V,this.setTexture3D=B,this.setTextureCube=X,this.rebindTextures=He,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=me}function Lg(i,e,t){let n=t.isWebGL2;function s(r,o=Wt){let a,l=Ze.getTransfer(o);if(r===Vn)return i.UNSIGNED_BYTE;if(r===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===uu)return i.BYTE;if(r===du)return i.SHORT;if(r===Co)return i.UNSIGNED_SHORT;if(r===Ic)return i.INT;if(r===Fn)return i.UNSIGNED_INT;if(r===zn)return i.FLOAT;if(r===Ms)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===fu)return i.ALPHA;if(r===nn)return i.RGBA;if(r===pu)return i.LUMINANCE;if(r===mu)return i.LUMINANCE_ALPHA;if(r===ai)return i.DEPTH_COMPONENT;if(r===qi)return i.DEPTH_STENCIL;if(r===Ga)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===gu)return i.RED;if(r===Nc)return i.RED_INTEGER;if(r===_u)return i.RG;if(r===Dc)return i.RG_INTEGER;if(r===Oc)return i.RGBA_INTEGER;if(r===ra||r===aa||r===oa||r===la)if(l===Je)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ra)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ra)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===aa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===oa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===la)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ol||r===ll||r===cl||r===hl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ol)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ll)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===cl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ul||r===dl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===ul)return l===Je?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===dl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===fl||r===pl||r===ml||r===gl||r===_l||r===xl||r===yl||r===vl||r===Ml||r===Sl||r===bl||r===El||r===Tl||r===wl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===fl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===pl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ml)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===gl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===_l)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===xl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===yl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===vl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ml)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Sl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===El)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Tl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wl)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ca||r===Al||r===Rl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===ca)return l===Je?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Al)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Rl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===xu||r===Cl||r===Pl||r===Il)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===ca)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Cl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Il)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ri?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var io=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ft=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),u=this._getHandJoint(c,x);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},so=class extends fn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,g=null,x=t.getContextAttributes(),p=null,u=null,S=[],_=[],T=new fe,P=null,C=new At;C.layers.enable(1),C.viewport=new mt;let w=new At;w.layers.enable(2),w.viewport=new mt;let W=[C,w],v=new io;v.layers.enable(1),v.layers.enable(2);let E=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=S[q];return $===void 0&&($=new _s,S[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=S[q];return $===void 0&&($=new _s,S[q]=$),$.getGripSpace()},this.getHand=function(q){let $=S[q];return $===void 0&&($=new _s,S[q]=$),$.getHandSpace()};function Y(q){let $=_.indexOf(q.inputSource);if($===-1)return;let he=S[$];he!==void 0&&(he.update(q.inputSource,q.frame,c||o),he.dispatchEvent({type:q.type,data:q.inputSource}))}function ee(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",U);for(let q=0;q<S.length;q++){let $=_[q];$!==null&&(_[q]=null,S[q].disconnect($))}E=null,O=null,e.setRenderTarget(p),m=null,f=null,d=null,s=null,u=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new Tn(m.framebufferWidth,m.framebufferHeight,{format:nn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let $=null,he=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=x.stencil?qi:ai,he=x.stencil?ri:Fn);let _e={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),u=new Tn(f.textureWidth,f.textureHeight,{format:nn,type:Vn,depthTexture:new Pr(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ce=e.properties.get(u);Ce.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(q){for(let $=0;$<q.removed.length;$++){let he=q.removed[$],ye=_.indexOf(he);ye>=0&&(_[ye]=null,S[ye].disconnect(he))}for(let $=0;$<q.added.length;$++){let he=q.added[$],ye=_.indexOf(he);if(ye===-1){for(let Ce=0;Ce<S.length;Ce++)if(Ce>=_.length){_.push(he),ye=Ce;break}else if(_[Ce]===null){_[Ce]=he,ye=Ce;break}if(ye===-1)break}let _e=S[ye];_e&&_e.connect(he)}}let R=new L,N=new L;function V(q,$,he){R.setFromMatrixPosition($.matrixWorld),N.setFromMatrixPosition(he.matrixWorld);let ye=R.distanceTo(N),_e=$.projectionMatrix.elements,Ce=he.projectionMatrix.elements,Pe=_e[14]/(_e[10]-1),Ee=_e[14]/(_e[10]+1),He=(_e[9]+1)/_e[5],F=(_e[9]-1)/_e[5],ht=(_e[8]-1)/_e[0],Se=(Ce[8]+1)/Ce[0],Ae=Pe*ht,me=Pe*Se,$e=ye/(-ht+Se),Ie=$e*-ht;$.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ie),q.translateZ($e),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let b=Pe+$e,y=Ee+$e,z=Ae-Ie,te=me+(ye-Ie),K=He*Ee/y*b,Q=F*Ee/y*b;q.projectionMatrix.makePerspective(z,te,K,Q,b,y),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function B(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;v.near=w.near=C.near=q.near,v.far=w.far=C.far=q.far,(E!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,O=v.far);let $=q.parent,he=v.cameras;B(v,$);for(let ye=0;ye<he.length;ye++)B(he[ye],$);he.length===2?V(v,C,w):v.projectionMatrix.copy(C.projectionMatrix),X(q,v,$)};function X(q,$,he){he===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(he.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ss*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)};let Z=null;function ne(q,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let he=h.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let ye=!1;he.length!==v.cameras.length&&(v.cameras.length=0,ye=!0);for(let _e=0;_e<he.length;_e++){let Ce=he[_e],Pe=null;if(m!==null)Pe=m.getViewport(Ce);else{let He=d.getViewSubImage(f,Ce);Pe=He.viewport,_e===0&&(e.setRenderTargetTextures(u,He.colorTexture,f.ignoreDepthValues?void 0:He.depthStencilTexture),e.setRenderTarget(u))}let Ee=W[_e];Ee===void 0&&(Ee=new At,Ee.layers.enable(_e),Ee.viewport=new mt,W[_e]=Ee),Ee.matrix.fromArray(Ce.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Ce.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),_e===0&&(v.matrix.copy(Ee.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ye===!0&&v.cameras.push(Ee)}}for(let he=0;he<S.length;he++){let ye=_[he],_e=S[he];ye!==null&&_e!==void 0&&_e.update(ye,$,c||o)}Z&&Z(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let ue=new Xc;ue.setAnimationLoop(ne),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}};function Ng(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Wc(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,S,_,T){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,T)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),x(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,S,_):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===It&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===It&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let S=e.get(u).envMap;if(S&&(p.envMap.value=S,p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*_,t(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,S,_){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*S,p.scale.value=_*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),e.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,S){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===It&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function x(p,u){let S=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dg(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,_){let T=_.program;n.uniformBlockBinding(S,T)}function c(S,_){let T=s[S.id];T===void 0&&(g(S),T=h(S),s[S.id]=T,S.addEventListener("dispose",p));let P=_.program;n.updateUBOMapping(S,P);let C=e.render.frame;r[S.id]!==C&&(f(S),r[S.id]=C)}function h(S){let _=d();S.__bindingPointIndex=_;let T=i.createBuffer(),P=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,T),T}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let _=s[S.id],T=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,w=T.length;C<w;C++){let W=Array.isArray(T[C])?T[C]:[T[C]];for(let v=0,E=W.length;v<E;v++){let O=W[v];if(m(O,C,v,P)===!0){let Y=O.__offset,ee=Array.isArray(O.value)?O.value:[O.value],U=0;for(let R=0;R<ee.length;R++){let N=ee[R],V=x(N);typeof N=="number"||typeof N=="boolean"?(O.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,Y+U,O.__data)):N.isMatrix3?(O.__data[0]=N.elements[0],O.__data[1]=N.elements[1],O.__data[2]=N.elements[2],O.__data[3]=0,O.__data[4]=N.elements[3],O.__data[5]=N.elements[4],O.__data[6]=N.elements[5],O.__data[7]=0,O.__data[8]=N.elements[6],O.__data[9]=N.elements[7],O.__data[10]=N.elements[8],O.__data[11]=0):(N.toArray(O.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,_,T,P){let C=S.value,w=_+"_"+T;if(P[w]===void 0)return typeof C=="number"||typeof C=="boolean"?P[w]=C:P[w]=C.clone(),!0;{let W=P[w];if(typeof C=="number"||typeof C=="boolean"){if(W!==C)return P[w]=C,!0}else if(W.equals(C)===!1)return W.copy(C),!0}return!1}function g(S){let _=S.uniforms,T=0,P=16;for(let w=0,W=_.length;w<W;w++){let v=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,O=v.length;E<O;E++){let Y=v[E],ee=Array.isArray(Y.value)?Y.value:[Y.value];for(let U=0,R=ee.length;U<R;U++){let N=ee[U],V=x(N),B=T%P;B!==0&&P-B<V.boundary&&(T+=P-B),Y.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=T,T+=V.storage}}}let C=T%P;return C>0&&(T+=P-C),S.__size=T,S.__cache={},this}function x(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function p(S){let _=S.target;_.removeEventListener("dispose",p);let T=o.indexOf(_.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Ts=class{constructor(e={}){let{canvas:t=Gu(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,u=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rt,this._useLegacyLights=!1,this.toneMapping=Bn,this.toneMappingExposure=1;let _=this,T=!1,P=0,C=0,w=null,W=-1,v=null,E=new mt,O=new mt,Y=null,ee=new Ue(0),U=0,R=t.width,N=t.height,V=1,B=null,X=null,Z=new mt(0,0,R,N),ne=new mt(0,0,R,N),ue=!1,q=new Es,$=!1,he=!1,ye=null,_e=new nt,Ce=new fe,Pe=new L,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function He(){return w===null?V:1}let F=n;function ht(M,D){for(let H=0;H<M.length;H++){let G=M[H],k=t.getContext(G,D);if(k!==null)return k}return null}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ao}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",se,!1),F===null){let D=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&D.shift(),F=ht(D,M),F===null)throw ht(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Se,Ae,me,$e,Ie,b,y,z,te,K,Q,ge,ce,pe,Te,Ne,J,Ge,A,j,oe,ie,xe,ke;function We(){Se=new em(F),Ae=new Zp(F,Se,e),Se.init(Ae),ie=new Lg(F,Se,Ae),me=new Pg(F,Se,Ae),$e=new im(F),Ie=new xg,b=new Ig(F,Se,me,Ie,Ae,ie,$e),y=new $p(_),z=new Qp(_),te=new hd(F,Ae),xe=new qp(F,Se,te,Ae),K=new tm(F,te,$e,xe),Q=new om(F,K,te,$e),A=new am(F,Ae,b),Ne=new jp(Ie),ge=new _g(_,y,z,Se,Ae,xe,Ne),ce=new Ng(_,Ie),pe=new vg,Te=new wg(Se,Ae),Ge=new Xp(_,y,z,me,Q,f,l),J=new Cg(_,Q,Ae),ke=new Dg(F,$e,Ae,me),j=new Yp(F,Se,$e,Ae),oe=new nm(F,Se,$e,Ae),$e.programs=ge.programs,_.capabilities=Ae,_.extensions=Se,_.properties=Ie,_.renderLists=pe,_.shadowMap=J,_.state=me,_.info=$e}We();let Fe=new so(_,F);this.xr=Fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=Se.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Se.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(M){M!==void 0&&(V=M,this.setSize(R,N,!1))},this.getSize=function(M){return M.set(R,N)},this.setSize=function(M,D,H=!0){if(Fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=M,N=D,t.width=Math.floor(M*V),t.height=Math.floor(D*V),H===!0&&(t.style.width=M+"px",t.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(R*V,N*V).floor()},this.setDrawingBufferSize=function(M,D,H){R=M,N=D,V=H,t.width=Math.floor(M*H),t.height=Math.floor(D*H),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(E)},this.getViewport=function(M){return M.copy(Z)},this.setViewport=function(M,D,H,G){M.isVector4?Z.set(M.x,M.y,M.z,M.w):Z.set(M,D,H,G),me.viewport(E.copy(Z).multiplyScalar(V).floor())},this.getScissor=function(M){return M.copy(ne)},this.setScissor=function(M,D,H,G){M.isVector4?ne.set(M.x,M.y,M.z,M.w):ne.set(M,D,H,G),me.scissor(O.copy(ne).multiplyScalar(V).floor())},this.getScissorTest=function(){return ue},this.setScissorTest=function(M){me.setScissorTest(ue=M)},this.setOpaqueSort=function(M){B=M},this.setTransparentSort=function(M){X=M},this.getClearColor=function(M){return M.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(M=!0,D=!0,H=!0){let G=0;if(M){let k=!1;if(w!==null){let de=w.texture.format;k=de===Oc||de===Dc||de===Nc}if(k){let de=w.texture.type,Me=de===Vn||de===Fn||de===Co||de===ri||de===Lc||de===Uc,we=Ge.getClearColor(),Re=Ge.getClearAlpha(),ze=we.r,Le=we.g,De=we.b;Me?(m[0]=ze,m[1]=Le,m[2]=De,m[3]=Re,F.clearBufferuiv(F.COLOR,0,m)):(g[0]=ze,g[1]=Le,g[2]=De,g[3]=Re,F.clearBufferiv(F.COLOR,0,g))}else G|=F.COLOR_BUFFER_BIT}D&&(G|=F.DEPTH_BUFFER_BIT),H&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",se,!1),pe.dispose(),Te.dispose(),Ie.dispose(),y.dispose(),z.dispose(),Q.dispose(),xe.dispose(),ke.dispose(),ge.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",St),Fe.removeEventListener("sessionend",je),ye&&(ye.dispose(),ye=null),bt.stop()};function ae(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let M=$e.autoReset,D=J.enabled,H=J.autoUpdate,G=J.needsUpdate,k=J.type;We(),$e.autoReset=M,J.enabled=D,J.autoUpdate=H,J.needsUpdate=G,J.type=k}function se(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function re(M){let D=M.target;D.removeEventListener("dispose",re),be(D)}function be(M){ve(M),Ie.remove(M)}function ve(M){let D=Ie.get(M).programs;D!==void 0&&(D.forEach(function(H){ge.releaseProgram(H)}),M.isShaderMaterial&&ge.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,H,G,k,de){D===null&&(D=Ee);let Me=k.isMesh&&k.matrixWorld.determinant()<0,we=Ah(M,D,H,G,k);me.setMaterial(G,Me);let Re=H.index,ze=1;if(G.wireframe===!0){if(Re=K.getWireframeAttribute(H),Re===void 0)return;ze=2}let Le=H.drawRange,De=H.attributes.position,it=Le.start*ze,Nt=(Le.start+Le.count)*ze;de!==null&&(it=Math.max(it,de.start*ze),Nt=Math.min(Nt,(de.start+de.count)*ze)),Re!==null?(it=Math.max(it,0),Nt=Math.min(Nt,Re.count)):De!=null&&(it=Math.max(it,0),Nt=Math.min(Nt,De.count));let dt=Nt-it;if(dt<0||dt===1/0)return;xe.setup(k,G,we,H,Re);let gn,et=j;if(Re!==null&&(gn=te.get(Re),et=oe,et.setIndex(gn)),k.isMesh)G.wireframe===!0?(me.setLineWidth(G.wireframeLinewidth*He()),et.setMode(F.LINES)):et.setMode(F.TRIANGLES);else if(k.isLine){let Be=G.linewidth;Be===void 0&&(Be=1),me.setLineWidth(Be*He()),k.isLineSegments?et.setMode(F.LINES):k.isLineLoop?et.setMode(F.LINE_LOOP):et.setMode(F.LINE_STRIP)}else k.isPoints?et.setMode(F.POINTS):k.isSprite&&et.setMode(F.TRIANGLES);if(k.isBatchedMesh)et.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)et.renderInstances(it,dt,k.count);else if(H.isInstancedBufferGeometry){let Be=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ea=Math.min(H.instanceCount,Be);et.renderInstances(it,dt,ea)}else et.render(it,dt)};function qe(M,D,H){M.transparent===!0&&M.side===Gt&&M.forceSinglePass===!1?(M.side=It,M.needsUpdate=!0,ks(M,D,H),M.side=Hn,M.needsUpdate=!0,ks(M,D,H),M.side=Gt):ks(M,D,H)}this.compile=function(M,D,H=null){H===null&&(H=M),p=Te.get(H),p.init(),S.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),M!==H&&M.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights(_._useLegacyLights);let G=new Set;return M.traverse(function(k){let de=k.material;if(de)if(Array.isArray(de))for(let Me=0;Me<de.length;Me++){let we=de[Me];qe(we,H,k),G.add(we)}else qe(de,H,k),G.add(de)}),S.pop(),p=null,G},this.compileAsync=function(M,D,H=null){let G=this.compile(M,D,H);return new Promise(k=>{function de(){if(G.forEach(function(Me){Ie.get(Me).currentProgram.isReady()&&G.delete(Me)}),G.size===0){k(M);return}setTimeout(de,10)}Se.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Ye=null;function ut(M){Ye&&Ye(M)}function St(){bt.stop()}function je(){bt.start()}let bt=new Xc;bt.setAnimationLoop(ut),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(M){Ye=M,Fe.setAnimationLoop(M),M===null?bt.stop():bt.start()},Fe.addEventListener("sessionstart",St),Fe.addEventListener("sessionend",je),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(D),D=Fe.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,D,w),p=Te.get(M,S.length),p.init(),S.push(p),_e.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q.setFromProjectionMatrix(_e),he=this.localClippingEnabled,$=Ne.init(this.clippingPlanes,he),x=pe.get(M,u.length),x.init(),u.push(x),un(M,D,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(B,X),this.info.render.frame++,$===!0&&Ne.beginShadows();let H=p.state.shadowsArray;if(J.render(H,M,D),$===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ge.render(x,M),p.setupLights(_._useLegacyLights),D.isArrayCamera){let G=D.cameras;for(let k=0,de=G.length;k<de;k++){let Me=G[k];Zo(x,M,Me,Me.viewport)}}else Zo(x,M,D);w!==null&&(b.updateMultisampleRenderTarget(w),b.updateRenderTargetMipmap(w)),M.isScene===!0&&M.onAfterRender(_,M,D),xe.resetDefaultState(),W=-1,v=null,S.pop(),S.length>0?p=S[S.length-1]:p=null,u.pop(),u.length>0?x=u[u.length-1]:x=null};function un(M,D,H,G){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||q.intersectsSprite(M)){G&&Pe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(_e);let Me=Q.update(M),we=M.material;we.visible&&x.push(M,Me,we,H,Pe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||q.intersectsObject(M))){let Me=Q.update(M),we=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pe.copy(M.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Pe.copy(Me.boundingSphere.center)),Pe.applyMatrix4(M.matrixWorld).applyMatrix4(_e)),Array.isArray(we)){let Re=Me.groups;for(let ze=0,Le=Re.length;ze<Le;ze++){let De=Re[ze],it=we[De.materialIndex];it&&it.visible&&x.push(M,Me,it,H,Pe.z,De)}}else we.visible&&x.push(M,Me,we,H,Pe.z,null)}}let de=M.children;for(let Me=0,we=de.length;Me<we;Me++)un(de[Me],D,H,G)}function Zo(M,D,H,G){let k=M.opaque,de=M.transmissive,Me=M.transparent;p.setupLightsView(H),$===!0&&Ne.setGlobalState(_.clippingPlanes,H),de.length>0&&wh(k,de,D,H),G&&me.viewport(E.copy(G)),k.length>0&&zs(k,D,H),de.length>0&&zs(de,D,H),Me.length>0&&zs(Me,D,H),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function wh(M,D,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;let de=Ae.isWebGL2;ye===null&&(ye=new Tn(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")?Ms:Vn,minFilter:vs,samples:de?4:0})),_.getDrawingBufferSize(Ce),de?ye.setSize(Ce.x,Ce.y):ye.setSize(xr(Ce.x),xr(Ce.y));let Me=_.getRenderTarget();_.setRenderTarget(ye),_.getClearColor(ee),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let we=_.toneMapping;_.toneMapping=Bn,zs(M,H,G),b.updateMultisampleRenderTarget(ye),b.updateRenderTargetMipmap(ye);let Re=!1;for(let ze=0,Le=D.length;ze<Le;ze++){let De=D[ze],it=De.object,Nt=De.geometry,dt=De.material,gn=De.group;if(dt.side===Gt&&it.layers.test(G.layers)){let et=dt.side;dt.side=It,dt.needsUpdate=!0,jo(it,H,G,Nt,dt,gn),dt.side=et,dt.needsUpdate=!0,Re=!0}}Re===!0&&(b.updateMultisampleRenderTarget(ye),b.updateRenderTargetMipmap(ye)),_.setRenderTarget(Me),_.setClearColor(ee,U),_.toneMapping=we}function zs(M,D,H){let G=D.isScene===!0?D.overrideMaterial:null;for(let k=0,de=M.length;k<de;k++){let Me=M[k],we=Me.object,Re=Me.geometry,ze=G===null?Me.material:G,Le=Me.group;we.layers.test(H.layers)&&jo(we,D,H,Re,ze,Le)}}function jo(M,D,H,G,k,de){M.onBeforeRender(_,D,H,G,k,de),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(_,D,H,G,M,de),k.transparent===!0&&k.side===Gt&&k.forceSinglePass===!1?(k.side=It,k.needsUpdate=!0,_.renderBufferDirect(H,D,G,k,M,de),k.side=Hn,k.needsUpdate=!0,_.renderBufferDirect(H,D,G,k,M,de),k.side=Gt):_.renderBufferDirect(H,D,G,k,M,de),M.onAfterRender(_,D,H,G,k,de)}function ks(M,D,H){D.isScene!==!0&&(D=Ee);let G=Ie.get(M),k=p.state.lights,de=p.state.shadowsArray,Me=k.state.version,we=ge.getParameters(M,k.state,de,D,H),Re=ge.getProgramCacheKey(we),ze=G.programs;G.environment=M.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(M.isMeshStandardMaterial?z:y).get(M.envMap||G.environment),ze===void 0&&(M.addEventListener("dispose",re),ze=new Map,G.programs=ze);let Le=ze.get(Re);if(Le!==void 0){if(G.currentProgram===Le&&G.lightsStateVersion===Me)return Jo(M,we),Le}else we.uniforms=ge.getUniforms(M),M.onBuild(H,we,_),M.onBeforeCompile(we,_),Le=ge.acquireProgram(we,Re),ze.set(Re,Le),G.uniforms=we.uniforms;let De=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(De.clippingPlanes=Ne.uniform),Jo(M,we),G.needsLights=Ch(M),G.lightsStateVersion=Me,G.needsLights&&(De.ambientLightColor.value=k.state.ambient,De.lightProbe.value=k.state.probe,De.directionalLights.value=k.state.directional,De.directionalLightShadows.value=k.state.directionalShadow,De.spotLights.value=k.state.spot,De.spotLightShadows.value=k.state.spotShadow,De.rectAreaLights.value=k.state.rectArea,De.ltc_1.value=k.state.rectAreaLTC1,De.ltc_2.value=k.state.rectAreaLTC2,De.pointLights.value=k.state.point,De.pointLightShadows.value=k.state.pointShadow,De.hemisphereLights.value=k.state.hemi,De.directionalShadowMap.value=k.state.directionalShadowMap,De.directionalShadowMatrix.value=k.state.directionalShadowMatrix,De.spotShadowMap.value=k.state.spotShadowMap,De.spotLightMatrix.value=k.state.spotLightMatrix,De.spotLightMap.value=k.state.spotLightMap,De.pointShadowMap.value=k.state.pointShadowMap,De.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Le,G.uniformsList=null,Le}function $o(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Gi.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Jo(M,D){let H=Ie.get(M);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Ah(M,D,H,G,k){D.isScene!==!0&&(D=Ee),b.resetTextureUnits();let de=D.fog,Me=G.isMeshStandardMaterial?D.environment:null,we=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:En,Re=(G.isMeshStandardMaterial?z:y).get(G.envMap||Me),ze=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Le=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),De=!!H.morphAttributes.position,it=!!H.morphAttributes.normal,Nt=!!H.morphAttributes.color,dt=Bn;G.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(dt=_.toneMapping);let gn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=gn!==void 0?gn.length:0,Be=Ie.get(G),ea=p.state.lights;if($===!0&&(he===!0||M!==v)){let Bt=M===v&&G.id===W;Ne.setState(G,M,Bt)}let tt=!1;G.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==ea.state.version||Be.outputColorSpace!==we||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||Be.envMap!==Re||G.fog===!0&&Be.fog!==de||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Ne.numPlanes||Be.numIntersection!==Ne.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==Le||Be.morphTargets!==De||Be.morphNormals!==it||Be.morphColors!==Nt||Be.toneMapping!==dt||Ae.isWebGL2===!0&&Be.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Be.__version=G.version);let $n=Be.currentProgram;tt===!0&&($n=ks(G,D,k));let Ko=!1,os=!1,ta=!1,_t=$n.getUniforms(),Jn=Be.uniforms;if(me.useProgram($n.program)&&(Ko=!0,os=!0,ta=!0),G.id!==W&&(W=G.id,os=!0),Ko||v!==M){_t.setValue(F,"projectionMatrix",M.projectionMatrix),_t.setValue(F,"viewMatrix",M.matrixWorldInverse);let Bt=_t.map.cameraPosition;Bt!==void 0&&Bt.setValue(F,Pe.setFromMatrixPosition(M.matrixWorld)),Ae.logarithmicDepthBuffer&&_t.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_t.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,os=!0,ta=!0)}if(k.isSkinnedMesh){_t.setOptional(F,k,"bindMatrix"),_t.setOptional(F,k,"bindMatrixInverse");let Bt=k.skeleton;Bt&&(Ae.floatVertexTextures?(Bt.boneTexture===null&&Bt.computeBoneTexture(),_t.setValue(F,"boneTexture",Bt.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(_t.setOptional(F,k,"batchingTexture"),_t.setValue(F,"batchingTexture",k._matricesTexture,b));let na=H.morphAttributes;if((na.position!==void 0||na.normal!==void 0||na.color!==void 0&&Ae.isWebGL2===!0)&&A.update(k,H,$n),(os||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,_t.setValue(F,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Jn.envMap.value=Re,Jn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),os&&(_t.setValue(F,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&Rh(Jn,ta),de&&G.fog===!0&&ce.refreshFogUniforms(Jn,de),ce.refreshMaterialUniforms(Jn,G,V,N,ye),Gi.upload(F,$o(Be),Jn,b)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Gi.upload(F,$o(Be),Jn,b),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_t.setValue(F,"center",k.center),_t.setValue(F,"modelViewMatrix",k.modelViewMatrix),_t.setValue(F,"normalMatrix",k.normalMatrix),_t.setValue(F,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Bt=G.uniformsGroups;for(let ia=0,Ph=Bt.length;ia<Ph;ia++)if(Ae.isWebGL2){let Qo=Bt[ia];ke.update(Qo,$n),ke.bind(Qo,$n)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return $n}function Rh(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Ch(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(M,D,H){Ie.get(M.texture).__webglTexture=D,Ie.get(M.depthTexture).__webglTexture=H;let G=Ie.get(M);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,D){let H=Ie.get(M);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,H=0){w=M,P=D,C=H;let G=!0,k=null,de=!1,Me=!1;if(M){let Re=Ie.get(M);Re.__useDefaultFramebuffer!==void 0?(me.bindFramebuffer(F.FRAMEBUFFER,null),G=!1):Re.__webglFramebuffer===void 0?b.setupRenderTarget(M):Re.__hasExternalTextures&&b.rebindTextures(M,Ie.get(M.texture).__webglTexture,Ie.get(M.depthTexture).__webglTexture);let ze=M.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Me=!0);let Le=Ie.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[D])?k=Le[D][H]:k=Le[D],de=!0):Ae.isWebGL2&&M.samples>0&&b.useMultisampledRTT(M)===!1?k=Ie.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?k=Le[H]:k=Le,E.copy(M.viewport),O.copy(M.scissor),Y=M.scissorTest}else E.copy(Z).multiplyScalar(V).floor(),O.copy(ne).multiplyScalar(V).floor(),Y=ue;if(me.bindFramebuffer(F.FRAMEBUFFER,k)&&Ae.drawBuffers&&G&&me.drawBuffers(M,k),me.viewport(E),me.scissor(O),me.setScissorTest(Y),de){let Re=Ie.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,Re.__webglTexture,H)}else if(Me){let Re=Ie.get(M.texture),ze=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.__webglTexture,H||0,ze)}W=-1},this.readRenderTargetPixels=function(M,D,H,G,k,de,Me){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ie.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we){me.bindFramebuffer(F.FRAMEBUFFER,we);try{let Re=M.texture,ze=Re.format,Le=Re.type;if(ze!==nn&&ie.convert(ze)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let De=Le===Ms&&(Se.has("EXT_color_buffer_half_float")||Ae.isWebGL2&&Se.has("EXT_color_buffer_float"));if(Le!==Vn&&ie.convert(Le)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Le===zn&&(Ae.isWebGL2||Se.has("OES_texture_float")||Se.has("WEBGL_color_buffer_float")))&&!De){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-G&&H>=0&&H<=M.height-k&&F.readPixels(D,H,G,k,ie.convert(ze),ie.convert(Le),de)}finally{let Re=w!==null?Ie.get(w).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,Re)}}},this.copyFramebufferToTexture=function(M,D,H=0){let G=Math.pow(2,-H),k=Math.floor(D.image.width*G),de=Math.floor(D.image.height*G);b.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,M.x,M.y,k,de),me.unbindTexture()},this.copyTextureToTexture=function(M,D,H,G=0){let k=D.image.width,de=D.image.height,Me=ie.convert(H.format),we=ie.convert(H.type);b.setTexture2D(H,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment),D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,G,M.x,M.y,k,de,Me,we,D.image.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,G,M.x,M.y,D.mipmaps[0].width,D.mipmaps[0].height,Me,D.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,G,M.x,M.y,Me,we,D.image),G===0&&H.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),me.unbindTexture()},this.copyTextureToTexture3D=function(M,D,H,G,k=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let de=M.max.x-M.min.x+1,Me=M.max.y-M.min.y+1,we=M.max.z-M.min.z+1,Re=ie.convert(G.format),ze=ie.convert(G.type),Le;if(G.isData3DTexture)b.setTexture3D(G,0),Le=F.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)b.setTexture2DArray(G,0),Le=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let De=F.getParameter(F.UNPACK_ROW_LENGTH),it=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Nt=F.getParameter(F.UNPACK_SKIP_PIXELS),dt=F.getParameter(F.UNPACK_SKIP_ROWS),gn=F.getParameter(F.UNPACK_SKIP_IMAGES),et=H.isCompressedTexture?H.mipmaps[k]:H.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,et.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,et.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,M.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,M.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,M.min.z),H.isDataTexture||H.isData3DTexture?F.texSubImage3D(Le,k,D.x,D.y,D.z,de,Me,we,Re,ze,et.data):H.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(Le,k,D.x,D.y,D.z,de,Me,we,Re,et.data)):F.texSubImage3D(Le,k,D.x,D.y,D.z,de,Me,we,Re,ze,et),F.pixelStorei(F.UNPACK_ROW_LENGTH,De),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Nt),F.pixelStorei(F.UNPACK_SKIP_ROWS,dt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,gn),k===0&&G.generateMipmaps&&F.generateMipmap(Le),me.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),me.unbindTexture()},this.resetState=function(){P=0,C=0,w=null,me.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Po?"display-p3":"srgb",t.unpackColorSpace=Ze.workingColorSpace===Gr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===rt?oi:zc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===oi?rt:En}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ro=class extends Ts{};ro.prototype.isWebGL1Renderer=!0;var Ir=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ji=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Lr=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oi=new nt,Sc=new nt,lr=[],bc=new wn,Og=new nt,ds=new at,fs=new li,$i=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Og)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),bc.copy(e.boundingBox).applyMatrix4(Oi),this.boundingBox.union(bc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),fs.copy(e.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(n),e.ray.intersectsSphere(fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oi),Sc.multiplyMatrices(n,Oi),ds.matrixWorld=Sc,ds.raycast(e,lr);for(let o=0,a=lr.length;o<a;o++){let l=lr[o];l.instanceId=r,l.object=this,t.push(l)}lr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ws=class extends Xt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,s=[],r=[],o=[],a=new L,l=new nt;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(pt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new fe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ao=class extends Ur{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uo(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var cr=new L,Ua=new Uo,Na=new Uo,Da=new Uo,As=class extends rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(cr.subVectors(s[0],s[1]).add(s[0]),c=cr);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(cr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Ua.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,x,p),Na.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,x,p),Da.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Na.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Da.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Ua.calc(l),Na.calc(l),Da.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ec(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Fg(i,e){let t=1-i;return t*t*e}function zg(i,e){return 2*(1-i)*i*e}function kg(i,e){return i*i*e}function xs(i,e,t,n){return Fg(i,e)+zg(i,t)+kg(i,n)}function Bg(i,e){let t=1-i;return t*t*t*e}function Vg(i,e){let t=1-i;return 3*t*t*i*e}function Hg(i,e){return 3*(1-i)*i*i*e}function Gg(i,e){return i*i*i*e}function ys(i,e,t,n,s){return Bg(i,e)+Vg(i,t)+Hg(i,n)+Gg(i,s)}var oo=class extends rn{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ys(e,s.x,r.x,o.x,a.x),ys(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends rn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ys(e,s.x,r.x,o.x,a.x),ys(e,s.y,r.y,o.y,a.y),ys(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends rn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends rn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends rn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xs(e,s.x,r.x,o.x),xs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends rn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xs(e,s.x,r.x,o.x),xs(e,s.y,r.y,o.y),xs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ec(a,l.x,c.x,h.x,d.x),Ec(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},Wg=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:As,CubicBezierCurve:oo,CubicBezierCurve3:lo,EllipseCurve:Ur,LineCurve:co,LineCurve3:ho,QuadraticBezierCurve:uo,QuadraticBezierCurve3:Nr,SplineCurve:fo});var Dr=class i extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let m=n+d/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wn=class i extends kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],g=0,x=[],p=n/2,u=0;S(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(m,2));function S(){let T=new L,P=new L,C=0,w=(t-e)/n;for(let W=0;W<=r;W++){let v=[],E=W/r,O=E*(t-e)+e;for(let Y=0;Y<=s;Y++){let ee=Y/s,U=ee*l+a,R=Math.sin(U),N=Math.cos(U);P.x=O*R,P.y=-E*n+p,P.z=O*N,d.push(P.x,P.y,P.z),T.set(R,w,N).normalize(),f.push(T.x,T.y,T.z),m.push(ee,1-E),v.push(g++)}x.push(v)}for(let W=0;W<s;W++)for(let v=0;v<r;v++){let E=x[v][W],O=x[v+1][W],Y=x[v+1][W+1],ee=x[v][W+1];h.push(E,O,ee),h.push(O,Y,ee),C+=6}c.addGroup(u,C,0),u+=C}function _(T){let P=g,C=new fe,w=new L,W=0,v=T===!0?e:t,E=T===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,p*E,0),f.push(0,E,0),m.push(.5,.5),g++;let O=g;for(let Y=0;Y<=s;Y++){let U=Y/s*l+a,R=Math.cos(U),N=Math.sin(U);w.x=v*N,w.y=p*E,w.z=v*R,d.push(w.x,w.y,w.z),f.push(0,E,0),C.x=R*.5+.5,C.y=N*.5*E+.5,m.push(C.x,C.y),g++}for(let Y=0;Y<s;Y++){let ee=P+Y,U=O+Y;T===!0?h.push(U,U+1,ee):h.push(U+1,U,ee),W+=3}c.addGroup(u,W,T===!0?1:2),u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Or=class i extends Wn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fr=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new L,f=new L,m=[],g=[],x=[],p=[];for(let u=0;u<=n;u++){let S=[],_=u/n,T=0;u===0&&o===0?T=.5/t:u===n&&l===Math.PI&&(T=-.5/t);for(let P=0;P<=t;P++){let C=P/t;d.x=-e*Math.cos(s+C*r)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(s+C*r)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(C+T,1-_),S.push(c++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<t;S++){let _=h[u][S+1],T=h[u][S],P=h[u+1][S],C=h[u+1][S+1];(u!==0||o>0)&&m.push(_,T,C),(u!==n-1||l<Math.PI)&&m.push(T,P,C)}this.setIndex(m),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zr=class i extends kt{constructor(e=new Nr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new fe,h=new L,d=[],f=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(m,2));function x(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),S(),u()}function p(_){h=e.getPointAt(_/t,h);let T=o.normals[_],P=o.binormals[_];for(let C=0;C<=s;C++){let w=C/s*Math.PI*2,W=Math.sin(w),v=-Math.cos(w);l.x=v*T.x+W*P.x,l.y=v*T.y+W*P.y,l.z=v*T.z+W*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function u(){for(let _=1;_<=t;_++)for(let T=1;T<=s;T++){let P=(s+1)*(_-1)+(T-1),C=(s+1)*_+(T-1),w=(s+1)*_+T,W=(s+1)*(_-1)+T;g.push(P,C,W),g.push(C,w,W)}}function S(){for(let _=0;_<=t;_++)for(let T=0;T<=s;T++)c.x=_/t,c.y=T/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var kr=class extends Gn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Xn=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function hr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},po=class extends Ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ul:r=e,a=2*t-n;break;case Nl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:o=e,l=2*n-t;break;case Nl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,u=-f*p+2*f*x-f*g,S=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-m)*p+(1.5+m)*x+.5*g,T=m*p-m*x;for(let P=0;P!==a;++P)r[P]=u*o[h+P]+S*o[c+P]+_*o[l+P]+T*o[d+P];return r}},mo=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},go=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hr(t,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hr(e.times,Array),values:hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Xg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,m=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=fr;var hi=class extends an{};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=dr;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends an{};_o.prototype.ValueTypeName="color";var xo=class extends an{};xo.prototype.ValueTypeName="number";var yo=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Rs=class extends an{InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.DefaultInterpolation=fr;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends an{};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=dr;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends an{};vo.prototype.ValueTypeName="vector";var Mo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},qg=new Mo,So=class{constructor(e){this.manager=e!==void 0?e:qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ki=class extends Br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Oa=new nt,Tc=new L,wc=new L,bo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tc),wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wc),t.updateMatrixWorld(),Oa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Eo=class extends bo{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new Eo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var No="\\[\\]\\.:\\/",Yg=new RegExp("["+No+"]","g"),Do="[^"+No+"]",Zg="[^"+No.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Do),$g=/(WCOD+)?/.source.replace("WCOD",Zg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Do),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Do),Qg=new RegExp("^"+jg+$g+Jg+Kg+"$"),e0=["material","materials","bones","map"],To=class{constructor(e,t,n){let s=n||Ke.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ke=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=To;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b0=new Float32Array(1);var Vr=class{constructor(e,t,n=0,s=1/0){this.ray=new Yi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return wo(e,this,n,t),n.sort(Ac),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)wo(e[s],this,n,t);return n.sort(Ac),n}};function Ac(i,e){return i.distance-e.distance}function wo(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)wo(s[r],e,t,!0)}}var Cs=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ao}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ao);var Jc={type:"change"},Fo={type:"start"},Kc={type:"end"},Xr=new Yi,Qc=new en,t0=Math.cos(70*Vc.DEG2RAD),qr=class extends fn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:di.ROTATE,MIDDLE:di.DOLLY,RIGHT:di.PAN},this.touches={ONE:fi.ROTATE,TWO:fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(A){A.addEventListener("keydown",Q),this._domElementKeyEvents=A},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Q),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Jc),n.update(),r=s.NONE},this.update=function(){let A=new L,j=new sn().setFromUnitVectors(e.up,new L(0,1,0)),oe=j.clone().invert(),ie=new L,xe=new sn,ke=new L,We=2*Math.PI;return function(ae=null){let I=n.object.position;A.copy(I).sub(n.target),A.applyQuaternion(j),a.setFromVector3(A),n.autoRotate&&r===s.NONE&&O(v(ae)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let se=n.minAzimuthAngle,re=n.maxAzimuthAngle;isFinite(se)&&isFinite(re)&&(se<-Math.PI?se+=We:se>Math.PI&&(se-=We),re<-Math.PI?re+=We:re>Math.PI&&(re-=We),se<=re?a.theta=Math.max(se,Math.min(re,a.theta)):a.theta=a.theta>(se+re)/2?Math.max(se,a.theta):Math.min(re,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&C||n.object.isOrthographicCamera?a.radius=X(a.radius):a.radius=X(a.radius*c),A.setFromSpherical(a),A.applyQuaternion(oe),I.copy(n.target).add(A),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let be=!1;if(n.zoomToCursor&&C){let ve=null;if(n.object.isPerspectiveCamera){let qe=A.length();ve=X(qe*c);let Ye=qe-ve;n.object.position.addScaledVector(T,Ye),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let qe=new L(P.x,P.y,0);qe.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),be=!0;let Ye=new L(P.x,P.y,0);Ye.unproject(n.object),n.object.position.sub(Ye).add(qe),n.object.updateMatrixWorld(),ve=A.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;ve!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(ve).add(n.object.position):(Xr.origin.copy(n.object.position),Xr.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Xr.direction))<t0?e.lookAt(n.target):(Qc.setFromNormalAndCoplanarPoint(n.object.up,n.target),Xr.intersectPlane(Qc,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),be=!0);return c=1,C=!1,be||ie.distanceToSquared(n.object.position)>o||8*(1-xe.dot(n.object.quaternion))>o||ke.distanceToSquared(n.target)>0?(n.dispatchEvent(Jc),ie.copy(n.object.position),xe.copy(n.object.quaternion),ke.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",pe),n.domElement.removeEventListener("pointerdown",Ie),n.domElement.removeEventListener("pointercancel",y),n.domElement.removeEventListener("wheel",K),n.domElement.removeEventListener("pointermove",b),n.domElement.removeEventListener("pointerup",y),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Q),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Cs,l=new Cs,c=1,h=new L,d=new fe,f=new fe,m=new fe,g=new fe,x=new fe,p=new fe,u=new fe,S=new fe,_=new fe,T=new L,P=new fe,C=!1,w=[],W={};function v(A){return A!==null?2*Math.PI/60*n.autoRotateSpeed*A:2*Math.PI/60/60*n.autoRotateSpeed}function E(A){let j=Math.abs(A)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*j)}function O(A){l.theta-=A}function Y(A){l.phi-=A}let ee=function(){let A=new L;return function(oe,ie){A.setFromMatrixColumn(ie,0),A.multiplyScalar(-oe),h.add(A)}}(),U=function(){let A=new L;return function(oe,ie){n.screenSpacePanning===!0?A.setFromMatrixColumn(ie,1):(A.setFromMatrixColumn(ie,0),A.crossVectors(n.object.up,A)),A.multiplyScalar(oe),h.add(A)}}(),R=function(){let A=new L;return function(oe,ie){let xe=n.domElement;if(n.object.isPerspectiveCamera){let ke=n.object.position;A.copy(ke).sub(n.target);let We=A.length();We*=Math.tan(n.object.fov/2*Math.PI/180),ee(2*oe*We/xe.clientHeight,n.object.matrix),U(2*ie*We/xe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(ee(oe*(n.object.right-n.object.left)/n.object.zoom/xe.clientWidth,n.object.matrix),U(ie*(n.object.top-n.object.bottom)/n.object.zoom/xe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function N(A){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=A:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function V(A){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=A:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function B(A,j){if(!n.zoomToCursor)return;C=!0;let oe=n.domElement.getBoundingClientRect(),ie=A-oe.left,xe=j-oe.top,ke=oe.width,We=oe.height;P.x=ie/ke*2-1,P.y=-(xe/We)*2+1,T.set(P.x,P.y,1).unproject(n.object).sub(n.object.position).normalize()}function X(A){return Math.max(n.minDistance,Math.min(n.maxDistance,A))}function Z(A){d.set(A.clientX,A.clientY)}function ne(A){B(A.clientX,A.clientX),u.set(A.clientX,A.clientY)}function ue(A){g.set(A.clientX,A.clientY)}function q(A){f.set(A.clientX,A.clientY),m.subVectors(f,d).multiplyScalar(n.rotateSpeed);let j=n.domElement;O(2*Math.PI*m.x/j.clientHeight),Y(2*Math.PI*m.y/j.clientHeight),d.copy(f),n.update()}function $(A){S.set(A.clientX,A.clientY),_.subVectors(S,u),_.y>0?N(E(_.y)):_.y<0&&V(E(_.y)),u.copy(S),n.update()}function he(A){x.set(A.clientX,A.clientY),p.subVectors(x,g).multiplyScalar(n.panSpeed),R(p.x,p.y),g.copy(x),n.update()}function ye(A){B(A.clientX,A.clientY),A.deltaY<0?V(E(A.deltaY)):A.deltaY>0&&N(E(A.deltaY)),n.update()}function _e(A){let j=!1;switch(A.code){case n.keys.UP:A.ctrlKey||A.metaKey||A.shiftKey?Y(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):R(0,n.keyPanSpeed),j=!0;break;case n.keys.BOTTOM:A.ctrlKey||A.metaKey||A.shiftKey?Y(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):R(0,-n.keyPanSpeed),j=!0;break;case n.keys.LEFT:A.ctrlKey||A.metaKey||A.shiftKey?O(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):R(n.keyPanSpeed,0),j=!0;break;case n.keys.RIGHT:A.ctrlKey||A.metaKey||A.shiftKey?O(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):R(-n.keyPanSpeed,0),j=!0;break}j&&(A.preventDefault(),n.update())}function Ce(A){if(w.length===1)d.set(A.pageX,A.pageY);else{let j=Ge(A),oe=.5*(A.pageX+j.x),ie=.5*(A.pageY+j.y);d.set(oe,ie)}}function Pe(A){if(w.length===1)g.set(A.pageX,A.pageY);else{let j=Ge(A),oe=.5*(A.pageX+j.x),ie=.5*(A.pageY+j.y);g.set(oe,ie)}}function Ee(A){let j=Ge(A),oe=A.pageX-j.x,ie=A.pageY-j.y,xe=Math.sqrt(oe*oe+ie*ie);u.set(0,xe)}function He(A){n.enableZoom&&Ee(A),n.enablePan&&Pe(A)}function F(A){n.enableZoom&&Ee(A),n.enableRotate&&Ce(A)}function ht(A){if(w.length==1)f.set(A.pageX,A.pageY);else{let oe=Ge(A),ie=.5*(A.pageX+oe.x),xe=.5*(A.pageY+oe.y);f.set(ie,xe)}m.subVectors(f,d).multiplyScalar(n.rotateSpeed);let j=n.domElement;O(2*Math.PI*m.x/j.clientHeight),Y(2*Math.PI*m.y/j.clientHeight),d.copy(f)}function Se(A){if(w.length===1)x.set(A.pageX,A.pageY);else{let j=Ge(A),oe=.5*(A.pageX+j.x),ie=.5*(A.pageY+j.y);x.set(oe,ie)}p.subVectors(x,g).multiplyScalar(n.panSpeed),R(p.x,p.y),g.copy(x)}function Ae(A){let j=Ge(A),oe=A.pageX-j.x,ie=A.pageY-j.y,xe=Math.sqrt(oe*oe+ie*ie);S.set(0,xe),_.set(0,Math.pow(S.y/u.y,n.zoomSpeed)),N(_.y),u.copy(S);let ke=(A.pageX+j.x)*.5,We=(A.pageY+j.y)*.5;B(ke,We)}function me(A){n.enableZoom&&Ae(A),n.enablePan&&Se(A)}function $e(A){n.enableZoom&&Ae(A),n.enableRotate&&ht(A)}function Ie(A){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(A.pointerId),n.domElement.addEventListener("pointermove",b),n.domElement.addEventListener("pointerup",y)),Te(A),A.pointerType==="touch"?ge(A):z(A))}function b(A){n.enabled!==!1&&(A.pointerType==="touch"?ce(A):te(A))}function y(A){Ne(A),w.length===0&&(n.domElement.releasePointerCapture(A.pointerId),n.domElement.removeEventListener("pointermove",b),n.domElement.removeEventListener("pointerup",y)),n.dispatchEvent(Kc),r=s.NONE}function z(A){let j;switch(A.button){case 0:j=n.mouseButtons.LEFT;break;case 1:j=n.mouseButtons.MIDDLE;break;case 2:j=n.mouseButtons.RIGHT;break;default:j=-1}switch(j){case di.DOLLY:if(n.enableZoom===!1)return;ne(A),r=s.DOLLY;break;case di.ROTATE:if(A.ctrlKey||A.metaKey||A.shiftKey){if(n.enablePan===!1)return;ue(A),r=s.PAN}else{if(n.enableRotate===!1)return;Z(A),r=s.ROTATE}break;case di.PAN:if(A.ctrlKey||A.metaKey||A.shiftKey){if(n.enableRotate===!1)return;Z(A),r=s.ROTATE}else{if(n.enablePan===!1)return;ue(A),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Fo)}function te(A){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;q(A);break;case s.DOLLY:if(n.enableZoom===!1)return;$(A);break;case s.PAN:if(n.enablePan===!1)return;he(A);break}}function K(A){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(A.preventDefault(),n.dispatchEvent(Fo),ye(A),n.dispatchEvent(Kc))}function Q(A){n.enabled===!1||n.enablePan===!1||_e(A)}function ge(A){switch(J(A),w.length){case 1:switch(n.touches.ONE){case fi.ROTATE:if(n.enableRotate===!1)return;Ce(A),r=s.TOUCH_ROTATE;break;case fi.PAN:if(n.enablePan===!1)return;Pe(A),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case fi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;He(A),r=s.TOUCH_DOLLY_PAN;break;case fi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;F(A),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Fo)}function ce(A){switch(J(A),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;ht(A),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Se(A),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;me(A),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;$e(A),n.update();break;default:r=s.NONE}}function pe(A){n.enabled!==!1&&A.preventDefault()}function Te(A){w.push(A.pointerId)}function Ne(A){delete W[A.pointerId];for(let j=0;j<w.length;j++)if(w[j]==A.pointerId){w.splice(j,1);return}}function J(A){let j=W[A.pointerId];j===void 0&&(j=new fe,W[A.pointerId]=j),j.set(A.pageX,A.pageY)}function Ge(A){let j=A.pointerId===w[0]?w[1]:w[0];return W[j]}n.domElement.addEventListener("contextmenu",pe),n.domElement.addEventListener("pointerdown",Ie),n.domElement.addEventListener("pointercancel",y),n.domElement.addEventListener("wheel",K,{passive:!1}),this.update()}};var Ps=new L;function qt(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ps.copy(e),Ps[n]=0,Ps.normalize();let c=.5*o/(o+a),h=1-Ps.angleTo(i)/l;return Math.sign(Ps[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Cn=class extends Lt{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,l=new L,c=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,g=new L,x=.5/s;for(let p=0,u=0;p<h.length;p+=3,u+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*r,h[p+1]=c.y*Math.sign(a.y)+l.y*r,h[p+2]=c.z*Math.sign(a.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:g.set(1,0,0),f[u+0]=qt(g,l,"z","y",r,n),f[u+1]=1-qt(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[u+0]=1-qt(g,l,"z","y",r,n),f[u+1]=1-qt(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[u+0]=1-qt(g,l,"x","z",r,e),f[u+1]=qt(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[u+0]=1-qt(g,l,"x","z",r,e),f[u+1]=1-qt(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[u+0]=1-qt(g,l,"x","y",r,e),f[u+1]=1-qt(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[u+0]=qt(g,l,"x","y",r,e),f[u+1]=1-qt(g,l,"y","x",r,t);break}}};var Ut=26,nh=7.6,ih=Math.PI/6,sh=-Math.PI/2,Yt=i=>Math.sin(3*Math.min(ih,Math.max(sh,i)))*nh,eh=i=>i<sh||i>ih?0:Math.atan(3*Math.cos(3*i)*nh/Ut),th=7,pn=()=>(th=th*16807%2147483647)/2147483647,vt=(i,e={})=>new Xn({color:i,roughness:.85,...e}),Rt=(i,e,t,n=0,s=0,r=0)=>{let o=new at(e,t);return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,i.add(o),o};function n0(){let i=new Ft,e=vt("#e23d4b",{roughness:.45}),t="#fff",n=[];Rt(i,new Cn(2.3,.62,1.2,5,.2),e,0,.62),Rt(i,new Cn(1.25,.6,1.05,5,.2),e,-.12,1.12),Rt(i,new Cn(1.02,.36,1.1,5,.08),vt("#22304d",{roughness:.25}),-.12,1.15),Rt(i,new Cn(.86,.34,.9,4,.08),vt("#22304d",{roughness:.25}),.12,1.14),Rt(i,new Cn(.1,.18,.95,3,.04),vt("#fff3c4",{emissive:"#ffe9a0",emissiveIntensity:.7}),1.13,.68),Rt(i,new Cn(2.36,.14,1.24,4,.05),vt(t),0,.42);for(let s of[-.72,.72])for(let r of[-.58,.58]){let o=new Ft;o.position.set(s,.33,r),i.add(o),Rt(o,new Wn(.33,.33,.28,28),vt("#1d1d28")).rotation.x=Math.PI/2,Rt(o,new Lt(.42,.1,.3),vt(t)),Rt(o,new Lt(.1,.42,.3),vt(t)),n.push(o)}return i.scale.setScalar(1.35),{g:i,wheels:n}}function i0(i,e){let t=document.createElement("canvas");t.width=512,t.height=176;let n=t.getContext("2d");n.fillStyle="#fff",n.fillRect(0,0,512,176),n.fillStyle="#d92f40",n.fillRect(0,0,124,176),n.textBaseline="middle",n.textAlign="center",n.fillStyle="#fff",n.font="700 92px 'Familjen Grotesk',sans-serif",n.fillText(i,62,94),n.fillStyle="#2b2350";let s=62;do n.font=`700 ${s}px 'Familjen Grotesk',sans-serif`,s-=2;while(n.measureText(e).width>350);n.fillText(e,318,94);let r=new ws(t);return r.colorSpace=rt,r.anisotropy=8,r}function rh(i){let e=new ji,t=document.createElement("canvas");t.width=8,t.height=512;let n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,512);[[0,"#8fb8e8"],[.4,"#ffc9b0"],[.65,"#ffe0a8"],[1,"#ffe0a8"]].forEach(R=>s.addColorStop(...R)),n.fillStyle=s,n.fillRect(0,0,8,512);let r=new ws(t);r.colorSpace=rt,e.background=r,e.fog=new Ir("#ffcfa6",60,250),e.add(new Ki("#ffe3d0","#5a4a86",1.5));let o=new Qi("#ffc488",3.4);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-6e-4,o.shadow.normalBias=.06,e.add(o,o.target);let a=(R,N)=>Math.sin(R*.3+N*.17)*.5+Math.sin(R*.12-N*.24+2)*.9+Math.sin(N*.5+R*.7)*.25,l=(R,N)=>{let V=Math.min(1,Math.max(0,(Math.abs(N)-3.6)/16));return N<0?Yt(R/Ut)+V*(1.6+a(R,N)*2.8)+Math.max(0,-N-44)*.21*(1+.35*Math.sin(R*.08+1)):Yt(R/Ut)-V*7+a(R,N)*V*.9},c=new Rn(230,190,170,140);c.rotateX(-Math.PI/2),c.translate(-13,0,-50);let h=c.attributes.position;for(let R=0;R<h.count;R++){let N=h.getX(R)+(pn()-.5)*.6,V=h.getZ(R);h.setX(R,N),h.setY(R,l(N,V)-(Math.abs(V)<3.2?.3:0))}c=c.toNonIndexed(),c.computeVertexNormals(),h=c.attributes.position;let d=[],f=new Ue,m=c.attributes.normal;for(let R=0;R<h.count;R+=3){let N=(h.getY(R)+h.getY(R+1)+h.getY(R+2))/3,V=h.getZ(R);f.set(V<-50&&N>17?"#fff1ea":V<-44&&N>10.5?"#c98a7c":m.getY(R)<.5?"#8f7a62":"#7fa36a").offsetHSL((pn()-.5)*.015,0,(pn()-.5)*.045);for(let B=0;B<3;B++)d.push(f.r,f.g,f.b)}c.setAttribute("color",new Qe(d,3)),Rt(e,c,new Xn({vertexColors:!0,flatShading:!0,roughness:1})).castShadow=!1;let g=[],x=[],p=420,u=-3,S=1.6;for(let R=0;R<=p;R++){let N=u+R/p*(S-u);if(g.push(N*Ut,Yt(N)+.06,-1.9,N*Ut,Yt(N)+.06,1.9),R<p){let V=R*2;x.push(V,V+1,V+2,V+1,V+3,V+2)}}let _=new kt;_.setAttribute("position",new Qe(g,3)),_.setIndex(x),_.computeVertexNormals(),Rt(e,_,vt("#4b3f63",{side:Gt})).castShadow=!1;let T=new ot,P=(R,N,V)=>{let B=new $i(R,N,V.length);V.forEach((X,Z)=>{T.position.set(X[0],X[1],X[2]),T.scale.setScalar(X[3]||1),T.rotation.set(0,0,X[4]||0),T.updateMatrix(),B.setMatrixAt(Z,T.matrix)}),B.castShadow=B.receiveShadow=!0,B.frustumCulled=!1,e.add(B)},C=[];for(let R=u;R<S;R+=.075)C.push([R*Ut,Yt(R)+.1,0,1,eh(R)]);P(new Lt(.95,.03,.14),vt("#ffe6bf"),C);let w=[];for(let R=0;R<560&&w.length<300;R++){let N=-85+pn()*145,V=-10-pn()*44,B=l(N,V);B<13&&w.push([N,B,V,1.2+pn()*1.3])}for(let R=0;R<16;R++){let N=R%2?16+pn()*18:-62+pn()*14,V=5+pn()*9;w.push([N,l(N,V),V,1.2+pn()])}P(new Wn(.12,.16,.9,6),vt("#6b4350"),w.map(([R,N,V,B])=>[R,N+.3*B,V,B])),["#3f7a62","#4b8a68","#5d9a70"].forEach((R,N)=>P(new Or(.95-N*.22,1.25,7),vt(R,{flatShading:!0}),w.map(([V,B,X,Z])=>[V,B+(1.1+N*.72)*Z,X,Z])));let W=new at(new Dr(13,64),new ci({color:"#fff4d6",fog:!1}));W.position.set(48,50,-190),e.add(W),i.forEach(({x:R,num:N,name:V})=>{let B=new Ft;B.position.set(R*Ut,Yt(R),-3.1),e.add(B),Rt(B,new Wn(.09,.09,3.6,10),vt("#fff"),0,1.8),Rt(B,new Lt(4.3,1.48,.16),vt("#fff"),0,4.2);let X=new at(new Rn(4.3,1.48),new ci({map:i0(N,V),fog:!1,toneMapped:!1}));X.position.set(0,4.2,.09),B.add(X)});let v=new Ft;v.position.set(.5*Ut+3.2,Yt(.5),-2.4),e.add(v),Rt(v,new Wn(.13,.13,9,12),vt("#fff"),0,4.5);let E=new Rn(4.6,2.6,14,1);E.translate(2.3,0,0);let O=E.attributes.position;for(let R=0;R<O.count;R++)O.setY(R,O.getY(R)*(1-O.getX(R)/4.6));let Y=Rt(v,E,vt("#e23d4b",{side:Gt}),.1,7.6),ee=n0();e.add(ee.g);let U=null;return{sc:e,h:l,put(R){ee.g.position.set(R*Ut,Yt(R)+.08,0),ee.g.rotation.z=eh(R),U!==null&&ee.wheels.forEach(N=>N.rotation.z-=(R-U)*Ut/.45),U=R},tick(R){for(let N=0;N<O.count;N++)O.setZ(N,Math.sin(O.getX(N)*1.6-R*4)*.09*O.getX(N));O.needsUpdate=!0},light(R,N,V){o.target.position.set(R,N,0),o.position.set(R-34,N+34,24);let B=o.shadow.camera;B.right!==V&&(B.left=-V,B.right=V,B.top=V,B.bottom=-V,B.far=160,B.updateProjectionMatrix())}}}var Yr=i=>i.indexOf(Math.max(...i)),Is=(i,e,t,n)=>Math.min(n-1,Math.max(0,Math.floor((i-e)/(t-e)*n)));function s0([i,e],t){return e+=(t-1)*.001-Math.cos(3*i)*.0025,e=Math.max(-.07,Math.min(.07,e)),i=Math.max(-1.2,Math.min(.6,i+e)),i===-1.2&&e<0&&(e=0),[i,e]}var zo=([i,e])=>i>=.5&&e>=0;function ah(i,e){let t=[i,0],n=[t];for(;n.length<=200&&!zo(t);)n.push(t=s0(t,e(t)));return n}var Zr=(i,e)=>ah(e,([t,n])=>Yr(i[Is(t,-1.2,.6,30)][Is(n,-.07,.07,30)])),oh=i=>ah(i,()=>Math.random()*3|0),lh=()=>-.6+Math.random()*.2;var pi=.72,jr=30*pi/2;function ch(i){let e=new ji;e.background=new Ue("#fff"),e.add(new Ki("#fff","#c9d3f5",2.1));let t=new Qi("#fff",2.2);t.position.set(-12,30,14),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-18,right:18,top:18,bottom:-18}),t.shadow.normalBias=.04,e.add(t);let n=(S,_)=>-Math.max(...i.q[S][_]),s=0;for(let S=0;S<30;S++)for(let _=0;_<30;_++)s=Math.max(s,n(S,_));let r=(S,_)=>i.visited[S][_]?.15+n(S,_)/s*7:.08,o=["#1240e0","#9aa6c4","#ff5a36"].map(S=>new Ue(S)),a=new Ue("#e4e9f7"),l=new $i(new Lt(pi*.86,1,pi*.86),new Xn({roughness:.55}),30*30),c=new ot;for(let S=0;S<30;S++)for(let _=0;_<30;_++){let T=r(S,_);c.position.set((S+.5)*pi-jr,T/2,jr-(_+.5)*pi),c.scale.set(1,T,1),c.updateMatrix(),l.setMatrixAt(S*30+_,c.matrix),l.setColorAt(S*30+_,i.visited[S][_]?o[Yr(i.q[S][_])]:a)}l.castShadow=l.receiveShadow=!0,e.add(l);let h=new at(new Rn(200,200),new kr({opacity:.13}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,e.add(h);let d=Zr(i.q,-.5),f=d.map(([S,_])=>{let T=(S+1.2)/1.8*30,P=(_+.07)/.14*30,C=Math.min(29,T|0),w=Math.min(29,P|0);return new L(T*pi-jr,r(C,w)+.8,jr-P*pi)});for(let S=0;S<3;S++)for(let _=1;_<f.length-1;_++)f[_].y=(f[_-1].y+f[_].y+f[_+1].y)/3+.05;let m=new As(f),g=new Ft,x=S=>new Xn({color:S,roughness:.5});e.add(g),g.add(new at(new zr(m,500,.1,10),x("#0c1330")));let p=(S,_,T)=>{let P=new at(new Fr(S,24,18),x(_));return P.position.copy(T),g.add(P),P};p(.32,"#0c1330",f[0]),p(.44,"#ffcf24",f.at(-1));let u=p(.42,"#fff",f[0]);return{sc:e,cells:l,steps:d.length-1,path(S){g.visible=S},tick(S){u.position.copy(m.getPoint(Math.min(1,S%6.5/5.5)))},info(S){let _=(O,Y)=>O.toFixed(Y).replace(".",","),T=S/30|0,P=S%30,C=-1.2+(T+.5)*.06,w=-.07+(P+.5)*.14/30,W=i.q[T][P],v=["pousser \xE0 gauche","ne rien faire","pousser \xE0 droite"],E=`Position ${_(C,2)} ; vitesse ${_(w,3)}
`;return i.visited[T][P]?E+W.map((O,Y)=>`${v[Y]} : ${_(O,1)}`).join(`
`)+`
Meilleure : ${v[Yr(W)]}`:E+"Jamais visit\xE9e pendant l\u2019entra\xEEnement"}}}var hh="data:image/jpeg;base64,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";var uh="data:image/jpeg;base64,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";var dh="data:image/jpeg;base64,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";var fh="data:image/jpeg;base64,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";var ph="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwQDAwQEBAQFBQQFBwsHBwYGBw4KCggLEA4RERAOEA8SFBoWEhMYEw8QFh8XGBsbHR0dERYgIh8cIhocHRz/2wBDAQQFBQcGBw0HBw0cEhASHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBz/wAARCAFAAUADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD49ooor3jzQooooAKKKKACiijqaAClAJ6U9YwpPmHHoPWnxRSXB/dqQveocklcdiFl24561dsrC6vGCopVf7x6Vo2mlQxYZzvPpW5aOsYCoNq+lcFXGJaR1KSKFp4QKMGupA69cLW1BpdtZsWhBBPrVmOQYodvSuCdWdT4mWkiCUFeaqyOTVmR8iqkhrOwDOTSBxmmlvSmZFJq4myyFB71MqlRwwqkre9TK9LlFcvozDuKmWRl6jOaqwvVuI7qTjYT1LkMrLg44q/FfMnIGT6VRi54qyoA5HWpJ5WTHWbhTxhR70yTWiw/eYPriqk4yeaoTkKDQUrlXULPRrxnaSKQO/WuTvNFjiyYZQAOgNbl1KcHmsO4k5NdcKtSGzNuVMyW3xlge/ekCK+Np2465qW5bI+lUTMVPI49a9CniovSWjJdN9Ccqy9QQKShZxPgb8j+VSNGCQIzurtUk1cyaI6KOhoqiQooooAKKKKACiiigAooooAKKKKACiinpGXwei+tJuwDQNxwKmiiaWRYbdGluG42LyRV3R9HufEF+llYxsxJwzgdK988HfDmx8MQrLIgn1MjmYjIHtXHiMTGktd+w9jxFvDFzYiOS+BGeQDVySGNYl2AKB6d69x8UeGYtTtmYx5mxwRXjGo2EmmTvFcg4zxXj1K8qrvJlozt2zgGpoZuaqSgxk55HamwyFm44FQjRI6CGbNWd2RWNFKVI5q8kxK9atBYdI3NVZGp8rnPWqskvvTHYXdUZeo/N96Zv5oFYsq9TI4qojetTKRQHKaMLCrkL46VlxOPWrcT470mHKbEL1ZV6zYXqx5mB1qbCsPnesi8mxmrNzcYHWsO6uCxPNFgsQXMmQayZk3HNXnYmqzirNEZkqdaozpgVsTKApNZN0etBojJeRkY7Tg1ZttVRNqyZDeoqnMcE1SlNaU6sqb0CUVLc6xf35GCOe9IylGwa5201ZrRQrguv8q3re6S6jDA5z+lexSrKe33HLKDjuPopSpH0pK6DIKKKKACiiigAooooAKKKfGm45P3R1pN2ARV7tworc0LwzqHie6igtYytsxw8mOAPaodC0t9d1OK2VcW4PzP2xX0boNrYaNZQ2lmqrEo5PcmvPxWK9lot/yNYwb2JvC/hOx8M2UUFtEplUfNLjk10qRcZxVeG4iY8MPzrQjdCvUV89Jyk+ZktFYwnBJGa4Pxp4OGqRNcRrhxzxXo5ZAMEjmq0+0oVJBU9qEQpany3qNrLZStDMhBWqMjiNQVFe5eMPB8OpQvPBtEmOleM6lpc+nSNHMhGD1roizqiVo5CygmrCTEd6zZZfKXrxVSTUVT+KtbmvI2bzzZHWqkkp9ax/7TJOBzSG8ZvWqsLkZpmQ+tRm5x3rPEzHvUbyqP4qfKwtbc1VuverKXOR96sBZlz96nebngPxRysLHRpc4PWrkN0Oea5MO46PmlNzPH90Fh3xS5WNxbO4iuwP4qla9AX71efnXHi4YEU9PECscFqViORnXXN6COGrOeTeay4r37UCVPFW4VdhnFFhcpaUbqjljxVgL5ZQE8t+lMuSFUkHLelA0mZV0cKaw7p+tbF2+VOeD6Vg3D4zQaJFCc81SlPNWpnyapyc0iiJjxU9nevZyAg5Q9RUJXjrTSpHXpWsJOLuh8t9DtLO7juIgQcqfzFPdNp9q4+0uZLaUNGSfUV19tciaEZHB/Q16tKsp+pyVKbjuJRQRg4NFdZzhRRRQAUUUdaAFClsgUktyIocHjH608SKkZ7N3rGu5WnlIBwg6VyYiuqUbvfodFGlzuxraf4pudNytuNin071tQfEfUo2Hzsce9cTsI707BHGK+dlLmd3uetGktj0u2+Kt+hGc/nWxF8YbtAM/zryCJGbPPSptmODWfMjZYaDPZh8aHGNy1YT4zoy/MteHTLnjgfWq23ORnmqSE8JBHvX/C37d85wDXP6741stVQ/KCxry63sJJkG44WrqRRWYxncfetFEydKKJ715Z3JQ4WqhhReXbmllugehxVGUlznca0SI5exZa5ji+6KYb89qqHpjFNH0rROwchaN25zUbOT3qME0qg55ptt7CcEtwLMO5oLuBkNUmBURjy3Xip94ajFDlvJVPWrCanMnToetVfLFAhJ709RtK2hppf20wxKozQbK3mGY2wazMY/hGaFaSNtyt+FMycTpNPtWjAVe9b8q/2fZGSTjjOa4y21mS3dfrXQ3N4fEMdtYowVpyFJ9KDNxMg69ex+bN9md4c8PjitSy1eC/TCt+9xnFfTM/hvwJ4T+H+maLqLwPql9Fw/HBxXyb4q0OTwn4imjt33275KsOmKkyRZvJSd245NYk7ZzSpfLLCBuy9QSMQMmgtFeTrVd6laQZwaifr60GijcaQMc0iqxPzfdp7IB96r+nadc6k6xomF9TUuVkbxiVVUD/AFS5Nb2j6Ve3D7sEKe1dLp3hOGyjDykF66nStNSZDtwpHpXHUxTptOJ0woKaszhHiMUjQyjB9fSoWUqcV1Wv6M8hMkY+ZOvvXM7d+QeJF619Fg8XHEQ5k9ep42Jw8qMuV7dCKiiivQOMKkjyh3kcCmKNzBfWtnw74bufE+rxafanI3Ak1MmktS4xbehTttJuL4FxC5jJ64NaUPhBpVy1s/5V9NWdpb6fZ21p/ZFvmFAjHaPmI710k2nWkmnRu2lxR+6rXzWIm6tS7PZhRdNWPk+38DmTpbt+VaMHw8aQjNswHrivoqK1hQMY7FT+FT6d5jThf7PUpnn5aiNC5jWrOGx892/ws3s3BAb2q6fhOvBAJI9q+p7fS/PeNU0+IZ9qzPE1x/wjNu8s1hEu0Z5FdMcHc8Krmzg7XPmW++FUFvA1xdERqozzXnWq2Wm20zCAhtldz8SfiHe+IJ2gtVEUIOCBXl11N5ABwGkPWseW2h9BCvKUUx0l+sgzGNqjjFUZJy7GlkffztA9hUPQ1aRpyuQ7k9aMU4HPajim9C4xtoNxSFT6VIFLcKMn2qVbKeTgKaxcl3OqFKT6FTYT3pxx61fXQ7l+elWB4dkPU80lVUTR4aT6GIWHrSgn1reHhiQ96P8AhFLj+E8U/rCMnhWYecU5ZBWnN4YuVHFZ02lz2Z+dWOemKpVlLQzeHcdQJB6GmY55qq8rRtggj609Z9wxWtzFxsSlMnIqxbXclrLG6nBU5B9KrrJgUvmLnJHA60GbRu6pql1r9uGnvHa4hx5XzdBRe63Dc2C2F0N90if6w1iCUQyLLGDk9BUd3bmWAuMfaScn6VJnydTPit5N5Zc7M8VLJuUcmrME3l26o2AwqncM0h4oNFTI+GO2lVPKJJ5NG3YoGPnPSrVvEYbuATY2sRnND2NIxS0NXRPDsmonz5RiMetddbNb2EflRqA471YulFrYwR22MMATiq8aRuMkEvXnVps6IxF8+YsNzHBrp9BcK33utcyI23jd92uhsWSFoyvevLqvmOulob9xZM6MQuc1554i0t7Gb7TsKQk4NepPO4hjKrkEVzutqbiJ4Z1Uqw4HoajA4yWFrqXR6P0N8Vh1XouPVbHmkoG7cOhplWJYDBcPA/UHioCNpI9K/SYSTSsfESTT1HhxBA8zfd/lX0/8Afh9Fa+GbjX7u2fz5xut5D0Ir500DSpNd1u0s/LBtS488dgtfU+neKbiws4tDsJQNOslCx49K83HYlUY8vVn0mTZe8TJ1JbR/M2pozudtvzZrWg1ZlsFhmQMvbisvTma7Qs7qSevNaVxaEW8excnvivlHiHKR34lKjPlSHWd9DAGCxAk+oqa1vrwThI4F2ucZxUENqzbWxjFbFuzQqJWAEcfJJrphNtnhtyc3zINU1SXQrf7ZduqLEMjmvnn4pfF2TxXuhDARJ8uV71U+N/xRn1K/fTLOf8AcqcHaa8LmvnYbdxYdzXr0alkfK4jKfbVuck1C7EhYjvWJKd2T1qaZienSo9vFT8R9PGPKlEgAbbkVKgz9+hc7tqit3R/DN1qUqkqdlYTqKmephsM6hjxW8tw+2FSTXS6X4Ivb7azIQDXouh+ELSwRWdQXxXYWaJbqFSMY+leTXx3Y+owuUqykzz7TvhyIQGdfm9627fwMu77g/Ku8iUMuSOavQwjbkCvHliZNnvwoxpLY4Q+AEkXgY+lV2+HTLyCa9LTK8VKI2zzWirs5cQlU6HlLeArhegNQzeDryNeFOK9hUeoFDumMMgP4VosQzz3SSZ4XcaDcQg70NZNxprAHKjHfIr3240+2ulOVGa5fWPCSTKTFxWscQ2X7OMlZng2paTbzbvlG/2rlLrSJoHLL9wV65rPh6Wzkb92SPXFcrdWbc7hx6V6dCujycTl6kro4MO6HawqUPt6c5rR1WzwCUHNYiF4mw9emppo+arUnSdi6kuTyKRG/fA5qNHDHinxxlpeKFoiFeUFE25fDv2i0F2n3j2Fc5LHLG7RSDAr0/R7djpkIxkGuW8W6c6TLJGmFHXFc8Z+9Y761F+zi7GVotgLmdXlGV6IPU11Xi7wLNpunW2oE5MgyVHarHw00hNW8QWe5d0EDBitfReveFLPUZcOAYHThPTiscRi+V8qMVh+d8580+GrtbqIRzvlFGADXUolqi8CuV1zSP8AhFPE8tqxxE7kr9K7myisWskkdhyK45yb1WzO6EFFFAi1PbmrltCJSiBehq/b2unTEEMCa0ra3hS4yqjArznfW5vBJ7ElzqAsbREC5wK4y5vTNKzsGIzXUasyuhO3gVTs7WCdPnQc1i9zU4TW40k2zwghv4jWTJhlDL+Nepy6Da3EE0KqMuOD6V5jd2z2dzNbFT8jYGe9fa5Riva0/ZveP5HzOZUPZz51tL8zX8M3L2LSzxkhpBgtW/ZeINReY29vI25u+azJYPsOliER7ZM9KseGI5I7tZGFefjnz1JTZ93w3hpzjGlbQ6iz8Q6/pxI84kjtmum8P/GHUrCfy9Qi3R1z13aM7ecjZPpVC8ZVt98iDI9q8xRXK2foOJ4fw71e59E+HfiLo3iNVhRhDOTjLcVn/GjxxbeD/C5treYPc3K7QyHpXzK19cpOrWrtEwOeDisbxX4gv9WeO2vJGk8vpk5reirnwGfZVHCx5kjAu7qW5maWZy0rEkk1WyVUgd6JFO6g8CvWgrI+F2jzEfmYG09aarktsAyTSFh1PWt3w5pRvJfMdeBTqy9mrnbhqHtWaXhfwy07LPOPlJr02ytI7UKsKgCs3TINqKijAFdFFbNGARXz2IxHPoj7TCYRUldliJM4z1rTtlORxxTbS1MgBxWtFZ7AOK4OXuem3K/u7BDGSRxxWnCu0Y7Ulvb57VaEDCocEgu+o3atTkDAxQtsx7VP9mPHFUuUwqR7FTBphgZ26cVorbe1P8nb2obijilTkzKe22DiqU2UBya2pkOMAVnywbiNwqHJdAeHm1oc/dWkV2rLIo5rhtc8ICTe8Vem3NkAMrWXcR/IVq4VXFlxozStI8B1fSHt3KFDx3ritVs2iYmvonWtKguomAQeZXk2v6BLA0mVJHavVo4nVXPMxOEUzgYOR7itzQdOk1HUIwikxg81h3MT2c2CMAmvWvhzYxLYvOwG8jivVq1LRuePgsL7TEch0EFgltGkSjhRxWT4k01ZtLnIX95zXRqC43Ecg0y4iE0ToejLXixxHvn6HPJlKg3Y4f4X60NCu3AUGbOOa9I1fx1qUbho4zg14ygfSPETYOAWr1S3f+0bZN2OnWuipFSfMfm1ZulJw7HA+OTcawqahN/rVPOPSsm01aZrYDf+7IwK9QGj2UsjRXJDRyDaB715rqOknw/4h+zSIfsTN8p7V0RSULHMpSkzZ0TW47FWkly3aup0jWRc7iSMnmtnTfAumXFhFOu0o67iM0R+GYYWY28eOwrx6s05aHo4e8Yu5n38zEKVUlD1xV2ygkudscSbMjq1Y+oTXNiJIccjpxUWi6nq17LiRCirwDihU7lOpqdPD5NvdfZXJM/qK4n4k6ebTUreeNAIyvzMPWu9gsliYXT/ADTGqPjKyN/oRCwmSRmzx1Fd+Bm8PiIy6PR/MyxdP21CSW61+4yo7ZZ5f3iBifWtaw0uK0JfaCW7UsdqYmDYrThHmYBrec+Zan6fk1KVCWqIWXZ91Mqetcjr0wkmEQOFB7V2N/eR2lm4ON3auFdfPLSP1J4rgm7bH3Toe2adtQe0WaNWThlHbvXF63G0d6XYcniu7gR0TKjiqd5oy6lFIQP3uOK1oVbHm8RZK8ZhbU/iPOZjg9KhJyK0b3S57GQrKDkVlzMxJAFe3TqJo/AMRhauBvTxEbjVjNxcovQZ7V6VosC21ugVe1cL4ctWurwZGcGvVrS0jijQNxgVx4mo5Kx7WW0be8aFhG0rKFBxXW2tnIUXcvHrWNp8sMMKlXUN6GthdZZEwZUwK8ZUrs+gqVuXS50FhbxgAA8+9aBj4xj8q4V/EqQMSX3f7tV3+I0dqcY/OtHQbFDF8qtc9NtIvmAUHd7itSO0B+/gGvK7f4pIyYG0GtzTPGf2tgxcEVhUotGyxMJ7HoUcEa/epPJVm9qxYfEKTqBjNacdyBHvrnjFK9ytbXLLWwUZFJ5II5rLm1xY881iXnjCO03MzDArNwuzuwPs2/3h080KVRuYVUrkcHvXmmq/FhIXKxDJFZi/Fea4+RoyM9K6oYfS9i8TiqFGemx6lcRRBTtbJ9KwbmMlj0FczB4smufmJwDVj+03mOd+fYUpYdmP1yhUDUIijFsc1zmp6eLqF9yr071rX+rGNcGJj71nlheRseV9qmNOSehzzjSlseO+LdGijjeQHBQ11Hw4uDc6dg8bOKpeN4tlrMKt/C+AiwkPbNe3Uk/ZaniZdQ/4U7LY7wDhuPvVH5Q4FWAvFIVrxJaO6P1mpBr3FseVeO7MWmpxXCdzXovhPw4+saXFNBcEMRyua57x/p3m6aLgDJWuk+DsE9/o8zLciMp2Jr04tukmfjOfYVUcVOy0exZl8OT28rI5zIvIrmviH4duv7Ftb1hmRT8x9K9RvLeXymcuGdT96sXULW51XS7mCUgxup21lCU2zxJrkp6bnl/h3WL97aK2iuHKj3r2Pw5MLiAM45Qc5715V4G0addcktQhYq20Cvf0+HOt2ln562zrCwznFaTw8d0ilXtFJnG31pDeXbTeUpZT92pY9GkijF3MiR/3VXvTb+2ksZHRm2ye9T6LLNMEgu2LxO+AfSs0nEqMosI7Ro0lvJdm1OiA0xFW5ZS2FVxnFdP4g8OWuk2m6K5EvmDOwHpXLIIwqkgjbxW0W1qdUZpGJJOSAMVZil2qDUMrjbwBWTqOrpaRFT94+lNXP0ShKsqpU127M1wEVsr3qjHiQlOw6VWSYTuZTk1biulBzs/SuecWz9JwLfKnJov2xKxlSOKijmW1csTz2FQXF8qx8ZFZqytOck8VkouLOvG4ylhkmncs3lvFqEheVRg1wviS0jspT5Xeuze6wRGK4zxfKu4Kpyxr0qLZ+ccWfVKuF9qlqbfgGzE0m8r1rvtShS3AywHFcb8NG3MkB+Qv3at34jabdaPLE/2gNGw/hNW43Z+a0sTyR0JYPEem2R8qbDSDvSzeONKzt2DFcDDpx1DDxNkt61U1vSJ9KjEjgYrSFJHnV8dJy0PRv+Ew0ZV4QEmsm+1XSb8na2wmvN5NQVLdWVAW71WbVT0wBXbGkrHPPFysd8Dp8bgi7P0zXa+H4z5ayRSBk9jXh8VyJWyzV0Hh7X7nQbkPJKzwE9M8VzVqCNMLjJc2rPpXR7uMqB/FXZ2w8+2IU84rxTQPEQv9txCevYV6Fba2I4FCsd5614lalys+0oYlVIWE1CORXkHcVyN/ZNeB8tgDrXRanqX2hAYzyPvV5T468cm0Rra24l6HFaUaFzhrYx0tht0+k2lwySyAyDtUaeINNsGO62SXPQntXlM2p3F07SufnNV5NTmZlyT8tezCikj56tjJVZbntS+O7XZhLFRWfcePZAx8q0C+9eXR6lI4wpOasfbJQuDnNOVFELEyhszvZ/iFdkAG2BA71f0nx3aXDCO4Hlu3FedWtxvOGNJcxKrgKMFuhrB0UdUMwmdb45kWS1eRCCjdCK6L4c232XQy8i43njNcZ4Yi/t6K40y4f5k5Ut7V3/hfUo7l20vaBFbjbuHciuXEO0bH1mRJ1MV7Q31G1cUYp5QKSB0HrSba8e92fpHO5SZl65ai80ueIjJC5xXF/Du+uLfU5bJJjGmSCBXo7RCVXjbowxXmenyx6J4zHnYW338mvSpy9yx+f8S0OZRqnsk8skGmyxsxPfdXL2Wuzsyxf8swcZrsfFV9D/Z0N7ZqslhIm1ivY15nDdoryJGd0fXI6irppXPg8Qua0lsdXpGo2vh/xNa3jgeUWDMa+rrr42aJqXhNbe3WPzRHt4Ar4n8RhpdE84NkJ0x1qv4K183ANsznjiu/Sx5LTlJtHpPii4Go3EtzG+PmNdf4L0xLnw+ZGiLsDnfjpXnUaoZDGxOGOK+i/CUdv4a+HDieJWnlO5cjnFedNq5vC6PNp/sGlrd317MWSMHCtXzr4g8Yajd6jdS2rmK33nYB3Fep/FrXllso4YQFMhO8CvFZIzIuEHAropQvubSm7HZSa/NNkIhA9ayLpprtjvzVqFgiEYppPWoTPqPrldy5udmb9qlsiFK5WtWLU0MIPl/jWTq0oEfvVGDVkjiCt2rVQvqd0c7xMFbnZtXF/wCbwEwKqi5KggcVSbWISKgbVYicVLp8zJlnNSWs5XNQ3oTb8uSepqHUtCtp9lz54ZzzsqjFOLu5SCPq5rpdQ8F3cNolxE5JAzirk1SRjWq1MfHktoULqdNMsEkgTy5FHUVz914gvNaIimkaXA4zWuZJrqH7PcxFVHBJFEmk2FvJEYpMMwwa6Yq6ufPVYcnux1OYi1O40tyEOAOlVL/xHd6s4jlOUFdJeeDWjeKRpiyTnC81QvPDjaW0kcaeZJmhVYp2ZxvDTfvWKptFmsvkjIwMk1zrQ7piBkgV6NoSyXUiW80ARCMHIq/qHgwC9iSOHbG5GTivSpqDjdSMp4SpP3ktDy/MCnaXII9qt2t7BJmKQk+nFfW2h/s5+H77SbW6mYebIoJrft/2ePC8UkY8tCR7VjVa6HNGnOMrWPmj4Z3bHUXjVi0SnBB7V77pOirNmQnG7oK8/Hg+38PeMNTtLMYQycV7LokKtCi/xqteLi3ZXPr8uw9SzOI8SabJo8bupzvFfPOt2t5NrErm2eRSSc44r6p8a2T3WlTso+dBkVnfCoaTrmmX9pfWkLXcaNhmAzSwdX2js0c+Z0HHY+Q7iIpORjB9KqXEJLYAwTXpniLwTDdeJLwJKYwJCFUU+L4YO+1i7Y75616VSuqbscOGyfF143hE86sUS3+8efSnT3IdhsHFehz/AArEA84mbB45HFVJfh3CkTCKUmZedtJVebYp5PiYStUVjh4pcMDmtEq0yApyR0NWW0NbRzHIfnHUVZnCWNsAg5asZ1Gnsd0MDGC95h4WVpNTCq22XoxHevWNJ0y2sbMiEf6Uz7mavMPAaD+2S8o6mvYILUpO0gHy15+Kktj7rhqhZ80kTHk5PWjAqTGRmmEV5MXqfaSapyaXUbgK4Y9K8n+I1ky6pEYztWQ5yK9aI4xXnvxPiEC20neu+hL3tD5LiKn/ALHJ9ifwhr1/otuLW7zdabIMFDzt960dc0mKzjXUNFcTwTcyIP4a4PRtfDlYZHwoGee/tXYW1y8cBu7U4jHWDsa1blB6o/LVZw9kZy3hkjaHO9HHKehrm9GuG0rX9h4BbpXUq9rqExuYcRT94zxXMeK7C4sLqC+2EITy1dcZcysc8KXImj2KzkSYQSZ/jWvqs6Cb3w7ZyMcRCAHH4V8p/DiyXxAlmocbCQWOelfb+jRWo8Ow27SKyxxhf0rknCzuYznbofn/APFWRl8Tm0XO0MRiuMJ8iRl6KDzXf/FyKNviLfmHlYSTXCRlbhpxxvLZANdsE3Ezcrmh5wIzSNKCpNVy2BUTsccHisUtT1vaWRn6nMZFIrmiztIyitrUCRnmsiEHzGPeuymjmnUctBRG57GjyZCeAatKTUgJHSqaszgnKUGN8PtJFqayycBGr3nTZftIiErDy2XpXiFmMyhvfmvYPDcn2i1iP3torzsXJpH32QVoPSRJ4s0WNbLdbxDnuBXm8kMbiOERu1w0gUAV7RqeHssMdoA6VxOpeH5BLBqdkPngcOVHfFaYTEKaszDOcEqfvUSbV/Ct5oEFm2qW8kUcihoN3c1Y0HR4JdVje9AG7qGpfGvxKuvF1raw6ipRrVQsa4xtI71yf/CRlUyZi8vrWlajzvQ4Msc27VlobPxJhtLLxBD/AGZNGkEa7m2+tT6feaprsUMkNqXt4iNzgVz9u1nenzLw7u5yatXXjo6RAllpkhitiQH2jqK7aNFxpq7Nswqcs3CitD668LLHJoFmMMGEYyfSrmpXq6Vpk13gsEBOa898BfEzQP7Etree+zME5B9ay/GnjuTWFaxsMratwWHeuerPlPmI0686mxy8JXWtduNRBwGbNehaJGEPmZ+XFcd4c05TH5Sjk9TXoGnWflKqY+X0rzK1XnVj7nCKpSgror6pEJIpOMowrxu2Y+CvE9xeqxMMqkbB717zeWR8ogD5a8t8aaElyS4G1l71lh5+zZni0qmq3PLNN1i11DxoJL0GCIybvm6V0niW6vLS+l1K0uI20+BhhB/EK5XWfC8moyBoyRIn8XTNWftl7DYpZNZ71j4JPeu11FOVznpYrGUY2jHQ7TxT8X7a60K1sI9HaCYqCZSvWvOrLXViu5bieUEN29KLuTUtUxHLD8qjCjHQVRbwhcOpYrgema6VUijBTxteeiM2aNru/nvCcxE5FZE8731yIY1J5wMVvTaJfqnkoCsfSui8I+GVtZPMli8xvUjpWNStE+ioZfi5Jc0TR8DeFo7VRPdjax5Ga7iZAjgJ/q/Wi3sCY9zL8g7UjHccDhR2r5+dZyZ99hcNHDx0I5EAY46VGVqzsBGagdSM04FPWV2MEeea81+L7FILf6V6YhIGM815b8ZSR9jAPGOa78HrWsfOcTySwE7HkschZgd+0ryPrXX+HvE0kEqi5bLDgelcWoBGSO9SFmUhgelfS1qKcT8SpVX7VHsNxBBq6i5tGEV0OeOAaydf1u6utJOn3sBRU4EhFcrpHiCS22hmPFdZqHiK0vtJaOdVkcjAry/ZuMj0XUTbOh+DutPbpJZJLx2fPSvorwn8RZrNZ7S7mJVFOCTXxz4MnvNNvzPAh8nPSvXbPxNZXfmiRzHMUwRWdbSRjKFznfGmqf2j4q1a7iO5HJ5rn47W2ktP7RF0sc6fL5ZPJqvdSTR3V64GYCfvVMlxpV1YLaW0XnXrclvSuqnJchi4uOpOSGAoZflqqZNopHvNq1moNs6pTSMzUepqjaR7mapr243E1WtJwrNXXCLRySlrdGkkAqQQCqq3fBIqxbT+acGpcXe7MZS5tyxbW5BIHfpXp/w7lUsYJOo55rgLMAMM9q3PDWota65gHAIrhxEOdWR9HllaNLc9U1S3E5PPyDtVfTEA3AYKDsazn1YrIyucqat2MyuwKHAry4RlT2PtKsoSSe5DqnhWz1ndMYxHIeOBWJb/AA6gt3LOd1d/HEZgNox71r2umB0G7mmsTUi9TNU6c1ax5TN4FiZ+4T2qxbfDmFyAsJZD6ivYrPSLcN+8QEVuQWkCFAkYAHtW7xlV6x2Jjh6cXZnj2k/C2335AaNQcmtLVNNis40tbUAsvBNen6myQQMyAKMVwSR/abp5OmDWLruXxBUoRWsEbPhawVLVVA/fd67i0tAcccjrXGaLqUFrKQzDI4rrrXVYkUnIOaTaHFzkrNFu8CiPbxXEeKLUvDkIMd66W71BXy2cVyOqayjSGNpV+lRO/Qj2UI6sztO8MWusR7EGyTvV2b4bh1CoBlepq54cIabcnQmu3Em5fkOCOtCq2ViPrlWMuWME0eT3Hw2ePJGAaxrvwZcw5AORXsF2zDPzVh3I3ZJrOVWT2PoMvxkXK04JHko8LXaS5kUeXV97KOzQCMAHvXW30p5UkYFczcqZ51HQZrmlWl1Pp6jc0nBltLhFsyvG7FY8bfMw9akvz5EgVDxUABUhsUlYlykyxkhcVWkJzVjzC44HNNKBgeOa2UkN6rQrRk7hXmPxZ/0hov8AZFeoBduS3GK8v+ITCWQiu/Btc9z4ziOp/ssqb3PIUXKlfQ0jNjipJl8q4KdjTcjNfVWclc/HlbmuhY5AOtTktKoCsagwDT0YBuKSUSYTbk2d/wCGdWisrURuATXa2K6brCnAEchGMivGtPkdpfvcV0VvqNxp7KSSE9a8rF0pP4T1KVSPU7i88NzWscqxfvEf8ax7K2t/D0MlxJARdZwMjtWxovitZAgLBvrXTSrp+tweXOiiQ8hq8+M5U/iOzljPRHl8h2rnNZ1xKSeDU9/MI0xnP0rK80sehNevHQ82WoybJqKAZLZqSUkjpSWttI7N2zWyZlYsIQFNWLFszADpmmxWEmME1oWln5By3JqZSI5dTRibaW9qfazm31CKX1OKjjGFY561FcMFVPUHOa5ZHfRlynr9pZw6hbJID8xFT2sItpglZ3hRjcWEZiO445ArYuIjazIZerdq8qaaPvadSMoo6Szwsa1uWsvArmbaY7V5rZs58YzXI1c6o2RvwucitNXCgGsqBw2CTirFxcBFB61Oq0FJr4iPWN91bPGh+Y1wE7XlmsqbCB/ert5b1FUkMA3vXC+J/FMVrFJE20kjqK7KVK559bHQp7mHBqn2OZnlmySema6mx8TeUgbO4Yrxq71KOWR2G7k5612fgm9huRtlBIHrXd7BWOD+04yvY6rWPGrNCwQFTXO6baXGsXHnGY4J6Zo8YvbRQt5RGfauT0LxLJZ3CoSQuaznSVjkeYNyse96HaNp0a5Oa6m1uAEYnvXn2leIIp7aMmQE/WuhTUl8pW3ZFeZVhY9OjVUlc1byTOSKwbq4CA1f+2JPESDWHdMrM3zDArju0evhZ+9cydRkLKWB5rItZEZm8xgCOmatXs+0sByK8f8AHHiO8026KwuVrop0XUaR69bMVRjueh6pKEfcHU/jWedRLR8OPzrxeXxneSqd8jZHvVvTdcub5GCTbT7mvSeDstjx/wDWiJ68NWEUa4YFj15qT7fgBg4yfeuG8HK2r3F1DK5LwjJbPBqSYSxXki+adinpmsHQsarieJ2F1qAWPJYZNea+LpvMfJNbCzyyPtySK5rxTKciPad3rW+HpNSufLZxmv1lOxwmrR7cSCs1WrcvohLAqbwGzWPPA9ueVJB719LD4bHxMJ73HBuKN67sCmEBVB3g57Um0ZBpWsJPexcgmMcgI7Vs3GqNcxLGV6DrXNMzA5Bp6XsqYyRik4cyKjOxvWuom0kGCRXbaPr5KfM3zdua82SaK4Izw1adrKY3G1s1wV8NzLQ9ClXtubLqkygn8qljgjx0qtEwDjPINaPATgV24mn7Oo0clCfPBNmPeuscgAFX7RFMYbFULkB5sHrWnbLiMCuS50WRMoANSbs8U0L3pxXAzUthYecgCkmTdEfpRvO0Zqvc3axr1pWbJbsX9A1/VNHcrbElfSut8OeL59d1byLzh1ryy41aZZV+znA71p+ENUNvryNL95u9Kvh7I78Hj5Xsz6BtpSOM9K2rOU5FczbzDCnPUZrUtbnkYNeM4NM+pjiLx3OvjvI4Uy5rFudfKzyDzBsHvWP4h11NPsSSfmI4rhLZr/VpGcFgrGt4Ub6nBXxzT5UdjP4mWbztrEsvpXmWuy32qXxSMNgmvSdD8PxW0LNc8lvWrBsbGCfeiqea7FFRR5sqcq7PMT4L1VoVZVbmvRPBPhS5srJmnQ7iK6BdWhEYQKvFXIfGUFkQjxjbWVSo0dFLLnA4nXPCGoapM4iDAVhzfDi+gQFiQ9en3njGKX/j2UKT3rLm1x5OZJF/OlzNo61l0Vrc5S10W+0yAMXY7amtvF89vuimDDHTNbseuW5by5WUg0zUtJstTRZLdBuA7d6xcU3ZkOLp7GnoHiaK9/dlsE1o6iFVSytwa8q01nstc8oBgAa9Hupg9uvPbmvPrU0noevg5t7mHeTsA2Oa8M+IUzzai2W6dq9pvJQUcD868i8S+FbnVtReRJMCvSwkUrNnm5rXa0R54WIVsqK3vDDoA2Uq03gO+UH5ga1/DvhS4tg/m4H1r1ZtWPmY27Gx4LvEtr69x8ocU+6I+2SMTwTU1ho4tJWcEbm61aTSRdXYDNjNeXUZ1x5exml4V+bzyhHYVyOtXBlueN7gf7Ne3af4RsoQGnUPmtRdD0iMj/Q0J91rnWKUHZm6wiqq58x3cayDmN0xznFU40+2q0ZOAO5r6sl8MaJqEZjntI1T/ZHNcfrfwjsrlXbT2EZrtp5hHY4q2A5dj52GmPHIwC7wO9VpCUfaR0r1d/h9qejTMGTzUPcc1xniLQpLOcny2A69K9KliY1Opxyw7gtUcy53dKTyw3enMMPTGUg57V2pnHKLTEKlOQa1NEMk1yA2SmOTWVuNdTodsEtyBwX5ya6KEOaevQxqTtHQ0zgYcdPSr6ODFn2qjEA24H04p8UhRGRuta46jzw5luvyIw07S5X1KE3zXP41txHES1hrlrn8a2k4QV8+lqetYmBp2aiBp2cetVy3L5rCyttjJrm72XzHIrUvrwKpUGsJn3OT1PpXTCNjnnK43bswWNS2M7RahDIAcAg1ZtNJnvxnaQPeuns/D8cEamQDIrWrK6IjG0j0zR74XlnFJ/sgVuWcuJK4nR7pYAsKn5RXV2UgLg149Ran0FKpaBH4ptTdJH161q6RYiKzUqPmx6VPNafbUUDtWvYW6xQqprH2tlYShzvmOU1M6m0gjjztqvBp2ovkFiDXoEtgZACoA461lmzngnzkkVCqXZ6dFWOctvDuoTSEtKRT28M30zESSHANdlbzuCAF5q1cO8uNoAra6Z6tOStqcfa+DpzwZsCi68MpbnDzZ/GutUsBywBqnNZCdyXeplUSQSimcxD4atpmGCSRXS2Gmpp0LMozgVbsLOGI4ABNXnHyMpXivPqVLmHs0zgbDS/P1qW4dOM+la140ce9e1bEkSQAlFAY1z+q/KrE8E1lHUlT9m7HO38mH2Z+U1QWwCsSehresPD0+vQSzQgnyvSsyQNAWhk4dDjmvRpQ0PLxr59SuLNc0rWS+lTI4NTbhVpnn3M82aqeBU0FlHvDHrVs7cA0wr8wYHiomx3N62kEcQB7U43XNZ63Csg56VFJeKoxXBOhzNyN1W5VY2ILhFfOeadJdDqDXMtenI2mtKFi8QJNYugaQxBo/aN4wQCPcVk3+iaVqSlbiBcn2qwkuMg1HKRnrmrgnT2NZyVRanA618J7K9YtZsI6871j4aarYFjHG0iD0r6A3EDg4pxlOApAdT616dLFziedVw8ZHysulzpcrBNAyHOCSK6eFBEigrmNBius+IF7a3GorbW8CpLCfnZR1rlHwOFJweor7TBRfslOS1l+R8tibKo4x6DQSpBHUU9vm+buetMpyMBwehrukro5U7FOLdHd4XqfWtd540UFjlvQVSNj9puooy/lvI2FavSrL4e2+lwRzX8gdnGQM5r5nE0fYydtuh72Hn7VLuedS3jqP3VtI59QKrPe6gUY+SVA7EV7NBaWtrGRHZIy+pFcvrkcZlLCIKB2ArCErm84WPK3eR5N3Jkb+Gun0Hwy8jC5nBAPODWxYeGYnuPtrAbeu2uiKhgFQbVHatuaxioXKS28cKgIoAFShcrz0qWRcUKvFZOVy5x1IEPlOrDucV1NjeY8uNuGaubUL58Qb7oNdDe2+3yZ4vugdq46p6lGF4naWTAIq55rZiZWAwa4S11Inac9sV0en3JbBJrhlG+pqpcnunTQy5GzNNlDc7RmordRIQQeatfPEfWuVux2Qncxbq9e2JyMGqH9o3twCErqDo41TGeK3LDw7YxINzDI60/bWR1K72OAtrfUZOSTWpDazbPnJzXeNYWESHDCsK+EUbEoRiueVa56EKUmjJiH2cZJ5oa+UqxPQUSjzATnisa+lWNWRTyaqnHmZhVTpLmYXerIhLlhgVyGqay1/N5cR/Kqes3UiMY8nmpNGsdi+e4zXVyWZxwftWen/Cq8itZjaS4Pmdc1b+JngNbYHUrUZQ8uF7V5zput/wBi6zDIW2q7AV9P6dawaz4bVpsSJMnNdlNmGKjyo+R7edmmYIP3Q65qVJ1aRlT7vet74jeDb7Qr+SfT4ybTJJUCvPLbX1aRo3TyiOGzxWypniXOqBJ4U5Wg5HU8VkR3gdQY5Rt+tTJcMOWORUTphzF0uf4TUbse9NW4VhxQzhqSSSIdxFbLY7VuWJygFYDEJg1t6bJlRXNNoqF7luVMGq0nBq7Lgj3qlL1rNWe51XaGMTis3WNWh0uxmkkcBypCj3q/NKkMTSSNtReSa8m8WawusaqGjY/Zk4x2NengMIsRUs9lv/kcOKxLow82Y88ssshuZTukcnmoCcknuafK2Wwp+QdBTK+3itD5dvUKKKKoRIC0gABw69D6V6F4N8QR3qJY6hKzNH90uetec9CD6VMszRypPGcSJ3FcuIoKrBxZ00KzpT5kesazcok3lQviPviuXaRnudineh6k1zlz4ikKgyE7jwTXQ6Avnxecx61806cqb5ZHuOopq8TTjj2cA8elOkOBT2+XNQtIKLjiDKXTKfrTDKqKAfvmkeZtuF6VVu5Y9gH8dOMRTbbNPTdNn1jUktEGe5I9K6xrIQGWwk6Jx71t/CrQxb2g1ecZL8DNZeqy+br19IOm7iuautD28BrozDaE2U2x8+X2NdBpk/I3n5B6VWuYku4CWHzjpWbp9y9tclZc7K4lsddfCuVVyjsehWNwjplWOBWn55RAeo965WwvI5P9WflrWkugYwoNcs4nZSwt1ZG9aXeBlDzVuO/JyAawLOZYkzmrKzqvIPXmuSaPRo4GUdWak102Dk8Vm3L7x97imvfJjk1iahfqG+VxWUYNs3qVlSVi1cXfkRkKwrnr648gGd2yKS9uVMJbfz9a5a5vZb2T7LklWNejTjy6ng1sQ6z5Ogo83XL7Kr+6B6iumMKWsIiTpjnNGjWMekW/IBZhTp5Q24+tE56no4ekox2OQ8WDbDHMhw8bA19NfBbXzqfh+3EjBioAxXzTryiW0lU9cEivSv2ctYxvs3blT0Nb09TxMwk7ntXjHTo3LSeUGRuoI4rxDxJ8INP8QO9zbZinPOE6V9Ja3GtzpxGPmxXnlqjW8zpnBzXVDmW548rdD5f8Q/DfWvC6tMheWIdFHWuctvEE0R8u4HlkcEPX2Xcaat7GyugdmHIIrzPxV8E7PXZGlVPLkPpxXZGz3OWUmjxi31i3mwFb5z37VeS5AOCwP0qXxN8I9W8NxGaFWeJe4rghqclmzK+fMXjBq3h+bVEe0O8Z2bAHStzTX2qMg5ry+DxNNGwdh7YrsdG8XWzqolwDXBWwkuhtTqI7YASDOcVQnJWTHT3p9tqNrcgFJBz2zXK+NPEyaWHtYjuunGMD+H3rmoYSpOfs1q2dFStGEedszPG/iRVgOm2zA7/9Yw7VwLgRxrGMH3p8gO1nlYtK/OTUFfc4XDwoU1CP/Ds+Yr1pVZ80gooorsOYKKKKAClBwc0lFACSwpMoyOM5Nd34ent57JY4yA8fUVwwO05FWLS7ks5xLCSMdRXHiMOqq8zpo1nB+R3824gntVN5RkDkn2rQ8JWb+NLgQW8yxSA4Kt3r2iw+Edppluski+bc4ye9eF7GSdpLU9iNVNXR45YeHL7Uyu1NqHua6rTfAMQlj+0Dc1egjSUsjt4XHYVPaWhNwrKM1bjYqL5mWFtI9L0aK3iG2NOcV4xcX/n+IbtVPAbmvZ/FczW2nZPDYr5usdS3+I73J/jriqK57eG9074kAg54qvNEtyTtGDTPM8xQc1PFhORXE1bQ9lVrqxSikl01j125rZi1lWh5zmqzosy8jNQmBRwFrJxuddGq4u5rWusI52lulakerwgcvXI/ZgnIzTHQgcMa5p0z2o4pSjZHQ6jrceDsNc/PeS3GSCaqOdv3uaalwVbgcU1BI82rT9o9Rki3UjY3HFbWi6WDl3X5x0NQ2ltJcyBgOK6i3iFvGoI5pSqK1iPqtOC5luNlT5BuqhPt2GtCeTcvFY90xCtXMrtidRRRzGtyFyyqe1a/wOvZIPF0kan5TWBqDEu/0rX+Cv8AyOj/AFr18PC58xjJczPtS1TzLf8AecgiuE1q1+z6luXhSa9Gs4s2i59BXG+KrcpKHArumkjzE7iW8ZjRZACQR1q7G0bfeAzUnh2dLi3EUgGBVq40hmkZ4+lKCuctXQy761tbm3eCdA8TjHIrwT4gfAuHUpJLzSNqt1217rdxyRE7u3ase5l4LLJtb0zXdCbWhwykfEuueF9T0K4aG5t2wDjIFUrPSNUunAgtpD9Fr7B1PStP1RT9viRgpyTXmXj3x5ong6yNnokUM2oyjarAZ8v61uoSqOyJVTl1Z5PeR3vhqBftMmLhx8qA9K5iW5kuZ2ubhi8p6MetTajf3Wpym61CTfcMckDpVEnccmvSoYeNNab9zmq1pT32BmLnJ/KkoorsOYKKKKACiiigAooooAKUEr0pKKAL1je3WnSC40+6aC4U5BFfSXwm+M1jqtoumeIrr7Ldrwsx/jr5fqRFjIJJKydmHUVjOmpLU1jNp6H3LqdpG6LcW6LPG/Idec1X023e6lEaRbHr5r8C/GjWvB9k1lNm6sjwGk5IFfRvw18W6T4ikguoryJJHHzQs3zE+wry61GUPQ9XD1otmV8QYJLa0ZGJIA618pxSmHxFd5ONz8V9z/FLw/v0d5/LK7lyMjrXwnqebbxRMjDoxrypo9+lUPRrW4ElupB5q7BIxPPSud0+4/diugtXBUVyyjd3O6E7amjHJjA6VKRuGQ1U+pwKcCyd6xaO6Na6sSOhJ5eoWiIFPEmetTLC8mMdKxkdVGajcoPb7/4antNKeVwSvy1qwWB43Cr0SeUdo6VjJ6G8qxJZ2kdsgA61c8oOCTUUa7sGrXASuNx1uc7k29zPljCg1h37YVsVs3coGa5nUZ+GxWsI6nPVlZHM3zM0r8cV1nwKtfO8YSEDNcxcrw7H+6a9L/Z500Nqst2R3r26GiPAxE9T61t0K2qgDnArmPE8O+HOMmuphZvKH0rn9dQtE1a1Dz4O5xdpdS27YRyoFb9ve6jIoEGXJ9q5S7lFtHPJOD5aDPFeUeIf2jdR09ZtO0W3UtGdu4jmt8PC5hiHoe9XtrLgz6lcx26Dk/NXnXi74oeFvDkMgguVu7kD7vvXzd4g+IOv62zS6hqMqlv4EbiuKmllvJCztn3avXjhU9WeW6ltDvfFPxa1TXJ5Ftd1tE3GF7iuAZz5kkkpLzvySTmmiQICFGTUfXrXfCmoqyOeUrisxY5JpKKK1MwooooAKKKKACiiigAooooAKKKKACiiigB3muF2jG30q1YXlzpd5FeafcPHeJypDcA1ToBKnIOD60muw0z3fw3+0rq0NiNK8WQHUzINizD/AJZivKPGk1nceIDe2MgeKQ5OO1YizHbtYZB6moxGAGKD5BXn1sFCpqtH+B6FHGTp76o7DSpi8ANdJYzdK85tdRnsGGAGBHSus0nxBYOAHZvN7ivErYOtT1tdeR7dDHUp6Xs/M7aGMyj5etXIdNkk61Do95FPGCgyPeultWBHSvLnpuexCdzKGk461biiSLGR0q9KMioGwO1YNm/O0PDqw4FNMfeowQKeG4rNotVGWIeBSSy4BpI24qteNgdcVHKX7SyM67lyTWJOvmNV6Z8uRmoXi+XI61pCOpzVKt0YeppttHYdele6/ATSfI01JdvLHNeJapDv8mAHl2FfS3gK4svCfheO9v8AKW0SBmK9a9ijE8OvM9gQBYRn0rD1c74m24wOuTivLPGf7UfhPRNPU6KJbi+cfIknQ18+eNf2jvFnjS2MHkLpqE4DwnBNd6wdSp0sjzfrMIeZ7rr/AI78N6H9uTUdRjaUKQtvnJJr5D13Vxf67eXWnx+VBI5IX2rMune7l82/laec872PNRtKTwo2/SvToYWNPbVnFWxEqnkLJ97e7bmPUUwsTwOBTepyetFd6Rx3CiiimIKKKKACiiigAooooA//2Q==";var mh="data:image/jpeg;base64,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";var gh="data:image/jpeg;base64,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";var d0=[[hh,"Malek Mejaouel"],[uh,"Emna Benbader"],[dh,"Farah Hannechi"],[fh,"Rahma Makni"],[ph,"Youssef Othman"],[mh,"Zeineb Sghaier"],[gh,"Chahed Bensmida"]],mi=window.DATA,Ct=(i,e)=>i.querySelector(e),Pn=i=>String(i).replace("-","\u2212").replace(".",","),ko=i=>i.toLocaleString("fr-FR").replace(/\s/g,"\xA0"),Ls=i=>Pn((+i).toFixed(1)),Us=i=>i.reduce((e,t)=>e+t)/i.length,gi=(i,e,t,n=0)=>`<svg viewBox="${n} 0 ${i-n} ${e}" role="img">${t}</svg>`,Xe=(i,e,t,n="",s="start")=>`<text x="${i}" y="${e}" class="${n}" text-anchor="${s}">${t}</text>`,Ns=(i,e,t=4)=>`<polyline points="${i.map(n=>n.map(s=>s.toFixed(1)).join()).join(" ")}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linejoin="round"/>`,_h=(i,e,t,n=0)=>{i.innerHTML=e.map(o=>`<button>${o}</button>`).join("");let s=[...i.children],r=o=>{s.forEach((a,l)=>a.setAttribute("aria-pressed",l===o)),t(o)};s.forEach((o,a)=>o.onclick=()=>r(a)),r(n)},f0='<p class="key"><span><i style="background:#1240e0"></i>pousser \xE0 gauche</span><span><i style="background:#9aa6c4"></i>ne rien faire</span><span><i style="background:#ff5a36"></i>pousser \xE0 droite</span></p>',Zt=i=>70+(i+200)*4.6,Bo=(i,e)=>[-200,-170,-140,-110].map(t=>`<line x1="${Zt(t)}" x2="${Zt(t)}" y1="${i}" y2="${e}" stroke="${t==-110?"#d92f40":"#dcd8e8"}" stroke-width="2" ${t==-110?'stroke-dasharray="6 5"':""}/>`+Xe(Zt(t),e+22,Pn(t),"q","middle")).join(""),qn=(i,e)=>`<a href="${i}" target="_blank" rel="noopener">${e}</a>`,p0=()=>{let i=(n,s,r,o,a,l="#f3f1f9",c="#2b2350")=>`<rect x="${n}" y="${s}" width="230" height="${r}" rx="6" fill="${l}"/><text x="${n+14}" y="${s+r/2-4}" class="b" style="fill:${c}">${o}</text><text x="${n+14}" y="${s+r/2+17}" class="q" style="fill:${c}">${a}</text>`,e=n=>`<path d="${n}" fill="none" stroke="#5d5680" stroke-width="2.5" marker-end="url(#ah)"/>`,t=(n,s)=>Xe(n,16,s,"b").replace("<text",'<text style="fill:#d92f40"');return'<svg viewBox="0 0 1120 392" role="img" aria-label="Les \xE9tudes appellent experiments.py, qui lance pipeline.py. Le pipeline utilise la grille, l\u2019agent, l\u2019entra\xEEnement et l\u2019\xE9valuation. Les r\xE9sultats vont dans des fichiers CSV, puis dans les figures."><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#5d5680"/></marker></defs>'+t(0,"\xC9tudes")+t(297,"Plusieurs graines")+t(594,"Un essai")+t(890,"C\u0153ur de l\u2019algorithme")+i(0,34,62,"study_hyperparams.py","Teste les r\xE9glages")+i(0,134,62,"study_bins.py","Teste les bins")+i(0,234,62,"final_eval.py","Score final")+i(297,134,62,"experiments.py","R\xE9p\xE8te avec chaque graine")+i(594,34,62,"config.py","Tous les r\xE9glages")+i(594,134,62,"pipeline.py","Construit, entra\xEEne, \xE9value","#2b2350","#fff")+[["discretize.py","Grille"],["agent.py","Q-table, \u03B5-greedy, Bellman"],["schedules.py","Baisse de \u03B1 et \u03B5"],["train.py","Boucle des parties"],["evaluate.py","Examen sans apprentissage"]].map(([n,s],r)=>i(890,34+r*72,58,n,s)).join("")+i(297,300,62,"results/*.csv","Scores et r\xE9glages","#ffe9e4")+i(594,300,62,"Figures","Rapport et ce site","#ffe9e4")+e("M230 65H262V152H293")+e("M230 165H293")+e("M230 265H262V178H293")+e("M527 165H590")+e("M709 96V130")+e("M824 165H862")+'<path d="M884 34H872V380H884" fill="none" stroke="#5d5680" stroke-width="2.5"/>'+e("M412 196V296")+e("M527 331H590")+"</svg>"},jt=[{name:"D\xE9part",kind:"open",html:'<h1>La voiture qui a appris \xE0 se balancer</h1><p>Son moteur est trop faible pour monter la colline. Personne ne lui dit comment atteindre le drapeau. Le Q-learning tabulaire trouve le chemin.</p><div class="row"><button class="main" data-next>D\xE9marrer</button></div>'},{name:"\xC9quipe",kind:"page",at:-.86,html:`<h2>Notre \xE9quipe</h2><p>Sept \xE9tudiants d\u2019ESPRIT, un projet de Machine Learning.</p><ul class="team">${d0.map(([i,e])=>`<li><img src="${i}" alt="Photo de ${e}"><b>${e}</b></li>`).join("")}</ul>`},{name:"Article et r\xE9f\xE9rences",short:"Article",kind:"page",at:-.86,html:`<h2>L\u2019article de d\xE9part et nos r\xE9f\xE9rences</h2><div class="refs"><section><h3>L\u2019article de d\xE9part</h3>
<p>S. T. Chavali et al., <i>Modelling a Reinforcement Learning Agent for Mountain Car Problem Using Q-Learning with Tabular Discretization</i>, IEEE MysuruCon, 2022. ${qn("https://doi.org/10.1109/MysuruCon55714.2022.9972352","doi.org/10.1109/MysuruCon55714.2022.9972352")}</p>
<ul><li><b>Ce qu\u2019il fait :</b> Q-learning avec 12 bins, quatre r\xE9glages test\xE9s, score de \u2212108.</li><li><b>Ce qui manque :</b> un seul essai par r\xE9glage, pas de nombre de parties, pas de formule de d\xE9croissance, et aucune \xE9tude du nombre de bins.</li></ul>
<h3>Travaux li\xE9s</h3><ul>
<li>A. W. Moore, <i>Efficient Memory-Based Learning for Robot Control</i>, th\xE8se, Cambridge, 1990 : <b>invente Mountain Car</b>.</li>
<li>C. Watkins et P. Dayan, <i>Q-learning</i>, Machine Learning, 1992 : <b>l\u2019algorithme que nous utilisons</b>.</li>
<li>R. S. Sutton, <i>Generalization in Reinforcement Learning</i>, NeurIPS 8, 1996 : <b>r\xE9sout Mountain Car avec le tile coding</b>.</li>
<li>P. Henderson et al., <i>Deep Reinforcement Learning That Matters</i>, AAAI, 2018 : <b>pourquoi il faut plusieurs graines</b>.</li>
<li>R. S. Sutton et A. G. Barto, <i>Reinforcement Learning: An Introduction</i>, 2e \xE9d., MIT Press, 2018 : <b>le livre de r\xE9f\xE9rence</b>.</li></ul></section>
<section><h3>Donn\xE9es</h3><p>Aucun jeu de donn\xE9es externe. L\u2019agent cr\xE9e ses donn\xE9es en jouant dans <b>MountainCar-v0</b>. Nos r\xE9sultats sont enregistr\xE9s en fichiers CSV dans le d\xE9p\xF4t du projet : ${qn("https://github.com/malek-mejaouel/mountain-car-qlearning","github.com/malek-mejaouel/mountain-car-qlearning")}</p>
<h3>Documentation technique</h3><ul>
<li>Gymnasium, MountainCar-v0 : ${qn("https://gymnasium.farama.org/environments/classic_control/mountain_car/","gymnasium.farama.org")}</li>
<li>M. Towers et al., <i>Gymnasium</i>, 2024 : ${qn("https://arxiv.org/abs/2407.17032","arXiv:2407.17032")}</li>
<li>NumPy : ${qn("https://numpy.org/doc/","numpy.org/doc")}</li>
<li>pandas : ${qn("https://pandas.pydata.org/docs/","pandas.pydata.org/docs")}</li>
<li>Matplotlib : ${qn("https://matplotlib.org/stable/","matplotlib.org")}</li>
<li>three.js, pour ce site : ${qn("https://threejs.org/docs/","threejs.org/docs")}</li></ul>
<p class="note">La liste compl\xE8te des 15 r\xE9f\xE9rences est dans le rapport.</p></section></div>`},{name:"Environnement",short:"R\xE8gles",x:-1.5,html:'<h2>Monter tout droit est impossible</h2><ul><li><b>La voiture conna\xEEt</b> sa position et sa vitesse.</li><li><b>Elle peut</b> pousser \xE0 gauche, ne rien faire ou pousser \xE0 droite.</li><li><b>Chaque pas co\xFBte 1 point</b>, et la partie s\u2019arr\xEAte apr\xE8s 200 pas.</li></ul><p>Avec des actions au hasard, les 100 parties de test ont fini \xE0 \u2212200. Le drapeau n\u2019a jamais \xE9t\xE9 atteint.</p><h3>Nos objectifs</h3><ol><li>Apprendre \xE0 la voiture \xE0 atteindre le drapeau.</li><li>Refaire l\u2019exp\xE9rience de l\u2019article avec plusieurs graines.</li><li>\xC9tudier l\u2019effet du nombre de cases de la grille.</li></ol><div class="row"><button class="main" data-run="random">Voir une conduite au hasard</button></div>'},{name:"Discr\xE9tisation",short:"Grille",x:-1.3,html:'<h2>On d\xE9coupe les \xE9tats en grille</h2><p>Position et vitesse ont une infinit\xE9 de valeurs, mais une table est finie. On garde donc seulement la case de la voiture.</p><div class="row pick"></div><label>Position <input id="gp" type="range" min="-1.2" max="0.6" step="0.01" value="-0.5"><output></output></label><label>Vitesse <input id="gv" type="range" min="-0.07" max="0.07" step="0.001" value="0.01"><output></output></label><div class="g"></div>',init(i){let e=20,t=Ct(i,"#gp"),n=Ct(i,"#gv"),s=()=>{let o=+t.value,a=+n.value,l=Is(o,-1.2,.6,e),c=Is(a,-.07,.07,e),h=300,d=h/e;t.nextSibling.textContent=Pn(o.toFixed(2)),n.nextSibling.textContent=Pn(a.toFixed(3));let f=`<rect width="${h}" height="${h}" x="30" fill="#f3f1f9"/><rect x="${30+l*d}" y="${h-(c+1)*d}" width="${d}" height="${d}" fill="#d92f40"/>`;for(let m=0;m<=e;m++)f+=`<path d="M${30+m*d} 0V${h}M30 ${m*d}H${h+30}" stroke="#fff" stroke-width="1.5"/>`;f+=`<circle cx="${30+(o+1.2)/1.8*h}" cy="${h-(a+.07)/.14*h}" r="5" fill="#2b2350"/>`+Xe(180,325,"position","q","middle")+'<text class="q" text-anchor="middle" transform="translate(18 150) rotate(-90)">vitesse</text>'+Xe(365,60,"La voiture est dans la case")+`<text x="365" y="112" style="font-size:46px;font-weight:700">(${l} ; ${c})</text>`+Xe(365,175,`${e} \xD7 ${e} = ${ko(e*e)} \xE9tats`,"b")+Xe(365,205,"\xD7 3 actions")+Xe(365,235,`= ${ko(e*e*3)} nombres \xE0 apprendre`),Ct(i,".g").innerHTML=gi(600,335,f)};t.oninput=n.oninput=s;let r=[8,20,30,60];_h(Ct(i,".pick"),r.map(o=>o+" bins"),o=>{e=r[o],s()},1)}},{name:"Q-table",x:-1.1,kind:"memory",html:`<h2>La Q-table est la m\xE9moire de l\u2019agent</h2><p>Chaque colonne est une case de la grille. C\u2019est la vraie table d\u2019un de nos agents entra\xEEn\xE9s.</p><ul><li><b>Hauteur :</b> co\xFBt estim\xE9 restant avant le drapeau. Plus c\u2019est bas, mieux c\u2019est.</li><li><b>Couleur :</b> l\u2019action qui a le meilleur score.</li><li><b>Cases p\xE2les :</b> jamais visit\xE9es.</li></ul>${f0}<p>Au d\xE9but, elle est remplie de z\xE9ros. Les vrais scores sont tous n\xE9gatifs, donc les actions jamais essay\xE9es semblent attirantes et l\u2019agent explore.</p><p class="note">Faites glisser pour tourner. Pointez une colonne pour lire ses trois scores.</p>`},{name:"Entra\xEEnement",short:"Entra\xEEner",x:-.9,html:'<h2>Apr\xE8s chaque action, il corrige sa m\xE9moire</h2><p class="eq">Q(s,a) += \u03B1 [ r + \u03B3 max Q(s\u2032,a\u2032) \u2212 Q(s,a) ]</p><p>Ancien score : \u221250. La r\xE9compense est \u22121 et le meilleur score suivant est \u221240, donc la cible est \u22121 + 0,99 \xD7 (\u221240) = <b>\u221240,6</b>.</p><label>\u03B1, apprentissage<input id="al" type="range" min="0" max="1" step="0.05" value="0.1"><output></output></label><p class="big"></p><p>Au d\xE9but, il explore beaucoup et fait de grandes corrections. Ensuite, les deux diminuent :</p><div class="g"></div><p class="note">L\u2019article ne donne pas sa formule de d\xE9croissance. Cette formule logarithmique est notre hypoth\xE8se.</p>',init(i){let e=Ct(i,"#al");(e.oninput=()=>{e.nextSibling.textContent=Pn((+e.value).toFixed(2)),Ct(i,".big").textContent=`Nouveau score : ${Pn((-50+e.value*9.4).toFixed(2))}`})();let t=r=>50+r*.43,n=r=>150-r*135,s=r=>Array.from({length:121},(o,a)=>{let l=a*10;return[t(l),n(Math.max(r,Math.min(1,1-Math.log10((l+1)/100))))]});Ct(i,".g").innerHTML=gi(620,185,'<path d="M50 15V150H570" fill="none" stroke="#dcd8e8" stroke-width="2"/>'+Ns(s(.1),"#1240e0")+Ns(s(.01),"#d92f40")+Xe(42,22,"1","q","end")+Xe(42,155,"0","q","end")+[0,500,1e3].map(r=>Xe(t(r),174,r,"q","middle")).join("")+Xe(300,45,"\u03B5 exploration, jusqu\u2019\xE0 0,01").replace("<text",'<text fill="#d92f40" style="fill:#d92f40"')+Xe(300,70,"\u03B1 taux d\u2019apprentissage, jusqu\u2019\xE0 0,1").replace("<text",'<text style="fill:#1240e0"')+Xe(570,174,"\xE9pisode","q","middle"))}},{name:"\xC9valuation",short:"Examen",x:-.7,html:'<h2>L\u2019examen : on n\u2019apprend plus</h2><ul><li>L\u2019apprentissage est arr\xEAt\xE9.</li><li>Aucune exploration au hasard : toujours la meilleure action connue.</li><li>100 parties, avec les m\xEAmes positions de d\xE9part pour chaque agent.</li></ul><p>Les scores d\u2019entra\xEEnement sont irr\xE9guliers, car l\u2019agent explore encore. L\u2019examen mesure ce qu\u2019il sait vraiment.</p><div class="row"><button class="main" data-run="trained">Voir un agent entra\xEEn\xE9</button><button data-run="random">Comparer avec le hasard</button></div><p class="note">L\u2019agent entra\xEEn\xE9 joue en direct avec sa vraie Q-table. Sa position de d\xE9part change \xE0 chaque fois.</p>'},{name:"Pipeline",x:-.5,html:'<h2>Une seule recette, toujours les m\xEAmes \xE9tapes</h2><ol class="flow"><li><b>Configurer</b><span>Tous les r\xE9glages sur une fiche, fixe pendant l\u2019ex\xE9cution</span></li><li><b>Construire</b><span>L\u2019environnement, la grille et une Q-table vide</span></li><li><b>Entra\xEEner</b><span>Des milliers de parties, une correction par pas</span></li><li><b>\xC9valuer</b><span>100 parties sans apprentissage</span></li><li><b>Enregistrer</b><span>Scores et r\xE9glages vont dans des fichiers de r\xE9sultats</span></li></ol><p>Si deux r\xE9sultats diff\xE8rent, la cause est le r\xE9glage ou la graine, jamais une proc\xE9dure diff\xE9rente.</p>'},{name:"Architecture",short:"Archi.",kind:"page",at:-.4,html:`<h2>Un module par r\xF4le, un seul pipeline pour tout</h2><div class="arch">${p0()}</div><div class="facts"><p><b>Outils</b>Python, Gymnasium, NumPy, pandas, Matplotlib. Notre propre code de Q-learning, sans biblioth\xE8que toute faite.</p><p><b>28 tests automatiques</b>Avec pytest : grille, mise \xE0 jour de Bellman, examen sans apprentissage, r\xE9sultats r\xE9p\xE9tables.</p><p><b>Reproductible</b>Chaque agent a son propre g\xE9n\xE9rateur al\xE9atoire. M\xEAmes r\xE9glages et m\xEAme graine : m\xEAme r\xE9sultat.</p></div>`},{name:"Graines",x:-.3,html:'<h2>Un seul essai peut \xEAtre un coup de chance</h2><p>Une graine (<i>seed</i>) fixe le hasard, donc un essai peut \xEAtre r\xE9p\xE9t\xE9 \xE0 l\u2019identique. On entra\xEEne plusieurs agents avec des graines diff\xE9rentes et on les compare.</p><div class="g"></div><p>Avec les m\xEAmes r\xE9glages, les cinq agents de d\xE9part ont jusqu\u2019\xE0 <b>55 points</b> d\u2019\xE9cart. C\u2019est pourquoi on donne des moyennes.</p><ul><li><b>Graines 0 \xE0 4 :</b> choisir les r\xE9glages.</li><li><b>Graines 100 \xE0 109 :</b> mesurer le score final.</li></ul>',init(i){let e=mi.baseline;Ct(i,".g").innerHTML=gi(560,265,Bo(5,225)+e.map((t,n)=>{let s=30+n*36;return Xe(0,s+6,"Graine "+n,"q")+`<circle cx="${Zt(t)}" cy="${s}" r="10" fill="#2b2350"/>`+Xe(Zt(t)+(t>-135?-18:18),s+6,Ls(t),"b",t>-135?"end":"start")}).join("")+Xe(-8,216,"Moyenne","b")+`<rect x="${Zt(Us(e))-3}" y="197" width="7" height="26" fill="#d92f40"/>`+Xe(Zt(Us(e))+16,216,Ls(Us(e)),"b"))}},{name:"R\xE9glages",x:-.1,html:'<h2>On change un seul r\xE9glage \xE0 la fois</h2><div class="row pick"></div><div class="g"></div><p class="big" style="font-size:22px"></p><p>Les traits fins montrent l\u2019\xE9cart entre 5 graines. Beaucoup de diff\xE9rences sont plus petites que cet \xE9cart : ce sont donc les meilleures moyennes, pas des gagnants prouv\xE9s.</p>',init(i){let e=[["gamma","\u03B3 futur","Avec un \u03B3 faible, un drapeau \xE0 plus de 100 pas ne compte presque pas."],["alpha_min","\u03B1 apprentissage","Trop faible, il apprend trop lentement. Trop fort, c\u2019est instable."],["eps_min","\u03B5 exploration","Pas de diff\xE9rence claire entre les valeurs test\xE9es."],["decay","D\xE9croissance","La plupart des diff\xE9rences sont dans le bruit."]];_h(Ct(i,".pick"),e.map(t=>t[1]),t=>{let n=mi.settings[e[t][0]],s=Math.max(...n.map(r=>r[1]));Ct(i,".g").innerHTML=gi(560,n.length*44+35,Bo(0,n.length*44)+n.map(([r,o,a],l)=>{let c=l*44+8,h=o===s;return Xe(56,c+20,Pn(r),h?"b":"","end")+`<rect x="70" y="${c}" width="${Zt(o)-70}" height="28" fill="${h?"#d92f40":"#b9b2d3"}"/><path d="M${Zt(Math.max(-200,o-a))} ${c+14}H${Zt(o+a)}" stroke="#2b2350" stroke-width="2"/>`+Xe(560,c+20,Ls(o),h?"b":"","end")}).join("")),Ct(i,".big").textContent=e[t][2]})}},{name:"Bins",x:.1,html:'<h2>La meilleure grille d\xE9pend du temps d\u2019entra\xEEnement</h2><p class="note">Notre contribution originale. Score moyen, 5 graines. Un bin est un intervalle de la grille.</p><div class="g"></div><ul><li><b>Pas assez de bins :</b> des situations diff\xE9rentes se ressemblent. Avec 8 bins, le drapeau n\u2019est jamais atteint.</li><li><b>Trop de bins :</b> chaque case re\xE7oit trop peu de visites.</li><li><b>Plus d\u2019entra\xEEnement</b> fait passer la meilleure grille de 20 \xE0 30 bins.</li></ul>',init(i){let e=s=>45+(s-8)*9.2,t=s=>225-(s+200)*2.6,n=(s,r)=>{let o=mi.bins.filter(l=>l[1]===s),a=Math.max(...o.map(l=>l[2]));return Ns(o.map(l=>[e(l[0]),t(l[2])]),r)+o.map(l=>`<circle cx="${e(l[0])}" cy="${t(l[2])}" r="${l[2]===a?10:6}" fill="${r}"/>`+(l[2]===a?Xe(e(l[0])+(s>9e3?0:-14),t(l[2])-(s>9e3?18:10),`${l[0]} bins : ${Ls(l[2])}`,"b",s>9e3?"middle":"end"):"")).join("")};Ct(i,".g").innerHTML=gi(620,275,[-200,-170,-140].map(s=>`<path d="M45 ${t(s)}H560" stroke="#dcd8e8" stroke-width="2"/>`+Xe(38,t(s)+5,Pn(s),"q","end")).join("")+n(5e3,"#7b719f")+n(15e3,"#d92f40")+[8,20,30,40,60].map(s=>Xe(e(s),252,s,"q","middle")).join("")+Xe(300,274,"bins par dimension","q","middle")+Xe(415,60,"15\xA0000 \xE9pisodes","b").replace("<text",'<text style="fill:#d92f40"')+Xe(380,192,"5\xA0000 \xE9pisodes","b").replace("<text",'<text style="fill:#7b719f"'))}},{name:"Figures",x:.3,html:'<h2>D\u2019abord il atteint le drapeau, puis il va plus vite</h2><p>Score moyen de 10 agents pendant l\u2019entra\xEEnement.</p><div class="g"></div><ul><li><b>Plat au d\xE9but :</b> aucun agent ne sait que le drapeau existe.</li><li><b>Puis \xE7a monte :</b> une fois le drapeau trouv\xE9, la bonne nouvelle se propage en arri\xE8re dans la table.</li><li><b>Nos r\xE9glages</b> apprennent plus lentement, puis vont plus loin.</li></ul>',init(i){let e=s=>50+s*3.4,t=s=>235-(s+200)*2.4,n=s=>s.map((r,o)=>[e(o+.5),t(r)]);Ct(i,".g").innerHTML=gi(620,280,[-200,-170,-140,-110].map(s=>`<path d="M50 ${t(s)}H560" stroke="${s==-110?"#d92f40":"#dcd8e8"}" stroke-width="2" ${s==-110?'stroke-dasharray="6 5"':""}/>`+Xe(43,t(s)+5,Pn(s),"q","end")).join("")+Xe(55,t(-110)-8,"seuil \xAB r\xE9solu \xBB","q")+Ns(n(mi.curvePaper),"#7b719f")+Ns(n(mi.curveFinal),"#d92f40")+Xe(70,t(-152),"R\xE9glages proches de l\u2019article","b").replace("<text",'<text style="fill:#7b719f"')+Xe(330,t(-136),"Nos r\xE9glages","b").replace("<text",'<text style="fill:#d92f40"')+[0,5e3,1e4,15e3].map(s=>Xe(e(s/100),258,ko(s),"q","middle")).join("")+Xe(305,278,"\xE9pisode","q","middle"))}},{name:"R\xE9sultats finaux",short:"Final",x:.5,kind:"path",html:'<h2>Il atteint presque toujours le drapeau</h2><div class="nums"><div><b>98,9 %</b><span>drapeau atteint</span></div><div><b>\u2212139,2</b><span>score moyen, \xB1 9,4</span></div></div><div class="g"></div><p>Ce sont 10 nouveaux agents, avec des graines qui n\u2019ont pas servi \xE0 choisir les r\xE9glages. Le seuil \xAB r\xE9solu \xBB \xE0 \u2212110 n\u2019est <b>pas atteint</b>.</p><p>La ligne sombre est une partie qui traverse la m\xE9moire de l\u2019agent, de la vall\xE9e au drapeau, en <b data-steps></b> pas.</p><p class="note">* R\xE9glages proches de ceux de l\u2019article, pas son r\xE9sultat publi\xE9.</p>',init(i,e){Ct(i,"[data-steps]").textContent=e.steps,Ct(i,".g").innerHTML=gi(560,150,Bo(0,118)+[["Hasard",-200,"#7b719f"],["Article*",Us(mi.paper),"#7b719f"],["Nous",Us(mi.final),"#d92f40"]].map(([t,n,s],r)=>{let o=6+r*38;return Xe(-22,o+20,t,"b")+`<rect x="70" y="${o}" width="${Math.max(3,Zt(n)-70)}" height="28" fill="${s}"/>`+Xe(Zt(n)+8,o+20,Ls(n),"b")}).join(""),-28)}},{name:"Discussion et conclusion",short:"Fin",kind:"end",html:'<h2>Ce que la voiture nous a appris</h2><h3>Discussion</h3><ul><li><b>Pourquoi pas \u2212108 ?</b> L\u2019article ne dit pas comment il calcule son score, ni combien de parties il joue.</li><li><b>Comparaison \xE0 nuancer :</b> nos agents ont jou\xE9 15 000 parties, contre 5 000 pour la version proche de l\u2019article.</li><li><b>Limites :</b> r\xE9glages test\xE9s un par un, avec 5 graines, et une formule de d\xE9croissance suppos\xE9e.</li></ul><h3>Conclusion</h3><ul><li>Une simple table suffit pour apprendre \xE0 se balancer.</li><li>La meilleure grille d\xE9pend du temps d\u2019entra\xEEnement.</li><li>Un seul essai ne suffit pas pour conclure.</li></ul><p><b>Prochaine \xE9tape :</b> des grilles superpos\xE9es (tile coding) pour essayer de d\xE9passer \u2212110.</p><p class="big">Merci. Des questions ?</p>'}];jt.forEach(i=>i.html=i.html.replace(/ ([:;?!%»])/g,"\xA0$1").replace(/« /g,"\xAB\xA0"));var m0=0;jt.forEach(i=>{(i.x!==void 0||i.kind==="memory"||i.kind==="path")&&(i.num=++m0)});var hn=i=>document.querySelector(i),ln=hn("#panel"),ns=hn("#bar"),$r=hn("#fade"),Yo=hn("#hud"),_i=hn("#tip"),Fs=hn("#view"),Kr=matchMedia("(prefers-reduced-motion:reduce)").matches,Pt=0,mn,Yn,jn,$t=null,as="road";function Sh(){let i=jt[Pt];if(ln.className=i.kind==="open"?"open":i.kind==="page"?"page":"",ln.innerHTML=i.html,ln.scrollTop=0,i.num){let e=document.createElement("div");e.className="who";let t=document.createElement("b");t.textContent=`Phase ${i.num}`,e.append(t),ln.prepend(e)}i.init?.(ln,{steps:jn?jn.steps:""}),ln.querySelector("[data-next]")?.addEventListener("click",()=>In(Pt+1)),ln.querySelectorAll("[data-run]").forEach(e=>e.onclick=()=>y0(e.dataset.run)),[...ns.querySelectorAll("[data-i]")].forEach((e,t)=>{e.classList.toggle("done",t<Pt),t===Pt?e.setAttribute("aria-current","step"):e.removeAttribute("aria-current")}),ns.firstChild.disabled=!Pt,ns.lastChild.disabled=Pt===jt.length-1}ns.innerHTML='<button class="arrow" aria-label="Pr\xE9c\xE9dent">\u2190</button>'+jt.map((i,e)=>`<button data-i="${e}" data-n="${i.num||{open:"Go",end:"Fin"}[i.kind]||i.name.slice(0,2)}" aria-label="${i.name}">${i.short||i.name}</button>`).join("")+'<button class="arrow" aria-label="Suivant">\u2192</button>';ns.onclick=i=>{let e=i.target.closest("button");e&&(e.blur(),e.dataset.i?In(+e.dataset.i):In(Pt+(e===ns.firstChild?-1:1)))};addEventListener("keydown",i=>{i.ctrlKey||i.altKey||i.metaKey||i.target.type==="range"&&i.key.startsWith("Arrow")||(["ArrowRight","PageDown"].includes(i.key)?(i.preventDefault(),In(Pt+1)):["ArrowLeft","PageUp"].includes(i.key)?(i.preventDefault(),In(Pt-1)):i.key==="Home"?In(0):i.key==="End"?In(jt.length-1):i.key==="Escape"&&$t?Eh():i.key==="f"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()))});addEventListener("hashchange",()=>{let i=+location.hash.slice(1);i!==Pt&&In(i)});var gt=new At(33,1,.5,500),Ds=new L,is=new L,ss=new L,rs,cn=0,xi=0,Zn=-1.62,on=null,xh=0,g0=i=>i.kind==="memory"||i.kind==="path",bh=i=>i.at??(i.kind==="open"?-.86:i.kind==="end"?.5:i.x),Os=()=>innerWidth<=800;function _0(){let i=Math.max(1,1.78/(innerWidth/innerHeight));is.set(-9,17,24+58*i),ss.set(-13,10,-6),xi=0}function Qr(){let i=jt[Pt];if($t||i.kind==="open"||i.kind==="page")return _0();if(i.kind==="end"){is.set(.5*Ut+5,Yt(.5)+7,Os()?48:32),ss.set(.5*Ut-1,Yt(.5)+(Os()?1:4),-4),xi=1;return}let e=i.x*Ut,t=Yt(i.x);is.set(e+5,t+6.5,21),ss.set(e,t+2.6,-1),Os()&&(is.set(e+7,t+10,40),ss.set(e,t+1,-1)),xi=1}function Wo(){let i=innerWidth,e=innerHeight;mn.setPixelRatio(Math.min(devicePixelRatio,1.5)*qo),mn.setSize(i,e,!1),gt.aspect=i/e,Qr(),Xo()}function Xo(){let i=innerWidth,e=innerHeight;cn<.001?gt.clearViewOffset():Os()?gt.setViewOffset(i,e,0,e*.3*cn,i,e):gt.setViewOffset(i,e,-Math.min(i*.42,720)/2*cn,e*.03*cn,i,e),gt.updateProjectionMatrix()}function x0(){gt.position.copy(is),Ds.copy(ss),cn=xi}function Vo(i){as=i,rs.enabled=i!=="road",_i.hidden=!0,i!=="road"?(jn.path(i==="path"),gt.position.set(18,29,43),rs.target.set(0,1.2,0),Os()&&gt.position.multiplyScalar(1.5),cn=1,rs.update()):x0()}var yh;function In(i,e){if(i=Math.max(0,Math.min(jt.length-1,i|0)),i===Pt&&!e)return;let t=Pt;if(Pt=i,history.replaceState(null,"","#"+i),$t&&($t=null,Yo.hidden=!0,ln.hidden=!1),Sh(),!mn)return;let n=jt[i],s=g0(n)?n.kind:"road",r=bh(n);Qr(),clearTimeout(yh),$r.classList.remove("on");let o=e||Kr;if(s==="road"&&as==="road"&&!o){on={a:Zn,b:r,t:0,d:Math.min(3,1.1+Math.abs(r-Zn)*1.6)};return}on=null,Zn=r,o?($r.classList.remove("on"),Vo(s)):s===as?Vo(s):($r.classList.add("on"),yh=setTimeout(()=>{Vo(s),$r.classList.remove("on")},360))}function y0(i){if(!mn)return;let e=lh(),t=i==="random"?oh(e):Zr(window.DATA.q,e);on=null,$t={kind:i,path:t,t:-.9,end:0},ln.hidden=!0,Yo.hidden=!1,hn("#hudTitle").textContent=i==="random"?"Agent au hasard":"Agent entra\xEEn\xE9",hn("#hudText").textContent=`D\xE9part \xE0 la position ${e.toFixed(2).replace("-","\u2212").replace(".",",")}`,Qr()}function Eh(){$t=null,Yo.hidden=!0,ln.hidden=!1,Zn=bh(jt[Pt]),Qr()}hn("#hudClose").onclick=Eh;var vh=new Vr,Mh=new fe,yi=null;Fs.addEventListener("pointermove",i=>{yi=as!=="road"&&!i.buttons?i:null,yi||(_i.hidden=!0)});Fs.addEventListener("pointerleave",()=>{yi=null,_i.hidden=!0});Fs.addEventListener("pointerup",i=>{as!=="road"&&(yi=i)});function v0(){if(!yi)return;let i=yi;yi=null,Mh.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),vh.setFromCamera(Mh,gt);let e=vh.intersectObject(jn.cells)[0];_i.hidden=!e,e&&(_i.textContent=jn.info(e.instanceId).replaceAll("-","\u2212"),_i.style.left=Math.min(i.clientX+18,innerWidth-300)+"px",_i.style.top=Math.max(8,Math.min(i.clientY-20,innerHeight-240))+"px")}var Ho=0,qo=1,Jr=0,Go=0;function M0(i){i>.5||++Go<20||(Jr=Jr*.95+i*.05,Go>80&&Jr>.03&&qo>.5&&(qo-=.25,Go=20,Jr=.016,Wo()))}function Th(i){requestAnimationFrame(Th);let e=i/1e3,t=Math.min(.05,e-Ho);if(M0(e-Ho),Ho=e,as==="road"){if($t){$t.t+=t;let r=$t.path,o=Math.max(0,Math.min(r.length-1,$t.t*25)),a=Math.floor(o),l=r[a],c=r[Math.min(a+1,r.length-1)];Zn=l[0]+(c[0]-l[0])*(o-a),hn("#hudSteps").textContent=`Pas ${a}`,a===r.length-1&&!$t.end&&($t.end=1,hn("#hudText").textContent=zo(r[a])?`Drapeau atteint. Score : \u2212${a}`:"Temps \xE9coul\xE9, drapeau non atteint. Score : \u2212200")}else if(on){on.t+=t/on.d;let r=Math.min(1,on.t),o=r*r*(3-2*r);Zn=on.a+(on.b-on.a)*o,r===1&&(on=null)}Yn.put(Zn),Yn.tick(Kr?0:e);let n=Kr?1:1-Math.exp(-t*2.6);gt.position.lerp(is,n),Ds.lerp(ss,n),Math.abs(cn-xi)>5e-4&&(cn+=(xi-cn)*n,Xo()),gt.position.y=Math.max(gt.position.y,Yn.h(gt.position.x,gt.position.z)+2.5),gt.lookAt(Ds),(xi?0:1)?Yn.light(-13,0,46):Yn.light(Ds.x,Ds.y,24),mn.render(Yn.sc,gt)}else(cn!==1||xh!==innerWidth)&&(cn=1,xh=innerWidth,Xo()),rs.update(),jn.tick(Kr?6:e),v0(),mn.render(jn.sc,gt)}async function S0(){Sh();try{await Promise.all(["500","700"].map(i=>document.fonts.load(i+" 40px 'Familjen Grotesk'"))),mn=new Ts({canvas:Fs,antialias:!0}),mn.shadowMap.enabled=!0,mn.shadowMap.type=Ro,Yn=rh(jt.filter(i=>i.x!==void 0)),jn=ch(window.DATA),rs=new qr(gt,Fs),Object.assign(rs,{enablePan:!1,minDistance:16,maxDistance:75,maxPolarAngle:1.45,enabled:!1}),addEventListener("resize",Wo),Wo(),In(+location.hash.slice(1)||0,!0),Yn.put(Zn),requestAnimationFrame(Th)}catch(i){mn=null,console.error(i);let e=document.createElement("p");e.className="note",e.textContent="La 3D n\u2019est pas disponible dans ce navigateur. Les explications restent accessibles.",ln.append(e)}}S0();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
