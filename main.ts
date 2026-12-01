import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OUT='/output'}=process.env;
const E=(c)=>({e:c}),VAL=E('#VALUE!'),NA=E('#N/A'),NM=E('#NUM!'),DV=E('#DIV/0!'),RF=E('#REF!'),NAM=E('#NAME?');
const X=(v)=>v?.e!==undefined;
const fin=(x)=>isFinite(x)?x:NM;
const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function PS(s){const tk=[],refs=[];RX.lastIndex=0;let m;
while(m=RX.exec(s))tk.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]);
let i=0;const OP=(v)=>tk[i]&&tk[i][0]===4&&tk[i][1]===v;
const BN=(nx,ops)=>()=>{let a=nx();while(tk[i]&&tk[i][0]===4&&ops.includes(tk[i][1]))a=[7,tk[i++][1],a,nx()];return a;};
const CL=(s)=>[s.charCodeAt(0)-64,+s.slice(1)];
const PR=()=>{const u=tk[i++];
if(u[0]<2)return[0,u[1]];
if(u[0]===2){const p=u[1].split(':');
if(!p[1]){const[c,r]=CL(p[0]);refs.push([c,r]);return[1,c,r];}
const a=CL(p[0]),b=CL(p[1]),A=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];refs.push(A);return[2,...A];}
if(u[0]===4){const e=cmp();return i++,e;}
if(OP('(')){i++;const a=[];if(!OP(')')){a.push(cmp());while(OP(','))a.push(cmp(i++));}i++;return[6,u[1],a];}
return u[1]==='TRUE'?[0,true]:u[1]==='FALSE'?[0,false]:[3,u[1]];};
const un=()=>{if(OP('-')||OP('+'))return[4,tk[i++][1],un()];let a=PR();while(OP('%')){i++;a=[5,a];}return a;};
const cmp=BN(BN(BN(BN(BN(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return[cmp(),refs];}
const SD=(l)=>(a)=>{if(!a.length||a.length>2)return VAL;const t=TS(ev(a[0]));if(X(t))return t;const n=a.length===2?W2(a[1]):1;if(X(n))return n;if(n<0)return VAL;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const PT=(k)=>(a)=>{if(a.length!==1)return VAL;const n=TN(ev(a[0]));if(X(n))return n;const s=Math.floor(n);if(s<61||s>2958465)return NM;const d=new Date(-22091616e5+s*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const TN=(v)=>{if(typeof v==='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v==='boolean')return+v;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?(m[2]?+m[1]/100:+m[1]):VAL;};
const TS=(v)=>typeof v==='string'?v:v===null?'':X(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const TB=(v)=>{if(typeof v==='boolean')return v;if(X(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:VAL;};
const RK=(v)=>typeof v==='number'?0:typeof v==='string'?1:2;
const OR=(a,b)=>{a=a??[0,'',false][RK(b)];b=b??[0,'',false][RK(a)];if(RK(a)===1&&RK(b)===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}if(RK(a)-RK(b))return RK(a)<RK(b)?-1:1;const x=Number(a),y=Number(b);return x<y?-1:x>y?1:0;};
const RO=(n)=>n[0]>0&&n[0]<3?{c1:n[1],r1:n[2],c2:n[3]??n[1],r2:n[4]??n[2]}:null;
const CO=(q)=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;)o.push(val(c++,r));return o;};
const NU=(a)=>{const o=[];for(const x of a){const q=RO(x);if(q)for(const v of CO(q)){if(X(v))return v;if(typeof v==='number')o.push(v);}else{const v=TN(ev(x));if(X(v))return v;o.push(v);}}return o;};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k+=1){const x=l[k];if(x===null||X(x)||RK(x)!==RK(v))continue;const o=OR(x,v);if(t===0){if(o===0)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const WH=(v)=>X(v)?v:Math.trunc(v),W2=(x)=>WH(TN(ev(x))),RD=(x)=>x.reduce((p,q)=>p+q,0);
const AG=(a,f)=>{const x=NU(a);if(X(x))return x;return f(x);};
const FN={DAY:PT(2),MONTH:PT(1),YEAR:PT(0),DATE:a=>{if(a.length!==3)return VAL;const p=a.map((x)=>W2(x));for(const v of p)if(X(v))return v;const s=Math.floor((Date.UTC(p[0],p[1]-1,p[2])+22091616e5)/864e5);return s<61||s>2958465?NM:s;},LEN:a=>{if(a.length!==1)return VAL;const t=TS(ev(a[0]));return X(t)?t:t.length;},RIGHT:SD(0),LEFT:SD(1),CONCAT:a=>{let s='';for(const x of a){const q=RO(x),vs=q?CO(q):[ev(x)];for(const v of vs){if(X(v))return v;s+=TS(v);}}return s;},MATCH:a=>{if(a.length<2||a.length>3)return VAL;const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=RO(a[1]);if(!q)return VAL;const t=a.length>2?W2(a[2]):1;if(X(t))return t;if(q.c1!==q.c2&&q.r1!==q.r2)return NA;const k=LK(v,CO(q),t);return k===-1?NA:k+1;},INDEX:a=>{if(a.length<2||a.length>3)return VAL;const q=RO(a[0]);if(!q)return VAL;const r=W2(a[1]);if(X(r))return r;const c=a[2]===undefined?1:W2(a[2]);if(X(c))return c;return r<1||c<1?VAL:r>q.r2-q.r1+1||c>q.c2-q.c1+1?RF:val(q.c1+c-1,q.r1+r-1);},VLOOKUP:a=>{if(a.length<3||a.length>4)return VAL;const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=RO(a[1]);if(!q)return VAL;const col=W2(a[2]);if(X(col))return col;const ap=a[3]===undefined?true:TB(ev(a[3]));if(X(ap))return ap;if(col<1)return VAL;if(col>q.c2-q.c1+1)return RF;const k=LK(v,CO({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),ap?1:0);if(k===-1)return NA;return val(q.c1+col-1,q.r1+k);},IF:a=>{if(a.length<2||a.length>3)return VAL;const c=TB(ev(a[0]));return X(c)?c:c?ev(a[1]):a[2]===undefined?false:ev(a[2]);},COUNT:a=>{let n=0;for(const x of a){const q=RO(x);if(q){for(const v of CO(q))if(typeof v==='number')n++;}else{const v=ev(x);if(v!==null&&typeof TN(v)==='number')n++;}}return n;},MAX:a=>AG(a,x=>x.length?Math.max(...x):0),MIN:a=>AG(a,x=>x.length?Math.min(...x):0),AVERAGE:a=>AG(a,x=>x.length?fin(RD(x)/x.length):DV),SUM:a=>AG(a,x=>fin(RD(x)))};
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return val(n[1],n[2]);
case 2:return VAL;
case 3:return NAM;
case 4:{const v=ev(n[2]);if(n[1]==='+')return v;const x=TN(v);return X(x)?x:-x||0;}
case 5:{const x=TN(ev(n[1]));return X(x)?x:x/100;}
case 6:return Object.hasOwn(FN,n[1])?FN[n[1]](n[2]):NAM;
case 7:return BO(n[1],ev(n[2]),ev(n[3]));}}
function BO(op,a,b){
if('&'===op){const s=TS(a);if(X(s))return s;const t=TS(b);return X(t)?t:s+t;}
if('=<>'.includes(op[0])){if(X(a))return a;if(X(b))return b;const o=OR(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
const x=TN(a);if(X(x))return x;const y=TN(b);if(X(y))return y;
if('/'===op&&y===0)return DV;
if('^'===op&&x===0)return y===0?NM:y<0?DV:0;
const r=op==='*'?x*y:op==='+'?x+y:op==='-'?x-y:op==='/'?x/y:x**y;
return r!==r?NM:fin(r);}
let val;
function run(text){const C=new Map(),od=[];
for(const ln of text.split('\n')){if(ln.length===0)continue;
const c=ln.charCodeAt(0)-64,tb=ln.indexOf('\t'),r=+ln.slice(1,tb),s=ln.slice(tb+1),x={c,r};
if(s[0]==='='){[x.a,x.q]=PS(s.slice(1));od.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s;
C.set(c+r*32,x);}
for(const f of od){const o=new Set();
for(const q of f.q)
if(q.length===2){const g=C.get(q[0]+q[1]*32);if(g&&g.a)o.add(g);}
else for(const g of od)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.add(g);
f.d=[...o];}
let nn=0;const st=[];
const vis=(v)=>{v.ix=v.lw=nn+=1;st.push(v);v.on=1;
for(const w of v.d)
if(w.ix===undefined){vis(w);v.lw=Math.min(v.lw,w.lw);}
else if(w.on)v.lw=Math.min(v.lw,w.ix);
if(v.lw===v.ix){const cp=[];let w;
do{w=st.pop();w.on=0;cp.push(w);}while(w!==v);
if(v.d.includes(v)||cp.length>1)for(const x of cp)x.y=1;}};
for(const f of od)if(f.ix===undefined)vis(f);
val=(c,r)=>{const x=C.get(c+r*32);if(!x)return null;if(!x.a)return x.v;if(x.y)return E('#CIRC!');if(x.v===undefined){const v=ev(x.a);x.v=v??0;}return x.v;};
const fmt=(v)=>X(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):String(v);
return od.map((x)=>`${String.fromCharCode(64+x.c)}${x.r}\t${fmt(val(x.c,x.r))}\n`).join('');}
for(const id of fs.readdirSync(IN)){fs.mkdirSync(OUT+'/'+id,{recursive:!0});fs.writeFileSync(OUT+'/'+id+'/values.txt',run(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')));}
