const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];let sound=true;
const MN=[['beranda','🏠 BERANDA'],['Materi 1: Berpikir Komputasional',[['bk','Pengertian dan 4 Pilar'],['sd','Struktur Data'],['bool','Logika Boolean'],['alg','Algoritma']]],['Materi 2: Algoritma dan Pemrograman',[['prog','Scratch dan Blockly'],['konv','Konverter Bilangan']]],['kuis','🏆 Kuis'],['rgk','📝 Rangkuman']];
$('#nav').innerHTML=MN.map(m=>typeof m[1]=='string'?`<button data-p="${m[0]}">${m[1]}</button>`:`<button class="grp">${m[0]} ›</button><div class="sub">${m[1].map(c=>`<button data-p="${c[0]}">${c[1]}</button>`).join('')}</div>`).join('');
function go(id){$$('.page').forEach(e=>e.classList.toggle('on',e.id==id));$$('#nav [data-p]').forEach(b=>{const on=b.dataset.p==id;b.classList.toggle('on',on);if(on&&b.parentElement.classList.contains('sub'))b.parentElement.classList.add('open')});$('#side').classList.remove('show');scrollTo(0,0);beep(520)}
$('#nav').onclick=e=>{if(e.target.dataset.p)go(e.target.dataset.p);else if(e.target.classList.contains('grp'))e.target.nextElementSibling.classList.toggle('open')};go('beranda');
$('#hb').onclick=()=>{const s=$('#side');innerWidth<800?s.classList.toggle('show'):s.classList.toggle('hid')};
let ac;function beep(f=600,ok=true){if(!sound)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.12)}catch(e){}}
$$('.say').forEach(b=>b.onclick=()=>{speechSynthesis.cancel();if(!sound)return;const u=new SpeechSynthesisUtterance(b.parentElement.innerText.replace('🔊 Bacakan',''));u.lang='id-ID';u.rate=.95;speechSynthesis.speak(u)});
// Boolean
let A=0,B=0,op='AND';const F={AND:(a,b)=>a&b,OR:(a,b)=>a|b,NOT:a=>+!a,XOR:(a,b)=>a^b};
$('#ops').innerHTML=Object.keys(F).map(o=>`<button class="b alt op" data-o="${o}">${o}</button>`).join('');
function bres(){const r=F[op](A,B);$('#bres').textContent=op=='NOT'?`NOT ${A} = ${r}`:`${A} ${op} ${B} = ${r}`;$$('.op').forEach(b=>b.classList.toggle('on',b.dataset.o==op));beep(r?760:360)}
$$('.bit').forEach(b=>b.onclick=()=>{b.dataset.v=='A'?A=+!A:B=+!B;b.textContent=b.dataset.v=='A'?A:B;bres()});
$$('.op').forEach(b=>b.onclick=()=>{op=b.dataset.o;bres()});
$('#mk').onclick=()=>{let h=op=='NOT'?'<tr><th>A</th><th>NOT A</th></tr>':`<tr><th>A</th><th>B</th><th>A ${op} B</th></tr>`;
for(const a of[0,1])if(op=='NOT'){h+=`<tr><td>${a}</td><td>${F.NOT(a)}</td></tr>`;}else for(const b of[0,1])h+=`<tr class="${a==A&&b==B?'hl':''}"><td>${a}</td><td>${b}</td><td>${F[op](a,b)}</td></tr>`;$('#tt').innerHTML=h};bres();
// Terbesar
$('#mxb').onclick=()=>{const a=$('#mx').value.split(',').map(Number).filter(x=>!isNaN(x));if(!a.length)return;let m=a[0];a.forEach(x=>{if(x>m)m=x});$('#mxo').textContent='Terbesar: '+m;beep(700)};
// Flowchart
let T=[];const sleep=ms=>new Promise(r=>T.push(setTimeout(r,ms)));
function lit(i){$$('#fc div').forEach(d=>d.classList.remove('on'));if(i!=null)$('#f'+i).classList.add('on');beep(400+(i||0)*50)}
$('#rst').onclick=()=>{T.forEach(clearTimeout);T=[];lit(null);$('#fo').textContent='-';$('#n').value=4;run.id++};
async function run(){const id=++run.id,n=Math.max(1,Math.min(50,+$('#n').value||1));let t=0;$('#fo').textContent='...';
for(const s of[0,1,2]){lit(s);await sleep(500);if(id!=run.id)return}
for(let i=1;i<=n;i++){for(const s of[3,4,5]){if(i>3&&i<n)continue;lit(s);await sleep(350);if(id!=run.id)return}t+=i}
lit(3);await sleep(350);lit(6);$('#fo').textContent=`1 + 2 + ... + ${n} = ${t}`;await sleep(500);lit(7)}
run.id=0;$('#run').onclick=run;
// Prima
$('#prb').onclick=()=>{const n=+$('#pr').value;let p=n>1;for(let i=2;i<n;i++)if(n%i==0){p=false;break}$('#pro').textContent=p?`${n} adalah bilangan prima ✅`:`${n} bukan bilangan prima ❌`;beep(p?760:360)};
// Konverter
const rr=(a,b,c)=>$(a).onclick=()=>{$(b).innerHTML='';if(c)$(c).value=''};
$('#c1').onclick=()=>{const b=+$('#b1').value,s=$('#i1').value.trim();if(!s||[...s].some(d=>isNaN(d)||+d>=b)){$('#o1').innerHTML=`<p class="note">Masukkan digit 0 sampai ${b-1} saja.</p>`;return beep(300)}
let sum=0,h='<table><tr><th>Digit</th><th>Posisi</th><th>Perhitungan</th></tr>';[...s].forEach((d,i)=>{const p=s.length-1-i,v=d*b**p;sum+=v;h+=`<tr><td>${d}</td><td>${b}<sup>${p}</sup></td><td>${d} × ${b**p} = ${v}</td></tr>`});$('#o1').innerHTML=h+`</table><p class="out">Desimal: ${sum}</p>`;beep(700)};
rr('#r1','#o1','#i1');
$('#c2').onclick=()=>{let n=+$('#i2').value;const b=+$('#b2').value;if(!(n>=0)||n!=Math.floor(n))return beep(300);let h='<table><tr><th>Bagi</th><th>Hasil</th><th>Sisa</th></tr>',r='',x=n;if(!x)r='0';while(x>0){h+=`<tr><td>${x} ÷ ${b}</td><td>${Math.floor(x/b)}</td><td>${x%b}</td></tr>`;r=x%b+r;x=Math.floor(x/b)}$('#o2').innerHTML=h+`</table><p class="out">Hasil: ${r}</p>`;beep(700)};
rr('#r2','#o2','#i2');
$('#c3').onclick=()=>{const s=$('#i3').value.trim();if(!/^[01]+$/.test(s)){$('#o3').textContent='Isi dengan 0 dan 1 saja';return beep(300)}const k=[...s].filter(x=>x=='1').length;const p=$('#b3').value=='Even'?k%2:1-k%2;$('#o3').textContent=`Jumlah 1 = ${k}. Parity bit = ${p}. Data terkirim: ${s}${p}`;beep(700)};
// Kuis kelas
const Q=[['Memecah masalah besar menjadi bagian kecil disebut...',['Dekomposisi','Abstraksi','Algoritma'],0],['Struktur data yang punya akar, cabang, dan daun adalah...',['Graf','Pohon (Tree)','Tabel'],1],['Hasil 1 AND 0 adalah...',['1','0','2'],1],['Hasil 1 OR 0 adalah...',['1','0','Error'],0],['Simbol flowchart belah ketupat dipakai untuk...',['Mulai','Proses','Percabangan'],2],['"ULANGI 5 kali: lompat" adalah contoh...',['Perulangan','Percabangan','Input'],0],['Biner 101 sama dengan desimal...',['3','5','7'],1],['Parity bit dipakai untuk...',['Mempercepat internet','Mendeteksi kesalahan data','Menghapus data'],1]];
let qi=0;function showQ(){const q=Q[qi];$('#qz').innerHTML=`<b>Soal ${qi+1} dari ${Q.length}</b><p>${q[0]}</p>`+q[1].map((o,i)=>`<button class="opt" data-i="${i}">${'ABC'[i]}. ${o}</button>`).join('')+`<button class="b alt" id="rev">Tampilkan jawaban</button><button class="b" id="nx">${qi<Q.length-1?'Soal berikut':'Ulangi'}</button>`;
const mark=()=>$$('.opt')[q[2]].classList.add('ok');
$$('.opt').forEach(b=>b.onclick=()=>{if(+b.dataset.i==q[2]){b.classList.add('ok');beep(780)}else{b.classList.add('no');mark();beep(300)}});
$('#rev').onclick=()=>{mark();beep(600)};$('#nx').onclick=()=>{qi=(qi+1)%Q.length;showQ()}}showQ();
// Tambahan
function cb(c){$('#cbo').textContent=c=='hujan'?'JIKA hujan MAKA bawa payung ☂️':'JIKA TIDAK hujan MAKA pakai topi 🧢';beep(600)}
$('#jp').onclick=async()=>{for(let i=1;i<=5;i++){$('#jo').textContent=`🤸 ×${i}`;beep(300+i*80);await new Promise(r=>setTimeout(r,500))}$('#jo').textContent='Selesai: 5 lompatan ✅'};
let bt=Array(8).fill(0);function bdraw(){$('#bits').innerHTML=bt.map((v,i)=>`<div style="display:inline-block;text-align:center;margin:2px"><small>${2**(7-i)}</small><br><button class="b ${v?'':'alt'}" data-i="${i}">${v}</button></div>`).join('');const d=bt.reduce((s,v,i)=>s+v*2**(7-i),0);$('#bd').textContent=d;$('#bo').textContent=d.toString(8);$$('#bits button').forEach(b=>b.onclick=()=>{bt[b.dataset.i]^=1;beep(500+bt[b.dataset.i]*200);bdraw()})}
$('#br').onclick=()=>{bt.fill(0);bdraw()};bdraw();
Q.push(['Scratch menyusun program dengan...',['Mengetik kode panjang','Menyusun blok','Menggambar'],1],['Bilangan prima 7 habis dibagi oleh...',['1 dan 7 saja','2 dan 3','Semua angka'],0],['Oktal 17 sama dengan desimal...',['15','17','7'],0],['Desimal 6 dalam biner adalah...',['101','110','011'],1],['Data 1011 dengan even parity ditambah bit...',['0','1','2'],1],['Memecah program menjadi fungsi kecil disebut...',['Modularisasi','Kompilasi','Animasi'],0]);qi=0;showQ();
// Graf interaktif
const GN={Manado:[60,60],Airmadidi:[170,35],Bitung:[320,50],Tondano:[250,130],Tomohon:[110,150]};
const GE=[['Manado','Airmadidi'],['Manado','Tomohon'],['Airmadidi','Bitung'],['Airmadidi','Tondano'],['Tomohon','Tondano']];
const nb=n=>GE.filter(e=>e.includes(n)).map(e=>e[0]==n?e[1]:e[0]);let gp=[],gsel=null;
$('#gs').innerHTML=$('#ge').innerHTML=Object.keys(GN).map(n=>`<option>${n}</option>`).join('');$('#ge').selectedIndex=2;
function gdraw(){const on=(a,b)=>gp.some((x,i)=>gp[i+1]&&((x==a&&gp[i+1]==b)||(x==b&&gp[i+1]==a)));
$('#gsvg').innerHTML=GE.map(([a,b])=>`<line x1="${GN[a][0]}" y1="${GN[a][1]}" x2="${GN[b][0]}" y2="${GN[b][1]}" stroke="${on(a,b)?'#d99a00':'#9bc9a6'}" stroke-width="${on(a,b)?7:3}"/>`).join('')+Object.entries(GN).map(([n,[x,y]])=>`<g data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="24" fill="${gp.includes(n)||n==gsel?'#d99a00':'#1b6b3a'}"/><text x="${x}" y="${y+4}" fill="#fff" text-anchor="middle" font-size="10" font-weight="700">${n}</text></g>`).join('');
$$('#gsvg g').forEach(g=>g.onclick=()=>{gsel=g.dataset.n;gp=[];$('#go').textContent=`${gsel} terhubung langsung ke: ${nb(gsel).join(', ')}`;beep(600);gdraw()})}
$('#gb').onclick=()=>{const s=$('#gs').value,t=$('#ge').value,q=[[s]],seen=new Set([s]);gsel=null;gp=[];while(q.length){const p=q.shift(),l=p[p.length-1];if(l==t){gp=p;break}nb(l).forEach(x=>{if(!seen.has(x)){seen.add(x);q.push([...p,x])}})}
$('#go').textContent=gp.length?`Rute: ${gp.join(' → ')} (${gp.length-1} ruas jalan)`:'Rute tidak ditemukan';beep(gp.length?760:300);gdraw()};
$('#gr').onclick=()=>{gp=[];gsel=null;$('#go').textContent='Klik sebuah kota.';gdraw()};gdraw();
// Pohon interaktif
const T0=()=>[{id:0,p:null,l:'Sekolah'},{id:1,p:0,l:'Kelas 9A'},{id:2,p:0,l:'Kelas 9B'},{id:3,p:1,l:'Ani'},{id:4,p:1,l:'Budi'},{id:5,p:2,l:'Cici'}];
let TR=T0(),ts=null;const kids=i=>TR.filter(n=>n.p===i);
function tdraw(){let c=0;const pos={};(function f(i,d){const k=kids(i);if(!k.length)pos[i]=[c++,d];else{k.forEach(x=>f(x.id,d+1));pos[i]=[k.reduce((s,x)=>s+pos[x.id][0],0)/k.length,d]}})(0,0);const W=Math.max(c,1),X=v=>30+(340*(v+.5))/W,Y=d=>35+d*55;
$('#tsvg').innerHTML=TR.filter(n=>n.p!==null).map(n=>`<line x1="${X(pos[n.p][0])}" y1="${Y(pos[n.p][1])}" x2="${X(pos[n.id][0])}" y2="${Y(pos[n.id][1])}" stroke="#9bc9a6" stroke-width="3"/>`).join('')+TR.map(n=>`<g data-i="${n.id}" style="cursor:pointer"><circle cx="${X(pos[n.id][0])}" cy="${Y(pos[n.id][1])}" r="24" fill="${n.id===ts?'#d99a00':'#1b6b3a'}"/><text x="${X(pos[n.id][0])}" y="${Y(pos[n.id][1])+4}" fill="#fff" text-anchor="middle" font-size="9" font-weight="700">${n.l}</text></g>`).join('');
$$('#tsvg g').forEach(g=>g.onclick=()=>{ts=+g.dataset.i;const n=TR[ts],k=kids(ts),pr=TR.find(x=>x.id===n.p);let d=0,q=n;while(q.p!==null){q=TR.find(x=>x.id===q.p);d++}
$('#to').textContent=`${n.l}: ${n.p===null?'AKAR':k.length?'CABANG':'DAUN'} · induk: ${pr?pr.l:'tidak ada'} · anak: ${k.length?k.map(x=>x.l).join(', '):'tidak ada'} · tingkat ${d}`;beep(600);tdraw()})}
$('#ta').onclick=()=>{const v=$('#tn').value.trim();if(ts===null||!v){$('#to').textContent='Klik dulu simpul induk, lalu ketik nama.';return beep(300)}if(TR.length>=14){$('#to').textContent='Pohon sudah penuh. Tekan Reset.';return beep(300)}TR.push({id:TR.length,p:ts,l:v.slice(0,9)});$('#tn').value='';beep(780);tdraw()};
$('#tr').onclick=()=>{TR=T0();ts=null;$('#to').textContent='Klik sebuah simpul.';tdraw()};tdraw();
// Pop up motivasi
document.body.insertAdjacentHTML('beforeend','<div id="pop" role="dialog" aria-modal="true"><div class="box"><div class="e" id="pe"></div><h2 id="pt" style="border:0"></h2><p id="px"></p><button class="b" id="pc">Lanjut belajar</button></div></div>');
const shown=new Set();
function pop(k,e,t,x,force){if(shown.has(k)&&!force)return;shown.add(k);$('#pe').textContent=e;$('#pt').textContent=t;$('#px').textContent=x;$('#pop').classList.add('on');beep(880);if(sound){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t+'. '+x);u.lang='id-ID';speechSynthesis.speak(u)}$('#pc').focus()}
$('#pc').onclick=()=>{$('#pop').classList.remove('on');speechSynthesis.cancel()};
document.addEventListener('keydown',e=>{if(e.key=='Escape')$('#pc').click()});
const M={
 mk:['🎯','Keren!','Kamu sudah paham tabel kebenaran. Logika Boolean adalah dasar semua komputer di dunia.'],
 gb:['🗺️','Rute ketemu!','Seperti inilah aplikasi peta bekerja. Kamu baru saja memakai graf!'],
 ta:['🌱','Pohonmu tumbuh!','Folder di laptopmu juga tersusun seperti pohon. Terus eksplorasi!'],
 run:['🚀','Algoritma berhasil jalan!','Setiap program hebat dimulai dari langkah-langkah kecil seperti ini.'],
 jp:['🤸','Perulangan selesai!','Komputer tidak pernah bosan mengulang. Kamu bisa memanfaatkannya.'],
 prb:['🔍','Hebat!','Bilangan prima itu unik. Coba angka lain dan temukan polanya.'],
 c1:['🧮','Konversi berhasil!','Biner adalah bahasa komputer, dan kamu mulai bisa membacanya.'],
 c2:['🔄','Mantap!','Kamu sudah bisa menerjemahkan angka ke bahasa komputer.'],
 c3:['🛡️','Data aman!','Parity bit membantu menjaga data tetap benar. Kerja bagus!']};
