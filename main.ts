import fs from'node:fs';
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),VAL=E('#VALUE!'),NA=E('#N/A'),NM=E('#NUM!'),DV=E('#DIV/0!'),RF=E('#REF!'),NAM=E('#NAME?');
const X=v=>v?.e!==undefined;
const fin=x=>isFinite(x)?x:NM,FL=Math.floor;
const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function PS(s){const tk=[],refs=[];RX.lastIndex=0;let m;
while(m=RX.exec(s))tk.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);
let i=0;const OP=v=>tk[i]&&tk[i][0]==='o'&&tk[i][1]===v;
const BN=(nx,ops)=>()=>{let a=nx();while(tk[i]&&tk[i][0]==='o'&&ops.includes(tk[i][1]))a=['b',tk[i++][1],a,nx()];return a;};
const CL=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const PR=()=>{const u=tk[i++];
if(u[0]==='n'||u[0]==='s')return['l',u[1]];
if(u[0]==='r'){const p=u[1].split(':');
if(!p[1]){const[c,r]=CL(p[0]);refs.push([c,r]);return['f',c,r];}
const a=CL(p[0]),b=CL(p[1]),A=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];refs.push(A);return['g',...A];}
if(u[0]==='o'){const e=cmp();return i++,e;}
if(OP('(')){i++;const a=[];if(!OP(')')){a.push(cmp());while(OP(','))a.push(cmp(i++));}i++;return['c',u[1],a];}
return u[1]==='TRUE'?['l',true]:u[1]==='FALSE'?['l',false]:['m',u[1]];};
const un=()=>{if(OP('-')||OP('+'))return['u',tk[i++][1],un()];let a=PR();while(OP('%')){i++;a=['%',a];}return a;};
const cmp=BN(BN(BN(BN(BN(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return[cmp(),refs];}
const SD=l=>a=>{if(!a.length||a.length>2)return VAL;const t=TS(ev(a[0]));if(X(t))return t;const n=a.length===2?W2(a[1]):1;if(X(n))return n;if(n<0)return VAL;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const PT=k=>a=>{if(a.length!==1)return VAL;const n=TN(ev(a[0]));if(X(n))return n;const s=FL(n);if(s<61||s>2958465)return NM;const d=new Date(s*864e5-22091616e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const TN=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v==='boolean')return+v;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?(m[2]?+m[1]/100:+m[1]):VAL;};
const TS=v=>typeof v==='string'?v:v===null?'':X(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const TB=v=>{if(typeof v==='boolean')return v;if(X(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:VAL;};
const RK=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const OR=(a,b)=>{if(a===null)a=[0,'',false][RK(b)];else if(b===null)b=[0,'',false][RK(a)];if(RK(a)!==RK(b))return RK(a)<RK(b)?-1:1;if(RK(a)===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}const x=Number(a),y=Number(b);return x<y?-1:x>y?1:0;};
const RO=n=>n[0]<'h'&&n[0]>'e'?{c1:n[1],r1:n[2],c2:n[3]??n[1],r2:n[4]??n[2]}:null;
const CO=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(val(c,r));return o;};
const NU=a=>{const o=[];for(const x of a){const q=RO(x);if(q)for(const v of CO(q)){if(X(v))return v;if(typeof v==='number')o.push(v);}else{const v=TN(ev(x));if(X(v))return v;o.push(v);}}return o;};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||RK(x)!==RK(v))continue;const o=OR(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const WH=v=>X(v)?v:Math.trunc(v),W2=x=>WH(TN(ev(x))),RD=x=>x.reduce((p,q)=>p+q,0);
const AG=(a,f)=>{const x=NU(a);return X(x)?x:f(x);};
const FN={SUM:a=>AG(a,x=>fin(RD(x))),AVERAGE:a=>AG(a,x=>x.length?fin(RD(x)/x.length):DV),MIN:a=>AG(a,x=>x.length?Math.min(...x):0),MAX:a=>AG(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=RO(x);if(q){for(const v of CO(q))if(typeof v==='number')n++;continue;}const v=ev(x);if(typeof v==='string'?!X(TN(v)):v!==null&&!X(v))n++;}return n;},IF:a=>{if(a.length<2||a.length>3)return VAL;const c=TB(ev(a[0]));return X(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false;},VLOOKUP:a=>{if(a.length<3||a.length>4)return VAL;const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=RO(a[1]);if(!q)return VAL;const col=W2(a[2]);if(X(col))return col;const ap=a.length===4?TB(ev(a[3])):true;if(X(ap))return ap;if(col<1)return VAL;if(col>q.c2-q.c1+1)return RF;const k=LK(v,CO({...q,c2:q.c1}),ap?1:0);return k<0?NA:val(q.c1+col-1,q.r1+k);},INDEX:a=>{if(a.length<2||a.length>3)return VAL;const q=RO(a[0]);if(!q)return VAL;let row=W2(a[1]);if(X(row))return row;let col=1;if(a.length===3){col=W2(a[2]);if(X(col))return col;}else if(q.r1===q.r2&&q.c2>q.c1){col=row;row=1;}if(row<1||col<1)return VAL;if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return RF;return val(q.c1+col-1,q.r1+row-1);},MATCH:a=>{if(a.length<2||a.length>3)return VAL;const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=RO(a[1]);if(!q)return VAL;let t=1;if(a.length===3){t=W2(a[2]);if(X(t))return t;t=Math.sign(t);}if(q.r1!==q.r2&&q.c1!==q.c2)return NA;const k=LK(v,CO(q),t);return k<0?NA:k+1;},CONCAT:a=>{let s='';for(const x of a){const q=RO(x);for(const v of q?CO(q):[ev(x)]){const t=TS(v);if(X(t))return t;s+=t;}}return s;},LEFT:SD(1),RIGHT:SD(0),LEN:a=>{if(a.length!==1)return VAL;const t=TS(ev(a[0]));return X(t)?t:t.length;},DATE:a=>{if(a.length!==3)return VAL;const p=[];for(const x of a){const v=W2(x);if(X(v))return v;p.push(v);}if(p[0]<1900||p[0]>9999)return NM;const t=p[0]*12+p[1]-1,yy=FL(t/12),s=(Date.UTC(yy,t-yy*12,1)+22091616e5)/864e5+p[2]-1;return s<61||s>2958465?NM:s;},YEAR:PT(0),MONTH:PT(1),DAY:PT(2)};
function ev(n){switch(n[0]){
case'l':return n[1];
case'f':return val(n[1],n[2]);
case'g':return VAL;
case'm':return NAM;
case'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=TN(v);return X(x)?x:-x||0;}
case'%':{const x=TN(ev(n[1]));return X(x)?x:x/100;}
case'c':return Object.hasOwn(FN,n[1])?FN[n[1]](n[2]):NAM;
case'b':return BO(n[1],ev(n[2]),ev(n[3]));}}
function BO(op,a,b){
if(op==='&'){const s=TS(a);if(X(s))return s;const t=TS(b);return X(t)?t:s+t;}
if('=<>'.includes(op[0])){if(X(a))return a;if(X(b))return b;const o=OR(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
const x=TN(a);if(X(x))return x;const y=TN(b);if(X(y))return y;
if(op==='/'&&y===0)return DV;
if(op==='^'&&x===0)return y===0?NM:y<0?DV:0;
const r=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:op==='/'?x/y:x**y;
return r!==r?NM:fin(r);}
let val;
function run(text){const C=new Map(),od=[];
for(const ln of text.split('\n')){if(!ln)continue;
const tb=ln.indexOf('\t'),s=ln.slice(tb+1),c=ln.charCodeAt(0)-64,r=+ln.slice(1,tb),x={c,r};
if(s[0]==='='){[x.a,x.q]=PS(s.slice(1));od.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s;
C.set(r*32+c,x);}
for(const f of od){const o=new Set();
for(const q of f.q)
if(q.length===2){const g=C.get(q[1]*32+q[0]);if(g&&g.a)o.add(g);}
else for(const g of od)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.add(g);
f.d=[...o];}
let nn=0;const st=[];
const vis=v=>{v.ix=v.lw=nn++;st.push(v);v.on=1;
for(const w of v.d)
if(w.ix===undefined){vis(w);v.lw=Math.min(v.lw,w.lw);}
else if(w.on)v.lw=Math.min(v.lw,w.ix);
if(v.lw===v.ix){const cp=[];let w;
do{w=st.pop();w.on=0;cp.push(w);}while(w!==v);
if(cp.length>1||v.d.includes(v))for(const x of cp)x.y=1;}};
for(const f of od)if(f.ix===undefined)vis(f);
val=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.y)return E('#CIRC!');if(x.v===undefined){const v=ev(x.a);x.v=v===null?0:v;}return x.v;};
const fmt=v=>X(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):String(v);
return od.map(x=>`${String.fromCharCode(64+x.c)}${x.r}\t${fmt(val(x.c,x.r))}\n`).join('');}
for(const id of fs.readdirSync(IN)){fs.mkdirSync(OUT+'/'+id,{recursive:true});fs.writeFileSync(OUT+'/'+id+'/values.txt',run(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')));}
