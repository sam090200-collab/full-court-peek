/* Full-Court Peek - built from src/ by tools/build.mjs. Includes three.js (MIT, see vendor/THREE-LICENSE). */
(()=>{var Sc="150";var ap=0,Xh=1,lp=2;var Mf=1,Tc=2,Sr=3,Nn=0,Mt=1,Pt=2;var mi=0,Ss=1,Ho=2,Yh=3,Kh=4,cp=5,vs=100,hp=101,up=102,Zh=103,Jh=104,fp=200,dp=201,pp=202,mp=203,Sf=204,Tf=205,gp=206,xp=207,yp=208,_p=209,vp=210,bp=0,wp=1,Mp=2,Fl=3,Sp=4,Tp=5,Ep=6,Ap=7,Ec=0,Rp=1,Cp=2,_n=0,Pp=1,Lp=2,Ip=3,Dp=4,Np=5,Ef=300,Cs=301,Ps=302,kl=303,Bl=304,ma=306,$n=1e3,Qt=1001,Ir=1002,dt=1003,Vo=1004;var Er=1005;var vt=1006,Ac=1007;var gi=1008;var Vi=1009,Op=1010,Fp=1011,Af=1012,kp=1013,Zn=1014,di=1015,Dr=1016,Bp=1017,zp=1018,Ts=1020,Up=1021,qt=1023,Hp=1024,Vp=1025,jn=1026,Ls=1027,Gp=1028,Wp=1029,qp=1030,Xp=1031,Yp=1033,el=33776,tl=33777,nl=33778,il=33779,jh=35840,$h=35841,Qh=35842,eu=35843,Kp=36196,tu=37492,nu=37496,iu=37808,su=37809,ru=37810,ou=37811,au=37812,lu=37813,cu=37814,hu=37815,uu=37816,fu=37817,du=37818,pu=37819,mu=37820,gu=37821,sl=36492,Zp=36283,xu=36284,yu=36285,_u=36286,Rc=2200,Cc=2201,Jp=2202,Is=2300,Gi=2301,rl=2302,bs=2400,ws=2401,Go=2402,Pc=2500,jp=2501,Rf=0,ga=1,Kr=2,Qn=3e3,Ee=3001,$p=3200,Qp=3201,Lc=0,em=1;var In="srgb",Nr="srgb-linear",Cf="display-p3";var ol=7680;var tm=519,zl=35044;var vu="300 es",Ul=1035,ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,Ar=Math.PI/180,Or=180/Math.PI;function vn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[r&255]+Rt[r>>8&255]+Rt[r>>16&255]+Rt[r>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function bt(r,e,t){return Math.max(e,Math.min(t,r))}function Ic(r,e){return(r%e+e)%e}function nm(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function im(r,e,t){return r!==e?(t-r)/(e-r):0}function Rr(r,e,t){return(1-t)*r+t*e}function sm(r,e,t,n){return Rr(r,e,1-Math.exp(-t*n))}function rm(r,e=1){return e-Math.abs(Ic(r,e*2)-e)}function om(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function am(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function lm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function cm(r,e){return r+Math.random()*(e-r)}function hm(r){return r*(.5-Math.random())}function um(r){r!==void 0&&(bu=r);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fm(r){return r*Ar}function dm(r){return r*Or}function Hl(r){return(r&r-1)===0&&r!==0}function Pf(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Lf(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function pm(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(r,e){switch(e.constructor){case Float32Array:return r;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Je(r,e){switch(e.constructor){case Float32Array:return r;case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var sn={DEG2RAD:Ar,RAD2DEG:Or,generateUUID:vn,clamp:bt,euclideanModulo:Ic,mapLinear:nm,inverseLerp:im,lerp:Rr,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:lm,randFloat:cm,randFloatSpread:hm,seededRandom:um,degToRad:fm,radToDeg:dm,isPowerOfTwo:Hl,ceilPowerOfTwo:Pf,floorPowerOfTwo:Lf,setQuaternionFromProperEuler:pm,normalize:Je,denormalize:Jn},se=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class r{constructor(){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],p=i[0],m=i[3],y=i[6],_=i[1],x=i[4],v=i[7],M=i[2],R=i[5],P=i[8];return s[0]=o*p+a*_+l*M,s[3]=o*m+a*x+l*R,s[6]=o*y+a*v+l*P,s[1]=c*p+h*_+u*M,s[4]=c*m+h*x+u*R,s[7]=c*y+h*v+u*P,s[2]=f*p+d*_+g*M,s[5]=f*m+d*x+g*R,s[8]=f*y+d*v+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return e[0]=u*p,e[1]=(i*c-h*n)*p,e[2]=(a*n-i*o)*p,e[3]=f*p,e[4]=(h*t-i*l)*p,e[5]=(i*s-a*t)*p,e[6]=d*p,e[7]=(n*l-c*t)*p,e[8]=(o*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(al.makeScale(e,t)),this}rotate(e){return this.premultiply(al.makeRotation(-e)),this}translate(e,t){return this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},al=new zt;function If(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Fr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var Ce=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],g=s[o+2],p=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=p;return}if(u!==p||l!==f||c!==d||h!==g){let m=1-a,y=l*f+c*d+h*g+u*p,_=y>=0?1:-1,x=1-y*y;if(x>Number.EPSILON){let M=Math.sqrt(x),R=Math.atan2(M,y*_);m=Math.sin(m*R)/M,a=Math.sin(a*R)/M}let v=a*_;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+p*v,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*i-a*n,h=l*n+a*t-s*i,u=l*i+s*n-o*t,f=-s*t-o*n-a*i;return this.x=c*l+f*-s+h*-a-u*-o,this.y=h*l+f*-o+u*-s-c*-a,this.z=u*l+f*-a+c*-o-h*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new S,wu=new Ce;function Es(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function cl(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var mm=new zt().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),gm=new zt().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),pi=new S;function xm(r){return r.convertSRGBToLinear(),pi.set(r.r,r.g,r.b).applyMatrix3(gm),r.setRGB(pi.x,pi.y,pi.z)}function ym(r){return pi.set(r.r,r.g,r.b).applyMatrix3(mm),r.setRGB(pi.x,pi.y,pi.z).convertLinearToSRGB()}var _m={[Nr]:r=>r,[In]:r=>r.convertSRGBToLinear(),[Cf]:xm},vm={[Nr]:r=>r,[In]:r=>r.convertLinearToSRGB(),[Cf]:ym},Ft={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(r){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!r},get workingColorSpace(){return Nr},set workingColorSpace(r){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=_m[e],i=vm[t];if(n===void 0||i===void 0)throw new Error(`Unsupported color space conversion, "${e}" to "${t}".`);return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)}},is,Wo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{is===void 0&&(is=Fr("canvas")),is.width=e.width,is.height=e.height;let n=is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Es(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Es(t[n]/255)*255):t[n]=Es(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qo=class{constructor(e=null){this.isSource=!0,this.uuid=vn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(hl(i[o].image)):s.push(hl(i[o]))}else s=hl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function hl(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?Wo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bm=0,St=class r extends ei{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Qt,i=Qt,s=vt,o=gi,a=qt,l=Vi,c=r.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=vn(),this.name="",this.source=new qo(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Qt:e.x=e.x<0?0:1;break;case Ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Qt:e.y=e.y<0?0:1;break;case Ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}};St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=Ef;St.DEFAULT_ANISOTROPY=1;var Xe=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],p=l[2],m=l[6],y=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-p)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+p)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(d+1)/2,M=(y+1)/2,R=(h+f)/4,P=(u+p)/4,w=(g+m)/4;return x>v&&x>M?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=R/n,s=P/n):v>M?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=R/i,s=w/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=P/s,i=w/s),this.set(n,i,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-p)*(u-p)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-p)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tt=class extends ei{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t);let i={width:e,height:t,depth:1};this.texture=new St(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:vt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new qo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xo=class extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dt,this.minFilter=dt,this.wrapR=Qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vl=class extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dt,this.minFilter=dt,this.wrapR=Qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){let h=e[l],u=e[l+1],f=e[l+2];h<t&&(t=h),u<n&&(n=u),f<i&&(i=f),h>s&&(s=h),u>o&&(o=u),f>a&&(a=f)}return this.min.set(t,n,i),this.max.set(s,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){let h=e.getX(l),u=e.getY(l),f=e.getZ(l);h<t&&(t=h),u<n&&(n=u),f<i&&(i=f),h>s&&(s=h),u>o&&(o=u),f>a&&(a=f)}return this.min.set(t,n,i),this.max.set(s,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){let s=n.attributes.position;for(let o=0,a=s.count;o<a;o++)ki.fromBufferAttribute(s,o).applyMatrix4(e.matrixWorld),this.expandByPoint(ki)}else n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox),ul.applyMatrix4(e.matrixWorld),this.union(ul);let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),po.subVectors(this.max,fr),ss.subVectors(e.a,fr),rs.subVectors(e.b,fr),os.subVectors(e.c,fr),li.subVectors(rs,ss),ci.subVectors(os,rs),Bi.subVectors(ss,os);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Bi.z,Bi.y,li.z,0,-li.x,ci.z,0,-ci.x,Bi.z,0,-Bi.x,-li.y,li.x,0,-ci.y,ci.x,0,-Bi.y,Bi.x,0];return!fl(t,ss,rs,os,po)||(t=[1,0,0,0,1,0,0,0,1],!fl(t,ss,rs,os,po))?!1:(mo.crossVectors(li,ci),t=[mo.x,mo.y,mo.z],fl(t,ss,rs,os,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vn=[new S,new S,new S,new S,new S,new S,new S,new S],ki=new S,ul=new bn,ss=new S,rs=new S,os=new S,li=new S,ci=new S,Bi=new S,fr=new S,po=new S,mo=new S,zi=new S;function fl(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){zi.fromArray(r,s);let a=i.x*Math.abs(zi.x)+i.y*Math.abs(zi.y)+i.z*Math.abs(zi.z),l=e.dot(zi),c=t.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wm=new bn,dr=new S,dl=new S,ti=class{constructor(e=new S,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(dl)),this.expandByPoint(dr.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new S,pl=new S,go=new S,hi=new S,ml=new S,xo=new S,gl=new S,kr=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){pl.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(pl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=hi.dot(this.direction),l=-hi.dot(go),c=hi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let p=1/h;u*=p,f*=p,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(pl).addScaledVector(go,f),d}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,i,s){ml.subVectors(t,e),xo.subVectors(n,e),gl.crossVectors(ml,xo);let o=this.direction.dot(gl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);let l=a*this.direction.dot(xo.crossVectors(hi,xo));if(l<0)return null;let c=a*this.direction.dot(ml.cross(hi));if(c<0||l+c>o)return null;let h=-a*hi.dot(gl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class r{constructor(){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,s,o,a,l,c,h,u,f,d,g,p,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=i,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=h,y[10]=u,y[14]=f,y[3]=d,y[7]=g,y[11]=p,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/as.setFromMatrixColumn(e,0).length(),s=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,p=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-p*c,t[9]=-a*l,t[2]=p-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,p=c*u;t[0]=f+p*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=p+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,p=c*u;t[0]=f-p*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=p-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,p=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+p,t[1]=l*u,t[5]=p*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,p=a*c;t[0]=l*h,t[4]=p-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-p*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,p=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+p,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=p*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mm,e,Sm)}lookAt(e,t,n){let i=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),ui.crossVectors(n,jt),ui.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),ui.crossVectors(n,jt)),ui.normalize(),yo.crossVectors(jt,ui),i[0]=ui.x,i[4]=yo.x,i[8]=jt.x,i[1]=ui.y,i[5]=yo.y,i[9]=jt.y,i[2]=ui.z,i[6]=yo.z,i[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],p=n[6],m=n[10],y=n[14],_=n[3],x=n[7],v=n[11],M=n[15],R=i[0],P=i[4],w=i[8],E=i[12],I=i[1],W=i[5],k=i[9],O=i[13],D=i[2],H=i[6],B=i[10],U=i[14],F=i[3],X=i[7],Z=i[11],oe=i[15];return s[0]=o*R+a*I+l*D+c*F,s[4]=o*P+a*W+l*H+c*X,s[8]=o*w+a*k+l*B+c*Z,s[12]=o*E+a*O+l*U+c*oe,s[1]=h*R+u*I+f*D+d*F,s[5]=h*P+u*W+f*H+d*X,s[9]=h*w+u*k+f*B+d*Z,s[13]=h*E+u*O+f*U+d*oe,s[2]=g*R+p*I+m*D+y*F,s[6]=g*P+p*W+m*H+y*X,s[10]=g*w+p*k+m*B+y*Z,s[14]=g*E+p*O+m*U+y*oe,s[3]=_*R+x*I+v*D+M*F,s[7]=_*P+x*W+v*H+M*X,s[11]=_*w+x*k+v*B+M*Z,s[15]=_*E+x*O+v*U+M*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],p=e[7],m=e[11],y=e[15];return g*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+p*(+t*l*d-t*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+m*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+y*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],p=e[13],m=e[14],y=e[15],_=u*m*c-p*f*c+p*l*d-a*m*d-u*l*y+a*f*y,x=g*f*c-h*m*c-g*l*d+o*m*d+h*l*y-o*f*y,v=h*p*c-g*u*c+g*a*d-o*p*d-h*a*y+o*u*y,M=g*u*l-h*p*l-g*a*f+o*p*f+h*a*m-o*u*m,R=t*_+n*x+i*v+s*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return e[0]=_*P,e[1]=(p*f*s-u*m*s-p*i*d+n*m*d+u*i*y-n*f*y)*P,e[2]=(a*m*s-p*l*s+p*i*c-n*m*c-a*i*y+n*l*y)*P,e[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*P,e[4]=x*P,e[5]=(h*m*s-g*f*s+g*i*d-t*m*d-h*i*y+t*f*y)*P,e[6]=(g*l*s-o*m*s-g*i*c+t*m*c+o*i*y-t*l*y)*P,e[7]=(o*f*s-h*l*s+h*i*c-t*f*c-o*i*d+t*l*d)*P,e[8]=v*P,e[9]=(g*u*s-h*p*s-g*n*d+t*p*d+h*n*y-t*u*y)*P,e[10]=(o*p*s-g*a*s+g*n*c-t*p*c-o*n*y+t*a*y)*P,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*P,e[12]=M*P,e[13]=(h*p*i-g*u*i+g*n*f-t*p*f-h*n*m+t*u*m)*P,e[14]=(g*a*i-o*p*i-g*n*l+t*p*l+o*n*m-t*a*m)*P,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,p=o*h,m=o*u,y=a*u,_=l*c,x=l*h,v=l*u,M=n.x,R=n.y,P=n.z;return i[0]=(1-(p+y))*M,i[1]=(d+v)*M,i[2]=(g-x)*M,i[3]=0,i[4]=(d-v)*R,i[5]=(1-(f+y))*R,i[6]=(m+_)*R,i[7]=0,i[8]=(g+x)*P,i[9]=(m-_)*P,i[10]=(1-(f+p))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=as.set(i[0],i[1],i[2]).length(),o=as.set(i[4],i[5],i[6]).length(),a=as.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],gn.copy(this);let c=1/s,h=1/o,u=1/a;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o){let a=this.elements,l=2*s/(t-e),c=2*s/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i),f=-(o+s)/(o-s),d=-2*o*s/(o-s);return a[0]=l,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=c,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=d,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,s,o){let a=this.elements,l=1/(t-e),c=1/(n-i),h=1/(o-s),u=(t+e)*l,f=(n+i)*c,d=(o+s)*h;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-u,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=-2*h,a[14]=-d,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new S,gn=new _e,Mm=new S(0,0,0),Sm=new S(1,1,1),ui=new S,yo=new S,jt=new S,Mu=new _e,Su=new Ce,xi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tm=0,Tu=new S,ls=new Ce,Wn=new _e,_o=new S,pr=new S,Em=new S,Am=new Ce,Eu=new S(1,0,0),Au=new S(0,1,0),Ru=new S(0,0,1),Rm={type:"added"},Cu={type:"removed"},et=class r extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new S,t=new xi,n=new Ce,i=new S(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new zt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(Ru,e)}translateOnAxis(e,t){return Tu.copy(e).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(Ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_o.copy(e):_o.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(pr,_o,this.up):Wn.lookAt(_o,pr,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),ls.setFromRotationMatrix(Wn),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Rm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cu)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){let t=this.children[e];t.parent=null,t.dispatchEvent(Cu)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,Em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++){let a=i[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};et.DEFAULT_UP=new S(0,1,0);et.DEFAULT_MATRIX_AUTO_UPDATE=!0;et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new S,qn=new S,xl=new S,Xn=new S,cs=new S,hs=new S,Pu=new S,yl=new S,_l=new S,vl=new S,As=class r{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xn.subVectors(e,t),i.cross(xn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){xn.subVectors(i,t),qn.subVectors(n,t),xl.subVectors(e,t);let o=xn.dot(xn),a=xn.dot(qn),l=xn.dot(xl),c=qn.dot(qn),h=qn.dot(xl),u=o*c-a*a;if(u===0)return s.set(-2,-1,-1);let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn),Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getUV(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Xn),l.set(0,0),l.addScaledVector(s,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l}static isFrontFacing(e,t,n,i){return xn.subVectors(n,t),qn.subVectors(e,t),xn.cross(qn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),xn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return r.getUV(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;cs.subVectors(i,n),hs.subVectors(s,n),yl.subVectors(e,n);let l=cs.dot(yl),c=hs.dot(yl);if(l<=0&&c<=0)return t.copy(n);_l.subVectors(e,i);let h=cs.dot(_l),u=hs.dot(_l);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(cs,o);vl.subVectors(e,s);let d=cs.dot(vl),g=hs.dot(vl);if(g>=0&&d<=g)return t.copy(s);let p=d*c-l*g;if(p<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(hs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Pu.subVectors(s,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Pu,a);let y=1/(m+p+f);return o=p*y,a=f*y,t.copy(n).addScaledVector(cs,o).addScaledVector(hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cm=0,Ht=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=Ss,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Sf,this.blendDst=Tf,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Fl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}let i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},vo={h:0,s:0,l:0};function bl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var he=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ft.workingColorSpace){if(e=Ic(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=bl(o,s,e+1/3),this.g=bl(o,s,e),this.b=bl(o,s,e-1/3)}return Ft.toWorkingColorSpace(this,i),this}setStyle(e,t=In){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(s[1],10))/255,this.g=Math.min(255,parseInt(s[2],10))/255,this.b=Math.min(255,parseInt(s[3],10))/255,Ft.toWorkingColorSpace(this,t),n(s[4]),this;if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(s[1],10))/100,this.g=Math.min(100,parseInt(s[2],10))/100,this.b=Math.min(100,parseInt(s[3],10))/100,Ft.toWorkingColorSpace(this,t),n(s[4]),this;break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){let l=parseFloat(s[1])/360,c=parseFloat(s[2])/100,h=parseFloat(s[3])/100;return n(s[4]),this.setHSL(l,c,h,t)}break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.r=parseInt(s.charAt(0)+s.charAt(0),16)/255,this.g=parseInt(s.charAt(1)+s.charAt(1),16)/255,this.b=parseInt(s.charAt(2)+s.charAt(2),16)/255,Ft.toWorkingColorSpace(this,t),this;if(o===6)return this.r=parseInt(s.charAt(0)+s.charAt(1),16)/255,this.g=parseInt(s.charAt(2)+s.charAt(3),16)/255,this.b=parseInt(s.charAt(4)+s.charAt(5),16)/255,Ft.toWorkingColorSpace(this,t),this;console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let n=Df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}copyLinearToSRGB(e){return this.r=cl(e.r),this.g=cl(e.g),this.b=cl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return Ft.fromWorkingColorSpace(Ct.copy(this),e),bt(Ct.r*255,0,255)<<16^bt(Ct.g*255,0,255)<<8^bt(Ct.b*255,0,255)<<0}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(Ct.copy(this),t);let n=Ct.r,i=Ct.g,s=Ct.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=In){Ft.fromWorkingColorSpace(Ct.copy(this),e);let t=Ct.r,n=Ct.g,i=Ct.b;return e!==In?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${t*255|0},${n*255|0},${i*255|0})`}offsetHSL(e,t,n){return this.getHSL(yn),yn.h+=e,yn.s+=t,yn.l+=n,this.setHSL(yn.h,yn.s,yn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yn),e.getHSL(vo);let n=Rr(yn.h,vo.h,t),i=Rr(yn.s,vo.s,t),s=Rr(yn.l,vo.l,t);return this.setHSL(n,i,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new he;he.NAMES=Df;var Ye=class extends Ht{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ht=new S,bo=new se,Ke=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zl,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zl&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}};var Ko=class extends Ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zo=class extends Ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Ke{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Pm=0,on=new _e,wl=new et,us=new S,$t=new bn,mr=new bn,_t=new S,Qe=class r extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(If(e)?Zo:Ko)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new zt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return wl.lookAt(e),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ve(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];$t.setFromBufferAttribute(s),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new S,1/0);return}if(e){let n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(_t.addVectors($t.min,mr.min),$t.expandByPoint(_t),_t.addVectors($t.max,mr.max),$t.expandByPoint(_t)):($t.expandByPoint(mr.min),$t.expandByPoint(mr.max))}$t.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)_t.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(_t));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_t.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(e,c),_t.add(us)),i=Math.max(i,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,s=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let I=0;I<a;I++)c[I]=new S,h[I]=new S;let u=new S,f=new S,d=new S,g=new se,p=new se,m=new se,y=new S,_=new S;function x(I,W,k){u.fromArray(i,I*3),f.fromArray(i,W*3),d.fromArray(i,k*3),g.fromArray(o,I*2),p.fromArray(o,W*2),m.fromArray(o,k*2),f.sub(u),d.sub(u),p.sub(g),m.sub(g);let O=1/(p.x*m.y-m.x*p.y);isFinite(O)&&(y.copy(f).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(O),_.copy(d).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(O),c[I].add(y),c[W].add(y),c[k].add(y),h[I].add(_),h[W].add(_),h[k].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let I=0,W=v.length;I<W;++I){let k=v[I],O=k.start,D=k.count;for(let H=O,B=O+D;H<B;H+=3)x(n[H+0],n[H+1],n[H+2])}let M=new S,R=new S,P=new S,w=new S;function E(I){P.fromArray(s,I*3),w.copy(P);let W=c[I];M.copy(W),M.sub(P.multiplyScalar(P.dot(W))).normalize(),R.crossVectors(w,W);let O=R.dot(h[I])<0?-1:1;l[I*4]=M.x,l[I*4+1]=M.y,l[I*4+2]=M.z,l[I*4+3]=O}for(let I=0,W=v.length;I<W;++I){let k=v[I],O=k.start,D=k.count;for(let H=O,B=O+D;H<B;H+=3)E(n[H+0]),E(n[H+1]),E(n[H+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new S,s=new S,o=new S,a=new S,l=new S,c=new S,h=new S,u=new S;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),p=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let p=0,m=l.length;p<m;p++){a.isInterleavedBufferAttribute?d=l[p]*a.data.stride+a.offset:d=l[p]*h;for(let y=0;y<h;y++)f[g++]=c[d++]}return new Ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lu=new _e,Ln=new kr,wo=new ti,Iu=new S,gr=new S,xr=new S,yr=new S,Ml=new S,Mo=new S,So=new se,To=new se,Eo=new se,Sl=new S,Ao=new S,ye=class extends et{constructor(e=new Qe,t=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Mo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Ml.fromBufferAttribute(u,e),o?Mo.addScaledVector(Ml,h):Mo.addScaledVector(Ml.sub(t),h))}t.add(Mo)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),Ln.copy(e.ray).recast(e.near),wo.containsPoint(Ln.origin)===!1&&(Ln.intersectSphere(wo,Iu)===null||Ln.origin.distanceToSquared(Iu)>(e.far-e.near)**2))||(Lu.copy(s).invert(),Ln.copy(e.ray).applyMatrix4(Lu),n.boundingBox!==null&&Ln.intersectsBox(n.boundingBox)===!1))return;let o,a=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv2,u=n.groups,f=n.drawRange;if(a!==null)if(Array.isArray(i))for(let d=0,g=u.length;d<g;d++){let p=u[d],m=i[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,v=_;x<v;x+=3){let M=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);o=Ro(this,m,e,Ln,c,h,M,R,P),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=p.materialIndex,t.push(o))}}else{let d=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=d,m=g;p<m;p+=3){let y=a.getX(p),_=a.getX(p+1),x=a.getX(p+2);o=Ro(this,i,e,Ln,c,h,y,_,x),o&&(o.faceIndex=Math.floor(p/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let d=0,g=u.length;d<g;d++){let p=u[d],m=i[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,v=_;x<v;x+=3){let M=x,R=x+1,P=x+2;o=Ro(this,m,e,Ln,c,h,M,R,P),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=p.materialIndex,t.push(o))}}else{let d=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=d,m=g;p<m;p+=3){let y=p,_=p+1,x=p+2;o=Ro(this,i,e,Ln,c,h,y,_,x),o&&(o.faceIndex=Math.floor(p/3),t.push(o))}}}};function Lm(r,e,t,n,i,s,o,a){let l;if(e.side===Mt?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Nn,a),l===null)return null;Ao.copy(a),Ao.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ao);return c<t.near||c>t.far?null:{distance:c,point:Ao.clone(),object:r}}function Ro(r,e,t,n,i,s,o,a,l){r.getVertexPosition(o,gr),r.getVertexPosition(a,xr),r.getVertexPosition(l,yr);let c=Lm(r,e,t,n,gr,xr,yr,Sl);if(c){i&&(So.fromBufferAttribute(i,o),To.fromBufferAttribute(i,a),Eo.fromBufferAttribute(i,l),c.uv=As.getUV(Sl,gr,xr,yr,So,To,Eo,new se)),s&&(So.fromBufferAttribute(s,o),To.fromBufferAttribute(s,a),Eo.fromBufferAttribute(s,l),c.uv2=As.getUV(Sl,gr,xr,yr,So,To,Eo,new se));let h={a:o,b:a,c:l,normal:new S,materialIndex:0};As.getNormal(gr,xr,yr,h.normal),c.face=h}return c}var Lt=class r extends Qe{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function g(p,m,y,_,x,v,M,R,P,w,E){let I=v/P,W=M/w,k=v/2,O=M/2,D=R/2,H=P+1,B=w+1,U=0,F=0,X=new S;for(let Z=0;Z<B;Z++){let oe=Z*W-O;for(let G=0;G<H;G++){let $=G*I-k;X[p]=$*_,X[m]=oe*x,X[y]=D,c.push(X.x,X.y,X.z),X[p]=0,X[m]=0,X[y]=R>0?1:-1,h.push(X.x,X.y,X.z),u.push(G/P),u.push(1-Z/w),U+=1}}for(let Z=0;Z<w;Z++)for(let oe=0;oe<P;oe++){let G=f+oe+H*Z,$=f+oe+H*(Z+1),ie=f+(oe+1)+H*(Z+1),L=f+(oe+1)+H*Z;l.push(G,$,L),l.push($,ie,L),F+=6}a.addGroup(d,F,E),d+=F,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Bt(r){let e={};for(let t=0;t<r.length;t++){let n=Ds(r[t]);for(let i in n)e[i]=n[i]}return e}function Im(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Nf(r){return r.getRenderTarget()===null&&r.outputEncoding===Ee?In:Nr}var Ws={clone:Ds,merge:Bt},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends Ht{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jo=class extends et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ut=class extends Jo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=-90,ds=1,Gl=class extends et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;let i=new ut(fs,ds,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);let s=new ut(fs,ds,e,t);s.layers=this.layers,s.up.set(0,1,0),s.lookAt(-1,0,0),this.add(s);let o=new ut(fs,ds,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);let a=new ut(fs,ds,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);let l=new ut(fs,ds,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);let c=new ut(fs,ds,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();let n=this.renderTarget,[i,s,o,a,l,c]=this.children,h=e.getRenderTarget(),u=e.toneMapping,f=e.xr.enabled;e.toneMapping=_n,e.xr.enabled=!1;let d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=d,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(h),e.toneMapping=u,e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},jo=class extends St{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Cs,super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wl=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new jo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Lt(5,5,5),s=new Et({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mt,blending:mi});s.uniforms.tEquirect.value=t;let o=new ye(i,s),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=vt),new Gl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Tl=new S,Om=new S,Fm=new zt,Kn=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Tl.subVectors(n,t).cross(Om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fm.getNormalMatrix(e),i=this.coplanarPoint(Tl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new ti,Co=new S,Br=class{constructor(e=new Kn,t=new Kn,n=new Kn,i=new Kn,s=new Kn,o=new Kn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){let t=this.planes,n=e.elements,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7],f=n[8],d=n[9],g=n[10],p=n[11],m=n[12],y=n[13],_=n[14],x=n[15];return t[0].setComponents(a-i,u-l,p-f,x-m).normalize(),t[1].setComponents(a+i,u+l,p+f,x+m).normalize(),t[2].setComponents(a+s,u+c,p+d,x+y).normalize(),t[3].setComponents(a-s,u-c,p-d,x-y).normalize(),t[4].setComponents(a-o,u-h,p-g,x-_).normalize(),t[5].setComponents(a+o,u+h,p+g,x+_).normalize(),this}intersectsObject(e){let t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Co.x=i.normal.x>0?e.max.x:e.min.x,Co.y=i.normal.y>0?e.max.y:e.min.y,Co.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Of(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function km(r,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,f=c.usage,d=r.createBuffer();r.bindBuffer(h,d),r.bufferData(h,u,f),c.onUploadCallback();let g;if(u instanceof Float32Array)g=5126;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=5123;else if(u instanceof Int16Array)g=5122;else if(u instanceof Uint32Array)g=5125;else if(u instanceof Int32Array)g=5124;else if(u instanceof Int8Array)g=5120;else if(u instanceof Uint8Array)g=5121;else if(u instanceof Uint8ClampedArray)g=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version}}function s(c,h,u){let f=h.array,d=h.updateRange;r.bindBuffer(u,c),d.count===-1?r.bufferSubData(u,0,f):(t?r.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):r.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(r.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u===void 0?n.set(c,i(c,h)):u.version<c.version&&(s(u.buffer,c,h),u.version=c.version)}return{get:o,remove:a,update:l}}var en=class r extends Qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],p=[],m=[];for(let y=0;y<h;y++){let _=y*f-o;for(let x=0;x<c;x++){let v=x*u-s;g.push(v,-_,0),p.push(0,0,1),m.push(x/a),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let _=0;_<a;_++){let x=_+c*y,v=_+c*(y+1),M=_+1+c*(y+1),R=_+1+c*y;d.push(x,v,R),d.push(v,M,R)}this.setIndex(d),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(p,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm="vec3 transformed = vec3( position );",qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Km=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ig=`#define PI 3.141592653589793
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
}`,sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#endif`,Ag=`#if defined( USE_ENVMAP )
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
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Dg=`struct PhysicalMaterial {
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
}`,Ng=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,kg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kg=`#ifdef USE_MORPHNORMALS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,$g=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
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
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,P0=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,L0=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,I0=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,D0=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,N0=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,V0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,K0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,$0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,ex=`#define MATCAP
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
}`,tx=`#define MATCAP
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
}`,nx=`#define NORMAL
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
}`,ix=`#define NORMAL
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
}`,sx=`#define PHONG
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
}`,rx=`#define PHONG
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
}`,ox=`#define STANDARD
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
}`,ax=`#define STANDARD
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
}`,lx=`#define TOON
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
}`,cx=`#define TOON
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
}`,hx=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,dx=`uniform vec3 color;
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
}`,px=`uniform float rotation;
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
}`,mx=`uniform vec3 diffuse;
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
}`,De={alphamap_fragment:Bm,alphamap_pars_fragment:zm,alphatest_fragment:Um,alphatest_pars_fragment:Hm,aomap_fragment:Vm,aomap_pars_fragment:Gm,begin_vertex:Wm,beginnormal_vertex:qm,bsdfs:Xm,iridescence_fragment:Ym,bumpmap_pars_fragment:Km,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:$m,color_fragment:Qm,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,encodings_fragment:hg,encodings_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:dg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Ag,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:yg,fog_fragment:_g,fog_pars_fragment:vg,gradientmap_pars_fragment:bg,lightmap_fragment:wg,lightmap_pars_fragment:Mg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:Tg,lights_pars_begin:Eg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Pg,lights_phong_pars_fragment:Lg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ng,lights_fragment_maps:Og,lights_fragment_end:Fg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Ug,map_fragment:Hg,map_pars_fragment:Vg,map_particle_fragment:Gg,map_particle_pars_fragment:Wg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:Xg,morphcolor_vertex:Yg,morphnormal_vertex:Kg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:jg,normal_fragment_maps:$g,normal_pars_fragment:Qg,normal_pars_vertex:e0,normal_vertex:t0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:o0,output_fragment:a0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:h0,dithering_fragment:u0,dithering_pars_fragment:f0,roughnessmap_fragment:d0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:x0,shadowmask_pars_fragment:y0,skinbase_vertex:_0,skinning_pars_vertex:v0,skinning_vertex:b0,skinnormal_vertex:w0,specularmap_fragment:M0,specularmap_pars_fragment:S0,tonemapping_fragment:T0,tonemapping_pars_fragment:E0,transmission_fragment:A0,transmission_pars_fragment:R0,uv_pars_fragment:C0,uv_pars_vertex:P0,uv_vertex:L0,uv2_pars_fragment:I0,uv2_pars_vertex:D0,uv2_vertex:N0,worldpos_vertex:O0,background_vert:F0,background_frag:k0,backgroundCube_vert:B0,backgroundCube_frag:z0,cube_vert:U0,cube_frag:H0,depth_vert:V0,depth_frag:G0,distanceRGBA_vert:W0,distanceRGBA_frag:q0,equirect_vert:X0,equirect_frag:Y0,linedashed_vert:K0,linedashed_frag:Z0,meshbasic_vert:J0,meshbasic_frag:j0,meshlambert_vert:$0,meshlambert_frag:Q0,meshmatcap_vert:ex,meshmatcap_frag:tx,meshnormal_vert:nx,meshnormal_frag:ix,meshphong_vert:sx,meshphong_frag:rx,meshphysical_vert:ox,meshphysical_frag:ax,meshtoon_vert:lx,meshtoon_frag:cx,points_vert:hx,points_frag:ux,shadow_vert:fx,shadow_frag:dx,sprite_vert:px,sprite_frag:mx},ce={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new zt},uv2Transform:{value:new zt},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new zt}}},Dn={basic:{uniforms:Bt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Bt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new he(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Bt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Bt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Bt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new he(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Bt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Bt([ce.points,ce.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Bt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Bt([ce.common,ce.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Bt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Bt([ce.sprite,ce.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:Bt([ce.common,ce.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:Bt([ce.lights,ce.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Dn.physical={uniforms:Bt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new se(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Po={r:0,b:0,g:0};function gx(r,e,t,n,i,s,o){let a=new he(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(m,y){let _=!1,x=y.isScene===!0?y.background:null;x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x));let v=r.xr,M=v.getSession&&v.getSession();M&&M.environmentBlendMode==="additive"&&(x=null),x===null?p(a,l):x&&x.isColor&&(p(x,1),_=!0),(r.autoClear||_)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ma)?(h===void 0&&(h=new ye(new Lt(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Ds(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=x.encoding!==Ee,(u!==x||f!==x.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=r.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ye(new en(2,2),new Et({name:"BackgroundMaterial",uniforms:Ds(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=x.encoding!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function p(m,y){m.getRGB(Po,Nf(r)),n.buffers.color.setClear(Po.r,Po.g,Po.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(m,y=1){a.set(m),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,p(a,l)},render:g}}function xx(r,e,t,n){let i=r.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=m(null),c=l,h=!1;function u(D,H,B,U,F){let X=!1;if(o){let Z=p(U,B,H);c!==Z&&(c=Z,d(c.object)),X=y(D,U,B,F),X&&_(D,U,B,F)}else{let Z=H.wireframe===!0;(c.geometry!==U.id||c.program!==B.id||c.wireframe!==Z)&&(c.geometry=U.id,c.program=B.id,c.wireframe=Z,X=!0)}F!==null&&t.update(F,34963),(X||h)&&(h=!1,w(D,H,B,U),F!==null&&r.bindBuffer(34963,t.get(F).buffer))}function f(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function d(D){return n.isWebGL2?r.bindVertexArray(D):s.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?r.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function p(D,H,B){let U=B.wireframe===!0,F=a[D.id];F===void 0&&(F={},a[D.id]=F);let X=F[H.id];X===void 0&&(X={},F[H.id]=X);let Z=X[U];return Z===void 0&&(Z=m(f()),X[U]=Z),Z}function m(D){let H=[],B=[],U=[];for(let F=0;F<i;F++)H[F]=0,B[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:B,attributeDivisors:U,object:D,attributes:{},index:null}}function y(D,H,B,U){let F=c.attributes,X=H.attributes,Z=0,oe=B.getAttributes();for(let G in oe)if(oe[G].location>=0){let ie=F[G],L=X[G];if(L===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(L=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(L=D.instanceColor)),ie===void 0||ie.attribute!==L||L&&ie.data!==L.data)return!0;Z++}return c.attributesNum!==Z||c.index!==U}function _(D,H,B,U){let F={},X=H.attributes,Z=0,oe=B.getAttributes();for(let G in oe)if(oe[G].location>=0){let ie=X[G];ie===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor));let L={};L.attribute=ie,ie&&ie.data&&(L.data=ie.data),F[G]=L,Z++}c.attributes=F,c.attributesNum=Z,c.index=U}function x(){let D=c.newAttributes;for(let H=0,B=D.length;H<B;H++)D[H]=0}function v(D){M(D,0)}function M(D,H){let B=c.newAttributes,U=c.enabledAttributes,F=c.attributeDivisors;B[D]=1,U[D]===0&&(r.enableVertexAttribArray(D),U[D]=1),F[D]!==H&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,H),F[D]=H)}function R(){let D=c.newAttributes,H=c.enabledAttributes;for(let B=0,U=H.length;B<U;B++)H[B]!==D[B]&&(r.disableVertexAttribArray(B),H[B]=0)}function P(D,H,B,U,F,X){n.isWebGL2===!0&&(B===5124||B===5125)?r.vertexAttribIPointer(D,H,B,F,X):r.vertexAttribPointer(D,H,B,U,F,X)}function w(D,H,B,U){if(n.isWebGL2===!1&&(D.isInstancedMesh||U.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let F=U.attributes,X=B.getAttributes(),Z=H.defaultAttributeValues;for(let oe in X){let G=X[oe];if(G.location>=0){let $=F[oe];if($===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let ie=$.normalized,L=$.itemSize,ee=t.get($);if(ee===void 0)continue;let te=ee.buffer,re=ee.type,fe=ee.bytesPerElement;if($.isInterleavedBufferAttribute){let xe=$.data,Ie=xe.stride,Ne=$.offset;if(xe.isInstancedInterleavedBuffer){for(let qe=0;qe<G.locationSize;qe++)M(G.location+qe,xe.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let qe=0;qe<G.locationSize;qe++)v(G.location+qe);r.bindBuffer(34962,te);for(let qe=0;qe<G.locationSize;qe++)P(G.location+qe,L/G.locationSize,re,ie,Ie*fe,(Ne+L/G.locationSize*qe)*fe)}else{if($.isInstancedBufferAttribute){for(let xe=0;xe<G.locationSize;xe++)M(G.location+xe,$.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xe=0;xe<G.locationSize;xe++)v(G.location+xe);r.bindBuffer(34962,te);for(let xe=0;xe<G.locationSize;xe++)P(G.location+xe,L/G.locationSize,re,ie,L*fe,L/G.locationSize*xe*fe)}}else if(Z!==void 0){let ie=Z[oe];if(ie!==void 0)switch(ie.length){case 2:r.vertexAttrib2fv(G.location,ie);break;case 3:r.vertexAttrib3fv(G.location,ie);break;case 4:r.vertexAttrib4fv(G.location,ie);break;default:r.vertexAttrib1fv(G.location,ie)}}}}R()}function E(){k();for(let D in a){let H=a[D];for(let B in H){let U=H[B];for(let F in U)g(U[F].object),delete U[F];delete H[B]}delete a[D]}}function I(D){if(a[D.id]===void 0)return;let H=a[D.id];for(let B in H){let U=H[B];for(let F in U)g(U[F].object),delete U[F];delete H[B]}delete a[D.id]}function W(D){for(let H in a){let B=a[H];if(B[D.id]===void 0)continue;let U=B[D.id];for(let F in U)g(U[F].object),delete U[F];delete B[D.id]}}function k(){O(),h=!0,c!==l&&(c=l,d(c.object))}function O(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:k,resetDefaultState:O,dispose:E,releaseStatesOfGeometry:I,releaseStatesOfProgram:W,initAttributes:x,enableAttribute:v,disableUnusedAttributes:R}}function yx(r,e,t,n){let i=n.isWebGL2,s;function o(c){s=c}function a(c,h){r.drawArrays(s,c,h),t.update(h,s,1)}function l(c,h,u){if(u===0)return;let f,d;if(i)f=r,d="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[d](s,c,h,u),t.update(h,s,u)}this.setMode=o,this.render=a,this.renderInstances=l}function _x(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(P){if(P==="highp"){if(r.getShaderPrecisionFormat(35633,36338).precision>0&&r.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(35633,36337).precision>0&&r.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&r instanceof WebGL2RenderingContext,a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=r.getParameter(34930),f=r.getParameter(35660),d=r.getParameter(3379),g=r.getParameter(34076),p=r.getParameter(34921),m=r.getParameter(36347),y=r.getParameter(36348),_=r.getParameter(36349),x=f>0,v=o||e.has("OES_texture_float"),M=x&&v,R=o?r.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:v,floatVertexTextures:M,maxSamples:R}}function vx(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Kn,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,p=u.clipIntersection,m=u.clipShadows,y=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let _=s?0:n,x=_*4,v=y.clippingState||null;l.value=v,v=h(g,f,x,d);for(let M=0;M!==x;++M)v[M]=t[M];y.clippingState=v,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let p=u!==null?u.length:0,m=null;if(p!==0){if(m=l.value,g!==!0||m===null){let y=d+p*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<y)&&(m=new Float32Array(y));for(let x=0,v=d;x!==p;++x,v+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,m}}function bx(r){let e=new WeakMap;function t(o,a){return a===kl?o.mapping=Cs:a===Bl&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){let a=o.mapping;if(a===kl||a===Bl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wl(l.height/2);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var yi=class extends Jo{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ms=4,Du=[.125,.215,.35,.446,.526,.582],Hi=20,El=new yi,Nu=new he,Al=null,Ui=(1+Math.sqrt(5))/2,ms=1/Ui,Ou=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,Ui,ms),new S(0,Ui,-ms),new S(ms,0,Ui),new S(-ms,0,Ui),new S(Ui,ms,0),new S(-Ui,ms,0)],Ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Al=this._renderer.getRenderTarget(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al),e.scissorTest=!1,Lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:Dr,format:qt,encoding:Qn,depthBuffer:!1},i=Fu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wx(s)),this._blurMaterial=Mx(s,e,t)}return i}_compileMaterial(e){let t=new ye(this._lodPlanes[0],e);this._renderer.compile(t,El)}_sceneToCubeUV(e,t,n,i){let a=new ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Nu),h.toneMapping=_n,h.autoClear=!1;let d=new Ye({name:"PMREM.Background",side:Mt,depthWrite:!1,depthTest:!1}),g=new ye(new Lt,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Nu),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(a.up.set(0,l[y],0),a.lookAt(c[y],0,0)):_===1?(a.up.set(0,0,l[y]),a.lookAt(0,c[y],0)):(a.up.set(0,l[y],0),a.lookAt(0,0,c[y]));let x=this._cubeSize;Lo(i,_*x,y>2?x:0,x,x),h.setRenderTarget(i),p&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Cs||e.mapping===Ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Lo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,El)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Ou[(i-1)%Ou.length];this._blur(e,i-1,i,s,o)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ye(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Hi-1),p=s/g,m=isFinite(s)?1+Math.floor(h*p):Hi;m>Hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);let y=[],_=0;for(let P=0;P<Hi;++P){let w=P/p,E=Math.exp(-w*w/2);y.push(E),P===0?_+=E:P<m&&(_+=2*E)}for(let P=0;P<y.length;P++)y[P]=y[P]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=y,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let v=this._sizeLods[i],M=3*v*(i>x-Ms?i-x+Ms:0),R=4*(this._cubeSize-v);Lo(t,M,R,3*v,2*v),l.setRenderTarget(t),l.render(u,El)}};function wx(r){let e=[],t=[],n=[],i=r,s=r-Ms+1+Du.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Ms?l=Du[o-r+Ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,p=3,m=2,y=1,_=new Float32Array(p*g*d),x=new Float32Array(m*g*d),v=new Float32Array(y*g*d);for(let R=0;R<d;R++){let P=R%3*2/3-1,w=R>2?0:-1,E=[P,w,0,P+2/3,w,0,P+2/3,w+1,0,P,w,0,P+2/3,w+1,0,P,w+1,0];_.set(E,p*g*R),x.set(f,m*g*R);let I=[R,R,R,R,R,R];v.set(I,y*g*R)}let M=new Qe;M.setAttribute("position",new Ke(_,p)),M.setAttribute("uv",new Ke(x,m)),M.setAttribute("faceIndex",new Ke(v,y)),e.push(M),i>Ms&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fu(r,e,t){let n=new Tt(r,e,t);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Mx(r,e,t){let n=new Float32Array(Hi),i=new S(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ku(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Bu(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function Sx(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===kl||l===Bl,h=l===Cs||l===Ps;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Ns(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new Ns(r));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Tx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ex(r,e,t,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],34962);let d=u.morphAttributes;for(let g in d){let p=d[g];for(let m=0,y=p.length;m<y;m++)e.update(p[m],34962)}}function c(u){let f=[],d=u.index,g=u.attributes.position,p=0;if(d!==null){let _=d.array;p=d.version;for(let x=0,v=_.length;x<v;x+=3){let M=_[x+0],R=_[x+1],P=_[x+2];f.push(M,R,R,P,P,M)}}else{let _=g.array;p=g.version;for(let x=0,v=_.length/3-1;x<v;x+=3){let M=x+0,R=x+1,P=x+2;f.push(M,R,R,P,P,M)}}let m=new(If(f)?Zo:Ko)(f,1);m.version=p;let y=s.get(u);y&&e.remove(y),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ax(r,e,t,n){let i=n.isWebGL2,s;function o(f){s=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,d){r.drawElements(s,d,a,f*l),t.update(d,s,1)}function u(f,d,g){if(g===0)return;let p,m;if(i)p=r,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](s,d,a,f*l,g),t.update(d,s,g)}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u}function Rx(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(s/3);break;case 1:t.lines+=a*(s/2);break;case 3:t.lines+=a*(s-1);break;case 2:t.lines+=a*s;break;case 0:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Cx(r,e){return r[0]-e[0]}function Px(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Lx(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,o=new Xe,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,p=s.get(h);if(p===void 0||p.count!==g){let D=function(){k.dispose(),s.delete(h),h.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let _=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],w=0;_===!0&&(w=1),x===!0&&(w=2),v===!0&&(w=3);let E=h.attributes.position.count*w,I=1;E>e.maxTextureSize&&(I=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let W=new Float32Array(E*I*4*g),k=new Xo(W,E,I,g);k.type=di,k.needsUpdate=!0;let O=w*4;for(let H=0;H<g;H++){let B=M[H],U=R[H],F=P[H],X=E*I*4*H;for(let Z=0;Z<B.count;Z++){let oe=Z*O;_===!0&&(o.fromBufferAttribute(B,Z),W[X+oe+0]=o.x,W[X+oe+1]=o.y,W[X+oe+2]=o.z,W[X+oe+3]=0),x===!0&&(o.fromBufferAttribute(U,Z),W[X+oe+4]=o.x,W[X+oe+5]=o.y,W[X+oe+6]=o.z,W[X+oe+7]=0),v===!0&&(o.fromBufferAttribute(F,Z),W[X+oe+8]=o.x,W[X+oe+9]=o.y,W[X+oe+10]=o.z,W[X+oe+11]=F.itemSize===4?o.w:1)}}p={count:g,texture:k,size:new se(E,I)},s.set(h,p),h.addEventListener("dispose",D)}let m=0;for(let _=0;_<f.length;_++)m+=f[_];let y=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(r,"morphTargetBaseInfluence",y),u.getUniforms().setValue(r,"morphTargetInfluences",f),u.getUniforms().setValue(r,"morphTargetsTexture",p.texture,t),u.getUniforms().setValue(r,"morphTargetsTextureSize",p.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<d;x++){let v=g[x];v[0]=x,v[1]=f[x]}g.sort(Px);for(let x=0;x<8;x++)x<d&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Cx);let p=h.morphAttributes.position,m=h.morphAttributes.normal,y=0;for(let x=0;x<8;x++){let v=a[x],M=v[0],R=v[1];M!==Number.MAX_SAFE_INTEGER&&R?(p&&h.getAttribute("morphTarget"+x)!==p[M]&&h.setAttribute("morphTarget"+x,p[M]),m&&h.getAttribute("morphNormal"+x)!==m[M]&&h.setAttribute("morphNormal"+x,m[M]),i[x]=R,y+=R):(p&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let _=h.morphTargetsRelative?1:1-y;u.getUniforms().setValue(r,"morphTargetBaseInfluence",_),u.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:l}}function Ix(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);return i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Ff=new St,kf=new Xo,Bf=new Vl,zf=new jo,zu=[],Uu=[],Hu=new Float32Array(16),Vu=new Float32Array(9),Gu=new Float32Array(4);function qs(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=zu[i];if(s===void 0&&(s=new Float32Array(i),zu[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function pt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function mt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function xa(r,e){let t=Uu[e];t===void 0&&(t=new Int32Array(e),Uu[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Dx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Nx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2fv(this.addr,e),mt(t,e)}}function Ox(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;r.uniform3fv(this.addr,e),mt(t,e)}}function Fx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4fv(this.addr,e),mt(t,e)}}function kx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Gu.set(n),r.uniformMatrix2fv(this.addr,!1,Gu),mt(t,n)}}function Bx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Vu.set(n),r.uniformMatrix3fv(this.addr,!1,Vu),mt(t,n)}}function zx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Hu.set(n),r.uniformMatrix4fv(this.addr,!1,Hu),mt(t,n)}}function Ux(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Hx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2iv(this.addr,e),mt(t,e)}}function Vx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;r.uniform3iv(this.addr,e),mt(t,e)}}function Gx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4iv(this.addr,e),mt(t,e)}}function Wx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function qx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2uiv(this.addr,e),mt(t,e)}}function Xx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;r.uniform3uiv(this.addr,e),mt(t,e)}}function Yx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4uiv(this.addr,e),mt(t,e)}}function Kx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||Ff,i)}function Zx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Bf,i)}function Jx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||zf,i)}function jx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||kf,i)}function $x(r){switch(r){case 5126:return Dx;case 35664:return Nx;case 35665:return Ox;case 35666:return Fx;case 35674:return kx;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return Ux;case 35667:case 35671:return Hx;case 35668:case 35672:return Vx;case 35669:case 35673:return Gx;case 5125:return Wx;case 36294:return qx;case 36295:return Xx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return jx}}function Qx(r,e){r.uniform1fv(this.addr,e)}function ey(r,e){let t=qs(e,this.size,2);r.uniform2fv(this.addr,t)}function ty(r,e){let t=qs(e,this.size,3);r.uniform3fv(this.addr,t)}function ny(r,e){let t=qs(e,this.size,4);r.uniform4fv(this.addr,t)}function iy(r,e){let t=qs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function sy(r,e){let t=qs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ry(r,e){let t=qs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function oy(r,e){r.uniform1iv(this.addr,e)}function ay(r,e){r.uniform2iv(this.addr,e)}function ly(r,e){r.uniform3iv(this.addr,e)}function cy(r,e){r.uniform4iv(this.addr,e)}function hy(r,e){r.uniform1uiv(this.addr,e)}function uy(r,e){r.uniform2uiv(this.addr,e)}function fy(r,e){r.uniform3uiv(this.addr,e)}function dy(r,e){r.uniform4uiv(this.addr,e)}function py(r,e,t){let n=this.cache,i=e.length,s=xa(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ff,s[o])}function my(r,e,t){let n=this.cache,i=e.length,s=xa(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Bf,s[o])}function gy(r,e,t){let n=this.cache,i=e.length,s=xa(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||zf,s[o])}function xy(r,e,t){let n=this.cache,i=e.length,s=xa(t,i);pt(n,s)||(r.uniform1iv(this.addr,s),mt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||kf,s[o])}function yy(r){switch(r){case 5126:return Qx;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return oy;case 35667:case 35671:return ay;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return uy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return xy}}var ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=$x(t.type)}},Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=yy(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function Wu(r,e){r.seq.push(e),r.map[e.id]=e}function _y(r,e,t){let n=r.name,i=n.length;for(Rl.lastIndex=0;;){let s=Rl.exec(n),o=Rl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Wu(t,c===void 0?new ql(a,r,e):new Xl(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Yl(a),Wu(t,u)),t=u}}}var Rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);_y(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function qu(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var vy=0;function by(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function wy(r){switch(r){case Qn:return["Linear","( value )"];case Ee:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",r),["Linear","( value )"]}}function Xu(r,e,t){let n=r.getShaderParameter(e,35713),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+by(r.getShaderSource(e),o)}else return i}function My(r,e){let t=wy(e);return"vec4 "+r+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function Sy(r,e){let t;switch(e){case Pp:t="Linear";break;case Lp:t="Reinhard";break;case Ip:t="OptimizedCineon";break;case Dp:t="ACESFilmic";break;case Np:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ty(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Tr).join(`
`)}function Ey(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ay(r,e){let t={},n=r.getProgramParameter(e,35721);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===35674&&(a=2),s.type===35675&&(a=3),s.type===35676&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Tr(r){return r!==""}function Yu(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ku(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(r){return r.replace(Ry,Cy)}function Cy(r,e){let t=De[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Kl(t)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(r){return r.replace(Py,Ly)}function Ly(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ju(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Iy(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Mf?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Tc?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Sr&&(e="SHADOWMAP_TYPE_VSM"),e}function Dy(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Cs:case Ps:e="ENVMAP_TYPE_CUBE";break;case ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ny(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ps:e="ENVMAP_MODE_REFRACTION";break}return e}function Oy(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ec:e="ENVMAP_BLENDING_MULTIPLY";break;case Rp:e="ENVMAP_BLENDING_MIX";break;case Cp:e="ENVMAP_BLENDING_ADD";break}return e}function Fy(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ky(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Iy(t),c=Dy(t),h=Ny(t),u=Oy(t),f=Fy(t),d=t.isWebGL2?"":Ty(t),g=Ey(s),p=i.createProgram(),m,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=[g].filter(Tr).join(`
`),m.length>0&&(m+=`
`),y=[d,g].filter(Tr).join(`
`),y.length>0&&(y+=`
`)):(m=[Ju(t),"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),y=[d,Ju(t),"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?De.tonemapping_pars_fragment:"",t.toneMapping!==_n?Sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.encodings_pars_fragment,My("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),o=Kl(o),o=Yu(o,t),o=Ku(o,t),a=Kl(a),a=Yu(a,t),a=Ku(a,t),o=Zu(o),a=Zu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",t.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let x=_+m+o,v=_+y+a,M=qu(i,35633,x),R=qu(i,35632,v);if(i.attachShader(p,M),i.attachShader(p,R),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),r.debug.checkShaderErrors){let E=i.getProgramInfoLog(p).trim(),I=i.getShaderInfoLog(M).trim(),W=i.getShaderInfoLog(R).trim(),k=!0,O=!0;if(i.getProgramParameter(p,35714)===!1){k=!1;let D=Xu(i,M,"vertex"),H=Xu(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+E+`
`+D+`
`+H)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(I===""||W==="")&&(O=!1);O&&(this.diagnostics={runnable:k,programLog:E,vertexShader:{log:I,prefix:m},fragmentShader:{log:W,prefix:y}})}i.deleteShader(M),i.deleteShader(R);let P;this.getUniforms=function(){return P===void 0&&(P=new Rs(i,p)),P};let w;return this.getAttributes=function(){return w===void 0&&(w=Ay(i,p)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=t.shaderName,this.id=vy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var By=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jl(e),t.set(e,n)),n}},Jl=class{constructor(e){this.id=By++,this.code=e,this.usedTimes=0}};function zy(r,e,t,n,i,s,o){let a=new Yo,l=new Zl,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(w,E,I,W,k){let O=W.fog,D=k.geometry,H=w.isMeshStandardMaterial?W.environment:null,B=(w.isMeshStandardMaterial?t:e).get(w.envMap||H),U=B&&B.mapping===ma?B.image.height:null,F=g[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=X!==void 0?X.length:0,oe=0;D.morphAttributes.position!==void 0&&(oe=1),D.morphAttributes.normal!==void 0&&(oe=2),D.morphAttributes.color!==void 0&&(oe=3);let G,$,ie,L;if(F){let Ie=Dn[F];G=Ie.vertexShader,$=Ie.fragmentShader}else G=w.vertexShader,$=w.fragmentShader,l.update(w),ie=l.getVertexShaderID(w),L=l.getFragmentShaderID(w);let ee=r.getRenderTarget(),te=w.alphaTest>0,re=w.clearcoat>0,fe=w.iridescence>0;return{isWebGL2:h,shaderID:F,shaderName:w.type,vertexShader:G,fragmentShader:$,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:L,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,instancing:k.isInstancedMesh===!0,instancingColor:k.isInstancedMesh===!0&&k.instanceColor!==null,supportsVertexTextures:f,outputEncoding:ee===null?r.outputEncoding:ee.isXRRenderTarget===!0?ee.texture.encoding:Qn,map:!!w.map,matcap:!!w.matcap,envMap:!!B,envMapMode:B&&B.mapping,envMapCubeUVHeight:U,lightMap:!!w.lightMap,aoMap:!!w.aoMap,emissiveMap:!!w.emissiveMap,bumpMap:!!w.bumpMap,normalMap:!!w.normalMap,objectSpaceNormalMap:w.normalMapType===em,tangentSpaceNormalMap:w.normalMapType===Lc,decodeVideoTexture:!!w.map&&w.map.isVideoTexture===!0&&w.map.encoding===Ee,clearcoat:re,clearcoatMap:re&&!!w.clearcoatMap,clearcoatRoughnessMap:re&&!!w.clearcoatRoughnessMap,clearcoatNormalMap:re&&!!w.clearcoatNormalMap,iridescence:fe,iridescenceMap:fe&&!!w.iridescenceMap,iridescenceThicknessMap:fe&&!!w.iridescenceThicknessMap,displacementMap:!!w.displacementMap,roughnessMap:!!w.roughnessMap,metalnessMap:!!w.metalnessMap,specularMap:!!w.specularMap,specularIntensityMap:!!w.specularIntensityMap,specularColorMap:!!w.specularColorMap,opaque:w.transparent===!1&&w.blending===Ss,alphaMap:!!w.alphaMap,alphaTest:te,gradientMap:!!w.gradientMap,sheen:w.sheen>0,sheenColorMap:!!w.sheenColorMap,sheenRoughnessMap:!!w.sheenRoughnessMap,transmission:w.transmission>0,transmissionMap:!!w.transmissionMap,thicknessMap:!!w.thicknessMap,combine:w.combine,vertexTangents:!!w.normalMap&&!!D.attributes.tangent,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUvs:!!w.map||!!w.bumpMap||!!w.normalMap||!!w.specularMap||!!w.alphaMap||!!w.emissiveMap||!!w.roughnessMap||!!w.metalnessMap||!!w.clearcoatMap||!!w.clearcoatRoughnessMap||!!w.clearcoatNormalMap||!!w.iridescenceMap||!!w.iridescenceThicknessMap||!!w.displacementMap||!!w.transmissionMap||!!w.thicknessMap||!!w.specularIntensityMap||!!w.specularColorMap||!!w.sheenColorMap||!!w.sheenRoughnessMap,uvsVertexOnly:!(w.map||w.bumpMap||w.normalMap||w.specularMap||w.alphaMap||w.emissiveMap||w.roughnessMap||w.metalnessMap||w.clearcoatNormalMap||w.iridescenceMap||w.iridescenceThicknessMap||w.transmission>0||w.transmissionMap||w.thicknessMap||w.specularIntensityMap||w.specularColorMap||w.sheen>0||w.sheenColorMap||w.sheenRoughnessMap)&&!!w.displacementMap,fog:!!O,useFog:w.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:!!w.flatShading,sizeAttenuation:w.sizeAttenuation,logarithmicDepthBuffer:u,skinning:k.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:oe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:w.toneMapped?r.toneMapping:_n,useLegacyLights:r.useLegacyLights,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pt,flipSided:w.side===Mt,useDepthPacking:!!w.depthPacking,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:w.extensions&&w.extensions.derivatives,extensionFragDepth:w.extensions&&w.extensions.fragDepth,extensionDrawBuffers:w.extensions&&w.extensions.drawBuffers,extensionShaderTextureLOD:w.extensions&&w.extensions.shaderTextureLOD,rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),customProgramCacheKey:w.customProgramCacheKey()}}function m(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)E.push(I),E.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(E,w),_(E,w),E.push(r.outputEncoding)),E.push(w.customProgramCacheKey),E.join()}function y(w,E){w.push(E.precision),w.push(E.outputEncoding),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.combine),w.push(E.vertexUvs),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function _(w,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.map&&a.enable(4),E.matcap&&a.enable(5),E.envMap&&a.enable(6),E.lightMap&&a.enable(7),E.aoMap&&a.enable(8),E.emissiveMap&&a.enable(9),E.bumpMap&&a.enable(10),E.normalMap&&a.enable(11),E.objectSpaceNormalMap&&a.enable(12),E.tangentSpaceNormalMap&&a.enable(13),E.clearcoat&&a.enable(14),E.clearcoatMap&&a.enable(15),E.clearcoatRoughnessMap&&a.enable(16),E.clearcoatNormalMap&&a.enable(17),E.iridescence&&a.enable(18),E.iridescenceMap&&a.enable(19),E.iridescenceThicknessMap&&a.enable(20),E.displacementMap&&a.enable(21),E.specularMap&&a.enable(22),E.roughnessMap&&a.enable(23),E.metalnessMap&&a.enable(24),E.gradientMap&&a.enable(25),E.alphaMap&&a.enable(26),E.alphaTest&&a.enable(27),E.vertexColors&&a.enable(28),E.vertexAlphas&&a.enable(29),E.vertexUvs&&a.enable(30),E.vertexTangents&&a.enable(31),E.uvsVertexOnly&&a.enable(32),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.specularIntensityMap&&a.enable(15),E.specularColorMap&&a.enable(16),E.transmission&&a.enable(17),E.transmissionMap&&a.enable(18),E.thicknessMap&&a.enable(19),E.sheen&&a.enable(20),E.sheenColorMap&&a.enable(21),E.sheenRoughnessMap&&a.enable(22),E.decodeVideoTexture&&a.enable(23),E.opaque&&a.enable(24),w.push(a.mask)}function x(w){let E=g[w.type],I;if(E){let W=Dn[E];I=Ws.clone(W.uniforms)}else I=w.uniforms;return I}function v(w,E){let I;for(let W=0,k=c.length;W<k;W++){let O=c[W];if(O.cacheKey===E){I=O,++I.usedTimes;break}}return I===void 0&&(I=new ky(r,E,w,s),c.push(I)),I}function M(w){if(--w.usedTimes===0){let E=c.indexOf(w);c[E]=c[c.length-1],c.pop(),w.destroy()}}function R(w){l.remove(w)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:v,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:P}}function Uy(){let r=new WeakMap;function e(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function t(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Hy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ju(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function $u(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,p,m){let y=r[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:p,group:m},r[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=d,y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function a(u,f,d,g,p,m){let y=o(u,f,d,g,p,m);d.transmission>0?n.push(y):d.transparent===!0?i.push(y):t.push(y)}function l(u,f,d,g,p,m){let y=o(u,f,d,g,p,m);d.transmission>0?n.unshift(y):d.transparent===!0?i.unshift(y):t.unshift(y)}function c(u,f){t.length>1&&t.sort(u||Hy),n.length>1&&n.sort(f||ju),i.length>1&&i.sort(f||ju)}function h(){for(let u=e,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Vy(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new $u,r.set(n,[o])):i>=s.length?(o=new $u,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Gy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new he};break;case"SpotLight":t={position:new S,direction:new S,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new S,halfWidth:new S,halfHeight:new S};break}return r[e.id]=t,t}}}function Wy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var qy=0;function Xy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Yy(r,e){let t=new Gy,n=Wy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let h=0;h<9;h++)i.probe.push(new S);let s=new S,o=new _e,a=new _e;function l(h,u){let f=0,d=0,g=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let p=0,m=0,y=0,_=0,x=0,v=0,M=0,R=0,P=0,w=0;h.sort(Xy);let E=u===!0?Math.PI:1;for(let W=0,k=h.length;W<k;W++){let O=h[W],D=O.color,H=O.intensity,B=O.distance,U=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)f+=D.r*H*E,d+=D.g*H*E,g+=D.b*H*E;else if(O.isLightProbe)for(let F=0;F<9;F++)i.probe[F].addScaledVector(O.sh.coefficients[F],H);else if(O.isDirectionalLight){let F=t.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity*E),O.castShadow){let X=O.shadow,Z=n.get(O);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=O.shadow.matrix,v++}i.directional[p]=F,p++}else if(O.isSpotLight){let F=t.get(O);F.position.setFromMatrixPosition(O.matrixWorld),F.color.copy(D).multiplyScalar(H*E),F.distance=B,F.coneCos=Math.cos(O.angle),F.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),F.decay=O.decay,i.spot[y]=F;let X=O.shadow;if(O.map&&(i.spotLightMap[P]=O.map,P++,X.updateMatrices(O),O.castShadow&&w++),i.spotLightMatrix[y]=X.matrix,O.castShadow){let Z=n.get(O);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=U,R++}y++}else if(O.isRectAreaLight){let F=t.get(O);F.color.copy(D).multiplyScalar(H),F.halfWidth.set(O.width*.5,0,0),F.halfHeight.set(0,O.height*.5,0),i.rectArea[_]=F,_++}else if(O.isPointLight){let F=t.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity*E),F.distance=O.distance,F.decay=O.decay,O.castShadow){let X=O.shadow,Z=n.get(O);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=O.shadow.matrix,M++}i.point[m]=F,m++}else if(O.isHemisphereLight){let F=t.get(O);F.skyColor.copy(O.color).multiplyScalar(H*E),F.groundColor.copy(O.groundColor).multiplyScalar(H*E),i.hemi[x]=F,x++}}_>0&&(e.isWebGL2||r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;let I=i.hash;(I.directionalLength!==p||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==_||I.hemiLength!==x||I.numDirectionalShadows!==v||I.numPointShadows!==M||I.numSpotShadows!==R||I.numSpotMaps!==P)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=_,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=R+P-w,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=w,I.directionalLength=p,I.pointLength=m,I.spotLength=y,I.rectAreaLength=_,I.hemiLength=x,I.numDirectionalShadows=v,I.numPointShadows=M,I.numSpotShadows=R,I.numSpotMaps=P,i.version=qy++)}function c(h,u){let f=0,d=0,g=0,p=0,m=0,y=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){let v=h[_];if(v.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(y),f++}else if(v.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(y),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(y),g++}else if(v.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(y),a.identity(),o.copy(v.matrixWorld),o.premultiply(y),a.extractRotation(o),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(y),d++}else if(v.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(y),m++}}}return{setup:l,setupView:c,state:i}}function Qu(r,e){let t=new Yy(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ky(r,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new Qu(r,e),t.set(s,[l])):o>=a.length?(l=new Qu(r,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var jl=class extends Ht{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$l=class extends Ht{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new S,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
}`;function jy(r,e,t){let n=new Br,i=new se,s=new se,o=new Xe,a=new jl({depthPacking:Qp}),l=new $l,c={},h=t.maxTextureSize,u={[Nn]:Mt,[Mt]:Nn,[Pt]:Pt},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Zy,fragmentShader:Jy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new ye(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mf,this.render=function(v,M,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let P=r.getRenderTarget(),w=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),I=r.state;I.setBlending(mi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);for(let W=0,k=v.length;W<k;W++){let O=v[W],D=O.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let H=D.getFrameExtents();if(i.multiply(H),s.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/H.x),i.x=s.x*H.x,D.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/H.y),i.y=s.y*H.y,D.mapSize.y=s.y)),D.map===null){let U=this.type!==Sr?{minFilter:dt,magFilter:dt}:{};D.map=new Tt(i.x,i.y,U),D.map.texture.name=O.name+".shadowMap",D.camera.updateProjectionMatrix()}r.setRenderTarget(D.map),r.clear();let B=D.getViewportCount();for(let U=0;U<B;U++){let F=D.getViewport(U);o.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),I.viewport(o),D.updateMatrices(O,U),n=D.getFrustum(),x(M,R,D.camera,O,this.type)}D.isPointLightShadow!==!0&&this.type===Sr&&y(D,R),D.needsUpdate=!1}m.needsUpdate=!1,r.setRenderTarget(P,w,E)};function y(v,M){let R=e.update(p);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Tt(i.x,i.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,r.setRenderTarget(v.mapPass),r.clear(),r.renderBufferDirect(M,null,R,f,p,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,r.setRenderTarget(v.map),r.clear(),r.renderBufferDirect(M,null,R,d,p,null)}function _(v,M,R,P,w,E){let I=null,W=R.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(W!==void 0)I=W;else if(I=R.isPointLight===!0?l:a,r.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let k=I.uuid,O=M.uuid,D=c[k];D===void 0&&(D={},c[k]=D);let H=D[O];H===void 0&&(H=I.clone(),D[O]=H),I=H}return I.visible=M.visible,I.wireframe=M.wireframe,E===Sr?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:u[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,R.isPointLight===!0&&I.isMeshDistanceMaterial===!0&&(I.referencePosition.setFromMatrixPosition(R.matrixWorld),I.nearDistance=P,I.farDistance=w),I}function x(v,M,R,P,w){if(v.visible===!1)return;if(v.layers.test(M.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&w===Sr)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,v.matrixWorld);let W=e.update(v),k=v.material;if(Array.isArray(k)){let O=W.groups;for(let D=0,H=O.length;D<H;D++){let B=O[D],U=k[B.materialIndex];if(U&&U.visible){let F=_(v,U,P,R.near,R.far,w);r.renderBufferDirect(R,null,W,F,v,B)}}}else if(k.visible){let O=_(v,k,P,R.near,R.far,w);r.renderBufferDirect(R,null,W,O,v,null)}}let I=v.children;for(let W=0,k=I.length;W<k;W++)x(I[W],M,R,P,w)}}function $y(r,e,t){let n=t.isWebGL2;function i(){let N=!1,K=new Xe,ne=null,de=new Xe(0,0,0,0);return{setMask:function(me){ne!==me&&!N&&(r.colorMask(me,me,me,me),ne=me)},setLocked:function(me){N=me},setClear:function(me,$e,xt,Nt,Cn){Cn===!0&&(me*=Nt,$e*=Nt,xt*=Nt),K.set(me,$e,xt,Nt),de.equals(K)===!1&&(r.clearColor(me,$e,xt,Nt),de.copy(K))},reset:function(){N=!1,ne=null,de.set(-1,0,0,0)}}}function s(){let N=!1,K=null,ne=null,de=null;return{setTest:function(me){me?te(2929):re(2929)},setMask:function(me){K!==me&&!N&&(r.depthMask(me),K=me)},setFunc:function(me){if(ne!==me){switch(me){case bp:r.depthFunc(512);break;case wp:r.depthFunc(519);break;case Mp:r.depthFunc(513);break;case Fl:r.depthFunc(515);break;case Sp:r.depthFunc(514);break;case Tp:r.depthFunc(518);break;case Ep:r.depthFunc(516);break;case Ap:r.depthFunc(517);break;default:r.depthFunc(515)}ne=me}},setLocked:function(me){N=me},setClear:function(me){de!==me&&(r.clearDepth(me),de=me)},reset:function(){N=!1,K=null,ne=null,de=null}}}function o(){let N=!1,K=null,ne=null,de=null,me=null,$e=null,xt=null,Nt=null,Cn=null;return{setTest:function(ot){N||(ot?te(2960):re(2960))},setMask:function(ot){K!==ot&&!N&&(r.stencilMask(ot),K=ot)},setFunc:function(ot,rn,Pn){(ne!==ot||de!==rn||me!==Pn)&&(r.stencilFunc(ot,rn,Pn),ne=ot,de=rn,me=Pn)},setOp:function(ot,rn,Pn){($e!==ot||xt!==rn||Nt!==Pn)&&(r.stencilOp(ot,rn,Pn),$e=ot,xt=rn,Nt=Pn)},setLocked:function(ot){N=ot},setClear:function(ot){Cn!==ot&&(r.clearStencil(ot),Cn=ot)},reset:function(){N=!1,K=null,ne=null,de=null,me=null,$e=null,xt=null,Nt=null,Cn=null}}}let a=new i,l=new s,c=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,p=[],m=null,y=!1,_=null,x=null,v=null,M=null,R=null,P=null,w=null,E=!1,I=null,W=null,k=null,O=null,D=null,H=r.getParameter(35661),B=!1,U=0,F=r.getParameter(7938);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=U>=2);let X=null,Z={},oe=r.getParameter(3088),G=r.getParameter(2978),$=new Xe().fromArray(oe),ie=new Xe().fromArray(G);function L(N,K,ne){let de=new Uint8Array(4),me=r.createTexture();r.bindTexture(N,me),r.texParameteri(N,10241,9728),r.texParameteri(N,10240,9728);for(let $e=0;$e<ne;$e++)r.texImage2D(K+$e,0,6408,1,1,0,6408,5121,de);return me}let ee={};ee[3553]=L(3553,3553,1),ee[34067]=L(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),te(2929),l.setFunc(Fl),Wt(!1),Dt(Xh),te(2884),It(mi);function te(N){f[N]!==!0&&(r.enable(N),f[N]=!0)}function re(N){f[N]!==!1&&(r.disable(N),f[N]=!1)}function fe(N,K){return d[N]!==K?(r.bindFramebuffer(N,K),d[N]=K,n&&(N===36009&&(d[36160]=K),N===36160&&(d[36009]=K)),!0):!1}function xe(N,K){let ne=p,de=!1;if(N)if(ne=g.get(K),ne===void 0&&(ne=[],g.set(K,ne)),N.isWebGLMultipleRenderTargets){let me=N.texture;if(ne.length!==me.length||ne[0]!==36064){for(let $e=0,xt=me.length;$e<xt;$e++)ne[$e]=36064+$e;ne.length=me.length,de=!0}}else ne[0]!==36064&&(ne[0]=36064,de=!0);else ne[0]!==1029&&(ne[0]=1029,de=!0);de&&(t.isWebGL2?r.drawBuffers(ne):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ne))}function Ie(N){return m!==N?(r.useProgram(N),m=N,!0):!1}let Ne={[vs]:32774,[hp]:32778,[up]:32779};if(n)Ne[Zh]=32775,Ne[Jh]=32776;else{let N=e.get("EXT_blend_minmax");N!==null&&(Ne[Zh]=N.MIN_EXT,Ne[Jh]=N.MAX_EXT)}let qe={[fp]:0,[dp]:1,[pp]:768,[Sf]:770,[vp]:776,[yp]:774,[gp]:772,[mp]:769,[Tf]:771,[_p]:775,[xp]:773};function It(N,K,ne,de,me,$e,xt,Nt){if(N===mi){y===!0&&(re(3042),y=!1);return}if(y===!1&&(te(3042),y=!0),N!==cp){if(N!==_||Nt!==E){if((x!==vs||R!==vs)&&(r.blendEquation(32774),x=vs,R=vs),Nt)switch(N){case Ss:r.blendFuncSeparate(1,771,1,771);break;case Ho:r.blendFunc(1,1);break;case Yh:r.blendFuncSeparate(0,769,0,1);break;case Kh:r.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ss:r.blendFuncSeparate(770,771,1,771);break;case Ho:r.blendFunc(770,1);break;case Yh:r.blendFuncSeparate(0,769,0,1);break;case Kh:r.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,M=null,P=null,w=null,_=N,E=Nt}return}me=me||K,$e=$e||ne,xt=xt||de,(K!==x||me!==R)&&(r.blendEquationSeparate(Ne[K],Ne[me]),x=K,R=me),(ne!==v||de!==M||$e!==P||xt!==w)&&(r.blendFuncSeparate(qe[ne],qe[de],qe[$e],qe[xt]),v=ne,M=de,P=$e,w=xt),_=N,E=!1}function pn(N,K){N.side===Pt?re(2884):te(2884);let ne=N.side===Mt;K&&(ne=!ne),Wt(ne),N.blending===Ss&&N.transparent===!1?It(mi):It(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let de=N.stencilWrite;c.setTest(de),de&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?te(32926):re(32926)}function Wt(N){I!==N&&(N?r.frontFace(2304):r.frontFace(2305),I=N)}function Dt(N){N!==ap?(te(2884),N!==W&&(N===Xh?r.cullFace(1029):N===lp?r.cullFace(1028):r.cullFace(1032))):re(2884),W=N}function rt(N){N!==k&&(B&&r.lineWidth(N),k=N)}function nt(N,K,ne){N?(te(32823),(O!==K||D!==ne)&&(r.polygonOffset(K,ne),O=K,D=ne)):re(32823)}function Rn(N){N?te(3089):re(3089)}function mn(N){N===void 0&&(N=33984+H-1),X!==N&&(r.activeTexture(N),X=N)}function C(N,K,ne){ne===void 0&&(X===null?ne=33984+H-1:ne=X);let de=Z[ne];de===void 0&&(de={type:void 0,texture:void 0},Z[ne]=de),(de.type!==N||de.texture!==K)&&(X!==ne&&(r.activeTexture(ne),X=ne),r.bindTexture(N,K||ee[N]),de.type=N,de.texture=K)}function T(){let N=Z[X];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(N){$.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function ve(N){ie.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),ie.copy(N))}function Ge(N,K){let ne=u.get(K);ne===void 0&&(ne=new WeakMap,u.set(K,ne));let de=ne.get(N);de===void 0&&(de=r.getUniformBlockIndex(K,N.name),ne.set(N,de))}function it(N,K){let de=u.get(K).get(N);h.get(K)!==de&&(r.uniformBlockBinding(K,de,N.__bindingPointIndex),h.set(K,de))}function gt(){r.disable(3042),r.disable(2884),r.disable(2929),r.disable(32823),r.disable(3089),r.disable(2960),r.disable(32926),r.blendEquation(32774),r.blendFunc(1,0),r.blendFuncSeparate(1,0,1,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(513),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(519,0,4294967295),r.stencilOp(7680,7680,7680),r.clearStencil(0),r.cullFace(1029),r.frontFace(2305),r.polygonOffset(0,0),r.activeTexture(33984),r.bindFramebuffer(36160,null),n===!0&&(r.bindFramebuffer(36009,null),r.bindFramebuffer(36008,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},X=null,Z={},d={},g=new WeakMap,p=[],m=null,y=!1,_=null,x=null,v=null,M=null,R=null,P=null,w=null,E=!1,I=null,W=null,k=null,O=null,D=null,$.set(0,0,r.canvas.width,r.canvas.height),ie.set(0,0,r.canvas.width,r.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:te,disable:re,bindFramebuffer:fe,drawBuffers:xe,useProgram:Ie,setBlending:It,setMaterial:pn,setFlipSided:Wt,setCullFace:Dt,setLineWidth:rt,setPolygonOffset:nt,setScissorTest:Rn,activeTexture:mn,bindTexture:C,unbindTexture:T,compressedTexImage2D:J,compressedTexImage3D:ae,texImage2D:ge,texImage3D:Re,updateUBOMapping:Ge,uniformBlockBinding:it,texStorage2D:Q,texStorage3D:Ae,texSubImage2D:le,texSubImage3D:ue,compressedTexSubImage2D:we,compressedTexSubImage3D:pe,scissor:Se,viewport:ve,reset:gt}}function Qy(r,e,t,n,i,s,o){let a=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,h=i.maxTextureSize,u=i.maxSamples,f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap,p,m=new WeakMap,y=!1;try{y=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,T){return y?new OffscreenCanvas(C,T):Fr("canvas")}function x(C,T,J,ae){let le=1;if((C.width>ae||C.height>ae)&&(le=ae/Math.max(C.width,C.height)),le<1||T===!0)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap){let ue=T?Lf:Math.floor,we=ue(le*C.width),pe=ue(le*C.height);p===void 0&&(p=_(we,pe));let Q=J?_(we,pe):p;return Q.width=we,Q.height=pe,Q.getContext("2d").drawImage(C,0,0,we,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+we+"x"+pe+")."),Q}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function v(C){return Hl(C.width)&&Hl(C.height)}function M(C){return a?!1:C.wrapS!==Qt||C.wrapT!==Qt||C.minFilter!==dt&&C.minFilter!==vt}function R(C,T){return C.generateMipmaps&&T&&C.minFilter!==dt&&C.minFilter!==vt}function P(C){r.generateMipmap(C)}function w(C,T,J,ae,le=!1){if(a===!1)return T;if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue=T;return T===6403&&(J===5126&&(ue=33326),J===5131&&(ue=33325),J===5121&&(ue=33321)),T===33319&&(J===5126&&(ue=33328),J===5131&&(ue=33327),J===5121&&(ue=33323)),T===6408&&(J===5126&&(ue=34836),J===5131&&(ue=34842),J===5121&&(ue=ae===Ee&&le===!1?35907:32856),J===32819&&(ue=32854),J===32820&&(ue=32855)),(ue===33325||ue===33326||ue===33327||ue===33328||ue===34842||ue===34836)&&e.get("EXT_color_buffer_float"),ue}function E(C,T,J){return R(C,J)===!0||C.isFramebufferTexture&&C.minFilter!==dt&&C.minFilter!==vt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function I(C){return C===dt||C===Vo||C===Er?9728:9729}function W(C){let T=C.target;T.removeEventListener("dispose",W),O(T),T.isVideoTexture&&g.delete(T)}function k(C){let T=C.target;T.removeEventListener("dispose",k),H(T)}function O(C){let T=n.get(C);if(T.__webglInit===void 0)return;let J=C.source,ae=m.get(J);if(ae){let le=ae[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&D(C),Object.keys(ae).length===0&&m.delete(J)}n.remove(C)}function D(C){let T=n.get(C);r.deleteTexture(T.__webglTexture);let J=C.source,ae=m.get(J);delete ae[T.__cacheKey],o.memory.textures--}function H(C){let T=C.texture,J=n.get(C),ae=n.get(T);if(ae.__webglTexture!==void 0&&(r.deleteTexture(ae.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++)r.deleteFramebuffer(J.__webglFramebuffer[le]),J.__webglDepthbuffer&&r.deleteRenderbuffer(J.__webglDepthbuffer[le]);else{if(r.deleteFramebuffer(J.__webglFramebuffer),J.__webglDepthbuffer&&r.deleteRenderbuffer(J.__webglDepthbuffer),J.__webglMultisampledFramebuffer&&r.deleteFramebuffer(J.__webglMultisampledFramebuffer),J.__webglColorRenderbuffer)for(let le=0;le<J.__webglColorRenderbuffer.length;le++)J.__webglColorRenderbuffer[le]&&r.deleteRenderbuffer(J.__webglColorRenderbuffer[le]);J.__webglDepthRenderbuffer&&r.deleteRenderbuffer(J.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let le=0,ue=T.length;le<ue;le++){let we=n.get(T[le]);we.__webglTexture&&(r.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(T[le])}n.remove(T),n.remove(C)}let B=0;function U(){B=0}function F(){let C=B;return C>=l&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+l),B+=1,C}function X(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.encoding),T.join()}function Z(C,T){let J=n.get(C);if(C.isVideoTexture&&Rn(C),C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){let ae=C.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(J,C,T);return}}t.bindTexture(3553,J.__webglTexture,33984+T)}function oe(C,T){let J=n.get(C);if(C.version>0&&J.__version!==C.version){re(J,C,T);return}t.bindTexture(35866,J.__webglTexture,33984+T)}function G(C,T){let J=n.get(C);if(C.version>0&&J.__version!==C.version){re(J,C,T);return}t.bindTexture(32879,J.__webglTexture,33984+T)}function $(C,T){let J=n.get(C);if(C.version>0&&J.__version!==C.version){fe(J,C,T);return}t.bindTexture(34067,J.__webglTexture,33984+T)}let ie={[$n]:10497,[Qt]:33071,[Ir]:33648},L={[dt]:9728,[Vo]:9984,[Er]:9986,[vt]:9729,[Ac]:9985,[gi]:9987};function ee(C,T,J){if(J?(r.texParameteri(C,10242,ie[T.wrapS]),r.texParameteri(C,10243,ie[T.wrapT]),(C===32879||C===35866)&&r.texParameteri(C,32882,ie[T.wrapR]),r.texParameteri(C,10240,L[T.magFilter]),r.texParameteri(C,10241,L[T.minFilter])):(r.texParameteri(C,10242,33071),r.texParameteri(C,10243,33071),(C===32879||C===35866)&&r.texParameteri(C,32882,33071),(T.wrapS!==Qt||T.wrapT!==Qt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(C,10240,I(T.magFilter)),r.texParameteri(C,10241,I(T.minFilter)),T.minFilter!==dt&&T.minFilter!==vt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===dt||T.minFilter!==Er&&T.minFilter!==gi||T.type===di&&e.has("OES_texture_float_linear")===!1||a===!1&&T.type===Dr&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(r.texParameterf(C,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function te(C,T){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",W));let ae=T.source,le=m.get(ae);le===void 0&&(le={},m.set(ae,le));let ue=X(T);if(ue!==C.__cacheKey){le[ue]===void 0&&(le[ue]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,J=!0),le[ue].usedTimes++;let we=le[C.__cacheKey];we!==void 0&&(le[C.__cacheKey].usedTimes--,we.usedTimes===0&&D(T)),C.__cacheKey=ue,C.__webglTexture=le[ue].texture}return J}function re(C,T,J){let ae=3553;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ae=35866),T.isData3DTexture&&(ae=32879);let le=te(C,T),ue=T.source;t.bindTexture(ae,C.__webglTexture,33984+J);let we=n.get(ue);if(ue.version!==we.__version||le===!0){t.activeTexture(33984+J),r.pixelStorei(37440,T.flipY),r.pixelStorei(37441,T.premultiplyAlpha),r.pixelStorei(3317,T.unpackAlignment),r.pixelStorei(37443,0);let pe=M(T)&&v(T.image)===!1,Q=x(T.image,pe,!1,h);Q=mn(T,Q);let Ae=v(Q)||a,ge=s.convert(T.format,T.encoding),Re=s.convert(T.type),Se=w(T.internalFormat,ge,Re,T.encoding,T.isVideoTexture);ee(ae,T,Ae);let ve,Ge=T.mipmaps,it=a&&T.isVideoTexture!==!0,gt=we.__version===void 0||le===!0,N=E(T,Q,Ae);if(T.isDepthTexture)Se=6402,a?T.type===di?Se=36012:T.type===Zn?Se=33190:T.type===Ts?Se=35056:Se=33189:T.type===di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===jn&&Se===6402&&T.type!==Af&&T.type!==Zn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Zn,Re=s.convert(T.type)),T.format===Ls&&Se===6402&&(Se=34041,T.type!==Ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Ts,Re=s.convert(T.type))),gt&&(it?t.texStorage2D(3553,1,Se,Q.width,Q.height):t.texImage2D(3553,0,Se,Q.width,Q.height,0,ge,Re,null));else if(T.isDataTexture)if(Ge.length>0&&Ae){it&&gt&&t.texStorage2D(3553,N,Se,Ge[0].width,Ge[0].height);for(let K=0,ne=Ge.length;K<ne;K++)ve=Ge[K],it?t.texSubImage2D(3553,K,0,0,ve.width,ve.height,ge,Re,ve.data):t.texImage2D(3553,K,Se,ve.width,ve.height,0,ge,Re,ve.data);T.generateMipmaps=!1}else it?(gt&&t.texStorage2D(3553,N,Se,Q.width,Q.height),t.texSubImage2D(3553,0,0,0,Q.width,Q.height,ge,Re,Q.data)):t.texImage2D(3553,0,Se,Q.width,Q.height,0,ge,Re,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&gt&&t.texStorage3D(35866,N,Se,Ge[0].width,Ge[0].height,Q.depth);for(let K=0,ne=Ge.length;K<ne;K++)ve=Ge[K],T.format!==qt?ge!==null?it?t.compressedTexSubImage3D(35866,K,0,0,0,ve.width,ve.height,Q.depth,ge,ve.data,0,0):t.compressedTexImage3D(35866,K,Se,ve.width,ve.height,Q.depth,0,ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?t.texSubImage3D(35866,K,0,0,0,ve.width,ve.height,Q.depth,ge,Re,ve.data):t.texImage3D(35866,K,Se,ve.width,ve.height,Q.depth,0,ge,Re,ve.data)}else{it&&gt&&t.texStorage2D(3553,N,Se,Ge[0].width,Ge[0].height);for(let K=0,ne=Ge.length;K<ne;K++)ve=Ge[K],T.format!==qt?ge!==null?it?t.compressedTexSubImage2D(3553,K,0,0,ve.width,ve.height,ge,ve.data):t.compressedTexImage2D(3553,K,Se,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?t.texSubImage2D(3553,K,0,0,ve.width,ve.height,ge,Re,ve.data):t.texImage2D(3553,K,Se,ve.width,ve.height,0,ge,Re,ve.data)}else if(T.isDataArrayTexture)it?(gt&&t.texStorage3D(35866,N,Se,Q.width,Q.height,Q.depth),t.texSubImage3D(35866,0,0,0,0,Q.width,Q.height,Q.depth,ge,Re,Q.data)):t.texImage3D(35866,0,Se,Q.width,Q.height,Q.depth,0,ge,Re,Q.data);else if(T.isData3DTexture)it?(gt&&t.texStorage3D(32879,N,Se,Q.width,Q.height,Q.depth),t.texSubImage3D(32879,0,0,0,0,Q.width,Q.height,Q.depth,ge,Re,Q.data)):t.texImage3D(32879,0,Se,Q.width,Q.height,Q.depth,0,ge,Re,Q.data);else if(T.isFramebufferTexture){if(gt)if(it)t.texStorage2D(3553,N,Se,Q.width,Q.height);else{let K=Q.width,ne=Q.height;for(let de=0;de<N;de++)t.texImage2D(3553,de,Se,K,ne,0,ge,Re,null),K>>=1,ne>>=1}}else if(Ge.length>0&&Ae){it&&gt&&t.texStorage2D(3553,N,Se,Ge[0].width,Ge[0].height);for(let K=0,ne=Ge.length;K<ne;K++)ve=Ge[K],it?t.texSubImage2D(3553,K,0,0,ge,Re,ve):t.texImage2D(3553,K,Se,ge,Re,ve);T.generateMipmaps=!1}else it?(gt&&t.texStorage2D(3553,N,Se,Q.width,Q.height),t.texSubImage2D(3553,0,0,0,ge,Re,Q)):t.texImage2D(3553,0,Se,ge,Re,Q);R(T,Ae)&&P(ae),we.__version=ue.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function fe(C,T,J){if(T.image.length!==6)return;let ae=te(C,T),le=T.source;t.bindTexture(34067,C.__webglTexture,33984+J);let ue=n.get(le);if(le.version!==ue.__version||ae===!0){t.activeTexture(33984+J),r.pixelStorei(37440,T.flipY),r.pixelStorei(37441,T.premultiplyAlpha),r.pixelStorei(3317,T.unpackAlignment),r.pixelStorei(37443,0);let we=T.isCompressedTexture||T.image[0].isCompressedTexture,pe=T.image[0]&&T.image[0].isDataTexture,Q=[];for(let K=0;K<6;K++)!we&&!pe?Q[K]=x(T.image[K],!1,!0,c):Q[K]=pe?T.image[K].image:T.image[K],Q[K]=mn(T,Q[K]);let Ae=Q[0],ge=v(Ae)||a,Re=s.convert(T.format,T.encoding),Se=s.convert(T.type),ve=w(T.internalFormat,Re,Se,T.encoding),Ge=a&&T.isVideoTexture!==!0,it=ue.__version===void 0||ae===!0,gt=E(T,Ae,ge);ee(34067,T,ge);let N;if(we){Ge&&it&&t.texStorage2D(34067,gt,ve,Ae.width,Ae.height);for(let K=0;K<6;K++){N=Q[K].mipmaps;for(let ne=0;ne<N.length;ne++){let de=N[ne];T.format!==qt?Re!==null?Ge?t.compressedTexSubImage2D(34069+K,ne,0,0,de.width,de.height,Re,de.data):t.compressedTexImage2D(34069+K,ne,ve,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?t.texSubImage2D(34069+K,ne,0,0,de.width,de.height,Re,Se,de.data):t.texImage2D(34069+K,ne,ve,de.width,de.height,0,Re,Se,de.data)}}}else{N=T.mipmaps,Ge&&it&&(N.length>0&&gt++,t.texStorage2D(34067,gt,ve,Q[0].width,Q[0].height));for(let K=0;K<6;K++)if(pe){Ge?t.texSubImage2D(34069+K,0,0,0,Q[K].width,Q[K].height,Re,Se,Q[K].data):t.texImage2D(34069+K,0,ve,Q[K].width,Q[K].height,0,Re,Se,Q[K].data);for(let ne=0;ne<N.length;ne++){let me=N[ne].image[K].image;Ge?t.texSubImage2D(34069+K,ne+1,0,0,me.width,me.height,Re,Se,me.data):t.texImage2D(34069+K,ne+1,ve,me.width,me.height,0,Re,Se,me.data)}}else{Ge?t.texSubImage2D(34069+K,0,0,0,Re,Se,Q[K]):t.texImage2D(34069+K,0,ve,Re,Se,Q[K]);for(let ne=0;ne<N.length;ne++){let de=N[ne];Ge?t.texSubImage2D(34069+K,ne+1,0,0,Re,Se,de.image[K]):t.texImage2D(34069+K,ne+1,ve,Re,Se,de.image[K])}}}R(T,ge)&&P(34067),ue.__version=le.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function xe(C,T,J,ae,le){let ue=s.convert(J.format,J.encoding),we=s.convert(J.type),pe=w(J.internalFormat,ue,we,J.encoding);n.get(T).__hasExternalTextures||(le===32879||le===35866?t.texImage3D(le,0,pe,T.width,T.height,T.depth,0,ue,we,null):t.texImage2D(le,0,pe,T.width,T.height,0,ue,we,null)),t.bindFramebuffer(36160,C),nt(T)?f.framebufferTexture2DMultisampleEXT(36160,ae,le,n.get(J).__webglTexture,0,rt(T)):(le===3553||le>=34069&&le<=34074)&&r.framebufferTexture2D(36160,ae,le,n.get(J).__webglTexture,0),t.bindFramebuffer(36160,null)}function Ie(C,T,J){if(r.bindRenderbuffer(36161,C),T.depthBuffer&&!T.stencilBuffer){let ae=33189;if(J||nt(T)){let le=T.depthTexture;le&&le.isDepthTexture&&(le.type===di?ae=36012:le.type===Zn&&(ae=33190));let ue=rt(T);nt(T)?f.renderbufferStorageMultisampleEXT(36161,ue,ae,T.width,T.height):r.renderbufferStorageMultisample(36161,ue,ae,T.width,T.height)}else r.renderbufferStorage(36161,ae,T.width,T.height);r.framebufferRenderbuffer(36160,36096,36161,C)}else if(T.depthBuffer&&T.stencilBuffer){let ae=rt(T);J&&nt(T)===!1?r.renderbufferStorageMultisample(36161,ae,35056,T.width,T.height):nt(T)?f.renderbufferStorageMultisampleEXT(36161,ae,35056,T.width,T.height):r.renderbufferStorage(36161,34041,T.width,T.height),r.framebufferRenderbuffer(36160,33306,36161,C)}else{let ae=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let le=0;le<ae.length;le++){let ue=ae[le],we=s.convert(ue.format,ue.encoding),pe=s.convert(ue.type),Q=w(ue.internalFormat,we,pe,ue.encoding),Ae=rt(T);J&&nt(T)===!1?r.renderbufferStorageMultisample(36161,Ae,Q,T.width,T.height):nt(T)?f.renderbufferStorageMultisampleEXT(36161,Ae,Q,T.width,T.height):r.renderbufferStorage(36161,Q,T.width,T.height)}}r.bindRenderbuffer(36161,null)}function Ne(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z(T.depthTexture,0);let ae=n.get(T.depthTexture).__webglTexture,le=rt(T);if(T.depthTexture.format===jn)nt(T)?f.framebufferTexture2DMultisampleEXT(36160,36096,3553,ae,0,le):r.framebufferTexture2D(36160,36096,3553,ae,0);else if(T.depthTexture.format===Ls)nt(T)?f.framebufferTexture2DMultisampleEXT(36160,33306,3553,ae,0,le):r.framebufferTexture2D(36160,33306,3553,ae,0);else throw new Error("Unknown depthTexture format")}function qe(C){let T=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Ne(T.__webglFramebuffer,C)}else if(J){T.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(36160,T.__webglFramebuffer[ae]),T.__webglDepthbuffer[ae]=r.createRenderbuffer(),Ie(T.__webglDepthbuffer[ae],C,!1)}else t.bindFramebuffer(36160,T.__webglFramebuffer),T.__webglDepthbuffer=r.createRenderbuffer(),Ie(T.__webglDepthbuffer,C,!1);t.bindFramebuffer(36160,null)}function It(C,T,J){let ae=n.get(C);T!==void 0&&xe(ae.__webglFramebuffer,C,C.texture,36064,3553),J!==void 0&&qe(C)}function pn(C){let T=C.texture,J=n.get(C),ae=n.get(T);C.addEventListener("dispose",k),C.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture()),ae.__version=T.version,o.memory.textures++);let le=C.isWebGLCubeRenderTarget===!0,ue=C.isWebGLMultipleRenderTargets===!0,we=v(C)||a;if(le){J.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)J.__webglFramebuffer[pe]=r.createFramebuffer()}else{if(J.__webglFramebuffer=r.createFramebuffer(),ue)if(i.drawBuffers){let pe=C.texture;for(let Q=0,Ae=pe.length;Q<Ae;Q++){let ge=n.get(pe[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&nt(C)===!1){let pe=ue?T:[T];J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,J.__webglMultisampledFramebuffer);for(let Q=0;Q<pe.length;Q++){let Ae=pe[Q];J.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(36161,J.__webglColorRenderbuffer[Q]);let ge=s.convert(Ae.format,Ae.encoding),Re=s.convert(Ae.type),Se=w(Ae.internalFormat,ge,Re,Ae.encoding,C.isXRRenderTarget===!0),ve=rt(C);r.renderbufferStorageMultisample(36161,ve,Se,C.width,C.height),r.framebufferRenderbuffer(36160,36064+Q,36161,J.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(36161,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),Ie(J.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(36160,null)}}if(le){t.bindTexture(34067,ae.__webglTexture),ee(34067,T,we);for(let pe=0;pe<6;pe++)xe(J.__webglFramebuffer[pe],C,T,36064,34069+pe);R(T,we)&&P(34067),t.unbindTexture()}else if(ue){let pe=C.texture;for(let Q=0,Ae=pe.length;Q<Ae;Q++){let ge=pe[Q],Re=n.get(ge);t.bindTexture(3553,Re.__webglTexture),ee(3553,ge,we),xe(J.__webglFramebuffer,C,ge,36064+Q,3553),R(ge,we)&&P(3553)}t.unbindTexture()}else{let pe=3553;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?pe=C.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(pe,ae.__webglTexture),ee(pe,T,we),xe(J.__webglFramebuffer,C,T,36064,pe),R(T,we)&&P(pe),t.unbindTexture()}C.depthBuffer&&qe(C)}function Wt(C){let T=v(C)||a,J=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ae=0,le=J.length;ae<le;ae++){let ue=J[ae];if(R(ue,T)){let we=C.isWebGLCubeRenderTarget?34067:3553,pe=n.get(ue).__webglTexture;t.bindTexture(we,pe),P(we),t.unbindTexture()}}}function Dt(C){if(a&&C.samples>0&&nt(C)===!1){let T=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],J=C.width,ae=C.height,le=16384,ue=[],we=C.stencilBuffer?33306:36096,pe=n.get(C),Q=C.isWebGLMultipleRenderTargets===!0;if(Q)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(36160,pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064+Ae,36161,null),t.bindFramebuffer(36160,pe.__webglFramebuffer),r.framebufferTexture2D(36009,36064+Ae,3553,null,0);t.bindFramebuffer(36008,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,pe.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){ue.push(36064+Ae),C.depthBuffer&&ue.push(we);let ge=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if(ge===!1&&(C.depthBuffer&&(le|=256),C.stencilBuffer&&(le|=1024)),Q&&r.framebufferRenderbuffer(36008,36064,36161,pe.__webglColorRenderbuffer[Ae]),ge===!0&&(r.invalidateFramebuffer(36008,[we]),r.invalidateFramebuffer(36009,[we])),Q){let Re=n.get(T[Ae]).__webglTexture;r.framebufferTexture2D(36009,36064,3553,Re,0)}r.blitFramebuffer(0,0,J,ae,0,0,J,ae,le,9728),d&&r.invalidateFramebuffer(36008,ue)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),Q)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(36160,pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064+Ae,36161,pe.__webglColorRenderbuffer[Ae]);let ge=n.get(T[Ae]).__webglTexture;t.bindFramebuffer(36160,pe.__webglFramebuffer),r.framebufferTexture2D(36009,36064+Ae,3553,ge,0)}t.bindFramebuffer(36009,pe.__webglMultisampledFramebuffer)}}function rt(C){return Math.min(u,C.samples)}function nt(C){let T=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Rn(C){let T=o.render.frame;g.get(C)!==T&&(g.set(C,T),C.update())}function mn(C,T){let J=C.encoding,ae=C.format,le=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Ul||J!==Qn&&(J===Ee?a===!1?e.has("EXT_sRGB")===!0&&ae===qt?(C.format=Ul,C.minFilter=vt,C.generateMipmaps=!1):T=Wo.sRGBToLinear(T):(ae!==qt||le!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",J)),T}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=Z,this.setTexture2DArray=oe,this.setTexture3D=G,this.setTextureCube=$,this.rebindTextures=It,this.setupRenderTarget=pn,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=nt}function e_(r,e,t){let n=t.isWebGL2;function i(s,o=null){let a;if(s===Vi)return 5121;if(s===Bp)return 32819;if(s===zp)return 32820;if(s===Op)return 5120;if(s===Fp)return 5122;if(s===Af)return 5123;if(s===kp)return 5124;if(s===Zn)return 5125;if(s===di)return 5126;if(s===Dr)return n?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Up)return 6406;if(s===qt)return 6408;if(s===Hp)return 6409;if(s===Vp)return 6410;if(s===jn)return 6402;if(s===Ls)return 34041;if(s===Ul)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Gp)return 6403;if(s===Wp)return 36244;if(s===qp)return 33319;if(s===Xp)return 33320;if(s===Yp)return 36249;if(s===el||s===tl||s===nl||s===il)if(o===Ee)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===el)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===tl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===nl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===il)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===el)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===tl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===nl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===il)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===jh||s===$h||s===Qh||s===eu)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===jh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===$h)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Qh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===eu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Kp)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===tu||s===nu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===tu)return o===Ee?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===nu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===iu||s===su||s===ru||s===ou||s===au||s===lu||s===cu||s===hu||s===uu||s===fu||s===du||s===pu||s===mu||s===gu)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===iu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===su)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ru)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ou)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===au)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===lu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===cu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===hu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===uu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===fu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===du)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===pu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===mu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===gu)return o===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===sl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===sl)return o===Ee?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(s===Zp||s===xu||s===yu||s===_u)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===sl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===xu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===yu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_u)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ts?n?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}var Ql=class extends ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ut=class extends et{constructor(){super(),this.isGroup=!0,this.type="Group"}},t_={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let p of e.hand.values()){let m=t.getJointPose(p,n),y=this._getHandJoint(c,p);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zr=class extends St{constructor(e,t,n,i,s,o,a,l,c,h){if(h=h!==void 0?h:jn,h!==jn&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===jn&&(n=Zn),n===void 0&&h===Ls&&(n=Ts),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:dt,this.minFilter=l!==void 0?l:dt,this.flipY=!1,this.generateMipmaps=!1}},ec=class extends ei{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,p=t.getContextAttributes(),m=null,y=null,_=[],x=[],v=new Set,M=new Map,R=new ut;R.layers.enable(1),R.viewport=new Xe;let P=new ut;P.layers.enable(2),P.viewport=new Xe;let w=[R,P],E=new Ql;E.layers.enable(1),E.layers.enable(2);let I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=_[G];return $===void 0&&($=new Cr,_[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=_[G];return $===void 0&&($=new Cr,_[G]=$),$.getGripSpace()},this.getHand=function(G){let $=_[G];return $===void 0&&($=new Cr,_[G]=$),$.getHandSpace()};function k(G){let $=x.indexOf(G.inputSource);if($===-1)return;let ie=_[$];ie!==void 0&&ie.dispatchEvent({type:G.type,data:G.inputSource})}function O(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",D);for(let G=0;G<_.length;G++){let $=x[G];$!==null&&(x[G]=null,_[G].disconnect($))}I=null,W=null,e.setRenderTarget(m),d=null,f=null,u=null,i=null,y=null,oe.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",O),i.addEventListener("inputsourceschange",D),p.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:p.alpha,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:d}),y=new Tt(d.framebufferWidth,d.framebufferHeight,{format:qt,type:Vi,encoding:e.outputEncoding,stencilBuffer:p.stencil})}else{let $=null,ie=null,L=null;p.depth&&(L=p.stencil?35056:33190,$=p.stencil?Ls:jn,ie=p.stencil?Ts:Zn);let ee={colorFormat:32856,depthFormat:L,scaleFactor:s};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(ee),i.updateRenderState({layers:[f]}),y=new Tt(f.textureWidth,f.textureHeight,{format:qt,type:Vi,depthTexture:new zr(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:p.stencil,encoding:e.outputEncoding,samples:p.antialias?4:0});let te=e.properties.get(y);te.__ignoreDepthValues=f.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function D(G){for(let $=0;$<G.removed.length;$++){let ie=G.removed[$],L=x.indexOf(ie);L>=0&&(x[L]=null,_[L].disconnect(ie))}for(let $=0;$<G.added.length;$++){let ie=G.added[$],L=x.indexOf(ie);if(L===-1){for(let te=0;te<_.length;te++)if(te>=x.length){x.push(ie),L=te;break}else if(x[te]===null){x[te]=ie,L=te;break}if(L===-1)break}let ee=_[L];ee&&ee.connect(ie)}}let H=new S,B=new S;function U(G,$,ie){H.setFromMatrixPosition($.matrixWorld),B.setFromMatrixPosition(ie.matrixWorld);let L=H.distanceTo(B),ee=$.projectionMatrix.elements,te=ie.projectionMatrix.elements,re=ee[14]/(ee[10]-1),fe=ee[14]/(ee[10]+1),xe=(ee[9]+1)/ee[5],Ie=(ee[9]-1)/ee[5],Ne=(ee[8]-1)/ee[0],qe=(te[8]+1)/te[0],It=re*Ne,pn=re*qe,Wt=L/(-Ne+qe),Dt=Wt*-Ne;$.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Dt),G.translateZ(Wt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let rt=re+Wt,nt=fe+Wt,Rn=It-Dt,mn=pn+(L-Dt),C=xe*fe/nt*rt,T=Ie*fe/nt*rt;G.projectionMatrix.makePerspective(Rn,mn,C,T,rt,nt)}function F(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;E.near=P.near=R.near=G.near,E.far=P.far=R.far=G.far,(I!==E.near||W!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,W=E.far);let $=G.parent,ie=E.cameras;F(E,$);for(let ee=0;ee<ie.length;ee++)F(ie[ee],$);E.matrixWorld.decompose(E.position,E.quaternion,E.scale),G.matrix.copy(E.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale);let L=G.children;for(let ee=0,te=L.length;ee<te;ee++)L[ee].updateMatrixWorld(!0);ie.length===2?U(E,R,P):E.projectionMatrix.copy(R.projectionMatrix)},this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.getPlanes=function(){return v};let X=null;function Z(G,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let L=!1;ie.length!==E.cameras.length&&(E.cameras.length=0,L=!0);for(let ee=0;ee<ie.length;ee++){let te=ie[ee],re=null;if(d!==null)re=d.getViewport(te);else{let xe=u.getViewSubImage(f,te);re=xe.viewport,ee===0&&(e.setRenderTargetTextures(y,xe.colorTexture,f.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(y))}let fe=w[ee];fe===void 0&&(fe=new ut,fe.layers.enable(ee),fe.viewport=new Xe,w[ee]=fe),fe.matrix.fromArray(te.transform.matrix),fe.projectionMatrix.fromArray(te.projectionMatrix),fe.viewport.set(re.x,re.y,re.width,re.height),ee===0&&E.matrix.copy(fe.matrix),L===!0&&E.cameras.push(fe)}}for(let ie=0;ie<_.length;ie++){let L=x[ie],ee=_[ie];L!==null&&ee!==void 0&&ee.update(L,$,c||o)}if(X&&X(G,$),$.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:$.detectedPlanes});let ie=null;for(let L of v)$.detectedPlanes.has(L)||(ie===null&&(ie=[]),ie.push(L));if(ie!==null)for(let L of ie)v.delete(L),M.delete(L),n.dispatchEvent({type:"planeremoved",data:L});for(let L of $.detectedPlanes)if(!v.has(L))v.add(L),M.set(L,$.lastChangedTime),n.dispatchEvent({type:"planeadded",data:L});else{let ee=M.get(L);L.lastChangedTime>ee&&(M.set(L,L.lastChangedTime),n.dispatchEvent({type:"planechanged",data:L}))}}g=null}let oe=new Of;oe.setAnimationLoop(Z),this.setAnimationLoop=function(G){X=G},this.dispose=function(){}}};function n_(r,e){function t(p,m){m.color.getRGB(p.fogColor.value,Nf(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,y,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?i(p,m):m.isMeshToonMaterial?(i(p,m),h(p,m)):m.isMeshPhongMaterial?(i(p,m),c(p,m)):m.isMeshStandardMaterial?(i(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(i(p,m),d(p,m)):m.isMeshDepthMaterial?i(p,m):m.isMeshDistanceMaterial?(i(p,m),g(p,m)):m.isMeshNormalMaterial?i(p,m):m.isLineBasicMaterial?(s(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?a(p,m,y,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.bumpMap&&(p.bumpMap.value=m.bumpMap,p.bumpScale.value=m.bumpScale,m.side===Mt&&(p.bumpScale.value*=-1)),m.displacementMap&&(p.displacementMap.value=m.displacementMap,p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap),m.normalMap&&(p.normalMap.value=m.normalMap,p.normalScale.value.copy(m.normalScale),m.side===Mt&&p.normalScale.value.negate()),m.specularMap&&(p.specularMap.value=m.specularMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let v=r.useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*v}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity);let _;m.map?_=m.map:m.specularMap?_=m.specularMap:m.displacementMap?_=m.displacementMap:m.normalMap?_=m.normalMap:m.bumpMap?_=m.bumpMap:m.roughnessMap?_=m.roughnessMap:m.metalnessMap?_=m.metalnessMap:m.alphaMap?_=m.alphaMap:m.emissiveMap?_=m.emissiveMap:m.clearcoatMap?_=m.clearcoatMap:m.clearcoatNormalMap?_=m.clearcoatNormalMap:m.clearcoatRoughnessMap?_=m.clearcoatRoughnessMap:m.iridescenceMap?_=m.iridescenceMap:m.iridescenceThicknessMap?_=m.iridescenceThicknessMap:m.specularIntensityMap?_=m.specularIntensityMap:m.specularColorMap?_=m.specularColorMap:m.transmissionMap?_=m.transmissionMap:m.thicknessMap?_=m.thicknessMap:m.sheenColorMap?_=m.sheenColorMap:m.sheenRoughnessMap&&(_=m.sheenRoughnessMap),_!==void 0&&(_.isWebGLRenderTarget&&(_=_.texture),_.matrixAutoUpdate===!0&&_.updateMatrix(),p.uvTransform.value.copy(_.matrix));let x;m.aoMap?x=m.aoMap:m.lightMap&&(x=m.lightMap),x!==void 0&&(x.isWebGLRenderTarget&&(x=x.texture),x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uv2Transform.value.copy(x.matrix))}function s(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function a(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x;m.map?x=m.map:m.alphaMap&&(x=m.alphaMap),x!==void 0&&(x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uvTransform.value.copy(x.matrix))}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y;m.map?y=m.map:m.alphaMap&&(y=m.alphaMap),y!==void 0&&(y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uvTransform.value.copy(y.matrix))}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.roughness.value=m.roughness,p.metalness.value=m.metalness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap)),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),p.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===Mt&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap)),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap)}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){p.referencePosition.value.copy(m.referencePosition),p.nearDistance.value=m.nearDistance,p.farDistance.value=m.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function i_(r,e,t,n){let i={},s={},o=[],a=t.isWebGL2?r.getParameter(35375):0;function l(_,x){let v=x.program;n.uniformBlockBinding(_,v)}function c(_,x){let v=i[_.id];v===void 0&&(g(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",m));let M=x.program;n.updateUBOMapping(_,M);let R=e.render.frame;s[_.id]!==R&&(f(_),s[_.id]=R)}function h(_){let x=u();_.__bindingPointIndex=x;let v=r.createBuffer(),M=_.__size,R=_.usage;return r.bindBuffer(35345,v),r.bufferData(35345,M,R),r.bindBuffer(35345,null),r.bindBufferBase(35345,x,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=i[_.id],v=_.uniforms,M=_.__cache;r.bindBuffer(35345,x);for(let R=0,P=v.length;R<P;R++){let w=v[R];if(d(w,R,M)===!0){let E=w.__offset,I=Array.isArray(w.value)?w.value:[w.value],W=0;for(let k=0;k<I.length;k++){let O=I[k],D=p(O);typeof O=="number"?(w.__data[0]=O,r.bufferSubData(35345,E+W,w.__data)):O.isMatrix3?(w.__data[0]=O.elements[0],w.__data[1]=O.elements[1],w.__data[2]=O.elements[2],w.__data[3]=O.elements[0],w.__data[4]=O.elements[3],w.__data[5]=O.elements[4],w.__data[6]=O.elements[5],w.__data[7]=O.elements[0],w.__data[8]=O.elements[6],w.__data[9]=O.elements[7],w.__data[10]=O.elements[8],w.__data[11]=O.elements[0]):(O.toArray(w.__data,W),W+=D.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(35345,E,w.__data)}}r.bindBuffer(35345,null)}function d(_,x,v){let M=_.value;if(v[x]===void 0){if(typeof M=="number")v[x]=M;else{let R=Array.isArray(M)?M:[M],P=[];for(let w=0;w<R.length;w++)P.push(R[w].clone());v[x]=P}return!0}else if(typeof M=="number"){if(v[x]!==M)return v[x]=M,!0}else{let R=Array.isArray(v[x])?v[x]:[v[x]],P=Array.isArray(M)?M:[M];for(let w=0;w<R.length;w++){let E=R[w];if(E.equals(P[w])===!1)return E.copy(P[w]),!0}}return!1}function g(_){let x=_.uniforms,v=0,M=16,R=0;for(let P=0,w=x.length;P<w;P++){let E=x[P],I={boundary:0,storage:0},W=Array.isArray(E.value)?E.value:[E.value];for(let k=0,O=W.length;k<O;k++){let D=W[k],H=p(D);I.boundary+=H.boundary,I.storage+=H.storage}if(E.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=v,P>0){R=v%M;let k=M-R;R!==0&&k-I.boundary<0&&(v+=M-R,E.__offset=v)}v+=I.storage}return R=v%M,R>0&&(v+=M-R),_.__size=v,_.__cache={},this}function p(_){let x={boundary:0,storage:0};return typeof _=="number"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function y(){for(let _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:l,update:c,dispose:y}}function s_(){let r=Fr("canvas");return r.style.display="block",r}function ya(r={}){this.isWebGLRenderer=!0;let e=r.canvas!==void 0?r.canvas:s_(),t=r.context!==void 0?r.context:null,n=r.depth!==void 0?r.depth:!0,i=r.stencil!==void 0?r.stencil:!0,s=r.antialias!==void 0?r.antialias:!1,o=r.premultipliedAlpha!==void 0?r.premultipliedAlpha:!0,a=r.preserveDrawingBuffer!==void 0?r.preserveDrawingBuffer:!1,l=r.powerPreference!==void 0?r.powerPreference:"default",c=r.failIfMajorPerformanceCaveat!==void 0?r.failIfMajorPerformanceCaveat:!1,h;t!==null?h=t.getContextAttributes().alpha:h=r.alpha!==void 0?r.alpha:!1;let u=null,f=null,d=[],g=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Qn,this.useLegacyLights=!0,this.toneMapping=_n,this.toneMappingExposure=1;let p=this,m=!1,y=0,_=0,x=null,v=-1,M=null,R=new Xe,P=new Xe,w=null,E=e.width,I=e.height,W=1,k=null,O=null,D=new Xe(0,0,E,I),H=new Xe(0,0,E,I),B=!1,U=new Br,F=!1,X=!1,Z=null,oe=new _e,G=new S,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ie(){return x===null?W:1}let L=t;function ee(A,V){for(let Y=0;Y<A.length;Y++){let z=A[Y],j=e.getContext(z,V);if(j!==null)return j}return null}try{let A={alpha:!0,depth:n,stencil:i,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sc}`),e.addEventListener("webglcontextlost",Re,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",ve,!1),L===null){let V=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&V.shift(),L=ee(V,A),L===null)throw ee(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let te,re,fe,xe,Ie,Ne,qe,It,pn,Wt,Dt,rt,nt,Rn,mn,C,T,J,ae,le,ue,we,pe,Q;function Ae(){te=new Tx(L),re=new _x(L,te,r),te.init(re),we=new e_(L,te,re),fe=new $y(L,te,re),xe=new Rx,Ie=new Uy,Ne=new Qy(L,te,fe,Ie,re,we,xe),qe=new bx(p),It=new Sx(p),pn=new km(L,re),pe=new xx(L,te,pn,re),Wt=new Ex(L,pn,xe,pe),Dt=new Ix(L,Wt,pn,xe),ae=new Lx(L,re,Ne),C=new vx(Ie),rt=new zy(p,qe,It,te,re,pe,C),nt=new n_(p,Ie),Rn=new Vy,mn=new Ky(te,re),J=new gx(p,qe,It,fe,Dt,h,o),T=new jy(p,Dt,re),Q=new i_(L,xe,re,fe),le=new yx(L,te,xe,re),ue=new Ax(L,te,xe,re),xe.programs=rt.programs,p.capabilities=re,p.extensions=te,p.properties=Ie,p.renderLists=Rn,p.shadowMap=T,p.state=fe,p.info=xe}Ae();let ge=new ec(p,L);this.xr=ge,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(E,I,!1))},this.getSize=function(A){return A.set(E,I)},this.setSize=function(A,V,Y=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=A,I=V,e.width=Math.floor(A*W),e.height=Math.floor(V*W),Y===!0&&(e.style.width=A+"px",e.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(E*W,I*W).floor()},this.setDrawingBufferSize=function(A,V,Y){E=A,I=V,W=Y,e.width=Math.floor(A*Y),e.height=Math.floor(V*Y),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(D)},this.setViewport=function(A,V,Y,z){A.isVector4?D.set(A.x,A.y,A.z,A.w):D.set(A,V,Y,z),fe.viewport(R.copy(D).multiplyScalar(W).floor())},this.getScissor=function(A){return A.copy(H)},this.setScissor=function(A,V,Y,z){A.isVector4?H.set(A.x,A.y,A.z,A.w):H.set(A,V,Y,z),fe.scissor(P.copy(H).multiplyScalar(W).floor())},this.getScissorTest=function(){return B},this.setScissorTest=function(A){fe.setScissorTest(B=A)},this.setOpaqueSort=function(A){k=A},this.setTransparentSort=function(A){O=A},this.getClearColor=function(A){return A.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor.apply(J,arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha.apply(J,arguments)},this.clear=function(A=!0,V=!0,Y=!0){let z=0;A&&(z|=16384),V&&(z|=256),Y&&(z|=1024),L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Re,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",ve,!1),Rn.dispose(),mn.dispose(),Ie.dispose(),qe.dispose(),It.dispose(),Dt.dispose(),pe.dispose(),Q.dispose(),rt.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ne),ge.removeEventListener("sessionend",de),Z&&(Z.dispose(),Z=null),me.stop()};function Re(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),m=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),m=!1;let A=xe.autoReset,V=T.enabled,Y=T.autoUpdate,z=T.needsUpdate,j=T.type;Ae(),xe.autoReset=A,T.enabled=V,T.autoUpdate=Y,T.needsUpdate=z,T.type=j}function ve(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ge(A){let V=A.target;V.removeEventListener("dispose",Ge),it(V)}function it(A){gt(A),Ie.remove(A)}function gt(A){let V=Ie.get(A).programs;V!==void 0&&(V.forEach(function(Y){rt.releaseProgram(Y)}),A.isShaderMaterial&&rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,Y,z,j,Me){V===null&&(V=$);let Pe=j.isMesh&&j.matrixWorld.determinant()<0,Oe=ip(A,V,Y,z,j);fe.setMaterial(z,Pe);let Fe=Y.index,We=1;z.wireframe===!0&&(Fe=Wt.getWireframeAttribute(Y),We=2);let ke=Y.drawRange,Be=Y.attributes.position,lt=ke.start*We,Zt=(ke.start+ke.count)*We;Me!==null&&(lt=Math.max(lt,Me.start*We),Zt=Math.min(Zt,(Me.start+Me.count)*We)),Fe!==null?(lt=Math.max(lt,0),Zt=Math.min(Zt,Fe.count)):Be!=null&&(lt=Math.max(lt,0),Zt=Math.min(Zt,Be.count));let Hn=Zt-lt;if(Hn<0||Hn===1/0)return;pe.setup(j,z,Oe,Y,Fe);let Ni,ct=le;if(Fe!==null&&(Ni=pn.get(Fe),ct=ue,ct.setIndex(Ni)),j.isMesh)z.wireframe===!0?(fe.setLineWidth(z.wireframeLinewidth*ie()),ct.setMode(1)):ct.setMode(4);else if(j.isLine){let ze=z.linewidth;ze===void 0&&(ze=1),fe.setLineWidth(ze*ie()),j.isLineSegments?ct.setMode(1):j.isLineLoop?ct.setMode(2):ct.setMode(3)}else j.isPoints?ct.setMode(0):j.isSprite&&ct.setMode(4);if(j.isInstancedMesh)ct.renderInstances(lt,Hn,j.count);else if(Y.isInstancedBufferGeometry){let ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ja=Math.min(Y.instanceCount,ze);ct.renderInstances(lt,Hn,Ja)}else ct.render(lt,Hn)},this.compile=function(A,V){function Y(z,j,Me){z.transparent===!0&&z.side===Pt&&z.forceSinglePass===!1?(z.side=Mt,z.needsUpdate=!0,rn(z,j,Me),z.side=Nn,z.needsUpdate=!0,rn(z,j,Me),z.side=Pt):rn(z,j,Me)}f=mn.get(A),f.init(),g.push(f),A.traverseVisible(function(z){z.isLight&&z.layers.test(V.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights(p.useLegacyLights),A.traverse(function(z){let j=z.material;if(j)if(Array.isArray(j))for(let Me=0;Me<j.length;Me++){let Pe=j[Me];Y(Pe,A,z)}else Y(j,A,z)}),g.pop(),f=null};let N=null;function K(A){N&&N(A)}function ne(){me.stop()}function de(){me.start()}let me=new Of;me.setAnimationLoop(K),typeof self!="undefined"&&me.setContext(self),this.setAnimationLoop=function(A){N=A,ge.setAnimationLoop(A),A===null?me.stop():me.start()},ge.addEventListener("sessionstart",ne),ge.addEventListener("sessionend",de),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(V),V=ge.getCamera()),A.isScene===!0&&A.onBeforeRender(p,A,V,x),f=mn.get(A,g.length),f.init(),g.push(f),oe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),U.setFromProjectionMatrix(oe),X=this.localClippingEnabled,F=C.init(this.clippingPlanes,X),u=Rn.get(A,d.length),u.init(),d.push(u),$e(A,V,0,p.sortObjects),u.finish(),p.sortObjects===!0&&u.sort(k,O),F===!0&&C.beginShadows();let Y=f.state.shadowsArray;if(T.render(Y,A,V),F===!0&&C.endShadows(),this.info.autoReset===!0&&this.info.reset(),J.render(u,A),f.setupLights(p.useLegacyLights),V.isArrayCamera){let z=V.cameras;for(let j=0,Me=z.length;j<Me;j++){let Pe=z[j];xt(u,A,Pe,Pe.viewport)}}else xt(u,A,V);x!==null&&(Ne.updateMultisampleRenderTarget(x),Ne.updateRenderTargetMipmap(x)),A.isScene===!0&&A.onAfterRender(p,A,V),pe.resetDefaultState(),v=-1,M=null,g.pop(),g.length>0?f=g[g.length-1]:f=null,d.pop(),d.length>0?u=d[d.length-1]:u=null};function $e(A,V,Y,z){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||U.intersectsSprite(A)){z&&G.setFromMatrixPosition(A.matrixWorld).applyMatrix4(oe);let Pe=Dt.update(A),Oe=A.material;Oe.visible&&u.push(A,Pe,Oe,Y,G.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(A.isSkinnedMesh&&A.skeleton.frame!==xe.render.frame&&(A.skeleton.update(),A.skeleton.frame=xe.render.frame),!A.frustumCulled||U.intersectsObject(A))){z&&G.setFromMatrixPosition(A.matrixWorld).applyMatrix4(oe);let Pe=Dt.update(A),Oe=A.material;if(Array.isArray(Oe)){let Fe=Pe.groups;for(let We=0,ke=Fe.length;We<ke;We++){let Be=Fe[We],lt=Oe[Be.materialIndex];lt&&lt.visible&&u.push(A,Pe,lt,Y,G.z,Be)}}else Oe.visible&&u.push(A,Pe,Oe,Y,G.z,null)}}let Me=A.children;for(let Pe=0,Oe=Me.length;Pe<Oe;Pe++)$e(Me[Pe],V,Y,z)}function xt(A,V,Y,z){let j=A.opaque,Me=A.transmissive,Pe=A.transparent;f.setupLightsView(Y),F===!0&&C.setGlobalState(p.clippingPlanes,Y),Me.length>0&&Nt(j,V,Y),z&&fe.viewport(R.copy(z)),j.length>0&&Cn(j,V,Y),Me.length>0&&Cn(Me,V,Y),Pe.length>0&&Cn(Pe,V,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Nt(A,V,Y){let z=re.isWebGL2;Z===null&&(Z=new Tt(1024,1024,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")?Dr:Vi,minFilter:gi,samples:z&&s===!0?4:0}));let j=p.getRenderTarget();p.setRenderTarget(Z),p.clear();let Me=p.toneMapping;p.toneMapping=_n,Cn(A,V,Y),p.toneMapping=Me,Ne.updateMultisampleRenderTarget(Z),Ne.updateRenderTargetMipmap(Z),p.setRenderTarget(j)}function Cn(A,V,Y){let z=V.isScene===!0?V.overrideMaterial:null;for(let j=0,Me=A.length;j<Me;j++){let Pe=A[j],Oe=Pe.object,Fe=Pe.geometry,We=z===null?Pe.material:z,ke=Pe.group;Oe.layers.test(Y.layers)&&ot(Oe,V,Y,Fe,We,ke)}}function ot(A,V,Y,z,j,Me){A.onBeforeRender(p,V,Y,z,j,Me),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(p,V,Y,z,A,Me),j.transparent===!0&&j.side===Pt&&j.forceSinglePass===!1?(j.side=Mt,j.needsUpdate=!0,p.renderBufferDirect(Y,V,z,j,A,Me),j.side=Nn,j.needsUpdate=!0,p.renderBufferDirect(Y,V,z,j,A,Me),j.side=Pt):p.renderBufferDirect(Y,V,z,j,A,Me),A.onAfterRender(p,V,Y,z,j,Me)}function rn(A,V,Y){V.isScene!==!0&&(V=$);let z=Ie.get(A),j=f.state.lights,Me=f.state.shadowsArray,Pe=j.state.version,Oe=rt.getParameters(A,j.state,Me,V,Y),Fe=rt.getProgramCacheKey(Oe),We=z.programs;z.environment=A.isMeshStandardMaterial?V.environment:null,z.fog=V.fog,z.envMap=(A.isMeshStandardMaterial?It:qe).get(A.envMap||z.environment),We===void 0&&(A.addEventListener("dispose",Ge),We=new Map,z.programs=We);let ke=We.get(Fe);if(ke!==void 0){if(z.currentProgram===ke&&z.lightsStateVersion===Pe)return Pn(A,Oe),ke}else Oe.uniforms=rt.getUniforms(A),A.onBuild(Y,Oe,p),A.onBeforeCompile(Oe,p),ke=rt.acquireProgram(Oe,Fe),We.set(Fe,ke),z.uniforms=Oe.uniforms;let Be=z.uniforms;(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=C.uniform),Pn(A,Oe),z.needsLights=rp(A),z.lightsStateVersion=Pe,z.needsLights&&(Be.ambientLightColor.value=j.state.ambient,Be.lightProbe.value=j.state.probe,Be.directionalLights.value=j.state.directional,Be.directionalLightShadows.value=j.state.directionalShadow,Be.spotLights.value=j.state.spot,Be.spotLightShadows.value=j.state.spotShadow,Be.rectAreaLights.value=j.state.rectArea,Be.ltc_1.value=j.state.rectAreaLTC1,Be.ltc_2.value=j.state.rectAreaLTC2,Be.pointLights.value=j.state.point,Be.pointLightShadows.value=j.state.pointShadow,Be.hemisphereLights.value=j.state.hemi,Be.directionalShadowMap.value=j.state.directionalShadowMap,Be.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Be.spotShadowMap.value=j.state.spotShadowMap,Be.spotLightMatrix.value=j.state.spotLightMatrix,Be.spotLightMap.value=j.state.spotLightMap,Be.pointShadowMap.value=j.state.pointShadowMap,Be.pointShadowMatrix.value=j.state.pointShadowMatrix);let lt=ke.getUniforms(),Zt=Rs.seqWithValue(lt.seq,Be);return z.currentProgram=ke,z.uniformsList=Zt,ke}function Pn(A,V){let Y=Ie.get(A);Y.outputEncoding=V.outputEncoding,Y.instancing=V.instancing,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function ip(A,V,Y,z,j){V.isScene!==!0&&(V=$),Ne.resetTextureUnits();let Me=V.fog,Pe=z.isMeshStandardMaterial?V.environment:null,Oe=x===null?p.outputEncoding:x.isXRRenderTarget===!0?x.texture.encoding:Qn,Fe=(z.isMeshStandardMaterial?It:qe).get(z.envMap||Pe),We=z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ke=!!z.normalMap&&!!Y.attributes.tangent,Be=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,Zt=!!Y.morphAttributes.color,Hn=z.toneMapped?p.toneMapping:_n,Ni=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ct=Ni!==void 0?Ni.length:0,ze=Ie.get(z),Ja=f.state.lights;if(F===!0&&(X===!0||A!==M)){let Jt=A===M&&z.id===v;C.setState(z,A,Jt)}let yt=!1;z.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Ja.state.version||ze.outputEncoding!==Oe||j.isInstancedMesh&&ze.instancing===!1||!j.isInstancedMesh&&ze.instancing===!0||j.isSkinnedMesh&&ze.skinning===!1||!j.isSkinnedMesh&&ze.skinning===!0||ze.envMap!==Fe||z.fog===!0&&ze.fog!==Me||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==C.numPlanes||ze.numIntersection!==C.numIntersection)||ze.vertexAlphas!==We||ze.vertexTangents!==ke||ze.morphTargets!==Be||ze.morphNormals!==lt||ze.morphColors!==Zt||ze.toneMapping!==Hn||re.isWebGL2===!0&&ze.morphTargetsCount!==ct)&&(yt=!0):(yt=!0,ze.__version=z.version);let Oi=ze.currentProgram;yt===!0&&(Oi=rn(z,V,j));let Wh=!1,ur=!1,ja=!1,Ot=Oi.getUniforms(),Fi=ze.uniforms;if(fe.useProgram(Oi.program)&&(Wh=!0,ur=!0,ja=!0),z.id!==v&&(v=z.id,ur=!0),Wh||M!==A){if(Ot.setValue(L,"projectionMatrix",A.projectionMatrix),re.logarithmicDepthBuffer&&Ot.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),M!==A&&(M=A,ur=!0,ja=!0),z.isShaderMaterial||z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshStandardMaterial||z.envMap){let Jt=Ot.map.cameraPosition;Jt!==void 0&&Jt.setValue(L,G.setFromMatrixPosition(A.matrixWorld))}(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ot.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial||z.isShadowMaterial||j.isSkinnedMesh)&&Ot.setValue(L,"viewMatrix",A.matrixWorldInverse)}if(j.isSkinnedMesh){Ot.setOptional(L,j,"bindMatrix"),Ot.setOptional(L,j,"bindMatrixInverse");let Jt=j.skeleton;Jt&&(re.floatVertexTextures?(Jt.boneTexture===null&&Jt.computeBoneTexture(),Ot.setValue(L,"boneTexture",Jt.boneTexture,Ne),Ot.setValue(L,"boneTextureSize",Jt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}let $a=Y.morphAttributes;if(($a.position!==void 0||$a.normal!==void 0||$a.color!==void 0&&re.isWebGL2===!0)&&ae.update(j,Y,Oi),(ur||ze.receiveShadow!==j.receiveShadow)&&(ze.receiveShadow=j.receiveShadow,Ot.setValue(L,"receiveShadow",j.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Fi.envMap.value=Fe,Fi.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ur&&(Ot.setValue(L,"toneMappingExposure",p.toneMappingExposure),ze.needsLights&&sp(Fi,ja),Me&&z.fog===!0&&nt.refreshFogUniforms(Fi,Me),nt.refreshMaterialUniforms(Fi,z,W,I,Z),Rs.upload(L,ze.uniformsList,Fi,Ne)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Rs.upload(L,ze.uniformsList,Fi,Ne),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ot.setValue(L,"center",j.center),Ot.setValue(L,"modelViewMatrix",j.modelViewMatrix),Ot.setValue(L,"normalMatrix",j.normalMatrix),Ot.setValue(L,"modelMatrix",j.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Jt=z.uniformsGroups;for(let Qa=0,op=Jt.length;Qa<op;Qa++)if(re.isWebGL2){let qh=Jt[Qa];Q.update(qh,Oi),Q.bind(qh,Oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Oi}function sp(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function rp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(A,V,Y){Ie.get(A.texture).__webglTexture=V,Ie.get(A.depthTexture).__webglTexture=Y;let z=Ie.get(A);z.__hasExternalTextures=!0,z.__hasExternalTextures&&(z.__autoAllocateDepthBuffer=Y===void 0,z.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,V){let Y=Ie.get(A);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,Y=0){x=A,y=V,_=Y;let z=!0,j=null,Me=!1,Pe=!1;if(A){let Fe=Ie.get(A);Fe.__useDefaultFramebuffer!==void 0?(fe.bindFramebuffer(36160,null),z=!1):Fe.__webglFramebuffer===void 0?Ne.setupRenderTarget(A):Fe.__hasExternalTextures&&Ne.rebindTextures(A,Ie.get(A.texture).__webglTexture,Ie.get(A.depthTexture).__webglTexture);let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Pe=!0);let ke=Ie.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(j=ke[V],Me=!0):re.isWebGL2&&A.samples>0&&Ne.useMultisampledRTT(A)===!1?j=Ie.get(A).__webglMultisampledFramebuffer:j=ke,R.copy(A.viewport),P.copy(A.scissor),w=A.scissorTest}else R.copy(D).multiplyScalar(W).floor(),P.copy(H).multiplyScalar(W).floor(),w=B;if(fe.bindFramebuffer(36160,j)&&re.drawBuffers&&z&&fe.drawBuffers(A,j),fe.viewport(R),fe.scissor(P),fe.setScissorTest(w),Me){let Fe=Ie.get(A.texture);L.framebufferTexture2D(36160,36064,34069+V,Fe.__webglTexture,Y)}else if(Pe){let Fe=Ie.get(A.texture),We=V||0;L.framebufferTextureLayer(36160,36064,Fe.__webglTexture,Y||0,We)}v=-1},this.readRenderTargetPixels=function(A,V,Y,z,j,Me,Pe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe]),Oe){fe.bindFramebuffer(36160,Oe);try{let Fe=A.texture,We=Fe.format,ke=Fe.type;if(We!==qt&&we.convert(We)!==L.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Be=ke===Dr&&(te.has("EXT_color_buffer_half_float")||re.isWebGL2&&te.has("EXT_color_buffer_float"));if(ke!==Vi&&we.convert(ke)!==L.getParameter(35738)&&!(ke===di&&(re.isWebGL2||te.has("OES_texture_float")||te.has("WEBGL_color_buffer_float")))&&!Be){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-z&&Y>=0&&Y<=A.height-j&&L.readPixels(V,Y,z,j,we.convert(We),we.convert(ke),Me)}finally{let Fe=x!==null?Ie.get(x).__webglFramebuffer:null;fe.bindFramebuffer(36160,Fe)}}},this.copyFramebufferToTexture=function(A,V,Y=0){let z=Math.pow(2,-Y),j=Math.floor(V.image.width*z),Me=Math.floor(V.image.height*z);Ne.setTexture2D(V,0),L.copyTexSubImage2D(3553,Y,0,0,A.x,A.y,j,Me),fe.unbindTexture()},this.copyTextureToTexture=function(A,V,Y,z=0){let j=V.image.width,Me=V.image.height,Pe=we.convert(Y.format),Oe=we.convert(Y.type);Ne.setTexture2D(Y,0),L.pixelStorei(37440,Y.flipY),L.pixelStorei(37441,Y.premultiplyAlpha),L.pixelStorei(3317,Y.unpackAlignment),V.isDataTexture?L.texSubImage2D(3553,z,A.x,A.y,j,Me,Pe,Oe,V.image.data):V.isCompressedTexture?L.compressedTexSubImage2D(3553,z,A.x,A.y,V.mipmaps[0].width,V.mipmaps[0].height,Pe,V.mipmaps[0].data):L.texSubImage2D(3553,z,A.x,A.y,Pe,Oe,V.image),z===0&&Y.generateMipmaps&&L.generateMipmap(3553),fe.unbindTexture()},this.copyTextureToTexture3D=function(A,V,Y,z,j=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Me=A.max.x-A.min.x+1,Pe=A.max.y-A.min.y+1,Oe=A.max.z-A.min.z+1,Fe=we.convert(z.format),We=we.convert(z.type),ke;if(z.isData3DTexture)Ne.setTexture3D(z,0),ke=32879;else if(z.isDataArrayTexture)Ne.setTexture2DArray(z,0),ke=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(37440,z.flipY),L.pixelStorei(37441,z.premultiplyAlpha),L.pixelStorei(3317,z.unpackAlignment);let Be=L.getParameter(3314),lt=L.getParameter(32878),Zt=L.getParameter(3316),Hn=L.getParameter(3315),Ni=L.getParameter(32877),ct=Y.isCompressedTexture?Y.mipmaps[0]:Y.image;L.pixelStorei(3314,ct.width),L.pixelStorei(32878,ct.height),L.pixelStorei(3316,A.min.x),L.pixelStorei(3315,A.min.y),L.pixelStorei(32877,A.min.z),Y.isDataTexture||Y.isData3DTexture?L.texSubImage3D(ke,j,V.x,V.y,V.z,Me,Pe,Oe,Fe,We,ct.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(ke,j,V.x,V.y,V.z,Me,Pe,Oe,Fe,ct.data)):L.texSubImage3D(ke,j,V.x,V.y,V.z,Me,Pe,Oe,Fe,We,ct),L.pixelStorei(3314,Be),L.pixelStorei(32878,lt),L.pixelStorei(3316,Zt),L.pixelStorei(3315,Hn),L.pixelStorei(32877,Ni),j===0&&z.generateMipmaps&&L.generateMipmap(ke),fe.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?Ne.setTextureCube(A,0):A.isData3DTexture?Ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ne.setTexture2DArray(A,0):Ne.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){y=0,_=0,x=null,fe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(ya.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(r){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!r}}});var tc=class extends ya{};tc.prototype.isWebGL1Renderer=!0;var $o=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new he(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}},Os=class extends et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}},Fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zl,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kt=new S,Wi=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ni=class extends Ht{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gs,_r=new S,xs=new S,ys=new S,_s=new se,vr=new se,Uf=new _e,Io=new S,br=new S,Do=new S,ef=new se,Cl=new se,tf=new se,_i=class extends et{constructor(e){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fs(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Wi(n,3,0,!1)),gs.setAttribute("uv",new Wi(n,2,3,!1))}this.geometry=gs,this.material=e!==void 0?e:new ni,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),Uf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-ys.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;No(Io.set(-.5,-.5,0),ys,o,xs,i,s),No(br.set(.5,-.5,0),ys,o,xs,i,s),No(Do.set(.5,.5,0),ys,o,xs,i,s),ef.set(0,0),Cl.set(1,0),tf.set(1,1);let a=e.ray.intersectTriangle(Io,br,Do,!1,_r);if(a===null&&(No(br.set(-.5,.5,0),ys,o,xs,i,s),Cl.set(0,1),a=e.ray.intersectTriangle(Io,Do,br,!1,_r),a===null))return;let l=e.ray.origin.distanceTo(_r);l<e.near||l>e.far||t.push({distance:l,point:_r.clone(),uv:As.getUV(_r,Io,br,Do,ef,Cl,tf,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function No(r,e,t,n,i,s){_s.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(vr.x=s*_s.x-i*_s.y,vr.y=i*_s.x+s*_s.y):vr.copy(_s),r.copy(e),r.x+=vr.x,r.y+=vr.y,r.applyMatrix4(Uf)}var nf=new S,sf=new Xe,rf=new Xe,r_=new S,of=new _e,vi=class extends ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new _e,this.bindMatrixInverse=new _e}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){let n=this.skeleton,i=this.geometry;sf.fromBufferAttribute(i.attributes.skinIndex,e),rf.fromBufferAttribute(i.attributes.skinWeight,e),nf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=rf.getComponent(s);if(o!==0){let a=sf.getComponent(s);of.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(r_.copy(nf).applyMatrix4(of),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ur=class extends et{constructor(){super(),this.isBone=!0,this.type="Bone"}},nc=class extends St{constructor(e=null,t=1,n=1,i,s,o,a,l,c=dt,h=dt,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},af=new _e,o_=new _e,Qo=class r{constructor(e=[],t=[]){this.uuid=vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.frame=-1,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new _e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new _e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:o_;af.multiplyMatrices(a,t[s]),af.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Pf(e),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nc(t,e,e,qt,di);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this.boneTextureSize=e,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ur),this.bones.push(o),this.boneInverses.push(new _e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.5,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},qi=class extends Ke{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lf=new _e,cf=new _e,Oo=[],a_=new _e,wr=new ye,ks=class extends ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1;for(let i=0;i<n;i++)this.setMatrixAt(i,a_)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0)for(let s=0;s<i;s++){this.getMatrixAt(s,lf),cf.multiplyMatrices(n,lf),wr.matrixWorld=cf,wr.raycast(e,Oo);for(let o=0,a=Oo.length;o<a;o++){let l=Oo[o];l.instanceId=s,l.object=this,t.push(l)}Oo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},Hr=class extends Ht{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hf=new S,uf=new S,ff=new _e,Pl=new kr,Fo=new ti,Bs=class extends et{constructor(e=new Qe,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)hf.fromBufferAttribute(t,i-1),uf.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=hf.distanceTo(uf);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(i),Fo.radius+=s,e.ray.intersectsSphere(Fo)===!1)return;ff.copy(i).invert(),Pl.copy(e.ray).applyMatrix4(ff);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new S,h=new S,u=new S,f=new S,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let y=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let x=y,v=_-1;x<v;x+=d){let M=g.getX(x),R=g.getX(x+1);if(c.fromBufferAttribute(m,M),h.fromBufferAttribute(m,R),Pl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let y=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let x=y,v=_-1;x<v;x+=d){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),Pl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(f);R<e.near||R>e.far||t.push({distance:R,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},df=new S,pf=new S,ea=class extends Bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)df.fromBufferAttribute(t,i),pf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+df.distanceTo(pf);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ta=class extends Bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xi=class extends Ht{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mf=new _e,ic=new kr,ko=new ti,Bo=new S,zs=class extends et{constructor(e=new Qe,t=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(i),ko.radius+=s,e.ray.intersectsSphere(ko)===!1)return;mf.copy(i).invert(),ic.copy(e.ray).applyMatrix4(mf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,p=d;g<p;g++){let m=c.getX(g);Bo.fromBufferAttribute(u,m),gf(Bo,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,p=d;g<p;g++)Bo.fromBufferAttribute(u,g),gf(Bo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function gf(r,e,t,n,i,s,o){let a=ic.distanceSqToPoint(r);if(a<t){let l=new S;ic.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var wt=class extends St{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new se:new S);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new S,i=[],s=[],o=[],a=new S,l=new _e;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new S)}s[0]=new S,o[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(bt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(bt(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends an{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new se,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sc=class extends Vr{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var zo=new S,Ll=new Nc,Il=new Nc,Dl=new Nc,rc=class extends an{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new S){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(zo.subVectors(i[0],i[1]).add(i[0]),c=zo);let u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(zo.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=zo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);p<1e-4&&(p=1),g<1e-4&&(g=p),m<1e-4&&(m=p),Ll.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,p,m),Il.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,p,m),Dl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,p,m)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Il.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Dl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ll.calc(l),Il.calc(l),Dl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new S().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function l_(r,e){let t=1-r;return t*t*e}function c_(r,e){return 2*(1-r)*r*e}function h_(r,e){return r*r*e}function Pr(r,e,t,n){return l_(r,e)+c_(r,t)+h_(r,n)}function u_(r,e){let t=1-r;return t*t*t*e}function f_(r,e){let t=1-r;return 3*t*t*r*e}function d_(r,e){return 3*(1-r)*r*r*e}function p_(r,e){return r*r*r*e}function Lr(r,e,t,n,i){return u_(r,e)+f_(r,t)+d_(r,n)+p_(r,i)}var na=class extends an{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Lr(e,i.x,s.x,o.x,a.x),Lr(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends an{constructor(e=new S,t=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new S){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Lr(e,i.x,s.x,o.x,a.x),Lr(e,i.y,s.y,o.y,a.y),Lr(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gr=class extends an{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends an{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends an{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Pr(e,i.x,s.x,o.x),Pr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends an{constructor(e=new S,t=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new S){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Pr(e,i.x,s.x,o.x),Pr(e,i.y,s.y,o.y),Pr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(xf(a,l.x,c.x,h.x,u.x),xf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this}},m_=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:rc,CubicBezierCurve:na,CubicBezierCurve3:oc,EllipseCurve:Vr,LineCurve:Gr,LineCurve3:ac,QuadraticBezierCurve:ia,QuadraticBezierCurve3:lc,SplineCurve:sa}),cc=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new Gr(t,e))}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new m_[i.type]().fromJSON(i))}return this}},hc=class extends cc{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gr(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ia(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new na(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new Vr(e,t,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},uc=class r extends Qe{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=bt(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new S,f=new se,d=new S,g=new S,p=new S,m=0,y=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,d.x=y*1,d.y=-m,d.z=y*0,p.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(p.x,p.y,p.z);break;default:m=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,d.x=y*1,d.y=-m,d.z=y*0,g.copy(d),d.x+=p.x,d.y+=p.y,d.z+=p.z,d.normalize(),l.push(d.x,d.y,d.z),p.copy(g)}for(let _=0;_<=t;_++){let x=n+_*h*i,v=Math.sin(x),M=Math.cos(x);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*v,u.y=e[R].y,u.z=e[R].x*M,o.push(u.x,u.y,u.z),f.x=_/t,f.y=R/(e.length-1),a.push(f.x,f.y);let P=l[3*R+0]*v,w=l[3*R+1],E=l[3*R+0]*M;c.push(P,w,E)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let v=x+_*e.length,M=v,R=v+e.length,P=v+e.length+1,w=v+1;s.push(M,R,w),s.push(P,w,R)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ra=class r extends uc{constructor(e=1,t=1,n=4,i=8){let s=new hc;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Yi=class r extends Qe{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new S,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oa=class r extends Qe{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,p=[],m=n/2,y=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(d,2));function _(){let v=new S,M=new S,R=0,P=(t-e)/n;for(let w=0;w<=s;w++){let E=[],I=w/s,W=I*(t-e)+e;for(let k=0;k<=i;k++){let O=k/i,D=O*l+a,H=Math.sin(D),B=Math.cos(D);M.x=W*H,M.y=-I*n+m,M.z=W*B,u.push(M.x,M.y,M.z),v.set(H,P,B).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-I),E.push(g++)}p.push(E)}for(let w=0;w<i;w++)for(let E=0;E<s;E++){let I=p[E][w],W=p[E+1][w],k=p[E+1][w+1],O=p[E][w+1];h.push(I,W,O),h.push(W,k,O),R+=6}c.addGroup(y,R,0),y+=R}function x(v){let M=g,R=new se,P=new S,w=0,E=v===!0?e:t,I=v===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*I,0),f.push(0,I,0),d.push(.5,.5),g++;let W=g;for(let k=0;k<=i;k++){let D=k/i*l+a,H=Math.cos(D),B=Math.sin(D);P.x=E*B,P.y=m*I,P.z=E*H,u.push(P.x,P.y,P.z),f.push(0,I,0),R.x=H*.5+.5,R.y=B*.5*I+.5,d.push(R.x,R.y),g++}for(let k=0;k<i;k++){let O=M+k,D=W+k;v===!0?h.push(D,D+1,O):h.push(D+1,D,O),w+=3}c.addGroup(y,w,v===!0?1:2),y+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wr=class r extends Qe{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new S,g=new se;for(let p=0;p<=i;p++){for(let m=0;m<=n;m++){let y=s+m/n*o;d.x=u*Math.cos(y),d.y=u*Math.sin(y),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let p=0;p<i;p++){let m=p*(n+1);for(let y=0;y<n;y++){let _=y+m,x=_,v=_+n+1,M=_+n+2,R=_+1;a.push(x,v,R),a.push(v,M,R)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ki=class r extends Qe{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new S,f=new S,d=[],g=[],p=[],m=[];for(let y=0;y<=n;y++){let _=[],x=y/n,v=0;y==0&&o==0?v=.5/t:y==n&&l==Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let R=M/t;u.x=-e*Math.cos(i+R*s)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+R*s)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),p.push(f.x,f.y,f.z),m.push(R+v,1-x),_.push(c++)}h.push(_)}for(let y=0;y<n;y++)for(let _=0;_<t;_++){let x=h[y][_+1],v=h[y][_],M=h[y+1][_],R=h[y+1][_+1];(y!==0||o>0)&&d.push(x,v,R),(y!==n-1||l<Math.PI)&&d.push(v,M,R)}this.setIndex(d),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(p,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var aa=class r extends Qe{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new S,u=new S,f=new S;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let p=g/i*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(p),h.y=e*Math.sin(p),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let p=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,y=(i+1)*(d-1)+g,_=(i+1)*d+g;o.push(p,m,_),o.push(m,y,_)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var tn=class extends Ht{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._iridescence=0,this._transmission=0,this.setValues(e)}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xt=class extends Ht{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function fi(r,e,t){return Hf(r)?new r.constructor(r.subarray(e,t!==void 0?t:r.length)):r.slice(e,t)}function Uo(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Hf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function g_(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function Vf(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bs,endingEnd:bs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ws:s=e,a=2*t-n;break;case Go:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ws:o=e,l=2*n-t;break;case Go:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),p=g*g,m=p*g,y=-f*m+2*f*p-f*g,_=(1+f)*m+(-1.5-2*f)*p+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*p+.5*g,v=d*m-d*p;for(let M=0;M!==a;++M)s[M]=y*o[h+M]+_*o[c+M]+x*o[l+M]+v*o[u+M];return s}},la=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},dc=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Uo(t,this.TimeBufferType),this.values=Uo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Uo(e.times,Array),values:Uo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Gi:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Gi;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=fi(n,s,o),this.values=fi(this.values,s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Hf(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=fi(this.times),t=fi(this.values),n=this.getValueSize(),i=this.getInterpolation()===rl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let p=t[u+g];if(p!==t[f+g]||p!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=fi(e,0,o),this.values=fi(t,0,o*n)):(this.times=e,this.values=t),this}clone(){let e=fi(this.times,0),t=fi(this.values,0),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Gi;var wi=class extends ln{};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Is;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends ln{};ca.prototype.ValueTypeName="color";var Mi=class extends ln{};Mi.prototype.ValueTypeName="number";var pc=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ce.slerpFlat(s,0,o,c-a,o,c,l);return s}},nn=class extends ln{InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};nn.prototype.ValueTypeName="quaternion";nn.prototype.DefaultInterpolation=Gi;nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends ln{};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Is;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends ln{};wn.prototype.ValueTypeName="vector";var ii=class{constructor(e,t=-1,n,i=Pc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=vn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(y_(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(ln.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=g_(l);l=yf(l,1,h),c=yf(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Mi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,p){if(d.length!==0){let m=[],y=[];Vf(d,m,y,g),m.length!==0&&p.push(new u(f,m,y))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let p=0;p<f[g].morphTargets.length;p++)d[f[g].morphTargets[p]]=-1;for(let p in d){let m=[],y=[];for(let _=0;_!==f[g].morphTargets.length;++_){let x=f[g];m.push(x.time),y.push(x.morphTarget===p?1:0)}i.push(new Mi(".morphTargetInfluence["+p+"]",m,y))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(wn,d+".position",f,"pos",i),n(nn,d+".quaternion",f,"rot",i),n(wn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function x_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mi;case"vector":case"vector2":case"vector3":case"vector4":return wn;case"color":return ca;case"quaternion":return nn;case"bool":case"boolean":return wi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function y_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=x_(r.type);if(r.times===void 0){let t=[],n=[];Vf(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Us={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},mc=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},__=new mc,Ti=class{constructor(e){this.manager=e!==void 0?e:__,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}},Yn={},gc=class extends Error{constructor(e,t){super(e),this.response=t}},qr=class extends Ti{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Us.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Yn[e]!==void 0){Yn[e].push({onLoad:t,onProgress:n,onError:i});return}Yn[e]=[],Yn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=Yn[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,p=0,m=new ReadableStream({start(y){_();function _(){u.read().then(({done:x,value:v})=>{if(x)y.close();else{p+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:p,total:d});for(let R=0,P=h.length;R<P;R++){let w=h[R];w.onProgress&&w.onProgress(M)}y.enqueue(v),_()}})}}});return new Response(m)}else throw new gc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Us.add(e,c);let h=Yn[e];delete Yn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Yn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Yn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var xc=class extends Ti{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Us.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Fr("img");function l(){h(),Us.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var ha=class extends Ti{constructor(e){super(e)}load(e,t,n,i){let s=new St,o=new xc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Hs=class extends et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ua=class extends Hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nl=new _e,_f=new S,vf=new S,Xr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yc=class extends Xr{constructor(){super(new ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Or*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fa=class extends Hs{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new yc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bf=new _e,Mr=new S,Ol=new S,_c=class extends Xr{constructor(){super(new ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),Ol.copy(n.position),Ol.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ol),n.updateMatrixWorld(),i.makeTranslation(-Mr.x,-Mr.y,-Mr.z),bf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bf)}},Vs=class extends Hs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vc=class extends Xr{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gs=class{static decodeText(e){if(typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var da=class extends Ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Us.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){Us.add(e,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){i&&i(l),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}};var pa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=wf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function wf(){return(typeof performance=="undefined"?Date:performance).now()}var bc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ce.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;Ce.multiplyQuaternionsFlat(e,o,e,t,e,n),Ce.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Oc="\\[\\]\\.:\\/",v_=new RegExp("["+Oc+"]","g"),Fc="[^"+Oc+"]",b_="[^"+Oc.replace("\\.","")+"]",w_=/((?:WC+[\/:])*)/.source.replace("WC",Fc),M_=/(WCOD+)?/.source.replace("WCOD",b_),S_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),T_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),E_=new RegExp("^"+w_+M_+S_+T_+"$"),A_=["material","materials","bones","map"],wc=class{constructor(e,t,n){let i=n||je.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},je=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v_,"")}static parseTrackName(e){let t=E_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);A_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=wc;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:bs,endingEnd:bs};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Cc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case jp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Pc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===Jp;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===Rc){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ws,i.endingEnd=ws):(e?i.endingStart=this.zeroSlopeAtStart?ws:bs:i.endingStart=Go,t?i.endingEnd=this.zeroSlopeAtEnd?ws:bs:i.endingEnd=Go)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},R_=new Float32Array(1),Yr=class extends ei{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let f=i[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let p=t&&t._propertyBindings[u].binding.parsedPath;g=new bc(je.create(n,d,p),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new la(new Float32Array(2),new Float32Array(2),1,R_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?ii.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Pc),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Mc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?ii.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);function kc(r,e){if(e===Rf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Kr||e===ga){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Kr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var _a=class extends Ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gc(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new jc(t)}),this.register(function(t){return new $c(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new Xc(t)}),this.register(function(t){return new Yc(t)}),this.register(function(t){return new Kc(t)}),this.register(function(t){return new Vc(t)}),this.register(function(t){return new Zc(t)}),this.register(function(t){return new Wc(t)}),this.register(function(t){return new Uc(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new eh(t)})}load(e,t,n,i){let s=this,o;this.resourcePath!==""?o=this.resourcePath:this.path!==""?o=this.path:o=Gs.extractUrlBase(e),this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new qr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Kf){try{o[Ue.KHR_BINARY_GLTF]=new th(e)}catch(u){i&&i(u);return}s=JSON.parse(o[Ue.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Ue.KHR_MATERIALS_UNLIT:o[u]=new Hc;break;case Ue.KHR_DRACO_MESH_COMPRESSION:o[u]=new nh(s,this.dracoLoader);break;case Ue.KHR_TEXTURE_TRANSFORM:o[u]=new ih;break;case Ue.KHR_MESH_QUANTIZATION:o[u]=new sh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function C_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Uc=class{constructor(e){this.parser=e,this.name=Ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new he(16777215);l.color!==void 0&&h.fromArray(l.color);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Zi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vs(h),c.distance=u;break;case"spot":c=new fa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Hc=class{constructor(){this.name=Ue.KHR_MATERIALS_UNLIT}getMaterialType(){return Ye}extendParams(e,t,n){let i=[];e.color=new he(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.fromArray(o),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ee))}return Promise.all(i)}},Vc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Gc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(a,a)}return Promise.all(s)}},Wc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},qc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new he(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];return o.sheenColorFactor!==void 0&&t.sheenColor.fromArray(o.sheenColorFactor),o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ee)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Xc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Yc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new he(a[0],a[1],a[2]),Promise.all(s)}},Kc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Zc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new he(a[0],a[1],a[2]),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ee)),Promise.all(s)}},Jc=class{constructor(e){this.parser=e,this.name=Ue.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},jc=class{constructor(e){this.parser=e,this.name=Ue.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},$c=class{constructor(e){this.parser=e,this.name=Ue.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Qc=class{constructor(e){this.name=Ue.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},eh=class{constructor(e){this.name=Ue.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==cn.TRIANGLES&&c.mode!==cn.TRIANGLE_STRIP&&c.mode!==cn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let p=new _e,m=new S,y=new Ce,_=new S(1,1,1),x=new ks(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&y.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),x.setMatrixAt(v,p.compose(m,y,_));for(let v in l)v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);et.prototype.copy.call(x,g),x.frustumCulled=!1,this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Kf="glTF",Zr=12,Gf={JSON:1313821514,BIN:5130562},th=class{constructor(e){this.name=Ue.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Zr,s=new DataView(e,Zr),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Gf.JSON){let c=new Uint8Array(e,Zr+o,a);this.content=n.decode(c)}else if(l===Gf.BIN){let c=Zr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ue.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=oh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=oh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ys[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u){i.decodeDracoFile(h,function(f){for(let d in f.attributes){let g=f.attributes[d],p=l[d];p!==void 0&&(g.normalized=p)}u(f)},a,c)})})}},ih=class{constructor(){this.name=Ue.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return t.texCoord!==void 0&&console.warn('THREE.GLTFLoader: Custom UV sets in "'+this.name+'" extension not yet supported.'),t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},sh=class{constructor(){this.name=Ue.KHR_MESH_QUANTIZATION}},va=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,p=g-c,m=-2*d+3*f,y=d-f,_=1-m,x=y-f+u;for(let v=0;v!==a;v++){let M=o[p+v+a],R=o[p+v+l]*h,P=o[g+v+a],w=o[g+v]*h;s[v]=_*M+x*R+m*P+y*w}return s}},P_=new Ce,rh=class extends va{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return P_.fromArray(s).normalize().toArray(s),s}},cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wf={9728:dt,9729:vt,9984:Vo,9985:Ac,9986:Er,9987:gi},qf={33071:Qt,33648:Ir,10497:$n},Bc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv2",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},L_={CUBICSPLINE:void 0,LINEAR:Gi,STEP:Is},zc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function I_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),r.DefaultMaterial}function Jr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function D_(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function N_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function O_(r){let e=r.extensions&&r.extensions[Ue.KHR_DRACO_MESH_COMPRESSION],t;return e?t="draco:"+e.bufferView+":"+e.indices+":"+Xf(e.attributes):t=r.indices+":"+Xf(r.attributes)+":"+r.mode,t}function Xf(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function ah(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function F_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var k_=new _e,lh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new C_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,s=-1;typeof navigator!="undefined"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,s=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap=="undefined"||n||i&&s<98?this.textureLoader=new ha(this.options.manager):this.textureLoader=new da(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};Jr(s,a,i),Ai(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ue.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Gs.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Bc[i.type],a=Ys[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ke(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Bc[i.type],c=Ys[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,p,m;if(d&&d!==u){let y=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+y+":"+i.count,x=t.cache.get(_);x||(p=new c(a,y*d,i.count*d/h),x=new Fs(p,d/h),t.cache.add(_,x)),m=new Wi(x,l,f%d/h,g)}else a===null?p=new c(i.count*l):p=new c(a,f,i.count*l),m=new Ke(p,l,g);if(i.sparse!==void 0){let y=Bc.SCALAR,_=Ys[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new _(o[1],x,i.sparse.count*y),R=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new Ke(m.array.slice(),m.itemSize,m.normalized));for(let P=0,w=M.length;P<w;P++){let E=M[P];if(m.setX(E,R[P*l]),l>=2&&m.setY(E,R[P*l+1]),l>=3&&m.setZ(E,R[P*l+2]),l>=4&&m.setW(E,R[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"";let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=Wf[f.magFilter]||vt,h.minFilter=Wf[f.minFilter]||gi,h.wrapS=qf[f.wrapS]||$n,h.wrapT=qf[f.wrapT]||$n,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(p){let m=new St(p);m.needsUpdate=!0,f(m)}),t.load(Gs.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||F_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord!=0&&!(t==="aoMap"&&n.texCoord==1)&&console.warn("THREE.GLTFLoader: Custom UV set "+n.texCoord+" for texture "+t+" not yet supported."),s.extensions[Ue.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ue.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[Ue.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.encoding=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xi,Ht.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Hr,Ht.prototype.copy.call(l,n),l.color.copy(n.color),this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}n.aoMap&&t.attributes.uv2===void 0&&t.attributes.uv!==void 0&&t.setAttribute("uv2",t.attributes.uv),e.material=n}getMaterialType(){return tn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[Ue.KHR_MATERIALS_UNLIT]){let u=i[Ue.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new he(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.fromArray(f),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ee)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Pt);let h=s.alphaMode||zc.OPAQUE;if(h===zc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===zc.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ye&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new se(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}return s.occlusionTexture!==void 0&&o!==Ye&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ye&&(a.emissive=new he().fromArray(s.emissiveFactor)),s.emissiveTexture!==void 0&&o!==Ye&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Ee)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Ai(u,s),t.associations.set(u,{materials:e}),s.extensions&&Jr(i,u,s),u})}createUniqueName(e){let t=je.sanitizeNodeName(e||""),n=t;for(let i=1;this.nodeNamesUsed[n];++i)n=t+"_"+i;return this.nodeNamesUsed[n]=!0,n}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Yf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=O_(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Ue.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Yf(new Qe,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?I_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let p=h[d],m=o[d],y,_=c[d];if(m.mode===cn.TRIANGLES||m.mode===cn.TRIANGLE_STRIP||m.mode===cn.TRIANGLE_FAN||m.mode===void 0)y=s.isSkinnedMesh===!0?new vi(p,_):new ye(p,_),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),m.mode===cn.TRIANGLE_STRIP?y.geometry=kc(y.geometry,ga):m.mode===cn.TRIANGLE_FAN&&(y.geometry=kc(y.geometry,Kr));else if(m.mode===cn.LINES)y=new ea(p,_);else if(m.mode===cn.LINE_STRIP)y=new Bs(p,_);else if(m.mode===cn.LINE_LOOP)y=new ta(p,_);else if(m.mode===cn.POINTS)y=new zs(p,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(y.geometry.morphAttributes).length>0&&N_(y,s),y.name=t.createUniqueName(s.name||"mesh_"+e),Ai(y,s),m.extensions&&Jr(i,y,m),t.assignFinalMaterial(y),u.push(y)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return u[0];let f=new Ut;t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ut(sn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new yi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new _e;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Qo(a,l)})}loadAnimation(e){let n=this.json.animations[e],i=[],s=[],o=[],a=[],l=[];for(let c=0,h=n.channels.length;c<h;c++){let u=n.channels[c],f=n.samplers[u.sampler],d=u.target,g=d.node,p=n.parameters!==void 0?n.parameters[f.input]:f.input,m=n.parameters!==void 0?n.parameters[f.output]:f.output;i.push(this.getDependency("node",g)),s.push(this.getDependency("accessor",p)),o.push(this.getDependency("accessor",m)),a.push(f),l.push(d)}return Promise.all([Promise.all(i),Promise.all(s),Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2],d=c[3],g=c[4],p=[];for(let y=0,_=h.length;y<_;y++){let x=h[y],v=u[y],M=f[y],R=d[y],P=g[y];if(x===void 0)continue;x.updateMatrix();let w;switch(Ei[P.path]){case Ei.weights:w=Mi;break;case Ei.rotation:w=nn;break;case Ei.position:case Ei.scale:default:w=wn;break}let E=x.name?x.name:x.uuid,I=R.interpolation!==void 0?L_[R.interpolation]:Gi,W=[];Ei[P.path]===Ei.weights?x.traverse(function(O){O.morphTargetInfluences&&W.push(O.name?O.name:O.uuid)}):W.push(E);let k=M.array;if(M.normalized){let O=ah(k.constructor),D=new Float32Array(k.length);for(let H=0,B=k.length;H<B;H++)D[H]=k[H]*O;k=D}for(let O=0,D=W.length;O<D;O++){let H=new w(W[O]+"."+Ei[P.path],v.array,k,I);R.interpolation==="CUBICSPLINE"&&(H.createInterpolant=function(U){let F=this instanceof nn?rh:va;return new F(this.times,this.values,this.getValueSize()/3,U)},H.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0),p.push(H)}}let m=n.name?n.name:"animation_"+e;return new ii(m,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,k_)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Ur:c.length>1?h=new Ut:c.length===1?h=c[0]:h=new et,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Ai(h,s),s.extensions&&Jr(n,h,s),s.matrix!==void 0){let u=new _e;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ut;n.name&&(s.name=i.createUniqueName(n.name)),Ai(s,n),n.extensions&&Jr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Ht||f instanceof St)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}};function B_(r,e,t){let n=e.attributes,i=new bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),a.normalized){let h=ah(Ys[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new S,l=new S;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let p=ah(Ys[f.componentType]);l.multiplyScalar(p)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new ti;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Yf(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=oh[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return Ai(r,e),B_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?D_(r,e.targets,t):r})}function Zf(r){let e=new Map,t=new Map,n=r.clone();return Jf(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Jf(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Jf(r.children[n],e.children[n],t)}var U_={Spine1:"Chest",Spine2:"UpperChest",LeftShoulder:"Left_Shoulder",LeftArm:"Left_UpperArm",LeftForeArm:"Left_LowerArm",LeftHand:"Left_Hand",RightShoulder:"Right_Shoulder",RightArm:"Right_UpperArm",RightForeArm:"Right_LowerArm",RightHand:"Right_Hand",LeftUpLeg:"Left_UpperLeg",LeftLeg:"Left_LowerLeg",LeftFoot:"Left_Foot",LeftToeBase:"Left_Toes",RightUpLeg:"Right_UpperLeg",RightLeg:"Right_LowerLeg",RightFoot:"Right_Foot",RightToeBase:"Right_Toes"},H_={Hips:"Spine",Spine:"Spine1",Spine1:"Spine2",Spine2:"Neck",Neck:"Head",LeftShoulder:"LeftArm",LeftArm:"LeftForeArm",LeftForeArm:"LeftHand",RightShoulder:"RightArm",RightArm:"RightForeArm",RightForeArm:"RightHand",LeftUpLeg:"LeftLeg",LeftLeg:"LeftFoot",LeftFoot:"LeftToeBase",RightUpLeg:"RightLeg",RightLeg:"RightFoot",RightFoot:"RightToeBase"},V_={Head:"Neck",LeftHand:"LeftForeArm",RightHand:"RightForeArm",LeftToeBase:"LeftFoot",RightToeBase:"RightFoot"},ba=null;function jf(){if(ba)return ba;let r=window.FCP_ANIMS,e=atob(r.b64),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return ba={head:r,i16:new Int16Array(t.buffer)},ba}function G_(r){let e={};r.traverse(n=>{n.name&&!e[n.name]&&(e[n.name]=n)});let t={};for(let n of jf().head.bones){let i=e["mixamorig"+n]||e["mixamorig:"+n]||e[U_[n]]||e[n];i&&(t[n]=i)}return t}function $f(r){let{head:e,i16:t}=jf(),n=e.bones,i=n.length,s=i*4+3;r.updateMatrixWorld(!0);let o=new _e().copy(r.matrixWorld).invert(),a=r.getWorldQuaternion(new Ce).invert(),l=G_(r),c={},h={};for(let k in l)c[k]=l[k].getWorldQuaternion(new Ce).premultiply(a),h[k]=l[k].getWorldPosition(new S).applyMatrix4(o);let u={},f=new S,d=new S;for(let k of n){if(!l[k])continue;let O=H_[k];k==="Hips"?u[k]=new Ce:O&&l[O]&&e.restDir[k]?u[k]=new Ce().setFromUnitVectors(f.copy(h[O]).sub(h[k]).normalize(),d.fromArray(e.restDir[k])):u[k]=(u[V_[k]]||new Ce).clone()}let g={};n.forEach((k,O)=>{l[k]&&(g[l[k].uuid]=O)});let p=n.map(k=>{let O=l[k];if(!O)return null;let D=new Ce,H=O.parent,B=-1;for(;H;){if(g[H.uuid]!=null){B=g[H.uuid];break}if(H===r)break;D.premultiply(H.quaternion),H=H.parent}let U=u[k].clone().multiply(c[k]);return{o:O,mp:B,chain:D,pre:U}}),m=l.Hips,y=Math.min(h.LeftToeBase?h.LeftToeBase.y:0,h.RightToeBase?h.RightToeBase.y:0),_=h.Hips.y-y,x=p[0],v=x.chain.clone().invert(),M=m.parent.getWorldScale(new S).x/(r.getWorldScale(new S).x||1),R=m.position.clone(),P={},w=n.map(()=>new Ce),E=new Ce,I=new Ce;for(let k in e.clips){let O=e.clips[k],D=O.n,H=new Float32Array(D),B=n.map((Z,oe)=>p[oe]?new Float32Array(D*4):null),U=new Float32Array(D*3);for(let Z=0;Z<D;Z++){H[Z]=Math.min(O.dur,Z/e.fps);let oe=O.off+Z*s;for(let $=0;$<i;$++){let ie=p[$];if(!ie)continue;let L=oe+$*4;E.set(t[L]/32767,t[L+1]/32767,t[L+2]/32767,t[L+3]/32767).normalize(),w[$].copy(E).multiply(ie.pre),ie.mp>=0?I.copy(w[ie.mp]).multiply(ie.chain):I.copy(ie.chain),E.copy(I).invert().multiply(w[$]);let ee=B[$],te=Z*4;Z>0&&ee[te-4]*E.x+ee[te-3]*E.y+ee[te-2]*E.z+ee[te-1]*E.w<0&&(E.x=-E.x,E.y=-E.y,E.z=-E.z,E.w=-E.w),ee[te]=E.x,ee[te+1]=E.y,ee[te+2]=E.z,ee[te+3]=E.w}let G=oe+i*4;f.set(t[G]/8192,t[G+1]/8192,t[G+2]/8192).multiplyScalar(_/M).applyQuaternion(v).add(R),U[Z*3]=f.x,U[Z*3+1]=f.y,U[Z*3+2]=f.z}let F=[new wn(m.name+".position",H,U)];n.forEach((Z,oe)=>{p[oe]&&F.push(new nn(p[oe].o.name+".quaternion",H,B[oe]))});let X=new ii(k,O.dur,F);X.userData={loop:!!O.loop},P[k]=X}let W=W_(r,o);return{clips:P,bones:l,hipsH:_,height:W.max.y-W.min.y,minY:W.min.y,box:W,restP:h,missing:n.filter(k=>!l[k])}}function W_(r,e){let t=new bn,n=new S,i=new _e,s=Ke.prototype,o=[s.getX,s.getY,s.getZ,s.getW];return r.updateMatrixWorld(!0),e=e||new _e().copy(r.matrixWorld).invert(),r.traverse(a=>{if(!a.isMesh)return;let l=a.geometry,c=l.attributes.position,h=l.attributes.skinIndex,u=l.attributes.skinWeight,f=Math.max(1,Math.floor(c.count/2e3));for(let d=0;d<c.count;d+=f){if(n.fromBufferAttribute(c,d),a.isSkinnedMesh&&h){let g=0,p=-1;for(let y=0;y<4;y++){let _=o[y].call(u,d);_>p&&(p=_,g=o[y].call(h,d))}let m=a.skeleton.bones[g];if(!m)continue;i.multiplyMatrices(m.matrixWorld,a.skeleton.boneInverses[g]).multiply(a.bindMatrix),n.applyMatrix4(i)}else n.applyMatrix4(a.matrixWorld);t.expandByPoint(n.applyMatrix4(e))}}),t}var wa=class extends Os{constructor(){super();let e=new Lt;e.deleteAttribute("uv");let t=new tn({side:Mt}),n=new tn,i=new Vs(16777215,5,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new ye(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new ye(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ye(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new ye(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ye(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ye(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ye(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new ye(e,Ks(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new ye(e,Ks(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new ye(e,Ks(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let p=new ye(e,Ks(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let m=new ye(e,Ks(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let y=new ye(e,Ks(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ks(r){let e=new Ye;return e.color.setScalar(r),e}var Zs={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Mn=class{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},q_=new yi(-1,1,1,-1,0,1),ch=new Qe;ch.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3));ch.setAttribute("uv",new Ve([0,2,0,0,2,0],2));var Js=class{constructor(e){this._mesh=new ye(ch,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,q_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Sn=class extends Mn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ws.clone(e.uniforms),this.material=new Et({defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Js(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var jr=class extends Mn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Ma=class extends Mn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var $r=class{constructor(e,t){if(this.renderer=e,t===void 0){let n=e.getSize(new se);this._pixelRatio=e.getPixelRatio(),this._width=n.width,this._height=n.height,t=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio),t.texture.name="EffectComposer.rt1"}else this._pixelRatio=1,this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sn(Zs),this.clock=new pa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jr!==void 0&&(o instanceof jr?n=!0:o instanceof Ma&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Qr=class extends Mn{constructor(e,t,n,i,s){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s!==void 0?s:0,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new he}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==void 0&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor&&(e.getClearColor(this._oldClearColor),s=e.getClearAlpha(),e.setClearColor(this.clearColor,this.clearAlpha)),this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor&&e.setClearColor(this._oldClearColor,s),this.overrideMaterial!==void 0&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Qf={shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new he(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var js=class r extends Mn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new he(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Tt(s,o),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Tt(s,o);f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Tt(s,o);d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}let a=Qf;this.highPassUniforms=Ws.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Et({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,defines:{}}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.texSize.value=new se(s,o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1,this.compositeMaterial.needsUpdate=!0;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Zs;this.copyUniforms=Ws.clone(h.uniforms),this.copyUniforms.opacity.value=1,this.materialCopy=new Et({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ho,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new he,this.oldClearAlpha=1,this.basic=new Ye,this.fsQuad=new Js(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.materialCopy.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.texSize.value=new se(n,i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){return new Et({defines:{KERNEL_RADIUS:e,SIGMA:e},uniforms:{colorTexture:{value:null},texSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};js.BlurDirectionX=new se(1,0);js.BlurDirectionY=new se(0,1);var ed={uniforms:{tDiffuse:{value:null},resolution:{value:new se(1/1024,1/512)}},vertexShader:`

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
	`};var Qs=1,Fn=Object.freeze({samples:4,bloomThreshold:.6,bloomStrength:.16,bloomRadius:.35,bloomCaptureGain:4,vignetteStrength:.15,slowFps:40,slowDurationMs:3e3}),$s=Object.freeze({saturation:1.18,contrast:1,brightness:1.06});function hh(r){return new URLSearchParams(r).get("grade")!=="0"}function td(r){return new URLSearchParams(r).get("q")==="low"?"low":"high"}function X_(r,e,t){return r==="high"&&e&&t>=Fn.samples?{samples:Fn.samples,fxaa:!1}:{samples:0,fxaa:!0}}var Ta=class{constructor({fps:e=Fn.slowFps,durationMs:t=Fn.slowDurationMs,windowMs:n=1e3,maxFrameGapMs:i=500}={}){this.fps=e,this.durationMs=t,this.windowMs=n,this.maxFrameGapMs=i,this.reset()}reset(){this.lastTime=null,this.belowSince=null,this.slowRunStart=null,this.samples=[],this.downgraded=!1}update(e,t,n=!0){var h;if(!t||!n)return this.reset(),!1;if(this.downgraded)return!1;if(this.lastTime==null)return this.lastTime=e,!1;let i=this.lastTime,s=e-i;if(this.lastTime=e,!Number.isFinite(s)||s<=0||s>this.maxFrameGapMs)return this.samples.length=0,this.belowSince=null,this.slowRunStart=null,!1;s>1e3/this.fps?this.slowRunStart==null&&(this.slowRunStart=i):this.slowRunStart=null,this.samples.push({start:i,end:e});let o=e-this.windowMs;for(;this.samples.length&&this.samples[0].end<=o;)this.samples.shift();let a=0,l=0;for(let u of this.samples){let f=Math.max(0,u.end-Math.max(u.start,o));a+=f,l+=f/(u.end-u.start)}if(a<this.windowMs*.9)return!1;if(l*1e3/a<this.fps){if(this.belowSince==null){let u=this.samples.some(f=>f.end-f.start<=1e3/this.fps);this.belowSince=u?e:(h=this.slowRunStart)!=null?h:e-a}if(e-this.belowSince>=this.durationMs)return this.downgraded=!0,!0}else this.belowSince=null;return!1}},Y_={uniforms:{tDiffuse:{value:null},tBloom:{value:null},tBloomSource:{value:null},bloomStrength:{value:0}},vertexShader:`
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
  `},K_={uniforms:{tDiffuse:{value:null}},vertexShader:`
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
      gl_FragColor = vec4(color.rgb * (1.0 - corner * ${Fn.vignetteStrength.toFixed(2)}), color.a);
    }
  `},Z_={uniforms:{tDiffuse:{value:null},tPip:{value:null}},vertexShader:`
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
  `},J_={uniforms:{tDiffuse:{value:null},saturation:{value:$s.saturation},contrast:{value:$s.contrast},brightness:{value:$s.brightness}},vertexShader:`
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
  `};function Sa(r=0,e=!0,t=!1,n=!1){let i=new Tt(1,1,{minFilter:vt,magFilter:vt,format:qt,depthBuffer:e,stencilBuffer:e&&!t&&!n,depthTexture:e&&t?new zr(1,1,Zn):null});return i.depthTexture&&(i.depthTexture.format=jn),i.texture.encoding=Qn,i.texture.generateMipmaps=!1,i.samples=r,i}var Ea=class{constructor(e,t,n,i="high",s=hh(typeof location=="undefined"?"":location.search)){var l,c;this.renderer=e,this.scene=t,this.camera=n,this.gradeEnabled=s;let o=e.getContext(),a=!!e.capabilities.isWebGL2;this.maxSamples=a?o.getParameter(o.MAX_SAMPLES):0,this.webgl2=a,this.depthTextureSupported=a||!!((c=(l=e.extensions)==null?void 0:l.has)!=null&&c.call(l,"WEBGL_depth_texture")),this.quality=null,this.width=1,this.height=1,this.setQuality(i)}setQuality(e){let t=e==="low"?"low":"high";if(t===this.quality)return;this._disposePipeline(),this.quality=t,this.bloomMaterials=new Map,this.depthMaterials=new Map,this.antialias=X_(t,!!this.renderer.capabilities.isWebGL2,this.maxSamples);let n=Sa(this.antialias.samples,!0,this.depthTextureSupported,this.webgl2);this.composer=new $r(this.renderer,n),this.composer.addPass(new Qr(this.scene,this.camera)),this.mergePass=new Sn(Y_),this.composer.addPass(this.mergePass),this.fxaaPass=new Sn(ed),this.fxaaPass.enabled=this.antialias.fxaa,this.composer.addPass(this.fxaaPass),this.outputPass=new Sn(K_),this.composer.addPass(this.outputPass),this.pipCompositePass=new Sn(Z_),this.composer.addPass(this.pipCompositePass),this.gradePass=new Sn(J_),this.gradePass.uniforms.saturation.value=this.gradeEnabled?$s.saturation:1,this.gradePass.uniforms.contrast.value=this.gradeEnabled?$s.contrast:1,this.gradePass.uniforms.brightness.value=this.gradeEnabled?$s.brightness:1,this.composer.addPass(this.gradePass),this.sourceComposer=new $r(this.renderer,Sa(0,!0,this.depthTextureSupported,this.webgl2)),this.sourceComposer.renderToScreen=!1,this.sourceComposer.addPass(new Qr(this.scene,this.camera,null,new he(0),0)),this.sourceOriginal=Sa(0,!1),this.pipTarget=Sa(0,!0,this.depthTextureSupported,this.webgl2),this.pipCompositePass.uniforms.tPip.value=this.pipTarget.texture,this.copyPass=new Sn(Zs),this.bloomPass=new js(new se(1,1),Fn.bloomStrength,Fn.bloomRadius,Fn.bloomThreshold),this.bloomPass.renderToScreen=!1,this.mergePass.uniforms.tBloom.value=this.sourceComposer.readBuffer.texture,this.mergePass.uniforms.tBloomSource.value=this.sourceOriginal.texture,this.mergePass.uniforms.bloomStrength.value=t==="high"?1:0,this.resize(this.width,this.height)}_disposePipeline(){var e,t,n,i;for(let s of((e=this.bloomMaterials)==null?void 0:e.values())||[])s.dispose();for(let s of((t=this.depthMaterials)==null?void 0:t.values())||[])s.dispose();(n=this.bloomMaterials)==null||n.clear(),(i=this.depthMaterials)==null||i.clear(),this.composer&&(this.mergePass.dispose(),this.fxaaPass.dispose(),this.outputPass.dispose(),this.pipCompositePass.dispose(),this.gradePass.dispose(),this.composer.dispose(),this.sourceComposer.dispose(),this.copyPass.dispose(),this.bloomPass.dispose(),this.sourceOriginal.dispose(),this.pipTarget.dispose())}_captureMaterial(e,t){if(!e)return e;let n=t?this.bloomMaterials:this.depthMaterials,i=n.get(e);return i||(i=e.clone(),t||(i.colorWrite=!1,i.depthWrite=!0,i.depthTest=!0),n.set(e,i)),t&&e.color&&i.color&&(i.color.copy(e.color).multiplyScalar(Fn.bloomCaptureGain),typeof e.opacity=="number"&&(i.opacity=Math.min(1,e.opacity*Fn.bloomCaptureGain))),i}resize(e,t){this.width=e,this.height=t;let n=this.renderer.getPixelRatio(),i=Math.max(1,Math.round(e*n)),s=Math.max(1,Math.round(t*n));this.composer.setSize(i,s),this.sourceComposer.setSize(i,s),this.sourceOriginal.setSize(i,s),this.pipTarget.setSize(i,s),this.bloomPass.setSize(i,s),this.fxaaPass.uniforms.resolution.value.set(1/i,1/s)}_renderBloom(){let e=this.camera.layers.mask,t=this.scene.background,n=[];this.scene.traverse(s=>{if(!s.material)return;let o=s.material;n.push([s,o]);let a=s.layers.isEnabled(Qs);s.material=Array.isArray(o)?o.map(l=>this._captureMaterial(l,a)):this._captureMaterial(o,a)}),this.camera.layers.mask=e,this.scene.background=null;try{this.sourceComposer.render()}finally{this.camera.layers.mask=e,this.scene.background=t;for(let[s,o]of n)s.material=o}let i=this.sourceComposer.readBuffer;this.copyPass.render(this.renderer,this.sourceOriginal,i,0,!1),this.bloomPass.render(this.renderer,this.sourceOriginal,i,0,!1),this.renderer.setRenderTarget(null),this.mergePass.uniforms.tBloom.value=i.texture,this.mergePass.uniforms.tBloomSource.value=this.sourceOriginal.texture,this.mergePass.uniforms.bloomStrength.value=1}_renderPip(e,t){let n=this.renderer,i=n.getRenderTarget(),s=n.getViewport(new Xe),o=n.getScissor(new Xe),a=n.getScissorTest(),l=n.getClearColor(new he),c=n.getClearAlpha(),h=this.scene.background,u=e==null?void 0:e.aspect,f=n.autoClear,d=n.autoClearColor,g=n.autoClearDepth,p=n.autoClearStencil,m=this.pipTarget;try{if(m.viewport.set(0,0,m.width,m.height),m.scissor.set(0,0,m.width,m.height),m.scissorTest=!1,n.setRenderTarget(m),n.setClearColor(0,0),n.clear(!0,!0,!0),!e||!t||t.w<=8||t.h<=8)return;let y=m.width/this.width,_=m.height/this.height,x=Math.round(t.x*y),v=Math.round((this.height-t.y-t.h)*_),M=Math.round(t.w*y),R=Math.round(t.h*_);e.aspect=t.w/t.h,e.updateProjectionMatrix(),this.scene.background=null,m.scissor.set(x,v,M,R),m.viewport.set(x,v,M,R),m.scissorTest=!0,n.setRenderTarget(m),n.autoClear=n.autoClearColor=n.autoClearDepth=n.autoClearStencil=!0,n.render(this.scene,e)}finally{this.scene.background=h,e&&(e.aspect=u,e.updateProjectionMatrix()),n.autoClear=f,n.autoClearColor=d,n.autoClearDepth=g,n.autoClearStencil=p,m.viewport.set(0,0,m.width,m.height),m.scissor.set(0,0,m.width,m.height),m.scissorTest=!1,n.setRenderTarget(i),n.setViewport(s),n.setScissor(o),n.setScissorTest(a),n.setClearColor(l,c)}}render(e,t){this.quality==="high"?this._renderBloom():this.mergePass.uniforms.bloomStrength.value=0,this._renderPip(e,t),this.renderer.setRenderTarget(null),this.composer.render()}};var id=new Set(["Hips","Spine","Spine1","Spine2"]),j_=new Set([...id,"LeftShoulder","RightShoulder","Neck"]),$_=new Set([...id,"Neck","Head","LeftUpLeg","RightUpLeg","LeftLeg","RightLeg","LeftFoot","RightFoot","LeftToeBase","RightToeBase"]),nd=["getX","getY","getZ","getW"],Ze=48,kn=14,Q_=.35,ev=.45;function sd(r){return r.replace(/^mixamorig:?/,"").replace(/^Chest$/,"Spine1").replace(/^UpperChest$/,"Spine2").replace(/^Left_Shoulder$/,"LeftShoulder").replace(/^Right_Shoulder$/,"RightShoulder").replace(/^Left_UpperArm$/,"LeftArm").replace(/^Right_UpperArm$/,"RightArm").replace(/^Left_LowerArm$/,"LeftForeArm").replace(/^Right_LowerArm$/,"RightForeArm").replace(/^Left_Hand$/,"LeftHand").replace(/^Right_Hand$/,"RightHand").replace(/^Left_UpperLeg$/,"LeftUpLeg").replace(/^Right_UpperLeg$/,"RightUpLeg").replace(/^Left_LowerLeg$/,"LeftLeg").replace(/^Right_LowerLeg$/,"RightLeg").replace(/^Left_Foot$/,"LeftFoot").replace(/^Right_Foot$/,"RightFoot").replace(/^Left_Toes$/,"LeftToeBase").replace(/^Right_Toes$/,"RightToeBase")}function tv(r,e){e.updateMatrixWorld(!0);let t=new _e().copy(e.matrixWorld).invert(),n=new _e().multiplyMatrices(t,r.bindMatrix),i=new Map,s=new _e,o=new _e,a=1/0,l=-1/0;for(let h=0;h<r.skeleton.bones.length;h++){let u=r.skeleton.bones[h],f=sd(u.name);if(i.has(f))continue;o.copy(r.skeleton.boneInverses[h]).invert(),s.multiplyMatrices(n,o);let d=new S().setFromMatrixPosition(s);i.set(f,d),$_.has(f)&&(a=Math.min(a,d.y),l=Math.max(l,d.y))}let c=l-a;return{bindToRoot:n,bonePositions:i,bodyHeight:c}}function nv(r){let e=null;for(let[n,i]of[["LeftShoulder","RightShoulder"],["LeftUpLeg","RightUpLeg"]]){let s=r.get(n),o=r.get(i);if(!s||!o)continue;let a=o.clone().sub(s).setY(0);if(a.lengthSq()>1e-8){e=a.normalize();break}}if(!e)return null;let t=new S(0,1,0).cross(e).normalize();return{rightward:e,forward:t}}function iv(r,e){let t=r.geometry,n=t.getAttribute("position"),i=t.getAttribute("skinIndex"),s=t.getAttribute("skinWeight");if(!e||!n||!i||!s||!r.skeleton)return null;let o=tv(r,e),a=r.skeleton.bones.map(L=>sd(L.name)),l=o.bonePositions.get("Hips"),c=o.bonePositions.get("Neck"),h=nv(o.bonePositions),u=["Hips","Spine","Spine1","Spine2","Neck"].map(L=>o.bonePositions.get(L)).filter(Boolean),f=c&&l?c.y-l.y:0;if(u.length<4||!(f>1e-5)||!h)return null;let d=["LeftShoulder","RightShoulder"].map(L=>o.bonePositions.get(L)).filter(Boolean),g=d.length===2?Math.hypot(d[0].x-d[1].x,d[0].z-d[1].z)*.5:f*.22,p=Math.max(g*1.8,f*.5),m=Math.max(g*2.7,f*1.02),y=l.y+f*.1,_=c.y-f*.025;if(!(_>y))return null;let x=u.sort((L,ee)=>L.y-ee.y),v=(L,ee=new S)=>{let te=x.findIndex(Ie=>Ie.y>=L);if(te<=0)return ee.copy(x[te<0?x.length-1:0]).setY(L);let re=x[te-1],fe=x[te],xe=fe.y-re.y;return ee.copy(re).lerp(fe,xe>1e-8?sn.clamp((L-re.y)/xe,0,1):0).setY(L)},M=(L,ee=new S)=>ee.copy(h.rightward).multiplyScalar(Math.sin(L)).addScaledVector(h.forward,Math.cos(L)),R=new Array(n.count),P=new Array(n.count),w=[],E=new Uint8Array(n.count),I=new S,W=new S,k=l.y-f*.12,O=c.y+f*.03;for(let L=0;L<n.count;L++){I.fromBufferAttribute(n,L).applyMatrix4(o.bindToRoot),R[L]=I.clone();let ee=[],te=0,re=0;for(let fe=0;fe<i.itemSize;fe++){let xe=s[nd[fe]](L);if(xe<=1e-5)continue;let Ie=i[nd[fe]](L),Ne=a[Ie];j_.has(Ne)?(te+=xe,ee.push([Ie,xe])):re+=xe}P[L]=ee,!(te<.6||re>.4||I.y<k||I.y>O)&&(v(I.y,W),!(Math.hypot(I.x-W.x,I.z-W.z)>p*1.8)&&(w.push(L),E[L]=1))}let D=t.getIndex(),H=D?D.count:n.count,B=[];for(let L=0;L+2<H;L+=3){let ee=[0,1,2].map(re=>D?D.getX(L+re):L+re);if(!ee.every(re=>E[re]))continue;let te=ee.map(re=>R[re]);B.push({points:te,minY:Math.min(...te.map(re=>re.y)),maxY:Math.max(...te.map(re=>re.y))})}if(!w.length)return null;let U=32,F=(O-k)/U,X=Array.from({length:U},()=>[]);for(let L of B){let ee=sn.clamp(Math.floor((L.minY-f*.08-k)/F),0,U-1),te=sn.clamp(Math.floor((L.maxY+f*.08-k)/F),0,U-1);for(let re=ee;re<=te;re++)X[re].push(L)}let Z=Math.max(f*.08,1e-4),oe=new Map,G=(L,ee,te)=>`${L},${ee},${te}`;for(let L of w){let ee=R[L],te=G(Math.floor(ee.x/Z),Math.floor(ee.y/Z),Math.floor(ee.z/Z)),re=oe.get(te)||[];re.push(L),oe.set(te,re)}let $=[];for(let L of w){let ee=R[L];v(ee.y,W);let te=ee.clone().sub(W).setY(0),re=Math.atan2(te.dot(h.rightward),te.dot(h.forward));$.push({y:ee.y,angle:re,radius:Math.hypot(ee.x-W.x,ee.z-W.z)})}let ie=d.length?d.reduce((L,ee)=>L+ee.y,0)/d.length:l.y+f*.72;return{frame:o,rootPositions:R,vertexWeights:P,torsoVertices:w,triangles:B,centerAt:v,directionAt:M,...h,hips:l,neck:c,trunkLength:f,lowerY:y,upperY:_,shoulderY:ie,radiusLimit:m,fallbackRadius:g||f*.22,lowerLimit:k,binSize:F,triangleBins:X,cellSize:Z,spatialBins:oe,cellKey:G,surfacePoints:$}}function Aa(r,e){return Math.abs(Math.atan2(Math.sin(r-e),Math.cos(r-e)))}function rd(r,e,t=1){let n=[{id:-1,distance:1/0},{id:-1,distance:1/0},{id:-1,distance:1/0}],{cellSize:i,cellKey:s}=e,o=Math.floor(r.x/i),a=Math.floor(r.y/i),l=Math.floor(r.z/i),c=Math.ceil(e.radiusLimit/i)+4;for(let h=0;h<=c;h++){for(let u=-h;u<=h;u++)for(let f=-h;f<=h;f++)for(let d=-h;d<=h;d++){if(Math.max(Math.abs(u),Math.abs(f),Math.abs(d))!==h)continue;let g=e.spatialBins.get(s(o+u,a+f,l+d));if(g)for(let p of g){let m=e.rootPositions[p],y=m.x-r.x,_=m.y-r.y,x=m.z-r.z,v=y*y+_*_*t+x*x;if(v>=n[2].distance)continue;let M=2;for(;M>0&&v<n[M-1].distance;)n[M]=n[M-1],M--;n[M]={id:p,distance:v}}}if(n[2].id>=0&&n[2].distance<(h*i)**2)break}return n}function sv(r,e,t,{points:n}){let i=n[0],s=n[1],o=n[2],a=s.x-i.x,l=s.y-i.y,c=s.z-i.z,h=o.x-i.x,u=o.y-i.y,f=o.z-i.z,d=-t*u,g=t*h-e*f,p=e*u,m=a*d+l*g+c*p;if(Math.abs(m)<1e-9)return 1/0;let y=1/m,_=r.x-i.x,x=r.y-i.y,v=r.z-i.z,M=(_*d+x*g+v*p)*y;if(M<-1e-6||M>1.000001)return 1/0;let R=x*c-v*l,P=v*a-_*c,w=_*l-x*a,E=(e*R+t*w)*y;if(E<-1e-6||M+E>1.000001)return 1/0;let I=(h*R+u*P+f*w)*y;return I>1e-6?I:1/0}function rv(r,e){if(!r.length)return NaN;r.sort((s,o)=>s-o);let t=(r.length-1)*e,n=Math.floor(t),i=Math.ceil(t);return r[n]+(r[i]-r[n])*(t-n)}function ov(r,e,t){let n=[];for(let i of t.surfacePoints)Math.abs(i.y-r)>t.trunkLength*.04||Aa(e,i.angle)>.16||n.push(i.radius);return rv(n,.85)}function av(r,e){let{lowerY:t,upperY:n,shoulderY:i,trunkLength:s}=e,o=(h,u)=>h>=u?0:(1+Math.cos(Math.PI*h/u))*.5,a=Math.max(o(Aa(r,Math.PI/2),.48),o(Aa(r,-Math.PI/2),.48)),l=o(Aa(r,0),.62),c=Math.max(t+s*.2,i-s*.055);return n-Math.max(0,n-c)*a-s*.095*l}function lv(r,e,t,n,i){let s=n.directionAt(e),o=r.clone().setY(t),a=[],l=n.triangleBins[sn.clamp(Math.floor((t-n.lowerLimit)/n.binSize),0,n.triangleBins.length-1)];for(let h of l){if(t<h.minY-n.trunkLength*.08||t>h.maxY+n.trunkLength*.08)continue;let u=sv(o,s.x,s.z,h);Number.isFinite(u)&&a.push(u)}let c=a.length?a.reduce((h,u)=>Math.max(h,u),0):ov(t,e,n);if(!Number.isFinite(c)||c>n.radiusLimit){let h=rd(o,n,2.5)[0],u=h.id>=0?n.rootPositions[h.id]:null;c=u?Math.hypot(u.x-r.x,u.z-r.z):n.fallbackRadius}return Math.max(c+i,n.trunkLength*.025)}function cv(r){let e=r;for(let t=0;t<3;t++){let n=new Float32Array(e.length);for(let i=0;i<kn;i++)for(let s=0;s<Ze;s++){let o=i*Ze+s,a=i*Ze+(s+Ze-1)%Ze,l=i*Ze+(s+1)%Ze,c=Math.max(0,i-1)*Ze+s,h=Math.min(kn-1,i+1)*Ze+s;n[o]=e[o]*.7+(e[a]+e[l]+e[c]+e[h])*.075}e=n}return e}function hv(r,e){let t=rd(r,e),n=new Map,i=0;for(let a of t){if(a.id<0)continue;let l=1/(Math.sqrt(a.distance)+e.trunkLength*.005);i+=l;for(let[c,h]of e.vertexWeights[a.id])n.set(c,(n.get(c)||0)+l*h)}let s=[...n].map(([a,l])=>[a,l/Math.max(i,1e-8)]).sort((a,l)=>l[1]-a[1]).slice(0,4),o=s.reduce((a,l)=>a+l[1],0)||1;return{indices:s.map(([a])=>a),weights:s.map(([,a])=>a/o)}}function uv(r,e,{gap:t}){let n=Ze*kn,i=new Float32Array(n*3),s=new Uint16Array(n*4),o=new Float32Array(n*4),a=new Float32Array(n*2),l=new Float32Array(n),c=new Float32Array(Ze),h=new Float32Array(n),u=e.frame.bindToRoot.clone().invert(),f=new S,d=new S;for(let v=0;v<Ze;v++)c[v]=Math.PI*2*(v/Ze-.25);for(let v=0;v<kn;v++)for(let M=0;M<Ze;M++){let R=v*Ze+M,P=c[M],w=av(P,e),E=v/(kn-1),I=e.lowerY+(w-e.lowerY)*E;e.centerAt(I,f),h[R]=I,l[R]=lv(f,P,I,e,t)}let g=cv(l),p=new Float32Array(n),m=e.trunkLength*.025;for(let v=0;v<kn;v++){let M=Array.from({length:Ze},(R,P)=>{let w=v*Ze+P;return Math.max(g[w],l[w],m)});for(let R=0;R<Ze;R++){let P=v*Ze+R,w=c[R],E=p[P]=M[R];e.centerAt(h[P],f);let I=e.directionAt(w);d.copy(f).addScaledVector(I,E).setY(h[P]),d.applyMatrix4(u),i.set(d.toArray(),P*3);let W=hv(d,e);for(let k=0;k<W.indices.length;k++)s[P*4+k]=W.indices[k],o[P*4+k]=W.weights[k];a[P*2]=1-R/Ze,a[P*2+1]=v/(kn-1)}}let y=new Uint16Array((kn-1)*Ze*6),_=0;for(let v=0;v<kn-1;v++)for(let M=0;M<Ze;M++){let R=(M+1)%Ze,P=v*Ze+M,w=v*Ze+R,E=(v+1)*Ze+R,I=(v+1)*Ze+M;y.set([P,w,E,P,E,I],_),_+=6}let x=new Qe;return x.setAttribute("position",new Ke(i,3)),x.setAttribute("skinIndex",new Ke(s,4)),x.setAttribute("skinWeight",new Ke(o,4)),x.setAttribute("uv",new Ke(a,2)),x.setIndex(new Ke(y,1)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere(),x.userData.vestVertexCount=n,x.userData.vestSegmentCount=Ze,x.userData.vestRingCount=kn,x.userData.vestRadiusRange=[Math.min(...p),Math.max(...p)],x.userData.vestTrunkLength=e.trunkLength,x.userData.vestRadiusLimit=e.radiusLimit,x.userData.vestSourceUUID=r.uuid,x.userData.vestSourcePointCount=e.surfacePoints.length,x.userData.vestFrontCenterU=.75,x.userData.vestBackCenterU=.25,x}function fv(r){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";let n=(s,o,a,l)=>{let c=String(r),h=e.width*s,u=e.height*.52;t.font=`900 ${o}px system-ui, sans-serif`;let f=t.measureText(c),d=f.actualBoundingBoxAscent+f.actualBoundingBoxDescent,g=e.height*(l?Q_:ev);o=d>0?o*g/d:g/.75,t.font=`900 ${o}px system-ui, sans-serif`;let p=Math.min(1,a/Math.max(t.measureText(c).width,1));t.lineWidth=Math.max(4,o*.12);let m=y=>{p<1?(t.save(),t.translate(h,u),t.scale(p,1),t[y](c,0,0),t.restore()):t[y](c,h,u)};t.strokeStyle="#172338",m("strokeText"),t.fillStyle="#fff",m("fillText")};n(.75,100,e.width*.25*.6,!0),n(.25,120,e.width*.18,!1);let i=new wt(e);return i.encoding=Ee,i.anisotropy=8,i}function dv(r){return new tn({color:16777215,map:fv(r),metalness:0,roughness:.92,side:Pt,transparent:!0,alphaTest:.01,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})}function od(r,{number:e,scale:t=1}={}){let n=null,i=null;if(r.traverse(a=>{if(!a.isSkinnedMesh||a.name.startsWith("TrainingVest-")||!a.geometry.getAttribute("skinIndex")||!a.geometry.getAttribute("skinWeight"))return;let l=iv(a,r);l&&l.torsoVertices.length>((i==null?void 0:i.torsoVertices.length)||0)&&(n=a,i=l)}),!n||!i)return null;let s=uv(n,i,{gap:.006/t}),o=new vi(s,dv(e));return o.name=`TrainingVest-${e}`,o.position.copy(n.position),o.quaternion.copy(n.quaternion),o.scale.copy(n.scale),o.matrix.copy(n.matrix),o.matrixAutoUpdate=n.matrixAutoUpdate,o.userData.skipOutline=!0,o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1,n.parent.add(o),o.bind(n.skeleton,n.bindMatrix),o}var pv=r=>Math.max(0,Math.min(1,r));function ad(r,e,t=Math.random){if(r===e)return{start:.5,end:1.8+.05};let n=.9+pv(t())*.4;return{start:n,end:n+.55}}function ld(r,e,t,n){return r===e&&t>=n.start&&t<=n.end}function uh(r,e=!1){return e?"normal":!Number.isFinite(r)||r<0||r>1?"bad":r>=.425&&r<=.575?"perfect":r>=.2&&r<=.8?"normal":"bad"}function cd(r,e){return e==="bad"?0:(r?3:2)+(e==="perfect"?1:0)}function hd(r,e,t,n,i=1.8){return r>=n.start&&r<=n.end?t:r>=i?e:null}function fh(r,e=Math.random){return r<.425||r>.55?null:e()<.5?"perfect":"wait"}var mv=r=>r*r*(3-2*r);function ud(){return{weight:0,from:0,target:0,elapsed:0,duration:0}}function fd(r,e,t,n,i=!1){if(!n)return r.weight=r.from=r.target=r.elapsed=r.duration=0,0;let s=i||e==="away"?1:0;if(s!==r.target&&(r.from=r.weight,r.target=s,r.elapsed=0,r.duration=s?.6:.15),r.duration){r.elapsed=Math.min(r.duration,r.elapsed+Math.max(0,t));let o=mv(r.elapsed/r.duration);r.weight=r.from+(r.target-r.from)*o,r.elapsed>=r.duration&&(r.weight=r.target)}return r.weight}var Ra={position:[-.65,.95,3.3],target:[-.65,1.36,-2.1],fov:33.4},Ji=[[-.7,0,-2.15],[0,0,-1.3],[1.05,0,-2.15]],dd=[2.8,0,-4.65];var Ri=[-4.6,0,4.6],He=new S(0,3,-11.6),ji=.23,hn=Math.PI*2,bd=r=>r<0?0:r>1?1:r*r*(3-2*r),md=new _a,gv=hh(typeof location=="undefined"?"":location.search);async function wd(r){let e=window.FCP_GLB&&window.FCP_GLB[r],t;if(e){let i=atob(e),s=new Uint8Array(i.length);for(let o=0;o<i.length;o++)s[o]=i.charCodeAt(o);t=await new Promise((o,a)=>md.parse(s.buffer,"",o,a))}else t=await md.loadAsync("assets/"+r+".glb");let n=$f(t.scene);return t.scene.traverse(i=>{if(i.isMesh)for(let s of[].concat(i.material))"metalness"in s&&(s.metalness=0,s.roughness=.85)}),{scene:t.scene,R:n}}function xv(r,e=gv){var n;if((n=r.look)!=null&&n.has(e))return r.look.get(e);let t=new Map;return r.scene.traverse(i=>{if(i.isMesh)for(let s of[].concat(i.material)){if(t.has(s))continue;let o=s.clone();o.map&&(o.map.anisotropy=8,o.map.needsUpdate=!0),"envMapIntensity"in o&&(o.envMapIntensity=0),"metalness"in o&&(o.metalness=0,o.roughness=1),o.onBeforeCompile=a=>{a.uniforms.fcpRim={value:new he(13625087)},a.uniforms.fcpGrade={value:e?1:0};let l=De.map_fragment.replace("texture2D( map, vUv )","texture2D( map, vUv, 1.4 )");a.fragmentShader=(`uniform vec3 fcpRim;uniform float fcpGrade;
`+a.fragmentShader).replace("#include <map_fragment>",l+`
float fcpLuma=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(fcpLuma),diffuseColor.rgb,1.3),fcpGrade);`),a.fragmentShader=a.fragmentShader.replace("#include <output_fragment>",`float fr=1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.);outgoingLight+=fcpRim*pow(fr,3.)*.3;
#include <output_fragment>`)},o.customProgramCacheKey=()=>"fcp-char-uniforms",t.set(s,o)}}),r.look||(r.look=new Map),r.look.set(e,t),t}function yv(r){let e=new Ye({color:1448750,side:Mt});return e.onBeforeCompile=t=>{t.uniforms.fcpOl={value:r},t.vertexShader=`uniform float fcpOl;
`+t.vertexShader.replace("#include <project_vertex>",`{vec4 fcpMv=modelViewMatrix*vec4(transformed,1.0);float fcpK=clamp(-fcpMv.z/7.0,0.3,1.0);transformed+=normalize(objectNormal)*fcpOl*fcpK;}
#include <project_vertex>`)},e.customProgramCacheKey=()=>"fcp-ol-uniform",e}var _v=["Index","Middle","Ring","Pinky"],vv={1:"Proximal",2:"Intermediate",3:"Distal"},bv=[0,.45,.62,.45],er={Left:{innocent:[[.52,-.15,-.84],[-.2,.08,-.98]]},Right:{innocent:[[-.52,-.15,-.84],[.2,.08,-.98]]}},dh={4:{torso:[[0,.985,.17],[0,1,0]],head:[[0,.61,0],[-Math.PI/9,0,0]],arms:{Left:{sneak:[[.62,.48,.62],[.58,.55,.6]],innocent:er.Left.innocent},Right:{sneak:[[-.62,.48,.62],[-.58,.55,.6]],innocent:er.Right.innocent}}},7:{torso:[[-.342,.94,0],[0,1,0]],head:[[-.02,.3,0],[-Math.PI/9,0,0]],arms:{Left:{sneak:[[.55,.78,.3],[-.62,.72,.26]],innocent:er.Left.innocent},Right:{sneak:[[-.82,-.25,.51],[.3,-.84,.45]],innocent:er.Right.innocent}}},11:{torso:[[-.38,.906,-.18],[0,1,0]],head:[[-.02,.32,0],[-Math.PI/9,0,0]],arms:{Left:{sneak:[[.88,.12,-.46],[.92,.1,-.37]],innocent:er.Left.innocent},Right:{innocent:er.Right.innocent}},finger:{side:"Left",direction:[.72,.1,-.69]}}};function eo(r,e){let t=r.proto.R.bones[e];return t?r.model.getObjectByName(t.name):null}function wv(r,e){let t=(n,i)=>[eo(r,n),eo(r,i)];return{actor:r,number:e,pose:dh[e],torso:t("Spine2","Neck"),head:eo(r,"Head"),arms:{Left:t("LeftArm","LeftForeArm").concat([eo(r,"LeftHand")]),Right:t("RightArm","RightForeArm").concat([eo(r,"RightHand")])},fingers:r.hands,headOffset:new Ce,headSneak:new Ce().setFromEuler(new xi(...dh[e].head[0])),headInnocent:new Ce().setFromEuler(new xi(...dh[e].head[1])),direction:new S,current:[new S,new S],target:[new S,new S],blend:new Ce,blendStep:new Ce}}function Mv(r,e){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.lineJoin="round",n.lineCap="round",e==="sweat"?(n.fillStyle="#54c8ff",n.strokeStyle="#172033",n.lineWidth=9,n.beginPath(),n.moveTo(64,10),n.bezierCurveTo(51,35,25,61,25,82),n.bezierCurveTo(25,105,42,119,64,119),n.bezierCurveTo(86,119,103,105,103,82),n.bezierCurveTo(103,61,77,35,64,10),n.closePath(),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,.75)",n.beginPath(),n.ellipse(48,76,8,15,.3,0,hn),n.fill()):(n.font="900 112px system-ui,sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=9,n.strokeStyle="#172033",n.strokeText("\u266A",64,67),n.fillStyle="#ffe16a",n.fillText("\u266A",64,67));let i=new wt(t);i.encoding=Ee;let s=new _i(new ni({map:i,transparent:!0,depthTest:!1,depthWrite:!1}));return s.position.set(0,r.height+.28,0),s.scale.set(.54,.54,1),s.renderOrder=10,s.visible=!1,r.root.add(s),s}var Sv=new S,Tv=new S,gd=new S,_h=new S,vh=new S,Ca=new Ce,Pa=new Ce,nr=new Ce,ph=new S,to=new S(0,1,0);function Tn(r,e,t,n=1){r.getWorldPosition(_h),e.getWorldPosition(vh),Ca.setFromUnitVectors(vh.sub(_h).normalize(),t),r.getWorldQuaternion(Pa).premultiply(Ca),r.parent.getWorldQuaternion(nr).invert(),nr.multiply(Pa),n>=1?r.quaternion.copy(nr):r.quaternion.slerp(nr,n),r.updateMatrixWorld(!0)}var Ev=[["LeftArm","LeftForeArm","LeftHand",new S(.22,.8,.55),new S(-.06,.92,.38)],["RightArm","RightForeArm","RightHand",new S(-.22,.8,.55),new S(.06,.92,.38)]],$i=class{constructor(e,{height:t=1.75,ring:n=null,number:i=null,idle:s="ready"}={}){this.proto=e;let o=Zf(e.scene),a=t/e.R.height,l=xv(e);o.traverse(p=>{p.isMesh&&(p.material=Array.isArray(p.material)?p.material.map(m=>l.get(m)||m):l.get(p.material)||p.material,p.frustumCulled=!1,p.castShadow=!0)}),i!=null&&od(o,{number:i,scale:a});let c=new Ut;c.scale.setScalar(a),c.position.y=-e.R.minY*a,c.add(o),c.updateMatrixWorld(!0);let h=new S,u=[];o.traverse(p=>{p.isSkinnedMesh&&u.push(p)});for(let p of u){if(p.userData.skipOutline)continue;p.getWorldScale(h);let m=new vi(p.geometry,yv(.014/(h.x||1)));m.frustumCulled=!1,m.position.copy(p.position),m.quaternion.copy(p.quaternion),m.scale.copy(p.scale),p.parent.add(m),m.bind(p.skeleton,p.bindMatrix)}let f={};o.traverse(p=>{p.name&&(f[p.name]=p)});let d=(p,m,y)=>f["mixamorig"+p+"Hand"+m+y]||f["mixamorig:"+p+"Hand"+m+y]||f[p+"_"+m+vv[y]];this.hands=["Left","Right"].map(p=>{let m=o.getObjectByName(e.R.bones[p+"Hand"].name),y=_v.map(_=>[1,2,3].map(x=>d(p,_,x)));if(!y.every(_=>_.every(Boolean)))return null;for(let _ of y)for(let x of _)x.userData.rq=x.quaternion.clone();return{side:p,hand:m,ch:y}}).filter(Boolean),this.curl=1,this.root=new Ut,this.root.add(c);let g=this.shadow=new ye(new Yi(.42,20),new Ye({color:0,transparent:!0,opacity:.14,depthWrite:!1}));if(g.rotation.x=-Math.PI/2,g.position.y=.012,this.root.add(g),n){let p=this.groundRing=new ye(new Wr(.46,.58,28),new Ye({color:n,transparent:!0,opacity:.9,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.016,this.root.add(p)}this.height=t,this.model=o,this.arms=Ev.map(([p,m,y,_,x])=>[o.getObjectByName(e.R.bones[p].name),o.getObjectByName(e.R.bones[m].name),o.getObjectByName(e.R.bones[y].name),_,x]),this.armsK=0,this.armsT=0,this.passPose=null,this._passChest=new S,this._passTarget=new S,this._passReceiver=new S,this._passForward=new S,this._passSide=new S,this._passShoulder=new S,this._passElbow=new S,this._passWrist=new S,this._passReach=new S,this._passAxis=new S,this._passBend=new S,this._passDown=new S(0,-.35,0),this._passEnd=new S,this._passDir=new S,this._passPalm=new S,this._passAcross=new S,this._passFinger=new S,this._passQuaternion=new Ce,this._passWorldQuaternion=new Ce,this._passParentQuaternion=new Ce,this.mixer=new Yr(o),this.actions={},this.cur=null,this.curName="",this.hand=o.getObjectByName(e.R.bones.RightHand.name),this.pos=this.root.position,this.yaw=0,this.tyaw=0,this.mv=null,this.look=null,this.idle=s,this.loco="jog",this.play(s,{fade:0}),this.mixer.update(Math.random()*2)}play(e,{fade:t=.16,once:n=!1,ts:i=1,force:s=!1}={}){if(this.curName===e&&!n&&!s)return;let o=this.proto.R.clips[e];if(!o)return;let a=this.actions[e]||(this.actions[e]=this.mixer.clipAction(o));a.reset(),a.setLoop(n?Rc:Cc,1/0),a.clampWhenFinished=n,a.setEffectiveTimeScale(i).setEffectiveWeight(1),this.cur&&this.cur!==a&&t>0?(a.fadeIn(t),this.cur.fadeOut(t)):this.cur&&this.cur!==a&&this.cur.stop(),a.play(),this.cur=a,this.curName=e}moveTo(e,t,n,{face:i=null,loco:s=null,then:o=null}={}){this.mv={x0:this.pos.x,z0:this.pos.z,x1:e,z1:t,t:0,dur:Math.max(.01,n),face:i,then:o},Math.hypot(e-this.pos.x,t-this.pos.z)>.15&&this.play(s||this.loco,{ts:1.15})}faceTo(e){this.look=e}passBallPos(e){return this.root.updateMatrixWorld(!0),this.arms[0][2].getWorldPosition(e),e.add(this.arms[1][2].getWorldPosition(this._passWrist)).multiplyScalar(.5),e.addScaledVector(this._passForward.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),.06),e.y+=.025,e}setPassPose(e,t,n=0){this.passPose={target:e,kind:t,extension:n,targetExtension:n}}setPassExtension(e){this.passPose&&(this.passPose.targetExtension=e)}clearPassPose(){this.passPose=null}applyPassPose(){let e=this.passPose;if(!e)return;let t=this._passForward.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),n=this._passSide.set(Math.cos(this.yaw),0,-Math.sin(this.yaw));this.root.updateMatrixWorld(!0),this.arms[0][0].getWorldPosition(this._passChest),this.arms[1][0].getWorldPosition(this._passReceiver),this._passChest.add(this._passReceiver).multiplyScalar(.5),this._passChest.y-=.1;for(let i=0;i<this.arms.length;i++){if(e.kind==="reach"&&i===0||e.kind==="side"&&i===0)continue;let[s,o,a]=this.arms[i],l=i===0?1:-1;e.kind==="pass"?this._passTarget.copy(this._passChest).addScaledVector(t,.12+e.extension*.34).addScaledVector(n,l*.14):e.kind==="reach"?this._passTarget.copy(e.target):e.kind==="side"?this._passTarget.copy(this._passChest).addScaledVector(t,.12).addScaledVector(n,-.36).add(this._passDown):this._passTarget.copy(this._passChest).addScaledVector(t,.2+e.extension*.1).addScaledVector(n,l*.14),this.aimPassArm(s,o,a,this._passTarget,n,l),e.kind!=="reach"&&this.facePassPalm(this.hands.find(c=>c.side===(i===0?"Left":"Right")),t)}}aimPassArm(e,t,n,i,s,o){let a=this._passShoulder,l=this._passElbow,c=this._passWrist,h=this._passReach;e.getWorldPosition(a),t.getWorldPosition(l),n.getWorldPosition(c);let u=a.distanceTo(l),f=l.distanceTo(c),d=this._passAxis.subVectors(i,a),g=d.length();if(u<1e-4||f<1e-4||g<1e-4){this._passDir.subVectors(i,a).normalize(),Tn(e,t,this._passDir,1),t.getWorldPosition(l),this._passDir.subVectors(i,l).normalize(),Tn(t,n,this._passDir,1);return}let p=sn.clamp(g,Math.abs(u-f)+1e-4,u+f-1e-4);d.normalize(),h.copy(a).addScaledVector(d,p);let m=(u*u-f*f+p*p)/(2*p),y=this._passBend.copy(s).multiplyScalar(o).add(this._passDown);y.addScaledVector(d,-y.dot(d)),y.lengthSq()<1e-6&&y.copy(s).addScaledVector(d,-s.dot(d)),y.normalize();let _=Math.sqrt(Math.max(0,u*u-m*m)),x=this._passEnd.copy(a).addScaledVector(d,m).addScaledVector(y,_);this._passDir.subVectors(x,a).normalize(),Tn(e,t,this._passDir,1),t.getWorldPosition(l),this._passDir.subVectors(h,l).normalize(),Tn(t,n,this._passDir,1)}facePassPalm(e,t){if(!e)return;let n=this._passFinger,i=this._passAcross,s=this._passPalm;e.ch[1][0].getWorldPosition(n),n.sub(e.hand.getWorldPosition(this._passWrist)).normalize(),e.ch[3][0].getWorldPosition(i),i.sub(e.ch[0][0].getWorldPosition(this._passShoulder)).normalize(),e.side==="Right"?s.crossVectors(i,n):s.crossVectors(n,i),!(s.lengthSq()<1e-6)&&(this._passQuaternion.setFromUnitVectors(s.normalize(),t),e.hand.getWorldQuaternion(this._passWorldQuaternion).premultiply(this._passQuaternion),e.hand.parent.getWorldQuaternion(this._passParentQuaternion).invert(),e.hand.quaternion.copy(this._passParentQuaternion.multiply(this._passWorldQuaternion)),e.hand.updateMatrixWorld(!0))}update(e){if(this.mv){let n=this.mv;n.t+=e;let i=bd(n.t/n.dur);this.pos.x=n.x0+(n.x1-n.x0)*i,this.pos.z=n.z0+(n.z1-n.z0)*i;let s=this.passPose&&this.passPose.target,o=s&&s.pos?s.pos:s;o?this.tyaw=Math.atan2(o.x-this.pos.x,o.z-this.pos.z):n.face?this.tyaw=Math.atan2(n.face.x-this.pos.x,n.face.z-this.pos.z):Math.hypot(n.x1-n.x0,n.z1-n.z0)>.15&&(this.tyaw=Math.atan2(n.x1-n.x0,n.z1-n.z0)),n.t>=n.dur&&(this.mv=null,n.then?n.then():this.curName===this.loco&&this.play(this.idle))}else this.look&&(this.tyaw=Math.atan2(this.look.x-this.pos.x,this.look.z-this.pos.z));let t=this.tyaw-this.yaw;if(t=((t+Math.PI)%hn+hn)%hn-Math.PI,this.yaw+=t*Math.min(1,e*10),this.root.rotation.y=this.yaw,this.mixer.update(e),this.armsK+=(this.armsT-this.armsK)*Math.min(1,e*12),this.armsK>.02){this.root.updateMatrixWorld(!0);for(let[n,i,s,o,a]of this.arms)Tn(n,i,ph.copy(o).normalize().applyAxisAngle(to,this.yaw),this.armsK),Tn(i,s,ph.copy(a).normalize().applyAxisAngle(to,this.yaw),this.armsK)}if(this.passPose){let n=this.passPose;n.extension+=(n.targetExtension-n.extension)*Math.min(1,e*32),this.applyPassPose()}this.curlFingers(this.curl*(1-.65*this.armsK))}curlFingers(e){if(!this.hands.length)return;for(let a of this.hands)for(let l of a.ch)for(let c of l)c.quaternion.copy(c.userData.rq);if(e<=.01)return;this.root.updateMatrixWorld(!0);let t=_h,n=vh,i=ph,s=Sv,o=Tv;for(let a of this.hands){a.hand.getWorldPosition(t),a.ch[1][0].getWorldPosition(i).sub(t).normalize(),a.ch[3][0].getWorldPosition(n),a.ch[0][0].getWorldPosition(gd),n.sub(gd).normalize(),a.side==="Right"?s.crossVectors(n,i):s.crossVectors(i,n),o.crossVectors(i,s).normalize();for(let l of a.ch)for(let c=0;c<3;c++){let h=l[c];Ca.setFromAxisAngle(o,bv[c+1]*e),h.getWorldQuaternion(Pa).premultiply(Ca),h.parent.getWorldQuaternion(nr).invert(),h.quaternion.copy(nr.multiply(Pa)),h.updateMatrixWorld(!0)}}}slideTo(e,t,n,i){let s=i.x-this.pos.x,o=i.z-this.pos.z,a=Math.hypot(s,o)||1,l=e-this.pos.x,c=t-this.pos.z,h=Math.hypot(l,c)||1,u=(l*o-c*s)/(a*h);this.moveTo(e,t,n,{face:i,loco:Math.abs(u)<.45?"jog":u>0?"slideL":"slideR",then:()=>this.play(this.idle)})}handPos(e){return this.hand.getWorldPosition(e),e}},bh=class{constructor(e){let t=document.createElement("canvas");t.width=128,t.height=64;let n=t.getContext("2d");n.fillStyle="#e8792b",n.fillRect(0,0,128,64),n.strokeStyle="#3a1c08",n.lineWidth=3,n.beginPath(),n.moveTo(0,32),n.lineTo(128,32),n.moveTo(32,0),n.lineTo(32,64),n.moveTo(96,0),n.lineTo(96,64),n.stroke(),n.beginPath(),n.ellipse(64,32,18,32,0,0,hn),n.stroke();let i=new wt(t);i.encoding=Ee,this.mesh=new ye(new Ki(ji,20,14),new Xt({map:i})),this.blob=new ye(new Yi(.2,16),new Ye({color:0,transparent:!0,opacity:.3,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.position.y=.014,e.add(this.mesh,this.blob),this.pos=this.mesh.position,this.pos.set(0,ji,-5),this.mode="free",this.vel=new S,this.owner=null,this.dribble=!1,this.handAttachment=null,this.ph=0,this.onBounce=null,this._v=new S,this._q=new Ce,this._offset=new S}hold(e,t){this.mode="held",this.owner=e,this.dribble=t,this.handAttachment=null}attachToHand(e,t=new S){this.hold(e,!1),this.handAttachment={actor:e,offset:t.clone()}}gather(e,t){this.mode="gather",this.owner=e,this.dribble=!1,this.handAttachment=null,this.f={p0:this.pos.clone(),t:0,dur:t}}fly(e,t,n,i){this.mode="fly",this.f={p0:this.pos.clone(),to:e,t:0,dur:t,arc:n,then:i},this.owner=null,this.handAttachment=null}free(e,t,n){this.mode="free",this.owner=null,this.handAttachment=null,this.vel.set(e,t,n)}update(e){var n;let t=this.pos;if(this.mode==="gather"){let i=this.f;i.t+=e;let s=Math.min(1,i.t/i.dur),o=s*s*(3-2*s);t.lerpVectors(i.p0,this.owner.passBallPos(this._v),o),s>=1&&(this.mode="held",this.f=null)}else if(this.mode==="held"){let i=this.owner,s=i.handPos(this._v),o=Math.sin(i.yaw),a=Math.cos(i.yaw);if(((n=this.handAttachment)==null?void 0:n.actor)===i)t.copy(i.hand.getWorldPosition(this._v)),i.hand.getWorldQuaternion(this._q),t.add(this._offset.copy(this.handAttachment.offset).applyQuaternion(this._q));else if(!this.dribble&&i.passPose&&(i.passPose.kind==="pass"||i.passPose.kind==="receive"))t.copy(i.passBallPos(this._v));else if(this.dribble){let l=Math.cos(this.ph);this.ph+=e*7.2;let c=Math.cos(this.ph);l*c<0&&this.onBounce&&this.onBounce();let h=Math.max(ji+.25,s.y-.05);t.set(s.x+o*.22,ji+(h-ji)*(1-Math.abs(c)),s.z+a*.22)}else t.set(s.x+o*.12,s.y+.06,s.z+a*.12)}else if(this.mode==="fly"){let i=this.f;i.t+=e;let s=Math.min(1,i.t/i.dur),o=typeof i.to=="function"?i.to():i.to;t.lerpVectors(i.p0,o,s),t.y+=Math.sin(s*Math.PI)*i.arc,s>=1&&(this.mode="free",this.vel.set(0,0,0),i.then&&i.then())}else this.vel.y-=16*e,t.addScaledVector(this.vel,e),t.y<ji&&(t.y=ji,Math.abs(this.vel.y)>1.2&&this.onBounce&&this.onBounce(),this.vel.y=Math.abs(this.vel.y)*.55,this.vel.x*=.8,this.vel.z*=.8,this.vel.y<.6&&(this.vel.y=0)),Math.abs(t.x)>9.5&&(t.x=Math.sign(t.x)*9.5,this.vel.x*=-.4),(t.z>4||t.z<-13.5)&&(t.z=sn.clamp(t.z,-13.5,4),this.vel.z*=-.4);this.mesh.rotation.x+=e*6,this.blob.position.x=t.x,this.blob.position.z=t.z,this.blob.scale.setScalar(Math.max(.4,1-t.y*.18))}},sr="#2b2730",Md="#faf8f3",Av="#c1cfd0";function La(r){let e=r;return()=>(e=e*16807%2147483647)/2147483647}function wh(r,e,t,n,i,s=2){r.strokeStyle=i,r.lineCap="round",r.lineJoin="round";for(let o=0;o<s;o++)r.lineWidth=n*(o?.55:1),r.globalAlpha=o?.55:.9,r.beginPath(),e.forEach(([a,l],c)=>{let h=(t()-.5)*n*.9,u=(t()-.5)*n*.9;c?r.lineTo(a+h,l+u):r.moveTo(a+h,l+u)}),r.stroke();r.globalAlpha=1}function mh(r,e,t,n,i,s=40){let o=[];for(let a=0;a<=s;a++){let l=n+(i-n)*a/s;o.push([r+Math.cos(l)*t,e+Math.sin(l)*t])}return o}function ir(r,e,t,n,i,s,o,a,l){for(let c=0;c<s;c++){let h=e()*t,u=e()*n,f=o+e()*(a-o),d=r.createRadialGradient(h,u,0,h,u,f);d.addColorStop(0,i[c%i.length]),d.addColorStop(1,"rgba(0,0,0,0)"),r.globalAlpha=l,r.fillStyle=d,r.fillRect(h-f,u-f,f*2,f*2)}r.globalAlpha=1}function Mh(r,e,t,n,i,s){for(let o=0;o<i;o++)r.fillStyle=e()<.5?`rgba(60,40,20,${s})`:`rgba(255,255,255,${s*1.4})`,r.fillRect(e()*t,e()*n,1+e()*2,1+e()*2)}function Rv(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=La(11),i=y=>(y+8)/16*1024,s=y=>(y+14)/16*1024,o=1024/16;t.fillStyle=Av,t.fillRect(0,0,1024,1024),ir(t,n,1024,1024,["#d5e0e0","#aebfc2","#e8eeec"],40,60,200,.5);let a=i(-7),l=s(-13),c=14*o,h=16*o;t.fillStyle="#e9bf8c",t.fillRect(a,l,c,h),t.save(),t.beginPath(),t.rect(a,l,c,h),t.clip(),ir(t,n,1024,1024,["#f2d2a6","#dca874","#efc995","#d49a62"],90,40,160,.35);for(let y=a;y<a+c;y+=o*.45)t.globalAlpha=.18,t.fillStyle=n()<.5?"#b77b45":"#fbe3c0",t.fillRect(y,l,1.5,h);t.globalAlpha=1,t.fillStyle="#ec9a9a",t.fillRect(i(-2.45),s(-13),4.9*o,5.8*o),ir(t,n,1024,1024,["#f4b6b0","#e38686"],0,30,60,.4),t.save(),t.beginPath(),t.rect(i(-2.45),s(-13),4.9*o,5.8*o),t.clip(),ir(t,n,1024,1024,["#f6c2bc","#de7f7f","#f1a8a4"],60,20,70,.45),t.restore(),t.fillStyle="rgba(255,214,120,.55)",t.beginPath(),t.arc(i(0),s(2),1.8*o,Math.PI,Math.PI*2),t.fill(),Mh(t,n,1024,1024,9e3,.05),t.restore();let u=o*.15,f=o*.15,d=s(-13);t.fillStyle="#16213D",t.fillRect(0,0,i(-7)-u,1024),t.fillRect(i(7)+u,0,1024-i(7)-u,1024),t.fillRect(i(-7)-u,0,i(7)-i(-7)+u*2,d-u);let g=y=>{wh(t,y,n,9,Md,1),wh(t,y,n,3.2,sr,2)},p=10;g([[i(-7)-p,s(-13)],[i(7)+p,s(-13)]]),g([[i(-7),s(-13)-p],[i(-7),s(2)+p]]),g([[i(7),s(-13)-p],[i(7),s(2)+p]]),g([[i(-2.45),s(-13)],[i(-2.45),s(-7.2)+p]]),g([[i(2.45),s(-13)],[i(2.45),s(-7.2)+p]]),g([[i(-2.45)-p,s(-7.2)],[i(2.45)+p,s(-7.2)]]),g(mh(i(0),s(-7.2),1.8*o,0,Math.PI)),g([[i(-6.6),s(-13)],[i(-6.6),s(-10.2)]].concat(mh(i(0),s(-11.6),6.75*o,Math.PI-.21,.21,60)).concat([[i(6.6),s(-10.2)],[i(6.6),s(-13)]])),g(mh(i(0),s(2),1.8*o,Math.PI,Math.PI*2)),t.save(),t.translate(i(0),s(-2.4)),t.rotate(-.02),t.globalAlpha=.22,t.fillStyle=sr,t.font="900 78px system-ui,sans-serif",t.textAlign="center",t.fillText("FULL-COURT PEEK",0,0),t.restore(),t.fillStyle="#ffffff",t.fillRect(i(-7)-u-f,0,f,1024),t.fillRect(i(7)+u,0,f,1024),t.fillRect(i(-7)-u,d-u-f,i(7)-i(-7)+u*2,f);let m=new wt(e);return m.encoding=Ee,m.anisotropy=8,m}var xd=["#f7d7bf","#d9a06a","#8a5132","#633b2a"],yd=["#211d24","#211d24","#211d24","#3b2b25","#3b2b25","#68432f","#68432f","#d9b26a","#aab4be"],_d=["#ff5a1f","#2f7bff","#f5c400","#e63946","#21c55d","#a855f7","#ff2e63","#2f7bff","#ff5a1f"],gh=256,xh=128,yh=["GO HOME!","PEEK!","D-FENSE","\u2665","SPLASH!","LET'S GO","MVP","OPEN!","\u2605\u2605\u2605"],vd=[0,1,2,4,5];function Cv(){let r=document.createElement("canvas");r.width=gh*3,r.height=xh*3;let e=r.getContext("2d"),t=La(89);for(let i=0;i<yh.length;i++){let s=i%3*gh,o=Math.floor(i/3)*xh,a=220;e.save(),e.translate(s+gh/2,o+xh/2),e.rotate((t()-.5)*.08),e.fillStyle=Md,e.fillRect(-a/2,-42,a,84),wh(e,[[-a/2-4,-42],[a/2+4,-42],[a/2,42],[-a/2,42],[-a/2,-46]],t,4.4,sr,2),e.fillStyle=i%2?"#2f7bff":"#ff5a1f",e.font="900 64px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineWidth=6,e.strokeStyle=sr,e.strokeText(yh[i],0,3,200),e.fillText(yh[i],0,3,200),e.restore()}e.globalCompositeOperation="source-atop",ir(e,t,r.width,r.height,["#fff4dd","#e4d1b3","#faf8f3"],55,10,42,.12),Mh(e,t,r.width,r.height,1200,.045),e.globalCompositeOperation="source-over";let n=new wt(r);return n.encoding=Ee,n.anisotropy=4,n}function Pv(){let r=document.createElement("canvas");r.width=64,r.height=64;let e=r.getContext("2d");e.fillStyle="#211d24",e.beginPath(),e.arc(21,26,4.4,0,hn),e.arc(43,26,4.4,0,hn),e.fill(),e.fillStyle="rgba(236,90,110,.7)",e.beginPath(),e.arc(13,39,5,0,hn),e.arc(51,39,5,0,hn),e.fill();let t=new wt(r);return t.encoding=Ee,t}function Lv(){let t=document.createElement("canvas");t.width=2048,t.height=512;let n=t.getContext("2d"),i=La(7),s=La(37),o=[],a=[],l=n.createLinearGradient(0,0,0,512);l.addColorStop(0,"#3a4660"),l.addColorStop(.5,"#5b6a84"),l.addColorStop(1,"#7d8ba0"),n.fillStyle=l,n.fillRect(0,0,2048,512),ir(n,i,2048,512,["#8796ad","#46536d","#9aa7b8"],60,60,220,.35);for(let u=0;u<6;u++){let f=120+u*66,d=.72+u*.07,g=38*d;n.fillStyle=`rgba(30,36,52,${.25+u*.05})`,n.fillRect(0,f+34*d,2048,14*d),n.fillStyle=u%2?"rgba(197,207,218,.22)":"rgba(25,31,47,.2)",n.fillRect(0,f+45*d,2048,6*d),n.fillStyle="rgba(20,25,40,.22)",n.fillRect(0,f+53*d,2048,3*d);for(let p=u%2*g*.5+i()*10;p<2088;p+=g*(.9+i()*.35)){if(i()<.025)continue;let m=f+(i()-.5)*6,y=_d[Math.floor(s()*_d.length)],_=xd[Math.floor(s()*xd.length)],x=s()<.18?null:yd[Math.floor(s()*yd.length)];o.push({x:p,y:m+10.5*d,scale:d,row:u,top:y,skin:_,hair:x,team:y==="#2f7bff"?0:y==="#ff5a1f"?1:2,low:u%2===0,sign:-1,raised:s()<.18,phase:s()*hn,speed:.65+s()*.8})}}let c=new Set;for(let[u,f]of vd.entries()){let d=(u+.5)*2048/vd.length,g=-1,p=1/0;for(let m=0;m<o.length;m++){let y=Math.abs(o[m].x-d);!c.has(m)&&y<p&&(g=m,p=y)}g>=0&&(o[g].sign=f,o[g].low=!0,o[g].raised=!0,c.add(g)),a.push({variant:f,fanIndex:g})}o.sort((u,f)=>Number(f.low)-Number(u.low)),Mh(n,i,2048,512,14e3,.06);let h=new wt(t);return h.encoding=Ee,h.anisotropy=4,{texture:h,faceTexture:Pv(),signTexture:Cv(),fans:o,signs:a,width:2048,height:512}}function tr(r,e,t){let n=t==="sign",i=t==="hair",s=n||t==="face",o=new tn({map:n||t==="face"?r:null,color:12369084,roughness:1,metalness:0,envMapIntensity:0,transparent:s,alphaTest:s?.025:0,depthWrite:!s,side:Pt});return o.onBeforeCompile=a=>{if(Object.assign(a.uniforms,{crowdTime:e.time,crowdIdle:e.idle,crowdTeam:e.team,crowdCheer:e.cheer,crowdStrength:e.strength}),a.vertexShader=`attribute float crowdPhase;attribute float crowdSpeed;attribute float crowdTeamId;attribute float crowdRaised;attribute float crowdSide;attribute float crowdVariant;attribute float crowdHasHair;${i?"attribute float crowdDarkHair;varying float vCrowdDarkHair;":""}uniform float crowdTime;uniform float crowdIdle;uniform float crowdTeam;uniform float crowdCheer;uniform float crowdStrength;${n?"varying vec2 vCrowdUv;":""}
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
`+a.fragmentShader;let l=De.map_fragment.replace("texture2D( map, vUv )","texture2D( map, vCrowdUv )");a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",l)}i&&(a.fragmentShader=`varying float vCrowdDarkHair;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <output_fragment>",`outgoingLight *= mix(1.0, 0.55, vCrowdDarkHair);
#include <output_fragment>`))},o.customProgramCacheKey=()=>`fcp-crowd-r150-${t}`,o}function Iv(r,e,t,n="high"){let i=r.fans.some(v=>typeof v.low=="boolean"),s=i?[...r.fans.filter(v=>v.low),...r.fans.filter(v=>!v.low)]:[...r.fans.filter((v,M)=>M%2===0),...r.fans.filter((v,M)=>M%2!==0)],o=i?s.filter(v=>v.low):s.slice(0,Math.ceil(s.length/2)),a=t.flatMap(v=>s.map(M=>({fan:M,wall:v}))),l=a.filter(({fan:v})=>v.sign>=0),c=(v,M)=>{let R={crowdPhase:[],crowdSpeed:[],crowdTeamId:[],crowdRaised:[],crowdSide:[],crowdVariant:[],crowdHasHair:[],crowdDarkHair:[]};for(let{fan:P,side:w=0}of M)R.crowdPhase.push(P.phase),R.crowdSpeed.push(P.speed),R.crowdTeamId.push(P.team),R.crowdRaised.push(P.raised?1:0),R.crowdSide.push(w),R.crowdVariant.push(P.sign>=0?P.sign:0),R.crowdHasHair.push(P.hair?1:0),R.crowdDarkHair.push(P.hair==="#211d24"||P.hair==="#3b2b25"?1:0);for(let[P,w]of Object.entries(R))v.setAttribute(P,new qi(new Float32Array(w),1))},h=(v,M,R,P,w)=>{c(M,P);let E=new ks(M,R,P.length);E.name=`crowd-${v}`;let I=new S,W=new S,k=new _e,O=new S(0,1,0),D=new he,H=new he,B=new he;for(let U=0;U<P.length;U++){let{fan:F,wall:X,side:Z=0}=P[U],oe=new Ce().setFromAxisAngle(O,X.ry),G=w(F,Z),$=F.scale*1.25;I.set((F.x/r.width-.5)*X.w+(G.x||0)*$,4.5-F.y*9/r.height+G.y*$,G.z*$),I.applyAxisAngle(O,X.ry).add(new S(X.x,4.2,X.z)),W.setScalar($),k.compose(I,oe,W),E.setMatrixAt(U,k),v==="body"||v==="arms"?E.setColorAt(U,D.set(F.top)):v==="head"?E.setColorAt(U,H.set(F.skin)):v==="hair"&&E.setColorAt(U,B.set(F.hair||"#2b2730"))}return E.instanceMatrix.needsUpdate=!0,E.frustumCulled=!1,E.instanceColor&&(E.instanceColor.needsUpdate=!0),E},u=new Ki(1,12,8);u.scale(.25,.3,.18);let f=new Ki(.225,12,8),d=new Ki(1,12,6,0,hn,0,Math.PI/2);d.scale(.235,.11,.22),d.translate(0,.13,0);let g=new ra(.065,.23,3,8);g.translate(0,-.115,0);let p=new en(.38,.32),m=new en(1.8,.9),y=a.flatMap(v=>[{...v,side:-1},{...v,side:1}]),_={body:h("body",u,tr(null,e,"body"),a,()=>({y:-.08,z:0})),head:h("head",f,tr(null,e,"head"),a,()=>({y:.29,z:.015})),hair:h("hair",d,tr(null,e,"hair"),a,()=>({y:.29,z:.015})),arms:h("arms",g,tr(null,e,"arms"),y,(v,M)=>({y:.015,z:.035+Math.abs(M)*.006,x:M*.16})),face:h("face",p,tr(r.faceTexture,e,"face"),a,()=>({y:.29,z:.25})),signs:h("signs",m,tr(r.signTexture,e,"sign"),l,()=>({y:1.02,z:.055}))},x=l.filter(({fan:v})=>o.includes(v)).length;return _.parts=[_.body,_.head,_.hair,_.arms,_.face,_.signs],_.setQuality=v=>{let M=v==="low",R=(M?o.length:s.length)*t.length,P=M?x:l.length;for(let w of[_.body,_.head,_.hair,_.face])w.count=R;_.arms.count=R*2,_.signs.count=P},_.setQuality(n),_}var Ia=class{constructor(e,t="high"){let n=this.renderer=new ya({canvas:e,antialias:!0,powerPreference:"high-performance"});n.outputEncoding=Ee,n.toneMapping=_n,n.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),n.shadowMap.enabled=!0,n.shadowMap.type=Tc;let i=this.scene=new Os;i.background=new he(3095122),i.fog=new $o(3095122,30,60);let s=new Ns(n);i.environment=s.fromScene(new wa,.04).texture,s.dispose(),i.add(new ua(16777215,5523516,.7));let o=new Zi(16774894,1.25);o.position.set(-8,12,0),o.target.position.set(0,0,-7),i.add(o,o.target),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-4e-4,o.shadow.normalBias=.03,Object.assign(o.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:2,far:40}),o.shadow.camera.updateProjectionMatrix();let a=new Zi(10470655,.5);a.position.set(3,7,-16),i.add(a),this.cam=new ut(42,16/9,.1,100),this.cam.layers.enable(Qs),this.camBase={pos:new S(.4,6.4,6),at:new S(.9,1.3,-7.6),fov:46},this.camPeek={pos:new S(5.9,3.1,-3.6),at:new S(7.9,1.15,-7),fov:36},this.keyartCamera={pos:new S().fromArray(Ra.position),at:new S().fromArray(Ra.target),fov:Ra.fov},this.keyartActive=!1,this.keyartFixed=!1,this.coverPoseState=ud(),this.coverBallOffset=new S(0,.04,.12),this.peekK=0,this.shake=0,this._at=new S,this.camMode="wide",this.star=null,this.celA=0,this.camT=0,this.slow=0,this.ts=1,this.dPos=this.camBase.pos.clone(),this.dAt=this.camBase.at.clone(),this.dFov=this.camBase.fov,this._wp=new S,this._wa=new S,this.pipCam=new ut(34,1,.1,60),this.pipCam.position.set(4.4,2.2,-3),this.pipCam.lookAt(7.9,1.5,-7),this.pipRect=null,this.crowdUniforms={time:{value:0},idle:{value:t==="low"?0:1},team:{value:-1},cheer:{value:0},strength:{value:0}},this.crowdCheerLife=0,this.crowdCheerDuration=1.5,this.crowdQuality=t,this.buildCourt(),this.ball=new bh(i),this.us=[],this.them=[],this.actors=[],this.events=[],this.playT=0,this.playing=!1,this.offensePlay=null,this.openLane=-1,this._v=new S,this.post=new Ea(n,i,this.cam,t)}buildCourt(){let e=this.scene,t=new ye(new en(16,16),new Xt({map:Rv()}));t.rotation.x=-Math.PI/2,t.position.set(0,0,-6),t.receiveShadow=!0,e.add(t);let n=new ye(new en(60,50),new Xt({color:1450301}));n.rotation.x=-Math.PI/2,n.position.set(0,-.01,-6),e.add(n);let i=new ye(new en(14.15,.15),new Ye({color:16777215}));i.rotation.x=-Math.PI/2,i.position.set(0,.002,2.075),e.add(i);let s=this.courtSponsorCanvas=document.createElement("canvas");s.width=s.height=1920;let o=this.courtSponsorTexture=new wt(s);o.encoding=Ee;let a=this.courtSponsor=new ye(new en(30,30),new Ye({map:o,transparent:!0,depthWrite:!1,side:Pt}));a.rotation.x=-Math.PI/2,a.position.set(0,.004,-6),a.renderOrder=1,e.add(a);let l=Lv(),c=[{w:40,x:0,z:-18,ry:0},{w:30,x:-15,z:-6,ry:Math.PI/2},{w:30,x:15,z:-6,ry:-Math.PI/2}];for(let E of c){let I=new ye(new en(E.w,9),new Ye({map:l.texture,color:14212582}));I.position.set(E.x,4.2,E.z),I.rotation.y=E.ry,e.add(I)}this.crowdMeshes=Iv(l,this.crowdUniforms,c,this.crowdQuality),e.add(...this.crowdMeshes.parts);let h=new Xt({color:2764602}),u=new ye(new Lt(1.8,1.1,.06),new Xt({color:16777215,transparent:!0,opacity:.85}));u.position.set(0,3.45,-12.2),e.add(u);let f=new ye(new en(.62,.46),new Ye({color:14173230,wireframe:!1,transparent:!0,opacity:.55}));f.position.set(0,3.3,-12.16),e.add(f);let d=new ye(new aa(.4,.035,8,24),new Xt({color:15226158}));d.rotation.x=Math.PI/2,d.position.copy(He),e.add(d);let g=new ye(new oa(.4,.26,.5,12,3,!0),new Ye({color:16777215,wireframe:!0,transparent:!0,opacity:.7}));g.position.set(He.x,He.y-.26,He.z),e.add(g),this.net=g;let p=new ye(new Lt(.22,3.6,.22),h);p.position.set(0,1.8,-13.3),e.add(p);let m=new ye(new Lt(.16,.16,1.2),h);m.position.set(0,3.5,-12.75),e.add(m);let y=this.boardCanvas=document.createElement("canvas");y.width=2048,y.height=96;let _=this.boardTex=new wt(y);_.encoding=Ee,_.wrapS=$n,_.repeat.x=.5;let x=new Ye({map:_}),v=(E,I,W,k)=>{let O=new ye(new en(E,.85),x);O.position.set(I,.5,W),O.rotation.y=k,e.add(O)};v(15,0,-13.75,0),v(15,-7.75,-6.2,Math.PI/2),this.setBoards(["FULL-COURT PEEK"],"#ffffff","#0b1020");let M=60,R=new Qe;R.setAttribute("position",new Ke(new Float32Array(M*3),3)),this.fx=new zs(R,new Xi({size:.16,color:16777215,transparent:!0,opacity:0,depthWrite:!1})),this.fx.frustumCulled=!1,this.fx.layers.enable(Qs),this.fxV=new Float32Array(M*3),this.fxLife=0,e.add(this.fx);let P=new ye(new Lt(.6,.45,5),new Xt({color:923174}));P.position.set(10,.22,-7),e.add(P);let w=new ye(new Lt(.6,.035,5),new Xt({color:16734751}));w.position.set(10,.45,-7),e.add(w)}setBoards(e,t,n){let i=this.boardCanvas,s=i.getContext("2d");s.fillStyle=n,s.fillRect(0,0,i.width,i.height),s.fillStyle=t,s.font="900 58px system-ui,sans-serif",s.textBaseline="middle";let o=e.join("   \u25CF   ")+"   \u25CF   ",a=s.measureText(o).width,l=0;for(;l<i.width;)s.fillText(o,l,i.height/2+3),l+=a;if(this.boardTex.needsUpdate=!0,this.courtSponsorCanvas){let c=this.courtSponsorCanvas,h=c.getContext("2d"),u=e.join("   ");h.clearRect(0,0,c.width,c.height),h.fillStyle="rgba(255,255,255,0.85)",h.font="italic 900 76px system-ui,sans-serif",h.textAlign="center",h.textBaseline="middle";let f=(d,g,p,m=!1)=>{h.save(),h.translate((d+15)/30*c.width,(g+21)/30*c.height),h.rotate(p),m&&h.scale(1,-1),h.fillText(u,0,0,1404),h.restore()};f(-10,-2.5,Math.PI/2),f(8.1,-5.5,-Math.PI/2),f(0,3,0,!0),this.courtSponsorTexture.needsUpdate=!0}}burst(e){let t=this.fx.geometry.attributes.position,n=this.fxV;for(let s=0;s<t.count;s++){t.setXYZ(s,He.x,He.y-.1,He.z);let o=Math.random()*hn,a=1+Math.random()*2.6;n[s*3]=Math.cos(o)*a,n[s*3+1]=1.5+Math.random()*4,n[s*3+2]=Math.sin(o)*a}t.needsUpdate=!0,this.fx.material.color.set(e),this.fxLife=.9;let i=new he(e).getHex();this.usColor&&i===this.usColor.getHex()?this.crowdCheer("us",1):this.themColor&&i===this.themColor.getHex()&&this.crowdCheer("them",1)}addTeams(e,t,n,i){let s=(h,u,f)=>{let d=h?[3,8,23]:[4,7,11],g=new $i((h?t:e)[f],{height:1.95,ring:u,number:d[f]});return g.team=h,g.number=d[f],this.scene.add(g.root),this.actors.push(g),g};for(let h=0;h<3;h++)this.us.push(s(0,n,h)),this.them.push(s(1,i,h));let o=(h,u,f)=>{let d=document.createElement("canvas");d.width=128,d.height=128;let g=d.getContext("2d"),p="#"+new he(h).getHexString();g.fillStyle=p,g.strokeStyle=sr,g.lineWidth=6,g.lineJoin="round",g.beginPath(),g.moveTo(20,f?52:40),g.lineTo(108,f?52:40),g.lineTo(64,120),g.closePath(),g.fill(),g.stroke(),u&&(g.fillStyle=p,g.beginPath(),g.roundRect(8,4,112,44,14),g.fill(),g.stroke(),g.fillStyle="#fff",g.font="900 30px system-ui,sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillText(u,64,27));let m=new wt(d);m.encoding=Ee;let y=new _i(new ni({map:m,depthTest:!1,transparent:!0}));return y.renderOrder=9,y},a=document.createElement("canvas");a.width=256,a.height=96;let l=a.getContext("2d");l.fillStyle="#39d98a",l.strokeStyle=sr,l.lineWidth=7,l.beginPath(),l.roundRect(8,8,240,80,20),l.fill(),l.stroke(),l.fillStyle="#03200f",l.font="900 54px system-ui,sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText("OPEN!",128,49);let c=new wt(a);c.encoding=Ee;for(let h of this.us){let u=h.homeMark=o(n,"HOME",!0);u.position.y=h.height+.55,u.scale.setScalar(.7),h.root.add(u),h.openMark=new _i(new ni({map:c,depthTest:!1,transparent:!0})),h.openMark.renderOrder=10,h.openMark.position.y=h.height+1.45,h.openMark.scale.set(1.35,.52,1),h.openMark.visible=!1,h.root.add(h.openMark),h.openRing=new ye(new Wr(.58,.78,48),new Ye({color:3791242,transparent:!0,opacity:.8,side:Pt,depthWrite:!1})),h.openRing.rotation.x=-Math.PI/2,h.openRing.position.y=.045,h.openRing.renderOrder=3,h.openRing.visible=!1,h.root.add(h.openRing)}for(let h of this.them){let u=h.teamMark=o(i,"",!1);u.position.y=h.height+.4,u.scale.setScalar(.42),h.root.add(u)}this.coverPoses=this.us.map((h,u)=>{let f=wv(h,[4,7,11][u]);return f.icon=Mv(h,u===1?"sweat":"music"),f}),this.formation("us",0),this.ball.hold(this.us[1],!0)}setKeyart(e,t=!1){if(t=e&&t,!(this.keyartActive===e&&this.keyartFixed===t)){this.keyartActive=e,this.keyartFixed=t,Object.assign(this.coverPoseState,{weight:t?1:0,from:t?1:0,target:t?1:0,elapsed:0,duration:0}),this.events.length=0,this.playing=!1,this.offensePlay=null,this.star=null,this.peekK=0,this.setPeek(0),this.slow=0,this.ts=1,this.camMode=e?"keyart":"wide",this.pipRect=null,this.setOpenLane(-1);for(let n of this.actors)n.root.visible=!e||n.team===0,n.shadow&&(n.shadow.visible=!e),n.groundRing&&(n.groundRing.visible=!e),n.homeMark&&(n.homeMark.visible=!e),n.teamMark&&(n.teamMark.visible=!e),n.openMark&&(n.openMark.visible=!1),n.openRing&&(n.openRing.visible=!1);if(!e){this.ball.owner===this.us[1]&&this.ball.hold(this.us[1],!0),this.coverPoses.forEach(n=>{n.icon&&(n.icon.visible=!1)});return}this.us.forEach((n,i)=>{n.pos.fromArray(Ji[i]),n.mv=null,n.faceTo(null),n.yaw=n.tyaw=0,n.armsT=0,n.clearPassPose(),n.idle="ready",n.play(n.idle,{force:!0,fade:.1}),i===1&&n.setPassPose(null,"side",0)}),this.them.forEach(n=>{n.mv=null,n.faceTo(null)}),this.ball.attachToHand(this.us[1],this.coverBallOffset),this.dPos.copy(this.keyartCamera.pos),this.dAt.copy(this.keyartCamera.at),this.dFov=this.keyartCamera.fov,this.cam.position.copy(this.keyartCamera.pos),this.cam.lookAt(this.keyartCamera.at),this.cam.fov=this.keyartCamera.fov,this.cam.updateProjectionMatrix()}}applyCoverPair(e,t,n,i,s,o){if(!(!t||t.length<2)){for(let a=0;a<2;a++){let l=t[a],c=t[a+1];!l||!c||(l.getWorldPosition(o.current[a]),c.getWorldPosition(o.target[a]),o.current[a].sub(o.target[a]).negate().normalize(),n&&n[a]?o.current[a].fromArray(n[a]).normalize():o.current[a].applyAxisAngle(to,-e.yaw))}for(let a=0;a<2;a++){let l=t[a],c=t[a+1];!l||!c||!i||!i[a]||(o.target[a].fromArray(i[a]).normalize(),o.blend.setFromUnitVectors(o.current[a],o.target[a]),o.blendStep.identity().slerp(o.blend,1-s),o.current[a].applyQuaternion(o.blendStep).applyAxisAngle(to,e.yaw),Tn(l,c,o.current[a],1))}}}applyCoverPose(e,t){let n=e.actor,i=e.pose;this.applyCoverPair(n,e.torso,[i.torso[0]],[i.torso[1]],t,e);for(let s of["Left","Right"]){let o=i.arms[s];this.applyCoverPair(n,e.arms[s],o.sneak,o.innocent,t,e)}if(e.head&&(e.headOffset.copy(e.headInnocent).slerp(e.headSneak,t),e.head.quaternion.multiply(e.headOffset)),e.icon&&(e.icon.material.opacity=1-t,e.icon.visible=e.icon.material.opacity>.02),i.finger&&t>0){let s=e.fingers.find(o=>o.side===i.finger.side);if(s){e.direction.fromArray(i.finger.direction).normalize().applyAxisAngle(to,n.yaw);for(let o=0;o<2;o++){let a=s.ch[0][o],l=s.ch[0][o+1];Tn(a,l,e.direction,t)}}}}resize(e,t){this.renderer.setSize(e,t,!1),this.cam.aspect=e/t,this.W=e,this.H=t,this.post.resize(e,t),this.camZoom=Math.max(1,1.7/(e/t)),this.cam.updateProjectionMatrix()}setQuality(e){var t;this.crowdUniforms.idle.value=e==="low"?0:1,(t=this.crowdMeshes)==null||t.setQuality(e),this.post.setQuality(e)}crowdCheer(e,t=1){let n=e===0||e==="us"||e==="home"||e==="blue"?0:e===1||e==="them"||e==="rivals"||e==="orange"?1:-1,i=sn.clamp(Number(t)||0,0,1.5);return n<0||i<=0?!1:(this.crowdUniforms.team.value=n,this.crowdUniforms.strength.value=i,this.crowdCheerDuration=i<.6?.9:1.5,this.crowdCheerLife=this.crowdCheerDuration,this.crowdUniforms.cheer.value=1,!0)}updateCrowd(e){this.crowdUniforms.time.value+=e,!(this.crowdCheerLife<=0)&&(this.crowdCheerLife=Math.max(0,this.crowdCheerLife-e),this.crowdUniforms.cheer.value=this.crowdCheerLife/this.crowdCheerDuration,this.crowdCheerLife||(this.crowdUniforms.strength.value=0))}spots(e){return e?[[-5.4,-7.2],[0,-4.6],[5.4,-7.2]]:[[-4.3,-8.6],[0,-6.5],[4.3,-8.6]]}formation(e,t){let n=e==="us"?this.us:this.them,i=e==="us"?this.them:this.us,s=this.spots(!0),o=this.spots(!1);this.events.length=0,this.playing=!1,this.offensePlay=null,this.defenseTiming=null,this.setOpenLane(-1),this.camMode="wide",this.slow=0;for(let l=0;l<3;l++){let c=n[l],h=i[l];c.clearPassPose(),h.clearPassPose(),c.idle=l===1?"dribble":"ready",h.idle="ready",c.armsT=0,h.armsT=0,c.faceTo(He),h.faceTo(c.pos),t>0?(c.moveTo(s[l][0],s[l][1],t*(.75+.25*Math.random())),h.moveTo(o[l][0],o[l][1],t*(.75+.25*Math.random()),{then:()=>h.play("ready")})):(c.pos.set(s[l][0],0,s[l][1]),h.pos.set(o[l][0],0,o[l][1]),c.play(c.idle,{fade:0}),h.play(h.idle,{fade:0}))}let a=n[1];t>0&&this.ball.owner!==a?this.ball.fly(()=>a.handPos(this._v),Math.min(.7,t),1.2,()=>this.ball.hold(a,!0)):this.ball.hold(a,!0)}at(e,t){this.events.push({t:e,fn:t}),this.events.sort((n,i)=>n.t-i.t)}setOpenLane(e){this.openLane=e,this.us.forEach((t,n)=>{let i=n===e;t.openMark&&(t.openMark.visible=i),t.openRing&&(t.openRing.visible=i,t.openRing.scale.setScalar(1),t.openRing.material.opacity=.8)})}laneAtScreen(e,t){if(!this.us.length)return-1;let n=this.renderer.domElement.getBoundingClientRect(),i=new S,s=Math.max(54,n.width*.055),o=-1,a=s;return this.cam.updateMatrixWorld(!0),this.us.forEach((l,c)=>{l.root.getWorldPosition(i),i.y+=l.height*.55,i.project(this.cam);let h=n.left+(i.x+1)*n.width/2,u=n.top+(1-i.y)*n.height/2,f=Math.hypot(e-h,t-u);i.z>=-1&&i.z<=1&&f<a&&(a=f,o=c)}),o}runOffense(e,t,n,i=!1){this.events.length=0,this.playT=0,this.playing=!0,this.offensePlay=null,this.setOpenLane(-1),this.camMode="follow",this.slow=0;for(let h of this.actors)h.clearPassPose();let s=ad(e,t);this.openStart=s.start,this.openEnd=s.end;let o=this.offensePlay={plannedLane:e,openLane:t,window:s,on:n,three:i,stage:"pass",passRequested:!1},a=this.us[t],l=this.them[t],c=Ri[t];this.us.forEach((h,u)=>{h.idle=u===1?"dribble":"ready",h.faceTo(He),u!==1&&h.play("ready")}),this.them.forEach((h,u)=>{h.idle="ready",h.faceTo(this.us[u].pos)}),this.ball.hold(this.us[1],!0),this.at(.2,()=>{this.us.forEach((h,u)=>{u!==1&&u!==e&&h.moveTo(u===1?-2.4:Ri[u]*1.2,u===1?-5.6:-9,1.1,{face:He})}),this.them.forEach((h,u)=>{u!==t&&h.slideTo(this.us[u].pos.x*.9,this.us[u].pos.z-.4,.75,this.us[u].pos)})}),e===t&&e!==1&&this.at(.32,()=>a.moveTo(c*.88,-8.7,.55,{face:He})),this.at(s.start,()=>{o.passRequested||(this.setOpenLane(t),e!==t&&t!==1&&a.moveTo(c*.88,-8.7,.5,{face:He}),l.slideTo(c*1.45,-7.5,.48,a.pos),n("open",t))}),this.at(s.end,()=>{this.setOpenLane(-1),o.passRequested||n("closed",t)}),this.at(1.8,()=>{o.passRequested||this.passOffense(e,1.8)})}passOffense(e,t=this.playT){let n=this.offensePlay;if(!n||n.passRequested||n.stage!=="pass"||e<0||e>2)return!1;n.passRequested=!0,n.stage="travel",this.setOpenLane(-1);let{on:i,three:s,openLane:o,window:a}=n,l=ld(e,o,t,a);if(i("pass",e),!l)return this.runPlay("us",e,!1,(p,m)=>{this.offensePlay=null,this.setOpenLane(-1),i(p,m)},s,"block"),!0;let c=this.us[1],h=this.us[e],u=this.ball,f=this._v,d=this.playT,g=()=>{this.offensePlay===n&&(h.setPassExtension(.38),u.hold(h,!1),n.stage="shoot",i("catch",e),this.at(this.playT+.16,()=>h.clearPassPose()))};return e===1?(this.at(d+.12,g),!0):(this.at(d+.02,()=>{c.faceTo(h.pos),h.faceTo(c.pos),c.setPassPose(h,"pass"),h.setPassPose(c,"receive",1),u.gather(c,.06),this.at(this.playT+.055,()=>c.setPassExtension(1)),this.at(this.playT+.14,()=>{c.setPassExtension(1),c.applyPassPose(),u.pos.copy(c.passBallPos(f)),u.fly(()=>h.passPose?h.passBallPos(f):h.handPos(f),.38,.55,g)}),this.at(this.playT+.26,()=>c.clearPassPose())}),!0)}shootOffense(e,t,n,i=!1){let s=this.offensePlay;if(!s||s.stage!=="shoot")return!1;s.stage="shot",this.setOpenLane(-1);let o=this.us[e],a=this.them[e],l=this.ball,c=Ri[e],h=e!==1,u=new S(He.x,He.y+.3,He.z),f=new S(He.x+(c>=0?.75:-.75),He.y+.05,He.z+.35),d=this.playT,g=i?.8:.68;return this.at(d+.06,()=>{o.clearPassPose(),o.faceTo(He),o.play(h?"jump":"runjump",{once:!0,fade:.08,ts:1.2}),o.armsT=1,i?o.moveTo(c*.95,-7.5,.34,{face:He}):o.moveTo(c*.32,-10,.34,{face:He}),this.camMode="shot",this.slow=.18,l.hold(o,!1)}),this.at(d+.34,()=>{o.armsT=0,l.fly(t?u:f,g,i?2.2:1.15,()=>{t?(l.free(0,-2.5,0),this.netKick=1,this.burst(this.usColor),n("score")):(l.free(h?c*2.2:.8,3.2,2.4),this.shake=.18,n("stop","miss"))})}),this.at(d+.34+g+.24,()=>{(t?this.us:this.them).forEach(p=>{p.armsT=0,p.play(t?"cheer":"defeated",{once:!0})}),(t?this.them:this.us).forEach(p=>{p.armsT=0,p.play(t?"defeated":"ready",{once:!0})}),this.celebrate(t?o:a),this.offensePlay=null}),!0}runPlay(e,t,n,i,s,o,a=!1){let l=e==="us"?this.us:this.them,c=e==="us"?this.them:this.us,h=this.ball,u=l[t],f=l[1],d=c[t],g=Ri[t],p=this._v,m=g>0?1:g<0?-1:Math.random()<.5?1:-1,y=Math.random();this.events.length=0,this.playT=0,this.playing=!0,this.defenseTiming=null,this.camMode="follow";for(let B of this.actors)B.clearPassPose();let _=t!==1,x=s?"three":_?y<.38?"drive":y<.68?"pullup":"cut":y<.5?"drive":"pullup",v=a&&e==="them"&&!n&&!s,M=n||v?"":o||(x==="drive"?_&&Math.random()<.4?"steal":"block":x==="cut"?Math.random()<.6?"steal":"block":Math.random()<.5?"block":"miss"),R=new S(He.x,He.y+.3,He.z),P=B=>{B.look=null,B.armsT=0,B.clearPassPose(),B.play("cheer",{once:!0})},w=B=>{B.look=null,B.armsT=0,B.clearPassPose(),B.play("defeated",{once:!0,ts:1.6})},E=(B,U)=>this.at(B,()=>{(U?l:c).forEach(P),(U?c:l).forEach(w),this.celebrate(U?u:d)}),I=(B,U,F,X,Z,oe,G=!1)=>this.at(B,()=>{U.idle="ready",U.mv||U.play("ready"),U.faceTo(F.pos),F.faceTo(U.pos),U.setPassPose(F,"pass"),F.setPassPose(G?h.pos:U,G?"reach":"receive",1),h.gather(U,.06);let $=this.playT,ie=.14;this.at($+.055,()=>U.setPassExtension(1)),this.at($+ie,()=>{U.passPose&&(U.passPose.extension=1,U.setPassExtension(1),U.applyPassPose()),h.pos.copy(U.passBallPos(p)),h.fly(()=>F.passPose&&F.passPose.kind==="receive"?F.passBallPos(p):F.handPos(p),Math.max(.08,X-ie),Z,()=>{let L=F.armsT>.3||F.curName==="jump"||F.curName==="runjump";!G&&!L&&(F.passPose?F.setPassExtension(.38):F.setPassPose(U,"receive",.38),this.at(this.playT+.16,()=>{F.clearPassPose(),!oe&&h.owner===F&&h.hold(F,!0)})),oe?oe():h.hold(F,L||G)})}),this.at($+.25,()=>U.clearPassPose()),i("pass")}),W=(B,U,F)=>{this.at(B,()=>{this.camMode="shot",this.slow=U>.5?.45:.25}),this.at(B,()=>h.fly(R.clone(),U,F,()=>{h.free(0,-2.5,0),this.netKick=1,this.burst(e==="us"?this.usColor:this.themColor),i("score")})),E(B+U+.45,!0)},k=(B,U)=>{this.at(B-.12,()=>{this.camMode="shot",this.slow=.4}),this.at(B,()=>h.fly(U,.1,.05,()=>{h.free(m*(_?5.5:4),3.5,5),this.shake=.25,i("stop","block")})),E(B+.6,!1)},O=B=>{this.at(B,()=>{d.clearPassPose(),h.hold(d,!0),d.idle="dribble",d.play("dribble"),this.shake=.15,i("stop","steal")}),E(B+.55,!1)},D=(B,U)=>this.at(B,()=>{this.camMode="shot",this.slow=.4,this.defenseTiming={resolve:F=>{this.defenseTiming=null,U(F)}},i("block-window")});for(let B=0;B<3;B++)if(B!==t){let U=l[B],F=B===1?-m*2.4:Ri[B]*1.2,X=B===1?-5.6:-9;this.at(.3,()=>{x==="cut"&&B===1||U.moveTo(F,X,1.3,{face:He}),c[B].slideTo(F*.82,X-1.5,1.4,U.pos)})}let H=B=>{let U=_?1:m>0?0:2;this.at(B,()=>d.slideTo(_?g*-.2:Ri[U]*.8,_?-6.6:-8.2,1,l[U].pos))};if(x==="drive"||x==="cut"){let B=[g*.3,-10],U;if(x==="drive"){let X=_?.5:.15;if(_&&M==="steal"&&!v){this.at(0,()=>d.moveTo((u.pos.x+f.pos.x)/2,(u.pos.z+f.pos.z)/2,.4,{face:f.pos})),I(.12,f,d,.33,.3,()=>{},!0),O(.45);return}_&&I(.05,f,u,.4,.5),this.at(X,()=>{u.idle="ready",u.moveTo(B[0],B[1],1.2,{then:()=>{}})}),U=X+1.08}else{if(this.at(.1,()=>{u.idle="ready",u.moveTo(B[0],B[1],1.05,{then:()=>{}})}),M==="steal"&&!v){this.at(.25,()=>d.moveTo(g*.45,-8.2,.7,{face:f.pos})),I(.75,f,d,.45,1.3,()=>{},!0),O(1.2);return}I(.72,f,u,.45,1.4,()=>h.hold(u,!1)),U=1.08}let F=U+.4;this.at(U,()=>{u.clearPassPose(),u.play("runjump",{once:!0,fade:.08}),h.owner===u&&h.hold(u,!1),u.faceTo(He),u.armsT=1}),this.at(F+.25,()=>{u.armsT=0}),v?(this.at(.12,()=>d.moveTo(g*.22,-10.9,U-.3,{face:u.pos,then:()=>{}})),D(F,X=>this.finishTimedDefense(X,x,u,d,h,m,_,i,E))):n?(H(.12),W(F,.3,.45)):(this.at(.12,()=>d.moveTo(g*.22,-10.9,U-.3,{face:u.pos,then:()=>{}})),this.at(F-.8,()=>{d.play("jump",{once:!0,fade:.1,ts:1.25}),d.armsT=1}),k(F,new S(g*.26,2.9,-10.45)))}else{let B=_?.5:.15,U=x==="three",F=U?[u.pos.x,u.pos.z]:[g*.62,_?-8.9:-7.6];_&&I(.05,f,u,.4,.5),U||this.at(B,()=>{u.idle="ready",u.moveTo(F[0],F[1],.65,{then:()=>{}})});let X=U?B+.05:B+.6,Z=X+.6,oe=U?.95:.75,G=U?2.6:1.7;this.at(X,()=>{u.clearPassPose(),u.play("jump",{once:!0,fade:.08,ts:1.35}),h.hold(u,!1),u.faceTo(He),u.armsT=1}),this.at(Z+.3,()=>{u.armsT=0});let $=F[0]*.86,ie=F[1]-1;v?(this.at(.1,()=>d.moveTo($,ie,X-.05,{face:u.pos,then:()=>{}})),D(Z,L=>this.finishTimedDefense(L,x,u,d,h,m,_,i,E,{dur:oe,arc:G}))):n?(H(.12),W(Z,oe,G)):M==="block"?(this.at(.1,()=>d.moveTo($,ie,X-.05,{face:u.pos,then:()=>{}})),this.at(Z-.62,()=>{d.play("jump",{once:!0,fade:.1,ts:1.35}),d.armsT=1}),k(Z+.06,new S($,3,ie))):(this.at(.1,()=>d.moveTo($,ie,X,{face:u.pos,then:()=>{d.play("ready"),d.armsT=1}})),this.at(Z,()=>{this.camMode="shot",this.slow=.45}),this.at(Z,()=>h.fly(new S(He.x+m*.4,He.y+.12,He.z+.3),oe,G,()=>{h.free(m*3.2,4.2,3.6),this.netKick=.4,i("stop","miss")})),E(Z+oe+.5,!1))}}finishTimedDefense(e,t,n,i,s,o,a,l,c,h={}){let u=this.playT;if(e==="stuffed"){this.at(u,()=>{i.clearPassPose(),i.play("run",{once:!0,fade:.08}),i.moveTo(Ri[1],-11.2,.65,{face:He}),s.hold(i,!0),this.shake=.25,l("stop","stuffed")}),c(u+.65,!1);return}if(e==="foul"){this.at(u,()=>{n.armsT=0,i.armsT=0,s.free(0,2.5,0),this.shake=.18,l("foul")}),c(u+.55,!0);return}let f=t==="drive"?a&&Math.random()<.4?"steal":"block":t==="cut"?Math.random()<.6?"steal":"block":Math.random()<.5?"block":"miss";if(f==="steal")this.at(u,()=>{i.clearPassPose(),s.hold(i,!0),i.idle="dribble",i.play("dribble"),this.shake=.15,l("stop","steal")}),c(u+.55,!1);else if(f==="block")this.at(u,()=>{i.play("jump",{once:!0,fade:.08}),i.armsT=1,s.free(o*(a?5.5:4),3.5,5),this.shake=.25,l("stop","block")}),c(u+.6,!1);else{let{dur:d=.75,arc:g=1.7,spot:p=[Ri[1],-8.9]}=h,m=new S(He.x+(o>0?.75:-.75),He.y+.05,He.z+.35);this.at(u,()=>{this.camMode="shot",s.fly(m,d,g,()=>{s.free(o*3.2,4.2,3.6),this.netKick=.4,l("stop","miss")})}),c(u+d+.5,!1)}}resolveDefenseTiming(e){return this.defenseTiming?(this.defenseTiming.resolve(e),!0):!1}celebrate(e){let t=e.pos,n=this.camBase.pos;this.camMode="celebrate",this.star=e,this.celA=Math.atan2(n.x-t.x,n.z-t.z)+(Math.random()<.5?-.5:.5),e.tyaw=Math.atan2(n.x-t.x,n.z-t.z),this.dPos.set(t.x+Math.sin(this.celA)*3.9,1.5,t.z+Math.cos(this.celA)*3.9),this.dAt.set(t.x,1.3,t.z),this.dFov=38}setPeek(e){this.peekK=e}update(e,t=e,n="away"){var _;if(this.playing)for(this.defenseTiming||(this.playT+=e);this.events.length&&this.events[0].t<=this.playT;)this.events.shift().fn();let i=this.keyartActive&&!this.playing,s=fd(this.coverPoseState,n,t,i,this.keyartFixed);i||this.coverPoses.forEach(x=>{x.icon&&(x.icon.visible=!1)});for(let x of this.actors)x.update(e),i&&x.team===0&&this.applyCoverPose(this.coverPoses[x.number===4?0:x.number===7?1:2],s);if(this.openLane>=0){let x=(_=this.us[this.openLane])==null?void 0:_.openRing;if(x){let v=(Math.sin(this.playT*8)+1)/2;x.scale.setScalar(.92+v*.2),x.material.opacity=.55+v*.4}}if(this.ball.update(e),this.netKick>0&&(this.netKick=Math.max(0,this.netKick-e*2.5),this.net.scale.set(1-this.netKick*.25,1+this.netKick*.5,1-this.netKick*.25)),this.boardTex.offset.x=(this.boardTex.offset.x+t*.03)%1,this.updateCrowd(t),this.fxLife>0){this.fxLife-=e;let x=this.fx.geometry.attributes.position,v=this.fxV;for(let M=0;M<x.count;M++)v[M*3+1]-=9*e,x.setXYZ(M,x.getX(M)+v[M*3]*e,x.getY(M)+v[M*3+1]*e,x.getZ(M)+v[M*3+2]*e);x.needsUpdate=!0,this.fx.material.opacity=Math.max(0,Math.min(1,this.fxLife*2))}this.slow>0&&(this.slow-=t),this.ts=this.slow>0?.4:1,this.camT+=t;let o=this.camBase,a=this.camPeek,l=this.camZoom||1,c=this.cam,h=this.ball.pos,u=this.camMode,f=this._wp,d=this._wa,g=o.fov,p=3.5;if(u==="keyart")f.copy(this.keyartCamera.pos),d.copy(this.keyartCamera.at),g=this.keyartCamera.fov,p=2.5;else if(u==="celebrate"&&this.star){let x=this.star.pos;this.celA+=t*.35,f.set(x.x+Math.sin(this.celA)*3.9,1.5,x.z+Math.cos(this.celA)*3.9),d.set(x.x,1.3,x.z),g=38,p=6}else if(f.set(o.pos.x+Math.sin(this.camT*.5)*.35,o.pos.y*l,o.pos.z+(l-1)*9),d.copy(o.at),u==="follow"||u==="shot"){let x=sn.clamp((-h.z-4)/8,0,1);f.x+=h.x*.4,f.y-=.9*x,f.z-=2.4*x,d.set(h.x*.65+.3,1.2+h.y*.25,sn.lerp(o.at.z,h.z,.6)),g=u==="shot"?36:o.fov-2*x,p=u==="shot"?5:4}else d.x+=h.x*.15;let m=1-Math.exp(-t*p);this.dPos.lerp(f,m),this.dAt.lerp(d,m),this.dFov+=(g-this.dFov)*m;let y=bd(this.peekK);c.position.copy(this.dPos).lerp(a.pos,y),this._at.lerpVectors(this.dAt,a.at,y),this.shake>0&&(this.shake=Math.max(0,this.shake-t),c.position.x+=(Math.random()-.5)*this.shake*.5,c.position.y+=(Math.random()-.5)*this.shake*.5),c.lookAt(this._at),c.fov=this.dFov+(a.fov-this.dFov)*y,c.updateProjectionMatrix()}render(){let e=this.renderer,t=this.pipRect;e.setScissorTest(!1),e.setViewport(0,0,this.W,this.H),this.post.render(this.pipCam,t)}};var no=(r,e)=>r+Math.random()*(e-r),Na=new S(7.9,0,-7),Da=Math.atan2(-7.5,3.5),Sh=Math.PI/2,rr=new S(0,1,0),Sd=new S,Th={up:new S(-.35,-.8,.45),fore:new S(.12,.3,.95),n:new S(0,.5,-.87)},Eh={up:new S(-.45,-.82,-.32),fore:new S(-.18,.05,-.98),n:new S(-.72,.22,-.66)},Ah=.8;function Rh(r,e=128){let t=document.createElement("canvas");t.width=t.height=e,r(t.getContext("2d"),e);let n=new wt(t);n.encoding=Ee;let i=new _i(new ni({map:n,depthTest:!1}));return i.renderOrder=10,i}var Oa=class{constructor(e,t,n){this.world=e;let i=this.actor=new $i(t,{height:2.4,idle:"direct"});i.pos.copy(Na),i.yaw=i.tyaw=Da,e.scene.add(i.root);let s=_=>i.model.getObjectByName(t.R.bones[_].name);this.arm=s("RightArm"),this.fore=s("RightForeArm"),this.hand=s("RightHand"),this.handRig=i.hands.find(_=>_.side==="Right"),this.handRest=this.hand.quaternion.clone(),this.armRest=this.arm.quaternion.clone(),this.foreRest=this.fore.quaternion.clone();let o=document.createElement("canvas");o.width=128,o.height=160;let a=o.getContext("2d");a.fillStyle="#f6efdc",a.fillRect(0,0,128,160),a.strokeStyle="rgba(48,64,94,.35)",a.lineWidth=3,a.strokeRect(14,18,100,124),a.beginPath(),a.arc(64,30,26,0,Math.PI),a.stroke(),a.fillStyle="#d6332a",a.font="900 104px system-ui,sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText("?",64,92);let l=new wt(o);l.encoding=Ee;let c=new Xt({color:9067051}),h=new Xt({color:6044444}),u=this.board=new ye(new Lt(.62,Ah,.035),[h,h,h,h,new Ye({map:l}),c]);this.glow=new Ut,this.glow.visible=!1,this.glowMaterial=new Ye({color:3791242,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1});let f=.66,d=Ah+.04,g=.009,p=.012,m=[[f,g,p,0,d*.5],[f,g,p,0,-d*.5],[g,d,p,-f*.5,0],[g,d,p,f*.5,0]];for(let[_,x,v,M,R]of m){let P=new ye(new Lt(_,x,v),this.glowMaterial);P.position.set(M,R,-.024),P.layers.enable(Qs),this.glow.add(P)}u.add(this.glow),i.root.add(u),this.bk=0,this.qa=new Ce,this.qb=new Ce;let y=new _e;this.qa.setFromRotationMatrix(y.lookAt(Th.n,Sd,rr)),this.qb.setFromRotationMatrix(y.lookAt(Eh.n,Sd,rr)),this.cone=new ye(new Yi(9,24,-Math.PI/2-.42,.84),new Ye({color:16731486,transparent:!0,opacity:.25,depthWrite:!1})),this.cone.rotation.x=-Math.PI/2,this.cone.position.y=.03,i.root.add(this.cone),this.mark=Rh((_,x)=>{_.fillStyle="#ffd23a",_.beginPath(),_.arc(x/2,x/2,x*.46,0,7),_.fill(),_.fillStyle="#231a00",_.font=`900 ${x*.8}px system-ui,sans-serif`,_.textAlign="center",_.fillText("!",x/2,x*.78)}),this.eye=Rh((_,x)=>{_.fillStyle="#39d98a",_.beginPath(),_.arc(x/2,x/2,x*.46,0,7),_.fill(),_.fillStyle="#fff",_.beginPath(),_.ellipse(x/2,x/2,x*.32,x*.2,0,0,7),_.fill(),_.fillStyle="#03200f",_.beginPath(),_.arc(x/2,x/2,x*.13,0,7),_.fill()});for(let _ of[this.mark,this.eye])_.position.set(0,3.15,0),_.scale.setScalar(.01),i.root.add(_);this.subs=n.map((_,x)=>{let v=new $i(_,{height:1.85,idle:"clap"});return v.pos.set(9.6,0,-8.7+x*3.4),v.yaw=v.tyaw=-Math.PI/2,e.scene.add(v.root),v}),this._a=new S,this._b=new S,this._d=new S,this._handAnchor=new S,this._fingerCenter=new S,this._q=new Ce,this._w=new Ce,this._p=new Ce,this.reset()}reset(){this.state="watch",this.t=no(2.5,3.5),this.feints=0,this.actor.play("direct",{force:!0})}setKeyart(e,t=!1){if(this.keyart=e,this.keyartFixed=e&&t,this.keyartT=0,e){this.state=this.keyartFixed?"away":"watch",this.actor.pos.fromArray(dd),this.actor.mv=null,this.actor.faceTo(null);let n=Ji.reduce((s,o)=>s+o[0],0)/Ji.length,i=Ji.reduce((s,o)=>s+o[2],0)/Ji.length;this.keyartYaw=Math.atan2(n-this.actor.pos.x,i-this.actor.pos.z),this.actor.yaw=this.actor.tyaw=this.keyartYaw,this.actor.root.visible=!0,this.cone.visible=!1,this.subs.forEach(s=>{s.root.visible=!1}),this.actor.play("direct",{force:!0})}else this.actor.pos.copy(Na),this.actor.mv=null,this.actor.faceTo(null),this.actor.yaw=this.actor.tyaw=Da,this.actor.root.visible=!0,this.cone.visible=!0,this.subs.forEach(n=>{n.root.visible=!0}),this.reset()}get away(){return this.state!=="watch"}get sus(){return this.state==="sus"}glare(e){this.state="watch",this.t=e,this.actor.play("direct",{force:!0})}aim(e,t,n){e.getWorldPosition(this._a),t.getWorldPosition(this._b),this._q.setFromUnitVectors(this._b.sub(this._a).normalize(),n),e.getWorldQuaternion(this._w).premultiply(this._q),e.parent.getWorldQuaternion(this._p).invert(),e.quaternion.copy(this._p.multiply(this._w)),e.updateMatrixWorld(!0)}update(e,t){var g;let n=this.actor,i=null;if(this.keyart)if(this.keyartFixed)this.state="away";else{this.keyartT+=e;let p=this.keyartT%5.2,m=p>=1.15&&p<3.55;this.state=p>=2.1&&p<2.8?"sus":m?"away":"watch"}else this.t-=e,this.t<=0&&(this.state==="watch"?(this.state="away",this.t=no(1.3,3.4)*(1-.25*t),n.play(Math.random()<.5?"talk":"argue",{fade:.3}),n.cur.time=no(0,6),i="turn"):this.state==="away"?(this.state="sus",this.t=.5-.14*t,i="tell"):this.state==="sus"&&(this.feints<2&&Math.random()<.22+.25*t?(this.feints++,this.state="away",this.t=no(1,2.2)):(this.feints=0,this.state="watch",this.t=no(2.4,4.4),n.play("direct",{fade:.2}),i="back")));let s=this.state,o=performance.now();n.tyaw=this.keyart?this.keyartYaw+(s==="watch"?0:Math.PI):s==="watch"?Da:s==="sus"?Sh+(Da-Sh)*.3:Sh,this.bk+=((s==="watch"?0:1)-this.bk)*Math.min(1,e*8),n.update(e);for(let p of this.subs)p.update(e);let a=this.bk,l=this._d;if(this.arm.quaternion.copy(this.armRest),this.fore.quaternion.copy(this.foreRest),this.hand.quaternion.copy(this.handRest),n.root.updateMatrixWorld(!0),this.aim(this.arm,this.fore,l.copy(Th.up).lerp(Eh.up,a).normalize().applyAxisAngle(rr,n.yaw)),this.aim(this.fore,this.hand,l.copy(Th.fore).lerp(Eh.fore,a).normalize().applyAxisAngle(rr,n.yaw)),this.hand.quaternion.copy(this.handRest),this.hand.updateMatrixWorld(!0),n.curlFingers(1.5),this.board.quaternion.copy(this.qa).slerp(this.qb,a),this.hand.getWorldPosition(this._handAnchor),n.root.worldToLocal(this._handAnchor),(g=this.handRig)!=null&&g.ch.length){this._fingerCenter.set(0,0,0);for(let p of this.handRig.ch)p[0].getWorldPosition(this._b),n.root.worldToLocal(this._b),this._fingerCenter.add(this._b);this._fingerCenter.multiplyScalar(1/this.handRig.ch.length),this._handAnchor.lerp(this._fingerCenter,.55)}let c=this._a.set(0,1,0).applyQuaternion(this.board.quaternion),h=this._b.set(0,0,1).applyQuaternion(this.board.quaternion);this.board.position.copy(this._handAnchor).addScaledVector(c,Ah*.5*(1-2*a)).addScaledVector(h,.04);let u=this.cone.material,f=.5+.5*Math.sin(o/90);s==="watch"?(u.color.setHex(16731486),u.opacity=.26):s==="sus"?(u.color.setHex(16765498),u.opacity=.25+.3*f):(u.color.setHex(3791242),u.opacity=.12),this.glow.visible=s==="away",this.glowMaterial.opacity=.55+.35*Math.sin(o/160),this.glowMaterial.color.setHex(3791242);let d=(p,m)=>{let y=p.scale.x+(m-p.scale.x)*Math.min(1,e*14);p.scale.setScalar(y),p.visible=y>.05};return d(this.mark,s==="sus"?.9+f*.12:.01),d(this.eye,!this.keyart&&s==="away"?.8+.08*Math.sin(o/200):.01),i}},Fa=class{constructor(e,t){let n=this.actor=new $i(t,{height:2.35,idle:"direct"});n.pos.set(-6.4,0,-4.9),this.home=Math.atan2(6.4,-2.2),n.yaw=n.tyaw=this.home,e.scene.add(n.root);let i=o=>n.model.getObjectByName(t.R.bones[o].name);this.arm=i("RightArm"),this.fore=i("RightForeArm"),this.hand=i("RightHand"),this.k=0,this.busy=0;let s=Rh((o,a)=>{o.fillStyle="#fff",o.beginPath(),o.roundRect(a*.08,a*.3,a*.84,a*.4,a*.12),o.fill(),o.fillStyle="#0b1020",o.font=`900 ${a*.3}px system-ui,sans-serif`,o.textAlign="center",o.fillText("YOU",a/2,a*.61)});s.position.set(0,3,0),s.scale.setScalar(.95),n.root.add(s),this._d=new S}react(e,t){this.actor.play(e,{once:!0,ts:e==="defeated"?1.6:1}),this.busy=t}update(e,t){let n=this.actor;this.busy>0&&(this.busy-=e,this.busy<=0&&n.play("direct",{force:!0})),n.tyaw=t?Math.atan2(Na.x-n.pos.x,Na.z-n.pos.z):this.home,this.k+=((t?1:0)-this.k)*Math.min(1,e*10),n.update(e),this.k>.02&&(n.root.updateMatrixWorld(!0),Tn(this.arm,this.fore,this._d.set(-.3,.35,.88).normalize().applyAxisAngle(rr,n.yaw),this.k),Tn(this.fore,this.hand,this._d.set(.62,.72,-.3).normalize().applyAxisAngle(rr,n.yaw),this.k))}};var Te=r=>document.getElementById(r),Td=["LEFT","MIDDLE","RIGHT"],Ed="fcp_leaderboard_v1",q={music:Te("music"),sound:Te("sound"),pause:Te("pause"),pauseOverlay:Te("pauseOverlay"),resume:Te("resume"),pauseMusic:Te("pauseMusic"),pauseSound:Te("pauseSound"),pauseQuit:Te("pauseQuit"),hud:Te("hud"),sUs:Te("sUs"),sThem:Te("sThem"),clock:Te("clock"),techs:[...Te("techs").children],call:Te("call"),callT:Te("callT"),callS:Te("callS"),bar:Te("bar").firstElementChild,cards:Te("cards"),card:[...document.querySelectorAll(".card[data-lane]")],pw:Te("pw"),pwT:Te("pwT"),pwN:Te("pwN"),pwS:Te("pwS"),pct:[...document.querySelectorAll(".card .pct")],scout:Te("scout"),peek:Te("peek"),pop:Te("pop"),clip:Te("clip"),clipC:Te("clipC"),vig:Te("vig"),pip:Te("pip"),pipT:Te("pipT"),timing:Te("timing"),timingNeedle:Te("timingNeedle"),timingLabels:[...document.querySelectorAll("#timing span")],attract:Te("attract"),start:Te("start"),loading:Te("loading"),progress:Te("loadProgress"),lbMini:Te("lbMini"),over:Te("over"),ovT:Te("ovT"),ovS:Te("ovS"),ovR:Te("ovR"),ovK:Te("ovK"),nmUs:Te("nmUs"),nmThem:Te("nmThem"),demoTag:Te("demoTag"),entry:Te("entry"),name:[...Te("name").children],lbFull:Te("lbFull"),again:Te("again")};function Ch(r){q.start.textContent=r?"Warming up\u2026":"PRESS SPACE TO START"}function io(r,e,t="Loading\u2026"){q.progress.max=e,q.progress.value=r,q.loading.textContent=`${t} ${r}/${e}`}function ka(r){q.music.textContent=r?"\u266A OFF":"\u266A ON",q.music.setAttribute("aria-pressed",String(!r)),q.music.setAttribute("aria-label",r?"Turn music on":"Turn music off"),q.pauseMusic.textContent=r?"MUSIC OFF":"MUSIC ON",q.pauseMusic.setAttribute("aria-pressed",String(!r))}function Ph(r){q.sound.textContent=r?"\u{1F507} OFF":"\u{1F50A} ON",q.sound.setAttribute("aria-pressed",String(!r)),q.sound.setAttribute("aria-label",r?"Turn sound effects on":"Turn sound effects off"),q.pauseSound.textContent=r?"SOUND OFF":"SOUND ON",q.pauseSound.setAttribute("aria-pressed",String(!r))}function so(r){q.pause.hidden=!r}function Lh(r){q.pauseOverlay.hidden=!r,q.pause.setAttribute("aria-pressed",String(r)),q.hud.inert=r,r?q.resume.focus():q.hud.hidden||q.pause.focus()}function Ci(r,e,t){if(q.sUs.textContent=r,q.sThem.textContent=e,t){let n=t==="us"?q.sUs:q.sThem;n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")}}function Ih(r){let e=Math.max(0,Math.ceil(r));q.clock.textContent=Math.floor(e/60)+":"+String(e%60).padStart(2,"0"),q.clock.classList.toggle("low",e<=15)}function Dh(r){q.techs.forEach((e,t)=>e.classList.toggle("on",t<r))}function ro(r,e,t){q.call.classList.toggle("def",r==="def"),q.call.classList.toggle("three",!!t),q.cards.className=r+(e==="play"?" locked":""),un(null),q.callT.textContent=(r==="off"?"YOUR BALL":"DEFENSE")+(t?r==="off"?" \xB7 3-POINTER":" \xB7 DOUBLE TEAM":""),q.callS.textContent=r==="off"?"Attack the lane they left OPEN":"Guard the lane they will ATTACK"}function un(r,e=-1){let t=r==="pass"||r==="travel",n=r==="shoot",i=r==="block"||r==="blocked";q.cards.classList.toggle("passing",t),q.cards.classList.toggle("shooting",n),q.cards.classList.toggle("blocking",i),(r==="pass"||r==="shoot"||r==="block")&&q.cards.classList.remove("locked"),(r==="travel"||r==="shot"||r==="blocked")&&q.cards.classList.add("locked"),q.card.forEach((s,o)=>{s.querySelector("span").textContent=t?"PASS":n?"SHOOT":i?"BLOCK":Td[o],s.classList.toggle("open",r==="pass"&&o===e)})}function si(r,e,t=!1){q.timing.hidden=!e;let n=t?["FOUL","CONTEST","STUFF","CONTEST","FOUL"]:["NO GOOD","GOOD","PERFECT","GOOD","NO GOOD"];q.timingLabels.forEach((i,s)=>{i.textContent!==n[s]&&(i.textContent=n[s])}),e&&(q.timingNeedle.style.left=Math.max(0,Math.min(1,r))*100+"%")}function Ad(r){q.bar.style.transform=`scaleX(${Math.max(0,Math.min(1,r))})`}function Rd(r,e,t){q.card.forEach((n,i)=>{n.classList.toggle("sel",i===r),n.classList.toggle("intel",i===e),n.classList.toggle("no",!!(t&&t[i])&&i!==r)})}function Cd(r,e,t,n=!0){q.peek.className=(r==="away"?"safe":r==="sus"?"sus":"")+(e?" held":"")+(t?" lock":""),q.peek.lastElementChild.textContent=t?"ref is watching you":r==="away"?"coast is clear!":r==="sus"?"LET GO!":"he's watching",q.vig.className=e&&r==="sus"?"sus":"",q.pip.className=r==="away"?"safe":r==="sus"?"sus":"",q.pipT.textContent=r==="away"?n?"BACK TURNED \u2014 PEEK NOW!":"BACK TURNED":r==="sus"?"TURNING BACK!":"WATCHING YOU"}function Vt(r,e,t){if(q.pop.innerHTML="",q.pop.append(r),e){let n=document.createElement("small");n.textContent=e,q.pop.append(n)}q.pop.style.color=t||"#fff",q.pop.classList.remove("show"),q.pop.offsetWidth,q.pop.classList.add("show")}function Pd(){q.pop.textContent.startsWith("PEEK NOW!")&&(q.pop.classList.remove("show"),q.pop.textContent="")}function Ld(){var t,n;let r=((t=q.pop.firstChild)==null?void 0:t.textContent)||"",e=((n=q.pop.querySelector("small"))==null?void 0:n.textContent)||"";r!=="BLOCKED!"||e!=="they were waiting there"||(q.pop.classList.remove("show"),q.pop.textContent="")}function Id(){q.vig.className="bad",setTimeout(()=>{q.vig.className=""},600)}function Dd(r){let e=q.clipC,t=e.getContext("2d"),n=e.width,i=e.height;t.fillStyle="#8a5a2b",t.fillRect(0,0,n,i),t.fillStyle="#f6efdc",t.fillRect(22,46,n-44,i-70),t.fillStyle="#9aa3b8",t.fillRect(n/2-60,14,120,44),t.fillStyle="#6b7388",t.fillRect(n/2-40,6,80,22);let s=(i-110)/r.length;r.forEach((o,a)=>{let l=72+a*s,c=s-14,h=n/2,u=[h-105,h,h+105],f=o.k;t.save(),t.globalAlpha=a===0?1:.92,t.fillStyle="#30405e",t.font="800 17px system-ui,sans-serif",t.textAlign="left",t.fillText((a===0?"NEXT PLAY":"THE ONE AFTER")+" \u2014 "+(o.type==="def"?"RIVAL ATTACKS":"RIVAL DEFENDS"),40,l+6),t.strokeStyle="#30405e",t.lineWidth=3;let d=l+20,g=l+c;t.strokeRect(40,d,n-80,g-d),t.beginPath(),t.arc(h,d+4,16,0,Math.PI),t.stroke(),t.strokeRect(h-48,d,96,(g-d)*.38);let p=m=>[u[m],m===1?g-26:d+(g-d)*.6];if(t.lineCap="round",t.lineJoin="round",o.type==="def"){t.strokeStyle="#30405e",t.lineWidth=5;for(let y=0;y<3;y++){let[_,x]=p(y),v=Math.min(1,f/.3);v<=0||(t.globalAlpha=v,t.beginPath(),t.moveTo(_-11,x-11),t.lineTo(_+11,x+11),t.moveTo(_+11,x-11),t.lineTo(_-11,x+11),t.stroke())}t.globalAlpha=1;let m=Math.max(0,Math.min(1,(f-.3)/.7));if(m>0){let[y,_]=p(o.lane),x=h+(u[o.lane]-h)*.25,v=d+30,M=y+(x-y)*m,R=_-16+(v-_+16)*m;if(t.strokeStyle="#d6332a",t.lineWidth=9,t.beginPath(),t.moveTo(y,_-16),t.lineTo(M,R),t.stroke(),m>=1){let P=Math.atan2(v-_,x-y);t.beginPath(),t.moveTo(M,R),t.lineTo(M-22*Math.cos(P-.5),R-22*Math.sin(P-.5)),t.moveTo(M,R),t.lineTo(M-22*Math.cos(P+.5),R-22*Math.sin(P+.5)),t.stroke()}}}else if([0,1,2].filter(y=>y!==o.lane).forEach((y,_)=>{let x=Math.max(0,Math.min(1,(f-_*.42)/.42));if(x<=0)return;let v=u[y],M=d+(g-d)*.5;t.strokeStyle="#30405e",t.lineWidth=6,t.beginPath(),t.arc(v,M,20,-Math.PI/2,-Math.PI/2+x*Math.PI*2),t.stroke(),x>=1&&(t.strokeStyle="#d6332a",t.lineWidth=7,t.beginPath(),t.moveTo(v-34,M+34),t.lineTo(v+34,M-34),t.stroke())}),f>=1){let y=u[o.lane],_=d+(g-d)*.5;t.strokeStyle="#1f9d55",t.lineWidth=6,t.setLineDash([10,9]),t.beginPath(),t.arc(y,_,30,0,7),t.stroke(),t.setLineDash([]),t.fillStyle="#1f9d55",t.font="900 18px system-ui,sans-serif",t.textAlign="center",t.fillText("OPEN",y,_+56)}f>0&&f<1&&(t.fillStyle="rgba(48,64,94,.2)",t.fillRect(40,g+3,n-80,8),t.fillStyle="#1f9d55",t.fillRect(40,g+3,(n-80)*f,8)),f>=1?(t.fillStyle="#1f9d55",t.font="900 22px system-ui,sans-serif",t.textAlign="right",t.fillText("\u2192 GO "+Td[o.lane],n-40,g-10)):f<=0&&(t.fillStyle="rgba(48,64,94,.45)",t.font="700 18px system-ui,sans-serif",t.textAlign="center",t.fillText("keep holding\u2026",h,(d+g)/2)),t.restore()})}function or(){try{return JSON.parse(localStorage.getItem(Ed))||[]}catch{return[]}}function Nd(r){let e=or();e.push(r),e.sort((t,n)=>n.us-n.them-(t.us-t.them)||n.us-t.us||t.t-n.t),e.length=Math.min(e.length,10);try{localStorage.setItem(Ed,JSON.stringify(e))}catch{}return e}function ar(r,e,t,n){if(r.innerHTML="",!e.length){let s=document.createElement("p");s.className="empty",s.textContent="No scores yet \u2014 be the first!",r.append(s);return}let i=document.createElement("h3");i.textContent="TODAY'S TOP COACHES",r.append(i),e.slice(0,n||10).forEach((s,o)=>{let a=document.createElement("div");t&&s.t===t.t&&(a.className="me");let l=s.us-s.them;for(let c of[o+1+".",s.n,s.us+"\u2013"+s.them,(l>0?"+":"")+l]){let h=document.createElement("span");h.textContent=c,a.append(h)}r.append(a)})}function Od(r,e){q.ovR.textContent=r,q.ovK.innerHTML="";for(let[t,n,i]of e){let s=document.createElement("div"),o=document.createElement("b"),a=document.createElement("span"),l=document.createElement("small");o.textContent=n,a.textContent=t,l.textContent=i||"",s.append(o,a,l),q.ovK.append(s)}}function Fd(r,e){let t=r.indexOf(Math.max(...r));q.pct.forEach((n,i)=>{n.textContent=Math.round(r[i]*100)+"%",n.classList.toggle("top",i===t)}),q.scout.textContent!==e&&(q.scout.textContent=e)}function kd(r,e,t,n){let i=r==="off"?"3-POINTER":"DOUBLE TEAM",s=r==="off"?"open lane = +3":"right = steal +2";q.pwT.textContent!==i&&(q.pwT.textContent=i,q.pwS.textContent=s),q.pwN.textContent=e+" LEFT",q.pw.className="card power"+(t?" armed":"")+(e<=0&&!t?" empty":"")+(n==="play"&&!t?" dim":"")}function Bd(){q.pw.classList.remove("nope"),q.pw.offsetWidth,q.pw.classList.add("nope")}var be=null,Ii=null,lr=null,Li=null,En=null,Yt=null,oo=null,Bn="title",ao=0,lo=0,es=[],zd="fcp_music_muted_v1",Ud="fcp_sound_muted_v1",Hd=r=>{var e;try{return((e=globalThis.localStorage)==null?void 0:e.getItem(r))==="1"}catch{return!1}},Vd=(r,e)=>{var t;try{(t=globalThis.localStorage)==null||t.setItem(r,e?"1":"0")}catch{}},ts=!1,fn=Hd(zd),dn=Hd(Ud),Gd={title:{bpm:74,melody:[null,64,null,67,null,71,null,67,null,64,null,67,69,null,67,null],bass:[40,null,null,null,47,null,null,null,43,null,null,null,35,null,null,null],chord:[52,null,null,null,null,null,null,null,55,null,null,null,null,null,null,null],kick:[0,8],snare:[],hat:[2,6,10,14]},match:{bpm:112,melody:[null,67,71,null,74,null,71,67,null,69,72,null,76,null,72,69],bass:[36,null,36,null,43,null,43,null,40,null,40,null,35,null,35,null],chord:[48,null,null,null,55,null,null,null,52,null,null,null,47,null,null,null],kick:[0,6,8,14],snare:[4,12],hat:[2,6,10,14]}};function Nv(){if(be)for(let r of es.splice(0))try{r.stop(be.currentTime)}catch{}}function Qi(r,e,t,n,i){if(!be||fn)return;let s=be.createOscillator(),o=be.createGain(),a=440*Math.pow(2,(e-69)/12);s.type=r,s.frequency.setValueAtTime(a,t),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(i,t+Math.min(.025,n/4)),o.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(o),o.connect(En),s.start(t),s.stop(t+n+.03),es.push(s),s.onended=()=>{let l=es.indexOf(s);l>=0&&es.splice(l,1)}}function Ov(r,e){if(!be||fn||!lr)return;let t=be.createBufferSource(),n=be.createBiquadFilter(),i=be.createGain();t.buffer=lr,n.type="highpass",n.frequency.value=6500,i.gain.setValueAtTime(e,r),i.gain.exponentialRampToValueAtTime(1e-4,r+.045),t.connect(n),n.connect(i),i.connect(En),t.start(r),t.stop(r+.05),es.push(t),t.onended=()=>{let s=es.indexOf(t);s>=0&&es.splice(s,1)}}function Wd(){let r=be.currentTime+.04;[76,79,83,88].forEach((e,t)=>Qi("sine",e,r+t*.16,.42,.2)),Qi("triangle",64,r,.72,.09)}function Ba(){let r=Gd[Bn];if(!be||!r||!En)return;let e=60/r.bpm/4,t=be.currentTime+.14;for(;lo<t;){let n=ao,i=lo;if(r.melody[n]!=null&&Qi("triangle",r.melody[n],i,e*1.7,Bn==="title"?.095:.12),r.bass[n]!=null&&Qi("sine",r.bass[n],i,e*3.5,.2),r.chord[n]!=null)for(let s of[0,4,7])Qi("sine",r.chord[n]+s,i,e*7.5,Bn==="title"?.035:.045);r.kick.includes(n)&&Qi("sine",36,i,.16,Bn==="title"?.18:.3),r.snare.includes(n)&&Qi("triangle",48,i,.1,.055),r.hat.includes(n)&&Ov(i,Bn==="title"?.025:.04),lo+=e,ao=(ao+1)%16}}function zn(){if(be){be.state==="suspended"&&be.resume();return}let r=window.AudioContext||window.webkitAudioContext;if(!r)return;be=new r,Ii=be.createGain(),Ii.gain.value=ts||dn?0:.5,Ii.connect(be.destination),En=be.createGain(),Yt=be.createGain(),En.gain.value=fn?0:.14,Yt.gain.value=1,En.connect(Yt),Yt.connect(be.destination),lr=be.createBuffer(1,be.sampleRate,be.sampleRate);let e=lr.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Bn==="result"?Wd():Bn&&(lo=be.currentTime+.04,ao=0,Ba(),oo=setInterval(Ba,50))}function qd(){Ii&&(Ii.gain.value=ts||dn?0:.5),(ts||dn)&&be&&Yt&&(Yt.gain.cancelScheduledValues(be.currentTime),Yt.gain.setTargetAtTime(1,be.currentTime,.025))}function Nh(r){ts=!!r,qd()}function za(r){if(r!==null&&!Gd[r]&&r!=="result")throw new Error("Unknown music track: "+r);if(r===Bn||(Bn=r,oo&&(clearInterval(oo),oo=null),Nv(),ao=0,!be))return;let e=be.currentTime;En.gain.cancelScheduledValues(e),En.gain.setTargetAtTime(fn||!r?0:.14,e,.04),r==="result"?Wd():r&&(lo=e+.04,Ba(),oo=setInterval(Ba,50))}function Xd(r){fn=!!r,Vd(zd,fn),En&&be&&(En.gain.cancelScheduledValues(be.currentTime),En.gain.setTargetAtTime(fn||!Bn?0:.14,be.currentTime,.025))}function Yd(r){dn=!!r,Vd(Ud,dn),qd()}function st(r,e,t,n,i,s=0){if(!be||ts||dn)return;let o=be.currentTime+s,a=be.createOscillator(),l=be.createGain();a.type=r,a.frequency.setValueAtTime(e,o),t!==e&&a.frequency.exponentialRampToValueAtTime(Math.max(1,t),o+n),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+.01),l.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(l),l.connect(Ii),a.start(o),a.stop(o+n+.02)}function Pi(r,e,t,n,i=0,s="bandpass",o=0){if(!be||ts||dn)return;let a=be.currentTime+i,l=be.createBufferSource(),c=be.createBiquadFilter(),h=be.createGain();l.buffer=lr,l.loop=!0,c.type=s,c.frequency.setValueAtTime(r,a),o&&c.frequency.exponentialRampToValueAtTime(o,a+t),c.Q.value=e,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(n,a+Math.min(.05,t/3)),h.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(h),h.connect(Ii),l.start(a),l.stop(a+t+.02)}function Ua(r){if(be){if(!Li){let e=be.createBufferSource(),t=be.createBiquadFilter(),n=be.createGain();e.buffer=lr,e.loop=!0,t.type="bandpass",t.frequency.value=850,t.Q.value=.35,n.gain.value=0,e.connect(t),t.connect(n),n.connect(Ii),e.start(),Li=n}Li.gain.cancelScheduledValues(be.currentTime),Li.gain.setTargetAtTime(r?.07:0,be.currentTime,.4),!r&&Yt&&(Yt.gain.cancelScheduledValues(be.currentTime),Yt.gain.setTargetAtTime(1,be.currentTime,.25))}}function co(r=.3){if(!be)return;let e=be.currentTime;Li&&(Li.gain.cancelScheduledValues(e),Li.gain.setTargetAtTime(r,e,.08),Li.gain.setTargetAtTime(.07,e+.7,.6)),Yt&&!ts&&!dn&&(Yt.gain.cancelScheduledValues(e),Yt.gain.setTargetAtTime(.42,e,.08),Yt.gain.setTargetAtTime(1,e+.7,.55))}var tt={bounce(){st("sine",150,60,.11,.5),Pi(900,1,.04,.08)},pass(){Pi(1800,.8,.14,.12,0,"bandpass",600)},swish(){Pi(5200,.7,.32,.3,0,"highpass",1800),st("triangle",660,990,.14,.18,.05),st("triangle",990,1320,.2,.18,.17)},block(){st("square",120,50,.16,.4),Pi(400,1,.12,.3)},cheer(r=.22){Pi(1100,.5,1.3,r),Pi(2300,.8,1.1,r*.6,.08)},groan(){Pi(380,.9,.8,.2,0,"bandpass",200)},pick(){st("triangle",520,780,.07,.25)},tick(){st("square",1e3,1e3,.03,.08)},heart(){st("sine",70,45,.12,.7),st("sine",62,40,.12,.55,.16)},alert(){st("square",880,880,.07,.16),st("square",880,880,.07,.16,.11)},whistle(){for(let r of[0,.34])st("sine",2850,2700,.26,.28,r),st("sine",3050,2950,.26,.2,r),Pi(3e3,6,.26,.12,r)},buzzer(){st("sawtooth",196,196,1,.3),st("square",199,199,1,.16)},start(){st("triangle",440,440,.12,.3),st("triangle",660,660,.12,.3,.14),st("triangle",880,880,.25,.3,.28)},chime(){st("sine",880,880,.12,.2),st("sine",1320,1320,.2,.2,.09)},power(r){r?(st("sawtooth",220,880,.22,.16),st("triangle",660,1320,.25,.2,.05)):st("triangle",600,300,.12,.16)},reveal(){st("sine",1320,1760,.12,.18)}};function Oh(r,e,t=null){return r?e?{timing:!1,outcome:"double-team",us:2,them:0}:t==="perfect"?{timing:!0,outcome:"stuffed",us:1,them:0}:t==="bad"?{timing:!0,outcome:"foul",us:0,them:1}:t==="normal"?{timing:!0,outcome:"contest",us:0,them:0}:{timing:!0,outcome:"pending",us:0,them:0}:{timing:!1,outcome:"score",us:0,them:e?3:2}}var Ha=class{constructor(e){this.start=e,this.ready=!1,this.requested=!1,this.started=!1}request(){return this.started?!1:(this.requested=!0,this.flush())}markReady(){return this.ready?!1:(this.ready=!0,this.flush())}flush(){return!this.ready||!this.requested||this.started?!1:(this.started=!0,this.start(),!0)}};var Va=class{constructor({timeout:e=6e4,now:t=()=>Date.now(),setTimer:n=(l,c)=>setTimeout(l,c),clearTimer:i=l=>clearTimeout(l),onPause:s=()=>{},onResume:o=()=>{},onTimeout:a=()=>{}}={}){this.timeout=e,this.now=t,this.setTimer=n,this.clearTimer=i,this.onPause=s,this.onResume=o,this.onTimeout=a,this.paused=!1,this.deadline=0,this.timer=null}pause(e){return this.paused||!e?!1:(this.paused=!0,this.deadline=this.now()+this.timeout,this.scheduleTimeout(),this.onPause(),!0)}toggle(e){return this.paused?this.resume():this.pause(e)}resume(){return this.paused?this.now()>=this.deadline?(this.expire(),!1):(this.paused=!1,this.clearTimeout(),this.onResume(),!0):!1}touch(){return!this.paused||this.checkTimeout()?!1:(this.deadline=this.now()+this.timeout,this.scheduleTimeout(),!0)}checkTimeout(){if(!this.paused)return!1;let e=this.deadline-this.now();return e>0?(this.scheduleTimeout(e),!1):this.expire()}expire(){return this.paused=!1,this.clearTimeout(),this.onResume(),this.onTimeout(),!0}run(e,t){return this.paused?!1:(t(e),!0)}scheduleTimeout(e=this.timeout){this.clearTimeout(),this.timer=this.setTimer(()=>this.checkTimeout(),e)}clearTimeout(){this.timer!==null&&this.clearTimer(this.timer),this.timer=null}};function Kd(r,e){return!e||r.code!=="Space"?!1:(r.preventDefault(),!0)}function Zd(r,e,t){return e?r.pause(t):r.checkTimeout()}window.__fcpBooted=!0;var Di=new URLSearchParams(location.search),Fv=td(location.search),ri=Di.has("keyart"),Bh=Di.has("plain"),Kt={us:"HOME",them:"RIVALS",usColor:3111935,themColor:16734751,boardFg:"#ffffff",boardBg:"#0a2540",boards:Bh?["FULL-COURT PEEK","PEEK  \xB7  CALL  \xB7  SCORE","DON'T GET CAUGHT"]:["CLOUD9","FULL-COURT PEEK","JETBRAINS","SKY'S THE LIMIT"]},kv=[{att:[.5,.2,.3],def:[.25,.3,.45]},{att:[.3,.25,.45],def:[.45,.2,.35]},{att:[.25,.45,.3],def:[.3,.5,.2]},{att:[.4,.35,.25],def:[.2,.35,.45]}];function Bv(){let r=window.FCP_SCOUT,e=!Bh&&r&&r.profiles&&r.profiles.length>0,t=e?r.profiles:kv,n=t[Math.floor(Math.random()*t.length)];return{att:n.att,def:n.def,n:n.n||0,real:!!e}}var $d=r=>{let e=Math.random();for(let t=0;t<3;t++)if(e-=r[t],e<0)return t;return 2},Xa=r=>r==="def"?b.scout.att:b.scout.def,at={secs:Math.max(20,Math.min(180,+Di.get("secs")||150)),call:5.6,call0:7.5,play:5.3,reveal:1.5,grace:.18,lock:2.6,attract:14,usModels:["m3d-npc-class6-44423d1616","m3d-npc-class1-9858ece88e","m3d-npc-class3-27f73bc069"],themModels:["m3d-npc-class4-008a909b78","m3d-npc-class5-0bce4a1a26","m3d-npc-class2-cf754f6a80"],coach:"m3d-npc-teacher-2a6ac1f2c1",me:"m3d-npc-neighbor1-a15a5249b2"},Jd=5.5,zv=["LEFT","MIDDLE","RIGHT"],Qd="var(--us)",Fh="var(--them)",Uv=r=>Math.floor(Math.random()*r),jd=r=>"#"+r.toString(16).padStart(6,"0"),b={mode:"load",paused:!1},Le=null,Gt=null,Un=null,cr=0,qa=0,An=null,oi=0,Hv=new Ta,kh=new Ha(()=>uo(!1)),At=new Va({onPause(){b.paused=!0,b.hold=!1,document.body.classList.add("paused"),Lh(!0)},onResume(){b.paused=!1,b.hold=!1,document.body.classList.remove("paused"),Lh(!1),qa=performance.now()},onTimeout(){Za()}});function uo(r){ri||(At.resume(),Le.keyartActive&&(Le.setKeyart(!1),Gt.setKeyart(!1),Un.actor.root.visible=!0),Object.assign(b,{mode:"play",demo:!!r,paused:!1,t:0,us:0,them:0,r:0,phase:"call",pt:0,plays:[],intel:[],pick:-1,techs:0,peeks:0,good:0,rounds:0,reads:0,perfects:0,power:{off:2,def:2},pw:!1,pwUsed:0,lockT:0,hold:!1,watchT:0,ejected:!1,endT:0,lastBeat:0,peekCounted:!1,hints:0,tellAt:-1,react:[],offenseStage:null,timingStage:null,shotStart:-1,shotResult:null,shotLane:-1,finishPlay:null,bot:{on:0,off:0,shotDecision:null,blockDecision:null}}),b.scout=Bv(),ft(0),ft(1),q.attract.hidden=!0,q.over.hidden=!0,q.hud.hidden=!1,q.demoTag.hidden=!r,Ci(0,0),Dh(0),Ih(at.secs),un(null),si(0,!1),Le.formation(ft(0).type==="off"?"us":"them",0),Gt.reset(),ro(ft(0).type,"call",!1),so(!r),Nh(!!r),za(r?null:"match"),Ua(!r),r||(Vt("TIP-OFF!","peek \xB7 call \xB7 score"),tt.start()))}function ft(r){if(b.plays[r])return b.plays[r];let e=r%2?"def":"off";return b.plays[r]={type:e,lane:$d(Xa(e))}}var ho=()=>b.phase==="call"?b.r:b.r+1;function Ya(r){if(!(b.mode!=="play"||At.paused))if(b.phase==="call"){if(b.pick===r)return;b.pick=r,tt.pick()}else b.phase==="play"&&b.timingStage==="block"?Ka():b.phase==="play"&&ft(b.r).type==="off"&&(b.offenseStage==="pass"?Le.passOffense(r):b.offenseStage==="shoot"&&fo())}function zh(){if(b.mode!=="play"||At.paused||b.phase!=="call")return;let r=ft(b.r).type;if(!b.pw&&b.power[r]<=0){Bd();return}b.pw=!b.pw,tt.power(b.pw),ro(r,"call",b.pw)}function Vv(){Pd();let r=ft(b.r),e=b.pw,t=!1;b.pick<0&&(b.pick=Uv(3),t=!0);let n=b.pick===r.lane,i=r.type==="off",s=i?null:Oh(n,e);e&&(b.power[r.type]--,b.pwUsed++),b.rounds++,n&&b.good++,b.phase="play",b.pt=0,ro(r.type,"play",e),t&&Vt("TOO SLOW!","your team guessed "+zv[b.pick],"var(--warn)");let o=e?3:2,a=(l,c)=>{if(l==="block-window"&&(s!=null&&s.timing))b.timingStage="block",b.shotStart=b.pt,b.shotResult=null,b.bot.blockDecision=null,Ld(),un("block"),si(0,!0,!0);else if(l==="open"&&i)un("pass",c);else if(l==="closed"&&i&&b.offenseStage==="pass")un("pass");else if(l==="pass")tt.pass(),i&&(b.offenseStage="travel",un("travel"));else if(l==="catch")b.offenseStage="shoot",b.timingStage="shoot",b.shotStart=b.pt,b.shotLane=c,b.bot.shotDecision=null,un("shoot"),si(0,!0);else if(l==="score")if(tt.swish(),i){let h=cd(e,b.shotResult||"normal");b.us+=h,Ci(b.us,b.them,"us"),Vt("+"+h,e?"SPLASH! from downtown":"wide open!",Qd),tt.cheer(e?.3:.22),co(e?.45:.34),Un.react("cheer",2.6)}else b.them+=o,Ci(b.us,b.them,"them"),Vt("+"+o+" "+Kt.them,e?"the double team left a shooter open":"wrong lane\u2026",Fh),tt.groan();else if(l==="foul")b.them++,Ci(b.us,b.them,"them"),Vt("FOUL! +1","late or early on the block",Fh),Le.crowdCheer("them",.5),tt.whistle();else if(l==="stop"){if(i&&b.shotResult==="bad"){tt.block(),Le.crowdCheer("them",.32);return}tt.block(),!i&&e?Le.crowdCheer("us",.95):(c==="steal"||c==="block")&&Le.crowdCheer(i?"them":"us",.32),i?(Vt(c==="steal"?"STOLEN!":c==="miss"?"NO GOOD!":"BLOCKED!",e?"the three was covered":"they were waiting there",Fh),tt.groan()):e?(b.us+=2,Ci(b.us,b.them,"us"),Vt("DOUBLE TEAM!","trapped \xB7 fast break +2","var(--ok)"),tt.cheer(.3),co(.4),Un.react("cheer",2.6)):c==="stuffed"?(b.us++,Ci(b.us,b.them,"us"),Vt("STUFFED! +1","block \xB7 fast break","var(--ok)"),Le.crowdCheer("us",.95),tt.cheer(.3),co(.4),Un.react("cheer",2.6)):(Vt(c==="steal"?"STEAL!":c==="miss"?"FORCED MISS!":"BLOCK!","you read the play","var(--ok)"),tt.cheer(.16),co(.24))}};b.finishPlay=a,i?(b.offenseStage="pass",b.timingStage=null,b.shotStart=-1,b.shotResult=null,b.shotLane=-1,un("pass"),si(0,!1),Le.runOffense(b.pick,r.lane,a,e)):Le.runPlay("them",r.lane,!n,a,e&&!n,void 0,s.timing)}function fo(r=!1){if(b.mode!=="play"||At.paused||b.phase!=="play"||b.offenseStage!=="shoot")return;let e=(b.pt-b.shotStart)/.8,t=uh(e,r),n=b.shotLane;b.shotResult=t,b.offenseStage="shot",b.timingStage=null,un("shot"),si(e,!1),t==="perfect"?(b.perfects++,Vt("PERFECT!","+1 point",Qd)):t==="bad"&&Vt("NO GOOD!","bad timing \xB7 0 points","var(--bad)"),Le.shootOffense(n,t!=="bad",b.finishPlay,b.pw)}function Ka(r=!1){if(b.mode!=="play"||At.paused||b.phase!=="play"||b.timingStage!=="block")return;let e=(b.pt-b.shotStart)/.8,t=uh(e,r),n=Oh(!0,!1,t);b.shotResult=t,b.timingStage=null,un("blocked"),si(e,!1,!0),n.outcome==="stuffed"&&b.perfects++,Le.resolveDefenseTiming(n.outcome)}function Gv(){if(b.t>=at.secs||b.ejected)return ep();b.r++,b.phase="call",b.pt=0,b.pick=-1,b.pw=!1,b.offenseStage=null,b.timingStage=null,b.shotStart=-1,b.shotResult=null,b.finishPlay=null,ft(b.r),ft(b.r+1),un(null),si(0,!1),ro(ft(b.r).type,"call",!1),Le.formation(ft(b.r).type==="off"?"us":"them",1.15)}function Wv(){b.techs++,b.them+=2,b.hold=!1,b.watchT=0,b.lockT=at.lock,b.tellAt=-1,Le.crowdCheer("them",.9);for(let r=ho();r<b.plays.length;r++)b.plays[r].lane=$d(Xa(b.plays[r].type)),b.intel[r]=0;Ci(b.us,b.them,"them"),Dh(b.techs),Id(),Le.shake=.5,tt.whistle(),Gt.glare(3.2),Un.react("defeated",3),b.techs>=2?(b.ejected=!0,b.endT=1.8,Vt("EJECTED!","second technical foul","var(--bad)")):Vt("TECHNICAL FOUL","+2 "+Kt.them.toLowerCase()+" \xB7 he changed his plays","var(--bad)")}function qv(){let r=b.react.length,e=r?b.react.reduce((o,a)=>o+a,0)/r:0,t=r?Math.min(...b.react):0,n=o=>Math.round(o*1e3)+" ms",i=b.ejected?"CAUGHT RED-HANDED":b.peeks===0?"THE HONEST COACH":b.techs===0&&b.reads>=b.rounds*.6&&r&&e<=.28?"PEEKER'S ADVANTAGE":b.techs===0&&b.reads>=b.rounds*.4?"SILENT SCOUT":b.techs>0?"RISK TAKER":"ROOKIE SCOUT",s=o=>o<=.2?"pro reflexes":o<=.28?"sharp":o<=.4?"solid":"cutting it close";Od(i,[["REACTION",r?n(e):"\u2014",r?s(e):"never tested"],["FASTEST",r?n(t):"\u2014",r&&t<=.18?"lightning!":""],["PLAYS READ",b.reads+"/"+b.rounds,b.peeks+" peeks"],["RIGHT CALLS",b.good+"/"+b.rounds,b.techs?b.techs+" technical"+(b.techs>1?"s":""):b.pwUsed?b.pwUsed+" power card"+(b.pwUsed>1?"s":""):"clean game"],["PERFECTS",b.perfects,"green-zone shots & blocks"]])}function ep(){if(b.demo)return Za();At.resume(),so(!1),b.mode="over",b.hold=!1,oi=0,An=null,tt.buzzer(),Ua(!1),za("result"),q.hud.hidden=!0,q.over.hidden=!1,q.entry.hidden=!1,q.again.hidden=!0;let r=b.us-b.them;q.ovT.textContent=b.ejected?"EJECTED!":r>0?"YOU WIN!":r<0?Kt.them+" WIN":"TIE GAME",q.ovS.innerHTML=`<span class="u">${b.us}</span> \u2013 <span class="t">${b.them}</span>`,qv(),b.name=["A","A","A"],b.ni=0,Uh(),ar(q.lbFull,or(),null,5)}function Uh(){q.name.forEach((r,e)=>{r.textContent=b.name[e],r.classList.toggle("cur",e===b.ni&&!An)})}function tp(){An||(An={n:b.name.join(""),us:b.us,them:b.them,t:Date.now()},ar(q.lbFull,Nd(An),An,8),q.entry.hidden=!0,q.again.hidden=!1,oi=0,tt.reveal())}function Za(){At.resume(),so(!1),b.mode="attract",b.demo=!1,oi=0,Nh(!1),za("title"),Ua(!1),Le.setKeyart(!0,ri),Gt.setKeyart(!0,ri),Un.actor.root.visible=!1,q.over.hidden=!0,q.hud.hidden=!0,q.attract.hidden=!1,ar(q.lbMini,or(),null,5)}function Xv(r){let e=b.bot,t=Gt.state==="away";if(e.on=t?e.on+r:0,e.off=t?0:e.off+r,b.hold=b.demo?t&&e.on>.35:t&&e.on>.35||!t&&b.hold&&e.off<.26,b.phase==="call"&&b.pick<0&&b.pt>1.6){let n=ft(b.r),i=Xa(n.type),s=(b.intel[b.r]||0)>=1;b.pick=s?n.lane:i.indexOf(Math.max(...i)),s&&b.power[n.type]>0&&Math.random()<.5&&(b.pw=!0)}else if(b.phase==="play"){if(ft(b.r).type==="off"&&b.offenseStage==="pass"){let n=ft(b.r),i=hd(Le.playT,b.pick,n.lane,{start:Le.openStart,end:Le.openEnd});i!=null&&Le.passOffense(i)}else if(ft(b.r).type==="off"&&b.offenseStage==="shoot"&&e.shotDecision==null){let n=fh((b.pt-b.shotStart)/.8);n==="perfect"?(e.shotDecision=n,fo()):n==="wait"&&(e.shotDecision=n)}else if(b.timingStage==="block"&&e.blockDecision==null){let n=fh((b.pt-b.shotStart)/.8);n==="perfect"?(e.blockDecision=n,Ka()):n==="wait"&&(e.blockDecision=n)}}}function Ga(r){At.run(r,Yv)}function Yv(r){let e=b.mode==="play"?Math.min(1,b.t/at.secs):.2,t=Gt.update(r,e);if(Un.update(r,b.mode==="play"&&b.hold&&b.lockT<=0),b.mode==="play"){let n=b.demo?Jd:1;b.t+=r*n,b.pt+=(b.phase==="play"?r*Le.ts:r)*n,b.lockT>0&&(b.lockT-=r),b.demo&&Xv(r);let i=b.hold&&b.lockT<=0&&!b.ejected;if(i)if(b.peekCounted||(b.peekCounted=!0,b.peeks++),!Gt.away)b.watchT+=r,b.watchT>at.grace&&Wv();else{b.watchT=0,Gt.sus||(b.tellAt=-1);let s=ho(),o=b.intel[s]||0;if(o<1)b.intel[s]=Math.min(1,o+r/at.reveal),b.intel[s]>=1&&(b.reads++,tt.reveal());else{let a=b.intel[s+1]||0;ft(s+1),b.intel[s+1]=Math.min(1,a+r/at.reveal),a<1&&b.intel[s+1]>=1&&(b.reads++,tt.reveal())}Gt.sus&&b.t-b.lastBeat>.3&&(b.lastBeat=b.t,tt.heart())}else{b.peekCounted&&b.tellAt>=0&&b.t-b.tellAt<.9&&b.lockT<=0&&b.react.push(b.t-b.tellAt),b.peekCounted&&(b.tellAt=-1),b.watchT=0,b.peekCounted=!1;for(let s of[ho(),ho()+1])b.intel[s]>0&&b.intel[s]<1&&(b.intel[s]=Math.max(0,b.intel[s]-r*.8))}t==="tell"&&(tt.alert(),b.tellAt=i?b.t:-1),t==="turn"&&(tt.chime(),b.hints<2&&!b.hold&&b.phase==="call"&&!b.demo&&(b.hints++,Vt("PEEK NOW!","his back is turned \u2014 hold SPACE","var(--ok)"))),b.phase==="play"&&b.timingStage==="shoot"&&b.pt-b.shotStart>=.8?fo(!0):b.phase==="play"&&b.timingStage==="block"&&b.pt-b.shotStart>=.8&&Ka(!0),b.ejected?(b.endT-=r,b.endT<=0&&ep()):b.phase==="call"?b.pt>=(b.r===0?at.call0:at.call)&&Vv():b.pt>=at.play&&Gv(),cr+=((i?1:0)-cr)*Math.min(1,r*7)}else cr+=(0-cr)*Math.min(1,r*7),oi+=r,b.mode==="over"&&oi>(An?14:30)?(An||tp(),Za()):b.mode==="attract"&&oi>at.attract&&!Di.has("nodemo")&&!ri&&uo(!0);Le.setPeek(cr),Le.update(r*Le.ts*(b.demo?Jd:1),r,Gt.state)}function Wa(){if(b.mode==="play"){Ih(at.secs-b.t);let r=ft(b.r),e=b.r===0?at.call0:at.call;Ad(b.phase==="call"?1-b.pt/e:0),si((b.pt-b.shotStart)/.8,b.phase==="play"&&(b.timingStage==="shoot"||b.timingStage==="block"),b.timingStage==="block");let t=b.intel[b.r]||0,n=null;b.phase==="call"&&r.type==="off"&&t>=.42&&t<1&&(n=[0,0,0],n[[0,1,2].filter(o=>o!==r.lane)[0]]=1),Rd(b.pick,b.phase==="call"&&t>=1?r.lane:-1,n),kd(r.type,b.power[r.type],b.pw,b.phase),Fd(Xa(r.type),(r.type==="def"?"SCOUTING \xB7 where they attack":"SCOUTING \xB7 the lane they leave open")+(b.scout.real?" \xB7 real pro data, "+b.scout.n+" plays":" \xB7 sample data")),Cd(Gt.sus?"sus":Gt.away?"away":"watch",b.hold&&b.lockT<=0,b.lockT>0,b.phase==="call");let i=cr>.25;q.clip.classList.toggle("on",i);let s=q.pip.getBoundingClientRect();if(Le.pipRect={x:s.left,y:s.top,w:s.width,h:s.height},i){let o=ho();Dd([{...ft(o),k:b.intel[o]||0},{...ft(o+1),k:b.intel[o+1]||0}])}}else Le.pipRect=null;Le.render()}function np(r){Hv.update(r,b.mode==="play"&&!b.demo&&!b.paused,document.visibilityState==="visible")&&Le.setQuality("low");let e=Math.min(.05,(r-qa)/1e3||.016);qa=r,Ga(e),Wa(),requestAnimationFrame(np)}function ai(){return zn(),ri?!1:b.mode==="load"?(kh.request(),Ch(!0),!0):b.mode==="attract"||b.mode==="play"&&b.demo||b.mode==="over"&&An?(uo(!1),!0):!1}function Hh(){At.touch(),Xd(!fn),ka(fn)}function Vh(){At.touch(),Yd(!dn),Ph(dn)}function Gh(){return At.toggle(b.mode==="play"&&!b.demo)}function hr(r){b.mode==="play"&&!b.demo&&(!At.paused||!r)&&(b.hold=r)}function Kv(r){if(zn(),oi=0,At.paused)return;if(b.mode==="play"&&b.demo){ai();return}if(b.mode!=="play"){ai();return}if(b.phase==="play"&&b.timingStage==="block"){Ka();return}if(b.phase==="play"&&ft(b.r).type==="off"&&b.offenseStage==="shoot"){fo();return}let e=Le.laneAtScreen(r.clientX,r.clientY);e>=0&&Ya(e)}addEventListener("keydown",r=>{if(r.repeat){r.code==="Space"&&r.preventDefault();return}if(zn(),oi=0,r.code==="KeyF"&&b.mode!=="over"){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});return}if(b.mode==="over"&&!An){if(/^[a-zA-Z0-9]$/.test(r.key))b.name[b.ni]=r.key.toUpperCase(),b.ni=Math.min(2,b.ni+1),tt.tick();else if(r.key==="Backspace")b.ni=Math.max(0,b.ni-1),b.name[b.ni]="A";else if(r.key==="ArrowLeft")b.ni=Math.max(0,b.ni-1);else if(r.key==="ArrowRight")b.ni=Math.min(2,b.ni+1);else if(r.key==="ArrowUp"||r.key==="ArrowDown"){let t=b.name[b.ni].charCodeAt(0)-65,n=r.key==="ArrowUp"?1:25;b.name[b.ni]=String.fromCharCode(65+((t<0||t>25?0:t)+n)%26)}else r.key==="Enter"&&tp();Uh(),r.preventDefault();return}if((r.code==="KeyP"||r.code==="Escape")&&b.mode==="play"&&!b.demo){r.preventDefault(),Gh();return}if(r.code==="KeyM"){Hh();return}if(r.code==="KeyN"){Vh();return}if(At.paused){Kd(r,!0);return}if(b.mode==="play"&&b.demo){r.preventDefault(),ai();return}if(r.code==="Space"||r.key==="Enter"){r.preventDefault(),!ai()&&r.code==="Space"&&hr(!0);return}if(r.code==="Digit4"||r.code==="Numpad4"){r.preventDefault(),zh();return}let e={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2}[r.code];e!=null&&(r.preventDefault(),Ya(e))});addEventListener("keyup",r=>{r.code==="Space"&&hr(!1)});addEventListener("blur",()=>hr(!1));q.card.forEach(r=>r.addEventListener("pointerdown",e=>{e.preventDefault(),zn(),b.demo?ai():Ya(+r.dataset.lane)}));q.pw.addEventListener("pointerdown",r=>{r.preventDefault(),zn(),b.demo?ai():zh()});q.peek.addEventListener("pointerdown",r=>{if(r.preventDefault(),zn(),oi=0,b.mode==="play"&&b.demo){ai();return}hr(!0);try{q.peek.setPointerCapture(r.pointerId)}catch{}});for(let r of["pointerup","pointercancel","lostpointercapture"])q.peek.addEventListener(r,()=>hr(!1));document.getElementById("gl").addEventListener("pointerdown",r=>{r.preventDefault(),Kv(r)});q.start.addEventListener("click",ai);q.again.addEventListener("click",ai);q.music.addEventListener("click",()=>{zn(),Hh()});q.sound.addEventListener("click",()=>{zn(),Vh()});q.pause.addEventListener("click",Gh);q.resume.addEventListener("click",()=>At.resume());q.pauseMusic.addEventListener("click",Hh);q.pauseSound.addEventListener("click",Vh);q.pauseQuit.addEventListener("click",Za);q.name.forEach((r,e)=>r.addEventListener("click",()=>{if(An)return;b.ni=e;let t=b.name[e].charCodeAt(0)-65;b.name[e]=String.fromCharCode(65+((t<0||t>25?0:t)+1)%26),Uh()}));document.addEventListener("visibilitychange",()=>{Zd(At,document.visibilityState==="hidden",b.mode==="play"&&!b.demo)});addEventListener("contextmenu",r=>r.preventDefault());async function Zv(){if(ri&&document.body.classList.add("keyart"),document.documentElement.style.setProperty("--us",jd(Kt.usColor)),document.documentElement.style.setProperty("--them",jd(Kt.themColor)),ka(fn),q.nmUs.textContent=Kt.us,q.nmThem.textContent=Kt.them,Di.has("board")){document.body.classList.add("board"),q.loading.hidden=!0,q.progress.hidden=!0;let c=()=>ar(q.lbMini,or(),null,10);c(),addEventListener("storage",c),setInterval(c,3e3);return}Ch(!1),ar(q.lbMini,or(),null,5),ka(fn),Ph(dn),so(!1),Le=new Ia(document.getElementById("gl"),Fv);let r=()=>Le.resize(innerWidth,innerHeight);r(),addEventListener("resize",r),Le.usColor=new he(Kt.usColor),Le.themColor=new he(Kt.themColor),Le.setBoards(Kt.boards,Kt.boardFg,Kt.boardBg);let e=0,t=at.usModels.length+at.themModels.length+4;q.progress.hidden=!1,io(e,t,"Loading models\u2026");let n=c=>c.then(h=>(io(++e,t,"Loading models\u2026"),h));Bh||await new Promise(c=>{let h=document.createElement("script");h.src="scouting.local.js",h.onload=h.onerror=c,document.head.append(h)}),(location.protocol==="file:"||Di.has("embedded"))&&await new Promise((c,h)=>{let u=document.createElement("script");u.src="assets/embedded.js",u.onload=c,u.onerror=()=>h(new Error("assets/embedded.js is missing")),document.head.append(u)});let i=c=>n(wd(c)),[s,o,a,l]=await Promise.all([Promise.all(at.usModels.map(i)),Promise.all(at.themModels.map(i)),i(at.coach),i(at.me)]);Le.addTeams(s,o,Kt.usColor,Kt.themColor),Gt=new Oa(Le,a,[o[0],o[2]]),Un=new Fa(Le,l),io(++e,t,"Preparing scene\u2026"),await new Promise(c=>requestAnimationFrame(c)),Le.renderer.compile(Le.scene,Le.cam),io(++e,t,"Warming up\u2026"),await new Promise(c=>requestAnimationFrame(c)),q.loading.hidden=!0,q.progress.hidden=!0,b.mode="attract",Le.setKeyart(!0,ri),Gt.setKeyart(!0,ri),Un.actor.root.visible=!1,window.__fcp={G:b,CFG:at,world:Le,coach:Gt,me:Un,startGate:kh,pauseController:At,newGame:uo,pick:Ya,shoot:fo,togglePower:zh,setHold:hr,togglePause:Gh,tick:Ga,paint:Wa,step(c,h){for(let u=0;u<(h||1);u++)Ga(c);Wa()}},kh.markReady(),Di.has("auto")&&!ri&&b.mode==="attract"&&(zn(),uo(!1)),document.title="Full-Court Peek",Di.has("test")?(Ga(.016),Wa(),document.title="ready"):(qa=performance.now(),requestAnimationFrame(np))}Zv().catch(r=>{console.error(r),b.mode="error",q.start.disabled=!0,q.progress.hidden=!0,q.loading.hidden=!1,q.loading.textContent="Could not load the game: "+r.message});})();