for(const k in M)document.getElementById(k).addEventListener('click',()=>{const d=()=>pop(k,...M[k]);if(k=='gb')gp.length&&d();else if(k=='run')setTimeout(d,4500);else if(k=='jp')setTimeout(d,3200);else setTimeout(d,500)});
// Skor kuis
let ans=new Set(),sc=0;
$('#qz').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||ans.has(qi))return;ans.add(qi);if(b.classList.contains('ok'))sc++;
 if(ans.size==Q.length){const p=Math.round(sc/Q.length*100);const m=p>=80?['🏆','Luar biasa!',`Skormu ${sc} dari ${Q.length}. Kamu siap jadi programmer hebat!`]:p>=50?['🌟','Bagus sekali!',`Skormu ${sc} dari ${Q.length}. Sedikit lagi sempurna. Coba ulangi!`]:['💪','Jangan menyerah!',`Skormu ${sc} dari ${Q.length}. Salah itu bagian dari belajar. Baca materinya lagi, lalu coba lagi!`];
 setTimeout(()=>pop('q'+Date.now(),...m,true),700);ans=new Set();sc=0}});
// Musik latar
document.body.insertAdjacentHTML('beforeend',`<div id="mf"><div id="mp"><b>🎵 Musik belajar</b><select id="ms"><option value="">Mati</option><option value="santai">Santai (pad lembut)</option><option value="lofi">Lofi (tenang)</option><option value="semangat">Semangat (energik)</option><option value="hujan">Suara hujan</option><option value="file">Dari file saya...</option></select><input type="file" id="mfile" accept="audio/*" style="display:none"><label>Volume <input type="range" id="mv" min="0" max="100" value="40"></label><small>Lagu bawaan dibuat otomatis oleh browser dan bebas hak cipta. Untuk lagu favorit, pilih "Dari file saya".</small></div><button id="mb" aria-label="Musik">🎵</button></div>`);
const P=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],TK={santai:{ms:3500,w:'sine',a:0,d:4.5,p:[[48,55,64],[45,52,60,64],[41,48,57,60],[43,50,59,62]]},lofi:{ms:430,w:'triangle',a:1,d:.7,p:P},semangat:{ms:230,w:'square',a:1,d:.22,p:P}};
let mT,mg,mAud,mSrc,mt=0;const vol=()=>$('#mv').value/100;
function mstop(){clearInterval(mT);mT=null;try{mSrc&&mSrc.stop()}catch(e){}mSrc=null;if(mAud){mAud.pause();mAud=null}}
function mstart(n){mstop();if(!n)return;ac=ac||new AudioContext();ac.resume();mg=mg||ac.createGain();mg.connect(ac.destination);mg.gain.value=vol()*.25;
 if(n=='hujan'){const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;mSrc=ac.createBufferSource();mSrc.buffer=b;mSrc.loop=true;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=1200;mSrc.connect(f);f.connect(mg);mSrc.start();return}
 const t=TK[n];mt=0;const play=()=>{const c=t.p[(t.a?Math.floor(mt/8):mt)%t.p.length],ns=t.a?[c[mt%c.length]+12]:c;ns.forEach(m=>{const o=ac.createOscillator(),g=ac.createGain(),n0=ac.currentTime;o.type=t.w;o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(0,n0);g.gain.linearRampToValueAtTime(.5,n0+.05);g.gain.linearRampToValueAtTime(0,n0+t.d);o.connect(g);g.connect(mg);o.start(n0);o.stop(n0+t.d+.05)});mt++};play();mT=setInterval(play,t.ms)}
$('#mb').onclick=()=>$('#mp').classList.toggle('on');
$('#ms').onchange=e=>{const v=e.target.value;$('#mfile').style.display=v=='file'?'block':'none';v=='file'?mstop():mstart(v)};
$('#mfile').onchange=e=>{const f=e.target.files[0];if(!f)return;mstop();mAud=new Audio(URL.createObjectURL(f));mAud.loop=true;mAud.volume=vol();mAud.play()};
$('#mv').oninput=()=>{if(mg)mg.gain.value=vol()*.25;if(mAud)mAud.volume=vol()};
