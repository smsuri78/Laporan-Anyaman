const KEY="laporanAnyaman_v1";
const $=id=>document.getElementById(id);
let reports=JSON.parse(localStorage.getItem(KEY)||"[]");
const today=new Date(); $("date").value=[today.getFullYear(),String(today.getMonth()+1).padStart(2,"0"),String(today.getDate()).padStart(2,"0")].join("-");
const rupiah=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(n)||0);
function save(){localStorage.setItem(KEY,JSON.stringify(reports));render()}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function totals(){return reports.reduce((a,r)=>{a.received+=r.received;a.done+=r.done;a.progress+=Math.max(0,r.received-r.done);return a},{received:0,done:0,progress:0})}
function render(){
 const t=totals();$("totalReceived").textContent=t.received.toLocaleString("id-ID");$("totalDone").textContent=t.done.toLocaleString("id-ID");$("totalProgress").textContent=t.progress.toLocaleString("id-ID");
 const q=$("search").value.toLowerCase();const rows=reports.filter(r=>(r.worker+" "+r.product).toLowerCase().includes(q)).sort((a,b)=>b.date.localeCompare(a.date));
 $("recordCount").textContent=reports.length+" data";
 $("reportList").innerHTML=rows.length?rows.map(r=>`<article class="report"><div class="report-top"><div><h3>${esc(r.product)}</h3><div class="meta">${esc(r.worker)} · ${formatDate(r.date)}</div></div><span class="status ${r.status==="Tertunda"?"late":r.status==="Dalam proses"?"pending":""}">${esc(r.status)}</span></div><div class="report-bottom"><span>Diterima <strong>${r.received}</strong> · Selesai <strong>${r.done}</strong> · Sisa <strong>${Math.max(0,r.received-r.done)}</strong></span><button class="delete" data-delete="${r.id}">Hapus</button></div><div class="meta" style="margin-top:8px">Upah: ${rupiah(r.wage*r.done)} ${r.notes?"· "+esc(r.notes):""}</div></article>`).join(""):`<div class="empty">Belum ada laporan. Silakan tambahkan data produksi pertama.</div>`;
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function formatDate(s){return new Date(s+"T00:00:00").toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"})}
$("reportForm").addEventListener("submit",e=>{
 e.preventDefault();const received=Number($("received").value),done=Number($("done").value);
 if(done>received){toast("Jumlah selesai tidak boleh melebihi jumlah diterima.");return}
 reports.push({id:Date.now().toString(),date:$("date").value,worker:$("worker").value.trim(),product:$("product").value.trim(),received,done,wage:Number($("wage").value)||0,status:$("status").value,notes:$("notes").value.trim()});
 save();$("reportForm").reset();$("date").value=[today.getFullYear(),String(today.getMonth()+1).padStart(2,"0"),String(today.getDate()).padStart(2,"0")].join("");$("done").value=0;toast("Laporan berhasil disimpan di HP.");
});
$("reportList").addEventListener("click",e=>{const id=e.target.dataset.delete;if(id&&confirm("Hapus laporan ini?")){reports=reports.filter(r=>r.id!==id);save();toast("Laporan dihapus.")}});
$("search").addEventListener("input",render);
function csv(){const head=["Tanggal","Pengrajin","Jenis Anyaman","Diterima","Selesai","Sisa","Upah per pcs","Total Upah","Status","Catatan"];const lines=[head,...reports.map(r=>[r.date,r.worker,r.product,r.received,r.done,Math.max(0,r.received-r.done),r.wage,r.wage*r.done,r.status,r.notes])];return "\ufeff"+lines.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(";")).join("\n")}
$("exportBtn").onclick=()=>{if(!reports.length){toast("Belum ada data untuk diunduh.");return}const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv()],{type:"text/csv;charset=utf-8"}));a.download="laporan-anyaman.csv";a.click();URL.revokeObjectURL(a.href);toast("File CSV berhasil dibuat.")};
function summary(){const t=totals();return `*LAPORAN PRODUKSI ANYAMAN ROTAN*\nTanggal rekap: ${new Date().toLocaleDateString("id-ID")}\n\nTotal diterima: ${t.received} pcs\nTotal selesai: ${t.done} pcs\nDalam proses: ${t.progress} pcs\nJumlah catatan: ${reports.length}\n\nDibuat melalui aplikasi Laporan Anyaman.`}
$("shareBtn").onclick=()=>{if(!reports.length){toast("Belum ada laporan untuk dibagikan.");return}const msg=summary();const url="https://wa.me/?text="+encodeURIComponent(msg);window.open(url,"_blank")};
$("printBtn").onclick=()=>{if(!reports.length){toast("Belum ada laporan untuk dicetak.");return}window.print()};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
render();