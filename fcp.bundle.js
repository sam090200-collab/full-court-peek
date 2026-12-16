/* Full-Court Peek - built from src/ by tools/build.mjs. Includes three.js (MIT, see vendor/THREE-LICENSE). */
(()=>{var qd=0,Fh=1,Xd=2;var df=1,gc=2,br=3,Ln=0,wt=1,Ft=2;var di=0,bs=1,ko=2,kh=3,Bh=4,Yd=5,xs=100,Kd=101,Zd=102,zh=103,Uh=104,Jd=200,jd=201,$d=202,Qd=203,pf=204,mf=205,ep=206,tp=207,np=208,ip=209,sp=210,rp=0,op=1,ap=2,Rl=3,lp=4,cp=5,hp=6,up=7,xc=0,fp=1,dp=2,pn=0,pp=1,mp=2,gp=3,xp=4,yp=5,gf=300,Es=301,As=302,Cl=303,Pl=304,ua=306,Zn=1e3,jt=1001,Cr=1002,dt=1003,Bo=1004;var Mr=1005;var vt=1006,yc=1007;var pi=1008;var Ui=1009,_p=1010,vp=1011,xf=1012,bp=1013,Xn=1014,ui=1015,Pr=1016,wp=1017,Mp=1018,ws=1020,Sp=1021,qt=1023,Tp=1024,Ep=1025,Kn=1026,Rs=1027,Ap=1028,Rp=1029,Cp=1030,Pp=1031,Lp=1033,Xa=33776,Ya=33777,Ka=33778,Za=33779,Hh=35840,Vh=35841,Gh=35842,Wh=35843,Ip=36196,qh=37492,Xh=37496,Yh=37808,Kh=37809,Zh=37810,Jh=37811,jh=37812,$h=37813,Qh=37814,eu=37815,tu=37816,nu=37817,iu=37818,su=37819,ru=37820,ou=37821,Ja=36492,Dp=36283,au=36284,lu=36285,cu=36286,_c=2200,vc=2201,Np=2202,Cs=2300,Hi=2301,ja=2302,ys=2400,_s=2401,zo=2402,bc=2500,Op=2501,yf=0,fa=1,qr=2,Jn=3e3,Ee=3001,Fp=3200,kp=3201,wc=0,Bp=1;var Cn="srgb",Lr="srgb-linear",_f="display-p3";var $a=7680;var zp=519,Ll=35044;var hu="300 es",Il=1035,jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,Sr=Math.PI/180,Ir=180/Math.PI;function mn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(At[r&255]+At[r>>8&255]+At[r>>16&255]+At[r>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]).toLowerCase()}function bt(r,e,t){return Math.max(e,Math.min(t,r))}function Mc(r,e){return(r%e+e)%e}function Up(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Hp(r,e,t){return r!==e?(t-r)/(e-r):0}function Tr(r,e,t){return(1-t)*r+t*e}function Vp(r,e,t,n){return Tr(r,e,1-Math.exp(-t*n))}function Gp(r,e=1){return e-Math.abs(Mc(r,e*2)-e)}function Wp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function qp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Xp(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Yp(r,e){return r+Math.random()*(e-r)}function Kp(r){return r*(.5-Math.random())}function Zp(r){r!==void 0&&(uu=r);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jp(r){return r*Sr}function jp(r){return r*Ir}function Dl(r){return(r&r-1)===0&&r!==0}function vf(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function bf(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function $p(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Yn(r,e){switch(e.constructor){case Float32Array:return r;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Je(r,e){switch(e.constructor){case Float32Array:return r;case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Ht={DEG2RAD:Sr,RAD2DEG:Ir,generateUUID:mn,clamp:bt,euclideanModulo:Mc,mapLinear:Up,inverseLerp:Hp,lerp:Tr,damp:Vp,pingpong:Gp,smoothstep:Wp,smootherstep:qp,randInt:Xp,randFloat:Yp,randFloatSpread:Kp,seededRandom:Zp,degToRad:Jp,radToDeg:jp,isPowerOfTwo:Dl,ceilPowerOfTwo:vf,floorPowerOfTwo:bf,setQuaternionFromProperEuler:$p,normalize:Je,denormalize:Yn},ie=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class r{constructor(){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],m=i[0],p=i[3],y=i[6],_=i[1],x=i[4],v=i[7],M=i[2],R=i[5],P=i[8];return s[0]=o*m+a*_+l*M,s[3]=o*p+a*x+l*R,s[6]=o*y+a*v+l*P,s[1]=c*m+h*_+u*M,s[4]=c*p+h*x+u*R,s[7]=c*y+h*v+u*P,s[2]=f*m+d*_+g*M,s[5]=f*p+d*x+g*R,s[8]=f*y+d*v+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=u*m,e[1]=(i*c-h*n)*m,e[2]=(a*n-i*o)*m,e[3]=f*m,e[4]=(h*t-i*l)*m,e[5]=(i*s-a*t)*m,e[6]=d*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qa.makeScale(e,t)),this}rotate(e){return this.premultiply(Qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qa.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qa=new kt;function wf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Dr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var Re=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],g=s[o+2],m=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=m;return}if(u!==m||l!==f||c!==d||h!==g){let p=1-a,y=l*f+c*d+h*g+u*m,_=y>=0?1:-1,x=1-y*y;if(x>Number.EPSILON){let M=Math.sqrt(x),R=Math.atan2(M,y*_);p=Math.sin(p*R)/M,a=Math.sin(a*R)/M}let v=a*_;if(l=l*p+f*v,c=c*p+d*v,h=h*p+g*v,u=u*p+m*v,p===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*i-a*n,h=l*n+a*t-s*i,u=l*i+s*n-o*t,f=-s*t-o*n-a*i;return this.x=c*l+f*-s+h*-a-u*-o,this.y=h*l+f*-o+u*-s-c*-a,this.z=u*l+f*-a+c*-o-h*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return el.copy(this).projectOnVector(e),this.sub(el)}reflect(e){return this.sub(el.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new S,fu=new Re;function Ms(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function tl(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Qp=new kt().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),em=new kt().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),fi=new S;function tm(r){return r.convertSRGBToLinear(),fi.set(r.r,r.g,r.b).applyMatrix3(em),r.setRGB(fi.x,fi.y,fi.z)}function nm(r){return fi.set(r.r,r.g,r.b).applyMatrix3(Qp),r.setRGB(fi.x,fi.y,fi.z).convertLinearToSRGB()}var im={[Lr]:r=>r,[Cn]:r=>r.convertSRGBToLinear(),[_f]:tm},sm={[Lr]:r=>r,[Cn]:r=>r.convertLinearToSRGB(),[_f]:nm},Dt={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(r){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!r},get workingColorSpace(){return Lr},set workingColorSpace(r){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=im[e],i=sm[t];if(n===void 0||i===void 0)throw new Error(`Unsupported color space conversion, "${e}" to "${t}".`);return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)}},es,Uo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{es===void 0&&(es=Dr("canvas")),es.width=e.width,es.height=e.height;let n=es.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ms(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ho=class{constructor(e=null){this.isSource=!0,this.uuid=mn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(nl(i[o].image)):s.push(nl(i[o]))}else s=nl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function nl(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?Uo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rm=0,Mt=class r extends jn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=jt,i=jt,s=vt,o=pi,a=qt,l=Ui,c=r.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=mn(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case jt:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case jt:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}};Mt.DEFAULT_IMAGE=null;Mt.DEFAULT_MAPPING=gf;Mt.DEFAULT_ANISOTROPY=1;var Xe=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],m=l[2],p=l[6],y=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(d+1)/2,M=(y+1)/2,R=(h+f)/4,P=(u+m)/4,w=(g+p)/4;return x>v&&x>M?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=R/n,s=P/n):v>M?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=R/i,s=w/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=P/s,i=w/s),this.set(n,i,s,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-m)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},St=class extends jn{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t);let i={width:e,height:t,depth:1};this.texture=new Mt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:vt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ho(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vo=class extends Mt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dt,this.minFilter=dt,this.wrapR=jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nl=class extends Mt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dt,this.minFilter=dt,this.wrapR=jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){let h=e[l],u=e[l+1],f=e[l+2];h<t&&(t=h),u<n&&(n=u),f<i&&(i=f),h>s&&(s=h),u>o&&(o=u),f>a&&(a=f)}return this.min.set(t,n,i),this.max.set(s,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){let h=e.getX(l),u=e.getY(l),f=e.getZ(l);h<t&&(t=h),u<n&&(n=u),f<i&&(i=f),h>s&&(s=h),u>o&&(o=u),f>a&&(a=f)}return this.min.set(t,n,i),this.max.set(s,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){let s=n.attributes.position;for(let o=0,a=s.count;o<a;o++)Oi.fromBufferAttribute(s,o).applyMatrix4(e.matrixWorld),this.expandByPoint(Oi)}else n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox),il.applyMatrix4(e.matrixWorld),this.union(il);let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),co.subVectors(this.max,cr),ts.subVectors(e.a,cr),ns.subVectors(e.b,cr),is.subVectors(e.c,cr),oi.subVectors(ns,ts),ai.subVectors(is,ns),Fi.subVectors(ts,is);let t=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Fi.z,Fi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Fi.z,0,-Fi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Fi.y,Fi.x,0];return!sl(t,ts,ns,is,co)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,ts,ns,is,co))?!1:(ho.crossVectors(oi,ai),t=[ho.x,ho.y,ho.z],sl(t,ts,ns,is,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zn=[new S,new S,new S,new S,new S,new S,new S,new S],Oi=new S,il=new gn,ts=new S,ns=new S,is=new S,oi=new S,ai=new S,Fi=new S,cr=new S,co=new S,ho=new S,ki=new S;function sl(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ki.fromArray(r,s);let a=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var om=new gn,hr=new S,rl=new S,$n=class{constructor(e=new S,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):om.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(hr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(rl)),this.expandByPoint(hr.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new S,ol=new S,uo=new S,li=new S,al=new S,fo=new S,ll=new S,Nr=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ol.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),li.copy(this.origin).sub(ol);let s=e.distanceTo(t)*.5,o=-this.direction.dot(uo),a=li.dot(this.direction),l=-li.dot(uo),c=li.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let m=1/h;u*=m,f*=m,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ol).addScaledVector(uo,f),d}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),i=Un.dot(Un)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,i,s){al.subVectors(t,e),fo.subVectors(n,e),ll.crossVectors(al,fo);let o=this.direction.dot(ll),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,e);let l=a*this.direction.dot(fo.crossVectors(li,fo));if(l<0)return null;let c=a*this.direction.dot(al.cross(li));if(c<0||l+c>o)return null;let h=-a*li.dot(ll);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class r{constructor(){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,s,o,a,l,c,h,u,f,d,g,m,p){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=i,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=h,y[10]=u,y[14]=f,y[3]=d,y[7]=g,y[11]=m,y[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ss.setFromMatrixColumn(e,0).length(),s=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,m=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-m*c,t[9]=-a*l,t[2]=m-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,m=c*u;t[0]=f+m*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=m+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,m=c*u;t[0]=f-m*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=m-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,m=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+m,t[1]=l*u,t[5]=m*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,m=a*c;t[0]=l*h,t[4]=m-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-m*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,m=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+m,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(am,e,lm)}lookAt(e,t,n){let i=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),ci.crossVectors(n,Zt),ci.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),ci.crossVectors(n,Zt)),ci.normalize(),po.crossVectors(Zt,ci),i[0]=ci.x,i[4]=po.x,i[8]=Zt.x,i[1]=ci.y,i[5]=po.y,i[9]=Zt.y,i[2]=ci.z,i[6]=po.z,i[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],m=n[6],p=n[10],y=n[14],_=n[3],x=n[7],v=n[11],M=n[15],R=i[0],P=i[4],w=i[8],T=i[12],L=i[1],q=i[5],z=i[9],N=i[13],I=i[2],H=i[6],k=i[10],V=i[14],F=i[3],X=i[7],$=i[11],se=i[15];return s[0]=o*R+a*L+l*I+c*F,s[4]=o*P+a*q+l*H+c*X,s[8]=o*w+a*z+l*k+c*$,s[12]=o*T+a*N+l*V+c*se,s[1]=h*R+u*L+f*I+d*F,s[5]=h*P+u*q+f*H+d*X,s[9]=h*w+u*z+f*k+d*$,s[13]=h*T+u*N+f*V+d*se,s[2]=g*R+m*L+p*I+y*F,s[6]=g*P+m*q+p*H+y*X,s[10]=g*w+m*z+p*k+y*$,s[14]=g*T+m*N+p*V+y*se,s[3]=_*R+x*L+v*I+M*F,s[7]=_*P+x*q+v*H+M*X,s[11]=_*w+x*z+v*k+M*$,s[15]=_*T+x*N+v*V+M*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],m=e[7],p=e[11],y=e[15];return g*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+m*(+t*l*d-t*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+p*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+y*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],m=e[13],p=e[14],y=e[15],_=u*p*c-m*f*c+m*l*d-a*p*d-u*l*y+a*f*y,x=g*f*c-h*p*c-g*l*d+o*p*d+h*l*y-o*f*y,v=h*m*c-g*u*c+g*a*d-o*m*d-h*a*y+o*u*y,M=g*u*l-h*m*l-g*a*f+o*m*f+h*a*p-o*u*p,R=t*_+n*x+i*v+s*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return e[0]=_*P,e[1]=(m*f*s-u*p*s-m*i*d+n*p*d+u*i*y-n*f*y)*P,e[2]=(a*p*s-m*l*s+m*i*c-n*p*c-a*i*y+n*l*y)*P,e[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*P,e[4]=x*P,e[5]=(h*p*s-g*f*s+g*i*d-t*p*d-h*i*y+t*f*y)*P,e[6]=(g*l*s-o*p*s-g*i*c+t*p*c+o*i*y-t*l*y)*P,e[7]=(o*f*s-h*l*s+h*i*c-t*f*c-o*i*d+t*l*d)*P,e[8]=v*P,e[9]=(g*u*s-h*m*s-g*n*d+t*m*d+h*n*y-t*u*y)*P,e[10]=(o*m*s-g*a*s+g*n*c-t*m*c-o*n*y+t*a*y)*P,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*P,e[12]=M*P,e[13]=(h*m*i-g*u*i+g*n*f-t*m*f-h*n*p+t*u*p)*P,e[14]=(g*a*i-o*m*i-g*n*l+t*m*l+o*n*p-t*a*p)*P,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,m=o*h,p=o*u,y=a*u,_=l*c,x=l*h,v=l*u,M=n.x,R=n.y,P=n.z;return i[0]=(1-(m+y))*M,i[1]=(d+v)*M,i[2]=(g-x)*M,i[3]=0,i[4]=(d-v)*R,i[5]=(1-(f+y))*R,i[6]=(p+_)*R,i[7]=0,i[8]=(g+x)*P,i[9]=(p-_)*P,i[10]=(1-(f+m))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ss.set(i[0],i[1],i[2]).length(),o=ss.set(i[4],i[5],i[6]).length(),a=ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],un.copy(this);let c=1/s,h=1/o,u=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o){let a=this.elements,l=2*s/(t-e),c=2*s/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i),f=-(o+s)/(o-s),d=-2*o*s/(o-s);return a[0]=l,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=c,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=d,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,s,o){let a=this.elements,l=1/(t-e),c=1/(n-i),h=1/(o-s),u=(t+e)*l,f=(n+i)*c,d=(o+s)*h;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-u,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=-2*h,a[14]=-d,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new S,un=new xe,am=new S(0,0,0),lm=new S(1,1,1),ci=new S,po=new S,Zt=new S,du=new xe,pu=new Re,mi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cm=0,mu=new S,rs=new Re,Hn=new xe,mo=new S,ur=new S,hm=new S,um=new Re,gu=new S(1,0,0),xu=new S(0,1,0),yu=new S(0,0,1),fm={type:"added"},_u={type:"removed"},et=class r extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new S,t=new mi,n=new Re,i=new S(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new kt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(xu,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(xu,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(ur,mo,this.up):Hn.lookAt(mo,ur,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),rs.setFromRotationMatrix(Hn),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(fm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_u)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){let t=this.children[e];t.parent=null,t.dispatchEvent(_u)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++){let a=i[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};et.DEFAULT_UP=new S(0,1,0);et.DEFAULT_MATRIX_AUTO_UPDATE=!0;et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new S,Vn=new S,cl=new S,Gn=new S,os=new S,as=new S,vu=new S,hl=new S,ul=new S,fl=new S,Ss=class r{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){fn.subVectors(i,t),Vn.subVectors(n,t),cl.subVectors(e,t);let o=fn.dot(fn),a=fn.dot(Vn),l=fn.dot(cl),c=Vn.dot(Vn),h=Vn.dot(cl),u=o*c-a*a;if(u===0)return s.set(-2,-1,-1);let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gn),Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getUV(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Gn),l.set(0,0),l.addScaledVector(s,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),Vn.subVectors(e,t),fn.cross(Vn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),fn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return r.getUV(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;os.subVectors(i,n),as.subVectors(s,n),hl.subVectors(e,n);let l=os.dot(hl),c=as.dot(hl);if(l<=0&&c<=0)return t.copy(n);ul.subVectors(e,i);let h=os.dot(ul),u=as.dot(ul);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(os,o);fl.subVectors(e,s);let d=os.dot(fl),g=as.dot(fl);if(g>=0&&d<=g)return t.copy(s);let m=d*c-l*g;if(m<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(as,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return vu.subVectors(s,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(vu,a);let y=1/(p+m+f);return o=m*y,a=f*y,t.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dm=0,zt=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=bs,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=pf,this.blendDst=mf,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Rl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}let i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},go={h:0,s:0,l:0};function dl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Dt.workingColorSpace){if(e=Mc(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=dl(o,s,e+1/3),this.g=dl(o,s,e),this.b=dl(o,s,e-1/3)}return Dt.toWorkingColorSpace(this,i),this}setStyle(e,t=Cn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(s[1],10))/255,this.g=Math.min(255,parseInt(s[2],10))/255,this.b=Math.min(255,parseInt(s[3],10))/255,Dt.toWorkingColorSpace(this,t),n(s[4]),this;if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(s[1],10))/100,this.g=Math.min(100,parseInt(s[2],10))/100,this.b=Math.min(100,parseInt(s[3],10))/100,Dt.toWorkingColorSpace(this,t),n(s[4]),this;break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){let l=parseFloat(s[1])/360,c=parseFloat(s[2])/100,h=parseFloat(s[3])/100;return n(s[4]),this.setHSL(l,c,h,t)}break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.r=parseInt(s.charAt(0)+s.charAt(0),16)/255,this.g=parseInt(s.charAt(1)+s.charAt(1),16)/255,this.b=parseInt(s.charAt(2)+s.charAt(2),16)/255,Dt.toWorkingColorSpace(this,t),this;if(o===6)return this.r=parseInt(s.charAt(0)+s.charAt(1),16)/255,this.g=parseInt(s.charAt(2)+s.charAt(3),16)/255,this.b=parseInt(s.charAt(4)+s.charAt(5),16)/255,Dt.toWorkingColorSpace(this,t),this;console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=tl(e.r),this.g=tl(e.g),this.b=tl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Dt.fromWorkingColorSpace(Rt.copy(this),e),bt(Rt.r*255,0,255)<<16^bt(Rt.g*255,0,255)<<8^bt(Rt.b*255,0,255)<<0}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Rt.copy(this),t);let n=Rt.r,i=Rt.g,s=Rt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Cn){Dt.fromWorkingColorSpace(Rt.copy(this),e);let t=Rt.r,n=Rt.g,i=Rt.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${t*255|0},${n*255|0},${i*255|0})`}offsetHSL(e,t,n){return this.getHSL(dn),dn.h+=e,dn.s+=t,dn.l+=n,this.setHSL(dn.h,dn.s,dn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dn),e.getHSL(go);let n=Tr(dn.h,go.h,t),i=Tr(dn.s,go.s,t),s=Tr(dn.l,go.l,t);return this.setHSL(n,i,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new ce;ce.NAMES=Mf;var Ke=class extends zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ht=new S,xo=new ie,Ye=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ll,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ll&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}};var Wo=class extends Ye{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qo=class extends Ye{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Ye{constructor(e,t,n){super(new Float32Array(e),t,n)}};var pm=0,nn=new xe,pl=new et,ls=new S,Jt=new gn,fr=new gn,_t=new S,Qe=class r extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?qo:Wo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new kt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ve(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Jt.setFromBufferAttribute(s),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new S,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(_t.addVectors(Jt.min,fr.min),Jt.expandByPoint(_t),_t.addVectors(Jt.max,fr.max),Jt.expandByPoint(_t)):(Jt.expandByPoint(fr.min),Jt.expandByPoint(fr.max))}Jt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)_t.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(_t));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_t.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(e,c),_t.add(ls)),i=Math.max(i,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,s=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let L=0;L<a;L++)c[L]=new S,h[L]=new S;let u=new S,f=new S,d=new S,g=new ie,m=new ie,p=new ie,y=new S,_=new S;function x(L,q,z){u.fromArray(i,L*3),f.fromArray(i,q*3),d.fromArray(i,z*3),g.fromArray(o,L*2),m.fromArray(o,q*2),p.fromArray(o,z*2),f.sub(u),d.sub(u),m.sub(g),p.sub(g);let N=1/(m.x*p.y-p.x*m.y);isFinite(N)&&(y.copy(f).multiplyScalar(p.y).addScaledVector(d,-m.y).multiplyScalar(N),_.copy(d).multiplyScalar(m.x).addScaledVector(f,-p.x).multiplyScalar(N),c[L].add(y),c[q].add(y),c[z].add(y),h[L].add(_),h[q].add(_),h[z].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let L=0,q=v.length;L<q;++L){let z=v[L],N=z.start,I=z.count;for(let H=N,k=N+I;H<k;H+=3)x(n[H+0],n[H+1],n[H+2])}let M=new S,R=new S,P=new S,w=new S;function T(L){P.fromArray(s,L*3),w.copy(P);let q=c[L];M.copy(q),M.sub(P.multiplyScalar(P.dot(q))).normalize(),R.crossVectors(w,q);let N=R.dot(h[L])<0?-1:1;l[L*4]=M.x,l[L*4+1]=M.y,l[L*4+2]=M.z,l[L*4+3]=N}for(let L=0,q=v.length;L<q;++L){let z=v[L],N=z.start,I=z.count;for(let H=N,k=N+I;H<k;H+=3)T(n[H+0]),T(n[H+1]),T(n[H+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new S,s=new S,o=new S,a=new S,l=new S,c=new S,h=new S,u=new S;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),m=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,p),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*h;for(let y=0;y<h;y++)f[g++]=c[d++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bu=new xe,Rn=new Nr,yo=new $n,wu=new S,dr=new S,pr=new S,mr=new S,ml=new S,_o=new S,vo=new ie,bo=new ie,wo=new ie,gl=new S,Mo=new S,_e=class extends et{constructor(e=new Qe,t=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){_o.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(ml.fromBufferAttribute(u,e),o?_o.addScaledVector(ml,h):_o.addScaledVector(ml.sub(t),h))}t.add(_o)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),Rn.copy(e.ray).recast(e.near),yo.containsPoint(Rn.origin)===!1&&(Rn.intersectSphere(yo,wu)===null||Rn.origin.distanceToSquared(wu)>(e.far-e.near)**2))||(bu.copy(s).invert(),Rn.copy(e.ray).applyMatrix4(bu),n.boundingBox!==null&&Rn.intersectsBox(n.boundingBox)===!1))return;let o,a=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv2,u=n.groups,f=n.drawRange;if(a!==null)if(Array.isArray(i))for(let d=0,g=u.length;d<g;d++){let m=u[d],p=i[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,v=_;x<v;x+=3){let M=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);o=So(this,p,e,Rn,c,h,M,R,P),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{let d=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=d,p=g;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);o=So(this,i,e,Rn,c,h,y,_,x),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let d=0,g=u.length;d<g;d++){let m=u[d],p=i[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,v=_;x<v;x+=3){let M=x,R=x+1,P=x+2;o=So(this,p,e,Rn,c,h,M,R,P),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{let d=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=d,p=g;m<p;m+=3){let y=m,_=m+1,x=m+2;o=So(this,i,e,Rn,c,h,y,_,x),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}};function mm(r,e,t,n,i,s,o,a){let l;if(e.side===wt?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Ln,a),l===null)return null;Mo.copy(a),Mo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Mo);return c<t.near||c>t.far?null:{distance:c,point:Mo.clone(),object:r}}function So(r,e,t,n,i,s,o,a,l){r.getVertexPosition(o,dr),r.getVertexPosition(a,pr),r.getVertexPosition(l,mr);let c=mm(r,e,t,n,dr,pr,mr,gl);if(c){i&&(vo.fromBufferAttribute(i,o),bo.fromBufferAttribute(i,a),wo.fromBufferAttribute(i,l),c.uv=Ss.getUV(gl,dr,pr,mr,vo,bo,wo,new ie)),s&&(vo.fromBufferAttribute(s,o),bo.fromBufferAttribute(s,a),wo.fromBufferAttribute(s,l),c.uv2=Ss.getUV(gl,dr,pr,mr,vo,bo,wo,new ie));let h={a:o,b:a,c:l,normal:new S,materialIndex:0};Ss.getNormal(dr,pr,mr,h.normal),c.face=h}return c}var Ut=class r extends Qe{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function g(m,p,y,_,x,v,M,R,P,w,T){let L=v/P,q=M/w,z=v/2,N=M/2,I=R/2,H=P+1,k=w+1,V=0,F=0,X=new S;for(let $=0;$<k;$++){let se=$*q-N;for(let W=0;W<H;W++){let U=W*L-z;X[m]=U*_,X[p]=se*x,X[y]=I,c.push(X.x,X.y,X.z),X[m]=0,X[p]=0,X[y]=R>0?1:-1,h.push(X.x,X.y,X.z),u.push(W/P),u.push(1-$/w),V+=1}}for(let $=0;$<w;$++)for(let se=0;se<P;se++){let W=f+se+H*$,U=f+se+H*($+1),Z=f+(se+1)+H*($+1),O=f+(se+1)+H*$;l.push(W,U,O),l.push(U,Z,O),F+=6}a.addGroup(d,F,T),d+=F,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ps(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ot(r){let e={};for(let t=0;t<r.length;t++){let n=Ps(r[t]);for(let i in n)e[i]=n[i]}return e}function gm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Sf(r){return r.getRenderTarget()===null&&r.outputEncoding===Ee?Cn:Lr}var Hs={clone:Ps,merge:Ot},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xo=class extends et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ut=class extends Xo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cs=-90,hs=1,Ol=class extends et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;let i=new ut(cs,hs,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);let s=new ut(cs,hs,e,t);s.layers=this.layers,s.up.set(0,1,0),s.lookAt(-1,0,0),this.add(s);let o=new ut(cs,hs,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);let a=new ut(cs,hs,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);let l=new ut(cs,hs,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);let c=new ut(cs,hs,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();let n=this.renderTarget,[i,s,o,a,l,c]=this.children,h=e.getRenderTarget(),u=e.toneMapping,f=e.xr.enabled;e.toneMapping=pn,e.xr.enabled=!1;let d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=d,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(h),e.toneMapping=u,e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Yo=class extends Mt{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fl=class extends St{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ut(5,5,5),s=new Tt({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wt,blending:di});s.uniforms.tEquirect.value=t;let o=new _e(i,s),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=vt),new Ol(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},xl=new S,_m=new S,vm=new kt,qn=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=xl.subVectors(n,t).cross(_m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vm.getNormalMatrix(e),i=this.coplanarPoint(xl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new $n,To=new S,Or=class{constructor(e=new qn,t=new qn,n=new qn,i=new qn,s=new qn,o=new qn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){let t=this.planes,n=e.elements,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7],f=n[8],d=n[9],g=n[10],m=n[11],p=n[12],y=n[13],_=n[14],x=n[15];return t[0].setComponents(a-i,u-l,m-f,x-p).normalize(),t[1].setComponents(a+i,u+l,m+f,x+p).normalize(),t[2].setComponents(a+s,u+c,m+d,x+y).normalize(),t[3].setComponents(a-s,u-c,m-d,x-y).normalize(),t[4].setComponents(a-o,u-h,m-g,x-_).normalize(),t[5].setComponents(a+o,u+h,m+g,x+_).normalize(),this}intersectsObject(e){let t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(To.x=i.normal.x>0?e.max.x:e.min.x,To.y=i.normal.y>0?e.max.y:e.min.y,To.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Tf(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function bm(r,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,f=c.usage,d=r.createBuffer();r.bindBuffer(h,d),r.bufferData(h,u,f),c.onUploadCallback();let g;if(u instanceof Float32Array)g=5126;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=5123;else if(u instanceof Int16Array)g=5122;else if(u instanceof Uint32Array)g=5125;else if(u instanceof Int32Array)g=5124;else if(u instanceof Int8Array)g=5120;else if(u instanceof Uint8Array)g=5121;else if(u instanceof Uint8ClampedArray)g=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version}}function s(c,h,u){let f=h.array,d=h.updateRange;r.bindBuffer(u,c),d.count===-1?r.bufferSubData(u,0,f):(t?r.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):r.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(r.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u===void 0?n.set(c,i(c,h)):u.version<c.version&&(s(u.buffer,c,h),u.version=c.version)}return{get:o,remove:a,update:l}}var xn=class r extends Qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],m=[],p=[];for(let y=0;y<h;y++){let _=y*f-o;for(let x=0;x<c;x++){let v=x*u-s;g.push(v,-_,0),m.push(0,0,1),p.push(x/a),p.push(1-y/l)}}for(let y=0;y<l;y++)for(let _=0;_<a;_++){let x=_+c*y,v=_+c*(y+1),M=_+1+c*(y+1),R=_+1+c*y;d.push(x,v,R),d.push(v,M,R)}this.setIndex(d),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm="vec3 transformed = vec3( position );",Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
#ifdef USE_IRIDESCENCE
	vec3 BRDF_GGX_Iridescence( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float iridescence, const in vec3 iridescenceFresnel, const in float roughness ) {
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = mix( F_Schlick( f0, f90, dotVH ), iridescenceFresnel, iridescence );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,Lm=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,Im=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Hm=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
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
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,Gm=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,ug=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= texture2D( specularColorMap, vUv ).rgb;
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
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,xg=`struct PhysicalMaterial {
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	#ifdef USE_IRIDESCENCE
		reflectedLight.directSpecular += irradiance * BRDF_GGX_Iridescence( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness );
	#else
		reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,yg=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,bg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,Fg=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,f0=`#ifdef USE_TRANSMISSION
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
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, vec2 fullSize, float lod ) {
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
		
		vec2 lodFudge = pow( 1.95, lod ) / fullSize;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec2 fullSize = vec2( textureSize( sampler, 0 ) );
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), fullSize, floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), fullSize, ceil( lod ) );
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
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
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
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,d0=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,p0=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,m0=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,g0=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,x0=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,y0=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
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
	#include <encodings_fragment>
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,E0=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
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
}`,A0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,R0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
}`,C0=`#define DISTANCE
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,I0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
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
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,N0=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,O0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,k0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
}`,z0=`#define MATCAP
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,H0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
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
}`,V0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,G0=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,q0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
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
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Y0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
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
}`,Z0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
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
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J0=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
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
}`,j0=`uniform vec3 color;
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
	#include <encodings_fragment>
	#include <fog_fragment>
}`,$0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Le={alphamap_fragment:wm,alphamap_pars_fragment:Mm,alphatest_fragment:Sm,alphatest_pars_fragment:Tm,aomap_fragment:Em,aomap_pars_fragment:Am,begin_vertex:Rm,beginnormal_vertex:Cm,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Om,clipping_planes_vertex:Fm,color_fragment:km,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:Um,common:Hm,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Wm,displacementmap_vertex:qm,emissivemap_fragment:Xm,emissivemap_pars_fragment:Ym,encodings_fragment:Km,encodings_pars_fragment:Zm,envmap_fragment:Jm,envmap_common_pars_fragment:jm,envmap_pars_fragment:$m,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:tg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_fragment:og,lightmap_pars_fragment:ag,lights_lambert_fragment:lg,lights_lambert_pars_fragment:cg,lights_pars_begin:hg,lights_toon_fragment:fg,lights_toon_pars_fragment:dg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:xg,lights_fragment_begin:yg,lights_fragment_maps:_g,lights_fragment_end:vg,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:Tg,map_pars_fragment:Eg,map_particle_fragment:Ag,map_particle_pars_fragment:Rg,metalnessmap_fragment:Cg,metalnessmap_pars_fragment:Pg,morphcolor_vertex:Lg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Dg,morphtarget_vertex:Ng,normal_fragment_begin:Og,normal_fragment_maps:Fg,normal_pars_fragment:kg,normal_pars_vertex:Bg,normal_vertex:zg,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:Wg,output_fragment:qg,packing:Xg,premultiplied_alpha_fragment:Yg,project_vertex:Kg,dithering_fragment:Zg,dithering_pars_fragment:Jg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:e0,shadowmap_vertex:t0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:o0,specularmap_fragment:a0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:f0,uv_pars_fragment:d0,uv_pars_vertex:p0,uv_vertex:m0,uv2_pars_fragment:g0,uv2_pars_vertex:x0,uv2_vertex:y0,worldpos_vertex:_0,background_vert:v0,background_frag:b0,backgroundCube_vert:w0,backgroundCube_frag:M0,cube_vert:S0,cube_frag:T0,depth_vert:E0,depth_frag:A0,distanceRGBA_vert:R0,distanceRGBA_frag:C0,equirect_vert:P0,equirect_frag:L0,linedashed_vert:I0,linedashed_frag:D0,meshbasic_vert:N0,meshbasic_frag:O0,meshlambert_vert:F0,meshlambert_frag:k0,meshmatcap_vert:B0,meshmatcap_frag:z0,meshnormal_vert:U0,meshnormal_frag:H0,meshphong_vert:V0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:q0,meshtoon_vert:X0,meshtoon_frag:Y0,points_vert:K0,points_frag:Z0,shadow_vert:J0,shadow_frag:j0,sprite_vert:$0,sprite_frag:Q0},le={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new kt},uv2Transform:{value:new kt},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new kt}}},Pn={basic:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ce(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Ot([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Ot([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new ce(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Ot([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Ot([le.points,le.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Ot([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Ot([le.common,le.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Ot([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Ot([le.sprite,le.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:Ot([le.common,le.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:Ot([le.lights,le.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Pn.physical={uniforms:Ot([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new ie(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Eo={r:0,b:0,g:0};function ex(r,e,t,n,i,s,o){let a=new ce(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(p,y){let _=!1,x=y.isScene===!0?y.background:null;x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x));let v=r.xr,M=v.getSession&&v.getSession();M&&M.environmentBlendMode==="additive"&&(x=null),x===null?m(a,l):x&&x.isColor&&(m(x,1),_=!0),(r.autoClear||_)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ua)?(h===void 0&&(h=new _e(new Ut(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Ps(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=x.encoding!==Ee,(u!==x||f!==x.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=r.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new _e(new xn(2,2),new Tt({name:"BackgroundMaterial",uniforms:Ps(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=x.encoding!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=r.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function m(p,y){p.getRGB(Eo,Sf(r)),n.buffers.color.setClear(Eo.r,Eo.g,Eo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(p,y=1){a.set(p),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,m(a,l)},render:g}}function tx(r,e,t,n){let i=r.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=p(null),c=l,h=!1;function u(I,H,k,V,F){let X=!1;if(o){let $=m(V,k,H);c!==$&&(c=$,d(c.object)),X=y(I,V,k,F),X&&_(I,V,k,F)}else{let $=H.wireframe===!0;(c.geometry!==V.id||c.program!==k.id||c.wireframe!==$)&&(c.geometry=V.id,c.program=k.id,c.wireframe=$,X=!0)}F!==null&&t.update(F,34963),(X||h)&&(h=!1,w(I,H,k,V),F!==null&&r.bindBuffer(34963,t.get(F).buffer))}function f(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function d(I){return n.isWebGL2?r.bindVertexArray(I):s.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?r.deleteVertexArray(I):s.deleteVertexArrayOES(I)}function m(I,H,k){let V=k.wireframe===!0,F=a[I.id];F===void 0&&(F={},a[I.id]=F);let X=F[H.id];X===void 0&&(X={},F[H.id]=X);let $=X[V];return $===void 0&&($=p(f()),X[V]=$),$}function p(I){let H=[],k=[],V=[];for(let F=0;F<i;F++)H[F]=0,k[F]=0,V[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:k,attributeDivisors:V,object:I,attributes:{},index:null}}function y(I,H,k,V){let F=c.attributes,X=H.attributes,$=0,se=k.getAttributes();for(let W in se)if(se[W].location>=0){let Z=F[W],O=X[W];if(O===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),Z===void 0||Z.attribute!==O||O&&Z.data!==O.data)return!0;$++}return c.attributesNum!==$||c.index!==V}function _(I,H,k,V){let F={},X=H.attributes,$=0,se=k.getAttributes();for(let W in se)if(se[W].location>=0){let Z=X[W];Z===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let O={};O.attribute=Z,Z&&Z.data&&(O.data=Z.data),F[W]=O,$++}c.attributes=F,c.attributesNum=$,c.index=V}function x(){let I=c.newAttributes;for(let H=0,k=I.length;H<k;H++)I[H]=0}function v(I){M(I,0)}function M(I,H){let k=c.newAttributes,V=c.enabledAttributes,F=c.attributeDivisors;k[I]=1,V[I]===0&&(r.enableVertexAttribArray(I),V[I]=1),F[I]!==H&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,H),F[I]=H)}function R(){let I=c.newAttributes,H=c.enabledAttributes;for(let k=0,V=H.length;k<V;k++)H[k]!==I[k]&&(r.disableVertexAttribArray(k),H[k]=0)}function P(I,H,k,V,F,X){n.isWebGL2===!0&&(k===5124||k===5125)?r.vertexAttribIPointer(I,H,k,F,X):r.vertexAttribPointer(I,H,k,V,F,X)}function w(I,H,k,V){if(n.isWebGL2===!1&&(I.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let F=V.attributes,X=k.getAttributes(),$=H.defaultAttributeValues;for(let se in X){let W=X[se];if(W.location>=0){let U=F[se];if(U===void 0&&(se==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),se==="instanceColor"&&I.instanceColor&&(U=I.instanceColor)),U!==void 0){let Z=U.normalized,O=U.itemSize,te=t.get(U);if(te===void 0)continue;let ae=te.buffer,ue=te.type,pe=te.bytesPerElement;if(U.isInterleavedBufferAttribute){let we=U.data,Ne=we.stride,Fe=U.offset;if(we.isInstancedInterleavedBuffer){for(let qe=0;qe<W.locationSize;qe++)M(W.location+qe,we.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let qe=0;qe<W.locationSize;qe++)v(W.location+qe);r.bindBuffer(34962,ae);for(let qe=0;qe<W.locationSize;qe++)P(W.location+qe,O/W.locationSize,ue,Z,Ne*pe,(Fe+O/W.locationSize*qe)*pe)}else{if(U.isInstancedBufferAttribute){for(let we=0;we<W.locationSize;we++)M(W.location+we,U.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let we=0;we<W.locationSize;we++)v(W.location+we);r.bindBuffer(34962,ae);for(let we=0;we<W.locationSize;we++)P(W.location+we,O/W.locationSize,ue,Z,O*pe,O/W.locationSize*we*pe)}}else if($!==void 0){let Z=$[se];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(W.location,Z);break;case 3:r.vertexAttrib3fv(W.location,Z);break;case 4:r.vertexAttrib4fv(W.location,Z);break;default:r.vertexAttrib1fv(W.location,Z)}}}}R()}function T(){z();for(let I in a){let H=a[I];for(let k in H){let V=H[k];for(let F in V)g(V[F].object),delete V[F];delete H[k]}delete a[I]}}function L(I){if(a[I.id]===void 0)return;let H=a[I.id];for(let k in H){let V=H[k];for(let F in V)g(V[F].object),delete V[F];delete H[k]}delete a[I.id]}function q(I){for(let H in a){let k=a[H];if(k[I.id]===void 0)continue;let V=k[I.id];for(let F in V)g(V[F].object),delete V[F];delete k[I.id]}}function z(){N(),h=!0,c!==l&&(c=l,d(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:z,resetDefaultState:N,dispose:T,releaseStatesOfGeometry:L,releaseStatesOfProgram:q,initAttributes:x,enableAttribute:v,disableUnusedAttributes:R}}function nx(r,e,t,n){let i=n.isWebGL2,s;function o(c){s=c}function a(c,h){r.drawArrays(s,c,h),t.update(h,s,1)}function l(c,h,u){if(u===0)return;let f,d;if(i)f=r,d="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[d](s,c,h,u),t.update(h,s,u)}this.setMode=o,this.render=a,this.renderInstances=l}function ix(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(P){if(P==="highp"){if(r.getShaderPrecisionFormat(35633,36338).precision>0&&r.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(35633,36337).precision>0&&r.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&r instanceof WebGL2RenderingContext,a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=r.getParameter(34930),f=r.getParameter(35660),d=r.getParameter(3379),g=r.getParameter(34076),m=r.getParameter(34921),p=r.getParameter(36347),y=r.getParameter(36348),_=r.getParameter(36349),x=f>0,v=o||e.has("OES_texture_float"),M=x&&v,R=o?r.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:p,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:v,floatVertexTextures:M,maxSamples:R}}function sx(r){let e=this,t=null,n=0,i=!1,s=!1,o=new qn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,y=r.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{let _=s?0:n,x=_*4,v=y.clippingState||null;l.value=v,v=h(g,f,x,d);for(let M=0;M!==x;++M)v[M]=t[M];y.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=l.value,g!==!0||p===null){let y=d+m*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<y)&&(p=new Float32Array(y));for(let x=0,v=d;x!==m;++x,v+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}function rx(r){let e=new WeakMap;function t(o,a){return a===Cl?o.mapping=Es:a===Pl&&(o.mapping=As),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){let a=o.mapping;if(a===Cl||a===Pl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fl(l.height/2);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var gi=class extends Xo{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vs=4,Mu=[.125,.215,.35,.446,.526,.582],zi=20,yl=new gi,Su=new ce,_l=null,Bi=(1+Math.sqrt(5))/2,fs=1/Bi,Tu=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,Bi,fs),new S(0,Bi,-fs),new S(fs,0,Bi),new S(-fs,0,Bi),new S(Bi,fs,0),new S(-Bi,fs,0)],Ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){_l=this._renderer.getRenderTarget(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_l),e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_l=this._renderer.getRenderTarget();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:Pr,format:qt,encoding:Jn,depthBuffer:!1},i=Eu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(s)),this._blurMaterial=ax(s,e,t)}return i}_compileMaterial(e){let t=new _e(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,i){let a=new ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Su),h.toneMapping=pn,h.autoClear=!1;let d=new Ke({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),g=new _e(new Ut,d),m=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,m=!0):(d.color.copy(Su),m=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(a.up.set(0,l[y],0),a.lookAt(c[y],0,0)):_===1?(a.up.set(0,0,l[y]),a.lookAt(0,c[y],0)):(a.up.set(0,l[y],0),a.lookAt(0,0,c[y]));let x=this._cubeSize;Ao(i,_*x,y>2?x:0,x,x),h.setRenderTarget(i),m&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Es||e.mapping===As;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Ao(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Tu[(i-1)%Tu.length];this._blur(e,i-1,i,s,o)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _e(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*zi-1),m=s/g,p=isFinite(s)?1+Math.floor(h*m):zi;p>zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zi}`);let y=[],_=0;for(let P=0;P<zi;++P){let w=P/m,T=Math.exp(-w*w/2);y.push(T),P===0?_+=T:P<p&&(_+=2*T)}for(let P=0;P<y.length;P++)y[P]=y[P]/_;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=y,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let v=this._sizeLods[i],M=3*v*(i>x-vs?i-x+vs:0),R=4*(this._cubeSize-v);Ao(t,M,R,3*v,2*v),l.setRenderTarget(t),l.render(u,yl)}};function ox(r){let e=[],t=[],n=[],i=r,s=r-vs+1+Mu.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-vs?l=Mu[o-r+vs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,m=3,p=2,y=1,_=new Float32Array(m*g*d),x=new Float32Array(p*g*d),v=new Float32Array(y*g*d);for(let R=0;R<d;R++){let P=R%3*2/3-1,w=R>2?0:-1,T=[P,w,0,P+2/3,w,0,P+2/3,w+1,0,P,w,0,P+2/3,w+1,0,P,w+1,0];_.set(T,m*g*R),x.set(f,p*g*R);let L=[R,R,R,R,R,R];v.set(L,y*g*R)}let M=new Qe;M.setAttribute("position",new Ye(_,m)),M.setAttribute("uv",new Ye(x,p)),M.setAttribute("faceIndex",new Ye(v,y)),e.push(M),i>vs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Eu(r,e,t){let n=new St(r,e,t);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function ax(r,e,t){let n=new Float32Array(zi),i=new S(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Au(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ru(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function lx(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Cl||l===Pl,h=l===Es||l===As;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Ls(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new Ls(r));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function cx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hx(r,e,t,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],34962);let d=u.morphAttributes;for(let g in d){let m=d[g];for(let p=0,y=m.length;p<y;p++)e.update(m[p],34962)}}function c(u){let f=[],d=u.index,g=u.attributes.position,m=0;if(d!==null){let _=d.array;m=d.version;for(let x=0,v=_.length;x<v;x+=3){let M=_[x+0],R=_[x+1],P=_[x+2];f.push(M,R,R,P,P,M)}}else{let _=g.array;m=g.version;for(let x=0,v=_.length/3-1;x<v;x+=3){let M=x+0,R=x+1,P=x+2;f.push(M,R,R,P,P,M)}}let p=new(wf(f)?qo:Wo)(f,1);p.version=m;let y=s.get(u);y&&e.remove(y),s.set(u,p)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ux(r,e,t,n){let i=n.isWebGL2,s;function o(f){s=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,d){r.drawElements(s,d,a,f*l),t.update(d,s,1)}function u(f,d,g){if(g===0)return;let m,p;if(i)m=r,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](s,d,a,f*l,g),t.update(d,s,g)}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u}function fx(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(s/3);break;case 1:t.lines+=a*(s/2);break;case 3:t.lines+=a*(s-1);break;case 2:t.lines+=a*s;break;case 0:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function dx(r,e){return r[0]-e[0]}function px(r,e){return Math.abs(e[1])-Math.abs(r[1])}function mx(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,o=new Xe,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,m=s.get(h);if(m===void 0||m.count!==g){let I=function(){z.dispose(),s.delete(h),h.removeEventListener("dispose",I)};m!==void 0&&m.texture.dispose();let _=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],w=0;_===!0&&(w=1),x===!0&&(w=2),v===!0&&(w=3);let T=h.attributes.position.count*w,L=1;T>e.maxTextureSize&&(L=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let q=new Float32Array(T*L*4*g),z=new Vo(q,T,L,g);z.type=ui,z.needsUpdate=!0;let N=w*4;for(let H=0;H<g;H++){let k=M[H],V=R[H],F=P[H],X=T*L*4*H;for(let $=0;$<k.count;$++){let se=$*N;_===!0&&(o.fromBufferAttribute(k,$),q[X+se+0]=o.x,q[X+se+1]=o.y,q[X+se+2]=o.z,q[X+se+3]=0),x===!0&&(o.fromBufferAttribute(V,$),q[X+se+4]=o.x,q[X+se+5]=o.y,q[X+se+6]=o.z,q[X+se+7]=0),v===!0&&(o.fromBufferAttribute(F,$),q[X+se+8]=o.x,q[X+se+9]=o.y,q[X+se+10]=o.z,q[X+se+11]=F.itemSize===4?o.w:1)}}m={count:g,texture:z,size:new ie(T,L)},s.set(h,m),h.addEventListener("dispose",I)}let p=0;for(let _=0;_<f.length;_++)p+=f[_];let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(r,"morphTargetBaseInfluence",y),u.getUniforms().setValue(r,"morphTargetInfluences",f),u.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<d;x++){let v=g[x];v[0]=x,v[1]=f[x]}g.sort(px);for(let x=0;x<8;x++)x<d&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(dx);let m=h.morphAttributes.position,p=h.morphAttributes.normal,y=0;for(let x=0;x<8;x++){let v=a[x],M=v[0],R=v[1];M!==Number.MAX_SAFE_INTEGER&&R?(m&&h.getAttribute("morphTarget"+x)!==m[M]&&h.setAttribute("morphTarget"+x,m[M]),p&&h.getAttribute("morphNormal"+x)!==p[M]&&h.setAttribute("morphNormal"+x,p[M]),i[x]=R,y+=R):(m&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let _=h.morphTargetsRelative?1:1-y;u.getUniforms().setValue(r,"morphTargetBaseInfluence",_),u.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:l}}function gx(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);return i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Ef=new Mt,Af=new Vo,Rf=new Nl,Cf=new Yo,Cu=[],Pu=[],Lu=new Float32Array(16),Iu=new Float32Array(9),Du=new Float32Array(4);function Vs(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Cu[i];if(s===void 0&&(s=new Float32Array(i),Cu[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function pt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function mt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function da(r,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function xx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function yx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2fv(this.addr,e),mt(t,e)}}function _x(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;r.uniform3fv(this.addr,e),mt(t,e)}}function vx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4fv(this.addr,e),mt(t,e)}}function bx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Du.set(n),r.uniformMatrix2fv(this.addr,!1,Du),mt(t,n)}}function wx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Iu.set(n),r.uniformMatrix3fv(this.addr,!1,Iu),mt(t,n)}}function Mx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Lu.set(n),r.uniformMatrix4fv(this.addr,!1,Lu),mt(t,n)}}function Sx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Tx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2iv(this.addr,e),mt(t,e)}}function Ex(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;r.uniform3iv(this.addr,e),mt(t,e)}}function Ax(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4iv(this.addr,e),mt(t,e)}}function Rx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Cx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2uiv(this.addr,e),mt(t,e)}}function Px(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;r.uniform3uiv(this.addr,e),mt(t,e)}}function Lx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4uiv(this.addr,e),mt(t,e)}}function Ix(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||Ef,i)}function Dx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Rf,i)}function Nx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Cf,i)}function Ox(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Af,i)}function Fx(r){switch(r){case 5126:return xx;case 35664:return yx;case 35665:return _x;case 35666:return vx;case 35674:return bx;case 35675:return wx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ex;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Px;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Ox}}function kx(r,e){r.uniform1fv(this.addr,e)}function Bx(r,e){let t=Vs(e,this.size,2);r.uniform2fv(this.addr,t)}function zx(r,e){let t=Vs(e,this.size,3);r.uniform3fv(this.addr,t)}function Ux(r,e){let t=Vs(e,this.size,4);r.uniform4fv(this.addr,t)}function Hx(r,e){let t=Vs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Vx(r,e){let t=Vs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Gx(r,e){let t=Vs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Wx(r,e){r.uniform1iv(this.addr,e)}function qx(r,e){r.uniform2iv(this.addr,e)}function Xx(r,e){r.uniform3iv(this.addr,e)}function Yx(r,e){r.uniform4iv(this.addr,e)}function Kx(r,e){r.uniform1uiv(this.addr,e)}function Zx(r,e){r.uniform2uiv(this.addr,e)}function Jx(r,e){r.uniform3uiv(this.addr,e)}function jx(r,e){r.uniform4uiv(this.addr,e)}function $x(r,e,t){let n=this.cache,i=e.length,s=da(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ef,s[o])}function Qx(r,e,t){let n=this.cache,i=e.length,s=da(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Rf,s[o])}function ey(r,e,t){let n=this.cache,i=e.length,s=da(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Cf,s[o])}function ty(r,e,t){let n=this.cache,i=e.length,s=da(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Af,s[o])}function ny(r){switch(r){case 5126:return kx;case 35664:return Bx;case 35665:return zx;case 35666:return Ux;case 35674:return Hx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return qx;case 35668:case 35672:return Xx;case 35669:case 35673:return Yx;case 5125:return Kx;case 36294:return Zx;case 36295:return Jx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}var kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=Fx(t.type)}},Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=ny(t.type)}},zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},vl=/(\w+)(\])?(\[|\.)?/g;function Nu(r,e){r.seq.push(e),r.map[e.id]=e}function iy(r,e,t){let n=r.name,i=n.length;for(vl.lastIndex=0;;){let s=vl.exec(n),o=vl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Nu(t,c===void 0?new kl(a,r,e):new Bl(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new zl(a),Nu(t,u)),t=u}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);iy(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ou(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var sy=0;function ry(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function oy(r){switch(r){case Jn:return["Linear","( value )"];case Ee:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",r),["Linear","( value )"]}}function Fu(r,e,t){let n=r.getShaderParameter(e,35713),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+ry(r.getShaderSource(e),o)}else return i}function ay(r,e){let t=oy(e);return"vec4 "+r+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function ly(r,e){let t;switch(e){case pp:t="Linear";break;case mp:t="Reinhard";break;case gp:t="OptimizedCineon";break;case xp:t="ACESFilmic";break;case yp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function cy(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(wr).join(`
`)}function hy(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uy(r,e){let t={},n=r.getProgramParameter(e,35721);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===35674&&(a=2),s.type===35675&&(a=3),s.type===35676&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function wr(r){return r!==""}function ku(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bu(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(r){return r.replace(fy,dy)}function dy(r,e){let t=Le[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Ul(t)}var py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(r){return r.replace(py,my)}function my(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Uu(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gy(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===df?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===gc?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===br&&(e="SHADOWMAP_TYPE_VSM"),e}function xy(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Es:case As:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yy(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function _y(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case xc:e="ENVMAP_BLENDING_MULTIPLY";break;case fp:e="ENVMAP_BLENDING_MIX";break;case dp:e="ENVMAP_BLENDING_ADD";break}return e}function vy(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function by(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=gy(t),c=xy(t),h=yy(t),u=_y(t),f=vy(t),d=t.isWebGL2?"":cy(t),g=hy(s),m=i.createProgram(),p,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=[g].filter(wr).join(`
`),p.length>0&&(p+=`
`),y=[d,g].filter(wr).join(`
`),y.length>0&&(y+=`
`)):(p=[Uu(t),"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),y=[d,Uu(t),"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?Le.tonemapping_pars_fragment:"",t.toneMapping!==pn?ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.encodings_pars_fragment,ay("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),o=Ul(o),o=ku(o,t),o=Bu(o,t),a=Ul(a),a=ku(a,t),a=Bu(a,t),o=zu(o),a=zu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["#define varying in",t.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let x=_+p+o,v=_+y+a,M=Ou(i,35633,x),R=Ou(i,35632,v);if(i.attachShader(m,M),i.attachShader(m,R),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),r.debug.checkShaderErrors){let T=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(M).trim(),q=i.getShaderInfoLog(R).trim(),z=!0,N=!0;if(i.getProgramParameter(m,35714)===!1){z=!1;let I=Fu(i,M,"vertex"),H=Fu(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,35715)+`

Program Info Log: `+T+`
`+I+`
`+H)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(L===""||q==="")&&(N=!1);N&&(this.diagnostics={runnable:z,programLog:T,vertexShader:{log:L,prefix:p},fragmentShader:{log:q,prefix:y}})}i.deleteShader(M),i.deleteShader(R);let P;this.getUniforms=function(){return P===void 0&&(P=new Ts(i,m)),P};let w;return this.getAttributes=function(){return w===void 0&&(w=uy(i,m)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.name=t.shaderName,this.id=sy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var wy=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vl(e),t.set(e,n)),n}},Vl=class{constructor(e){this.id=wy++,this.code=e,this.usedTimes=0}};function My(r,e,t,n,i,s,o){let a=new Go,l=new Hl,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w,T,L,q,z){let N=q.fog,I=z.geometry,H=w.isMeshStandardMaterial?q.environment:null,k=(w.isMeshStandardMaterial?t:e).get(w.envMap||H),V=k&&k.mapping===ua?k.image.height:null,F=g[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=X!==void 0?X.length:0,se=0;I.morphAttributes.position!==void 0&&(se=1),I.morphAttributes.normal!==void 0&&(se=2),I.morphAttributes.color!==void 0&&(se=3);let W,U,Z,O;if(F){let Ne=Pn[F];W=Ne.vertexShader,U=Ne.fragmentShader}else W=w.vertexShader,U=w.fragmentShader,l.update(w),Z=l.getVertexShaderID(w),O=l.getFragmentShaderID(w);let te=r.getRenderTarget(),ae=w.alphaTest>0,ue=w.clearcoat>0,pe=w.iridescence>0;return{isWebGL2:h,shaderID:F,shaderName:w.type,vertexShader:W,fragmentShader:U,defines:w.defines,customVertexShaderID:Z,customFragmentShaderID:O,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,instancing:z.isInstancedMesh===!0,instancingColor:z.isInstancedMesh===!0&&z.instanceColor!==null,supportsVertexTextures:f,outputEncoding:te===null?r.outputEncoding:te.isXRRenderTarget===!0?te.texture.encoding:Jn,map:!!w.map,matcap:!!w.matcap,envMap:!!k,envMapMode:k&&k.mapping,envMapCubeUVHeight:V,lightMap:!!w.lightMap,aoMap:!!w.aoMap,emissiveMap:!!w.emissiveMap,bumpMap:!!w.bumpMap,normalMap:!!w.normalMap,objectSpaceNormalMap:w.normalMapType===Bp,tangentSpaceNormalMap:w.normalMapType===wc,decodeVideoTexture:!!w.map&&w.map.isVideoTexture===!0&&w.map.encoding===Ee,clearcoat:ue,clearcoatMap:ue&&!!w.clearcoatMap,clearcoatRoughnessMap:ue&&!!w.clearcoatRoughnessMap,clearcoatNormalMap:ue&&!!w.clearcoatNormalMap,iridescence:pe,iridescenceMap:pe&&!!w.iridescenceMap,iridescenceThicknessMap:pe&&!!w.iridescenceThicknessMap,displacementMap:!!w.displacementMap,roughnessMap:!!w.roughnessMap,metalnessMap:!!w.metalnessMap,specularMap:!!w.specularMap,specularIntensityMap:!!w.specularIntensityMap,specularColorMap:!!w.specularColorMap,opaque:w.transparent===!1&&w.blending===bs,alphaMap:!!w.alphaMap,alphaTest:ae,gradientMap:!!w.gradientMap,sheen:w.sheen>0,sheenColorMap:!!w.sheenColorMap,sheenRoughnessMap:!!w.sheenRoughnessMap,transmission:w.transmission>0,transmissionMap:!!w.transmissionMap,thicknessMap:!!w.thicknessMap,combine:w.combine,vertexTangents:!!w.normalMap&&!!I.attributes.tangent,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUvs:!!w.map||!!w.bumpMap||!!w.normalMap||!!w.specularMap||!!w.alphaMap||!!w.emissiveMap||!!w.roughnessMap||!!w.metalnessMap||!!w.clearcoatMap||!!w.clearcoatRoughnessMap||!!w.clearcoatNormalMap||!!w.iridescenceMap||!!w.iridescenceThicknessMap||!!w.displacementMap||!!w.transmissionMap||!!w.thicknessMap||!!w.specularIntensityMap||!!w.specularColorMap||!!w.sheenColorMap||!!w.sheenRoughnessMap,uvsVertexOnly:!(w.map||w.bumpMap||w.normalMap||w.specularMap||w.alphaMap||w.emissiveMap||w.roughnessMap||w.metalnessMap||w.clearcoatNormalMap||w.iridescenceMap||w.iridescenceThicknessMap||w.transmission>0||w.transmissionMap||w.thicknessMap||w.specularIntensityMap||w.specularColorMap||w.sheen>0||w.sheenColorMap||w.sheenRoughnessMap)&&!!w.displacementMap,fog:!!N,useFog:w.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:!!w.flatShading,sizeAttenuation:w.sizeAttenuation,logarithmicDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:se,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:w.toneMapped?r.toneMapping:pn,useLegacyLights:r.useLegacyLights,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ft,flipSided:w.side===wt,useDepthPacking:!!w.depthPacking,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:w.extensions&&w.extensions.derivatives,extensionFragDepth:w.extensions&&w.extensions.fragDepth,extensionDrawBuffers:w.extensions&&w.extensions.drawBuffers,extensionShaderTextureLOD:w.extensions&&w.extensions.shaderTextureLOD,rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),customProgramCacheKey:w.customProgramCacheKey()}}function p(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)T.push(L),T.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(T,w),_(T,w),T.push(r.outputEncoding)),T.push(w.customProgramCacheKey),T.join()}function y(w,T){w.push(T.precision),w.push(T.outputEncoding),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.combine),w.push(T.vertexUvs),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function _(w,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.map&&a.enable(4),T.matcap&&a.enable(5),T.envMap&&a.enable(6),T.lightMap&&a.enable(7),T.aoMap&&a.enable(8),T.emissiveMap&&a.enable(9),T.bumpMap&&a.enable(10),T.normalMap&&a.enable(11),T.objectSpaceNormalMap&&a.enable(12),T.tangentSpaceNormalMap&&a.enable(13),T.clearcoat&&a.enable(14),T.clearcoatMap&&a.enable(15),T.clearcoatRoughnessMap&&a.enable(16),T.clearcoatNormalMap&&a.enable(17),T.iridescence&&a.enable(18),T.iridescenceMap&&a.enable(19),T.iridescenceThicknessMap&&a.enable(20),T.displacementMap&&a.enable(21),T.specularMap&&a.enable(22),T.roughnessMap&&a.enable(23),T.metalnessMap&&a.enable(24),T.gradientMap&&a.enable(25),T.alphaMap&&a.enable(26),T.alphaTest&&a.enable(27),T.vertexColors&&a.enable(28),T.vertexAlphas&&a.enable(29),T.vertexUvs&&a.enable(30),T.vertexTangents&&a.enable(31),T.uvsVertexOnly&&a.enable(32),w.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.specularIntensityMap&&a.enable(15),T.specularColorMap&&a.enable(16),T.transmission&&a.enable(17),T.transmissionMap&&a.enable(18),T.thicknessMap&&a.enable(19),T.sheen&&a.enable(20),T.sheenColorMap&&a.enable(21),T.sheenRoughnessMap&&a.enable(22),T.decodeVideoTexture&&a.enable(23),T.opaque&&a.enable(24),w.push(a.mask)}function x(w){let T=g[w.type],L;if(T){let q=Pn[T];L=Hs.clone(q.uniforms)}else L=w.uniforms;return L}function v(w,T){let L;for(let q=0,z=c.length;q<z;q++){let N=c[q];if(N.cacheKey===T){L=N,++L.usedTimes;break}}return L===void 0&&(L=new by(r,T,w,s),c.push(L)),L}function M(w){if(--w.usedTimes===0){let T=c.indexOf(w);c[T]=c[c.length-1],c.pop(),w.destroy()}}function R(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:v,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:P}}function Sy(){let r=new WeakMap;function e(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function t(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Ty(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Hu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Vu(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,m,p){let y=r[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:m,group:p},r[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=d,y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=m,y.group=p),e++,y}function a(u,f,d,g,m,p){let y=o(u,f,d,g,m,p);d.transmission>0?n.push(y):d.transparent===!0?i.push(y):t.push(y)}function l(u,f,d,g,m,p){let y=o(u,f,d,g,m,p);d.transmission>0?n.unshift(y):d.transparent===!0?i.unshift(y):t.unshift(y)}function c(u,f){t.length>1&&t.sort(u||Ty),n.length>1&&n.sort(f||Hu),i.length>1&&i.sort(f||Hu)}function h(){for(let u=e,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Ey(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Vu,r.set(n,[o])):i>=s.length?(o=new Vu,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Ay(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new ce};break;case"SpotLight":t={position:new S,direction:new S,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new S,halfWidth:new S,halfHeight:new S};break}return r[e.id]=t,t}}}function Ry(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Cy=0;function Py(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Ly(r,e){let t=new Ay,n=Ry(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let h=0;h<9;h++)i.probe.push(new S);let s=new S,o=new xe,a=new xe;function l(h,u){let f=0,d=0,g=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let m=0,p=0,y=0,_=0,x=0,v=0,M=0,R=0,P=0,w=0;h.sort(Py);let T=u===!0?Math.PI:1;for(let q=0,z=h.length;q<z;q++){let N=h[q],I=N.color,H=N.intensity,k=N.distance,V=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=I.r*H*T,d+=I.g*H*T,g+=I.b*H*T;else if(N.isLightProbe)for(let F=0;F<9;F++)i.probe[F].addScaledVector(N.sh.coefficients[F],H);else if(N.isDirectionalLight){let F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity*T),N.castShadow){let X=N.shadow,$=n.get(N);$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=N.shadow.matrix,v++}i.directional[m]=F,m++}else if(N.isSpotLight){let F=t.get(N);F.position.setFromMatrixPosition(N.matrixWorld),F.color.copy(I).multiplyScalar(H*T),F.distance=k,F.coneCos=Math.cos(N.angle),F.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),F.decay=N.decay,i.spot[y]=F;let X=N.shadow;if(N.map&&(i.spotLightMap[P]=N.map,P++,X.updateMatrices(N),N.castShadow&&w++),i.spotLightMatrix[y]=X.matrix,N.castShadow){let $=n.get(N);$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=V,R++}y++}else if(N.isRectAreaLight){let F=t.get(N);F.color.copy(I).multiplyScalar(H),F.halfWidth.set(N.width*.5,0,0),F.halfHeight.set(0,N.height*.5,0),i.rectArea[_]=F,_++}else if(N.isPointLight){let F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity*T),F.distance=N.distance,F.decay=N.decay,N.castShadow){let X=N.shadow,$=n.get(N);$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=N.shadow.matrix,M++}i.point[p]=F,p++}else if(N.isHemisphereLight){let F=t.get(N);F.skyColor.copy(N.color).multiplyScalar(H*T),F.groundColor.copy(N.groundColor).multiplyScalar(H*T),i.hemi[x]=F,x++}}_>0&&(e.isWebGL2||r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;let L=i.hash;(L.directionalLength!==m||L.pointLength!==p||L.spotLength!==y||L.rectAreaLength!==_||L.hemiLength!==x||L.numDirectionalShadows!==v||L.numPointShadows!==M||L.numSpotShadows!==R||L.numSpotMaps!==P)&&(i.directional.length=m,i.spot.length=y,i.rectArea.length=_,i.point.length=p,i.hemi.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=R+P-w,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=w,L.directionalLength=m,L.pointLength=p,L.spotLength=y,L.rectAreaLength=_,L.hemiLength=x,L.numDirectionalShadows=v,L.numPointShadows=M,L.numSpotShadows=R,L.numSpotMaps=P,i.version=Cy++)}function c(h,u){let f=0,d=0,g=0,m=0,p=0,y=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){let v=h[_];if(v.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(y),f++}else if(v.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(y),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(y),g++}else if(v.isRectAreaLight){let M=i.rectArea[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(y),a.identity(),o.copy(v.matrixWorld),o.premultiply(y),a.extractRotation(o),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(y),d++}else if(v.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(y),p++}}}return{setup:l,setupView:c,state:i}}function Gu(r,e){let t=new Ly(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Iy(r,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new Gu(r,e),t.set(s,[l])):o>=a.length?(l=new Gu(r,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Gl=class extends zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wl=class extends zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new S,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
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
}`;function Oy(r,e,t){let n=new Or,i=new ie,s=new ie,o=new Xe,a=new Gl({depthPacking:kp}),l=new Wl,c={},h=t.maxTextureSize,u={[Ln]:wt,[wt]:Ln,[Ft]:Ft},f=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Dy,fragmentShader:Ny}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new _e(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df,this.render=function(v,M,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;let P=r.getRenderTarget(),w=r.getActiveCubeFace(),T=r.getActiveMipmapLevel(),L=r.state;L.setBlending(di),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);for(let q=0,z=v.length;q<z;q++){let N=v[q],I=N.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);let H=I.getFrameExtents();if(i.multiply(H),s.copy(I.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/H.x),i.x=s.x*H.x,I.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/H.y),i.y=s.y*H.y,I.mapSize.y=s.y)),I.map===null){let V=this.type!==br?{minFilter:dt,magFilter:dt}:{};I.map=new St(i.x,i.y,V),I.map.texture.name=N.name+".shadowMap",I.camera.updateProjectionMatrix()}r.setRenderTarget(I.map),r.clear();let k=I.getViewportCount();for(let V=0;V<k;V++){let F=I.getViewport(V);o.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),L.viewport(o),I.updateMatrices(N,V),n=I.getFrustum(),x(M,R,I.camera,N,this.type)}I.isPointLightShadow!==!0&&this.type===br&&y(I,R),I.needsUpdate=!1}p.needsUpdate=!1,r.setRenderTarget(P,w,T)};function y(v,M){let R=e.update(m);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new St(i.x,i.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,r.setRenderTarget(v.mapPass),r.clear(),r.renderBufferDirect(M,null,R,f,m,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,r.setRenderTarget(v.map),r.clear(),r.renderBufferDirect(M,null,R,d,m,null)}function _(v,M,R,P,w,T){let L=null,q=R.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(q!==void 0)L=q;else if(L=R.isPointLight===!0?l:a,r.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let z=L.uuid,N=M.uuid,I=c[z];I===void 0&&(I={},c[z]=I);let H=I[N];H===void 0&&(H=L.clone(),I[N]=H),L=H}return L.visible=M.visible,L.wireframe=M.wireframe,T===br?L.side=M.shadowSide!==null?M.shadowSide:M.side:L.side=M.shadowSide!==null?M.shadowSide:u[M.side],L.alphaMap=M.alphaMap,L.alphaTest=M.alphaTest,L.map=M.map,L.clipShadows=M.clipShadows,L.clippingPlanes=M.clippingPlanes,L.clipIntersection=M.clipIntersection,L.displacementMap=M.displacementMap,L.displacementScale=M.displacementScale,L.displacementBias=M.displacementBias,L.wireframeLinewidth=M.wireframeLinewidth,L.linewidth=M.linewidth,R.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(L.referencePosition.setFromMatrixPosition(R.matrixWorld),L.nearDistance=P,L.farDistance=w),L}function x(v,M,R,P,w){if(v.visible===!1)return;if(v.layers.test(M.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&w===br)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,v.matrixWorld);let q=e.update(v),z=v.material;if(Array.isArray(z)){let N=q.groups;for(let I=0,H=N.length;I<H;I++){let k=N[I],V=z[k.materialIndex];if(V&&V.visible){let F=_(v,V,P,R.near,R.far,w);r.renderBufferDirect(R,null,q,F,v,k)}}}else if(z.visible){let N=_(v,z,P,R.near,R.far,w);r.renderBufferDirect(R,null,q,N,v,null)}}let L=v.children;for(let q=0,z=L.length;q<z;q++)x(L[q],M,R,P,w)}}function Fy(r,e,t){let n=t.isWebGL2;function i(){let D=!1,K=new Xe,ne=null,fe=new Xe(0,0,0,0);return{setMask:function(me){ne!==me&&!D&&(r.colorMask(me,me,me,me),ne=me)},setLocked:function(me){D=me},setClear:function(me,$e,xt,Lt,En){En===!0&&(me*=Lt,$e*=Lt,xt*=Lt),K.set(me,$e,xt,Lt),fe.equals(K)===!1&&(r.clearColor(me,$e,xt,Lt),fe.copy(K))},reset:function(){D=!1,ne=null,fe.set(-1,0,0,0)}}}function s(){let D=!1,K=null,ne=null,fe=null;return{setTest:function(me){me?ae(2929):ue(2929)},setMask:function(me){K!==me&&!D&&(r.depthMask(me),K=me)},setFunc:function(me){if(ne!==me){switch(me){case rp:r.depthFunc(512);break;case op:r.depthFunc(519);break;case ap:r.depthFunc(513);break;case Rl:r.depthFunc(515);break;case lp:r.depthFunc(514);break;case cp:r.depthFunc(518);break;case hp:r.depthFunc(516);break;case up:r.depthFunc(517);break;default:r.depthFunc(515)}ne=me}},setLocked:function(me){D=me},setClear:function(me){fe!==me&&(r.clearDepth(me),fe=me)},reset:function(){D=!1,K=null,ne=null,fe=null}}}function o(){let D=!1,K=null,ne=null,fe=null,me=null,$e=null,xt=null,Lt=null,En=null;return{setTest:function(ot){D||(ot?ae(2960):ue(2960))},setMask:function(ot){K!==ot&&!D&&(r.stencilMask(ot),K=ot)},setFunc:function(ot,tn,An){(ne!==ot||fe!==tn||me!==An)&&(r.stencilFunc(ot,tn,An),ne=ot,fe=tn,me=An)},setOp:function(ot,tn,An){($e!==ot||xt!==tn||Lt!==An)&&(r.stencilOp(ot,tn,An),$e=ot,xt=tn,Lt=An)},setLocked:function(ot){D=ot},setClear:function(ot){En!==ot&&(r.clearStencil(ot),En=ot)},reset:function(){D=!1,K=null,ne=null,fe=null,me=null,$e=null,xt=null,Lt=null,En=null}}}let a=new i,l=new s,c=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,m=[],p=null,y=!1,_=null,x=null,v=null,M=null,R=null,P=null,w=null,T=!1,L=null,q=null,z=null,N=null,I=null,H=r.getParameter(35661),k=!1,V=0,F=r.getParameter(7938);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=V>=2);let X=null,$={},se=r.getParameter(3088),W=r.getParameter(2978),U=new Xe().fromArray(se),Z=new Xe().fromArray(W);function O(D,K,ne){let fe=new Uint8Array(4),me=r.createTexture();r.bindTexture(D,me),r.texParameteri(D,10241,9728),r.texParameteri(D,10240,9728);for(let $e=0;$e<ne;$e++)r.texImage2D(K+$e,0,6408,1,1,0,6408,5121,fe);return me}let te={};te[3553]=O(3553,3553,1),te[34067]=O(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ae(2929),l.setFunc(Rl),Wt(!1),Pt(Fh),ae(2884),Ct(di);function ae(D){f[D]!==!0&&(r.enable(D),f[D]=!0)}function ue(D){f[D]!==!1&&(r.disable(D),f[D]=!1)}function pe(D,K){return d[D]!==K?(r.bindFramebuffer(D,K),d[D]=K,n&&(D===36009&&(d[36160]=K),D===36160&&(d[36009]=K)),!0):!1}function we(D,K){let ne=m,fe=!1;if(D)if(ne=g.get(K),ne===void 0&&(ne=[],g.set(K,ne)),D.isWebGLMultipleRenderTargets){let me=D.texture;if(ne.length!==me.length||ne[0]!==36064){for(let $e=0,xt=me.length;$e<xt;$e++)ne[$e]=36064+$e;ne.length=me.length,fe=!0}}else ne[0]!==36064&&(ne[0]=36064,fe=!0);else ne[0]!==1029&&(ne[0]=1029,fe=!0);fe&&(t.isWebGL2?r.drawBuffers(ne):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ne))}function Ne(D){return p!==D?(r.useProgram(D),p=D,!0):!1}let Fe={[xs]:32774,[Kd]:32778,[Zd]:32779};if(n)Fe[zh]=32775,Fe[Uh]=32776;else{let D=e.get("EXT_blend_minmax");D!==null&&(Fe[zh]=D.MIN_EXT,Fe[Uh]=D.MAX_EXT)}let qe={[Jd]:0,[jd]:1,[$d]:768,[pf]:770,[sp]:776,[np]:774,[ep]:772,[Qd]:769,[mf]:771,[ip]:775,[tp]:773};function Ct(D,K,ne,fe,me,$e,xt,Lt){if(D===di){y===!0&&(ue(3042),y=!1);return}if(y===!1&&(ae(3042),y=!0),D!==Yd){if(D!==_||Lt!==T){if((x!==xs||R!==xs)&&(r.blendEquation(32774),x=xs,R=xs),Lt)switch(D){case bs:r.blendFuncSeparate(1,771,1,771);break;case ko:r.blendFunc(1,1);break;case kh:r.blendFuncSeparate(0,769,0,1);break;case Bh:r.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case bs:r.blendFuncSeparate(770,771,1,771);break;case ko:r.blendFunc(770,1);break;case kh:r.blendFuncSeparate(0,769,0,1);break;case Bh:r.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,M=null,P=null,w=null,_=D,T=Lt}return}me=me||K,$e=$e||ne,xt=xt||fe,(K!==x||me!==R)&&(r.blendEquationSeparate(Fe[K],Fe[me]),x=K,R=me),(ne!==v||fe!==M||$e!==P||xt!==w)&&(r.blendFuncSeparate(qe[ne],qe[fe],qe[$e],qe[xt]),v=ne,M=fe,P=$e,w=xt),_=D,T=!1}function cn(D,K){D.side===Ft?ue(2884):ae(2884);let ne=D.side===wt;K&&(ne=!ne),Wt(ne),D.blending===bs&&D.transparent===!1?Ct(di):Ct(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),a.setMask(D.colorWrite);let fe=D.stencilWrite;c.setTest(fe),fe&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),nt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(32926):ue(32926)}function Wt(D){L!==D&&(D?r.frontFace(2304):r.frontFace(2305),L=D)}function Pt(D){D!==qd?(ae(2884),D!==q&&(D===Fh?r.cullFace(1029):D===Xd?r.cullFace(1028):r.cullFace(1032))):ue(2884),q=D}function rt(D){D!==z&&(k&&r.lineWidth(D),z=D)}function nt(D,K,ne){D?(ae(32823),(N!==K||I!==ne)&&(r.polygonOffset(K,ne),N=K,I=ne)):ue(32823)}function Tn(D){D?ae(3089):ue(3089)}function hn(D){D===void 0&&(D=33984+H-1),X!==D&&(r.activeTexture(D),X=D)}function C(D,K,ne){ne===void 0&&(X===null?ne=33984+H-1:ne=X);let fe=$[ne];fe===void 0&&(fe={type:void 0,texture:void 0},$[ne]=fe),(fe.type!==D||fe.texture!==K)&&(X!==ne&&(r.activeTexture(ne),X=ne),r.bindTexture(D,K||te[D]),fe.type=D,fe.texture=K)}function E(){let D=$[X];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function he(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(D){U.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),U.copy(D))}function ye(D){Z.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function Ge(D,K){let ne=u.get(K);ne===void 0&&(ne=new WeakMap,u.set(K,ne));let fe=ne.get(D);fe===void 0&&(fe=r.getUniformBlockIndex(K,D.name),ne.set(D,fe))}function it(D,K){let fe=u.get(K).get(D);h.get(K)!==fe&&(r.uniformBlockBinding(K,fe,D.__bindingPointIndex),h.set(K,fe))}function gt(){r.disable(3042),r.disable(2884),r.disable(2929),r.disable(32823),r.disable(3089),r.disable(2960),r.disable(32926),r.blendEquation(32774),r.blendFunc(1,0),r.blendFuncSeparate(1,0,1,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(513),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(519,0,4294967295),r.stencilOp(7680,7680,7680),r.clearStencil(0),r.cullFace(1029),r.frontFace(2305),r.polygonOffset(0,0),r.activeTexture(33984),r.bindFramebuffer(36160,null),n===!0&&(r.bindFramebuffer(36009,null),r.bindFramebuffer(36008,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},X=null,$={},d={},g=new WeakMap,m=[],p=null,y=!1,_=null,x=null,v=null,M=null,R=null,P=null,w=null,T=!1,L=null,q=null,z=null,N=null,I=null,U.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ae,disable:ue,bindFramebuffer:pe,drawBuffers:we,useProgram:Ne,setBlending:Ct,setMaterial:cn,setFlipSided:Wt,setCullFace:Pt,setLineWidth:rt,setPolygonOffset:nt,setScissorTest:Tn,activeTexture:hn,bindTexture:C,unbindTexture:E,compressedTexImage2D:J,compressedTexImage3D:re,texImage2D:ge,texImage3D:Ae,updateUBOMapping:Ge,uniformBlockBinding:it,texStorage2D:ee,texStorage3D:Te,texSubImage2D:oe,texSubImage3D:he,compressedTexSubImage2D:ve,compressedTexSubImage3D:de,scissor:Me,viewport:ye,reset:gt}}function ky(r,e,t,n,i,s,o){let a=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,h=i.maxTextureSize,u=i.maxSamples,f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap,m,p=new WeakMap,y=!1;try{y=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,E){return y?new OffscreenCanvas(C,E):Dr("canvas")}function x(C,E,J,re){let oe=1;if((C.width>re||C.height>re)&&(oe=re/Math.max(C.width,C.height)),oe<1||E===!0)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap){let he=E?bf:Math.floor,ve=he(oe*C.width),de=he(oe*C.height);m===void 0&&(m=_(ve,de));let ee=J?_(ve,de):m;return ee.width=ve,ee.height=de,ee.getContext("2d").drawImage(C,0,0,ve,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+ve+"x"+de+")."),ee}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function v(C){return Dl(C.width)&&Dl(C.height)}function M(C){return a?!1:C.wrapS!==jt||C.wrapT!==jt||C.minFilter!==dt&&C.minFilter!==vt}function R(C,E){return C.generateMipmaps&&E&&C.minFilter!==dt&&C.minFilter!==vt}function P(C){r.generateMipmap(C)}function w(C,E,J,re,oe=!1){if(a===!1)return E;if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let he=E;return E===6403&&(J===5126&&(he=33326),J===5131&&(he=33325),J===5121&&(he=33321)),E===33319&&(J===5126&&(he=33328),J===5131&&(he=33327),J===5121&&(he=33323)),E===6408&&(J===5126&&(he=34836),J===5131&&(he=34842),J===5121&&(he=re===Ee&&oe===!1?35907:32856),J===32819&&(he=32854),J===32820&&(he=32855)),(he===33325||he===33326||he===33327||he===33328||he===34842||he===34836)&&e.get("EXT_color_buffer_float"),he}function T(C,E,J){return R(C,J)===!0||C.isFramebufferTexture&&C.minFilter!==dt&&C.minFilter!==vt?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function L(C){return C===dt||C===Bo||C===Mr?9728:9729}function q(C){let E=C.target;E.removeEventListener("dispose",q),N(E),E.isVideoTexture&&g.delete(E)}function z(C){let E=C.target;E.removeEventListener("dispose",z),H(E)}function N(C){let E=n.get(C);if(E.__webglInit===void 0)return;let J=C.source,re=p.get(J);if(re){let oe=re[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&I(C),Object.keys(re).length===0&&p.delete(J)}n.remove(C)}function I(C){let E=n.get(C);r.deleteTexture(E.__webglTexture);let J=C.source,re=p.get(J);delete re[E.__cacheKey],o.memory.textures--}function H(C){let E=C.texture,J=n.get(C),re=n.get(E);if(re.__webglTexture!==void 0&&(r.deleteTexture(re.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++)r.deleteFramebuffer(J.__webglFramebuffer[oe]),J.__webglDepthbuffer&&r.deleteRenderbuffer(J.__webglDepthbuffer[oe]);else{if(r.deleteFramebuffer(J.__webglFramebuffer),J.__webglDepthbuffer&&r.deleteRenderbuffer(J.__webglDepthbuffer),J.__webglMultisampledFramebuffer&&r.deleteFramebuffer(J.__webglMultisampledFramebuffer),J.__webglColorRenderbuffer)for(let oe=0;oe<J.__webglColorRenderbuffer.length;oe++)J.__webglColorRenderbuffer[oe]&&r.deleteRenderbuffer(J.__webglColorRenderbuffer[oe]);J.__webglDepthRenderbuffer&&r.deleteRenderbuffer(J.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let oe=0,he=E.length;oe<he;oe++){let ve=n.get(E[oe]);ve.__webglTexture&&(r.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(E[oe])}n.remove(E),n.remove(C)}let k=0;function V(){k=0}function F(){let C=k;return C>=l&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+l),k+=1,C}function X(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.encoding),E.join()}function $(C,E){let J=n.get(C);if(C.isVideoTexture&&Tn(C),C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){let re=C.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(J,C,E);return}}t.bindTexture(3553,J.__webglTexture,33984+E)}function se(C,E){let J=n.get(C);if(C.version>0&&J.__version!==C.version){ue(J,C,E);return}t.bindTexture(35866,J.__webglTexture,33984+E)}function W(C,E){let J=n.get(C);if(C.version>0&&J.__version!==C.version){ue(J,C,E);return}t.bindTexture(32879,J.__webglTexture,33984+E)}function U(C,E){let J=n.get(C);if(C.version>0&&J.__version!==C.version){pe(J,C,E);return}t.bindTexture(34067,J.__webglTexture,33984+E)}let Z={[Zn]:10497,[jt]:33071,[Cr]:33648},O={[dt]:9728,[Bo]:9984,[Mr]:9986,[vt]:9729,[yc]:9985,[pi]:9987};function te(C,E,J){if(J?(r.texParameteri(C,10242,Z[E.wrapS]),r.texParameteri(C,10243,Z[E.wrapT]),(C===32879||C===35866)&&r.texParameteri(C,32882,Z[E.wrapR]),r.texParameteri(C,10240,O[E.magFilter]),r.texParameteri(C,10241,O[E.minFilter])):(r.texParameteri(C,10242,33071),r.texParameteri(C,10243,33071),(C===32879||C===35866)&&r.texParameteri(C,32882,33071),(E.wrapS!==jt||E.wrapT!==jt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(C,10240,L(E.magFilter)),r.texParameteri(C,10241,L(E.minFilter)),E.minFilter!==dt&&E.minFilter!==vt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){let re=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===dt||E.minFilter!==Mr&&E.minFilter!==pi||E.type===ui&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===Pr&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(r.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function ae(C,E){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",q));let re=E.source,oe=p.get(re);oe===void 0&&(oe={},p.set(re,oe));let he=X(E);if(he!==C.__cacheKey){oe[he]===void 0&&(oe[he]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,J=!0),oe[he].usedTimes++;let ve=oe[C.__cacheKey];ve!==void 0&&(oe[C.__cacheKey].usedTimes--,ve.usedTimes===0&&I(E)),C.__cacheKey=he,C.__webglTexture=oe[he].texture}return J}function ue(C,E,J){let re=3553;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=35866),E.isData3DTexture&&(re=32879);let oe=ae(C,E),he=E.source;t.bindTexture(re,C.__webglTexture,33984+J);let ve=n.get(he);if(he.version!==ve.__version||oe===!0){t.activeTexture(33984+J),r.pixelStorei(37440,E.flipY),r.pixelStorei(37441,E.premultiplyAlpha),r.pixelStorei(3317,E.unpackAlignment),r.pixelStorei(37443,0);let de=M(E)&&v(E.image)===!1,ee=x(E.image,de,!1,h);ee=hn(E,ee);let Te=v(ee)||a,ge=s.convert(E.format,E.encoding),Ae=s.convert(E.type),Me=w(E.internalFormat,ge,Ae,E.encoding,E.isVideoTexture);te(re,E,Te);let ye,Ge=E.mipmaps,it=a&&E.isVideoTexture!==!0,gt=ve.__version===void 0||oe===!0,D=T(E,ee,Te);if(E.isDepthTexture)Me=6402,a?E.type===ui?Me=36012:E.type===Xn?Me=33190:E.type===ws?Me=35056:Me=33189:E.type===ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Kn&&Me===6402&&E.type!==xf&&E.type!==Xn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Xn,Ae=s.convert(E.type)),E.format===Rs&&Me===6402&&(Me=34041,E.type!==ws&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=ws,Ae=s.convert(E.type))),gt&&(it?t.texStorage2D(3553,1,Me,ee.width,ee.height):t.texImage2D(3553,0,Me,ee.width,ee.height,0,ge,Ae,null));else if(E.isDataTexture)if(Ge.length>0&&Te){it&&gt&&t.texStorage2D(3553,D,Me,Ge[0].width,Ge[0].height);for(let K=0,ne=Ge.length;K<ne;K++)ye=Ge[K],it?t.texSubImage2D(3553,K,0,0,ye.width,ye.height,ge,Ae,ye.data):t.texImage2D(3553,K,Me,ye.width,ye.height,0,ge,Ae,ye.data);E.generateMipmaps=!1}else it?(gt&&t.texStorage2D(3553,D,Me,ee.width,ee.height),t.texSubImage2D(3553,0,0,0,ee.width,ee.height,ge,Ae,ee.data)):t.texImage2D(3553,0,Me,ee.width,ee.height,0,ge,Ae,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){it&&gt&&t.texStorage3D(35866,D,Me,Ge[0].width,Ge[0].height,ee.depth);for(let K=0,ne=Ge.length;K<ne;K++)ye=Ge[K],E.format!==qt?ge!==null?it?t.compressedTexSubImage3D(35866,K,0,0,0,ye.width,ye.height,ee.depth,ge,ye.data,0,0):t.compressedTexImage3D(35866,K,Me,ye.width,ye.height,ee.depth,0,ye.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?t.texSubImage3D(35866,K,0,0,0,ye.width,ye.height,ee.depth,ge,Ae,ye.data):t.texImage3D(35866,K,Me,ye.width,ye.height,ee.depth,0,ge,Ae,ye.data)}else{it&&gt&&t.texStorage2D(3553,D,Me,Ge[0].width,Ge[0].height);for(let K=0,ne=Ge.length;K<ne;K++)ye=Ge[K],E.format!==qt?ge!==null?it?t.compressedTexSubImage2D(3553,K,0,0,ye.width,ye.height,ge,ye.data):t.compressedTexImage2D(3553,K,Me,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?t.texSubImage2D(3553,K,0,0,ye.width,ye.height,ge,Ae,ye.data):t.texImage2D(3553,K,Me,ye.width,ye.height,0,ge,Ae,ye.data)}else if(E.isDataArrayTexture)it?(gt&&t.texStorage3D(35866,D,Me,ee.width,ee.height,ee.depth),t.texSubImage3D(35866,0,0,0,0,ee.width,ee.height,ee.depth,ge,Ae,ee.data)):t.texImage3D(35866,0,Me,ee.width,ee.height,ee.depth,0,ge,Ae,ee.data);else if(E.isData3DTexture)it?(gt&&t.texStorage3D(32879,D,Me,ee.width,ee.height,ee.depth),t.texSubImage3D(32879,0,0,0,0,ee.width,ee.height,ee.depth,ge,Ae,ee.data)):t.texImage3D(32879,0,Me,ee.width,ee.height,ee.depth,0,ge,Ae,ee.data);else if(E.isFramebufferTexture){if(gt)if(it)t.texStorage2D(3553,D,Me,ee.width,ee.height);else{let K=ee.width,ne=ee.height;for(let fe=0;fe<D;fe++)t.texImage2D(3553,fe,Me,K,ne,0,ge,Ae,null),K>>=1,ne>>=1}}else if(Ge.length>0&&Te){it&&gt&&t.texStorage2D(3553,D,Me,Ge[0].width,Ge[0].height);for(let K=0,ne=Ge.length;K<ne;K++)ye=Ge[K],it?t.texSubImage2D(3553,K,0,0,ge,Ae,ye):t.texImage2D(3553,K,Me,ge,Ae,ye);E.generateMipmaps=!1}else it?(gt&&t.texStorage2D(3553,D,Me,ee.width,ee.height),t.texSubImage2D(3553,0,0,0,ge,Ae,ee)):t.texImage2D(3553,0,Me,ge,Ae,ee);R(E,Te)&&P(re),ve.__version=he.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function pe(C,E,J){if(E.image.length!==6)return;let re=ae(C,E),oe=E.source;t.bindTexture(34067,C.__webglTexture,33984+J);let he=n.get(oe);if(oe.version!==he.__version||re===!0){t.activeTexture(33984+J),r.pixelStorei(37440,E.flipY),r.pixelStorei(37441,E.premultiplyAlpha),r.pixelStorei(3317,E.unpackAlignment),r.pixelStorei(37443,0);let ve=E.isCompressedTexture||E.image[0].isCompressedTexture,de=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let K=0;K<6;K++)!ve&&!de?ee[K]=x(E.image[K],!1,!0,c):ee[K]=de?E.image[K].image:E.image[K],ee[K]=hn(E,ee[K]);let Te=ee[0],ge=v(Te)||a,Ae=s.convert(E.format,E.encoding),Me=s.convert(E.type),ye=w(E.internalFormat,Ae,Me,E.encoding),Ge=a&&E.isVideoTexture!==!0,it=he.__version===void 0||re===!0,gt=T(E,Te,ge);te(34067,E,ge);let D;if(ve){Ge&&it&&t.texStorage2D(34067,gt,ye,Te.width,Te.height);for(let K=0;K<6;K++){D=ee[K].mipmaps;for(let ne=0;ne<D.length;ne++){let fe=D[ne];E.format!==qt?Ae!==null?Ge?t.compressedTexSubImage2D(34069+K,ne,0,0,fe.width,fe.height,Ae,fe.data):t.compressedTexImage2D(34069+K,ne,ye,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?t.texSubImage2D(34069+K,ne,0,0,fe.width,fe.height,Ae,Me,fe.data):t.texImage2D(34069+K,ne,ye,fe.width,fe.height,0,Ae,Me,fe.data)}}}else{D=E.mipmaps,Ge&&it&&(D.length>0&&gt++,t.texStorage2D(34067,gt,ye,ee[0].width,ee[0].height));for(let K=0;K<6;K++)if(de){Ge?t.texSubImage2D(34069+K,0,0,0,ee[K].width,ee[K].height,Ae,Me,ee[K].data):t.texImage2D(34069+K,0,ye,ee[K].width,ee[K].height,0,Ae,Me,ee[K].data);for(let ne=0;ne<D.length;ne++){let me=D[ne].image[K].image;Ge?t.texSubImage2D(34069+K,ne+1,0,0,me.width,me.height,Ae,Me,me.data):t.texImage2D(34069+K,ne+1,ye,me.width,me.height,0,Ae,Me,me.data)}}else{Ge?t.texSubImage2D(34069+K,0,0,0,Ae,Me,ee[K]):t.texImage2D(34069+K,0,ye,Ae,Me,ee[K]);for(let ne=0;ne<D.length;ne++){let fe=D[ne];Ge?t.texSubImage2D(34069+K,ne+1,0,0,Ae,Me,fe.image[K]):t.texImage2D(34069+K,ne+1,ye,Ae,Me,fe.image[K])}}}R(E,ge)&&P(34067),he.__version=oe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function we(C,E,J,re,oe){let he=s.convert(J.format,J.encoding),ve=s.convert(J.type),de=w(J.internalFormat,he,ve,J.encoding);n.get(E).__hasExternalTextures||(oe===32879||oe===35866?t.texImage3D(oe,0,de,E.width,E.height,E.depth,0,he,ve,null):t.texImage2D(oe,0,de,E.width,E.height,0,he,ve,null)),t.bindFramebuffer(36160,C),nt(E)?f.framebufferTexture2DMultisampleEXT(36160,re,oe,n.get(J).__webglTexture,0,rt(E)):(oe===3553||oe>=34069&&oe<=34074)&&r.framebufferTexture2D(36160,re,oe,n.get(J).__webglTexture,0),t.bindFramebuffer(36160,null)}function Ne(C,E,J){if(r.bindRenderbuffer(36161,C),E.depthBuffer&&!E.stencilBuffer){let re=33189;if(J||nt(E)){let oe=E.depthTexture;oe&&oe.isDepthTexture&&(oe.type===ui?re=36012:oe.type===Xn&&(re=33190));let he=rt(E);nt(E)?f.renderbufferStorageMultisampleEXT(36161,he,re,E.width,E.height):r.renderbufferStorageMultisample(36161,he,re,E.width,E.height)}else r.renderbufferStorage(36161,re,E.width,E.height);r.framebufferRenderbuffer(36160,36096,36161,C)}else if(E.depthBuffer&&E.stencilBuffer){let re=rt(E);J&&nt(E)===!1?r.renderbufferStorageMultisample(36161,re,35056,E.width,E.height):nt(E)?f.renderbufferStorageMultisampleEXT(36161,re,35056,E.width,E.height):r.renderbufferStorage(36161,34041,E.width,E.height),r.framebufferRenderbuffer(36160,33306,36161,C)}else{let re=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let oe=0;oe<re.length;oe++){let he=re[oe],ve=s.convert(he.format,he.encoding),de=s.convert(he.type),ee=w(he.internalFormat,ve,de,he.encoding),Te=rt(E);J&&nt(E)===!1?r.renderbufferStorageMultisample(36161,Te,ee,E.width,E.height):nt(E)?f.renderbufferStorageMultisampleEXT(36161,Te,ee,E.width,E.height):r.renderbufferStorage(36161,ee,E.width,E.height)}}r.bindRenderbuffer(36161,null)}function Fe(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),$(E.depthTexture,0);let re=n.get(E.depthTexture).__webglTexture,oe=rt(E);if(E.depthTexture.format===Kn)nt(E)?f.framebufferTexture2DMultisampleEXT(36160,36096,3553,re,0,oe):r.framebufferTexture2D(36160,36096,3553,re,0);else if(E.depthTexture.format===Rs)nt(E)?f.framebufferTexture2DMultisampleEXT(36160,33306,3553,re,0,oe):r.framebufferTexture2D(36160,33306,3553,re,0);else throw new Error("Unknown depthTexture format")}function qe(C){let E=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Fe(E.__webglFramebuffer,C)}else if(J){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(36160,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]=r.createRenderbuffer(),Ne(E.__webglDepthbuffer[re],C,!1)}else t.bindFramebuffer(36160,E.__webglFramebuffer),E.__webglDepthbuffer=r.createRenderbuffer(),Ne(E.__webglDepthbuffer,C,!1);t.bindFramebuffer(36160,null)}function Ct(C,E,J){let re=n.get(C);E!==void 0&&we(re.__webglFramebuffer,C,C.texture,36064,3553),J!==void 0&&qe(C)}function cn(C){let E=C.texture,J=n.get(C),re=n.get(E);C.addEventListener("dispose",z),C.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=E.version,o.memory.textures++);let oe=C.isWebGLCubeRenderTarget===!0,he=C.isWebGLMultipleRenderTargets===!0,ve=v(C)||a;if(oe){J.__webglFramebuffer=[];for(let de=0;de<6;de++)J.__webglFramebuffer[de]=r.createFramebuffer()}else{if(J.__webglFramebuffer=r.createFramebuffer(),he)if(i.drawBuffers){let de=C.texture;for(let ee=0,Te=de.length;ee<Te;ee++){let ge=n.get(de[ee]);ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&nt(C)===!1){let de=he?E:[E];J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,J.__webglMultisampledFramebuffer);for(let ee=0;ee<de.length;ee++){let Te=de[ee];J.__webglColorRenderbuffer[ee]=r.createRenderbuffer(),r.bindRenderbuffer(36161,J.__webglColorRenderbuffer[ee]);let ge=s.convert(Te.format,Te.encoding),Ae=s.convert(Te.type),Me=w(Te.internalFormat,ge,Ae,Te.encoding,C.isXRRenderTarget===!0),ye=rt(C);r.renderbufferStorageMultisample(36161,ye,Me,C.width,C.height),r.framebufferRenderbuffer(36160,36064+ee,36161,J.__webglColorRenderbuffer[ee])}r.bindRenderbuffer(36161,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),Ne(J.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(36160,null)}}if(oe){t.bindTexture(34067,re.__webglTexture),te(34067,E,ve);for(let de=0;de<6;de++)we(J.__webglFramebuffer[de],C,E,36064,34069+de);R(E,ve)&&P(34067),t.unbindTexture()}else if(he){let de=C.texture;for(let ee=0,Te=de.length;ee<Te;ee++){let ge=de[ee],Ae=n.get(ge);t.bindTexture(3553,Ae.__webglTexture),te(3553,ge,ve),we(J.__webglFramebuffer,C,ge,36064+ee,3553),R(ge,ve)&&P(3553)}t.unbindTexture()}else{let de=3553;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?de=C.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(de,re.__webglTexture),te(de,E,ve),we(J.__webglFramebuffer,C,E,36064,de),R(E,ve)&&P(de),t.unbindTexture()}C.depthBuffer&&qe(C)}function Wt(C){let E=v(C)||a,J=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let re=0,oe=J.length;re<oe;re++){let he=J[re];if(R(he,E)){let ve=C.isWebGLCubeRenderTarget?34067:3553,de=n.get(he).__webglTexture;t.bindTexture(ve,de),P(ve),t.unbindTexture()}}}function Pt(C){if(a&&C.samples>0&&nt(C)===!1){let E=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],J=C.width,re=C.height,oe=16384,he=[],ve=C.stencilBuffer?33306:36096,de=n.get(C),ee=C.isWebGLMultipleRenderTargets===!0;if(ee)for(let Te=0;Te<E.length;Te++)t.bindFramebuffer(36160,de.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064+Te,36161,null),t.bindFramebuffer(36160,de.__webglFramebuffer),r.framebufferTexture2D(36009,36064+Te,3553,null,0);t.bindFramebuffer(36008,de.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,de.__webglFramebuffer);for(let Te=0;Te<E.length;Te++){he.push(36064+Te),C.depthBuffer&&he.push(ve);let ge=de.__ignoreDepthValues!==void 0?de.__ignoreDepthValues:!1;if(ge===!1&&(C.depthBuffer&&(oe|=256),C.stencilBuffer&&(oe|=1024)),ee&&r.framebufferRenderbuffer(36008,36064,36161,de.__webglColorRenderbuffer[Te]),ge===!0&&(r.invalidateFramebuffer(36008,[ve]),r.invalidateFramebuffer(36009,[ve])),ee){let Ae=n.get(E[Te]).__webglTexture;r.framebufferTexture2D(36009,36064,3553,Ae,0)}r.blitFramebuffer(0,0,J,re,0,0,J,re,oe,9728),d&&r.invalidateFramebuffer(36008,he)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),ee)for(let Te=0;Te<E.length;Te++){t.bindFramebuffer(36160,de.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064+Te,36161,de.__webglColorRenderbuffer[Te]);let ge=n.get(E[Te]).__webglTexture;t.bindFramebuffer(36160,de.__webglFramebuffer),r.framebufferTexture2D(36009,36064+Te,3553,ge,0)}t.bindFramebuffer(36009,de.__webglMultisampledFramebuffer)}}function rt(C){return Math.min(u,C.samples)}function nt(C){let E=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Tn(C){let E=o.render.frame;g.get(C)!==E&&(g.set(C,E),C.update())}function hn(C,E){let J=C.encoding,re=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Il||J!==Jn&&(J===Ee?a===!1?e.has("EXT_sRGB")===!0&&re===qt?(C.format=Il,C.minFilter=vt,C.generateMipmaps=!1):E=Uo.sRGBToLinear(E):(re!==qt||oe!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",J)),E}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=$,this.setTexture2DArray=se,this.setTexture3D=W,this.setTextureCube=U,this.rebindTextures=Ct,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=we,this.useMultisampledRTT=nt}function By(r,e,t){let n=t.isWebGL2;function i(s,o=null){let a;if(s===Ui)return 5121;if(s===wp)return 32819;if(s===Mp)return 32820;if(s===_p)return 5120;if(s===vp)return 5122;if(s===xf)return 5123;if(s===bp)return 5124;if(s===Xn)return 5125;if(s===ui)return 5126;if(s===Pr)return n?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Sp)return 6406;if(s===qt)return 6408;if(s===Tp)return 6409;if(s===Ep)return 6410;if(s===Kn)return 6402;if(s===Rs)return 34041;if(s===Il)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Ap)return 6403;if(s===Rp)return 36244;if(s===Cp)return 33319;if(s===Pp)return 33320;if(s===Lp)return 36249;if(s===Xa||s===Ya||s===Ka||s===Za)if(o===Ee)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Xa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Xa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ya)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ka)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Za)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Hh||s===Vh||s===Gh||s===Wh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Hh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Vh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Gh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Wh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ip)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===qh||s===Xh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===qh)return o===Ee?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Xh)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Yh||s===Kh||s===Zh||s===Jh||s===jh||s===$h||s===Qh||s===eu||s===tu||s===nu||s===iu||s===su||s===ru||s===ou)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Yh)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Kh)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Zh)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Jh)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===jh)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===$h)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Qh)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===eu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===tu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===nu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===iu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===su)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ru)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ou)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ja)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Ja)return o===Ee?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(s===Dp||s===au||s===lu||s===cu)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Ja)return a.COMPRESSED_RED_RGTC1_EXT;if(s===au)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===lu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===cu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ws?n?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}var ql=class extends ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Bt=class extends et{constructor(){super(),this.isGroup=!0,this.type="Group"}},zy={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,n),y=this._getHandJoint(c,m);p!==null&&(y.matrix.fromArray(p.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.jointRadius=p.radius),y.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fr=class extends Mt{constructor(e,t,n,i,s,o,a,l,c,h){if(h=h!==void 0?h:Kn,h!==Kn&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Kn&&(n=Xn),n===void 0&&h===Rs&&(n=ws),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:dt,this.minFilter=l!==void 0?l:dt,this.flipY=!1,this.generateMipmaps=!1}},Xl=class extends jn{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,m=t.getContextAttributes(),p=null,y=null,_=[],x=[],v=new Set,M=new Map,R=new ut;R.layers.enable(1),R.viewport=new Xe;let P=new ut;P.layers.enable(2),P.viewport=new Xe;let w=[R,P],T=new ql;T.layers.enable(1),T.layers.enable(2);let L=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let U=_[W];return U===void 0&&(U=new Er,_[W]=U),U.getTargetRaySpace()},this.getControllerGrip=function(W){let U=_[W];return U===void 0&&(U=new Er,_[W]=U),U.getGripSpace()},this.getHand=function(W){let U=_[W];return U===void 0&&(U=new Er,_[W]=U),U.getHandSpace()};function z(W){let U=x.indexOf(W.inputSource);if(U===-1)return;let Z=_[U];Z!==void 0&&Z.dispatchEvent({type:W.type,data:W.inputSource})}function N(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",I);for(let W=0;W<_.length;W++){let U=x[W];U!==null&&(x[W]=null,_[W].disconnect(U))}L=null,q=null,e.setRenderTarget(p),d=null,f=null,u=null,i=null,y=null,se.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",N),i.addEventListener("inputsourceschange",I),m.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let U={antialias:i.renderState.layers===void 0?m.antialias:!0,alpha:m.alpha,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,U),i.updateRenderState({baseLayer:d}),y=new St(d.framebufferWidth,d.framebufferHeight,{format:qt,type:Ui,encoding:e.outputEncoding,stencilBuffer:m.stencil})}else{let U=null,Z=null,O=null;m.depth&&(O=m.stencil?35056:33190,U=m.stencil?Rs:Kn,Z=m.stencil?ws:Xn);let te={colorFormat:32856,depthFormat:O,scaleFactor:s};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(te),i.updateRenderState({layers:[f]}),y=new St(f.textureWidth,f.textureHeight,{format:qt,type:Ui,depthTexture:new Fr(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:m.stencil,encoding:e.outputEncoding,samples:m.antialias?4:0});let ae=e.properties.get(y);ae.__ignoreDepthValues=f.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function I(W){for(let U=0;U<W.removed.length;U++){let Z=W.removed[U],O=x.indexOf(Z);O>=0&&(x[O]=null,_[O].disconnect(Z))}for(let U=0;U<W.added.length;U++){let Z=W.added[U],O=x.indexOf(Z);if(O===-1){for(let ae=0;ae<_.length;ae++)if(ae>=x.length){x.push(Z),O=ae;break}else if(x[ae]===null){x[ae]=Z,O=ae;break}if(O===-1)break}let te=_[O];te&&te.connect(Z)}}let H=new S,k=new S;function V(W,U,Z){H.setFromMatrixPosition(U.matrixWorld),k.setFromMatrixPosition(Z.matrixWorld);let O=H.distanceTo(k),te=U.projectionMatrix.elements,ae=Z.projectionMatrix.elements,ue=te[14]/(te[10]-1),pe=te[14]/(te[10]+1),we=(te[9]+1)/te[5],Ne=(te[9]-1)/te[5],Fe=(te[8]-1)/te[0],qe=(ae[8]+1)/ae[0],Ct=ue*Fe,cn=ue*qe,Wt=O/(-Fe+qe),Pt=Wt*-Fe;U.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Pt),W.translateZ(Wt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let rt=ue+Wt,nt=pe+Wt,Tn=Ct-Pt,hn=cn+(O-Pt),C=we*pe/nt*rt,E=Ne*pe/nt*rt;W.projectionMatrix.makePerspective(Tn,hn,C,E,rt,nt)}function F(W,U){U===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(U.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;T.near=P.near=R.near=W.near,T.far=P.far=R.far=W.far,(L!==T.near||q!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),L=T.near,q=T.far);let U=W.parent,Z=T.cameras;F(T,U);for(let te=0;te<Z.length;te++)F(Z[te],U);T.matrixWorld.decompose(T.position,T.quaternion,T.scale),W.matrix.copy(T.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale);let O=W.children;for(let te=0,ae=O.length;te<ae;te++)O[te].updateMatrixWorld(!0);Z.length===2?V(T,R,P):T.projectionMatrix.copy(R.projectionMatrix)},this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.getPlanes=function(){return v};let X=null;function $(W,U){if(h=U.getViewerPose(c||o),g=U,h!==null){let Z=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let O=!1;Z.length!==T.cameras.length&&(T.cameras.length=0,O=!0);for(let te=0;te<Z.length;te++){let ae=Z[te],ue=null;if(d!==null)ue=d.getViewport(ae);else{let we=u.getViewSubImage(f,ae);ue=we.viewport,te===0&&(e.setRenderTargetTextures(y,we.colorTexture,f.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(y))}let pe=w[te];pe===void 0&&(pe=new ut,pe.layers.enable(te),pe.viewport=new Xe,w[te]=pe),pe.matrix.fromArray(ae.transform.matrix),pe.projectionMatrix.fromArray(ae.projectionMatrix),pe.viewport.set(ue.x,ue.y,ue.width,ue.height),te===0&&T.matrix.copy(pe.matrix),O===!0&&T.cameras.push(pe)}}for(let Z=0;Z<_.length;Z++){let O=x[Z],te=_[Z];O!==null&&te!==void 0&&te.update(O,U,c||o)}if(X&&X(W,U),U.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:U.detectedPlanes});let Z=null;for(let O of v)U.detectedPlanes.has(O)||(Z===null&&(Z=[]),Z.push(O));if(Z!==null)for(let O of Z)v.delete(O),M.delete(O),n.dispatchEvent({type:"planeremoved",data:O});for(let O of U.detectedPlanes)if(!v.has(O))v.add(O),M.set(O,U.lastChangedTime),n.dispatchEvent({type:"planeadded",data:O});else{let te=M.get(O);O.lastChangedTime>te&&(M.set(O,O.lastChangedTime),n.dispatchEvent({type:"planechanged",data:O}))}}g=null}let se=new Tf;se.setAnimationLoop($),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}};function Uy(r,e){function t(m,p){p.color.getRGB(m.fogColor.value,Sf(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?i(m,p):p.isMeshToonMaterial?(i(m,p),h(m,p)):p.isMeshPhongMaterial?(i(m,p),c(m,p)):p.isMeshStandardMaterial?(i(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(i(m,p),d(m,p)):p.isMeshDepthMaterial?i(m,p):p.isMeshDistanceMaterial?(i(m,p),g(m,p)):p.isMeshNormalMaterial?i(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?a(m,p,y,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function i(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map),p.alphaMap&&(m.alphaMap.value=p.alphaMap),p.bumpMap&&(m.bumpMap.value=p.bumpMap,m.bumpScale.value=p.bumpScale,p.side===wt&&(m.bumpScale.value*=-1)),p.displacementMap&&(m.displacementMap.value=p.displacementMap,m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap),p.normalMap&&(m.normalMap.value=p.normalMap,m.normalScale.value.copy(p.normalScale),p.side===wt&&m.normalScale.value.negate()),p.specularMap&&(m.specularMap.value=p.specularMap),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=r.useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity);let _;p.map?_=p.map:p.specularMap?_=p.specularMap:p.displacementMap?_=p.displacementMap:p.normalMap?_=p.normalMap:p.bumpMap?_=p.bumpMap:p.roughnessMap?_=p.roughnessMap:p.metalnessMap?_=p.metalnessMap:p.alphaMap?_=p.alphaMap:p.emissiveMap?_=p.emissiveMap:p.clearcoatMap?_=p.clearcoatMap:p.clearcoatNormalMap?_=p.clearcoatNormalMap:p.clearcoatRoughnessMap?_=p.clearcoatRoughnessMap:p.iridescenceMap?_=p.iridescenceMap:p.iridescenceThicknessMap?_=p.iridescenceThicknessMap:p.specularIntensityMap?_=p.specularIntensityMap:p.specularColorMap?_=p.specularColorMap:p.transmissionMap?_=p.transmissionMap:p.thicknessMap?_=p.thicknessMap:p.sheenColorMap?_=p.sheenColorMap:p.sheenRoughnessMap&&(_=p.sheenRoughnessMap),_!==void 0&&(_.isWebGLRenderTarget&&(_=_.texture),_.matrixAutoUpdate===!0&&_.updateMatrix(),m.uvTransform.value.copy(_.matrix));let x;p.aoMap?x=p.aoMap:p.lightMap&&(x=p.lightMap),x!==void 0&&(x.isWebGLRenderTarget&&(x=x.texture),x.matrixAutoUpdate===!0&&x.updateMatrix(),m.uv2Transform.value.copy(x.matrix))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function a(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map),p.alphaMap&&(m.alphaMap.value=p.alphaMap),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x;p.map?x=p.map:p.alphaMap&&(x=p.alphaMap),x!==void 0&&(x.matrixAutoUpdate===!0&&x.updateMatrix(),m.uvTransform.value.copy(x.matrix))}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map),p.alphaMap&&(m.alphaMap.value=p.alphaMap),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y;p.map?y=p.map:p.alphaMap&&(y=p.alphaMap),y!==void 0&&(y.matrixAutoUpdate===!0&&y.updateMatrix(),m.uvTransform.value.copy(y.matrix))}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.roughness.value=p.roughness,m.metalness.value=p.metalness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap),p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap)),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap),p.clearcoatNormalMap&&(m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),m.clearcoatNormalMap.value=p.clearcoatNormalMap,p.side===wt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap)),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap)}function d(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){m.referencePosition.value.copy(p.referencePosition),m.nearDistance.value=p.nearDistance,m.farDistance.value=p.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function Hy(r,e,t,n){let i={},s={},o=[],a=t.isWebGL2?r.getParameter(35375):0;function l(_,x){let v=x.program;n.uniformBlockBinding(_,v)}function c(_,x){let v=i[_.id];v===void 0&&(g(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",p));let M=x.program;n.updateUBOMapping(_,M);let R=e.render.frame;s[_.id]!==R&&(f(_),s[_.id]=R)}function h(_){let x=u();_.__bindingPointIndex=x;let v=r.createBuffer(),M=_.__size,R=_.usage;return r.bindBuffer(35345,v),r.bufferData(35345,M,R),r.bindBuffer(35345,null),r.bindBufferBase(35345,x,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=i[_.id],v=_.uniforms,M=_.__cache;r.bindBuffer(35345,x);for(let R=0,P=v.length;R<P;R++){let w=v[R];if(d(w,R,M)===!0){let T=w.__offset,L=Array.isArray(w.value)?w.value:[w.value],q=0;for(let z=0;z<L.length;z++){let N=L[z],I=m(N);typeof N=="number"?(w.__data[0]=N,r.bufferSubData(35345,T+q,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=N.elements[0],w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=N.elements[0],w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=N.elements[0]):(N.toArray(w.__data,q),q+=I.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(35345,T,w.__data)}}r.bindBuffer(35345,null)}function d(_,x,v){let M=_.value;if(v[x]===void 0){if(typeof M=="number")v[x]=M;else{let R=Array.isArray(M)?M:[M],P=[];for(let w=0;w<R.length;w++)P.push(R[w].clone());v[x]=P}return!0}else if(typeof M=="number"){if(v[x]!==M)return v[x]=M,!0}else{let R=Array.isArray(v[x])?v[x]:[v[x]],P=Array.isArray(M)?M:[M];for(let w=0;w<R.length;w++){let T=R[w];if(T.equals(P[w])===!1)return T.copy(P[w]),!0}}return!1}function g(_){let x=_.uniforms,v=0,M=16,R=0;for(let P=0,w=x.length;P<w;P++){let T=x[P],L={boundary:0,storage:0},q=Array.isArray(T.value)?T.value:[T.value];for(let z=0,N=q.length;z<N;z++){let I=q[z],H=m(I);L.boundary+=H.boundary,L.storage+=H.storage}if(T.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=v,P>0){R=v%M;let z=M-R;R!==0&&z-L.boundary<0&&(v+=M-R,T.__offset=v)}v+=L.storage}return R=v%M,R>0&&(v+=M-R),_.__size=v,_.__cache={},this}function m(_){let x={boundary:0,storage:0};return typeof _=="number"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){let x=_.target;x.removeEventListener("dispose",p);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function y(){for(let _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:l,update:c,dispose:y}}function Vy(){let r=Dr("canvas");return r.style.display="block",r}function pa(r={}){this.isWebGLRenderer=!0;let e=r.canvas!==void 0?r.canvas:Vy(),t=r.context!==void 0?r.context:null,n=r.depth!==void 0?r.depth:!0,i=r.stencil!==void 0?r.stencil:!0,s=r.antialias!==void 0?r.antialias:!1,o=r.premultipliedAlpha!==void 0?r.premultipliedAlpha:!0,a=r.preserveDrawingBuffer!==void 0?r.preserveDrawingBuffer:!1,l=r.powerPreference!==void 0?r.powerPreference:"default",c=r.failIfMajorPerformanceCaveat!==void 0?r.failIfMajorPerformanceCaveat:!1,h;t!==null?h=t.getContextAttributes().alpha:h=r.alpha!==void 0?r.alpha:!1;let u=null,f=null,d=[],g=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Jn,this.useLegacyLights=!0,this.toneMapping=pn,this.toneMappingExposure=1;let m=this,p=!1,y=0,_=0,x=null,v=-1,M=null,R=new Xe,P=new Xe,w=null,T=e.width,L=e.height,q=1,z=null,N=null,I=new Xe(0,0,T,L),H=new Xe(0,0,T,L),k=!1,V=new Or,F=!1,X=!1,$=null,se=new xe,W=new S,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Z(){return x===null?q:1}let O=t;function te(A,G){for(let Y=0;Y<A.length;Y++){let B=A[Y],j=e.getContext(B,G);if(j!==null)return j}return null}try{let A={alpha:!0,depth:n,stencil:i,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r150"),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",ye,!1),O===null){let G=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&G.shift(),O=te(G,A),O===null)throw te(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ae,ue,pe,we,Ne,Fe,qe,Ct,cn,Wt,Pt,rt,nt,Tn,hn,C,E,J,re,oe,he,ve,de,ee;function Te(){ae=new cx(O),ue=new ix(O,ae,r),ae.init(ue),ve=new By(O,ae,ue),pe=new Fy(O,ae,ue),we=new fx,Ne=new Sy,Fe=new ky(O,ae,pe,Ne,ue,ve,we),qe=new rx(m),Ct=new lx(m),cn=new bm(O,ue),de=new tx(O,ae,cn,ue),Wt=new hx(O,cn,we,de),Pt=new gx(O,Wt,cn,we),re=new mx(O,ue,Fe),C=new sx(Ne),rt=new My(m,qe,Ct,ae,ue,de,C),nt=new Uy(m,Ne),Tn=new Ey,hn=new Iy(ae,ue),J=new ex(m,qe,Ct,pe,Pt,h,o),E=new Oy(m,Pt,ue),ee=new Hy(O,we,ue,pe),oe=new nx(O,ae,we,ue),he=new ux(O,ae,we,ue),we.programs=rt.programs,m.capabilities=ue,m.extensions=ae,m.properties=Ne,m.renderLists=Tn,m.shadowMap=E,m.state=pe,m.info=we}Te();let ge=new Xl(m,O);this.xr=ge,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(T,L,!1))},this.getSize=function(A){return A.set(T,L)},this.setSize=function(A,G,Y=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=A,L=G,e.width=Math.floor(A*q),e.height=Math.floor(G*q),Y===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(T*q,L*q).floor()},this.setDrawingBufferSize=function(A,G,Y){T=A,L=G,q=Y,e.width=Math.floor(A*Y),e.height=Math.floor(G*Y),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(I)},this.setViewport=function(A,G,Y,B){A.isVector4?I.set(A.x,A.y,A.z,A.w):I.set(A,G,Y,B),pe.viewport(R.copy(I).multiplyScalar(q).floor())},this.getScissor=function(A){return A.copy(H)},this.setScissor=function(A,G,Y,B){A.isVector4?H.set(A.x,A.y,A.z,A.w):H.set(A,G,Y,B),pe.scissor(P.copy(H).multiplyScalar(q).floor())},this.getScissorTest=function(){return k},this.setScissorTest=function(A){pe.setScissorTest(k=A)},this.setOpaqueSort=function(A){z=A},this.setTransparentSort=function(A){N=A},this.getClearColor=function(A){return A.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor.apply(J,arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha.apply(J,arguments)},this.clear=function(A=!0,G=!0,Y=!0){let B=0;A&&(B|=16384),G&&(B|=256),Y&&(B|=1024),O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),Tn.dispose(),hn.dispose(),Ne.dispose(),qe.dispose(),Ct.dispose(),Pt.dispose(),de.dispose(),ee.dispose(),rt.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ne),ge.removeEventListener("sessionend",fe),$&&($.dispose(),$=null),me.stop()};function Ae(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),p=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),p=!1;let A=we.autoReset,G=E.enabled,Y=E.autoUpdate,B=E.needsUpdate,j=E.type;Te(),we.autoReset=A,E.enabled=G,E.autoUpdate=Y,E.needsUpdate=B,E.type=j}function ye(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ge(A){let G=A.target;G.removeEventListener("dispose",Ge),it(G)}function it(A){gt(A),Ne.remove(A)}function gt(A){let G=Ne.get(A).programs;G!==void 0&&(G.forEach(function(Y){rt.releaseProgram(Y)}),A.isShaderMaterial&&rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,Y,B,j,be){G===null&&(G=U);let Ce=j.isMesh&&j.matrixWorld.determinant()<0,De=Hd(A,G,Y,B,j);pe.setMaterial(B,Ce);let Oe=Y.index,We=1;B.wireframe===!0&&(Oe=Wt.getWireframeAttribute(Y),We=2);let ke=Y.drawRange,Be=Y.attributes.position,lt=ke.start*We,Yt=(ke.start+ke.count)*We;be!==null&&(lt=Math.max(lt,be.start*We),Yt=Math.min(Yt,(be.start+be.count)*We)),Oe!==null?(lt=Math.max(lt,0),Yt=Math.min(Yt,Oe.count)):Be!=null&&(lt=Math.max(lt,0),Yt=Math.min(Yt,Be.count));let Bn=Yt-lt;if(Bn<0||Bn===1/0)return;de.setup(j,B,De,Y,Oe);let Ii,ct=oe;if(Oe!==null&&(Ii=cn.get(Oe),ct=he,ct.setIndex(Ii)),j.isMesh)B.wireframe===!0?(pe.setLineWidth(B.wireframeLinewidth*Z()),ct.setMode(1)):ct.setMode(4);else if(j.isLine){let ze=B.linewidth;ze===void 0&&(ze=1),pe.setLineWidth(ze*Z()),j.isLineSegments?ct.setMode(1):j.isLineLoop?ct.setMode(2):ct.setMode(3)}else j.isPoints?ct.setMode(0):j.isSprite&&ct.setMode(4);if(j.isInstancedMesh)ct.renderInstances(lt,Bn,j.count);else if(Y.isInstancedBufferGeometry){let ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Va=Math.min(Y.instanceCount,ze);ct.renderInstances(lt,Bn,Va)}else ct.render(lt,Bn)},this.compile=function(A,G){function Y(B,j,be){B.transparent===!0&&B.side===Ft&&B.forceSinglePass===!1?(B.side=wt,B.needsUpdate=!0,tn(B,j,be),B.side=Ln,B.needsUpdate=!0,tn(B,j,be),B.side=Ft):tn(B,j,be)}f=hn.get(A),f.init(),g.push(f),A.traverseVisible(function(B){B.isLight&&B.layers.test(G.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights(m.useLegacyLights),A.traverse(function(B){let j=B.material;if(j)if(Array.isArray(j))for(let be=0;be<j.length;be++){let Ce=j[be];Y(Ce,A,B)}else Y(j,A,B)}),g.pop(),f=null};let D=null;function K(A){D&&D(A)}function ne(){me.stop()}function fe(){me.start()}let me=new Tf;me.setAnimationLoop(K),typeof self!="undefined"&&me.setContext(self),this.setAnimationLoop=function(A){D=A,ge.setAnimationLoop(A),A===null?me.stop():me.start()},ge.addEventListener("sessionstart",ne),ge.addEventListener("sessionend",fe),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(p===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(G),G=ge.getCamera()),A.isScene===!0&&A.onBeforeRender(m,A,G,x),f=hn.get(A,g.length),f.init(),g.push(f),se.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),V.setFromProjectionMatrix(se),X=this.localClippingEnabled,F=C.init(this.clippingPlanes,X),u=Tn.get(A,d.length),u.init(),d.push(u),$e(A,G,0,m.sortObjects),u.finish(),m.sortObjects===!0&&u.sort(z,N),F===!0&&C.beginShadows();let Y=f.state.shadowsArray;if(E.render(Y,A,G),F===!0&&C.endShadows(),this.info.autoReset===!0&&this.info.reset(),J.render(u,A),f.setupLights(m.useLegacyLights),G.isArrayCamera){let B=G.cameras;for(let j=0,be=B.length;j<be;j++){let Ce=B[j];xt(u,A,Ce,Ce.viewport)}}else xt(u,A,G);x!==null&&(Fe.updateMultisampleRenderTarget(x),Fe.updateRenderTargetMipmap(x)),A.isScene===!0&&A.onAfterRender(m,A,G),de.resetDefaultState(),v=-1,M=null,g.pop(),g.length>0?f=g[g.length-1]:f=null,d.pop(),d.length>0?u=d[d.length-1]:u=null};function $e(A,G,Y,B){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||V.intersectsSprite(A)){B&&W.setFromMatrixPosition(A.matrixWorld).applyMatrix4(se);let Ce=Pt.update(A),De=A.material;De.visible&&u.push(A,Ce,De,Y,W.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(A.isSkinnedMesh&&A.skeleton.frame!==we.render.frame&&(A.skeleton.update(),A.skeleton.frame=we.render.frame),!A.frustumCulled||V.intersectsObject(A))){B&&W.setFromMatrixPosition(A.matrixWorld).applyMatrix4(se);let Ce=Pt.update(A),De=A.material;if(Array.isArray(De)){let Oe=Ce.groups;for(let We=0,ke=Oe.length;We<ke;We++){let Be=Oe[We],lt=De[Be.materialIndex];lt&&lt.visible&&u.push(A,Ce,lt,Y,W.z,Be)}}else De.visible&&u.push(A,Ce,De,Y,W.z,null)}}let be=A.children;for(let Ce=0,De=be.length;Ce<De;Ce++)$e(be[Ce],G,Y,B)}function xt(A,G,Y,B){let j=A.opaque,be=A.transmissive,Ce=A.transparent;f.setupLightsView(Y),F===!0&&C.setGlobalState(m.clippingPlanes,Y),be.length>0&&Lt(j,G,Y),B&&pe.viewport(R.copy(B)),j.length>0&&En(j,G,Y),be.length>0&&En(be,G,Y),Ce.length>0&&En(Ce,G,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Lt(A,G,Y){let B=ue.isWebGL2;$===null&&($=new St(1024,1024,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")?Pr:Ui,minFilter:pi,samples:B&&s===!0?4:0}));let j=m.getRenderTarget();m.setRenderTarget($),m.clear();let be=m.toneMapping;m.toneMapping=pn,En(A,G,Y),m.toneMapping=be,Fe.updateMultisampleRenderTarget($),Fe.updateRenderTargetMipmap($),m.setRenderTarget(j)}function En(A,G,Y){let B=G.isScene===!0?G.overrideMaterial:null;for(let j=0,be=A.length;j<be;j++){let Ce=A[j],De=Ce.object,Oe=Ce.geometry,We=B===null?Ce.material:B,ke=Ce.group;De.layers.test(Y.layers)&&ot(De,G,Y,Oe,We,ke)}}function ot(A,G,Y,B,j,be){A.onBeforeRender(m,G,Y,B,j,be),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(m,G,Y,B,A,be),j.transparent===!0&&j.side===Ft&&j.forceSinglePass===!1?(j.side=wt,j.needsUpdate=!0,m.renderBufferDirect(Y,G,B,j,A,be),j.side=Ln,j.needsUpdate=!0,m.renderBufferDirect(Y,G,B,j,A,be),j.side=Ft):m.renderBufferDirect(Y,G,B,j,A,be),A.onAfterRender(m,G,Y,B,j,be)}function tn(A,G,Y){G.isScene!==!0&&(G=U);let B=Ne.get(A),j=f.state.lights,be=f.state.shadowsArray,Ce=j.state.version,De=rt.getParameters(A,j.state,be,G,Y),Oe=rt.getProgramCacheKey(De),We=B.programs;B.environment=A.isMeshStandardMaterial?G.environment:null,B.fog=G.fog,B.envMap=(A.isMeshStandardMaterial?Ct:qe).get(A.envMap||B.environment),We===void 0&&(A.addEventListener("dispose",Ge),We=new Map,B.programs=We);let ke=We.get(Oe);if(ke!==void 0){if(B.currentProgram===ke&&B.lightsStateVersion===Ce)return An(A,De),ke}else De.uniforms=rt.getUniforms(A),A.onBuild(Y,De,m),A.onBeforeCompile(De,m),ke=rt.acquireProgram(De,Oe),We.set(Oe,ke),B.uniforms=De.uniforms;let Be=B.uniforms;(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=C.uniform),An(A,De),B.needsLights=Gd(A),B.lightsStateVersion=Ce,B.needsLights&&(Be.ambientLightColor.value=j.state.ambient,Be.lightProbe.value=j.state.probe,Be.directionalLights.value=j.state.directional,Be.directionalLightShadows.value=j.state.directionalShadow,Be.spotLights.value=j.state.spot,Be.spotLightShadows.value=j.state.spotShadow,Be.rectAreaLights.value=j.state.rectArea,Be.ltc_1.value=j.state.rectAreaLTC1,Be.ltc_2.value=j.state.rectAreaLTC2,Be.pointLights.value=j.state.point,Be.pointLightShadows.value=j.state.pointShadow,Be.hemisphereLights.value=j.state.hemi,Be.directionalShadowMap.value=j.state.directionalShadowMap,Be.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Be.spotShadowMap.value=j.state.spotShadowMap,Be.spotLightMatrix.value=j.state.spotLightMatrix,Be.spotLightMap.value=j.state.spotLightMap,Be.pointShadowMap.value=j.state.pointShadowMap,Be.pointShadowMatrix.value=j.state.pointShadowMatrix);let lt=ke.getUniforms(),Yt=Ts.seqWithValue(lt.seq,Be);return B.currentProgram=ke,B.uniformsList=Yt,ke}function An(A,G){let Y=Ne.get(A);Y.outputEncoding=G.outputEncoding,Y.instancing=G.instancing,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function Hd(A,G,Y,B,j){G.isScene!==!0&&(G=U),Fe.resetTextureUnits();let be=G.fog,Ce=B.isMeshStandardMaterial?G.environment:null,De=x===null?m.outputEncoding:x.isXRRenderTarget===!0?x.texture.encoding:Jn,Oe=(B.isMeshStandardMaterial?Ct:qe).get(B.envMap||Ce),We=B.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ke=!!B.normalMap&&!!Y.attributes.tangent,Be=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,Yt=!!Y.morphAttributes.color,Bn=B.toneMapped?m.toneMapping:pn,Ii=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ct=Ii!==void 0?Ii.length:0,ze=Ne.get(B),Va=f.state.lights;if(F===!0&&(X===!0||A!==M)){let Kt=A===M&&B.id===v;C.setState(B,A,Kt)}let yt=!1;B.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Va.state.version||ze.outputEncoding!==De||j.isInstancedMesh&&ze.instancing===!1||!j.isInstancedMesh&&ze.instancing===!0||j.isSkinnedMesh&&ze.skinning===!1||!j.isSkinnedMesh&&ze.skinning===!0||ze.envMap!==Oe||B.fog===!0&&ze.fog!==be||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==C.numPlanes||ze.numIntersection!==C.numIntersection)||ze.vertexAlphas!==We||ze.vertexTangents!==ke||ze.morphTargets!==Be||ze.morphNormals!==lt||ze.morphColors!==Yt||ze.toneMapping!==Bn||ue.isWebGL2===!0&&ze.morphTargetsCount!==ct)&&(yt=!0):(yt=!0,ze.__version=B.version);let Di=ze.currentProgram;yt===!0&&(Di=tn(B,G,j));let Nh=!1,lr=!1,Ga=!1,It=Di.getUniforms(),Ni=ze.uniforms;if(pe.useProgram(Di.program)&&(Nh=!0,lr=!0,Ga=!0),B.id!==v&&(v=B.id,lr=!0),Nh||M!==A){if(It.setValue(O,"projectionMatrix",A.projectionMatrix),ue.logarithmicDepthBuffer&&It.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),M!==A&&(M=A,lr=!0,Ga=!0),B.isShaderMaterial||B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshStandardMaterial||B.envMap){let Kt=It.map.cameraPosition;Kt!==void 0&&Kt.setValue(O,W.setFromMatrixPosition(A.matrixWorld))}(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&It.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial||B.isShadowMaterial||j.isSkinnedMesh)&&It.setValue(O,"viewMatrix",A.matrixWorldInverse)}if(j.isSkinnedMesh){It.setOptional(O,j,"bindMatrix"),It.setOptional(O,j,"bindMatrixInverse");let Kt=j.skeleton;Kt&&(ue.floatVertexTextures?(Kt.boneTexture===null&&Kt.computeBoneTexture(),It.setValue(O,"boneTexture",Kt.boneTexture,Fe),It.setValue(O,"boneTextureSize",Kt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}let Wa=Y.morphAttributes;if((Wa.position!==void 0||Wa.normal!==void 0||Wa.color!==void 0&&ue.isWebGL2===!0)&&re.update(j,Y,Di),(lr||ze.receiveShadow!==j.receiveShadow)&&(ze.receiveShadow=j.receiveShadow,It.setValue(O,"receiveShadow",j.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Ni.envMap.value=Oe,Ni.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),lr&&(It.setValue(O,"toneMappingExposure",m.toneMappingExposure),ze.needsLights&&Vd(Ni,Ga),be&&B.fog===!0&&nt.refreshFogUniforms(Ni,be),nt.refreshMaterialUniforms(Ni,B,q,L,$),Ts.upload(O,ze.uniformsList,Ni,Fe)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ts.upload(O,ze.uniformsList,Ni,Fe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&It.setValue(O,"center",j.center),It.setValue(O,"modelViewMatrix",j.modelViewMatrix),It.setValue(O,"normalMatrix",j.normalMatrix),It.setValue(O,"modelMatrix",j.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Kt=B.uniformsGroups;for(let qa=0,Wd=Kt.length;qa<Wd;qa++)if(ue.isWebGL2){let Oh=Kt[qa];ee.update(Oh,Di),ee.bind(Oh,Di)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Di}function Vd(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Gd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(A,G,Y){Ne.get(A.texture).__webglTexture=G,Ne.get(A.depthTexture).__webglTexture=Y;let B=Ne.get(A);B.__hasExternalTextures=!0,B.__hasExternalTextures&&(B.__autoAllocateDepthBuffer=Y===void 0,B.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,G){let Y=Ne.get(A);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,Y=0){x=A,y=G,_=Y;let B=!0,j=null,be=!1,Ce=!1;if(A){let Oe=Ne.get(A);Oe.__useDefaultFramebuffer!==void 0?(pe.bindFramebuffer(36160,null),B=!1):Oe.__webglFramebuffer===void 0?Fe.setupRenderTarget(A):Oe.__hasExternalTextures&&Fe.rebindTextures(A,Ne.get(A.texture).__webglTexture,Ne.get(A.depthTexture).__webglTexture);let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ce=!0);let ke=Ne.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(j=ke[G],be=!0):ue.isWebGL2&&A.samples>0&&Fe.useMultisampledRTT(A)===!1?j=Ne.get(A).__webglMultisampledFramebuffer:j=ke,R.copy(A.viewport),P.copy(A.scissor),w=A.scissorTest}else R.copy(I).multiplyScalar(q).floor(),P.copy(H).multiplyScalar(q).floor(),w=k;if(pe.bindFramebuffer(36160,j)&&ue.drawBuffers&&B&&pe.drawBuffers(A,j),pe.viewport(R),pe.scissor(P),pe.setScissorTest(w),be){let Oe=Ne.get(A.texture);O.framebufferTexture2D(36160,36064,34069+G,Oe.__webglTexture,Y)}else if(Ce){let Oe=Ne.get(A.texture),We=G||0;O.framebufferTextureLayer(36160,36064,Oe.__webglTexture,Y||0,We)}v=-1},this.readRenderTargetPixels=function(A,G,Y,B,j,be,Ce){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){pe.bindFramebuffer(36160,De);try{let Oe=A.texture,We=Oe.format,ke=Oe.type;if(We!==qt&&ve.convert(We)!==O.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Be=ke===Pr&&(ae.has("EXT_color_buffer_half_float")||ue.isWebGL2&&ae.has("EXT_color_buffer_float"));if(ke!==Ui&&ve.convert(ke)!==O.getParameter(35738)&&!(ke===ui&&(ue.isWebGL2||ae.has("OES_texture_float")||ae.has("WEBGL_color_buffer_float")))&&!Be){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-B&&Y>=0&&Y<=A.height-j&&O.readPixels(G,Y,B,j,ve.convert(We),ve.convert(ke),be)}finally{let Oe=x!==null?Ne.get(x).__webglFramebuffer:null;pe.bindFramebuffer(36160,Oe)}}},this.copyFramebufferToTexture=function(A,G,Y=0){let B=Math.pow(2,-Y),j=Math.floor(G.image.width*B),be=Math.floor(G.image.height*B);Fe.setTexture2D(G,0),O.copyTexSubImage2D(3553,Y,0,0,A.x,A.y,j,be),pe.unbindTexture()},this.copyTextureToTexture=function(A,G,Y,B=0){let j=G.image.width,be=G.image.height,Ce=ve.convert(Y.format),De=ve.convert(Y.type);Fe.setTexture2D(Y,0),O.pixelStorei(37440,Y.flipY),O.pixelStorei(37441,Y.premultiplyAlpha),O.pixelStorei(3317,Y.unpackAlignment),G.isDataTexture?O.texSubImage2D(3553,B,A.x,A.y,j,be,Ce,De,G.image.data):G.isCompressedTexture?O.compressedTexSubImage2D(3553,B,A.x,A.y,G.mipmaps[0].width,G.mipmaps[0].height,Ce,G.mipmaps[0].data):O.texSubImage2D(3553,B,A.x,A.y,Ce,De,G.image),B===0&&Y.generateMipmaps&&O.generateMipmap(3553),pe.unbindTexture()},this.copyTextureToTexture3D=function(A,G,Y,B,j=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let be=A.max.x-A.min.x+1,Ce=A.max.y-A.min.y+1,De=A.max.z-A.min.z+1,Oe=ve.convert(B.format),We=ve.convert(B.type),ke;if(B.isData3DTexture)Fe.setTexture3D(B,0),ke=32879;else if(B.isDataArrayTexture)Fe.setTexture2DArray(B,0),ke=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(37440,B.flipY),O.pixelStorei(37441,B.premultiplyAlpha),O.pixelStorei(3317,B.unpackAlignment);let Be=O.getParameter(3314),lt=O.getParameter(32878),Yt=O.getParameter(3316),Bn=O.getParameter(3315),Ii=O.getParameter(32877),ct=Y.isCompressedTexture?Y.mipmaps[0]:Y.image;O.pixelStorei(3314,ct.width),O.pixelStorei(32878,ct.height),O.pixelStorei(3316,A.min.x),O.pixelStorei(3315,A.min.y),O.pixelStorei(32877,A.min.z),Y.isDataTexture||Y.isData3DTexture?O.texSubImage3D(ke,j,G.x,G.y,G.z,be,Ce,De,Oe,We,ct.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(ke,j,G.x,G.y,G.z,be,Ce,De,Oe,ct.data)):O.texSubImage3D(ke,j,G.x,G.y,G.z,be,Ce,De,Oe,We,ct),O.pixelStorei(3314,Be),O.pixelStorei(32878,lt),O.pixelStorei(3316,Yt),O.pixelStorei(3315,Bn),O.pixelStorei(32877,Ii),j===0&&B.generateMipmaps&&O.generateMipmap(ke),pe.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?Fe.setTextureCube(A,0):A.isData3DTexture?Fe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Fe.setTexture2DArray(A,0):Fe.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){y=0,_=0,x=null,pe.reset(),de.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(pa.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(r){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!r}}});var Yl=class extends pa{};Yl.prototype.isWebGL1Renderer=!0;var Ko=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}},Ds=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ll,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nt=new S,Vi=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ye(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qn=class extends zt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ds,gr=new S,ps=new S,ms=new S,gs=new ie,xr=new ie,Pf=new xe,Ro=new S,yr=new S,Co=new S,Wu=new ie,bl=new ie,qu=new ie,xi=class extends et{constructor(e){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ds(t,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new Vi(n,3,0,!1)),ds.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=ds,this.material=e!==void 0?e:new Qn,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Pf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Po(Ro.set(-.5,-.5,0),ms,o,ps,i,s),Po(yr.set(.5,-.5,0),ms,o,ps,i,s),Po(Co.set(.5,.5,0),ms,o,ps,i,s),Wu.set(0,0),bl.set(1,0),qu.set(1,1);let a=e.ray.intersectTriangle(Ro,yr,Co,!1,gr);if(a===null&&(Po(yr.set(-.5,.5,0),ms,o,ps,i,s),bl.set(0,1),a=e.ray.intersectTriangle(Ro,Co,yr,!1,gr),a===null))return;let l=e.ray.origin.distanceTo(gr);l<e.near||l>e.far||t.push({distance:l,point:gr.clone(),uv:Ss.getUV(gr,Ro,yr,Co,Wu,bl,qu,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Po(r,e,t,n,i,s){gs.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(xr.x=s*gs.x-i*gs.y,xr.y=i*gs.x+s*gs.y):xr.copy(gs),r.copy(e),r.x+=xr.x,r.y+=xr.y,r.applyMatrix4(Pf)}var Xu=new S,Yu=new Xe,Ku=new Xe,Gy=new S,Zu=new xe,yi=class extends _e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new xe,this.bindMatrixInverse=new xe}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){let n=this.skeleton,i=this.geometry;Yu.fromBufferAttribute(i.attributes.skinIndex,e),Ku.fromBufferAttribute(i.attributes.skinWeight,e),Xu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Ku.getComponent(s);if(o!==0){let a=Yu.getComponent(s);Zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Gy.copy(Xu).applyMatrix4(Zu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},kr=class extends et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kl=class extends Mt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=dt,h=dt,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ju=new xe,Wy=new xe,Zo=class r{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.frame=-1,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Wy;Ju.multiplyMatrices(a,t[s]),Ju.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=vf(e),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Kl(t,e,e,qt,ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this.boneTextureSize=e,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new kr),this.bones.push(o),this.boneInverses.push(new xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.5,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Gi=class extends Ye{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ju=new xe,$u=new xe,Lo=[],qy=new xe,_r=new _e,Ns=class extends _e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1;for(let i=0;i<n;i++)this.setMatrixAt(i,qy)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0)for(let s=0;s<i;s++){this.getMatrixAt(s,ju),$u.multiplyMatrices(n,ju),_r.matrixWorld=$u,_r.raycast(e,Lo);for(let o=0,a=Lo.length;o<a;o++){let l=Lo[o];l.instanceId=s,l.object=this,t.push(l)}Lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},Br=class extends zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qu=new S,ef=new S,tf=new xe,wl=new Nr,Io=new $n,Os=class extends et{constructor(e=new Qe,t=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Qu.fromBufferAttribute(t,i-1),ef.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Qu.distanceTo(ef);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(i),Io.radius+=s,e.ray.intersectsSphere(Io)===!1)return;tf.copy(i).invert(),wl.copy(e.ray).applyMatrix4(tf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new S,h=new S,u=new S,f=new S,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let y=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let x=y,v=_-1;x<v;x+=d){let M=g.getX(x),R=g.getX(x+1);if(c.fromBufferAttribute(p,M),h.fromBufferAttribute(p,R),wl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let y=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let x=y,v=_-1;x<v;x+=d){if(c.fromBufferAttribute(p,x),h.fromBufferAttribute(p,x+1),wl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(f);R<e.near||R>e.far||t.push({distance:R,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},nf=new S,sf=new S,Jo=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)nf.fromBufferAttribute(t,i),sf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nf.distanceTo(sf);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jo=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wi=class extends zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rf=new xe,Zl=new Nr,Do=new $n,No=new S,Fs=class extends et{constructor(e=new Qe,t=new Wi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=s,e.ray.intersectsSphere(Do)===!1)return;rf.copy(i).invert(),Zl.copy(e.ray).applyMatrix4(rf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,m=d;g<m;g++){let p=c.getX(g);No.fromBufferAttribute(u,p),of(No,p,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,m=d;g<m;g++)No.fromBufferAttribute(u,g),of(No,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function of(r,e,t,n,i,s,o){let a=Zl.distanceSqToPoint(r);if(a<t){let l=new S;Zl.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Et=class extends Mt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new ie:new S);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new S,i=[],s=[],o=[],a=new S,l=new xe;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new S)}s[0]=new S,o[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(bt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(bt(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zr=class extends sn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new ie,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends zr{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tc(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Oo=new S,Ml=new Tc,Sl=new Tc,Tl=new Tc,jl=class extends sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new S){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Oo.subVectors(i[0],i[1]).add(i[0]),c=Oo);let u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Oo.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),g<1e-4&&(g=m),p<1e-4&&(p=m),Ml.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,m,p),Sl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,m,p),Tl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,m,p)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Sl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Tl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ml.calc(l),Sl.calc(l),Tl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new S().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function af(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function Xy(r,e){let t=1-r;return t*t*e}function Yy(r,e){return 2*(1-r)*r*e}function Ky(r,e){return r*r*e}function Ar(r,e,t,n){return Xy(r,e)+Yy(r,t)+Ky(r,n)}function Zy(r,e){let t=1-r;return t*t*t*e}function Jy(r,e){let t=1-r;return 3*t*t*r*e}function jy(r,e){return 3*(1-r)*r*r*e}function $y(r,e){return r*r*r*e}function Rr(r,e,t,n,i){return Zy(r,e)+Jy(r,t)+jy(r,n)+$y(r,i)}var $o=class extends sn{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,i.x,s.x,o.x,a.x),Rr(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$l=class extends sn{constructor(e=new S,t=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new S){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,i.x,s.x,o.x,a.x),Rr(e,i.y,s.y,o.y,a.y),Rr(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ur=class extends sn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends sn{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends sn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Ar(e,i.x,s.x,o.x),Ar(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends sn{constructor(e=new S,t=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new S){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Ar(e,i.x,s.x,o.x),Ar(e,i.y,s.y,o.y),Ar(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(af(a,l.x,c.x,h.x,u.x),af(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ie().fromArray(i))}return this}},Qy=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:jl,CubicBezierCurve:$o,CubicBezierCurve3:$l,EllipseCurve:zr,LineCurve:Ur,LineCurve3:Ql,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:ec,SplineCurve:ea}),tc=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new Ur(t,e))}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Qy[i.type]().fromJSON(i))}return this}},nc=class extends tc{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ur(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Qo(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new $o(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new zr(e,t,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ic=class r extends Qe{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=bt(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new S,f=new ie,d=new S,g=new S,m=new S,p=0,y=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,d.x=y*1,d.y=-p,d.z=y*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(m.x,m.y,m.z);break;default:p=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,d.x=y*1,d.y=-p,d.z=y*0,g.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(g)}for(let _=0;_<=t;_++){let x=n+_*h*i,v=Math.sin(x),M=Math.cos(x);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*v,u.y=e[R].y,u.z=e[R].x*M,o.push(u.x,u.y,u.z),f.x=_/t,f.y=R/(e.length-1),a.push(f.x,f.y);let P=l[3*R+0]*v,w=l[3*R+1],T=l[3*R+0]*M;c.push(P,w,T)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let v=x+_*e.length,M=v,R=v+e.length,P=v+e.length+1,w=v+1;s.push(M,R,w),s.push(P,w,R)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ta=class r extends ic{constructor(e=1,t=1,n=4,i=8){let s=new nc;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},qi=class r extends Qe{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new S,h=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},na=class r extends Qe{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,m=[],p=n/2,y=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(d,2));function _(){let v=new S,M=new S,R=0,P=(t-e)/n;for(let w=0;w<=s;w++){let T=[],L=w/s,q=L*(t-e)+e;for(let z=0;z<=i;z++){let N=z/i,I=N*l+a,H=Math.sin(I),k=Math.cos(I);M.x=q*H,M.y=-L*n+p,M.z=q*k,u.push(M.x,M.y,M.z),v.set(H,P,k).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-L),T.push(g++)}m.push(T)}for(let w=0;w<i;w++)for(let T=0;T<s;T++){let L=m[T][w],q=m[T+1][w],z=m[T+1][w+1],N=m[T][w+1];h.push(L,q,N),h.push(q,z,N),R+=6}c.addGroup(y,R,0),y+=R}function x(v){let M=g,R=new ie,P=new S,w=0,T=v===!0?e:t,L=v===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,p*L,0),f.push(0,L,0),d.push(.5,.5),g++;let q=g;for(let z=0;z<=i;z++){let I=z/i*l+a,H=Math.cos(I),k=Math.sin(I);P.x=T*k,P.y=p*L,P.z=T*H,u.push(P.x,P.y,P.z),f.push(0,L,0),R.x=H*.5+.5,R.y=k*.5*L+.5,d.push(R.x,R.y),g++}for(let z=0;z<i;z++){let N=M+z,I=q+z;v===!0?h.push(I,I+1,N):h.push(I+1,I,N),w+=3}c.addGroup(y,w,v===!0?1:2),y+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hr=class r extends Qe{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new S,g=new ie;for(let m=0;m<=i;m++){for(let p=0;p<=n;p++){let y=s+p/n*o;d.x=u*Math.cos(y),d.y=u*Math.sin(y),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let m=0;m<i;m++){let p=m*(n+1);for(let y=0;y<n;y++){let _=y+p,x=_,v=_+n+1,M=_+n+2,R=_+1;a.push(x,v,R),a.push(v,M,R)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xi=class r extends Qe{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new S,f=new S,d=[],g=[],m=[],p=[];for(let y=0;y<=n;y++){let _=[],x=y/n,v=0;y==0&&o==0?v=.5/t:y==n&&l==Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let R=M/t;u.x=-e*Math.cos(i+R*s)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+R*s)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),p.push(R+v,1-x),_.push(c++)}h.push(_)}for(let y=0;y<n;y++)for(let _=0;_<t;_++){let x=h[y][_+1],v=h[y][_],M=h[y+1][_],R=h[y+1][_+1];(y!==0||o>0)&&d.push(x,v,R),(y!==n-1||l<Math.PI)&&d.push(v,M,R)}this.setIndex(d),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ia=class r extends Qe{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new S,u=new S,f=new S;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let m=g/i*s,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(m),u.y=(e+t*Math.cos(p))*Math.sin(m),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let m=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,y=(i+1)*(d-1)+g,_=(i+1)*d+g;o.push(m,p,_),o.push(p,y,_)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $t=class extends zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._iridescence=0,this._transmission=0,this.setValues(e)}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qt=class extends zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function hi(r,e,t){return Lf(r)?new r.constructor(r.subarray(e,t!==void 0?t:r.length)):r.slice(e,t)}function Fo(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Lf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function e_(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function lf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function If(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var _i=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sc=class extends _i{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ys,endingEnd:ys}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case _s:s=e,a=2*t-n;break;case zo:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _s:o=e,l=2*n-t;break;case zo:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),m=g*g,p=m*g,y=-f*p+2*f*m-f*g,_=(1+f)*p+(-1.5-2*f)*m+(-.5+f)*g+1,x=(-1-d)*p+(1.5+d)*m+.5*g,v=d*p-d*m;for(let M=0;M!==a;++M)s[M]=y*o[h+M]+_*o[c+M]+x*o[l+M]+v*o[u+M];return s}},sa=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},rc=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fo(t,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fo(e.times,Array),values:Fo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Hi:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Hi;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=hi(n,s,o),this.values=hi(this.values,s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Lf(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=hi(this.times),t=hi(this.values),n=this.getValueSize(),i=this.getInterpolation()===ja,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let m=t[u+g];if(m!==t[f+g]||m!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=hi(e,0,o),this.values=hi(t,0,o*n)):(this.times=e,this.values=t),this}clone(){let e=hi(this.times,0),t=hi(this.values,0),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Hi;var vi=class extends rn{};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Cs;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends rn{};ra.prototype.ValueTypeName="color";var bi=class extends rn{};bi.prototype.ValueTypeName="number";var oc=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Re.slerpFlat(s,0,o,c-a,o,c,l);return s}},en=class extends rn{InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}};en.prototype.ValueTypeName="quaternion";en.prototype.DefaultInterpolation=Hi;en.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends rn{};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Cs;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var yn=class extends rn{};yn.prototype.ValueTypeName="vector";var ei=class{constructor(e,t=-1,n,i=bc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=mn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(n_(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(rn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=e_(l);l=lf(l,1,h),c=lf(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new bi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,m){if(d.length!==0){let p=[],y=[];If(d,p,y,g),p.length!==0&&m.push(new u(f,p,y))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let m=0;m<f[g].morphTargets.length;m++)d[f[g].morphTargets[m]]=-1;for(let m in d){let p=[],y=[];for(let _=0;_!==f[g].morphTargets.length;++_){let x=f[g];p.push(x.time),y.push(x.morphTarget===m?1:0)}i.push(new bi(".morphTargetInfluence["+m+"]",p,y))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(yn,d+".position",f,"pos",i),n(en,d+".quaternion",f,"rot",i),n(yn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function t_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return yn;case"color":return ra;case"quaternion":return en;case"bool":case"boolean":return vi;case"string":return wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function n_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=t_(r.type);if(r.times===void 0){let t=[],n=[];If(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var ks={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},ac=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},i_=new ac,Mi=class{constructor(e){this.manager=e!==void 0?e:i_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}},Wn={},lc=class extends Error{constructor(e,t){super(e),this.response=t}},Vr=class extends Mi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ks.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:n,onError:i});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=Wn[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,m=0,p=new ReadableStream({start(y){_();function _(){u.read().then(({done:x,value:v})=>{if(x)y.close();else{m+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:m,total:d});for(let R=0,P=h.length;R<P;R++){let w=h[R];w.onProgress&&w.onProgress(M)}y.enqueue(v),_()}})}}});return new Response(p)}else throw new lc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ks.add(e,c);let h=Wn[e];delete Wn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Wn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Wn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var cc=class extends Mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ks.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Dr("img");function l(){h(),ks.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var oa=class extends Mi{constructor(e){super(e)}load(e,t,n,i){let s=new Mt,o=new cc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Bs=class extends et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},aa=class extends Bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},El=new xe,cf=new S,hf=new S,Gr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),El.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(El)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hc=class extends Gr{constructor(){super(new ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ir*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},la=class extends Bs{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new hc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},uf=new xe,vr=new S,Al=new S,uc=class extends Gr{constructor(){super(new ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(vr),Al.copy(n.position),Al.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Al),n.updateMatrixWorld(),i.makeTranslation(-vr.x,-vr.y,-vr.z),uf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf)}},zs=class extends Bs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fc=class extends Gr{constructor(){super(new gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.shadow=new fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Us=class{static decodeText(e){if(typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ca=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ks.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){ks.add(e,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){i&&i(l),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}};var ha=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ff(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ff();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ff(){return(typeof performance=="undefined"?Date:performance).now()}var dc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Re.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;Re.multiplyQuaternionsFlat(e,o,e,t,e,n),Re.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Ec="\\[\\]\\.:\\/",s_=new RegExp("["+Ec+"]","g"),Ac="[^"+Ec+"]",r_="[^"+Ec.replace("\\.","")+"]",o_=/((?:WC+[\/:])*)/.source.replace("WC",Ac),a_=/(WCOD+)?/.source.replace("WCOD",r_),l_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),c_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),h_=new RegExp("^"+o_+a_+l_+c_+"$"),u_=["material","materials","bones","map"],pc=class{constructor(e,t,n){let i=n||je.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},je=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(s_,"")}static parseTrackName(e){let t=h_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);u_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=pc;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:ys,endingEnd:ys};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=vc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Op:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case bc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===Np;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===_c){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=_s,i.endingEnd=_s):(e?i.endingStart=this.zeroSlopeAtStart?_s:ys:i.endingStart=zo,t?i.endingEnd=this.zeroSlopeAtEnd?_s:ys:i.endingEnd=zo)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},f_=new Float32Array(1),Wr=class extends jn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let f=i[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let m=t&&t._propertyBindings[u].binding.parsedPath;g=new dc(je.create(n,d,m),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new sa(new Float32Array(2),new Float32Array(2),1,f_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?ei.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=bc),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new mc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?ei.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"150"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="150");function Rc(r,e){if(e===yf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===qr||e===fa){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===qr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var ma=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Nc(t)}),this.register(function(t){return new Hc(t)}),this.register(function(t){return new Vc(t)}),this.register(function(t){return new Gc(t)}),this.register(function(t){return new Fc(t)}),this.register(function(t){return new kc(t)}),this.register(function(t){return new Bc(t)}),this.register(function(t){return new zc(t)}),this.register(function(t){return new Dc(t)}),this.register(function(t){return new Uc(t)}),this.register(function(t){return new Oc(t)}),this.register(function(t){return new Lc(t)}),this.register(function(t){return new Wc(t)}),this.register(function(t){return new qc(t)})}load(e,t,n,i){let s=this,o;this.resourcePath!==""?o=this.resourcePath:this.path!==""?o=this.path:o=Us.extractUrlBase(e),this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Vr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Bf){try{o[Ue.KHR_BINARY_GLTF]=new Xc(e)}catch(u){i&&i(u);return}s=JSON.parse(o[Ue.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Qc(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Ue.KHR_MATERIALS_UNLIT:o[u]=new Ic;break;case Ue.KHR_DRACO_MESH_COMPRESSION:o[u]=new Yc(s,this.dracoLoader);break;case Ue.KHR_TEXTURE_TRANSFORM:o[u]=new Kc;break;case Ue.KHR_MESH_QUANTIZATION:o[u]=new Zc;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function d_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lc=class{constructor(e){this.parser=e,this.name=Ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ce(16777215);l.color!==void 0&&h.fromArray(l.color);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Yi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zs(h),c.distance=u;break;case"spot":c=new la(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ic=class{constructor(){this.name=Ue.KHR_MATERIALS_UNLIT}getMaterialType(){return Ke}extendParams(e,t,n){let i=[];e.color=new ce(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.fromArray(o),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ee))}return Promise.all(i)}},Dc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Nc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(s)}},Oc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Fc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];return o.sheenColorFactor!==void 0&&t.sheenColor.fromArray(o.sheenColorFactor),o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ee)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},kc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Bc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ce(a[0],a[1],a[2]),Promise.all(s)}},zc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Uc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ce(a[0],a[1],a[2]),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ee)),Promise.all(s)}},Hc=class{constructor(e){this.parser=e,this.name=Ue.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Vc=class{constructor(e){this.parser=e,this.name=Ue.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gc=class{constructor(e){this.parser=e,this.name=Ue.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wc=class{constructor(e){this.name=Ue.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},qc=class{constructor(e){this.name=Ue.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==on.TRIANGLES&&c.mode!==on.TRIANGLE_STRIP&&c.mode!==on.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let m=new xe,p=new S,y=new Re,_=new S(1,1,1),x=new Ns(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&y.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),x.setMatrixAt(v,m.compose(p,y,_));for(let v in l)v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);et.prototype.copy.call(x,g),x.frustumCulled=!1,this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Bf="glTF",Xr=12,Df={JSON:1313821514,BIN:5130562},Xc=class{constructor(e){this.name=Ue.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xr,s=new DataView(e,Xr),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Df.JSON){let c=new Uint8Array(e,Xr+o,a);this.content=n.decode(c)}else if(l===Df.BIN){let c=Xr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ue.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=jc[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=jc[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ws[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u){i.decodeDracoFile(h,function(f){for(let d in f.attributes){let g=f.attributes[d],m=l[d];m!==void 0&&(g.normalized=m)}u(f)},a,c)})})}},Kc=class{constructor(){this.name=Ue.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return t.texCoord!==void 0&&console.warn('THREE.GLTFLoader: Custom UV sets in "'+this.name+'" extension not yet supported.'),t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Zc=class{constructor(){this.name=Ue.KHR_MESH_QUANTIZATION}},ga=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,m=g-c,p=-2*d+3*f,y=d-f,_=1-p,x=y-f+u;for(let v=0;v!==a;v++){let M=o[m+v+a],R=o[m+v+l]*h,P=o[g+v+a],w=o[g+v]*h;s[v]=_*M+x*R+p*P+y*w}return s}},p_=new Re,Jc=class extends ga{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return p_.fromArray(s).normalize().toArray(s),s}},on={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nf={9728:dt,9729:vt,9984:Bo,9985:yc,9986:Mr,9987:pi},Of={33071:jt,33648:Cr,10497:Zn},Cc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv2",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Si={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m_={CUBICSPLINE:void 0,LINEAR:Hi,STEP:Cs},Pc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new $t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ln})),r.DefaultMaterial}function Yr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function x_(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function y_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function __(r){let e=r.extensions&&r.extensions[Ue.KHR_DRACO_MESH_COMPRESSION],t;return e?t="draco:"+e.bufferView+":"+e.indices+":"+Ff(e.attributes):t=r.indices+":"+Ff(r.attributes)+":"+r.mode,t}function Ff(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function $c(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function v_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var b_=new xe,Qc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new d_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,s=-1;typeof navigator!="undefined"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,s=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap=="undefined"||n||i&&s<98?this.textureLoader=new oa(this.options.manager):this.textureLoader=new ca(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};Yr(s,a,i),Ti(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ue.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Us.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Cc[i.type],a=Ws[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ye(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Cc[i.type],c=Ws[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,m,p;if(d&&d!==u){let y=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+y+":"+i.count,x=t.cache.get(_);x||(m=new c(a,y*d,i.count*d/h),x=new Ds(m,d/h),t.cache.add(_,x)),p=new Vi(x,l,f%d/h,g)}else a===null?m=new c(i.count*l):m=new c(a,f,i.count*l),p=new Ye(m,l,g);if(i.sparse!==void 0){let y=Cc.SCALAR,_=Ws[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new _(o[1],x,i.sparse.count*y),R=new c(o[2],v,i.sparse.count*l);a!==null&&(p=new Ye(p.array.slice(),p.itemSize,p.normalized));for(let P=0,w=M.length;P<w;P++){let T=M[P];if(p.setX(T,R[P*l]),l>=2&&p.setY(T,R[P*l+1]),l>=3&&p.setZ(T,R[P*l+2]),l>=4&&p.setW(T,R[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"";let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=Nf[f.magFilter]||vt,h.minFilter=Nf[f.minFilter]||pi,h.wrapS=Of[f.wrapS]||Zn,h.wrapT=Of[f.wrapT]||Zn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(m){let p=new Mt(m);p.needsUpdate=!0,f(p)}),t.load(Us.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||v_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord!=0&&!(t==="aoMap"&&n.texCoord==1)&&console.warn("THREE.GLTFLoader: Custom UV set "+n.texCoord+" for texture "+t+" not yet supported."),s.extensions[Ue.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ue.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[Ue.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.encoding=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wi,zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Br,zt.prototype.copy.call(l,n),l.color.copy(n.color),this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}n.aoMap&&t.attributes.uv2===void 0&&t.attributes.uv!==void 0&&t.setAttribute("uv2",t.attributes.uv),e.material=n}getMaterialType(){return $t}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[Ue.KHR_MATERIALS_UNLIT]){let u=i[Ue.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new ce(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.fromArray(f),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ee)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ft);let h=s.alphaMode||Pc.OPAQUE;if(h===Pc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Pc.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ke&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ie(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}return s.occlusionTexture!==void 0&&o!==Ke&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ke&&(a.emissive=new ce().fromArray(s.emissiveFactor)),s.emissiveTexture!==void 0&&o!==Ke&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Ee)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Ti(u,s),t.associations.set(u,{materials:e}),s.extensions&&Yr(i,u,s),u})}createUniqueName(e){let t=je.sanitizeNodeName(e||""),n=t;for(let i=1;this.nodeNamesUsed[n];++i)n=t+"_"+i;return this.nodeNamesUsed[n]=!0,n}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return kf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=__(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Ue.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=kf(new Qe,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?g_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let m=h[d],p=o[d],y,_=c[d];if(p.mode===on.TRIANGLES||p.mode===on.TRIANGLE_STRIP||p.mode===on.TRIANGLE_FAN||p.mode===void 0)y=s.isSkinnedMesh===!0?new yi(m,_):new _e(m,_),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),p.mode===on.TRIANGLE_STRIP?y.geometry=Rc(y.geometry,fa):p.mode===on.TRIANGLE_FAN&&(y.geometry=Rc(y.geometry,qr));else if(p.mode===on.LINES)y=new Jo(m,_);else if(p.mode===on.LINE_STRIP)y=new Os(m,_);else if(p.mode===on.LINE_LOOP)y=new jo(m,_);else if(p.mode===on.POINTS)y=new Fs(m,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(y.geometry.morphAttributes).length>0&&y_(y,s),y.name=t.createUniqueName(s.name||"mesh_"+e),Ti(y,s),p.extensions&&Yr(i,y,p),t.assignFinalMaterial(y),u.push(y)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return u[0];let f=new Bt;t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ut(Ht.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new gi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new xe;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Zo(a,l)})}loadAnimation(e){let n=this.json.animations[e],i=[],s=[],o=[],a=[],l=[];for(let c=0,h=n.channels.length;c<h;c++){let u=n.channels[c],f=n.samplers[u.sampler],d=u.target,g=d.node,m=n.parameters!==void 0?n.parameters[f.input]:f.input,p=n.parameters!==void 0?n.parameters[f.output]:f.output;i.push(this.getDependency("node",g)),s.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",p)),a.push(f),l.push(d)}return Promise.all([Promise.all(i),Promise.all(s),Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2],d=c[3],g=c[4],m=[];for(let y=0,_=h.length;y<_;y++){let x=h[y],v=u[y],M=f[y],R=d[y],P=g[y];if(x===void 0)continue;x.updateMatrix();let w;switch(Si[P.path]){case Si.weights:w=bi;break;case Si.rotation:w=en;break;case Si.position:case Si.scale:default:w=yn;break}let T=x.name?x.name:x.uuid,L=R.interpolation!==void 0?m_[R.interpolation]:Hi,q=[];Si[P.path]===Si.weights?x.traverse(function(N){N.morphTargetInfluences&&q.push(N.name?N.name:N.uuid)}):q.push(T);let z=M.array;if(M.normalized){let N=$c(z.constructor),I=new Float32Array(z.length);for(let H=0,k=z.length;H<k;H++)I[H]=z[H]*N;z=I}for(let N=0,I=q.length;N<I;N++){let H=new w(q[N]+"."+Si[P.path],v.array,z,L);R.interpolation==="CUBICSPLINE"&&(H.createInterpolant=function(V){let F=this instanceof en?Jc:ga;return new F(this.times,this.values,this.getValueSize()/3,V)},H.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0),m.push(H)}}let p=n.name?n.name:"animation_"+e;return new ei(p,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,b_)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new kr:c.length>1?h=new Bt:c.length===1?h=c[0]:h=new et,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Ti(h,s),s.extensions&&Yr(n,h,s),s.matrix!==void 0){let u=new xe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Bt;n.name&&(s.name=i.createUniqueName(n.name)),Ti(s,n),n.extensions&&Yr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof zt||f instanceof Mt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}};function w_(r,e,t){let n=e.attributes,i=new gn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),a.normalized){let h=$c(Ws[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new S,l=new S;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let m=$c(Ws[f.componentType]);l.multiplyScalar(m)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new $n;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function kf(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=jc[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return Ti(r,e),w_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?x_(r,e.targets,t):r})}function zf(r){let e=new Map,t=new Map,n=r.clone();return Uf(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Uf(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Uf(r.children[n],e.children[n],t)}var S_={Spine1:"Chest",Spine2:"UpperChest",LeftShoulder:"Left_Shoulder",LeftArm:"Left_UpperArm",LeftForeArm:"Left_LowerArm",LeftHand:"Left_Hand",RightShoulder:"Right_Shoulder",RightArm:"Right_UpperArm",RightForeArm:"Right_LowerArm",RightHand:"Right_Hand",LeftUpLeg:"Left_UpperLeg",LeftLeg:"Left_LowerLeg",LeftFoot:"Left_Foot",LeftToeBase:"Left_Toes",RightUpLeg:"Right_UpperLeg",RightLeg:"Right_LowerLeg",RightFoot:"Right_Foot",RightToeBase:"Right_Toes"},T_={Hips:"Spine",Spine:"Spine1",Spine1:"Spine2",Spine2:"Neck",Neck:"Head",LeftShoulder:"LeftArm",LeftArm:"LeftForeArm",LeftForeArm:"LeftHand",RightShoulder:"RightArm",RightArm:"RightForeArm",RightForeArm:"RightHand",LeftUpLeg:"LeftLeg",LeftLeg:"LeftFoot",LeftFoot:"LeftToeBase",RightUpLeg:"RightLeg",RightLeg:"RightFoot",RightFoot:"RightToeBase"},E_={Head:"Neck",LeftHand:"LeftForeArm",RightHand:"RightForeArm",LeftToeBase:"LeftFoot",RightToeBase:"RightFoot"},xa=null;function Hf(){if(xa)return xa;let r=window.FCP_ANIMS,e=atob(r.b64),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return xa={head:r,i16:new Int16Array(t.buffer)},xa}function A_(r){let e={};r.traverse(n=>{n.name&&!e[n.name]&&(e[n.name]=n)});let t={};for(let n of Hf().head.bones){let i=e["mixamorig"+n]||e["mixamorig:"+n]||e[S_[n]]||e[n];i&&(t[n]=i)}return t}function Vf(r){let{head:e,i16:t}=Hf(),n=e.bones,i=n.length,s=i*4+3;r.updateMatrixWorld(!0);let o=new xe().copy(r.matrixWorld).invert(),a=r.getWorldQuaternion(new Re).invert(),l=A_(r),c={},h={};for(let z in l)c[z]=l[z].getWorldQuaternion(new Re).premultiply(a),h[z]=l[z].getWorldPosition(new S).applyMatrix4(o);let u={},f=new S,d=new S;for(let z of n){if(!l[z])continue;let N=T_[z];z==="Hips"?u[z]=new Re:N&&l[N]&&e.restDir[z]?u[z]=new Re().setFromUnitVectors(f.copy(h[N]).sub(h[z]).normalize(),d.fromArray(e.restDir[z])):u[z]=(u[E_[z]]||new Re).clone()}let g={};n.forEach((z,N)=>{l[z]&&(g[l[z].uuid]=N)});let m=n.map(z=>{let N=l[z];if(!N)return null;let I=new Re,H=N.parent,k=-1;for(;H;){if(g[H.uuid]!=null){k=g[H.uuid];break}if(H===r)break;I.premultiply(H.quaternion),H=H.parent}let V=u[z].clone().multiply(c[z]);return{o:N,mp:k,chain:I,pre:V}}),p=l.Hips,y=Math.min(h.LeftToeBase?h.LeftToeBase.y:0,h.RightToeBase?h.RightToeBase.y:0),_=h.Hips.y-y,x=m[0],v=x.chain.clone().invert(),M=p.parent.getWorldScale(new S).x/(r.getWorldScale(new S).x||1),R=p.position.clone(),P={},w=n.map(()=>new Re),T=new Re,L=new Re;for(let z in e.clips){let N=e.clips[z],I=N.n,H=new Float32Array(I),k=n.map(($,se)=>m[se]?new Float32Array(I*4):null),V=new Float32Array(I*3);for(let $=0;$<I;$++){H[$]=Math.min(N.dur,$/e.fps);let se=N.off+$*s;for(let U=0;U<i;U++){let Z=m[U];if(!Z)continue;let O=se+U*4;T.set(t[O]/32767,t[O+1]/32767,t[O+2]/32767,t[O+3]/32767).normalize(),w[U].copy(T).multiply(Z.pre),Z.mp>=0?L.copy(w[Z.mp]).multiply(Z.chain):L.copy(Z.chain),T.copy(L).invert().multiply(w[U]);let te=k[U],ae=$*4;$>0&&te[ae-4]*T.x+te[ae-3]*T.y+te[ae-2]*T.z+te[ae-1]*T.w<0&&(T.x=-T.x,T.y=-T.y,T.z=-T.z,T.w=-T.w),te[ae]=T.x,te[ae+1]=T.y,te[ae+2]=T.z,te[ae+3]=T.w}let W=se+i*4;f.set(t[W]/8192,t[W+1]/8192,t[W+2]/8192).multiplyScalar(_/M).applyQuaternion(v).add(R),V[$*3]=f.x,V[$*3+1]=f.y,V[$*3+2]=f.z}let F=[new yn(p.name+".position",H,V)];n.forEach(($,se)=>{m[se]&&F.push(new en(m[se].o.name+".quaternion",H,k[se]))});let X=new ei(z,N.dur,F);X.userData={loop:!!N.loop},P[z]=X}let q=R_(r,o);return{clips:P,bones:l,hipsH:_,height:q.max.y-q.min.y,minY:q.min.y,box:q,restP:h,missing:n.filter(z=>!l[z])}}function R_(r,e){let t=new gn,n=new S,i=new xe,s=Ye.prototype,o=[s.getX,s.getY,s.getZ,s.getW];return r.updateMatrixWorld(!0),e=e||new xe().copy(r.matrixWorld).invert(),r.traverse(a=>{if(!a.isMesh)return;let l=a.geometry,c=l.attributes.position,h=l.attributes.skinIndex,u=l.attributes.skinWeight,f=Math.max(1,Math.floor(c.count/2e3));for(let d=0;d<c.count;d+=f){if(n.fromBufferAttribute(c,d),a.isSkinnedMesh&&h){let g=0,m=-1;for(let y=0;y<4;y++){let _=o[y].call(u,d);_>m&&(m=_,g=o[y].call(h,d))}let p=a.skeleton.bones[g];if(!p)continue;i.multiplyMatrices(p.matrixWorld,a.skeleton.boneInverses[g]).multiply(a.bindMatrix),n.applyMatrix4(i)}else n.applyMatrix4(a.matrixWorld);t.expandByPoint(n.applyMatrix4(e))}}),t}var ya=class extends Is{constructor(){super();let e=new Ut;e.deleteAttribute("uv");let t=new $t({side:wt}),n=new $t,i=new zs(16777215,5,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new _e(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new _e(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new _e(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new _e(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new _e(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new _e(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new _e(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new _e(e,qs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new _e(e,qs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new _e(e,qs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let m=new _e(e,qs(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let p=new _e(e,qs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let y=new _e(e,qs(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function qs(r){let e=new Ke;return e.color.setScalar(r),e}var Xs={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );
			gl_FragColor.a *= opacity;


		}`};var _n=class{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},C_=new gi(-1,1,1,-1,0,1),eh=new Qe;eh.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3));eh.setAttribute("uv",new Ve([0,2,0,0,2,0],2));var Ys=class{constructor(e){this._mesh=new _e(eh,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,C_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var vn=class extends _n{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hs.clone(e.uniforms),this.material=new Tt({defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ys(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Kr=class extends _n{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},_a=class extends _n{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Zr=class{constructor(e,t){if(this.renderer=e,t===void 0){let n=e.getSize(new ie);this._pixelRatio=e.getPixelRatio(),this._width=n.width,this._height=n.height,t=new St(this._width*this._pixelRatio,this._height*this._pixelRatio),t.texture.name="EffectComposer.rt1"}else this._pixelRatio=1,this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vn(Xs),this.clock=new ha}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Kr!==void 0&&(o instanceof Kr?n=!0:o instanceof _a&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jr=class extends _n{constructor(e,t,n,i,s){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s!==void 0?s:0,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==void 0&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor&&(e.getClearColor(this._oldClearColor),s=e.getClearAlpha(),e.setClearColor(this.clearColor,this.clearAlpha)),this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor&&e.setClearColor(this._oldClearColor,s),this.overrideMaterial!==void 0&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Gf={shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ks=class r extends _n{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new St(s,o),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new St(s,o);f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new St(s,o);d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}let a=Gf;this.highPassUniforms=Hs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,defines:{}}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.texSize.value=new ie(s,o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1,this.compositeMaterial.needsUpdate=!0;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Xs;this.copyUniforms=Hs.clone(h.uniforms),this.copyUniforms.opacity.value=1,this.materialCopy=new Tt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ko,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ce,this.oldClearAlpha=1,this.basic=new Ke,this.fsQuad=new Ys(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.materialCopy.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.texSize.value=new ie(n,i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){return new Tt({defines:{KERNEL_RADIUS:e,SIGMA:e},uniforms:{colorTexture:{value:null},texSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 texSize;
				uniform vec2 direction;

				float gaussianPdf(in float x, in float sigma) {
					return 0.39894 * exp( -0.5 * x * x/( sigma * sigma))/sigma;
				}
				void main() {
					vec2 invSize = 1.0 / texSize;
					float fSigma = float(SIGMA);
					float weightSum = gaussianPdf(0.0, fSigma);
					vec3 diffuseSum = texture2D( colorTexture, vUv).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianPdf(x, fSigma);
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ks.BlurDirectionX=new ie(1,0);Ks.BlurDirectionY=new ie(0,1);var Wf={uniforms:{tDiffuse:{value:null},resolution:{value:new ie(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	precision highp float;

	uniform sampler2D tDiffuse;

	uniform vec2 resolution;

	varying vec2 vUv;

	// FXAA 3.11 implementation by NVIDIA, ported to WebGL by Agost Biro (biro@archilogic.com)

	//----------------------------------------------------------------------------------
	// File:        es3-keplerFXAAassetsshaders/FXAA_DefaultES.frag
	// SDK Version: v3.00
	// Email:       gameworks@nvidia.com
	// Site:        http://developer.nvidia.com/
	//
	// Copyright (c) 2014-2015, NVIDIA CORPORATION. All rights reserved.
	//
	// Redistribution and use in source and binary forms, with or without
	// modification, are permitted provided that the following conditions
	// are met:
	//  * Redistributions of source code must retain the above copyright
	//    notice, this list of conditions and the following disclaimer.
	//  * Redistributions in binary form must reproduce the above copyright
	//    notice, this list of conditions and the following disclaimer in the
	//    documentation and/or other materials provided with the distribution.
	//  * Neither the name of NVIDIA CORPORATION nor the names of its
	//    contributors may be used to endorse or promote products derived
	//    from this software without specific prior written permission.
	//
	// THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS ''AS IS'' AND ANY
	// EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
	// IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
	// PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT OWNER OR
	// CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
	// EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
	// PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
	// PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
	// OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
	// (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
	// OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
	//
	//----------------------------------------------------------------------------------

	#ifndef FXAA_DISCARD
			//
			// Only valid for PC OpenGL currently.
			// Probably will not work when FXAA_GREEN_AS_LUMA = 1.
			//
			// 1 = Use discard on pixels which don't need AA.
			//     For APIs which enable concurrent TEX+ROP from same surface.
			// 0 = Return unchanged color on pixels which don't need AA.
			//
			#define FXAA_DISCARD 0
	#endif

	/*--------------------------------------------------------------------------*/
	#define FxaaTexTop(t, p) texture2D(t, p, -100.0)
	#define FxaaTexOff(t, p, o, r) texture2D(t, p + (o * r), -100.0)
	/*--------------------------------------------------------------------------*/

	#define NUM_SAMPLES 5

	// assumes colors have premultipliedAlpha, so that the calculated color contrast is scaled by alpha
	float contrast( vec4 a, vec4 b ) {
			vec4 diff = abs( a - b );
			return max( max( max( diff.r, diff.g ), diff.b ), diff.a );
	}

	/*============================================================================

									FXAA3 QUALITY - PC

	============================================================================*/

	/*--------------------------------------------------------------------------*/
	vec4 FxaaPixelShader(
			vec2 posM,
			sampler2D tex,
			vec2 fxaaQualityRcpFrame,
			float fxaaQualityEdgeThreshold,
			float fxaaQualityinvEdgeThreshold
	) {
			vec4 rgbaM = FxaaTexTop(tex, posM);
			vec4 rgbaS = FxaaTexOff(tex, posM, vec2( 0.0, 1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaE = FxaaTexOff(tex, posM, vec2( 1.0, 0.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaN = FxaaTexOff(tex, posM, vec2( 0.0,-1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaW = FxaaTexOff(tex, posM, vec2(-1.0, 0.0), fxaaQualityRcpFrame.xy);
			// . S .
			// W M E
			// . N .

			bool earlyExit = max( max( max(
					contrast( rgbaM, rgbaN ),
					contrast( rgbaM, rgbaS ) ),
					contrast( rgbaM, rgbaE ) ),
					contrast( rgbaM, rgbaW ) )
					< fxaaQualityEdgeThreshold;
			// . 0 .
			// 0 0 0
			// . 0 .

			#if (FXAA_DISCARD == 1)
					if(earlyExit) FxaaDiscard;
			#else
					if(earlyExit) return rgbaM;
			#endif

			float contrastN = contrast( rgbaM, rgbaN );
			float contrastS = contrast( rgbaM, rgbaS );
			float contrastE = contrast( rgbaM, rgbaE );
			float contrastW = contrast( rgbaM, rgbaW );

			float relativeVContrast = ( contrastN + contrastS ) - ( contrastE + contrastW );
			relativeVContrast *= fxaaQualityinvEdgeThreshold;

			bool horzSpan = relativeVContrast > 0.;
			// . 1 .
			// 0 0 0
			// . 1 .

			// 45 deg edge detection and corners of objects, aka V/H contrast is too similar
			if( abs( relativeVContrast ) < .3 ) {
					// locate the edge
					vec2 dirToEdge;
					dirToEdge.x = contrastE > contrastW ? 1. : -1.;
					dirToEdge.y = contrastS > contrastN ? 1. : -1.;
					// . 2 .      . 1 .
					// 1 0 2  ~=  0 0 1
					// . 1 .      . 0 .

					// tap 2 pixels and see which ones are "outside" the edge, to
					// determine if the edge is vertical or horizontal

					vec4 rgbaAlongH = FxaaTexOff(tex, posM, vec2( dirToEdge.x, -dirToEdge.y ), fxaaQualityRcpFrame.xy);
					float matchAlongH = contrast( rgbaM, rgbaAlongH );
					// . 1 .
					// 0 0 1
					// . 0 H

					vec4 rgbaAlongV = FxaaTexOff(tex, posM, vec2( -dirToEdge.x, dirToEdge.y ), fxaaQualityRcpFrame.xy);
					float matchAlongV = contrast( rgbaM, rgbaAlongV );
					// V 1 .
					// 0 0 1
					// . 0 .

					relativeVContrast = matchAlongV - matchAlongH;
					relativeVContrast *= fxaaQualityinvEdgeThreshold;

					if( abs( relativeVContrast ) < .3 ) { // 45 deg edge
							// 1 1 .
							// 0 0 1
							// . 0 1

							// do a simple blur
							return mix(
									rgbaM,
									(rgbaN + rgbaS + rgbaE + rgbaW) * .25,
									.4
							);
					}

					horzSpan = relativeVContrast > 0.;
			}

			if(!horzSpan) rgbaN = rgbaW;
			if(!horzSpan) rgbaS = rgbaE;
			// . 0 .      1
			// 1 0 1  ->  0
			// . 0 .      1

			bool pairN = contrast( rgbaM, rgbaN ) > contrast( rgbaM, rgbaS );
			if(!pairN) rgbaN = rgbaS;

			vec2 offNP;
			offNP.x = (!horzSpan) ? 0.0 : fxaaQualityRcpFrame.x;
			offNP.y = ( horzSpan) ? 0.0 : fxaaQualityRcpFrame.y;

			bool doneN = false;
			bool doneP = false;

			float nDist = 0.;
			float pDist = 0.;

			vec2 posN = posM;
			vec2 posP = posM;

			int iterationsUsed = 0;
			int iterationsUsedN = 0;
			int iterationsUsedP = 0;
			for( int i = 0; i < NUM_SAMPLES; i++ ) {
					iterationsUsed = i;

					float increment = float(i + 1);

					if(!doneN) {
							nDist += increment;
							posN = posM + offNP * nDist;
							vec4 rgbaEndN = FxaaTexTop(tex, posN.xy);
							doneN = contrast( rgbaEndN, rgbaM ) > contrast( rgbaEndN, rgbaN );
							iterationsUsedN = i;
					}

					if(!doneP) {
							pDist += increment;
							posP = posM - offNP * pDist;
							vec4 rgbaEndP = FxaaTexTop(tex, posP.xy);
							doneP = contrast( rgbaEndP, rgbaM ) > contrast( rgbaEndP, rgbaN );
							iterationsUsedP = i;
					}

					if(doneN || doneP) break;
			}


			if ( !doneP && !doneN ) return rgbaM; // failed to find end of edge

			float dist = min(
					doneN ? float( iterationsUsedN ) / float( NUM_SAMPLES - 1 ) : 1.,
					doneP ? float( iterationsUsedP ) / float( NUM_SAMPLES - 1 ) : 1.
			);

			// hacky way of reduces blurriness of mostly diagonal edges
			// but reduces AA quality
			dist = pow(dist, .5);

			dist = 1. - dist;

			return mix(
					rgbaM,
					rgbaN,
					dist * .5
			);
	}

	void main() {
			const float edgeDetectionQuality = .2;
			const float invEdgeDetectionQuality = 1. / edgeDetectionQuality;

			gl_FragColor = FxaaPixelShader(
					vUv,
					tDiffuse,
					resolution,
					edgeDetectionQuality, // [0,1] contrast needed, otherwise early discard
					invEdgeDetectionQuality
			);

	}
	`};var Js=1,Dn=Object.freeze({samples:4,bloomThreshold:.6,bloomStrength:.16,bloomRadius:.35,bloomCaptureGain:4,vignetteStrength:.15,slowFps:40,slowDurationMs:3e3}),Zs=Object.freeze({saturation:1.18,contrast:1,brightness:1.06});function th(r){return new URLSearchParams(r).get("grade")!=="0"}function qf(r){return new URLSearchParams(r).get("q")==="low"?"low":"high"}function P_(r,e,t){return r==="high"&&e&&t>=Dn.samples?{samples:Dn.samples,fxaa:!1}:{samples:0,fxaa:!0}}var ba=class{constructor({fps:e=Dn.slowFps,durationMs:t=Dn.slowDurationMs,windowMs:n=1e3,maxFrameGapMs:i=500}={}){this.fps=e,this.durationMs=t,this.windowMs=n,this.maxFrameGapMs=i,this.reset()}reset(){this.lastTime=null,this.belowSince=null,this.slowRunStart=null,this.samples=[],this.downgraded=!1}update(e,t,n=!0){var h;if(!t||!n)return this.reset(),!1;if(this.downgraded)return!1;if(this.lastTime==null)return this.lastTime=e,!1;let i=this.lastTime,s=e-i;if(this.lastTime=e,!Number.isFinite(s)||s<=0||s>this.maxFrameGapMs)return this.samples.length=0,this.belowSince=null,this.slowRunStart=null,!1;s>1e3/this.fps?this.slowRunStart==null&&(this.slowRunStart=i):this.slowRunStart=null,this.samples.push({start:i,end:e});let o=e-this.windowMs;for(;this.samples.length&&this.samples[0].end<=o;)this.samples.shift();let a=0,l=0;for(let u of this.samples){let f=Math.max(0,u.end-Math.max(u.start,o));a+=f,l+=f/(u.end-u.start)}if(a<this.windowMs*.9)return!1;if(l*1e3/a<this.fps){if(this.belowSince==null){let u=this.samples.some(f=>f.end-f.start<=1e3/this.fps);this.belowSince=u?e:(h=this.slowRunStart)!=null?h:e-a}if(e-this.belowSince>=this.durationMs)return this.downgraded=!0,!0}else this.belowSince=null;return!1}},L_={uniforms:{tDiffuse:{value:null},tBloom:{value:null},tBloomSource:{value:null},bloomStrength:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform sampler2D tBloom;
    uniform sampler2D tBloomSource;
    uniform float bloomStrength;
    varying vec2 vUv;
    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      vec3 color = base.rgb;
      if (bloomStrength > 0.0) {
        vec3 bloomed = texture2D(tBloom, vUv).rgb;
        vec3 source = texture2D(tBloomSource, vUv).rgb;
        color += max(bloomed - source, vec3(0.0)) * bloomStrength;
      }
      gl_FragColor = vec4(color, base.a);
    }
  `},I_={uniforms:{tDiffuse:{value:null}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      float corner = smoothstep(0.55, 1.35, length((vUv - 0.5) * 2.0));
      gl_FragColor = vec4(color.rgb * (1.0 - corner * ${Dn.vignetteStrength.toFixed(2)}), color.a);
    }
  `},D_={uniforms:{tDiffuse:{value:null},tPip:{value:null}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform sampler2D tPip;
    varying vec2 vUv;
    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      vec4 pip = texture2D(tPip, vUv);
      gl_FragColor = vec4(mix(base.rgb, pip.rgb, clamp(pip.a, 0.0, 1.0)), base.a);
    }
  `},N_={uniforms:{tDiffuse:{value:null},saturation:{value:Zs.saturation},contrast:{value:Zs.contrast},brightness:{value:Zs.brightness}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float saturation;
    uniform float contrast;
    uniform float brightness;
    varying vec2 vUv;
    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      float luminance = dot(base.rgb, vec3(0.2126, 0.7152, 0.0722));
      vec3 color = mix(vec3(luminance), base.rgb, saturation);
      color = (color - 0.5) * contrast + 0.5;
      color = clamp(color * brightness, 0.0, 1.0);
      gl_FragColor = vec4(color, base.a);
      #include <encodings_fragment>
    }
  `};function va(r=0,e=!0,t=!1,n=!1){let i=new St(1,1,{minFilter:vt,magFilter:vt,format:qt,depthBuffer:e,stencilBuffer:e&&!t&&!n,depthTexture:e&&t?new Fr(1,1,Xn):null});return i.depthTexture&&(i.depthTexture.format=Kn),i.texture.encoding=Jn,i.texture.generateMipmaps=!1,i.samples=r,i}var wa=class{constructor(e,t,n,i="high",s=th(typeof location=="undefined"?"":location.search)){var l,c;this.renderer=e,this.scene=t,this.camera=n,this.gradeEnabled=s;let o=e.getContext(),a=!!e.capabilities.isWebGL2;this.maxSamples=a?o.getParameter(o.MAX_SAMPLES):0,this.webgl2=a,this.depthTextureSupported=a||!!((c=(l=e.extensions)==null?void 0:l.has)!=null&&c.call(l,"WEBGL_depth_texture")),this.quality=null,this.width=1,this.height=1,this.setQuality(i)}setQuality(e){let t=e==="low"?"low":"high";if(t===this.quality)return;this._disposePipeline(),this.quality=t,this.bloomMaterials=new Map,this.depthMaterials=new Map,this.antialias=P_(t,!!this.renderer.capabilities.isWebGL2,this.maxSamples);let n=va(this.antialias.samples,!0,this.depthTextureSupported,this.webgl2);this.composer=new Zr(this.renderer,n),this.composer.addPass(new Jr(this.scene,this.camera)),this.mergePass=new vn(L_),this.composer.addPass(this.mergePass),this.fxaaPass=new vn(Wf),this.fxaaPass.enabled=this.antialias.fxaa,this.composer.addPass(this.fxaaPass),this.outputPass=new vn(I_),this.composer.addPass(this.outputPass),this.pipCompositePass=new vn(D_),this.composer.addPass(this.pipCompositePass),this.gradePass=new vn(N_),this.gradePass.uniforms.saturation.value=this.gradeEnabled?Zs.saturation:1,this.gradePass.uniforms.contrast.value=this.gradeEnabled?Zs.contrast:1,this.gradePass.uniforms.brightness.value=this.gradeEnabled?Zs.brightness:1,this.composer.addPass(this.gradePass),this.sourceComposer=new Zr(this.renderer,va(0,!0,this.depthTextureSupported,this.webgl2)),this.sourceComposer.renderToScreen=!1,this.sourceComposer.addPass(new Jr(this.scene,this.camera,null,new ce(0),0)),this.sourceOriginal=va(0,!1),this.pipTarget=va(0,!0,this.depthTextureSupported,this.webgl2),this.pipCompositePass.uniforms.tPip.value=this.pipTarget.texture,this.copyPass=new vn(Xs),this.bloomPass=new Ks(new ie(1,1),Dn.bloomStrength,Dn.bloomRadius,Dn.bloomThreshold),this.bloomPass.renderToScreen=!1,this.mergePass.uniforms.tBloom.value=this.sourceComposer.readBuffer.texture,this.mergePass.uniforms.tBloomSource.value=this.sourceOriginal.texture,this.mergePass.uniforms.bloomStrength.value=t==="high"?1:0,this.resize(this.width,this.height)}_disposePipeline(){var e,t,n,i;for(let s of((e=this.bloomMaterials)==null?void 0:e.values())||[])s.dispose();for(let s of((t=this.depthMaterials)==null?void 0:t.values())||[])s.dispose();(n=this.bloomMaterials)==null||n.clear(),(i=this.depthMaterials)==null||i.clear(),this.composer&&(this.mergePass.dispose(),this.fxaaPass.dispose(),this.outputPass.dispose(),this.pipCompositePass.dispose(),this.gradePass.dispose(),this.composer.dispose(),this.sourceComposer.dispose(),this.copyPass.dispose(),this.bloomPass.dispose(),this.sourceOriginal.dispose(),this.pipTarget.dispose())}_captureMaterial(e,t){if(!e)return e;let n=t?this.bloomMaterials:this.depthMaterials,i=n.get(e);return i||(i=e.clone(),t||(i.colorWrite=!1,i.depthWrite=!0,i.depthTest=!0),n.set(e,i)),t&&e.color&&i.color&&(i.color.copy(e.color).multiplyScalar(Dn.bloomCaptureGain),typeof e.opacity=="number"&&(i.opacity=Math.min(1,e.opacity*Dn.bloomCaptureGain))),i}resize(e,t){this.width=e,this.height=t;let n=this.renderer.getPixelRatio(),i=Math.max(1,Math.round(e*n)),s=Math.max(1,Math.round(t*n));this.composer.setSize(i,s),this.sourceComposer.setSize(i,s),this.sourceOriginal.setSize(i,s),this.pipTarget.setSize(i,s),this.bloomPass.setSize(i,s),this.fxaaPass.uniforms.resolution.value.set(1/i,1/s)}_renderBloom(){let e=this.camera.layers.mask,t=this.scene.background,n=[];this.scene.traverse(s=>{if(!s.material)return;let o=s.material;n.push([s,o]);let a=s.layers.isEnabled(Js);s.material=Array.isArray(o)?o.map(l=>this._captureMaterial(l,a)):this._captureMaterial(o,a)}),this.camera.layers.mask=e,this.scene.background=null;try{this.sourceComposer.render()}finally{this.camera.layers.mask=e,this.scene.background=t;for(let[s,o]of n)s.material=o}let i=this.sourceComposer.readBuffer;this.copyPass.render(this.renderer,this.sourceOriginal,i,0,!1),this.bloomPass.render(this.renderer,this.sourceOriginal,i,0,!1),this.renderer.setRenderTarget(null),this.mergePass.uniforms.tBloom.value=i.texture,this.mergePass.uniforms.tBloomSource.value=this.sourceOriginal.texture,this.mergePass.uniforms.bloomStrength.value=1}_renderPip(e,t){let n=this.renderer,i=n.getRenderTarget(),s=n.getViewport(new Xe),o=n.getScissor(new Xe),a=n.getScissorTest(),l=n.getClearColor(new ce),c=n.getClearAlpha(),h=this.scene.background,u=e==null?void 0:e.aspect,f=n.autoClear,d=n.autoClearColor,g=n.autoClearDepth,m=n.autoClearStencil,p=this.pipTarget;try{if(p.viewport.set(0,0,p.width,p.height),p.scissor.set(0,0,p.width,p.height),p.scissorTest=!1,n.setRenderTarget(p),n.setClearColor(0,0),n.clear(!0,!0,!0),!e||!t||t.w<=8||t.h<=8)return;let y=p.width/this.width,_=p.height/this.height,x=Math.round(t.x*y),v=Math.round((this.height-t.y-t.h)*_),M=Math.round(t.w*y),R=Math.round(t.h*_);e.aspect=t.w/t.h,e.updateProjectionMatrix(),this.scene.background=null,p.scissor.set(x,v,M,R),p.viewport.set(x,v,M,R),p.scissorTest=!0,n.setRenderTarget(p),n.autoClear=n.autoClearColor=n.autoClearDepth=n.autoClearStencil=!0,n.render(this.scene,e)}finally{this.scene.background=h,e&&(e.aspect=u,e.updateProjectionMatrix()),n.autoClear=f,n.autoClearColor=d,n.autoClearDepth=g,n.autoClearStencil=m,p.viewport.set(0,0,p.width,p.height),p.scissor.set(0,0,p.width,p.height),p.scissorTest=!1,n.setRenderTarget(i),n.setViewport(s),n.setScissor(o),n.setScissorTest(a),n.setClearColor(l,c)}}render(e,t){this.quality==="high"?this._renderBloom():this.mergePass.uniforms.bloomStrength.value=0,this._renderPip(e,t),this.renderer.setRenderTarget(null),this.composer.render()}};var Yf=new Set(["Hips","Spine","Spine1","Spine2"]),O_=new Set([...Yf,"LeftShoulder","RightShoulder","Neck"]),F_=new Set([...Yf,"Neck","Head","LeftUpLeg","RightUpLeg","LeftLeg","RightLeg","LeftFoot","RightFoot","LeftToeBase","RightToeBase"]),Xf=["getX","getY","getZ","getW"],Ze=48,Nn=14;function Kf(r){return r.replace(/^mixamorig:?/,"").replace(/^Chest$/,"Spine1").replace(/^UpperChest$/,"Spine2").replace(/^Left_Shoulder$/,"LeftShoulder").replace(/^Right_Shoulder$/,"RightShoulder").replace(/^Left_UpperArm$/,"LeftArm").replace(/^Right_UpperArm$/,"RightArm").replace(/^Left_LowerArm$/,"LeftForeArm").replace(/^Right_LowerArm$/,"RightForeArm").replace(/^Left_Hand$/,"LeftHand").replace(/^Right_Hand$/,"RightHand").replace(/^Left_UpperLeg$/,"LeftUpLeg").replace(/^Right_UpperLeg$/,"RightUpLeg").replace(/^Left_LowerLeg$/,"LeftLeg").replace(/^Right_LowerLeg$/,"RightLeg").replace(/^Left_Foot$/,"LeftFoot").replace(/^Right_Foot$/,"RightFoot").replace(/^Left_Toes$/,"LeftToeBase").replace(/^Right_Toes$/,"RightToeBase")}function k_(r,e){e.updateMatrixWorld(!0);let t=new xe().copy(e.matrixWorld).invert(),n=new xe().multiplyMatrices(t,r.bindMatrix),i=new Map,s=new xe,o=new xe,a=1/0,l=-1/0;for(let h=0;h<r.skeleton.bones.length;h++){let u=r.skeleton.bones[h],f=Kf(u.name);if(i.has(f))continue;o.copy(r.skeleton.boneInverses[h]).invert(),s.multiplyMatrices(n,o);let d=new S().setFromMatrixPosition(s);i.set(f,d),F_.has(f)&&(a=Math.min(a,d.y),l=Math.max(l,d.y))}let c=l-a;return{bindToRoot:n,bonePositions:i,bodyHeight:c}}function B_(r,e){let t=r.geometry,n=t.getAttribute("position"),i=t.getAttribute("skinIndex"),s=t.getAttribute("skinWeight");if(!e||!n||!i||!s||!r.skeleton)return null;let o=k_(r,e),a=r.skeleton.bones.map(U=>Kf(U.name)),l=o.bonePositions.get("Hips"),c=o.bonePositions.get("Neck"),h=["Hips","Spine","Spine1","Spine2","Neck"].map(U=>o.bonePositions.get(U)).filter(Boolean),u=c&&l?c.y-l.y:0;if(h.length<4||!(u>1e-5))return null;let f=["LeftShoulder","RightShoulder"].map(U=>o.bonePositions.get(U)).filter(Boolean),d=f.length===2?Math.hypot(f[0].x-f[1].x,f[0].z-f[1].z)*.5:u*.22,g=Math.max(d*1.8,u*.5),m=Math.max(d*2.7,u*1.02),p=l.y+u*.1,y=c.y-u*.025;if(!(y>p))return null;let _=h.sort((U,Z)=>U.y-Z.y),x=(U,Z=new S)=>{let O=_.findIndex(pe=>pe.y>=U);if(O<=0)return Z.copy(_[O<0?_.length-1:0]).setY(U);let te=_[O-1],ae=_[O],ue=ae.y-te.y;return Z.copy(te).lerp(ae,ue>1e-8?Ht.clamp((U-te.y)/ue,0,1):0).setY(U)},v=new Array(n.count),M=new Array(n.count),R=[],P=new Uint8Array(n.count),w=new S,T=new S,L=l.y-u*.12,q=c.y+u*.03;for(let U=0;U<n.count;U++){w.fromBufferAttribute(n,U).applyMatrix4(o.bindToRoot),v[U]=w.clone();let Z=[],O=0,te=0;for(let ae=0;ae<i.itemSize;ae++){let ue=s[Xf[ae]](U);if(ue<=1e-5)continue;let pe=i[Xf[ae]](U),we=a[pe];O_.has(we)?(O+=ue,Z.push([pe,ue])):te+=ue}M[U]=Z,!(O<.6||te>.4||w.y<L||w.y>q)&&(x(w.y,T),!(Math.hypot(w.x-T.x,w.z-T.z)>g*1.8)&&(R.push(U),P[U]=1))}let z=t.getIndex(),N=z?z.count:n.count,I=[];for(let U=0;U+2<N;U+=3){let Z=[0,1,2].map(te=>z?z.getX(U+te):U+te);if(!Z.every(te=>P[te]))continue;let O=Z.map(te=>v[te]);I.push({points:O,minY:Math.min(...O.map(te=>te.y)),maxY:Math.max(...O.map(te=>te.y))})}if(!R.length)return null;let H=32,k=(q-L)/H,V=Array.from({length:H},()=>[]);for(let U of I){let Z=Ht.clamp(Math.floor((U.minY-u*.08-L)/k),0,H-1),O=Ht.clamp(Math.floor((U.maxY+u*.08-L)/k),0,H-1);for(let te=Z;te<=O;te++)V[te].push(U)}let F=Math.max(u*.08,1e-4),X=new Map,$=(U,Z,O)=>`${U},${Z},${O}`;for(let U of R){let Z=v[U],O=$(Math.floor(Z.x/F),Math.floor(Z.y/F),Math.floor(Z.z/F)),te=X.get(O)||[];te.push(U),X.set(O,te)}let se=[];for(let U of R){let Z=v[U];x(Z.y,T);let O=Math.atan2(Z.x-T.x,Z.z-T.z);se.push({y:Z.y,angle:O,radius:Math.hypot(Z.x-T.x,Z.z-T.z)})}let W=f.length?f.reduce((U,Z)=>U+Z.y,0)/f.length:l.y+u*.72;return{frame:o,rootPositions:v,vertexWeights:M,torsoVertices:R,triangles:I,centerAt:x,hips:l,neck:c,trunkLength:u,lowerY:p,upperY:y,shoulderY:W,radiusLimit:m,fallbackRadius:d||u*.22,lowerLimit:L,binSize:k,triangleBins:V,cellSize:F,spatialBins:X,cellKey:$,surfacePoints:se}}function Ma(r,e){return Math.abs(Math.atan2(Math.sin(r-e),Math.cos(r-e)))}function Zf(r,e,t=1){let n=[{id:-1,distance:1/0},{id:-1,distance:1/0},{id:-1,distance:1/0}],{cellSize:i,cellKey:s}=e,o=Math.floor(r.x/i),a=Math.floor(r.y/i),l=Math.floor(r.z/i),c=Math.ceil(e.radiusLimit/i)+4;for(let h=0;h<=c;h++){for(let u=-h;u<=h;u++)for(let f=-h;f<=h;f++)for(let d=-h;d<=h;d++){if(Math.max(Math.abs(u),Math.abs(f),Math.abs(d))!==h)continue;let g=e.spatialBins.get(s(o+u,a+f,l+d));if(g)for(let m of g){let p=e.rootPositions[m],y=p.x-r.x,_=p.y-r.y,x=p.z-r.z,v=y*y+_*_*t+x*x;if(v>=n[2].distance)continue;let M=2;for(;M>0&&v<n[M-1].distance;)n[M]=n[M-1],M--;n[M]={id:m,distance:v}}}if(n[2].id>=0&&n[2].distance<(h*i)**2)break}return n}function z_(r,e,t,{points:n}){let i=n[0],s=n[1],o=n[2],a=s.x-i.x,l=s.y-i.y,c=s.z-i.z,h=o.x-i.x,u=o.y-i.y,f=o.z-i.z,d=-t*u,g=t*h-e*f,m=e*u,p=a*d+l*g+c*m;if(Math.abs(p)<1e-9)return 1/0;let y=1/p,_=r.x-i.x,x=r.y-i.y,v=r.z-i.z,M=(_*d+x*g+v*m)*y;if(M<-1e-6||M>1.000001)return 1/0;let R=x*c-v*l,P=v*a-_*c,w=_*l-x*a,T=(e*R+t*w)*y;if(T<-1e-6||M+T>1.000001)return 1/0;let L=(h*R+u*P+f*w)*y;return L>1e-6?L:1/0}function nh(r,e){if(!r.length)return NaN;r.sort((s,o)=>s-o);let t=(r.length-1)*e,n=Math.floor(t),i=Math.ceil(t);return r[n]+(r[i]-r[n])*(t-n)}function U_(r,e,t){let n=[];for(let i of t.surfacePoints)Math.abs(i.y-r)>t.trunkLength*.04||Ma(e,i.angle)>.16||n.push(i.radius);return nh(n,.85)}function H_(r,e){let{lowerY:t,upperY:n,shoulderY:i,trunkLength:s}=e,o=(h,u)=>h>=u?0:(1+Math.cos(Math.PI*h/u))*.5,a=Math.max(o(Ma(r,Math.PI/2),.48),o(Ma(r,-Math.PI/2),.48)),l=o(Ma(r,0),.62),c=Math.max(t+s*.2,i-s*.055);return n-Math.max(0,n-c)*a-s*.095*l}function V_(r,e,t,n,i){let s=Math.sin(e),o=Math.cos(e),a=r.clone().setY(t),l=[],c=n.triangleBins[Ht.clamp(Math.floor((t-n.lowerLimit)/n.binSize),0,n.triangleBins.length-1)];for(let f of c){if(t<f.minY-n.trunkLength*.08||t>f.maxY+n.trunkLength*.08)continue;let d=z_(a,s,o,f);Number.isFinite(d)&&l.push(d)}let h=U_(t,e,n);if(Number.isFinite(h)||(h=nh(l,.85)),!Number.isFinite(h)||h>n.radiusLimit){let f=Zf(a,n,2.5)[0],d=f.id>=0?n.rootPositions[f.id]:null;h=d?Math.hypot(d.x-r.x,d.z-r.z):n.fallbackRadius}let u=n.trunkLength*.035*Math.max(0,1-Math.abs(t-n.shoulderY)/(n.trunkLength*.2));return Ht.clamp(h*1.07+i+u,n.trunkLength*.025,n.radiusLimit)}function G_(r){let e=r;for(let t=0;t<3;t++){let n=new Float32Array(e.length);for(let i=0;i<Nn;i++)for(let s=0;s<Ze;s++){let o=i*Ze+s,a=i*Ze+(s+Ze-1)%Ze,l=i*Ze+(s+1)%Ze,c=Math.max(0,i-1)*Ze+s,h=Math.min(Nn-1,i+1)*Ze+s;n[o]=e[o]*.4+(e[a]+e[l]+e[c]+e[h])*.15}e=n}return e}function W_(r,e){let t=Zf(r,e),n=new Map,i=0;for(let a of t){if(a.id<0)continue;let l=1/(Math.sqrt(a.distance)+e.trunkLength*.005);i+=l;for(let[c,h]of e.vertexWeights[a.id])n.set(c,(n.get(c)||0)+l*h)}let s=[...n].map(([a,l])=>[a,l/Math.max(i,1e-8)]).sort((a,l)=>l[1]-a[1]).slice(0,4),o=s.reduce((a,l)=>a+l[1],0)||1;return{indices:s.map(([a])=>a),weights:s.map(([,a])=>a/o)}}function q_(r,e,{gap:t}){let n=Ze*Nn,i=new Float32Array(n*3),s=new Uint16Array(n*4),o=new Float32Array(n*4),a=new Float32Array(n*2),l=new Float32Array(n),c=new Float32Array(Ze),h=new Float32Array(n),u=e.frame.bindToRoot.clone().invert(),f=new S,d=new S;for(let M=0;M<Ze;M++)c[M]=Math.PI*2*(M/Ze-.25);for(let M=0;M<Nn;M++)for(let R=0;R<Ze;R++){let P=M*Ze+R,w=c[R],T=H_(w,e),L=M/(Nn-1),q=e.lowerY+(T-e.lowerY)*L;e.centerAt(q,f),h[P]=q,l[P]=V_(f,w,q,e,t)}let g=G_(l),m=new Float32Array(n),p=e.trunkLength*.025,y=e.radiusLimit;for(let M=0;M<Nn;M++){let R=Array.from({length:Ze},(T,L)=>{let q=M*Ze+L;return Ht.clamp(Math.max(g[q],l[q]),p,y)}),P=nh(R.slice(),.5),w=Math.min(y,P*1.2);for(let T=0;T<Ze;T++){let L=M*Ze+T,q=c[T],z=m[L]=Math.min(R[T],w);e.centerAt(h[L],f),d.set(f.x+Math.sin(q)*z,h[L],f.z+Math.cos(q)*z),d.applyMatrix4(u),i.set(d.toArray(),L*3);let N=W_(new S(f.x+Math.sin(q)*z,h[L],f.z+Math.cos(q)*z),e);for(let I=0;I<N.indices.length;I++)s[L*4+I]=N.indices[I],o[L*4+I]=N.weights[I];a[L*2]=T/Ze,a[L*2+1]=M/(Nn-1)}}let _=new Uint16Array((Nn-1)*Ze*6),x=0;for(let M=0;M<Nn-1;M++)for(let R=0;R<Ze;R++){let P=(R+1)%Ze,w=M*Ze+R,T=M*Ze+P,L=(M+1)*Ze+P,q=(M+1)*Ze+R;_.set([w,T,L,w,L,q],x),x+=6}let v=new Qe;return v.setAttribute("position",new Ye(i,3)),v.setAttribute("skinIndex",new Ye(s,4)),v.setAttribute("skinWeight",new Ye(o,4)),v.setAttribute("uv",new Ye(a,2)),v.setIndex(new Ye(_,1)),v.computeVertexNormals(),v.computeBoundingBox(),v.computeBoundingSphere(),v.userData.vestVertexCount=n,v.userData.vestSegmentCount=Ze,v.userData.vestRingCount=Nn,v.userData.vestRadiusRange=[Math.min(...m),Math.max(...m)],v.userData.vestTrunkLength=e.trunkLength,v.userData.vestRadiusLimit=e.radiusLimit,v.userData.vestSourceUUID=r.uuid,v.userData.vestSourcePointCount=e.surfacePoints.length,v.userData.vestFrontCenterU=.25,v.userData.vestBackCenterU=.75,v}function X_(r,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d"),i="#"+new ce(r).getHexString();n.fillStyle=i,n.fillRect(0,0,t.width,t.height),n.fillStyle="#fff",n.fillRect(0,0,t.width,12),n.fillRect(0,t.height-12,t.width,12),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";let s=(a,l,c=t.width*.18)=>{let h=String(e),u=t.width*a,f=t.height*.52,d=a===.25;n.font=`900 ${l}px system-ui, sans-serif`;let g=1;if(d){let p=n.measureText(h),y=p.actualBoundingBoxAscent+p.actualBoundingBoxDescent,_=t.height*.35;l=y>0?l*_/y:_/.75,n.font=`900 ${l}px system-ui, sans-serif`,g=Math.min(1,c/Math.max(n.measureText(h).width,1))}n.lineWidth=Math.max(4,l*.12);let m=p=>{d&&g<1?(n.save(),n.translate(u,f),n.scale(g,1),n[p](h,0,0),n.restore()):n[p](h,u,f,d?void 0:c)};n.strokeStyle="#172338",m("strokeText"),n.fillStyle="#fff",m("fillText")};s(.25,100,t.width*.25*.6),s(.75,120);let o=new Et(t);return o.encoding=Ee,o.anisotropy=8,o}function Y_(r,e){return new $t({color:16777215,map:X_(r,e),metalness:0,roughness:.92,side:Ft,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}function Jf(r,{color:e,number:t,offsetRatio:n=.007}={}){let i=null,s=null;if(r.traverse(l=>{if(!l.isSkinnedMesh||l.name.startsWith("TrainingVest-")||!l.geometry.getAttribute("skinIndex")||!l.geometry.getAttribute("skinWeight"))return;let c=B_(l,r);c&&c.torsoVertices.length>((s==null?void 0:s.torsoVertices.length)||0)&&(i=l,s=c)}),!i||!s)return null;let o=q_(i,s,{gap:s.trunkLength*n}),a=new yi(o,Y_(e,t));return a.name=`TrainingVest-${t}`,a.position.copy(i.position),a.quaternion.copy(i.quaternion),a.scale.copy(i.scale),a.matrix.copy(i.matrix),a.matrixAutoUpdate=i.matrixAutoUpdate,a.frustumCulled=!1,a.castShadow=!0,a.receiveShadow=!0,i.parent.add(a),a.bind(i.skeleton,i.bindMatrix),a}var K_=r=>Math.max(0,Math.min(1,r));function jf(r,e,t=Math.random){if(r===e)return{start:.5,end:1.8+.05};let n=.9+K_(t())*.4;return{start:n,end:n+.55}}function $f(r,e,t,n){return r===e&&t>=n.start&&t<=n.end}function ih(r,e=!1){return e?"normal":!Number.isFinite(r)||r<0||r>1?"bad":r>=.425&&r<=.575?"perfect":r>=.2&&r<=.8?"normal":"bad"}function Qf(r,e){return e==="bad"?0:(r?3:2)+(e==="perfect"?1:0)}function ed(r,e,t,n,i=1.8){return r>=n.start&&r<=n.end?t:r>=i?e:null}function sh(r,e=Math.random){return r<.425||r>.55?null:e()<.5?"perfect":"wait"}var Z_=r=>r*r*(3-2*r);function td(){return{weight:0,from:0,target:0,elapsed:0,duration:0}}function nd(r,e,t,n,i=!1){if(!n)return r.weight=r.from=r.target=r.elapsed=r.duration=0,0;let s=i||e==="away"?1:0;if(s!==r.target&&(r.from=r.weight,r.target=s,r.elapsed=0,r.duration=s?.6:.15),r.duration){r.elapsed=Math.min(r.duration,r.elapsed+Math.max(0,t));let o=Z_(r.elapsed/r.duration);r.weight=r.from+(r.target-r.from)*o,r.elapsed>=r.duration&&(r.weight=r.target)}return r.weight}var Sa={position:[-.65,.95,3.3],target:[-.65,1.36,-2.1],fov:33.4},Ki=[[-.7,0,-2.15],[0,0,-1.3],[1.05,0,-2.15]],id=[2.8,0,-4.65];var Ei=[-4.6,0,4.6],He=new S(0,3,-11.6),Zi=.23,an=Math.PI*2,ud=r=>r<0?0:r>1?1:r*r*(3-2*r),rd=new ma,J_=th(typeof location=="undefined"?"":location.search);async function fd(r){let e=window.FCP_GLB&&window.FCP_GLB[r],t;if(e){let i=atob(e),s=new Uint8Array(i.length);for(let o=0;o<i.length;o++)s[o]=i.charCodeAt(o);t=await new Promise((o,a)=>rd.parse(s.buffer,"",o,a))}else t=await rd.loadAsync("assets/"+r+".glb");let n=Vf(t.scene);return t.scene.traverse(i=>{if(i.isMesh)for(let s of[].concat(i.material))"metalness"in s&&(s.metalness=0,s.roughness=.85)}),{scene:t.scene,R:n}}function j_(r,e=J_){var n;if((n=r.look)!=null&&n.has(e))return r.look.get(e);let t=new Map;return r.scene.traverse(i=>{if(i.isMesh)for(let s of[].concat(i.material)){if(t.has(s))continue;let o=s.clone();o.map&&(o.map.anisotropy=8,o.map.needsUpdate=!0),"envMapIntensity"in o&&(o.envMapIntensity=0),"metalness"in o&&(o.metalness=0,o.roughness=1),o.onBeforeCompile=a=>{a.uniforms.fcpRim={value:new ce(13625087)},a.uniforms.fcpGrade={value:e?1:0};let l=Le.map_fragment.replace("texture2D( map, vUv )","texture2D( map, vUv, 1.4 )");a.fragmentShader=(`uniform vec3 fcpRim;uniform float fcpGrade;
`+a.fragmentShader).replace("#include <map_fragment>",l+`
float fcpLuma=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(fcpLuma),diffuseColor.rgb,1.3),fcpGrade);`),a.fragmentShader=a.fragmentShader.replace("#include <output_fragment>",`float fr=1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.);outgoingLight+=fcpRim*pow(fr,3.)*.3;
#include <output_fragment>`)},o.customProgramCacheKey=()=>"fcp-char-uniforms",t.set(s,o)}}),r.look||(r.look=new Map),r.look.set(e,t),t}function $_(r){let e=new Ke({color:1448750,side:wt});return e.onBeforeCompile=t=>{t.uniforms.fcpOl={value:r},t.vertexShader=`uniform float fcpOl;
`+t.vertexShader.replace("#include <project_vertex>",`{vec4 fcpMv=modelViewMatrix*vec4(transformed,1.0);float fcpK=clamp(-fcpMv.z/7.0,0.3,1.0);transformed+=normalize(objectNormal)*fcpOl*fcpK;}
#include <project_vertex>`)},e.customProgramCacheKey=()=>"fcp-ol-uniform",e}var Q_=["Index","Middle","Ring","Pinky"],ev={1:"Proximal",2:"Intermediate",3:"Distal"},tv=[0,.45,.62,.45],js={Left:{innocent:[[.52,-.15,-.84],[-.2,.08,-.98]]},Right:{innocent:[[-.52,-.15,-.84],[.2,.08,-.98]]}},rh={4:{torso:[[0,.985,.17],[0,1,0]],head:[[0,.61,0],[-Math.PI/9,0,0]],arms:{Left:{sneak:[[.62,.48,.62],[.58,.55,.6]],innocent:js.Left.innocent},Right:{sneak:[[-.62,.48,.62],[-.58,.55,.6]],innocent:js.Right.innocent}}},7:{torso:[[-.342,.94,0],[0,1,0]],head:[[-.02,.3,0],[-Math.PI/9,0,0]],arms:{Left:{sneak:[[.55,.78,.3],[-.62,.72,.26]],innocent:js.Left.innocent},Right:{sneak:[[-.82,-.25,.51],[.3,-.84,.45]],innocent:js.Right.innocent}}},11:{torso:[[-.38,.906,-.18],[0,1,0]],head:[[-.02,.32,0],[-Math.PI/9,0,0]],arms:{Left:{sneak:[[.88,.12,-.46],[.92,.1,-.37]],innocent:js.Left.innocent},Right:{innocent:js.Right.innocent}},finger:{side:"Left",direction:[.72,.1,-.69]}}};function jr(r,e){let t=r.proto.R.bones[e];return t?r.model.getObjectByName(t.name):null}function nv(r,e){let t=(n,i)=>[jr(r,n),jr(r,i)];return{actor:r,number:e,pose:rh[e],torso:t("Spine2","Neck"),head:jr(r,"Head"),arms:{Left:t("LeftArm","LeftForeArm").concat([jr(r,"LeftHand")]),Right:t("RightArm","RightForeArm").concat([jr(r,"RightHand")])},fingers:r.hands,headOffset:new Re,headSneak:new Re().setFromEuler(new mi(...rh[e].head[0])),headInnocent:new Re().setFromEuler(new mi(...rh[e].head[1])),direction:new S,current:[new S,new S],target:[new S,new S],blend:new Re,blendStep:new Re}}function iv(r,e){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.lineJoin="round",n.lineCap="round",e==="sweat"?(n.fillStyle="#54c8ff",n.strokeStyle="#172033",n.lineWidth=9,n.beginPath(),n.moveTo(64,10),n.bezierCurveTo(51,35,25,61,25,82),n.bezierCurveTo(25,105,42,119,64,119),n.bezierCurveTo(86,119,103,105,103,82),n.bezierCurveTo(103,61,77,35,64,10),n.closePath(),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,.75)",n.beginPath(),n.ellipse(48,76,8,15,.3,0,an),n.fill()):(n.font="900 112px system-ui,sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=9,n.strokeStyle="#172033",n.strokeText("\u266A",64,67),n.fillStyle="#ffe16a",n.fillText("\u266A",64,67));let i=new Et(t);i.encoding=Ee;let s=new xi(new Qn({map:i,transparent:!0,depthTest:!1,depthWrite:!1}));return s.position.set(0,r.height+.28,0),s.scale.set(.54,.54,1),s.renderOrder=10,s.visible=!1,r.root.add(s),s}var sv=new S,rv=new S,od=new S,uh=new S,fh=new S,Ta=new Re,Ea=new Re,Qs=new Re,oh=new S,$r=new S(0,1,0);function bn(r,e,t,n=1){r.getWorldPosition(uh),e.getWorldPosition(fh),Ta.setFromUnitVectors(fh.sub(uh).normalize(),t),r.getWorldQuaternion(Ea).premultiply(Ta),r.parent.getWorldQuaternion(Qs).invert(),Qs.multiply(Ea),n>=1?r.quaternion.copy(Qs):r.quaternion.slerp(Qs,n),r.updateMatrixWorld(!0)}var ov=[["LeftArm","LeftForeArm","LeftHand",new S(.22,.8,.55),new S(-.06,.92,.38)],["RightArm","RightForeArm","RightHand",new S(-.22,.8,.55),new S(.06,.92,.38)]],Ji=class{constructor(e,{height:t=1.75,color:n=null,ring:i=null,number:s=null,idle:o="ready"}={}){this.proto=e;let a=zf(e.scene),l=t/e.R.height,c=j_(e);a.traverse(p=>{p.isMesh&&(p.material=Array.isArray(p.material)?p.material.map(y=>c.get(y)||y):c.get(p.material)||p.material,p.frustumCulled=!1,p.castShadow=!0)}),s!=null&&Jf(a,{color:n,number:s});let h=new Bt;h.scale.setScalar(l),h.position.y=-e.R.minY*l,h.add(a),h.updateMatrixWorld(!0);let u=new S,f=[];a.traverse(p=>{p.isSkinnedMesh&&f.push(p)});for(let p of f){p.getWorldScale(u);let y=new yi(p.geometry,$_(.014/(u.x||1)));y.frustumCulled=!1,y.position.copy(p.position),y.quaternion.copy(p.quaternion),y.scale.copy(p.scale),p.parent.add(y),y.bind(p.skeleton,p.bindMatrix)}let d={};a.traverse(p=>{p.name&&(d[p.name]=p)});let g=(p,y,_)=>d["mixamorig"+p+"Hand"+y+_]||d["mixamorig:"+p+"Hand"+y+_]||d[p+"_"+y+ev[_]];this.hands=["Left","Right"].map(p=>{let y=a.getObjectByName(e.R.bones[p+"Hand"].name),_=Q_.map(x=>[1,2,3].map(v=>g(p,x,v)));if(!_.every(x=>x.every(Boolean)))return null;for(let x of _)for(let v of x)v.userData.rq=v.quaternion.clone();return{side:p,hand:y,ch:_}}).filter(Boolean),this.curl=1,this.root=new Bt,this.root.add(h);let m=this.shadow=new _e(new qi(.42,20),new Ke({color:0,transparent:!0,opacity:.14,depthWrite:!1}));if(m.rotation.x=-Math.PI/2,m.position.y=.012,this.root.add(m),i){let p=this.groundRing=new _e(new Hr(.46,.58,28),new Ke({color:i,transparent:!0,opacity:.9,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.016,this.root.add(p)}this.height=t,this.model=a,this.arms=ov.map(([p,y,_,x,v])=>[a.getObjectByName(e.R.bones[p].name),a.getObjectByName(e.R.bones[y].name),a.getObjectByName(e.R.bones[_].name),x,v]),this.armsK=0,this.armsT=0,this.passPose=null,this._passChest=new S,this._passTarget=new S,this._passReceiver=new S,this._passForward=new S,this._passSide=new S,this._passShoulder=new S,this._passElbow=new S,this._passWrist=new S,this._passReach=new S,this._passAxis=new S,this._passBend=new S,this._passDown=new S(0,-.35,0),this._passEnd=new S,this._passDir=new S,this._passPalm=new S,this._passAcross=new S,this._passFinger=new S,this._passQuaternion=new Re,this._passWorldQuaternion=new Re,this._passParentQuaternion=new Re,this.mixer=new Wr(a),this.actions={},this.cur=null,this.curName="",this.hand=a.getObjectByName(e.R.bones.RightHand.name),this.pos=this.root.position,this.yaw=0,this.tyaw=0,this.mv=null,this.look=null,this.idle=o,this.loco="jog",this.play(o,{fade:0}),this.mixer.update(Math.random()*2)}play(e,{fade:t=.16,once:n=!1,ts:i=1,force:s=!1}={}){if(this.curName===e&&!n&&!s)return;let o=this.proto.R.clips[e];if(!o)return;let a=this.actions[e]||(this.actions[e]=this.mixer.clipAction(o));a.reset(),a.setLoop(n?_c:vc,1/0),a.clampWhenFinished=n,a.setEffectiveTimeScale(i).setEffectiveWeight(1),this.cur&&this.cur!==a&&t>0?(a.fadeIn(t),this.cur.fadeOut(t)):this.cur&&this.cur!==a&&this.cur.stop(),a.play(),this.cur=a,this.curName=e}moveTo(e,t,n,{face:i=null,loco:s=null,then:o=null}={}){this.mv={x0:this.pos.x,z0:this.pos.z,x1:e,z1:t,t:0,dur:Math.max(.01,n),face:i,then:o},Math.hypot(e-this.pos.x,t-this.pos.z)>.15&&this.play(s||this.loco,{ts:1.15})}faceTo(e){this.look=e}passBallPos(e){return this.root.updateMatrixWorld(!0),this.arms[0][2].getWorldPosition(e),e.add(this.arms[1][2].getWorldPosition(this._passWrist)).multiplyScalar(.5),e.addScaledVector(this._passForward.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),.06),e.y+=.025,e}setPassPose(e,t,n=0){this.passPose={target:e,kind:t,extension:n,targetExtension:n}}setPassExtension(e){this.passPose&&(this.passPose.targetExtension=e)}clearPassPose(){this.passPose=null}applyPassPose(){let e=this.passPose;if(!e)return;let t=this._passForward.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),n=this._passSide.set(Math.cos(this.yaw),0,-Math.sin(this.yaw));this.root.updateMatrixWorld(!0),this.arms[0][0].getWorldPosition(this._passChest),this.arms[1][0].getWorldPosition(this._passReceiver),this._passChest.add(this._passReceiver).multiplyScalar(.5),this._passChest.y-=.1;for(let i=0;i<this.arms.length;i++){if(e.kind==="reach"&&i===0||e.kind==="side"&&i===0)continue;let[s,o,a]=this.arms[i],l=i===0?1:-1;e.kind==="pass"?this._passTarget.copy(this._passChest).addScaledVector(t,.12+e.extension*.34).addScaledVector(n,l*.14):e.kind==="reach"?this._passTarget.copy(e.target):e.kind==="side"?this._passTarget.copy(this._passChest).addScaledVector(t,.12).addScaledVector(n,-.36).add(this._passDown):this._passTarget.copy(this._passChest).addScaledVector(t,.2+e.extension*.1).addScaledVector(n,l*.14),this.aimPassArm(s,o,a,this._passTarget,n,l),e.kind!=="reach"&&this.facePassPalm(this.hands.find(c=>c.side===(i===0?"Left":"Right")),t)}}aimPassArm(e,t,n,i,s,o){let a=this._passShoulder,l=this._passElbow,c=this._passWrist,h=this._passReach;e.getWorldPosition(a),t.getWorldPosition(l),n.getWorldPosition(c);let u=a.distanceTo(l),f=l.distanceTo(c),d=this._passAxis.subVectors(i,a),g=d.length();if(u<1e-4||f<1e-4||g<1e-4){this._passDir.subVectors(i,a).normalize(),bn(e,t,this._passDir,1),t.getWorldPosition(l),this._passDir.subVectors(i,l).normalize(),bn(t,n,this._passDir,1);return}let m=Ht.clamp(g,Math.abs(u-f)+1e-4,u+f-1e-4);d.normalize(),h.copy(a).addScaledVector(d,m);let p=(u*u-f*f+m*m)/(2*m),y=this._passBend.copy(s).multiplyScalar(o).add(this._passDown);y.addScaledVector(d,-y.dot(d)),y.lengthSq()<1e-6&&y.copy(s).addScaledVector(d,-s.dot(d)),y.normalize();let _=Math.sqrt(Math.max(0,u*u-p*p)),x=this._passEnd.copy(a).addScaledVector(d,p).addScaledVector(y,_);this._passDir.subVectors(x,a).normalize(),bn(e,t,this._passDir,1),t.getWorldPosition(l),this._passDir.subVectors(h,l).normalize(),bn(t,n,this._passDir,1)}facePassPalm(e,t){if(!e)return;let n=this._passFinger,i=this._passAcross,s=this._passPalm;e.ch[1][0].getWorldPosition(n),n.sub(e.hand.getWorldPosition(this._passWrist)).normalize(),e.ch[3][0].getWorldPosition(i),i.sub(e.ch[0][0].getWorldPosition(this._passShoulder)).normalize(),e.side==="Right"?s.crossVectors(i,n):s.crossVectors(n,i),!(s.lengthSq()<1e-6)&&(this._passQuaternion.setFromUnitVectors(s.normalize(),t),e.hand.getWorldQuaternion(this._passWorldQuaternion).premultiply(this._passQuaternion),e.hand.parent.getWorldQuaternion(this._passParentQuaternion).invert(),e.hand.quaternion.copy(this._passParentQuaternion.multiply(this._passWorldQuaternion)),e.hand.updateMatrixWorld(!0))}update(e){if(this.mv){let n=this.mv;n.t+=e;let i=ud(n.t/n.dur);this.pos.x=n.x0+(n.x1-n.x0)*i,this.pos.z=n.z0+(n.z1-n.z0)*i;let s=this.passPose&&this.passPose.target,o=s&&s.pos?s.pos:s;o?this.tyaw=Math.atan2(o.x-this.pos.x,o.z-this.pos.z):n.face?this.tyaw=Math.atan2(n.face.x-this.pos.x,n.face.z-this.pos.z):Math.hypot(n.x1-n.x0,n.z1-n.z0)>.15&&(this.tyaw=Math.atan2(n.x1-n.x0,n.z1-n.z0)),n.t>=n.dur&&(this.mv=null,n.then?n.then():this.curName===this.loco&&this.play(this.idle))}else this.look&&(this.tyaw=Math.atan2(this.look.x-this.pos.x,this.look.z-this.pos.z));let t=this.tyaw-this.yaw;if(t=((t+Math.PI)%an+an)%an-Math.PI,this.yaw+=t*Math.min(1,e*10),this.root.rotation.y=this.yaw,this.mixer.update(e),this.armsK+=(this.armsT-this.armsK)*Math.min(1,e*12),this.armsK>.02){this.root.updateMatrixWorld(!0);for(let[n,i,s,o,a]of this.arms)bn(n,i,oh.copy(o).normalize().applyAxisAngle($r,this.yaw),this.armsK),bn(i,s,oh.copy(a).normalize().applyAxisAngle($r,this.yaw),this.armsK)}if(this.passPose){let n=this.passPose;n.extension+=(n.targetExtension-n.extension)*Math.min(1,e*32),this.applyPassPose()}this.curlFingers(this.curl*(1-.65*this.armsK))}curlFingers(e){if(!this.hands.length)return;for(let a of this.hands)for(let l of a.ch)for(let c of l)c.quaternion.copy(c.userData.rq);if(e<=.01)return;this.root.updateMatrixWorld(!0);let t=uh,n=fh,i=oh,s=sv,o=rv;for(let a of this.hands){a.hand.getWorldPosition(t),a.ch[1][0].getWorldPosition(i).sub(t).normalize(),a.ch[3][0].getWorldPosition(n),a.ch[0][0].getWorldPosition(od),n.sub(od).normalize(),a.side==="Right"?s.crossVectors(n,i):s.crossVectors(i,n),o.crossVectors(i,s).normalize();for(let l of a.ch)for(let c=0;c<3;c++){let h=l[c];Ta.setFromAxisAngle(o,tv[c+1]*e),h.getWorldQuaternion(Ea).premultiply(Ta),h.parent.getWorldQuaternion(Qs).invert(),h.quaternion.copy(Qs.multiply(Ea)),h.updateMatrixWorld(!0)}}}slideTo(e,t,n,i){let s=i.x-this.pos.x,o=i.z-this.pos.z,a=Math.hypot(s,o)||1,l=e-this.pos.x,c=t-this.pos.z,h=Math.hypot(l,c)||1,u=(l*o-c*s)/(a*h);this.moveTo(e,t,n,{face:i,loco:Math.abs(u)<.45?"jog":u>0?"slideL":"slideR",then:()=>this.play(this.idle)})}handPos(e){return this.hand.getWorldPosition(e),e}},dh=class{constructor(e){let t=document.createElement("canvas");t.width=128,t.height=64;let n=t.getContext("2d");n.fillStyle="#e8792b",n.fillRect(0,0,128,64),n.strokeStyle="#3a1c08",n.lineWidth=3,n.beginPath(),n.moveTo(0,32),n.lineTo(128,32),n.moveTo(32,0),n.lineTo(32,64),n.moveTo(96,0),n.lineTo(96,64),n.stroke(),n.beginPath(),n.ellipse(64,32,18,32,0,0,an),n.stroke();let i=new Et(t);i.encoding=Ee,this.mesh=new _e(new Xi(Zi,20,14),new Qt({map:i})),this.blob=new _e(new qi(.2,16),new Ke({color:0,transparent:!0,opacity:.3,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.position.y=.014,e.add(this.mesh,this.blob),this.pos=this.mesh.position,this.pos.set(0,Zi,-5),this.mode="free",this.vel=new S,this.owner=null,this.dribble=!1,this.handAttachment=null,this.ph=0,this.onBounce=null,this._v=new S,this._q=new Re,this._offset=new S}hold(e,t){this.mode="held",this.owner=e,this.dribble=t,this.handAttachment=null}attachToHand(e,t=new S){this.hold(e,!1),this.handAttachment={actor:e,offset:t.clone()}}gather(e,t){this.mode="gather",this.owner=e,this.dribble=!1,this.handAttachment=null,this.f={p0:this.pos.clone(),t:0,dur:t}}fly(e,t,n,i){this.mode="fly",this.f={p0:this.pos.clone(),to:e,t:0,dur:t,arc:n,then:i},this.owner=null,this.handAttachment=null}free(e,t,n){this.mode="free",this.owner=null,this.handAttachment=null,this.vel.set(e,t,n)}update(e){var n;let t=this.pos;if(this.mode==="gather"){let i=this.f;i.t+=e;let s=Math.min(1,i.t/i.dur),o=s*s*(3-2*s);t.lerpVectors(i.p0,this.owner.passBallPos(this._v),o),s>=1&&(this.mode="held",this.f=null)}else if(this.mode==="held"){let i=this.owner,s=i.handPos(this._v),o=Math.sin(i.yaw),a=Math.cos(i.yaw);if(((n=this.handAttachment)==null?void 0:n.actor)===i)t.copy(i.hand.getWorldPosition(this._v)),i.hand.getWorldQuaternion(this._q),t.add(this._offset.copy(this.handAttachment.offset).applyQuaternion(this._q));else if(!this.dribble&&i.passPose&&(i.passPose.kind==="pass"||i.passPose.kind==="receive"))t.copy(i.passBallPos(this._v));else if(this.dribble){let l=Math.cos(this.ph);this.ph+=e*7.2;let c=Math.cos(this.ph);l*c<0&&this.onBounce&&this.onBounce();let h=Math.max(Zi+.25,s.y-.05);t.set(s.x+o*.22,Zi+(h-Zi)*(1-Math.abs(c)),s.z+a*.22)}else t.set(s.x+o*.12,s.y+.06,s.z+a*.12)}else if(this.mode==="fly"){let i=this.f;i.t+=e;let s=Math.min(1,i.t/i.dur),o=typeof i.to=="function"?i.to():i.to;t.lerpVectors(i.p0,o,s),t.y+=Math.sin(s*Math.PI)*i.arc,s>=1&&(this.mode="free",this.vel.set(0,0,0),i.then&&i.then())}else this.vel.y-=16*e,t.addScaledVector(this.vel,e),t.y<Zi&&(t.y=Zi,Math.abs(this.vel.y)>1.2&&this.onBounce&&this.onBounce(),this.vel.y=Math.abs(this.vel.y)*.55,this.vel.x*=.8,this.vel.z*=.8,this.vel.y<.6&&(this.vel.y=0)),Math.abs(t.x)>9.5&&(t.x=Math.sign(t.x)*9.5,this.vel.x*=-.4),(t.z>4||t.z<-13.5)&&(t.z=Ht.clamp(t.z,-13.5,4),this.vel.z*=-.4);this.mesh.rotation.x+=e*6,this.blob.position.x=t.x,this.blob.position.z=t.z,this.blob.scale.setScalar(Math.max(.4,1-t.y*.18))}},tr="#2b2730",dd="#faf8f3",av="#c1cfd0";function Aa(r){let e=r;return()=>(e=e*16807%2147483647)/2147483647}function ph(r,e,t,n,i,s=2){r.strokeStyle=i,r.lineCap="round",r.lineJoin="round";for(let o=0;o<s;o++)r.lineWidth=n*(o?.55:1),r.globalAlpha=o?.55:.9,r.beginPath(),e.forEach(([a,l],c)=>{let h=(t()-.5)*n*.9,u=(t()-.5)*n*.9;c?r.lineTo(a+h,l+u):r.moveTo(a+h,l+u)}),r.stroke();r.globalAlpha=1}function ah(r,e,t,n,i,s=40){let o=[];for(let a=0;a<=s;a++){let l=n+(i-n)*a/s;o.push([r+Math.cos(l)*t,e+Math.sin(l)*t])}return o}function er(r,e,t,n,i,s,o,a,l){for(let c=0;c<s;c++){let h=e()*t,u=e()*n,f=o+e()*(a-o),d=r.createRadialGradient(h,u,0,h,u,f);d.addColorStop(0,i[c%i.length]),d.addColorStop(1,"rgba(0,0,0,0)"),r.globalAlpha=l,r.fillStyle=d,r.fillRect(h-f,u-f,f*2,f*2)}r.globalAlpha=1}function mh(r,e,t,n,i,s){for(let o=0;o<i;o++)r.fillStyle=e()<.5?`rgba(60,40,20,${s})`:`rgba(255,255,255,${s*1.4})`,r.fillRect(e()*t,e()*n,1+e()*2,1+e()*2)}function lv(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=Aa(11),i=g=>(g+8)/16*1024,s=g=>(g+14)/16*1024,o=1024/16;t.fillStyle=av,t.fillRect(0,0,1024,1024),er(t,n,1024,1024,["#d5e0e0","#aebfc2","#e8eeec"],40,60,200,.5);let a=i(-7),l=s(-13),c=14*o,h=16*o;t.fillStyle="#e9bf8c",t.fillRect(a,l,c,h),t.save(),t.beginPath(),t.rect(a,l,c,h),t.clip(),er(t,n,1024,1024,["#f2d2a6","#dca874","#efc995","#d49a62"],90,40,160,.35);for(let g=a;g<a+c;g+=o*.45)t.globalAlpha=.18,t.fillStyle=n()<.5?"#b77b45":"#fbe3c0",t.fillRect(g,l,1.5,h);t.globalAlpha=1,t.fillStyle="#ec9a9a",t.fillRect(i(-2.45),s(-13),4.9*o,5.8*o),er(t,n,1024,1024,["#f4b6b0","#e38686"],0,30,60,.4),t.save(),t.beginPath(),t.rect(i(-2.45),s(-13),4.9*o,5.8*o),t.clip(),er(t,n,1024,1024,["#f6c2bc","#de7f7f","#f1a8a4"],60,20,70,.45),t.restore(),t.fillStyle="rgba(255,214,120,.55)",t.beginPath(),t.arc(i(0),s(2),1.8*o,Math.PI,Math.PI*2),t.fill(),mh(t,n,1024,1024,9e3,.05),t.restore();let u=g=>{ph(t,g,n,9,dd,1),ph(t,g,n,3.2,tr,2)},f=10;u([[i(-7)-f,s(-13)],[i(7)+f,s(-13)]]),u([[i(-7),s(-13)-f],[i(-7),s(2)+f]]),u([[i(7),s(-13)-f],[i(7),s(2)+f]]),u([[i(-2.45),s(-13)],[i(-2.45),s(-7.2)+f]]),u([[i(2.45),s(-13)],[i(2.45),s(-7.2)+f]]),u([[i(-2.45)-f,s(-7.2)],[i(2.45)+f,s(-7.2)]]),u(ah(i(0),s(-7.2),1.8*o,0,Math.PI)),u([[i(-6.6),s(-13)],[i(-6.6),s(-10.2)]].concat(ah(i(0),s(-11.6),6.75*o,Math.PI-.21,.21,60)).concat([[i(6.6),s(-10.2)],[i(6.6),s(-13)]])),u(ah(i(0),s(2),1.8*o,Math.PI,Math.PI*2)),t.save(),t.translate(i(0),s(-2.4)),t.rotate(-.02),t.globalAlpha=.22,t.fillStyle=tr,t.font="900 78px system-ui,sans-serif",t.textAlign="center",t.fillText("FULL-COURT PEEK",0,0),t.restore();let d=new Et(e);return d.encoding=Ee,d.anisotropy=8,d}var ad=["#f7d7bf","#d9a06a","#8a5132","#633b2a"],ld=["#211d24","#211d24","#211d24","#3b2b25","#3b2b25","#68432f","#68432f","#d9b26a","#aab4be"],cd=["#ff5a1f","#2f7bff","#f5c400","#e63946","#21c55d","#a855f7","#ff2e63","#2f7bff","#ff5a1f"],lh=256,ch=128,hh=["GO HOME!","PEEK!","D-FENSE","\u2665","SPLASH!","LET'S GO","MVP","OPEN!","\u2605\u2605\u2605"],hd=[0,1,2,4,5];function cv(){let r=document.createElement("canvas");r.width=lh*3,r.height=ch*3;let e=r.getContext("2d"),t=Aa(89);for(let i=0;i<hh.length;i++){let s=i%3*lh,o=Math.floor(i/3)*ch,a=220;e.save(),e.translate(s+lh/2,o+ch/2),e.rotate((t()-.5)*.08),e.fillStyle=dd,e.fillRect(-a/2,-42,a,84),ph(e,[[-a/2-4,-42],[a/2+4,-42],[a/2,42],[-a/2,42],[-a/2,-46]],t,4.4,tr,2),e.fillStyle=i%2?"#2f7bff":"#ff5a1f",e.font="900 64px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineWidth=6,e.strokeStyle=tr,e.strokeText(hh[i],0,3,200),e.fillText(hh[i],0,3,200),e.restore()}e.globalCompositeOperation="source-atop",er(e,t,r.width,r.height,["#fff4dd","#e4d1b3","#faf8f3"],55,10,42,.12),mh(e,t,r.width,r.height,1200,.045),e.globalCompositeOperation="source-over";let n=new Et(r);return n.encoding=Ee,n.anisotropy=4,n}function hv(){let r=document.createElement("canvas");r.width=64,r.height=64;let e=r.getContext("2d");e.fillStyle="#211d24",e.beginPath(),e.arc(21,26,4.4,0,an),e.arc(43,26,4.4,0,an),e.fill(),e.fillStyle="rgba(236,90,110,.7)",e.beginPath(),e.arc(13,39,5,0,an),e.arc(51,39,5,0,an),e.fill();let t=new Et(r);return t.encoding=Ee,t}function uv(){let t=document.createElement("canvas");t.width=2048,t.height=512;let n=t.getContext("2d"),i=Aa(7),s=Aa(37),o=[],a=[],l=n.createLinearGradient(0,0,0,512);l.addColorStop(0,"#3a4660"),l.addColorStop(.5,"#5b6a84"),l.addColorStop(1,"#7d8ba0"),n.fillStyle=l,n.fillRect(0,0,2048,512),er(n,i,2048,512,["#8796ad","#46536d","#9aa7b8"],60,60,220,.35);for(let u=0;u<6;u++){let f=120+u*66,d=.72+u*.07,g=38*d;n.fillStyle=`rgba(30,36,52,${.25+u*.05})`,n.fillRect(0,f+34*d,2048,14*d),n.fillStyle=u%2?"rgba(197,207,218,.22)":"rgba(25,31,47,.2)",n.fillRect(0,f+45*d,2048,6*d),n.fillStyle="rgba(20,25,40,.22)",n.fillRect(0,f+53*d,2048,3*d);for(let m=u%2*g*.5+i()*10;m<2088;m+=g*(.9+i()*.35)){if(i()<.025)continue;let p=f+(i()-.5)*6,y=cd[Math.floor(s()*cd.length)],_=ad[Math.floor(s()*ad.length)],x=s()<.18?null:ld[Math.floor(s()*ld.length)];o.push({x:m,y:p+10.5*d,scale:d,row:u,top:y,skin:_,hair:x,team:y==="#2f7bff"?0:y==="#ff5a1f"?1:2,low:u%2===0,sign:-1,raised:s()<.18,phase:s()*an,speed:.65+s()*.8})}}let c=new Set;for(let[u,f]of hd.entries()){let d=(u+.5)*2048/hd.length,g=-1,m=1/0;for(let p=0;p<o.length;p++){let y=Math.abs(o[p].x-d);!c.has(p)&&y<m&&(g=p,m=y)}g>=0&&(o[g].sign=f,o[g].low=!0,o[g].raised=!0,c.add(g)),a.push({variant:f,fanIndex:g})}o.sort((u,f)=>Number(f.low)-Number(u.low)),mh(n,i,2048,512,14e3,.06);let h=new Et(t);return h.encoding=Ee,h.anisotropy=4,{texture:h,faceTexture:hv(),signTexture:cv(),fans:o,signs:a,width:2048,height:512}}function $s(r,e,t){let n=t==="sign",i=t==="hair",s=n||t==="face",o=new $t({map:n||t==="face"?r:null,color:12369084,roughness:1,metalness:0,envMapIntensity:0,transparent:s,alphaTest:s?.025:0,depthWrite:!s,side:Ft});return o.onBeforeCompile=a=>{if(Object.assign(a.uniforms,{crowdTime:e.time,crowdIdle:e.idle,crowdTeam:e.team,crowdCheer:e.cheer,crowdStrength:e.strength}),a.vertexShader=`attribute float crowdPhase;attribute float crowdSpeed;attribute float crowdTeamId;attribute float crowdRaised;attribute float crowdSide;attribute float crowdVariant;attribute float crowdHasHair;${i?"attribute float crowdDarkHair;varying float vCrowdDarkHair;":""}uniform float crowdTime;uniform float crowdIdle;uniform float crowdTeam;uniform float crowdCheer;uniform float crowdStrength;${n?"varying vec2 vCrowdUv;":""}
`+a.vertexShader,a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float crowdPhaseNow = crowdPhase + crowdTime * crowdSpeed;
      float crowdMatch = 1.0 - step(0.5, abs(crowdTeamId - crowdTeam));
      float crowdMatchedCheer = crowdMatch * crowdCheer * crowdStrength;
      float crowdIdleBob = sin(crowdTime * (5.2 + crowdSpeed) + crowdPhase) * crowdIdle * 0.035;
      float crowdJump = abs(sin(crowdTime * (5.2 + crowdSpeed) + crowdPhase)) * crowdMatchedCheer * 0.9;
      transformed.y += crowdIdleBob + crowdJump;
      transformed.x += sin(crowdPhaseNow * 0.72) * crowdIdle * 0.035;
      ${i?"vCrowdDarkHair = crowdDarkHair;":""}
      ${t==="arms"?`
      float crowdArmRaise = max(crowdRaised, step(0.01, crowdMatchedCheer));
      float crowdArmAngle = crowdSide * (0.65 + crowdArmRaise * 1.7);
      transformed.xy = mat2(cos(crowdArmAngle), sin(crowdArmAngle), -sin(crowdArmAngle), cos(crowdArmAngle)) * transformed.xy;
      `:""}
      ${t==="head"||t==="face"||t==="hair"?`
      float crowdNod = max(0.0, sin(crowdPhaseNow * 0.36 - 1.4)) * 0.11;
      transformed.yz = mat2(cos(crowdNod), sin(crowdNod), -sin(crowdNod), cos(crowdNod)) * transformed.yz;
      `:""}
      ${t==="hair"?"transformed *= crowdHasHair;":""}
      ${n?`
      float crowdSignSway = sin(crowdPhaseNow) * (crowdIdle * 0.16 + crowdMatchedCheer * 0.26);
      transformed.xy = mat2(cos(crowdSignSway), -sin(crowdSignSway), sin(crowdSignSway), cos(crowdSignSway)) * transformed.xy;
      vCrowdUv = vec2((mod(crowdVariant, 3.0) + mix(0.025, 0.975, uv.x)) / 3.0, (2.0 - floor(crowdVariant / 3.0) + mix(0.025, 0.975, uv.y)) / 3.0);
      `:""}`),n){a.fragmentShader=`varying vec2 vCrowdUv;
`+a.fragmentShader;let l=Le.map_fragment.replace("texture2D( map, vUv )","texture2D( map, vCrowdUv )");a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",l)}i&&(a.fragmentShader=`varying float vCrowdDarkHair;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <output_fragment>",`outgoingLight *= mix(1.0, 0.55, vCrowdDarkHair);
#include <output_fragment>`))},o.customProgramCacheKey=()=>`fcp-crowd-r150-${t}`,o}function fv(r,e,t,n="high"){let i=r.fans.some(v=>typeof v.low=="boolean"),s=i?[...r.fans.filter(v=>v.low),...r.fans.filter(v=>!v.low)]:[...r.fans.filter((v,M)=>M%2===0),...r.fans.filter((v,M)=>M%2!==0)],o=i?s.filter(v=>v.low):s.slice(0,Math.ceil(s.length/2)),a=t.flatMap(v=>s.map(M=>({fan:M,wall:v}))),l=a.filter(({fan:v})=>v.sign>=0),c=(v,M)=>{let R={crowdPhase:[],crowdSpeed:[],crowdTeamId:[],crowdRaised:[],crowdSide:[],crowdVariant:[],crowdHasHair:[],crowdDarkHair:[]};for(let{fan:P,side:w=0}of M)R.crowdPhase.push(P.phase),R.crowdSpeed.push(P.speed),R.crowdTeamId.push(P.team),R.crowdRaised.push(P.raised?1:0),R.crowdSide.push(w),R.crowdVariant.push(P.sign>=0?P.sign:0),R.crowdHasHair.push(P.hair?1:0),R.crowdDarkHair.push(P.hair==="#211d24"||P.hair==="#3b2b25"?1:0);for(let[P,w]of Object.entries(R))v.setAttribute(P,new Gi(new Float32Array(w),1))},h=(v,M,R,P,w)=>{c(M,P);let T=new Ns(M,R,P.length);T.name=`crowd-${v}`;let L=new S,q=new S,z=new xe,N=new S(0,1,0),I=new ce,H=new ce,k=new ce;for(let V=0;V<P.length;V++){let{fan:F,wall:X,side:$=0}=P[V],se=new Re().setFromAxisAngle(N,X.ry),W=w(F,$),U=F.scale*1.25;L.set((F.x/r.width-.5)*X.w+(W.x||0)*U,4.5-F.y*9/r.height+W.y*U,W.z*U),L.applyAxisAngle(N,X.ry).add(new S(X.x,4.2,X.z)),q.setScalar(U),z.compose(L,se,q),T.setMatrixAt(V,z),v==="body"||v==="arms"?T.setColorAt(V,I.set(F.top)):v==="head"?T.setColorAt(V,H.set(F.skin)):v==="hair"&&T.setColorAt(V,k.set(F.hair||"#2b2730"))}return T.instanceMatrix.needsUpdate=!0,T.frustumCulled=!1,T.instanceColor&&(T.instanceColor.needsUpdate=!0),T},u=new Xi(1,12,8);u.scale(.25,.3,.18);let f=new Xi(.225,12,8),d=new Xi(1,12,6,0,an,0,Math.PI/2);d.scale(.235,.11,.22),d.translate(0,.13,0);let g=new ta(.065,.23,3,8);g.translate(0,-.115,0);let m=new xn(.38,.32),p=new xn(1.8,.9),y=a.flatMap(v=>[{...v,side:-1},{...v,side:1}]),_={body:h("body",u,$s(null,e,"body"),a,()=>({y:-.08,z:0})),head:h("head",f,$s(null,e,"head"),a,()=>({y:.29,z:.015})),hair:h("hair",d,$s(null,e,"hair"),a,()=>({y:.29,z:.015})),arms:h("arms",g,$s(null,e,"arms"),y,(v,M)=>({y:.015,z:.035+Math.abs(M)*.006,x:M*.16})),face:h("face",m,$s(r.faceTexture,e,"face"),a,()=>({y:.29,z:.25})),signs:h("signs",p,$s(r.signTexture,e,"sign"),l,()=>({y:1.02,z:.055}))},x=l.filter(({fan:v})=>o.includes(v)).length;return _.parts=[_.body,_.head,_.hair,_.arms,_.face,_.signs],_.setQuality=v=>{let M=v==="low",R=(M?o.length:s.length)*t.length,P=M?x:l.length;for(let w of[_.body,_.head,_.hair,_.face])w.count=R;_.arms.count=R*2,_.signs.count=P},_.setQuality(n),_}var Ra=class{constructor(e,t="high"){let n=this.renderer=new pa({canvas:e,antialias:!0,powerPreference:"high-performance"});n.outputEncoding=Ee,n.toneMapping=pn,n.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),n.shadowMap.enabled=!0,n.shadowMap.type=gc;let i=this.scene=new Is;i.background=new ce(3095122),i.fog=new Ko(3095122,30,60);let s=new Ls(n);i.environment=s.fromScene(new ya,.04).texture,s.dispose(),i.add(new aa(16777215,5523516,.7));let o=new Yi(16774894,1.25);o.position.set(-8,12,0),o.target.position.set(0,0,-7),i.add(o,o.target),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-4e-4,o.shadow.normalBias=.03,Object.assign(o.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:2,far:40}),o.shadow.camera.updateProjectionMatrix();let a=new Yi(10470655,.5);a.position.set(3,7,-16),i.add(a),this.cam=new ut(42,16/9,.1,100),this.cam.layers.enable(Js),this.camBase={pos:new S(.4,6.4,6),at:new S(.9,1.3,-7.6),fov:46},this.camPeek={pos:new S(5.9,3.1,-3.6),at:new S(7.9,1.15,-7),fov:36},this.keyartCamera={pos:new S().fromArray(Sa.position),at:new S().fromArray(Sa.target),fov:Sa.fov},this.keyartActive=!1,this.keyartFixed=!1,this.coverPoseState=td(),this.coverBallOffset=new S(0,.04,.12),this.peekK=0,this.shake=0,this._at=new S,this.camMode="wide",this.star=null,this.celA=0,this.camT=0,this.slow=0,this.ts=1,this.dPos=this.camBase.pos.clone(),this.dAt=this.camBase.at.clone(),this.dFov=this.camBase.fov,this._wp=new S,this._wa=new S,this.pipCam=new ut(34,1,.1,60),this.pipCam.position.set(4.4,2.2,-3),this.pipCam.lookAt(7.9,1.5,-7),this.pipRect=null,this.crowdUniforms={time:{value:0},idle:{value:t==="low"?0:1},team:{value:-1},cheer:{value:0},strength:{value:0}},this.crowdCheerLife=0,this.crowdCheerDuration=1.5,this.crowdQuality=t,this.buildCourt(),this.ball=new dh(i),this.us=[],this.them=[],this.actors=[],this.events=[],this.playT=0,this.playing=!1,this.offensePlay=null,this.openLane=-1,this._v=new S,this.post=new wa(n,i,this.cam,t)}buildCourt(){let e=this.scene,t=new _e(new xn(16,16),new Qt({map:lv()}));t.rotation.x=-Math.PI/2,t.position.set(0,0,-6),t.receiveShadow=!0,e.add(t);let n=new _e(new xn(60,50),new Qt({color:11122876}));n.rotation.x=-Math.PI/2,n.position.set(0,-.01,-6),e.add(n);let i=uv(),s=[{w:40,x:0,z:-18,ry:0},{w:30,x:-15,z:-6,ry:Math.PI/2},{w:30,x:15,z:-6,ry:-Math.PI/2}];for(let M of s){let R=new _e(new xn(M.w,9),new Ke({map:i.texture,color:14212582}));R.position.set(M.x,4.2,M.z),R.rotation.y=M.ry,e.add(R)}this.crowdMeshes=fv(i,this.crowdUniforms,s,this.crowdQuality),e.add(...this.crowdMeshes.parts);let o=new Qt({color:16053492}),a=new Qt({color:2764602}),l=new _e(new Ut(1.8,1.1,.06),new Qt({color:16777215,transparent:!0,opacity:.85}));l.position.set(0,3.45,-12.2),e.add(l);let c=new _e(new xn(.62,.46),new Ke({color:14173230,wireframe:!1,transparent:!0,opacity:.55}));c.position.set(0,3.3,-12.16),e.add(c);let h=new _e(new ia(.4,.035,8,24),new Qt({color:15226158}));h.rotation.x=Math.PI/2,h.position.copy(He),e.add(h);let u=new _e(new na(.4,.26,.5,12,3,!0),new Ke({color:16777215,wireframe:!0,transparent:!0,opacity:.7}));u.position.set(He.x,He.y-.26,He.z),e.add(u),this.net=u;let f=new _e(new Ut(.22,3.6,.22),a);f.position.set(0,1.8,-13.3),e.add(f);let d=new _e(new Ut(.16,.16,1.2),a);d.position.set(0,3.5,-12.75),e.add(d);let g=this.boardCanvas=document.createElement("canvas");g.width=2048,g.height=96;let m=this.boardTex=new Et(g);m.encoding=Ee,m.wrapS=Zn,m.repeat.x=.5;let p=new Ke({map:m}),y=(M,R,P,w)=>{let T=new _e(new xn(M,.85),p);T.position.set(R,.5,P),T.rotation.y=w,e.add(T)};y(15,0,-13.75,0),y(15,-7.75,-6.2,Math.PI/2),this.setBoards(["FULL-COURT PEEK"],"#ffffff","#0b1020");let _=60,x=new Qe;x.setAttribute("position",new Ye(new Float32Array(_*3),3)),this.fx=new Fs(x,new Wi({size:.16,color:16777215,transparent:!0,opacity:0,depthWrite:!1})),this.fx.frustumCulled=!1,this.fx.layers.enable(Js),this.fxV=new Float32Array(_*3),this.fxLife=0,e.add(this.fx);let v=new _e(new Ut(.6,.45,5),o);v.position.set(10,.22,-7),e.add(v)}setBoards(e,t,n){let i=this.boardCanvas,s=i.getContext("2d");s.fillStyle=n,s.fillRect(0,0,i.width,i.height),s.fillStyle=t,s.font="900 58px system-ui,sans-serif",s.textBaseline="middle";let o=e.join("   \u25CF   ")+"   \u25CF   ",a=s.measureText(o).width,l=0;for(;l<i.width;)s.fillText(o,l,i.height/2+3),l+=a;this.boardTex.needsUpdate=!0}burst(e){let t=this.fx.geometry.attributes.position,n=this.fxV;for(let s=0;s<t.count;s++){t.setXYZ(s,He.x,He.y-.1,He.z);let o=Math.random()*an,a=1+Math.random()*2.6;n[s*3]=Math.cos(o)*a,n[s*3+1]=1.5+Math.random()*4,n[s*3+2]=Math.sin(o)*a}t.needsUpdate=!0,this.fx.material.color.set(e),this.fxLife=.9;let i=new ce(e).getHex();this.usColor&&i===this.usColor.getHex()?this.crowdCheer("us",1):this.themColor&&i===this.themColor.getHex()&&this.crowdCheer("them",1)}addTeams(e,t,n,i){let s=(h,u,f)=>{let d=h?[3,8,23]:[4,7,11],g=new Ji((h?t:e)[f],{height:1.95,color:new ce(u),ring:u,number:d[f]});return g.team=h,g.number=d[f],this.scene.add(g.root),this.actors.push(g),g};for(let h=0;h<3;h++)this.us.push(s(0,n,h)),this.them.push(s(1,i,h));let o=(h,u,f)=>{let d=document.createElement("canvas");d.width=128,d.height=128;let g=d.getContext("2d"),m="#"+new ce(h).getHexString();g.fillStyle=m,g.strokeStyle=tr,g.lineWidth=6,g.lineJoin="round",g.beginPath(),g.moveTo(20,f?52:40),g.lineTo(108,f?52:40),g.lineTo(64,120),g.closePath(),g.fill(),g.stroke(),u&&(g.fillStyle=m,g.beginPath(),g.roundRect(8,4,112,44,14),g.fill(),g.stroke(),g.fillStyle="#fff",g.font="900 30px system-ui,sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillText(u,64,27));let p=new Et(d);p.encoding=Ee;let y=new xi(new Qn({map:p,depthTest:!1,transparent:!0}));return y.renderOrder=9,y},a=document.createElement("canvas");a.width=256,a.height=96;let l=a.getContext("2d");l.fillStyle="#39d98a",l.strokeStyle=tr,l.lineWidth=7,l.beginPath(),l.roundRect(8,8,240,80,20),l.fill(),l.stroke(),l.fillStyle="#03200f",l.font="900 54px system-ui,sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText("OPEN!",128,49);let c=new Et(a);c.encoding=Ee;for(let h of this.us){let u=h.homeMark=o(n,"HOME",!0);u.position.y=h.height+.55,u.scale.setScalar(.7),h.root.add(u),h.openMark=new xi(new Qn({map:c,depthTest:!1,transparent:!0})),h.openMark.renderOrder=10,h.openMark.position.y=h.height+1.45,h.openMark.scale.set(1.35,.52,1),h.openMark.visible=!1,h.root.add(h.openMark),h.openRing=new _e(new Hr(.58,.78,48),new Ke({color:3791242,transparent:!0,opacity:.8,side:Ft,depthWrite:!1})),h.openRing.rotation.x=-Math.PI/2,h.openRing.position.y=.045,h.openRing.renderOrder=3,h.openRing.visible=!1,h.root.add(h.openRing)}for(let h of this.them){let u=h.teamMark=o(i,"",!1);u.position.y=h.height+.4,u.scale.setScalar(.42),h.root.add(u)}this.coverPoses=this.us.map((h,u)=>{let f=nv(h,[4,7,11][u]);return f.icon=iv(h,u===1?"sweat":"music"),f}),this.formation("us",0),this.ball.hold(this.us[1],!0)}setKeyart(e,t=!1){if(t=e&&t,!(this.keyartActive===e&&this.keyartFixed===t)){this.keyartActive=e,this.keyartFixed=t,Object.assign(this.coverPoseState,{weight:t?1:0,from:t?1:0,target:t?1:0,elapsed:0,duration:0}),this.events.length=0,this.playing=!1,this.offensePlay=null,this.star=null,this.peekK=0,this.setPeek(0),this.slow=0,this.ts=1,this.camMode=e?"keyart":"wide",this.pipRect=null,this.setOpenLane(-1);for(let n of this.actors)n.root.visible=!e||n.team===0,n.shadow&&(n.shadow.visible=!e),n.groundRing&&(n.groundRing.visible=!e),n.homeMark&&(n.homeMark.visible=!e),n.teamMark&&(n.teamMark.visible=!e),n.openMark&&(n.openMark.visible=!1),n.openRing&&(n.openRing.visible=!1);if(!e){this.ball.owner===this.us[1]&&this.ball.hold(this.us[1],!0),this.coverPoses.forEach(n=>{n.icon&&(n.icon.visible=!1)});return}this.us.forEach((n,i)=>{n.pos.fromArray(Ki[i]),n.mv=null,n.faceTo(null),n.yaw=n.tyaw=0,n.armsT=0,n.clearPassPose(),n.idle="ready",n.play(n.idle,{force:!0,fade:.1}),i===1&&n.setPassPose(null,"side",0)}),this.them.forEach(n=>{n.mv=null,n.faceTo(null)}),this.ball.attachToHand(this.us[1],this.coverBallOffset),this.dPos.copy(this.keyartCamera.pos),this.dAt.copy(this.keyartCamera.at),this.dFov=this.keyartCamera.fov,this.cam.position.copy(this.keyartCamera.pos),this.cam.lookAt(this.keyartCamera.at),this.cam.fov=this.keyartCamera.fov,this.cam.updateProjectionMatrix()}}applyCoverPair(e,t,n,i,s,o){if(!(!t||t.length<2)){for(let a=0;a<2;a++){let l=t[a],c=t[a+1];!l||!c||(l.getWorldPosition(o.current[a]),c.getWorldPosition(o.target[a]),o.current[a].sub(o.target[a]).negate().normalize(),n&&n[a]?o.current[a].fromArray(n[a]).normalize():o.current[a].applyAxisAngle($r,-e.yaw))}for(let a=0;a<2;a++){let l=t[a],c=t[a+1];!l||!c||!i||!i[a]||(o.target[a].fromArray(i[a]).normalize(),o.blend.setFromUnitVectors(o.current[a],o.target[a]),o.blendStep.identity().slerp(o.blend,1-s),o.current[a].applyQuaternion(o.blendStep).applyAxisAngle($r,e.yaw),bn(l,c,o.current[a],1))}}}applyCoverPose(e,t){let n=e.actor,i=e.pose;this.applyCoverPair(n,e.torso,[i.torso[0]],[i.torso[1]],t,e);for(let s of["Left","Right"]){let o=i.arms[s];this.applyCoverPair(n,e.arms[s],o.sneak,o.innocent,t,e)}if(e.head&&(e.headOffset.copy(e.headInnocent).slerp(e.headSneak,t),e.head.quaternion.multiply(e.headOffset)),e.icon&&(e.icon.material.opacity=1-t,e.icon.visible=e.icon.material.opacity>.02),i.finger&&t>0){let s=e.fingers.find(o=>o.side===i.finger.side);if(s){e.direction.fromArray(i.finger.direction).normalize().applyAxisAngle($r,n.yaw);for(let o=0;o<2;o++){let a=s.ch[0][o],l=s.ch[0][o+1];bn(a,l,e.direction,t)}}}}resize(e,t){this.renderer.setSize(e,t,!1),this.cam.aspect=e/t,this.W=e,this.H=t,this.post.resize(e,t),this.camZoom=Math.max(1,1.7/(e/t)),this.cam.updateProjectionMatrix()}setQuality(e){var t;this.crowdUniforms.idle.value=e==="low"?0:1,(t=this.crowdMeshes)==null||t.setQuality(e),this.post.setQuality(e)}crowdCheer(e,t=1){let n=e===0||e==="us"||e==="home"||e==="blue"?0:e===1||e==="them"||e==="rivals"||e==="orange"?1:-1,i=Ht.clamp(Number(t)||0,0,1.5);return n<0||i<=0?!1:(this.crowdUniforms.team.value=n,this.crowdUniforms.strength.value=i,this.crowdCheerDuration=i<.6?.9:1.5,this.crowdCheerLife=this.crowdCheerDuration,this.crowdUniforms.cheer.value=1,!0)}updateCrowd(e){this.crowdUniforms.time.value+=e,!(this.crowdCheerLife<=0)&&(this.crowdCheerLife=Math.max(0,this.crowdCheerLife-e),this.crowdUniforms.cheer.value=this.crowdCheerLife/this.crowdCheerDuration,this.crowdCheerLife||(this.crowdUniforms.strength.value=0))}spots(e){return e?[[-5.4,-7.2],[0,-4.6],[5.4,-7.2]]:[[-4.3,-8.6],[0,-6.5],[4.3,-8.6]]}formation(e,t){let n=e==="us"?this.us:this.them,i=e==="us"?this.them:this.us,s=this.spots(!0),o=this.spots(!1);this.events.length=0,this.playing=!1,this.offensePlay=null,this.defenseTiming=null,this.setOpenLane(-1),this.camMode="wide",this.slow=0;for(let l=0;l<3;l++){let c=n[l],h=i[l];c.clearPassPose(),h.clearPassPose(),c.idle=l===1?"dribble":"ready",h.idle="ready",c.armsT=0,h.armsT=0,c.faceTo(He),h.faceTo(c.pos),t>0?(c.moveTo(s[l][0],s[l][1],t*(.75+.25*Math.random())),h.moveTo(o[l][0],o[l][1],t*(.75+.25*Math.random()),{then:()=>h.play("ready")})):(c.pos.set(s[l][0],0,s[l][1]),h.pos.set(o[l][0],0,o[l][1]),c.play(c.idle,{fade:0}),h.play(h.idle,{fade:0}))}let a=n[1];t>0&&this.ball.owner!==a?this.ball.fly(()=>a.handPos(this._v),Math.min(.7,t),1.2,()=>this.ball.hold(a,!0)):this.ball.hold(a,!0)}at(e,t){this.events.push({t:e,fn:t}),this.events.sort((n,i)=>n.t-i.t)}setOpenLane(e){this.openLane=e,this.us.forEach((t,n)=>{let i=n===e;t.openMark&&(t.openMark.visible=i),t.openRing&&(t.openRing.visible=i,t.openRing.scale.setScalar(1),t.openRing.material.opacity=.8)})}laneAtScreen(e,t){if(!this.us.length)return-1;let n=this.renderer.domElement.getBoundingClientRect(),i=new S,s=Math.max(54,n.width*.055),o=-1,a=s;return this.cam.updateMatrixWorld(!0),this.us.forEach((l,c)=>{l.root.getWorldPosition(i),i.y+=l.height*.55,i.project(this.cam);let h=n.left+(i.x+1)*n.width/2,u=n.top+(1-i.y)*n.height/2,f=Math.hypot(e-h,t-u);i.z>=-1&&i.z<=1&&f<a&&(a=f,o=c)}),o}runOffense(e,t,n,i=!1){this.events.length=0,this.playT=0,this.playing=!0,this.offensePlay=null,this.setOpenLane(-1),this.camMode="follow",this.slow=0;for(let h of this.actors)h.clearPassPose();let s=jf(e,t);this.openStart=s.start,this.openEnd=s.end;let o=this.offensePlay={plannedLane:e,openLane:t,window:s,on:n,three:i,stage:"pass",passRequested:!1},a=this.us[t],l=this.them[t],c=Ei[t];this.us.forEach((h,u)=>{h.idle=u===1?"dribble":"ready",h.faceTo(He),u!==1&&h.play("ready")}),this.them.forEach((h,u)=>{h.idle="ready",h.faceTo(this.us[u].pos)}),this.ball.hold(this.us[1],!0),this.at(.2,()=>{this.us.forEach((h,u)=>{u!==1&&u!==e&&h.moveTo(u===1?-2.4:Ei[u]*1.2,u===1?-5.6:-9,1.1,{face:He})}),this.them.forEach((h,u)=>{u!==t&&h.slideTo(this.us[u].pos.x*.9,this.us[u].pos.z-.4,.75,this.us[u].pos)})}),e===t&&e!==1&&this.at(.32,()=>a.moveTo(c*.88,-8.7,.55,{face:He})),this.at(s.start,()=>{o.passRequested||(this.setOpenLane(t),e!==t&&t!==1&&a.moveTo(c*.88,-8.7,.5,{face:He}),l.slideTo(c*1.45,-7.5,.48,a.pos),n("open",t))}),this.at(s.end,()=>{this.setOpenLane(-1),o.passRequested||n("closed",t)}),this.at(1.8,()=>{o.passRequested||this.passOffense(e,1.8)})}passOffense(e,t=this.playT){let n=this.offensePlay;if(!n||n.passRequested||n.stage!=="pass"||e<0||e>2)return!1;n.passRequested=!0,n.stage="travel",this.setOpenLane(-1);let{on:i,three:s,openLane:o,window:a}=n,l=$f(e,o,t,a);if(i("pass",e),!l)return this.runPlay("us",e,!1,(m,p)=>{this.offensePlay=null,this.setOpenLane(-1),i(m,p)},s,"block"),!0;let c=this.us[1],h=this.us[e],u=this.ball,f=this._v,d=this.playT,g=()=>{this.offensePlay===n&&(h.setPassExtension(.38),u.hold(h,!1),n.stage="shoot",i("catch",e),this.at(this.playT+.16,()=>h.clearPassPose()))};return e===1?(this.at(d+.12,g),!0):(this.at(d+.02,()=>{c.faceTo(h.pos),h.faceTo(c.pos),c.setPassPose(h,"pass"),h.setPassPose(c,"receive",1),u.gather(c,.06),this.at(this.playT+.055,()=>c.setPassExtension(1)),this.at(this.playT+.14,()=>{c.setPassExtension(1),c.applyPassPose(),u.pos.copy(c.passBallPos(f)),u.fly(()=>h.passPose?h.passBallPos(f):h.handPos(f),.38,.55,g)}),this.at(this.playT+.26,()=>c.clearPassPose())}),!0)}shootOffense(e,t,n,i=!1){let s=this.offensePlay;if(!s||s.stage!=="shoot")return!1;s.stage="shot",this.setOpenLane(-1);let o=this.us[e],a=this.them[e],l=this.ball,c=Ei[e],h=e!==1,u=new S(He.x,He.y+.3,He.z),f=new S(He.x+(c>=0?.75:-.75),He.y+.05,He.z+.35),d=this.playT,g=i?.8:.68;return this.at(d+.06,()=>{o.clearPassPose(),o.faceTo(He),o.play(h?"jump":"runjump",{once:!0,fade:.08,ts:1.2}),o.armsT=1,i?o.moveTo(c*.95,-7.5,.34,{face:He}):o.moveTo(c*.32,-10,.34,{face:He}),this.camMode="shot",this.slow=.18,l.hold(o,!1)}),this.at(d+.34,()=>{o.armsT=0,l.fly(t?u:f,g,i?2.2:1.15,()=>{t?(l.free(0,-2.5,0),this.netKick=1,this.burst(this.usColor),n("score")):(l.free(h?c*2.2:.8,3.2,2.4),this.shake=.18,n("stop","miss"))})}),this.at(d+.34+g+.24,()=>{(t?this.us:this.them).forEach(m=>{m.armsT=0,m.play(t?"cheer":"defeated",{once:!0})}),(t?this.them:this.us).forEach(m=>{m.armsT=0,m.play(t?"defeated":"ready",{once:!0})}),this.celebrate(t?o:a),this.offensePlay=null}),!0}runPlay(e,t,n,i,s,o,a=!1){let l=e==="us"?this.us:this.them,c=e==="us"?this.them:this.us,h=this.ball,u=l[t],f=l[1],d=c[t],g=Ei[t],m=this._v,p=g>0?1:g<0?-1:Math.random()<.5?1:-1,y=Math.random();this.events.length=0,this.playT=0,this.playing=!0,this.defenseTiming=null,this.camMode="follow";for(let k of this.actors)k.clearPassPose();let _=t!==1,x=s?"three":_?y<.38?"drive":y<.68?"pullup":"cut":y<.5?"drive":"pullup",v=a&&e==="them"&&!n&&!s,M=n||v?"":o||(x==="drive"?_&&Math.random()<.4?"steal":"block":x==="cut"?Math.random()<.6?"steal":"block":Math.random()<.5?"block":"miss"),R=new S(He.x,He.y+.3,He.z),P=k=>{k.look=null,k.armsT=0,k.clearPassPose(),k.play("cheer",{once:!0})},w=k=>{k.look=null,k.armsT=0,k.clearPassPose(),k.play("defeated",{once:!0,ts:1.6})},T=(k,V)=>this.at(k,()=>{(V?l:c).forEach(P),(V?c:l).forEach(w),this.celebrate(V?u:d)}),L=(k,V,F,X,$,se,W=!1)=>this.at(k,()=>{V.idle="ready",V.mv||V.play("ready"),V.faceTo(F.pos),F.faceTo(V.pos),V.setPassPose(F,"pass"),F.setPassPose(W?h.pos:V,W?"reach":"receive",1),h.gather(V,.06);let U=this.playT,Z=.14;this.at(U+.055,()=>V.setPassExtension(1)),this.at(U+Z,()=>{V.passPose&&(V.passPose.extension=1,V.setPassExtension(1),V.applyPassPose()),h.pos.copy(V.passBallPos(m)),h.fly(()=>F.passPose&&F.passPose.kind==="receive"?F.passBallPos(m):F.handPos(m),Math.max(.08,X-Z),$,()=>{let O=F.armsT>.3||F.curName==="jump"||F.curName==="runjump";!W&&!O&&(F.passPose?F.setPassExtension(.38):F.setPassPose(V,"receive",.38),this.at(this.playT+.16,()=>{F.clearPassPose(),!se&&h.owner===F&&h.hold(F,!0)})),se?se():h.hold(F,O||W)})}),this.at(U+.25,()=>V.clearPassPose()),i("pass")}),q=(k,V,F)=>{this.at(k,()=>{this.camMode="shot",this.slow=V>.5?.45:.25}),this.at(k,()=>h.fly(R.clone(),V,F,()=>{h.free(0,-2.5,0),this.netKick=1,this.burst(e==="us"?this.usColor:this.themColor),i("score")})),T(k+V+.45,!0)},z=(k,V)=>{this.at(k-.12,()=>{this.camMode="shot",this.slow=.4}),this.at(k,()=>h.fly(V,.1,.05,()=>{h.free(p*(_?5.5:4),3.5,5),this.shake=.25,i("stop","block")})),T(k+.6,!1)},N=k=>{this.at(k,()=>{d.clearPassPose(),h.hold(d,!0),d.idle="dribble",d.play("dribble"),this.shake=.15,i("stop","steal")}),T(k+.55,!1)},I=(k,V)=>this.at(k,()=>{this.camMode="shot",this.slow=.4,this.defenseTiming={resolve:F=>{this.defenseTiming=null,V(F)}},i("block-window")});for(let k=0;k<3;k++)if(k!==t){let V=l[k],F=k===1?-p*2.4:Ei[k]*1.2,X=k===1?-5.6:-9;this.at(.3,()=>{x==="cut"&&k===1||V.moveTo(F,X,1.3,{face:He}),c[k].slideTo(F*.82,X-1.5,1.4,V.pos)})}let H=k=>{let V=_?1:p>0?0:2;this.at(k,()=>d.slideTo(_?g*-.2:Ei[V]*.8,_?-6.6:-8.2,1,l[V].pos))};if(x==="drive"||x==="cut"){let k=[g*.3,-10],V;if(x==="drive"){let X=_?.5:.15;if(_&&M==="steal"&&!v){this.at(0,()=>d.moveTo((u.pos.x+f.pos.x)/2,(u.pos.z+f.pos.z)/2,.4,{face:f.pos})),L(.12,f,d,.33,.3,()=>{},!0),N(.45);return}_&&L(.05,f,u,.4,.5),this.at(X,()=>{u.idle="ready",u.moveTo(k[0],k[1],1.2,{then:()=>{}})}),V=X+1.08}else{if(this.at(.1,()=>{u.idle="ready",u.moveTo(k[0],k[1],1.05,{then:()=>{}})}),M==="steal"&&!v){this.at(.25,()=>d.moveTo(g*.45,-8.2,.7,{face:f.pos})),L(.75,f,d,.45,1.3,()=>{},!0),N(1.2);return}L(.72,f,u,.45,1.4,()=>h.hold(u,!1)),V=1.08}let F=V+.4;this.at(V,()=>{u.clearPassPose(),u.play("runjump",{once:!0,fade:.08}),h.owner===u&&h.hold(u,!1),u.faceTo(He),u.armsT=1}),this.at(F+.25,()=>{u.armsT=0}),v?(this.at(.12,()=>d.moveTo(g*.22,-10.9,V-.3,{face:u.pos,then:()=>{}})),I(F,X=>this.finishTimedDefense(X,x,u,d,h,p,_,i,T))):n?(H(.12),q(F,.3,.45)):(this.at(.12,()=>d.moveTo(g*.22,-10.9,V-.3,{face:u.pos,then:()=>{}})),this.at(F-.8,()=>{d.play("jump",{once:!0,fade:.1,ts:1.25}),d.armsT=1}),z(F,new S(g*.26,2.9,-10.45)))}else{let k=_?.5:.15,V=x==="three",F=V?[u.pos.x,u.pos.z]:[g*.62,_?-8.9:-7.6];_&&L(.05,f,u,.4,.5),V||this.at(k,()=>{u.idle="ready",u.moveTo(F[0],F[1],.65,{then:()=>{}})});let X=V?k+.05:k+.6,$=X+.6,se=V?.95:.75,W=V?2.6:1.7;this.at(X,()=>{u.clearPassPose(),u.play("jump",{once:!0,fade:.08,ts:1.35}),h.hold(u,!1),u.faceTo(He),u.armsT=1}),this.at($+.3,()=>{u.armsT=0});let U=F[0]*.86,Z=F[1]-1;v?(this.at(.1,()=>d.moveTo(U,Z,X-.05,{face:u.pos,then:()=>{}})),I($,O=>this.finishTimedDefense(O,x,u,d,h,p,_,i,T,{dur:se,arc:W}))):n?(H(.12),q($,se,W)):M==="block"?(this.at(.1,()=>d.moveTo(U,Z,X-.05,{face:u.pos,then:()=>{}})),this.at($-.62,()=>{d.play("jump",{once:!0,fade:.1,ts:1.35}),d.armsT=1}),z($+.06,new S(U,3,Z))):(this.at(.1,()=>d.moveTo(U,Z,X,{face:u.pos,then:()=>{d.play("ready"),d.armsT=1}})),this.at($,()=>{this.camMode="shot",this.slow=.45}),this.at($,()=>h.fly(new S(He.x+p*.4,He.y+.12,He.z+.3),se,W,()=>{h.free(p*3.2,4.2,3.6),this.netKick=.4,i("stop","miss")})),T($+se+.5,!1))}}finishTimedDefense(e,t,n,i,s,o,a,l,c,h={}){let u=this.playT;if(e==="stuffed"){this.at(u,()=>{i.clearPassPose(),i.play("run",{once:!0,fade:.08}),i.moveTo(Ei[1],-11.2,.65,{face:He}),s.hold(i,!0),this.shake=.25,l("stop","stuffed")}),c(u+.65,!1);return}if(e==="foul"){this.at(u,()=>{n.armsT=0,i.armsT=0,s.free(0,2.5,0),this.shake=.18,l("foul")}),c(u+.55,!0);return}let f=t==="drive"?a&&Math.random()<.4?"steal":"block":t==="cut"?Math.random()<.6?"steal":"block":Math.random()<.5?"block":"miss";if(f==="steal")this.at(u,()=>{i.clearPassPose(),s.hold(i,!0),i.idle="dribble",i.play("dribble"),this.shake=.15,l("stop","steal")}),c(u+.55,!1);else if(f==="block")this.at(u,()=>{i.play("jump",{once:!0,fade:.08}),i.armsT=1,s.free(o*(a?5.5:4),3.5,5),this.shake=.25,l("stop","block")}),c(u+.6,!1);else{let{dur:d=.75,arc:g=1.7,spot:m=[Ei[1],-8.9]}=h,p=new S(He.x+(o>0?.75:-.75),He.y+.05,He.z+.35);this.at(u,()=>{this.camMode="shot",s.fly(p,d,g,()=>{s.free(o*3.2,4.2,3.6),this.netKick=.4,l("stop","miss")})}),c(u+d+.5,!1)}}resolveDefenseTiming(e){return this.defenseTiming?(this.defenseTiming.resolve(e),!0):!1}celebrate(e){let t=e.pos,n=this.camBase.pos;this.camMode="celebrate",this.star=e,this.celA=Math.atan2(n.x-t.x,n.z-t.z)+(Math.random()<.5?-.5:.5),e.tyaw=Math.atan2(n.x-t.x,n.z-t.z),this.dPos.set(t.x+Math.sin(this.celA)*3.9,1.5,t.z+Math.cos(this.celA)*3.9),this.dAt.set(t.x,1.3,t.z),this.dFov=38}setPeek(e){this.peekK=e}update(e,t=e,n="away"){var _;if(this.playing)for(this.defenseTiming||(this.playT+=e);this.events.length&&this.events[0].t<=this.playT;)this.events.shift().fn();let i=this.keyartActive&&!this.playing,s=nd(this.coverPoseState,n,t,i,this.keyartFixed);i||this.coverPoses.forEach(x=>{x.icon&&(x.icon.visible=!1)});for(let x of this.actors)x.update(e),i&&x.team===0&&this.applyCoverPose(this.coverPoses[x.number===4?0:x.number===7?1:2],s);if(this.openLane>=0){let x=(_=this.us[this.openLane])==null?void 0:_.openRing;if(x){let v=(Math.sin(this.playT*8)+1)/2;x.scale.setScalar(.92+v*.2),x.material.opacity=.55+v*.4}}if(this.ball.update(e),this.netKick>0&&(this.netKick=Math.max(0,this.netKick-e*2.5),this.net.scale.set(1-this.netKick*.25,1+this.netKick*.5,1-this.netKick*.25)),this.boardTex.offset.x=(this.boardTex.offset.x+t*.03)%1,this.updateCrowd(t),this.fxLife>0){this.fxLife-=e;let x=this.fx.geometry.attributes.position,v=this.fxV;for(let M=0;M<x.count;M++)v[M*3+1]-=9*e,x.setXYZ(M,x.getX(M)+v[M*3]*e,x.getY(M)+v[M*3+1]*e,x.getZ(M)+v[M*3+2]*e);x.needsUpdate=!0,this.fx.material.opacity=Math.max(0,Math.min(1,this.fxLife*2))}this.slow>0&&(this.slow-=t),this.ts=this.slow>0?.4:1,this.camT+=t;let o=this.camBase,a=this.camPeek,l=this.camZoom||1,c=this.cam,h=this.ball.pos,u=this.camMode,f=this._wp,d=this._wa,g=o.fov,m=3.5;if(u==="keyart")f.copy(this.keyartCamera.pos),d.copy(this.keyartCamera.at),g=this.keyartCamera.fov,m=2.5;else if(u==="celebrate"&&this.star){let x=this.star.pos;this.celA+=t*.35,f.set(x.x+Math.sin(this.celA)*3.9,1.5,x.z+Math.cos(this.celA)*3.9),d.set(x.x,1.3,x.z),g=38,m=6}else if(f.set(o.pos.x+Math.sin(this.camT*.5)*.35,o.pos.y*l,o.pos.z+(l-1)*9),d.copy(o.at),u==="follow"||u==="shot"){let x=Ht.clamp((-h.z-4)/8,0,1);f.x+=h.x*.4,f.y-=.9*x,f.z-=2.4*x,d.set(h.x*.65+.3,1.2+h.y*.25,Ht.lerp(o.at.z,h.z,.6)),g=u==="shot"?36:o.fov-2*x,m=u==="shot"?5:4}else d.x+=h.x*.15;let p=1-Math.exp(-t*m);this.dPos.lerp(f,p),this.dAt.lerp(d,p),this.dFov+=(g-this.dFov)*p;let y=ud(this.peekK);c.position.copy(this.dPos).lerp(a.pos,y),this._at.lerpVectors(this.dAt,a.at,y),this.shake>0&&(this.shake=Math.max(0,this.shake-t),c.position.x+=(Math.random()-.5)*this.shake*.5,c.position.y+=(Math.random()-.5)*this.shake*.5),c.lookAt(this._at),c.fov=this.dFov+(a.fov-this.dFov)*y,c.updateProjectionMatrix()}render(){let e=this.renderer,t=this.pipRect;e.setScissorTest(!1),e.setViewport(0,0,this.W,this.H),this.post.render(this.pipCam,t)}};var Qr=(r,e)=>r+Math.random()*(e-r),Pa=new S(7.9,0,-7),Ca=Math.atan2(-7.5,3.5),gh=Math.PI/2,nr=new S(0,1,0),pd=new S,xh={up:new S(-.35,-.8,.45),fore:new S(.12,.3,.95),n:new S(0,.5,-.87)},yh={up:new S(-.45,-.82,-.32),fore:new S(-.18,.05,-.98),n:new S(-.72,.22,-.66)},_h=.8;function vh(r,e=128){let t=document.createElement("canvas");t.width=t.height=e,r(t.getContext("2d"),e);let n=new Et(t);n.encoding=Ee;let i=new xi(new Qn({map:n,depthTest:!1}));return i.renderOrder=10,i}var La=class{constructor(e,t,n){this.world=e;let i=this.actor=new Ji(t,{height:2.4,idle:"direct"});i.pos.copy(Pa),i.yaw=i.tyaw=Ca,e.scene.add(i.root);let s=_=>i.model.getObjectByName(t.R.bones[_].name);this.arm=s("RightArm"),this.fore=s("RightForeArm"),this.hand=s("RightHand"),this.handRig=i.hands.find(_=>_.side==="Right"),this.handRest=this.hand.quaternion.clone(),this.armRest=this.arm.quaternion.clone(),this.foreRest=this.fore.quaternion.clone();let o=document.createElement("canvas");o.width=128,o.height=160;let a=o.getContext("2d");a.fillStyle="#f6efdc",a.fillRect(0,0,128,160),a.strokeStyle="rgba(48,64,94,.35)",a.lineWidth=3,a.strokeRect(14,18,100,124),a.beginPath(),a.arc(64,30,26,0,Math.PI),a.stroke(),a.fillStyle="#d6332a",a.font="900 104px system-ui,sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText("?",64,92);let l=new Et(o);l.encoding=Ee;let c=new Qt({color:9067051}),h=new Qt({color:6044444}),u=this.board=new _e(new Ut(.62,_h,.035),[h,h,h,h,new Ke({map:l}),c]);this.glow=new Bt,this.glow.visible=!1,this.glowMaterial=new Ke({color:3791242,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1});let f=.66,d=_h+.04,g=.009,m=.012,p=[[f,g,m,0,d*.5],[f,g,m,0,-d*.5],[g,d,m,-f*.5,0],[g,d,m,f*.5,0]];for(let[_,x,v,M,R]of p){let P=new _e(new Ut(_,x,v),this.glowMaterial);P.position.set(M,R,-.024),P.layers.enable(Js),this.glow.add(P)}u.add(this.glow),i.root.add(u),this.bk=0,this.qa=new Re,this.qb=new Re;let y=new xe;this.qa.setFromRotationMatrix(y.lookAt(xh.n,pd,nr)),this.qb.setFromRotationMatrix(y.lookAt(yh.n,pd,nr)),this.cone=new _e(new qi(9,24,-Math.PI/2-.42,.84),new Ke({color:16731486,transparent:!0,opacity:.25,depthWrite:!1})),this.cone.rotation.x=-Math.PI/2,this.cone.position.y=.03,i.root.add(this.cone),this.mark=vh((_,x)=>{_.fillStyle="#ffd23a",_.beginPath(),_.arc(x/2,x/2,x*.46,0,7),_.fill(),_.fillStyle="#231a00",_.font=`900 ${x*.8}px system-ui,sans-serif`,_.textAlign="center",_.fillText("!",x/2,x*.78)}),this.eye=vh((_,x)=>{_.fillStyle="#39d98a",_.beginPath(),_.arc(x/2,x/2,x*.46,0,7),_.fill(),_.fillStyle="#fff",_.beginPath(),_.ellipse(x/2,x/2,x*.32,x*.2,0,0,7),_.fill(),_.fillStyle="#03200f",_.beginPath(),_.arc(x/2,x/2,x*.13,0,7),_.fill()});for(let _ of[this.mark,this.eye])_.position.set(0,3.15,0),_.scale.setScalar(.01),i.root.add(_);this.subs=n.map((_,x)=>{let v=new Ji(_,{height:1.85,color:e.themColor,idle:"clap"});return v.pos.set(9.6,0,-8.7+x*3.4),v.yaw=v.tyaw=-Math.PI/2,e.scene.add(v.root),v}),this._a=new S,this._b=new S,this._d=new S,this._handAnchor=new S,this._fingerCenter=new S,this._q=new Re,this._w=new Re,this._p=new Re,this.reset()}reset(){this.state="watch",this.t=Qr(2.5,3.5),this.feints=0,this.actor.play("direct",{force:!0})}setKeyart(e,t=!1){if(this.keyart=e,this.keyartFixed=e&&t,this.keyartT=0,e){this.state=this.keyartFixed?"away":"watch",this.actor.pos.fromArray(id),this.actor.mv=null,this.actor.faceTo(null);let n=Ki.reduce((s,o)=>s+o[0],0)/Ki.length,i=Ki.reduce((s,o)=>s+o[2],0)/Ki.length;this.keyartYaw=Math.atan2(n-this.actor.pos.x,i-this.actor.pos.z),this.actor.yaw=this.actor.tyaw=this.keyartYaw,this.actor.root.visible=!0,this.cone.visible=!1,this.subs.forEach(s=>{s.root.visible=!1}),this.actor.play("direct",{force:!0})}else this.actor.pos.copy(Pa),this.actor.mv=null,this.actor.faceTo(null),this.actor.yaw=this.actor.tyaw=Ca,this.actor.root.visible=!0,this.cone.visible=!0,this.subs.forEach(n=>{n.root.visible=!0}),this.reset()}get away(){return this.state!=="watch"}get sus(){return this.state==="sus"}glare(e){this.state="watch",this.t=e,this.actor.play("direct",{force:!0})}aim(e,t,n){e.getWorldPosition(this._a),t.getWorldPosition(this._b),this._q.setFromUnitVectors(this._b.sub(this._a).normalize(),n),e.getWorldQuaternion(this._w).premultiply(this._q),e.parent.getWorldQuaternion(this._p).invert(),e.quaternion.copy(this._p.multiply(this._w)),e.updateMatrixWorld(!0)}update(e,t){var g;let n=this.actor,i=null;if(this.keyart)if(this.keyartFixed)this.state="away";else{this.keyartT+=e;let m=this.keyartT%5.2,p=m>=1.15&&m<3.55;this.state=m>=2.1&&m<2.8?"sus":p?"away":"watch"}else this.t-=e,this.t<=0&&(this.state==="watch"?(this.state="away",this.t=Qr(1.3,3.4)*(1-.25*t),n.play(Math.random()<.5?"talk":"argue",{fade:.3}),n.cur.time=Qr(0,6),i="turn"):this.state==="away"?(this.state="sus",this.t=.5-.14*t,i="tell"):this.state==="sus"&&(this.feints<2&&Math.random()<.22+.25*t?(this.feints++,this.state="away",this.t=Qr(1,2.2)):(this.feints=0,this.state="watch",this.t=Qr(2.4,4.4),n.play("direct",{fade:.2}),i="back")));let s=this.state,o=performance.now();n.tyaw=this.keyart?this.keyartYaw+(s==="watch"?0:Math.PI):s==="watch"?Ca:s==="sus"?gh+(Ca-gh)*.3:gh,this.bk+=((s==="watch"?0:1)-this.bk)*Math.min(1,e*8),n.update(e);for(let m of this.subs)m.update(e);let a=this.bk,l=this._d;if(this.arm.quaternion.copy(this.armRest),this.fore.quaternion.copy(this.foreRest),this.hand.quaternion.copy(this.handRest),n.root.updateMatrixWorld(!0),this.aim(this.arm,this.fore,l.copy(xh.up).lerp(yh.up,a).normalize().applyAxisAngle(nr,n.yaw)),this.aim(this.fore,this.hand,l.copy(xh.fore).lerp(yh.fore,a).normalize().applyAxisAngle(nr,n.yaw)),this.hand.quaternion.copy(this.handRest),this.hand.updateMatrixWorld(!0),n.curlFingers(1.5),this.board.quaternion.copy(this.qa).slerp(this.qb,a),this.hand.getWorldPosition(this._handAnchor),n.root.worldToLocal(this._handAnchor),(g=this.handRig)!=null&&g.ch.length){this._fingerCenter.set(0,0,0);for(let m of this.handRig.ch)m[0].getWorldPosition(this._b),n.root.worldToLocal(this._b),this._fingerCenter.add(this._b);this._fingerCenter.multiplyScalar(1/this.handRig.ch.length),this._handAnchor.lerp(this._fingerCenter,.55)}let c=this._a.set(0,1,0).applyQuaternion(this.board.quaternion),h=this._b.set(0,0,1).applyQuaternion(this.board.quaternion);this.board.position.copy(this._handAnchor).addScaledVector(c,_h*.5*(1-2*a)).addScaledVector(h,.04);let u=this.cone.material,f=.5+.5*Math.sin(o/90);s==="watch"?(u.color.setHex(16731486),u.opacity=.26):s==="sus"?(u.color.setHex(16765498),u.opacity=.25+.3*f):(u.color.setHex(3791242),u.opacity=.12),this.glow.visible=s==="away",this.glowMaterial.opacity=.55+.35*Math.sin(o/160),this.glowMaterial.color.setHex(3791242);let d=(m,p)=>{let y=m.scale.x+(p-m.scale.x)*Math.min(1,e*14);m.scale.setScalar(y),m.visible=y>.05};return d(this.mark,s==="sus"?.9+f*.12:.01),d(this.eye,!this.keyart&&s==="away"?.8+.08*Math.sin(o/200):.01),i}},Ia=class{constructor(e,t){let n=this.actor=new Ji(t,{height:2.35,idle:"direct"});n.pos.set(-6.4,0,-4.9),this.home=Math.atan2(6.4,-2.2),n.yaw=n.tyaw=this.home,e.scene.add(n.root);let i=o=>n.model.getObjectByName(t.R.bones[o].name);this.arm=i("RightArm"),this.fore=i("RightForeArm"),this.hand=i("RightHand"),this.k=0,this.busy=0;let s=vh((o,a)=>{o.fillStyle="#fff",o.beginPath(),o.roundRect(a*.08,a*.3,a*.84,a*.4,a*.12),o.fill(),o.fillStyle="#0b1020",o.font=`900 ${a*.3}px system-ui,sans-serif`,o.textAlign="center",o.fillText("YOU",a/2,a*.61)});s.position.set(0,3,0),s.scale.setScalar(.95),n.root.add(s),this._d=new S}react(e,t){this.actor.play(e,{once:!0,ts:e==="defeated"?1.6:1}),this.busy=t}update(e,t){let n=this.actor;this.busy>0&&(this.busy-=e,this.busy<=0&&n.play("direct",{force:!0})),n.tyaw=t?Math.atan2(Pa.x-n.pos.x,Pa.z-n.pos.z):this.home,this.k+=((t?1:0)-this.k)*Math.min(1,e*10),n.update(e),this.k>.02&&(n.root.updateMatrixWorld(!0),bn(this.arm,this.fore,this._d.set(-.3,.35,.88).normalize().applyAxisAngle(nr,n.yaw),this.k),bn(this.fore,this.hand,this._d.set(.62,.72,-.3).normalize().applyAxisAngle(nr,n.yaw),this.k))}};var Ie=r=>document.getElementById(r),md=["LEFT","MIDDLE","RIGHT"],gd="fcp_leaderboard_v1",Q={music:Ie("music"),hud:Ie("hud"),sUs:Ie("sUs"),sThem:Ie("sThem"),clock:Ie("clock"),techs:[...Ie("techs").children],call:Ie("call"),callT:Ie("callT"),callS:Ie("callS"),bar:Ie("bar").firstElementChild,cards:Ie("cards"),card:[...document.querySelectorAll(".card[data-lane]")],pw:Ie("pw"),pwT:Ie("pwT"),pwN:Ie("pwN"),pwS:Ie("pwS"),pct:[...document.querySelectorAll(".card .pct")],scout:Ie("scout"),peek:Ie("peek"),pop:Ie("pop"),clip:Ie("clip"),clipC:Ie("clipC"),vig:Ie("vig"),pip:Ie("pip"),pipT:Ie("pipT"),timing:Ie("timing"),timingNeedle:Ie("timingNeedle"),timingLabels:[...document.querySelectorAll("#timing span")],attract:Ie("attract"),start:Ie("start"),loading:Ie("loading"),progress:Ie("loadProgress"),lbMini:Ie("lbMini"),over:Ie("over"),ovT:Ie("ovT"),ovS:Ie("ovS"),ovR:Ie("ovR"),ovK:Ie("ovK"),nmUs:Ie("nmUs"),nmThem:Ie("nmThem"),demoTag:Ie("demoTag"),entry:Ie("entry"),name:[...Ie("name").children],lbFull:Ie("lbFull"),again:Ie("again")};function bh(r){Q.start.textContent=r?"Warming up\u2026":"PRESS SPACE TO START"}function eo(r,e,t="Loading\u2026"){Q.progress.max=e,Q.progress.value=r,Q.loading.textContent=`${t} ${r}/${e}`}function wh(r){Q.music.textContent=r?"\u266A OFF":"\u266A ON",Q.music.setAttribute("aria-pressed",String(!r)),Q.music.setAttribute("aria-label",r?"Turn music on":"Turn music off")}function Ai(r,e,t){if(Q.sUs.textContent=r,Q.sThem.textContent=e,t){let n=t==="us"?Q.sUs:Q.sThem;n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")}}function Mh(r){let e=Math.max(0,Math.ceil(r));Q.clock.textContent=Math.floor(e/60)+":"+String(e%60).padStart(2,"0"),Q.clock.classList.toggle("low",e<=15)}function Sh(r){Q.techs.forEach((e,t)=>e.classList.toggle("on",t<r))}function to(r,e,t){Q.call.classList.toggle("def",r==="def"),Q.call.classList.toggle("three",!!t),Q.cards.className=r+(e==="play"?" locked":""),ln(null),Q.callT.textContent=(r==="off"?"YOUR BALL":"DEFENSE")+(t?r==="off"?" \xB7 3-POINTER":" \xB7 DOUBLE TEAM":""),Q.callS.textContent=r==="off"?"Attack the lane they left OPEN":"Guard the lane they will ATTACK"}function ln(r,e=-1){let t=r==="pass"||r==="travel",n=r==="shoot",i=r==="block"||r==="blocked";Q.cards.classList.toggle("passing",t),Q.cards.classList.toggle("shooting",n),Q.cards.classList.toggle("blocking",i),(r==="pass"||r==="shoot"||r==="block")&&Q.cards.classList.remove("locked"),(r==="travel"||r==="shot"||r==="blocked")&&Q.cards.classList.add("locked"),Q.card.forEach((s,o)=>{s.querySelector("span").textContent=t?"PASS":n?"SHOOT":i?"BLOCK":md[o],s.classList.toggle("open",r==="pass"&&o===e)})}function ti(r,e,t=!1){Q.timing.hidden=!e;let n=t?["FOUL","CONTEST","STUFF","CONTEST","FOUL"]:["NO GOOD","GOOD","PERFECT","GOOD","NO GOOD"];Q.timingLabels.forEach((i,s)=>{i.textContent!==n[s]&&(i.textContent=n[s])}),e&&(Q.timingNeedle.style.left=Math.max(0,Math.min(1,r))*100+"%")}function xd(r){Q.bar.style.transform=`scaleX(${Math.max(0,Math.min(1,r))})`}function yd(r,e,t){Q.card.forEach((n,i)=>{n.classList.toggle("sel",i===r),n.classList.toggle("intel",i===e),n.classList.toggle("no",!!(t&&t[i])&&i!==r)})}function _d(r,e,t,n=!0){Q.peek.className=(r==="away"?"safe":r==="sus"?"sus":"")+(e?" held":"")+(t?" lock":""),Q.peek.lastElementChild.textContent=t?"ref is watching you":r==="away"?"coast is clear!":r==="sus"?"LET GO!":"he's watching",Q.vig.className=e&&r==="sus"?"sus":"",Q.pip.className=r==="away"?"safe":r==="sus"?"sus":"",Q.pipT.textContent=r==="away"?n?"BACK TURNED \u2014 PEEK NOW!":"BACK TURNED":r==="sus"?"TURNING BACK!":"WATCHING YOU"}function Vt(r,e,t){if(Q.pop.innerHTML="",Q.pop.append(r),e){let n=document.createElement("small");n.textContent=e,Q.pop.append(n)}Q.pop.style.color=t||"#fff",Q.pop.classList.remove("show"),Q.pop.offsetWidth,Q.pop.classList.add("show")}function vd(){Q.pop.textContent.startsWith("PEEK NOW!")&&(Q.pop.classList.remove("show"),Q.pop.textContent="")}function bd(){var t,n;let r=((t=Q.pop.firstChild)==null?void 0:t.textContent)||"",e=((n=Q.pop.querySelector("small"))==null?void 0:n.textContent)||"";r!=="BLOCKED!"||e!=="they were waiting there"||(Q.pop.classList.remove("show"),Q.pop.textContent="")}function wd(){Q.vig.className="bad",setTimeout(()=>{Q.vig.className=""},600)}function Md(r){let e=Q.clipC,t=e.getContext("2d"),n=e.width,i=e.height;t.fillStyle="#8a5a2b",t.fillRect(0,0,n,i),t.fillStyle="#f6efdc",t.fillRect(22,46,n-44,i-70),t.fillStyle="#9aa3b8",t.fillRect(n/2-60,14,120,44),t.fillStyle="#6b7388",t.fillRect(n/2-40,6,80,22);let s=(i-110)/r.length;r.forEach((o,a)=>{let l=72+a*s,c=s-14,h=n/2,u=[h-105,h,h+105],f=o.k;t.save(),t.globalAlpha=a===0?1:.92,t.fillStyle="#30405e",t.font="800 17px system-ui,sans-serif",t.textAlign="left",t.fillText((a===0?"NEXT PLAY":"THE ONE AFTER")+" \u2014 "+(o.type==="def"?"RIVAL ATTACKS":"RIVAL DEFENDS"),40,l+6),t.strokeStyle="#30405e",t.lineWidth=3;let d=l+20,g=l+c;t.strokeRect(40,d,n-80,g-d),t.beginPath(),t.arc(h,d+4,16,0,Math.PI),t.stroke(),t.strokeRect(h-48,d,96,(g-d)*.38);let m=p=>[u[p],p===1?g-26:d+(g-d)*.6];if(t.lineCap="round",t.lineJoin="round",o.type==="def"){t.strokeStyle="#30405e",t.lineWidth=5;for(let y=0;y<3;y++){let[_,x]=m(y),v=Math.min(1,f/.3);v<=0||(t.globalAlpha=v,t.beginPath(),t.moveTo(_-11,x-11),t.lineTo(_+11,x+11),t.moveTo(_+11,x-11),t.lineTo(_-11,x+11),t.stroke())}t.globalAlpha=1;let p=Math.max(0,Math.min(1,(f-.3)/.7));if(p>0){let[y,_]=m(o.lane),x=h+(u[o.lane]-h)*.25,v=d+30,M=y+(x-y)*p,R=_-16+(v-_+16)*p;if(t.strokeStyle="#d6332a",t.lineWidth=9,t.beginPath(),t.moveTo(y,_-16),t.lineTo(M,R),t.stroke(),p>=1){let P=Math.atan2(v-_,x-y);t.beginPath(),t.moveTo(M,R),t.lineTo(M-22*Math.cos(P-.5),R-22*Math.sin(P-.5)),t.moveTo(M,R),t.lineTo(M-22*Math.cos(P+.5),R-22*Math.sin(P+.5)),t.stroke()}}}else if([0,1,2].filter(y=>y!==o.lane).forEach((y,_)=>{let x=Math.max(0,Math.min(1,(f-_*.42)/.42));if(x<=0)return;let v=u[y],M=d+(g-d)*.5;t.strokeStyle="#30405e",t.lineWidth=6,t.beginPath(),t.arc(v,M,20,-Math.PI/2,-Math.PI/2+x*Math.PI*2),t.stroke(),x>=1&&(t.strokeStyle="#d6332a",t.lineWidth=7,t.beginPath(),t.moveTo(v-34,M+34),t.lineTo(v+34,M-34),t.stroke())}),f>=1){let y=u[o.lane],_=d+(g-d)*.5;t.strokeStyle="#1f9d55",t.lineWidth=6,t.setLineDash([10,9]),t.beginPath(),t.arc(y,_,30,0,7),t.stroke(),t.setLineDash([]),t.fillStyle="#1f9d55",t.font="900 18px system-ui,sans-serif",t.textAlign="center",t.fillText("OPEN",y,_+56)}f>0&&f<1&&(t.fillStyle="rgba(48,64,94,.2)",t.fillRect(40,g+3,n-80,8),t.fillStyle="#1f9d55",t.fillRect(40,g+3,(n-80)*f,8)),f>=1?(t.fillStyle="#1f9d55",t.font="900 22px system-ui,sans-serif",t.textAlign="right",t.fillText("\u2192 GO "+md[o.lane],n-40,g-10)):f<=0&&(t.fillStyle="rgba(48,64,94,.45)",t.font="700 18px system-ui,sans-serif",t.textAlign="center",t.fillText("keep holding\u2026",h,(d+g)/2)),t.restore()})}function ir(){try{return JSON.parse(localStorage.getItem(gd))||[]}catch{return[]}}function Sd(r){let e=ir();e.push(r),e.sort((t,n)=>n.us-n.them-(t.us-t.them)||n.us-t.us||t.t-n.t),e.length=Math.min(e.length,10);try{localStorage.setItem(gd,JSON.stringify(e))}catch{}return e}function sr(r,e,t,n){if(r.innerHTML="",!e.length){let s=document.createElement("p");s.className="empty",s.textContent="No scores yet \u2014 be the first!",r.append(s);return}let i=document.createElement("h3");i.textContent="TODAY'S TOP COACHES",r.append(i),e.slice(0,n||10).forEach((s,o)=>{let a=document.createElement("div");t&&s.t===t.t&&(a.className="me");let l=s.us-s.them;for(let c of[o+1+".",s.n,s.us+"\u2013"+s.them,(l>0?"+":"")+l]){let h=document.createElement("span");h.textContent=c,a.append(h)}r.append(a)})}function Td(r,e){Q.ovR.textContent=r,Q.ovK.innerHTML="";for(let[t,n,i]of e){let s=document.createElement("div"),o=document.createElement("b"),a=document.createElement("span"),l=document.createElement("small");o.textContent=n,a.textContent=t,l.textContent=i||"",s.append(o,a,l),Q.ovK.append(s)}}function Ed(r,e){let t=r.indexOf(Math.max(...r));Q.pct.forEach((n,i)=>{n.textContent=Math.round(r[i]*100)+"%",n.classList.toggle("top",i===t)}),Q.scout.textContent!==e&&(Q.scout.textContent=e)}function Ad(r,e,t,n){let i=r==="off"?"3-POINTER":"DOUBLE TEAM",s=r==="off"?"open lane = +3":"right = steal +2";Q.pwT.textContent!==i&&(Q.pwT.textContent=i,Q.pwS.textContent=s),Q.pwN.textContent=e+" LEFT",Q.pw.className="card power"+(t?" armed":"")+(e<=0&&!t?" empty":"")+(n==="play"&&!t?" dim":"")}function Rd(){Q.pw.classList.remove("nope"),Q.pw.offsetWidth,Q.pw.classList.add("nope")}var Se=null,Pi=null,rr=null,Ci=null,Mn=null,wn=null,no=null,On="title",io=0,so=0,$i=[],Th=!1,Fn=!1,Cd={title:{bpm:74,melody:[null,64,null,67,null,71,null,67,null,64,null,67,69,null,67,null],bass:[40,null,null,null,47,null,null,null,43,null,null,null,35,null,null,null],chord:[52,null,null,null,null,null,null,null,55,null,null,null,null,null,null,null],kick:[0,8],snare:[],hat:[2,6,10,14]},match:{bpm:112,melody:[null,67,71,null,74,null,71,67,null,69,72,null,76,null,72,69],bass:[36,null,36,null,43,null,43,null,40,null,40,null,35,null,35,null],chord:[48,null,null,null,55,null,null,null,52,null,null,null,47,null,null,null],kick:[0,6,8,14],snare:[4,12],hat:[2,6,10,14]}};function pv(){if(Se)for(let r of $i.splice(0))try{r.stop(Se.currentTime)}catch{}}function ji(r,e,t,n,i){if(!Se||Fn)return;let s=Se.createOscillator(),o=Se.createGain(),a=440*Math.pow(2,(e-69)/12);s.type=r,s.frequency.setValueAtTime(a,t),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(i,t+Math.min(.025,n/4)),o.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(o),o.connect(Mn),s.start(t),s.stop(t+n+.03),$i.push(s),s.onended=()=>{let l=$i.indexOf(s);l>=0&&$i.splice(l,1)}}function mv(r,e){if(!Se||Fn||!rr)return;let t=Se.createBufferSource(),n=Se.createBiquadFilter(),i=Se.createGain();t.buffer=rr,n.type="highpass",n.frequency.value=6500,i.gain.setValueAtTime(e,r),i.gain.exponentialRampToValueAtTime(1e-4,r+.045),t.connect(n),n.connect(i),i.connect(Mn),t.start(r),t.stop(r+.05),$i.push(t),t.onended=()=>{let s=$i.indexOf(t);s>=0&&$i.splice(s,1)}}function Pd(){let r=Se.currentTime+.04;[76,79,83,88].forEach((e,t)=>ji("sine",e,r+t*.16,.42,.2)),ji("triangle",64,r,.72,.09)}function Da(){let r=Cd[On];if(!Se||!r||!Mn)return;let e=60/r.bpm/4,t=Se.currentTime+.14;for(;so<t;){let n=io,i=so;if(r.melody[n]!=null&&ji("triangle",r.melody[n],i,e*1.7,On==="title"?.095:.12),r.bass[n]!=null&&ji("sine",r.bass[n],i,e*3.5,.2),r.chord[n]!=null)for(let s of[0,4,7])ji("sine",r.chord[n]+s,i,e*7.5,On==="title"?.035:.045);r.kick.includes(n)&&ji("sine",36,i,.16,On==="title"?.18:.3),r.snare.includes(n)&&ji("triangle",48,i,.1,.055),r.hat.includes(n)&&mv(i,On==="title"?.025:.04),so+=e,io=(io+1)%16}}function ni(){if(Se){Se.state==="suspended"&&Se.resume();return}let r=window.AudioContext||window.webkitAudioContext;if(!r)return;Se=new r,Pi=Se.createGain(),Pi.gain.value=.5,Pi.connect(Se.destination),Mn=Se.createGain(),wn=Se.createGain(),Mn.gain.value=Fn?0:.14,wn.gain.value=1,Mn.connect(wn),wn.connect(Se.destination),rr=Se.createBuffer(1,Se.sampleRate,Se.sampleRate);let e=rr.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;On==="result"?Pd():On&&(so=Se.currentTime+.04,io=0,Da(),no=setInterval(Da,50))}function Eh(r){Th=r,Pi&&(Pi.gain.value=r?0:.5)}function Na(r){if(r!==null&&!Cd[r]&&r!=="result")throw new Error("Unknown music track: "+r);if(r===On||(On=r,no&&(clearInterval(no),no=null),pv(),io=0,!Se))return;let e=Se.currentTime;Mn.gain.cancelScheduledValues(e),Mn.gain.setTargetAtTime(Fn||!r?0:.14,e,.04),r==="result"?Pd():r&&(so=e+.04,Da(),no=setInterval(Da,50))}function Ld(r){Fn=!!r,Mn&&Se&&(Mn.gain.cancelScheduledValues(Se.currentTime),Mn.gain.setTargetAtTime(Fn||!On?0:.14,Se.currentTime,.025))}function st(r,e,t,n,i,s=0){if(!Se||Th)return;let o=Se.currentTime+s,a=Se.createOscillator(),l=Se.createGain();a.type=r,a.frequency.setValueAtTime(e,o),t!==e&&a.frequency.exponentialRampToValueAtTime(Math.max(1,t),o+n),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+.01),l.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(l),l.connect(Pi),a.start(o),a.stop(o+n+.02)}function Ri(r,e,t,n,i=0,s="bandpass",o=0){if(!Se||Th)return;let a=Se.currentTime+i,l=Se.createBufferSource(),c=Se.createBiquadFilter(),h=Se.createGain();l.buffer=rr,l.loop=!0,c.type=s,c.frequency.setValueAtTime(r,a),o&&c.frequency.exponentialRampToValueAtTime(o,a+t),c.Q.value=e,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(n,a+Math.min(.05,t/3)),h.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(h),h.connect(Pi),l.start(a),l.stop(a+t+.02)}function Oa(r){if(Se){if(!Ci){let e=Se.createBufferSource(),t=Se.createBiquadFilter(),n=Se.createGain();e.buffer=rr,e.loop=!0,t.type="bandpass",t.frequency.value=850,t.Q.value=.35,n.gain.value=0,e.connect(t),t.connect(n),n.connect(Pi),e.start(),Ci=n}Ci.gain.cancelScheduledValues(Se.currentTime),Ci.gain.setTargetAtTime(r?.07:0,Se.currentTime,.4),!r&&wn&&(wn.gain.cancelScheduledValues(Se.currentTime),wn.gain.setTargetAtTime(1,Se.currentTime,.25))}}function ro(r=.3){if(!Se)return;let e=Se.currentTime;Ci&&(Ci.gain.cancelScheduledValues(e),Ci.gain.setTargetAtTime(r,e,.08),Ci.gain.setTargetAtTime(.07,e+.7,.6)),wn&&(wn.gain.cancelScheduledValues(e),wn.gain.setTargetAtTime(.42,e,.08),wn.gain.setTargetAtTime(1,e+.7,.55))}var tt={bounce(){st("sine",150,60,.11,.5),Ri(900,1,.04,.08)},pass(){Ri(1800,.8,.14,.12,0,"bandpass",600)},swish(){Ri(5200,.7,.32,.3,0,"highpass",1800),st("triangle",660,990,.14,.18,.05),st("triangle",990,1320,.2,.18,.17)},block(){st("square",120,50,.16,.4),Ri(400,1,.12,.3)},cheer(r=.22){Ri(1100,.5,1.3,r),Ri(2300,.8,1.1,r*.6,.08)},groan(){Ri(380,.9,.8,.2,0,"bandpass",200)},pick(){st("triangle",520,780,.07,.25)},tick(){st("square",1e3,1e3,.03,.08)},heart(){st("sine",70,45,.12,.7),st("sine",62,40,.12,.55,.16)},alert(){st("square",880,880,.07,.16),st("square",880,880,.07,.16,.11)},whistle(){for(let r of[0,.34])st("sine",2850,2700,.26,.28,r),st("sine",3050,2950,.26,.2,r),Ri(3e3,6,.26,.12,r)},buzzer(){st("sawtooth",196,196,1,.3),st("square",199,199,1,.16)},start(){st("triangle",440,440,.12,.3),st("triangle",660,660,.12,.3,.14),st("triangle",880,880,.25,.3,.28)},chime(){st("sine",880,880,.12,.2),st("sine",1320,1320,.2,.2,.09)},power(r){r?(st("sawtooth",220,880,.22,.16),st("triangle",660,1320,.25,.2,.05)):st("triangle",600,300,.12,.16)},reveal(){st("sine",1320,1760,.12,.18)}};function Ah(r,e,t=null){return r?e?{timing:!1,outcome:"double-team",us:2,them:0}:t==="perfect"?{timing:!0,outcome:"stuffed",us:1,them:0}:t==="bad"?{timing:!0,outcome:"foul",us:0,them:1}:t==="normal"?{timing:!0,outcome:"contest",us:0,them:0}:{timing:!0,outcome:"pending",us:0,them:0}:{timing:!1,outcome:"score",us:0,them:e?3:2}}var Fa=class{constructor(e){this.start=e,this.ready=!1,this.requested=!1,this.started=!1}request(){return this.started?!1:(this.requested=!0,this.flush())}markReady(){return this.ready?!1:(this.ready=!0,this.flush())}flush(){return!this.ready||!this.requested||this.started?!1:(this.started=!0,this.start(),!0)}};window.__fcpBooted=!0;var Li=new URLSearchParams(location.search),gv=qf(location.search),ii=Li.has("keyart"),Lh=Li.has("plain"),Xt={us:"HOME",them:"RIVALS",usColor:3111935,themColor:16734751,boardFg:"#ffffff",boardBg:"#0a2540",boards:Lh?["FULL-COURT PEEK","PEEK  \xB7  CALL  \xB7  SCORE","DON'T GET CAUGHT"]:["CLOUD9","FULL-COURT PEEK","JETBRAINS","SKY'S THE LIMIT"]},xv=[{att:[.5,.2,.3],def:[.25,.3,.45]},{att:[.3,.25,.45],def:[.45,.2,.35]},{att:[.25,.45,.3],def:[.3,.5,.2]},{att:[.4,.35,.25],def:[.2,.35,.45]}];function yv(){let r=window.FCP_SCOUT,e=!Lh&&r&&r.profiles&&r.profiles.length>0,t=e?r.profiles:xv,n=t[Math.floor(Math.random()*t.length)];return{att:n.att,def:n.def,n:n.n||0,real:!!e}}var Nd=r=>{let e=Math.random();for(let t=0;t<3;t++)if(e-=r[t],e<0)return t;return 2},za=r=>r==="def"?b.scout.att:b.scout.def,at={secs:Math.max(20,Math.min(180,+Li.get("secs")||150)),call:5.6,call0:7.5,play:5.3,reveal:1.5,grace:.18,lock:2.6,attract:14,usModels:["m3d-npc-class6-44423d1616","m3d-npc-class1-9858ece88e","m3d-npc-class3-27f73bc069"],themModels:["m3d-npc-class4-008a909b78","m3d-npc-class5-0bce4a1a26","m3d-npc-class2-cf754f6a80"],coach:"m3d-npc-teacher-2a6ac1f2c1",me:"m3d-npc-neighbor1-a15a5249b2"},Id=5.5,_v=["LEFT","MIDDLE","RIGHT"],Od="var(--us)",Rh="var(--them)",vv=r=>Math.floor(Math.random()*r),Dd=r=>"#"+r.toString(16).padStart(6,"0"),b={mode:"load"},Pe=null,Gt=null,kn=null,or=0,Ch=0,Sn=null,si=0,bv=new ba,Ph=new Fa(()=>ao(!1));function ao(r){ii||(Pe.keyartActive&&(Pe.setKeyart(!1),Gt.setKeyart(!1),kn.actor.root.visible=!0),Object.assign(b,{mode:"play",demo:!!r,t:0,us:0,them:0,r:0,phase:"call",pt:0,plays:[],intel:[],pick:-1,techs:0,peeks:0,good:0,rounds:0,reads:0,perfects:0,power:{off:2,def:2},pw:!1,pwUsed:0,lockT:0,hold:!1,watchT:0,ejected:!1,endT:0,lastBeat:0,peekCounted:!1,hints:0,tellAt:-1,react:[],offenseStage:null,timingStage:null,shotStart:-1,shotResult:null,shotLane:-1,finishPlay:null,bot:{on:0,off:0,shotDecision:null,blockDecision:null}}),b.scout=yv(),ft(0),ft(1),Q.attract.hidden=!0,Q.over.hidden=!0,Q.hud.hidden=!1,Q.demoTag.hidden=!r,Ai(0,0),Sh(0),Mh(at.secs),ln(null),ti(0,!1),Pe.formation(ft(0).type==="off"?"us":"them",0),Gt.reset(),to(ft(0).type,"call",!1),Eh(!!r),Na(r?null:"match"),Oa(!r),r||(Vt("TIP-OFF!","peek \xB7 call \xB7 score"),tt.start()))}function ft(r){if(b.plays[r])return b.plays[r];let e=r%2?"def":"off";return b.plays[r]={type:e,lane:Nd(za(e))}}var oo=()=>b.phase==="call"?b.r:b.r+1;function Ua(r){if(b.mode==="play")if(b.phase==="call"){if(b.pick===r)return;b.pick=r,tt.pick()}else b.phase==="play"&&b.timingStage==="block"?Ha():b.phase==="play"&&ft(b.r).type==="off"&&(b.offenseStage==="pass"?Pe.passOffense(r):b.offenseStage==="shoot"&&lo())}function Ih(){if(b.mode!=="play"||b.phase!=="call")return;let r=ft(b.r).type;if(!b.pw&&b.power[r]<=0){Rd();return}b.pw=!b.pw,tt.power(b.pw),to(r,"call",b.pw)}function wv(){vd();let r=ft(b.r),e=b.pw,t=!1;b.pick<0&&(b.pick=vv(3),t=!0);let n=b.pick===r.lane,i=r.type==="off",s=i?null:Ah(n,e);e&&(b.power[r.type]--,b.pwUsed++),b.rounds++,n&&b.good++,b.phase="play",b.pt=0,to(r.type,"play",e),t&&Vt("TOO SLOW!","your team guessed "+_v[b.pick],"var(--warn)");let o=e?3:2,a=(l,c)=>{if(l==="block-window"&&(s!=null&&s.timing))b.timingStage="block",b.shotStart=b.pt,b.shotResult=null,b.bot.blockDecision=null,bd(),ln("block"),ti(0,!0,!0);else if(l==="open"&&i)ln("pass",c);else if(l==="closed"&&i&&b.offenseStage==="pass")ln("pass");else if(l==="pass")tt.pass(),i&&(b.offenseStage="travel",ln("travel"));else if(l==="catch")b.offenseStage="shoot",b.timingStage="shoot",b.shotStart=b.pt,b.shotLane=c,b.bot.shotDecision=null,ln("shoot"),ti(0,!0);else if(l==="score")if(tt.swish(),i){let h=Qf(e,b.shotResult||"normal");b.us+=h,Ai(b.us,b.them,"us"),Vt("+"+h,e?"SPLASH! from downtown":"wide open!",Od),tt.cheer(e?.3:.22),ro(e?.45:.34),kn.react("cheer",2.6)}else b.them+=o,Ai(b.us,b.them,"them"),Vt("+"+o+" "+Xt.them,e?"the double team left a shooter open":"wrong lane\u2026",Rh),tt.groan();else if(l==="foul")b.them++,Ai(b.us,b.them,"them"),Vt("FOUL! +1","late or early on the block",Rh),Pe.crowdCheer("them",.5),tt.whistle();else if(l==="stop"){if(i&&b.shotResult==="bad"){tt.block(),Pe.crowdCheer("them",.32);return}tt.block(),!i&&e?Pe.crowdCheer("us",.95):(c==="steal"||c==="block")&&Pe.crowdCheer(i?"them":"us",.32),i?(Vt(c==="steal"?"STOLEN!":c==="miss"?"NO GOOD!":"BLOCKED!",e?"the three was covered":"they were waiting there",Rh),tt.groan()):e?(b.us+=2,Ai(b.us,b.them,"us"),Vt("DOUBLE TEAM!","trapped \xB7 fast break +2","var(--ok)"),tt.cheer(.3),ro(.4),kn.react("cheer",2.6)):c==="stuffed"?(b.us++,Ai(b.us,b.them,"us"),Vt("STUFFED! +1","block \xB7 fast break","var(--ok)"),Pe.crowdCheer("us",.95),tt.cheer(.3),ro(.4),kn.react("cheer",2.6)):(Vt(c==="steal"?"STEAL!":c==="miss"?"FORCED MISS!":"BLOCK!","you read the play","var(--ok)"),tt.cheer(.16),ro(.24))}};b.finishPlay=a,i?(b.offenseStage="pass",b.timingStage=null,b.shotStart=-1,b.shotResult=null,b.shotLane=-1,ln("pass"),ti(0,!1),Pe.runOffense(b.pick,r.lane,a,e)):Pe.runPlay("them",r.lane,!n,a,e&&!n,void 0,s.timing)}function lo(r=!1){if(b.mode!=="play"||b.phase!=="play"||b.offenseStage!=="shoot")return;let e=(b.pt-b.shotStart)/.8,t=ih(e,r),n=b.shotLane;b.shotResult=t,b.offenseStage="shot",b.timingStage=null,ln("shot"),ti(e,!1),t==="perfect"?(b.perfects++,Vt("PERFECT!","+1 point",Od)):t==="bad"&&Vt("NO GOOD!","bad timing \xB7 0 points","var(--bad)"),Pe.shootOffense(n,t!=="bad",b.finishPlay,b.pw)}function Ha(r=!1){if(b.mode!=="play"||b.phase!=="play"||b.timingStage!=="block")return;let e=(b.pt-b.shotStart)/.8,t=ih(e,r),n=Ah(!0,!1,t);b.shotResult=t,b.timingStage=null,ln("blocked"),ti(e,!1,!0),n.outcome==="stuffed"&&b.perfects++,Pe.resolveDefenseTiming(n.outcome)}function Mv(){if(b.t>=at.secs||b.ejected)return Fd();b.r++,b.phase="call",b.pt=0,b.pick=-1,b.pw=!1,b.offenseStage=null,b.timingStage=null,b.shotStart=-1,b.shotResult=null,b.finishPlay=null,ft(b.r),ft(b.r+1),ln(null),ti(0,!1),to(ft(b.r).type,"call",!1),Pe.formation(ft(b.r).type==="off"?"us":"them",1.15)}function Sv(){b.techs++,b.them+=2,b.hold=!1,b.watchT=0,b.lockT=at.lock,b.tellAt=-1,Pe.crowdCheer("them",.9);for(let r=oo();r<b.plays.length;r++)b.plays[r].lane=Nd(za(b.plays[r].type)),b.intel[r]=0;Ai(b.us,b.them,"them"),Sh(b.techs),wd(),Pe.shake=.5,tt.whistle(),Gt.glare(3.2),kn.react("defeated",3),b.techs>=2?(b.ejected=!0,b.endT=1.8,Vt("EJECTED!","second technical foul","var(--bad)")):Vt("TECHNICAL FOUL","+2 "+Xt.them.toLowerCase()+" \xB7 he changed his plays","var(--bad)")}function Tv(){let r=b.react.length,e=r?b.react.reduce((o,a)=>o+a,0)/r:0,t=r?Math.min(...b.react):0,n=o=>Math.round(o*1e3)+" ms",i=b.ejected?"CAUGHT RED-HANDED":b.peeks===0?"THE HONEST COACH":b.techs===0&&b.reads>=b.rounds*.6&&r&&e<=.28?"PEEKER'S ADVANTAGE":b.techs===0&&b.reads>=b.rounds*.4?"SILENT SCOUT":b.techs>0?"RISK TAKER":"ROOKIE SCOUT",s=o=>o<=.2?"pro reflexes":o<=.28?"sharp":o<=.4?"solid":"cutting it close";Td(i,[["REACTION",r?n(e):"\u2014",r?s(e):"never tested"],["FASTEST",r?n(t):"\u2014",r&&t<=.18?"lightning!":""],["PLAYS READ",b.reads+"/"+b.rounds,b.peeks+" peeks"],["RIGHT CALLS",b.good+"/"+b.rounds,b.techs?b.techs+" technical"+(b.techs>1?"s":""):b.pwUsed?b.pwUsed+" power card"+(b.pwUsed>1?"s":""):"clean game"],["PERFECTS",b.perfects,"green-zone shots & blocks"]])}function Fd(){if(b.demo)return Bd();b.mode="over",b.hold=!1,si=0,Sn=null,tt.buzzer(),Oa(!1),Na("result"),Q.hud.hidden=!0,Q.over.hidden=!1,Q.entry.hidden=!1,Q.again.hidden=!0;let r=b.us-b.them;Q.ovT.textContent=b.ejected?"EJECTED!":r>0?"YOU WIN!":r<0?Xt.them+" WIN":"TIE GAME",Q.ovS.innerHTML=`<span class="u">${b.us}</span> \u2013 <span class="t">${b.them}</span>`,Tv(),b.name=["A","A","A"],b.ni=0,Dh(),sr(Q.lbFull,ir(),null,5)}function Dh(){Q.name.forEach((r,e)=>{r.textContent=b.name[e],r.classList.toggle("cur",e===b.ni&&!Sn)})}function kd(){Sn||(Sn={n:b.name.join(""),us:b.us,them:b.them,t:Date.now()},sr(Q.lbFull,Sd(Sn),Sn,8),Q.entry.hidden=!0,Q.again.hidden=!1,si=0,tt.reveal())}function Bd(){b.mode="attract",b.demo=!1,si=0,Eh(!1),Na("title"),Oa(!1),Pe.setKeyart(!0,ii),Gt.setKeyart(!0,ii),kn.actor.root.visible=!1,Q.over.hidden=!0,Q.hud.hidden=!0,Q.attract.hidden=!1,sr(Q.lbMini,ir(),null,5)}function Ev(r){let e=b.bot,t=Gt.state==="away";if(e.on=t?e.on+r:0,e.off=t?0:e.off+r,b.hold=b.demo?t&&e.on>.35:t&&e.on>.35||!t&&b.hold&&e.off<.26,b.phase==="call"&&b.pick<0&&b.pt>1.6){let n=ft(b.r),i=za(n.type),s=(b.intel[b.r]||0)>=1;b.pick=s?n.lane:i.indexOf(Math.max(...i)),s&&b.power[n.type]>0&&Math.random()<.5&&(b.pw=!0)}else if(b.phase==="play"){if(ft(b.r).type==="off"&&b.offenseStage==="pass"){let n=ft(b.r),i=ed(Pe.playT,b.pick,n.lane,{start:Pe.openStart,end:Pe.openEnd});i!=null&&Pe.passOffense(i)}else if(ft(b.r).type==="off"&&b.offenseStage==="shoot"&&e.shotDecision==null){let n=sh((b.pt-b.shotStart)/.8);n==="perfect"?(e.shotDecision=n,lo()):n==="wait"&&(e.shotDecision=n)}else if(b.timingStage==="block"&&e.blockDecision==null){let n=sh((b.pt-b.shotStart)/.8);n==="perfect"?(e.blockDecision=n,Ha()):n==="wait"&&(e.blockDecision=n)}}}function ka(r){let e=b.mode==="play"?Math.min(1,b.t/at.secs):.2,t=Gt.update(r,e);if(kn.update(r,b.mode==="play"&&b.hold&&b.lockT<=0),b.mode==="play"){let n=b.demo?Id:1;b.t+=r*n,b.pt+=(b.phase==="play"?r*Pe.ts:r)*n,b.lockT>0&&(b.lockT-=r),b.demo&&Ev(r);let i=b.hold&&b.lockT<=0&&!b.ejected;if(i)if(b.peekCounted||(b.peekCounted=!0,b.peeks++),!Gt.away)b.watchT+=r,b.watchT>at.grace&&Sv();else{b.watchT=0,Gt.sus||(b.tellAt=-1);let s=oo(),o=b.intel[s]||0;if(o<1)b.intel[s]=Math.min(1,o+r/at.reveal),b.intel[s]>=1&&(b.reads++,tt.reveal());else{let a=b.intel[s+1]||0;ft(s+1),b.intel[s+1]=Math.min(1,a+r/at.reveal),a<1&&b.intel[s+1]>=1&&(b.reads++,tt.reveal())}Gt.sus&&b.t-b.lastBeat>.3&&(b.lastBeat=b.t,tt.heart())}else{b.peekCounted&&b.tellAt>=0&&b.t-b.tellAt<.9&&b.lockT<=0&&b.react.push(b.t-b.tellAt),b.peekCounted&&(b.tellAt=-1),b.watchT=0,b.peekCounted=!1;for(let s of[oo(),oo()+1])b.intel[s]>0&&b.intel[s]<1&&(b.intel[s]=Math.max(0,b.intel[s]-r*.8))}t==="tell"&&(tt.alert(),b.tellAt=i?b.t:-1),t==="turn"&&(tt.chime(),b.hints<2&&!b.hold&&b.phase==="call"&&!b.demo&&(b.hints++,Vt("PEEK NOW!","his back is turned \u2014 hold SPACE","var(--ok)"))),b.phase==="play"&&b.timingStage==="shoot"&&b.pt-b.shotStart>=.8?lo(!0):b.phase==="play"&&b.timingStage==="block"&&b.pt-b.shotStart>=.8&&Ha(!0),b.ejected?(b.endT-=r,b.endT<=0&&Fd()):b.phase==="call"?b.pt>=(b.r===0?at.call0:at.call)&&wv():b.pt>=at.play&&Mv(),or+=((i?1:0)-or)*Math.min(1,r*7)}else or+=(0-or)*Math.min(1,r*7),si+=r,b.mode==="over"&&si>(Sn?14:30)?(Sn||kd(),Bd()):b.mode==="attract"&&si>at.attract&&!Li.has("nodemo")&&!ii&&ao(!0);Pe.setPeek(or),Pe.update(r*Pe.ts*(b.demo?Id:1),r,Gt.state)}function Ba(){if(b.mode==="play"){Mh(at.secs-b.t);let r=ft(b.r),e=b.r===0?at.call0:at.call;xd(b.phase==="call"?1-b.pt/e:0),ti((b.pt-b.shotStart)/.8,b.phase==="play"&&(b.timingStage==="shoot"||b.timingStage==="block"),b.timingStage==="block");let t=b.intel[b.r]||0,n=null;b.phase==="call"&&r.type==="off"&&t>=.42&&t<1&&(n=[0,0,0],n[[0,1,2].filter(o=>o!==r.lane)[0]]=1),yd(b.pick,b.phase==="call"&&t>=1?r.lane:-1,n),Ad(r.type,b.power[r.type],b.pw,b.phase),Ed(za(r.type),(r.type==="def"?"SCOUTING \xB7 where they attack":"SCOUTING \xB7 the lane they leave open")+(b.scout.real?" \xB7 real pro data, "+b.scout.n+" plays":" \xB7 sample data")),_d(Gt.sus?"sus":Gt.away?"away":"watch",b.hold&&b.lockT<=0,b.lockT>0,b.phase==="call");let i=or>.25;Q.clip.classList.toggle("on",i);let s=Q.pip.getBoundingClientRect();if(Pe.pipRect={x:s.left,y:s.top,w:s.width,h:s.height},i){let o=oo();Md([{...ft(o),k:b.intel[o]||0},{...ft(o+1),k:b.intel[o+1]||0}])}}else Pe.pipRect=null;Pe.render()}function zd(r){bv.update(r,b.mode==="play"&&!b.demo,document.visibilityState==="visible")&&Pe.setQuality("low");let e=Math.min(.05,(r-Ch)/1e3||.016);Ch=r,ka(e),Ba(),requestAnimationFrame(zd)}function ri(){return ni(),ii?!1:b.mode==="load"?(Ph.request(),bh(!0),!0):b.mode==="attract"||b.mode==="play"&&b.demo||b.mode==="over"&&Sn?(ao(!1),!0):!1}function Ud(){Ld(!Fn),wh(Fn)}function ar(r){b.mode==="play"&&!b.demo&&(b.hold=r)}function Av(r){if(ni(),si=0,b.mode==="play"&&b.demo){ri();return}if(b.mode!=="play"){ri();return}if(b.phase==="play"&&b.timingStage==="block"){Ha();return}if(b.phase==="play"&&ft(b.r).type==="off"&&b.offenseStage==="shoot"){lo();return}let e=Pe.laneAtScreen(r.clientX,r.clientY);e>=0&&Ua(e)}addEventListener("keydown",r=>{if(r.repeat){r.code==="Space"&&r.preventDefault();return}if(ni(),si=0,r.code==="KeyF"&&b.mode!=="over"){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});return}if(b.mode==="over"&&!Sn){if(/^[a-zA-Z0-9]$/.test(r.key))b.name[b.ni]=r.key.toUpperCase(),b.ni=Math.min(2,b.ni+1),tt.tick();else if(r.key==="Backspace")b.ni=Math.max(0,b.ni-1),b.name[b.ni]="A";else if(r.key==="ArrowLeft")b.ni=Math.max(0,b.ni-1);else if(r.key==="ArrowRight")b.ni=Math.min(2,b.ni+1);else if(r.key==="ArrowUp"||r.key==="ArrowDown"){let t=b.name[b.ni].charCodeAt(0)-65,n=r.key==="ArrowUp"?1:25;b.name[b.ni]=String.fromCharCode(65+((t<0||t>25?0:t)+n)%26)}else r.key==="Enter"&&kd();Dh(),r.preventDefault();return}if(r.code==="KeyM"){Ud();return}if(b.mode==="play"&&b.demo){r.preventDefault(),ri();return}if(r.code==="Space"||r.key==="Enter"){r.preventDefault(),!ri()&&r.code==="Space"&&ar(!0);return}if(r.code==="Digit4"||r.code==="Numpad4"){r.preventDefault(),Ih();return}let e={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2}[r.code];e!=null&&(r.preventDefault(),Ua(e))});addEventListener("keyup",r=>{r.code==="Space"&&ar(!1)});addEventListener("blur",()=>ar(!1));Q.card.forEach(r=>r.addEventListener("pointerdown",e=>{e.preventDefault(),ni(),b.demo?ri():Ua(+r.dataset.lane)}));Q.pw.addEventListener("pointerdown",r=>{r.preventDefault(),ni(),b.demo?ri():Ih()});Q.peek.addEventListener("pointerdown",r=>{if(r.preventDefault(),ni(),si=0,b.mode==="play"&&b.demo){ri();return}ar(!0);try{Q.peek.setPointerCapture(r.pointerId)}catch{}});for(let r of["pointerup","pointercancel","lostpointercapture"])Q.peek.addEventListener(r,()=>ar(!1));document.getElementById("gl").addEventListener("pointerdown",r=>{r.preventDefault(),Av(r)});Q.start.addEventListener("click",ri);Q.again.addEventListener("click",ri);Q.music.addEventListener("click",()=>{ni(),Ud()});Q.name.forEach((r,e)=>r.addEventListener("click",()=>{if(Sn)return;b.ni=e;let t=b.name[e].charCodeAt(0)-65;b.name[e]=String.fromCharCode(65+((t<0||t>25?0:t)+1)%26),Dh()}));addEventListener("contextmenu",r=>r.preventDefault());async function Rv(){if(ii&&document.body.classList.add("keyart"),document.documentElement.style.setProperty("--us",Dd(Xt.usColor)),document.documentElement.style.setProperty("--them",Dd(Xt.themColor)),wh(Fn),Q.nmUs.textContent=Xt.us,Q.nmThem.textContent=Xt.them,Li.has("board")){document.body.classList.add("board"),Q.loading.hidden=!0,Q.progress.hidden=!0;let c=()=>sr(Q.lbMini,ir(),null,10);c(),addEventListener("storage",c),setInterval(c,3e3);return}bh(!1),sr(Q.lbMini,ir(),null,5),Pe=new Ra(document.getElementById("gl"),gv);let r=()=>Pe.resize(innerWidth,innerHeight);r(),addEventListener("resize",r),Pe.usColor=new ce(Xt.usColor),Pe.themColor=new ce(Xt.themColor),Pe.setBoards(Xt.boards,Xt.boardFg,Xt.boardBg);let e=0,t=at.usModels.length+at.themModels.length+4;Q.progress.hidden=!1,eo(e,t,"Loading models\u2026");let n=c=>c.then(h=>(eo(++e,t,"Loading models\u2026"),h));Lh||await new Promise(c=>{let h=document.createElement("script");h.src="scouting.local.js",h.onload=h.onerror=c,document.head.append(h)}),(location.protocol==="file:"||Li.has("embedded"))&&await new Promise((c,h)=>{let u=document.createElement("script");u.src="assets/embedded.js",u.onload=c,u.onerror=()=>h(new Error("assets/embedded.js is missing")),document.head.append(u)});let i=c=>n(fd(c)),[s,o,a,l]=await Promise.all([Promise.all(at.usModels.map(i)),Promise.all(at.themModels.map(i)),i(at.coach),i(at.me)]);Pe.addTeams(s,o,Xt.usColor,Xt.themColor),Gt=new La(Pe,a,[o[0],o[2]]),kn=new Ia(Pe,l),eo(++e,t,"Preparing scene\u2026"),await new Promise(c=>requestAnimationFrame(c)),Pe.renderer.compile(Pe.scene,Pe.cam),eo(++e,t,"Warming up\u2026"),await new Promise(c=>requestAnimationFrame(c)),Q.loading.hidden=!0,Q.progress.hidden=!0,b.mode="attract",Pe.setKeyart(!0,ii),Gt.setKeyart(!0,ii),kn.actor.root.visible=!1,window.__fcp={G:b,CFG:at,world:Pe,coach:Gt,me:kn,startGate:Ph,newGame:ao,pick:Ua,shoot:lo,togglePower:Ih,setHold:ar,tick:ka,paint:Ba,step(c,h){for(let u=0;u<(h||1);u++)ka(c);Ba()}},Ph.markReady(),Li.has("auto")&&!ii&&b.mode==="attract"&&(ni(),ao(!1)),document.title="Full-Court Peek",Li.has("test")?(ka(.016),Ba(),document.title="ready"):(Ch=performance.now(),requestAnimationFrame(zd))}Rv().catch(r=>{console.error(r),b.mode="error",Q.start.disabled=!0,Q.progress.hidden=!0,Q.loading.hidden=!1,Q.loading.textContent="Could not load the game: "+r.message});})();
