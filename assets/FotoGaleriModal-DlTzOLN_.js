import{c as n,e as r,l as e,m as u,u as d,p as s,y as X,v as G,N as ce,F as M,G as T,V as Ae,f as y,q as $,r as f,A as O,w as Le,n as Re,L as te,x as Ne,s as W,U as de,K as ve,k as Ue}from"./vendor-core-JYnh9l1B.js";import{c as Ke,b as ot}from"./index-CF8eu4rd.js";import{_ as lt}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{ax as pe,ak as Ve,al as He,X as se,C as Ie,aG as nt,aE as Ge,aI as ue,ay as ae,R as Oe,L as Je,a3 as rt,aJ as he,D as Ee,ai as it,aK as dt,aL as ut,a5 as ct,a6 as pt}from"./vendor-icons-DQvcpxvo.js";const bt={key:0,class:"fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"},xt={class:"px-5 py-3.5 bg-gradient-to-r from-[#1a4845] via-[#245f5a] to-[#308e87] text-white flex items-center justify-between shrink-0 shadow-md"},ft={class:"flex items-center space-x-3 min-w-0 pr-2"},vt={class:"w-8 h-8 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0"},ht={class:"min-w-0"},mt={class:"text-[10.5px] text-emerald-100/80 font-medium truncate"},gt={class:"flex items-center space-x-1 shrink-0"},kt=["title"],wt={class:"px-5 py-3 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0"},_t={class:"flex flex-wrap items-center gap-3"},yt={class:"flex items-center space-x-2"},$t=["value"],jt={class:"flex items-center space-x-2 cursor-pointer select-none"},Ft={class:"flex items-center space-x-2 cursor-pointer select-none"},Ct={key:0,class:"flex items-center space-x-1.5 bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700"},Pt={class:"flex items-center space-x-2 ml-auto"},Bt={class:"flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-100 dark:bg-slate-950/70 custom-scrollbar flex justify-center"},Dt={id:"print-document-container",class:"w-full max-w-[850px] bg-white text-slate-900 shadow-xl border border-slate-200 p-8 sm:p-12 space-y-6 text-xs transition-all"},Mt={class:"text-center space-y-1"},Tt={class:"text-xs font-bold text-slate-700"},St={class:"rounded-xl border border-slate-300 p-3.5 bg-slate-50/50 space-y-1.5 text-xs"},zt={class:"grid grid-cols-1 sm:grid-cols-12 gap-1.5"},At={class:"sm:col-span-9 font-black text-slate-900"},Lt={key:0,class:"grid grid-cols-1 sm:grid-cols-12 gap-1.5"},Rt={class:"sm:col-span-9 font-mono font-bold text-slate-900"},Nt={class:"grid grid-cols-1 sm:grid-cols-12 gap-1.5"},Ut={class:"sm:col-span-9 font-bold text-slate-900"},Kt={class:"grid grid-cols-1 sm:grid-cols-12 gap-1.5"},It={class:"sm:col-span-9 font-bold font-mono text-slate-900"},Gt={class:"grid grid-cols-1 sm:grid-cols-12 gap-1.5"},Ot={class:"sm:col-span-9 font-bold text-slate-900"},Jt={key:0,class:"space-y-2"},Et={class:"overflow-x-auto border border-slate-300 rounded-lg"},Vt={class:"w-full text-left text-[11px] border-collapse"},Ht={class:"divide-y divide-slate-200"},Wt={class:"p-2 text-center font-bold border-r border-slate-300"},Xt={class:"p-2 font-bold border-r border-slate-300"},Qt={class:"p-2 text-center font-mono border-r border-slate-300"},Zt={class:"p-2 text-center font-mono font-bold border-r border-slate-300"},qt={class:"p-2 text-right font-mono border-r border-slate-300"},Yt={class:"p-2 text-center font-bold"},ea={key:1,class:"space-y-6 pt-2"},ta={class:"flex items-center justify-between bg-slate-100 p-2.5 rounded-lg border border-slate-300"},aa={class:"flex items-center space-x-2"},sa={class:"font-black text-xs text-slate-900"},oa={class:"px-2 py-0.5 rounded text-[10px] font-black bg-slate-200 text-slate-800"},la={class:"font-bold text-[10.5px] text-slate-600 font-mono"},na={class:"h-44 bg-slate-200 overflow-hidden relative flex items-center justify-center"},ra=["src","alt"],ia={class:"absolute top-1.5 left-1.5 bg-slate-900/80 text-white px-2 py-0.5 rounded text-[9.5px] font-bold"},da={class:"p-2.5 space-y-1 text-[10px] flex-1 flex flex-col justify-between"},ua={class:"font-bold text-slate-900 leading-snug line-clamp-2"},ca={class:"flex items-center justify-between pt-1 border-t border-slate-200 text-slate-500 font-mono text-[9px]"},pa={class:"font-bold text-slate-700"},ba={key:0,class:"p-8 text-center border-2 border-dashed border-slate-300 rounded-xl text-slate-500 text-xs italic"},xa={__name:"FotoKronologiPrintModal",props:{show:{type:Boolean,default:!1},pekerjaan:{type:Object,default:null},timeline:{type:Array,default:()=>[]},fotos:{type:Array,default:()=>[]},tahun:{type:Number,default:2027}},emits:["close"],setup(k,{emit:me}){const v=k,J=f(!1),R=f("all"),m=f(!0),S=f(!0),P=f(2),x=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],B=h=>h==null||isNaN(h)?"0":Number(h).toLocaleString("id-ID"),z=O(()=>{if(R.value==="all")return v.timeline;if(R.value==="with_photos")return v.timeline.filter(l=>l.foto_count>0);const h=Number(R.value);return v.timeline.filter(l=>l.bulan===h)}),F=O(()=>z.value.filter(h=>h.foto_count>0&&h.fotos&&h.fotos.length>0)),N=O(()=>F.value.reduce((h,l)=>h+(l.foto_count||0),0)),Q=()=>{var A,K,E,w,i;if(!document.getElementById("print-document-container")){window.print();return}const l=window.open("","_blank","width=1000,height=800");if(!l){alert("Harap izinkan popup pada browser untuk mencetak dokumen.");return}const U=`Kronologi_Progres_${((A=v.pekerjaan)==null?void 0:A.nomor_pekerjaan)||"Pekerjaan"}_${v.tahun}`;l.document.write(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>${U}</title>
      <style>
        @page {
          size: A4 portrait;
          margin: 12mm 12mm 15mm 12mm;
        }
        * {
          box-sizing: border-box;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          color: #0f172a;
          background: #ffffff;
          margin: 0;
          padding: 0;
          font-size: 11px;
          line-height: 1.4;
        }
        .print-container {
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
        }
        .doc-title {
          text-align: center;
          margin: 10px 0 14px 0;
        }
        .doc-title h3 {
          font-size: 13px;
          font-weight: 900;
          text-transform: uppercase;
          text-decoration: underline;
          margin: 0 0 3px 0;
        }
        .doc-title p {
          margin: 0;
          font-weight: bold;
          font-size: 11px;
        }
        .info-box {
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 10px 12px;
          background: #f8fafc;
          margin-bottom: 16px;
          font-size: 11px;
        }
        .info-row {
          display: flex;
          margin-bottom: 4px;
        }
        .info-row:last-child {
          margin-bottom: 0;
        }
        .info-label {
          width: 180px;
          font-weight: bold;
          color: #475569;
        }
        .info-value {
          flex: 1;
          font-weight: 800;
          color: #0f172a;
        }
        .section-title {
          font-weight: 900;
          text-transform: uppercase;
          font-size: 11px;
          border-bottom: 1px solid #cbd5e1;
          padding-bottom: 4px;
          margin: 16px 0 8px 0;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 10px;
          margin-bottom: 14px;
        }
        th, td {
          border: 1px solid #cbd5e1;
          padding: 6px 8px;
        }
        th {
          background: #f1f5f9;
          font-weight: 900;
          text-align: center;
        }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .font-bold { font-weight: bold; }
        .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
        
        .month-group {
          margin-bottom: 18px;
          page-break-inside: avoid;
          break-inside: avoid;
        }
        .month-header {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 6px 10px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .month-header-title {
          font-weight: 900;
          font-size: 11px;
        }
        .month-badge {
          background: #e2e8f0;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 800;
          font-size: 9.5px;
          margin-left: 6px;
        }
        
        .photo-grid {
          display: grid;
          grid-gap: 10px;
          page-break-inside: avoid;
          break-inside: avoid;
        }
        .photo-grid.cols-2 {
          grid-template-columns: repeat(2, 1fr);
        }
        .photo-grid.cols-3 {
          grid-template-columns: repeat(3, 1fr);
        }
        .photo-card {
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          overflow: hidden;
          background: #fff;
          page-break-inside: avoid;
          break-inside: avoid;
          display: flex;
          flex-direction: column;
        }
        .photo-img-wrapper {
          height: 160px;
          background: #e2e8f0;
          position: relative;
          overflow: hidden;
        }
        .photo-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .photo-badge-pos {
          position: absolute;
          top: 6px;
          left: 6px;
          background: rgba(15, 23, 42, 0.85);
          color: #fff;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 9px;
          font-weight: 800;
        }
        .photo-meta {
          padding: 8px;
          font-size: 9.5px;
        }
        .photo-caption {
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 4px;
          line-height: 1.3;
        }
        .photo-submeta {
          color: #64748b;
          font-size: 8.5px;
          border-top: 1px solid #f1f5f9;
          padding-top: 4px;
          display: flex;
          justify-content: space-between;
        }
        
        .doc-footer {
          margin-top: 20px;
          border-top: 1px solid #cbd5e1;
          padding-top: 6px;
          display: flex;
          justify-content: space-between;
          font-size: 8.5px;
          color: #94a3b8;
          font-family: monospace;
        }
      </style>
    </head>
    <body>
      <div class="print-container">
        <!-- JUDUL -->
        <div class="doc-title">
          <h3>Laporan Kronologi Progres Fisik &amp; Dokumentasi Foto</h3>
          <p>Tahun Anggaran ${v.tahun}</p>
        </div>

        <!-- INFO PEKERJAAN -->
        <div class="info-box">
          <div class="info-row">
            <div class="info-label">Nama Paket Pekerjaan</div>
            <div class="info-value">: ${((K=v.pekerjaan)==null?void 0:K.nama_pekerjaan)||"-"}</div>
          </div>
          ${(E=v.pekerjaan)!=null&&E.nomor_pekerjaan?`
            <div class="info-row">
              <div class="info-label">Nomor Pekerjaan</div>
              <div class="info-value">: #${v.pekerjaan.nomor_pekerjaan}</div>
            </div>
          `:""}
          <div class="info-row">
            <div class="info-label">Perangkat Daerah</div>
            <div class="info-value">: ${((w=v.pekerjaan)==null?void 0:w.nama_opd)||"-"}</div>
          </div>
          <div class="info-row">
            <div class="info-label">Pagu Anggaran</div>
            <div class="info-value font-mono">: Rp ${B((i=v.pekerjaan)==null?void 0:i.anggaran)}</div>
          </div>
          <div class="info-row">
            <div class="info-label">Total Foto Dokumentasi</div>
            <div class="info-value">: ${N.value} Foto</div>
          </div>
        </div>

        <!-- TABEL SUMMARY -->
        ${m.value?`
          <div class="section-title">I. Ringkasan Realisasi Fisik Bulanan</div>
          <table>
            <thead>
              <tr>
                <th style="width: 30px;">No</th>
                <th>Bulan</th>
                <th style="width: 85px;">Target Fisik</th>
                <th style="width: 85px;">Realisasi Fisik</th>
                <th style="width: 85px;">Deviasi Fisik</th>
                <th style="width: 120px;">Realisasi Keuangan</th>
                <th style="width: 70px;">Foto</th>
              </tr>
            </thead>
            <tbody>
              ${z.value.map(b=>{var Z,oe;const c=b.realisasi_fisik-b.target_fisik,C=c>0?"+":"",L=c>=0?"#15803d":"#b91c1c",I=(oe=(Z=b.fotos)==null?void 0:Z[0])!=null&&oe.keuangan_bulan?"Rp "+B(b.fotos[0].keuangan_bulan):"-";return`
                  <tr>
                    <td class="text-center font-bold">${b.bulan}</td>
                    <td class="font-bold">${b.bulan_nama}</td>
                    <td class="text-center font-mono">${b.target_fisik}%</td>
                    <td class="text-center font-mono font-bold">${b.realisasi_fisik}%</td>
                    <td class="text-center font-mono font-bold" style="color: ${L};">${C}${c.toFixed(2)}%</td>
                    <td class="text-right font-mono">${I}</td>
                    <td class="text-center font-bold">${b.foto_count>0?b.foto_count+" foto":"-"}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        `:""}

        <!-- FOTO SECTION -->
        ${S.value&&F.value.length>0?`
          <div class="section-title">II. Dokumentasi Foto Progres Fisik</div>
          ${F.value.map(b=>`
            <div class="month-group">
              <div class="month-header">
                <span class="month-header-title">
                  Bulan ${b.bulan_nama} ${v.tahun}
                  <span class="month-badge">Target: ${b.target_fisik}% &bull; Realisasi: ${b.realisasi_fisik}%</span>
                </span>
                <span style="font-weight: bold; font-size: 10px; color: #475569;">${b.foto_count} Foto</span>
              </div>
              <div class="photo-grid cols-${P.value}">
                ${b.fotos.map((c,C)=>`
                  <div class="photo-card">
                    <div class="photo-img-wrapper">
                      <img src="${c.file_path}" alt="${c.nama_file}">
                      <div class="photo-badge-pos">Fisik: ${c.fisik_bulan!==void 0?c.fisik_bulan+"%":"-"}</div>
                    </div>
                    <div class="photo-meta">
                      <div class="photo-caption">${c.keterangan||c.nama_file}</div>
                      <div class="photo-submeta">
                        <span>${c.tgl_upload_fmt||"-"}</span>
                        <span style="font-weight: bold;">#${C+1}</span>
                      </div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          `).join("")}
        `:""}

        <!-- FOOTER -->
        <div class="doc-footer">
          <span>Dicetak melalui SIMLABA Pemerintah Kota Tegal</span>
          <span>Halaman 1</span>
        </div>
      </div>
      <script>
        window.addEventListener('load', function() {
          setTimeout(function() {
            window.print();
          }, 400);
        });
      <\/script>
    </body>
    </html>
  `),l.document.close()};return(h,l)=>{var U,A,K,E,w;return k.show?(n(),r("div",bt,[e("div",{class:y(["bg-white dark:bg-[#141d30] border-2 border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col w-full max-w-5xl max-h-[94vh] overflow-hidden transition-all relative",J.value?"w-full h-full rounded-none max-w-none max-h-none":""])},[e("div",xt,[e("div",ft,[e("div",vt,[u(d(pe),{class:"w-4 h-4 text-emerald-300"})]),e("div",ht,[l[7]||(l[7]=e("h3",{class:"text-sm sm:text-base font-black tracking-tight truncate leading-tight"}," Cetak Kronologi Progres Fisik & Dokumentasi Foto ",-1)),e("p",mt,s((U=k.pekerjaan)==null?void 0:U.nama_pekerjaan)+" • T.A. "+s(k.tahun),1)])]),e("div",gt,[e("button",{type:"button",onClick:l[0]||(l[0]=i=>J.value=!J.value),class:"p-1.5 rounded-lg hover:bg-white/20 text-white transition-colors cursor-pointer",title:J.value?"Kecilkan":"Perbesar"},[J.value?(n(),X(d(Ve),{key:0,class:"w-4 h-4"})):(n(),X(d(He),{key:1,class:"w-4 h-4"}))],8,kt),e("button",{type:"button",onClick:l[1]||(l[1]=i=>h.$emit("close")),class:"p-1.5 rounded-lg hover:bg-rose-500/80 text-white transition-colors cursor-pointer",title:"Tutup Preview Cetak"},[u(d(se),{class:"w-4 h-4"})])])]),e("div",wt,[e("div",_t,[e("div",yt,[l[10]||(l[10]=e("span",{class:"font-bold text-slate-600 dark:text-slate-300 text-[11px]"},"Bulan:",-1)),G(e("select",{"onUpdate:modelValue":l[2]||(l[2]=i=>R.value=i),class:"px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold text-slate-800 dark:text-slate-200 text-xs focus:outline-none focus:border-[#308e87] cursor-pointer"},[l[8]||(l[8]=e("option",{value:"all"},"Semua Bulan (Januari - Desember)",-1)),l[9]||(l[9]=e("option",{value:"with_photos"},"Hanya Bulan yang Memiliki Foto",-1)),(n(),r(M,null,T(12,i=>e("option",{key:"opt-b-"+i,value:i}," Bulan "+s(i)+" ("+s(x[i-1])+") ",9,$t)),64))],512),[[ce,R.value]])]),e("label",jt,[G(e("input",{type:"checkbox","onUpdate:modelValue":l[3]||(l[3]=i=>m.value=i),class:"rounded border-slate-300 text-[#308e87] focus:ring-[#308e87] cursor-pointer"},null,512),[[Ae,m.value]]),l[11]||(l[11]=e("span",{class:"font-bold text-slate-700 dark:text-slate-300 text-[11px]"},"Tabel Ringkasan",-1))]),e("label",Ft,[G(e("input",{type:"checkbox","onUpdate:modelValue":l[4]||(l[4]=i=>S.value=i),class:"rounded border-slate-300 text-[#308e87] focus:ring-[#308e87] cursor-pointer"},null,512),[[Ae,S.value]]),l[12]||(l[12]=e("span",{class:"font-bold text-slate-700 dark:text-slate-300 text-[11px]"},"Dokumentasi Foto",-1))]),S.value?(n(),r("div",Ct,[e("button",{type:"button",onClick:l[5]||(l[5]=i=>P.value=2),class:y(["px-2 py-0.5 rounded-lg text-[10px] font-bold cursor-pointer transition-all",P.value===2?"bg-[#308e87] text-white":"text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"]),title:"2 Foto per baris (Ukuran Besar)"}," 2 Kolom ",2),e("button",{type:"button",onClick:l[6]||(l[6]=i=>P.value=3),class:y(["px-2 py-0.5 rounded-lg text-[10px] font-bold cursor-pointer transition-all",P.value===3?"bg-[#308e87] text-white":"text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"]),title:"3 Foto per baris (Kompak)"}," 3 Kolom ",2)])):$("",!0)]),e("div",Pt,[e("button",{type:"button",onClick:Q,class:"px-4 py-2 bg-gradient-to-r from-[#308e87] to-[#25736d] hover:from-[#25736d] hover:to-[#1a5651] text-white text-xs font-black rounded-xl shadow-md shadow-[#308e87]/20 flex items-center space-x-1.5 cursor-pointer active:scale-95 transition-all"},[u(d(pe),{class:"w-4 h-4"}),l[13]||(l[13]=e("span",null,"Cetak / Simpan PDF",-1))])])]),e("div",Bt,[e("div",Dt,[e("div",Mt,[l[14]||(l[14]=e("h3",{class:"text-sm sm:text-base font-black uppercase tracking-wide text-slate-950 underline decoration-2 underline-offset-4"}," Laporan Kronologi Progres Fisik & Dokumentasi Foto ",-1)),e("p",Tt," Tahun Anggaran "+s(k.tahun),1)]),e("div",St,[e("div",zt,[l[15]||(l[15]=e("span",{class:"sm:col-span-3 font-bold text-slate-600"},"Nama Paket Pekerjaan",-1)),e("span",At,": "+s((A=k.pekerjaan)==null?void 0:A.nama_pekerjaan),1)]),(K=k.pekerjaan)!=null&&K.nomor_pekerjaan?(n(),r("div",Lt,[l[16]||(l[16]=e("span",{class:"sm:col-span-3 font-bold text-slate-600"},"Nomor Pekerjaan",-1)),e("span",Rt,": #"+s(k.pekerjaan.nomor_pekerjaan),1)])):$("",!0),e("div",Nt,[l[17]||(l[17]=e("span",{class:"sm:col-span-3 font-bold text-slate-600"},"Perangkat Daerah",-1)),e("span",Ut,": "+s((E=k.pekerjaan)==null?void 0:E.nama_opd),1)]),e("div",Kt,[l[18]||(l[18]=e("span",{class:"sm:col-span-3 font-bold text-slate-600"},"Pagu Anggaran",-1)),e("span",It,": Rp "+s(B((w=k.pekerjaan)==null?void 0:w.anggaran)),1)]),e("div",Gt,[l[19]||(l[19]=e("span",{class:"sm:col-span-3 font-bold text-slate-600"},"Total Foto Tersimpan",-1)),e("span",Ot,": "+s(N.value)+" foto",1)])]),m.value?(n(),r("div",Jt,[l[21]||(l[21]=e("div",{class:"flex items-center justify-between"},[e("h4",{class:"font-black text-xs uppercase tracking-wider text-slate-900"}," I. Ringkasan Realisasi Fisik Bulanan ")],-1)),e("div",Et,[e("table",Vt,[l[20]||(l[20]=e("thead",null,[e("tr",{class:"bg-slate-100 border-b border-slate-300 text-slate-800 font-black text-center"},[e("th",{class:"p-2 border-r border-slate-300 w-10"},"No"),e("th",{class:"p-2 border-r border-slate-300"},"Bulan"),e("th",{class:"p-2 border-r border-slate-300 w-24"},"Target Fisik"),e("th",{class:"p-2 border-r border-slate-300 w-24"},"Realisasi Fisik"),e("th",{class:"p-2 border-r border-slate-300 w-24"},"Deviasi Fisik"),e("th",{class:"p-2 border-r border-slate-300 w-32"},"Realisasi Keuangan"),e("th",{class:"p-2 w-20"},"Foto")])],-1)),e("tbody",Ht,[(n(!0),r(M,null,T(z.value,i=>{var b,c;return n(),r("tr",{key:"sum-t-"+i.bulan,class:"hover:bg-slate-50 transition-colors"},[e("td",Wt,s(i.bulan),1),e("td",Xt,s(i.bulan_nama),1),e("td",Qt,s(i.target_fisik)+"%",1),e("td",Zt,s(i.realisasi_fisik)+"%",1),e("td",{class:y(["p-2 text-center font-mono font-bold border-r border-slate-300",i.realisasi_fisik-i.target_fisik>=0?"text-emerald-700":"text-rose-700"])},s(i.realisasi_fisik-i.target_fisik>0?"+":"")+s((i.realisasi_fisik-i.target_fisik).toFixed(2))+"% ",3),e("td",qt,s((c=(b=i.fotos)==null?void 0:b[0])!=null&&c.keuangan_bulan?"Rp "+B(i.fotos[0].keuangan_bulan):"-"),1),e("td",Yt,s(i.foto_count>0?i.foto_count+" foto":"-"),1)])}),128))])])])])):$("",!0),S.value?(n(),r("div",ea,[l[22]||(l[22]=e("div",{class:"flex items-center justify-between border-b border-slate-300 pb-1.5"},[e("h4",{class:"font-black text-xs uppercase tracking-wider text-slate-900"}," II. Dokumentasi Foto Progres Fisik ")],-1)),(n(!0),r(M,null,T(F.value,i=>(n(),r("div",{key:"print-group-"+i.bulan,class:"space-y-3 break-inside-avoid"},[e("div",ta,[e("div",aa,[e("span",sa," Bulan "+s(i.bulan_nama)+" "+s(k.tahun),1),e("span",oa," Target: "+s(i.target_fisik)+"% • Realisasi: "+s(i.realisasi_fisik)+"% ",1)]),e("span",la,s(i.foto_count)+" Foto Dokumentasi ",1)]),e("div",{class:y(["grid gap-3.5",P.value===2?"grid-cols-2":"grid-cols-3"])},[(n(!0),r(M,null,T(i.fotos,(b,c)=>(n(),r("div",{key:"p-foto-"+b.id,class:"rounded-xl border border-slate-300 overflow-hidden bg-slate-50 flex flex-col break-inside-avoid"},[e("div",na,[e("img",{src:b.file_path,alt:b.nama_file,class:"w-full h-full object-cover",loading:"lazy"},null,8,ra),e("div",ia," Fisik: "+s(b.fisik_bulan!==void 0?b.fisik_bulan+"%":"-"),1)]),e("div",da,[e("div",null,[e("p",ua,s(b.keterangan||b.nama_file),1)]),e("div",ca,[e("span",null,s(b.tgl_upload_fmt||"-"),1),e("span",pa,"#"+s(c+1),1)])])]))),128))],2)]))),128)),F.value.length===0?(n(),r("div",ba," Tidak ada dokumentasi foto yang ditemukan untuk pilihan filter bulan ini. ")):$("",!0)])):$("",!0),l[23]||(l[23]=e("div",{class:"pt-4 border-t border-slate-200 flex items-center justify-between text-[9px] text-slate-400 font-mono"},[e("span",null,"Dicetak melalui SIMLABA Pemerintah Kota Tegal"),e("span",null,"Halaman 1")],-1))])])],2)])):$("",!0)}}},fa=lt(xa,[["__scopeId","data-v-f0f7b815"]]),va={key:0,class:"fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"},ha={class:"px-6 py-4 bg-gradient-to-r from-[#1a4845] via-[#245f5a] to-[#308e87] text-white flex items-center justify-between shrink-0 shadow-md"},ma={class:"flex items-center space-x-3 min-w-0 pr-2"},ga={class:"w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 shadow-xs"},ka={class:"min-w-0"},wa={class:"flex items-center space-x-2"},_a={key:0,class:"text-xs font-mono font-bold text-emerald-200"},ya=["title"],$a={class:"text-[11px] text-emerald-100/80 font-medium truncate"},ja={key:0,class:"ml-1 font-mono"},Fa={class:"flex items-center space-x-1 shrink-0"},Ca=["title"],Pa={class:"flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-6 pt-2 shrink-0 gap-2"},Ba={class:"flex space-x-1 overflow-x-auto"},Da={class:"ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-black bg-[#308e87]/10 text-[#308e87] dark:text-[#3aada4]"},Ma={class:"flex items-center space-x-2 pb-2 sm:pb-0"},Ta=["disabled"],Sa=["disabled"],za={class:"flex-1 overflow-y-auto p-6"},Aa={key:0,class:"py-24 text-center space-y-3"},La={key:1,class:"space-y-5 animate-in fade-in duration-150"},Ra={class:"flex flex-col md:flex-row md:items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800"},Na={class:"flex items-center space-x-1.5 overflow-x-auto pb-1 md:pb-0 text-xs"},Ua=["onClick"],Ka={class:"text-[10px] opacity-75 ml-0.5"},Ia={class:"relative min-w-[220px]"},Ga={key:0,class:"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"},Oa=["onClick"],Ja=["src","alt"],Ea={class:"absolute top-2 left-2 flex items-center space-x-1.5 z-10"},Va={class:"px-2 py-0.5 rounded-lg text-[10px] font-black bg-slate-950/75 text-white backdrop-blur-xs shadow-xs"},Ha={key:0,class:"px-2 py-0.5 rounded-lg text-[10px] font-black bg-emerald-600/90 text-white shadow-xs"},Wa={class:"absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2 z-20"},Xa=["onClick"],Qa=["href","download"],Za=["onClick"],qa={class:"p-3 space-y-1.5 flex-1 flex flex-col justify-between"},Ya=["title"],es={class:"text-[10px] text-slate-400 font-medium mt-1"},ts={key:0,class:"opacity-80"},as={class:"flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 font-mono font-bold"},ss={class:"text-[#308e87]"},os={key:1,class:"py-16 text-center bg-slate-50 dark:bg-slate-900/40 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-8 space-y-3"},ls={class:"w-16 h-16 rounded-2xl bg-[#308e87]/10 text-[#308e87] flex items-center justify-center mx-auto"},ns={class:"space-y-1"},rs={class:"text-xs text-slate-400 max-w-sm mx-auto font-medium"},is={key:2,class:"space-y-6 animate-in fade-in duration-150"},ds={class:"p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"},us={class:"flex items-center space-x-2"},cs={class:"font-black text-xs text-slate-800 dark:text-slate-200"},ps={class:"flex items-center space-x-3"},bs={class:"text-[11px] font-bold text-slate-400"},xs={class:"relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-[#308e87] before:via-emerald-400 before:to-slate-300 dark:before:to-slate-700"},fs={class:"flex flex-wrap items-center justify-between gap-2 bg-slate-100/80 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700"},vs={class:"flex items-center space-x-2.5"},hs={class:"font-black text-xs text-slate-900 dark:text-white"},ms={class:"flex items-center space-x-2"},gs={class:"text-[10px] font-bold text-slate-400"},ks=["onClick"],ws={key:0,class:"grid grid-cols-2 sm:grid-cols-4 gap-3"},_s=["onClick"],ys=["src","alt"],$s={class:"absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white space-x-2"},js={class:"p-2 bg-white dark:bg-slate-900 text-[10px]"},Fs=["title"],Cs={class:"text-slate-400 font-mono text-[9px]"},Ps={key:1,class:"p-3 text-center text-slate-400 text-xs italic bg-slate-50/50 dark:bg-slate-900/20 rounded-xl border border-dashed border-slate-200 dark:border-slate-800"},Bs={key:3,class:"space-y-6 animate-in fade-in duration-150"},Ds={class:"p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-950 dark:text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs"},Ms={class:"flex items-center space-x-2"},Ts={class:"grid grid-cols-1 sm:grid-cols-2 gap-4"},Ss={class:"p-4 rounded-2xl border-2 border-slate-200 dark:border-slate-800 space-y-2 bg-slate-50 dark:bg-slate-900/50"},zs=["value"],As={class:"p-4 rounded-2xl border-2 border-slate-200 dark:border-slate-800 space-y-2 bg-slate-50 dark:bg-slate-900/50"},Ls=["value"],Rs={key:0,class:"space-y-3"},Ns=["src","alt"],Us=["src","alt"],Ks={class:"w-8 h-8 rounded-full bg-white text-slate-800 shadow-xl flex items-center justify-center font-bold text-xs pointer-events-auto border-2 border-slate-300"},Is={class:"absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-white px-3 py-1.5 rounded-xl border border-white/20 text-xs font-black z-20 pointer-events-none"},Gs={class:"absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md text-white px-3 py-1.5 rounded-xl border border-white/20 text-xs font-black z-20 pointer-events-none"},Os={class:"flex items-center justify-between text-xs text-slate-500 font-bold px-2"},Js={key:1,class:"py-16 text-center bg-slate-50 dark:bg-slate-900/40 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-8 space-y-2"},Es={key:4,class:"space-y-6 animate-in fade-in duration-150"},Vs={class:"p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-950 dark:text-emerald-200 flex items-center justify-between shadow-xs"},Hs={class:"flex items-center space-x-2"},Ws={class:"grid grid-cols-1 sm:grid-cols-2 gap-4"},Xs=["value"],Qs={class:"space-y-2 pointer-events-none"},Zs={class:"w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto"},qs={key:0,class:"space-y-3"},Ys={class:"flex items-center justify-between"},eo={class:"text-xs font-black text-slate-800 dark:text-slate-200"},to={class:"grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-60 overflow-y-auto p-1"},ao={class:"h-24 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden relative"},so=["src","alt"],oo=["onClick"],lo={class:"text-[10px] font-bold text-slate-700 dark:text-slate-200 truncate"},no={class:"text-[9px] font-mono text-slate-400"},ro={class:"flex justify-end pt-2"},io=["disabled"],uo={class:"px-6 py-3 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-500 shrink-0"},co={class:"text-[#308e87] font-black"},po={class:"w-full flex items-center justify-between px-4 py-2 text-white shrink-0 z-20"},bo={class:"flex items-center space-x-3"},xo={class:"px-2.5 py-1 rounded-lg bg-white/10 text-xs font-black border border-white/20"},fo={class:"text-xs font-extrabold text-emerald-300 truncate max-w-sm"},vo={class:"flex items-center space-x-2"},ho={class:"text-xs font-mono font-bold w-12 text-center text-slate-300"},mo=["href","download"],go={class:"relative flex-1 w-full flex items-center justify-center overflow-hidden my-2"},ko=["disabled"],wo={class:"w-full h-full flex items-center justify-center p-4"},_o=["src","alt"],yo=["disabled"],$o={class:"w-full max-w-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white p-3.5 rounded-2xl text-center shrink-0 z-20 space-y-1"},jo={class:"font-extrabold text-sm text-white truncate"},Fo={class:"flex items-center justify-center space-x-3 text-[11px] text-slate-300 font-mono"},Co={key:0},To={__name:"FotoGaleriModal",props:{show:{type:Boolean,default:!1},idPekerjaan:{type:[String,Number],default:null},pekerjaanData:{type:Object,default:()=>({})},bulanActive:{type:Number,default:1},tahun:{type:Number,default:2027},idSubPd:{type:Number,default:0},isAdmin:{type:Boolean,default:!1},isClosedJadwal:{type:Boolean,default:!1}},emits:["close","foto-updated"],setup(k,{emit:me}){const v=k,J=me,R=f(!1),m=f("grid"),S=f(!1),P=f(!1),x=f(null),B=f(null),z=f(""),F=f(null),N=f(null),Q=f(50),h=f(null),l=f(0),U=f(v.bulanActive||1),A=f(""),K=f(!1),E=f(null),w=f([]),i=f(!1),b=f(!1),c=f(null),C=f(0),L=f(1),I=f(0),Z=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],oe=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],ge=O(()=>{var o,t,p;return((t=(o=x.value)==null?void 0:o.pekerjaan)==null?void 0:t.nama_pekerjaan)||((p=v.pekerjaanData)==null?void 0:p.nama_pekerjaan)||"Galeri Dokumentasi Foto"}),We=o=>o?Number(o).toLocaleString("id-ID"):"0",be=o=>{if(!o||o===0)return"0 B";const t=1024,p=["B","KB","MB","GB"],j=Math.floor(Math.log(o)/Math.log(t));return parseFloat((o/Math.pow(t,j)).toFixed(1))+" "+p[j]},Xe=o=>{var t;return(t=x.value)!=null&&t.fotos?x.value.fotos.filter(p=>p.bulan===o).length:0},le=O(()=>{var o;return(o=x.value)!=null&&o.fotos?x.value.fotos.filter(t=>{const p=B.value===null||t.bulan===B.value,j=!z.value||t.keterangan&&t.keterangan.toLowerCase().includes(z.value.toLowerCase())||t.nama_file&&t.nama_file.toLowerCase().includes(z.value.toLowerCase());return p&&j}):[]}),q=O(()=>{var o;return le.value.length>0?le.value:((o=x.value)==null?void 0:o.fotos)||[]}),V=O(()=>{var o;return!F.value||!((o=x.value)!=null&&o.fotos)?null:x.value.fotos.find(t=>t.id===F.value)}),H=O(()=>{var o;return!N.value||!((o=x.value)!=null&&o.fotos)?null:x.value.fotos.find(t=>t.id===N.value)}),Qe=o=>{m.value="compare",F.value?N.value=o.id:F.value=o.id},xe=async()=>{var t,p,j;const o=v.idPekerjaan||((t=v.pekerjaanData)==null?void 0:t.id);if(o){P.value=!0;try{const _=await Ue.get(`/api/v1/rfk/galeri-pekerjaan/${o}`);x.value=_.data,_.data.fotos&&_.data.fotos.length>=2&&(F.value||(F.value=_.data.fotos[0].id),N.value||(N.value=_.data.fotos[_.data.fotos.length-1].id))}catch(_){console.error("Gagal mengambil galeri foto:",_),Ke("Gagal memuat galeri foto",((j=(p=_.response)==null?void 0:p.data)==null?void 0:j.detail)||_.message)}finally{P.value=!1}}},ke=o=>{if(!h.value)return;const t=h.value.getBoundingClientRect();l.value=t.width;let p=(o-t.left)/t.width*100;p<0&&(p=0),p>100&&(p=100),Q.value=Math.round(p)},Ze=o=>{o.buttons===1&&ke(o.clientX)},qe=o=>{o.touches&&o.touches.length>0&&ke(o.touches[0].clientX)},Ye=o=>{U.value=o,m.value="upload"},et=o=>{const t=o.target.files;we(t)},tt=o=>{K.value=!1;const t=o.dataTransfer.files;we(t)},we=o=>{if(!(!o||o.length===0))for(let t=0;t<o.length;t++){const p=o[t];p.type.startsWith("image/")&&w.value.push({file:p,previewUrl:URL.createObjectURL(p)})}},at=o=>{var p;const t=w.value.splice(o,1);(p=t[0])!=null&&p.previewUrl&&URL.revokeObjectURL(t[0].previewUrl)},st=async()=>{var p,j,_,Y,ee;if(w.value.length===0)return;const o=v.idPekerjaan||((p=v.pekerjaanData)==null?void 0:p.id),t=v.idSubPd||((_=(j=x.value)==null?void 0:j.pekerjaan)==null?void 0:_.id_sub_pd);if(!(!o||!t)){i.value=!0;try{const D=new FormData;w.value.forEach(re=>{D.append("files",re.file)}),D.append("id_pekerjaan",o),D.append("id_sub_pd",t),D.append("bulan",U.value),D.append("tahun",v.tahun||2027),A.value&&D.append("keterangan",A.value);const ne=await Ue.post("/api/v1/rfk/realisasi-dokumen/upload-batch",D,{headers:{"Content-Type":"multipart/form-data"}});ot(ne.data.message||"Semua foto berhasil diunggah"),w.value=[],A.value="",await xe(),J("foto-updated"),m.value="grid"}catch(D){Ke("Gagal mengunggah foto massal",((ee=(Y=D.response)==null?void 0:Y.data)==null?void 0:ee.detail)||D.message)}finally{i.value=!1}}},fe=o=>{const p=q.value.findIndex(j=>j.id===o.id);C.value=p>=0?p:0,c.value=o,L.value=1,I.value=0,b.value=!0},_e=()=>{b.value=!1,c.value=null},ye=()=>{const o=q.value;C.value>0&&(C.value--,c.value=o[C.value],L.value=1,I.value=0)},$e=()=>{const o=q.value;C.value<o.length-1&&(C.value++,c.value=o[C.value],L.value=1,I.value=0)};return Le(()=>v.show,o=>{o&&(U.value=v.bulanActive||1,xe(),Re(()=>{h.value&&(l.value=h.value.getBoundingClientRect().width)}))}),Le(()=>m.value,o=>{o==="compare"&&Re(()=>{h.value&&(l.value=h.value.getBoundingClientRect().width)})}),(o,t)=>{var p,j,_,Y,ee,D,ne,re,je,Fe,Ce,Pe,Be,De,Me,Te,Se,ze;return k.show?(n(),r("div",va,[e("div",{class:y(["bg-white dark:bg-[#141d30] border-2 border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl flex flex-col transition-all duration-300 overflow-hidden relative",S.value?"w-full h-full rounded-none":"w-full max-w-5xl max-h-[92vh]"])},[e("div",ha,[e("div",ma,[e("div",ga,[u(d(Ie),{class:"w-5 h-5 text-emerald-300"})]),e("div",ka,[e("div",wa,[t[26]||(t[26]=e("span",{class:"px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider bg-white/20 text-white border border-white/20"}," Galeri Foto Progres ",-1)),(j=(p=x.value)==null?void 0:p.pekerjaan)!=null&&j.nomor_pekerjaan?(n(),r("span",_a," #"+s(x.value.pekerjaan.nomor_pekerjaan),1)):$("",!0)]),e("h3",{class:"text-base sm:text-lg font-black tracking-tight truncate leading-tight mt-0.5",title:ge.value},s(ge.value),9,ya),e("p",$a,[te(s(((Y=(_=x.value)==null?void 0:_.pekerjaan)==null?void 0:Y.nama_opd_singkat)||((D=(ee=x.value)==null?void 0:ee.pekerjaan)==null?void 0:D.nama_opd)||"Perangkat Daerah")+" ",1),(re=(ne=x.value)==null?void 0:ne.pekerjaan)!=null&&re.anggaran?(n(),r("span",ja," · Pagu: Rp "+s(We(x.value.pekerjaan.anggaran)),1)):$("",!0)])])]),e("div",Fa,[e("button",{type:"button",onClick:t[0]||(t[0]=a=>S.value=!S.value),class:"p-2 rounded-xl hover:bg-white/20 text-white transition-colors cursor-pointer",title:S.value?"Kecilkan":"Perbesar"},[S.value?(n(),X(d(Ve),{key:0,class:"w-4 h-4"})):(n(),X(d(He),{key:1,class:"w-4 h-4"}))],8,Ca),e("button",{type:"button",onClick:t[1]||(t[1]=a=>o.$emit("close")),class:"p-2 rounded-xl hover:bg-rose-500/80 text-white transition-colors cursor-pointer",title:"Tutup Galeri"},[u(d(se),{class:"w-5 h-5"})])])]),e("div",Pa,[e("div",Ba,[e("button",{type:"button",onClick:t[2]||(t[2]=a=>m.value="grid"),class:y(["px-4 py-2.5 rounded-t-2xl font-black text-xs transition-all flex items-center space-x-2 cursor-pointer shrink-0",m.value==="grid"?"bg-white dark:bg-[#141d30] text-[#308e87] dark:text-[#3aada4] border-t-2 border-t-[#308e87] shadow-xs":"text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-bold"])},[u(d(nt),{class:"w-4 h-4"}),t[27]||(t[27]=e("span",null,"1. Grid Galeri",-1)),e("span",Da,s(((je=x.value)==null?void 0:je.total_foto)||0),1)],2),e("button",{type:"button",onClick:t[3]||(t[3]=a=>m.value="timeline"),class:y(["px-4 py-2.5 rounded-t-2xl font-black text-xs transition-all flex items-center space-x-2 cursor-pointer shrink-0",m.value==="timeline"?"bg-white dark:bg-[#141d30] text-[#308e87] dark:text-[#3aada4] border-t-2 border-t-[#308e87] shadow-xs":"text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-bold"])},[u(d(Ge),{class:"w-4 h-4"}),t[28]||(t[28]=e("span",null,"2. Timeline Bulanan",-1))],2),e("button",{type:"button",onClick:t[4]||(t[4]=a=>m.value="compare"),class:y(["px-4 py-2.5 rounded-t-2xl font-black text-xs transition-all flex items-center space-x-2 cursor-pointer shrink-0",m.value==="compare"?"bg-white dark:bg-[#141d30] text-[#f39159] dark:text-[#f8b088] border-t-2 border-t-[#f39159] shadow-xs":"text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-bold"])},[u(d(ue),{class:"w-4 h-4"}),t[29]||(t[29]=e("span",null,"3. Before & After Slider",-1))],2),e("button",{type:"button",onClick:t[5]||(t[5]=a=>m.value="upload"),class:y(["px-4 py-2.5 rounded-t-2xl font-black text-xs transition-all flex items-center space-x-2 cursor-pointer shrink-0",m.value==="upload"?"bg-white dark:bg-[#141d30] text-emerald-600 dark:text-emerald-400 border-t-2 border-t-emerald-500 shadow-xs":"text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-bold"])},[u(d(ae),{class:"w-4 h-4"}),t[30]||(t[30]=e("span",null,"4. Upload Massal",-1))],2)]),e("div",Ma,[e("button",{type:"button",onClick:t[6]||(t[6]=a=>R.value=!0),disabled:P.value,class:"px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-[#308e87]/10 text-slate-700 hover:text-[#308e87] dark:text-slate-300 dark:hover:text-[#3aada4] font-bold text-[11px] flex items-center space-x-1.5 cursor-pointer shadow-2xs transition-colors",title:"Cetak Laporan Kronologi Progres Fisik & Dokumentasi Foto"},[u(d(pe),{class:"w-3.5 h-3.5 text-[#308e87] dark:text-[#3aada4]"}),t[31]||(t[31]=e("span",{class:"hidden sm:inline"},"Cetak Progres",-1))],8,Ta),e("button",{type:"button",onClick:xe,disabled:P.value,class:"px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 text-slate-700 dark:text-slate-300 font-bold text-[11px] flex items-center space-x-1.5 cursor-pointer shadow-2xs",title:"Muat ulang galeri"},[u(d(Oe),{class:y(["w-3.5 h-3.5",P.value?"animate-spin text-[#308e87]":""])},null,8,["class"]),t[32]||(t[32]=e("span",{class:"hidden sm:inline"},"Refresh",-1))],8,Sa)])]),e("div",za,[P.value?(n(),r("div",Aa,[u(d(Je),{class:"w-10 h-10 animate-spin mx-auto text-[#308e87]"}),t[33]||(t[33]=e("p",{class:"font-black text-xs text-slate-400"},"Memuat galeri dokumentasi foto...",-1))])):m.value==="grid"?(n(),r("div",La,[e("div",Ra,[e("div",Na,[e("button",{type:"button",onClick:t[7]||(t[7]=a=>B.value=null),class:y(["px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer shrink-0",B.value===null?"bg-[#308e87] text-white shadow-xs":"bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"])}," Semua Bulan ("+s(((Fe=x.value)==null?void 0:Fe.total_foto)||0)+") ",3),(n(),r(M,null,T(12,a=>e("button",{key:"filter-m-"+a,type:"button",onClick:g=>B.value=a,class:y(["px-2.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer shrink-0",B.value===a?"bg-[#308e87] text-white shadow-xs":"bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"])},[te(s(oe[a-1])+" ",1),e("span",Ka,"("+s(Xe(a))+")",1)],10,Ua)),64))]),e("div",Ia,[u(d(rt),{class:"w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5"}),G(e("input",{"onUpdate:modelValue":t[8]||(t[8]=a=>z.value=a),type:"text",placeholder:"Cari keterangan foto...",class:"w-full pl-9 pr-7 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-[#308e87]"},null,512),[[Ne,z.value]]),z.value?(n(),r("button",{key:0,onClick:t[9]||(t[9]=a=>z.value=""),class:"absolute right-2 top-2 text-slate-400 hover:text-slate-600"},[u(d(se),{class:"w-3.5 h-3.5"})])):$("",!0)])]),le.value.length>0?(n(),r("div",Ga,[(n(!0),r(M,null,T(le.value,(a,g)=>(n(),r("div",{key:"grid-foto-"+a.id,class:"group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col"},[e("div",{class:"h-44 bg-slate-100 dark:bg-slate-800 relative overflow-hidden cursor-pointer",onClick:ie=>fe(a)},[e("img",{src:a.file_path,alt:a.nama_file,class:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",loading:"lazy"},null,8,Ja),e("div",Ea,[e("span",Va,s(a.bulan_nama),1),a.fisik_bulan!==void 0?(n(),r("span",Ha,s(a.fisik_bulan)+"% ",1)):$("",!0)]),e("div",Wa,[e("button",{type:"button",onClick:W(ie=>fe(a),["stop"]),class:"p-2.5 rounded-xl bg-white/90 hover:bg-white text-slate-800 shadow-md transition-transform hover:scale-110 cursor-pointer",title:"Perbesar / Lihat Penuh"},[u(d(he),{class:"w-4 h-4"})],8,Xa),e("a",{href:a.file_path,download:a.nama_file,target:"_blank",onClick:t[10]||(t[10]=W(()=>{},["stop"])),class:"p-2.5 rounded-xl bg-white/90 hover:bg-white text-slate-800 shadow-md transition-transform hover:scale-110 cursor-pointer",title:"Unduh Foto"},[u(d(Ee),{class:"w-4 h-4"})],8,Qa),e("button",{type:"button",onClick:W(ie=>Qe(a),["stop"]),class:"p-2.5 rounded-xl bg-[#f39159] hover:bg-[#e07a3e] text-white shadow-md transition-transform hover:scale-110 cursor-pointer",title:"Gunakan untuk Perbandingan Before & After"},[u(d(ue),{class:"w-4 h-4"})],8,Za)])],8,Oa),e("div",qa,[e("div",null,[e("p",{class:"font-extrabold text-xs text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug",title:a.keterangan||a.nama_file},s(a.keterangan||a.nama_file),9,Ya),e("p",es,[te(s(a.tgl_upload_fmt||"-")+" ",1),a.user_upload?(n(),r("span",ts,"· "+s(a.user_upload),1)):$("",!0)])]),e("div",as,[e("span",null,s(be(a.ukuran_file)),1),e("span",ss,"#"+s(g+1),1)])])]))),128))])):(n(),r("div",os,[e("div",ls,[u(d(Ie),{class:"w-8 h-8 opacity-60"})]),e("div",ns,[t[34]||(t[34]=e("h4",{class:"font-black text-sm text-slate-800 dark:text-slate-200"},"Belum Ada Dokumentasi Foto",-1)),e("p",rs,s(B.value?`Tidak ada foto yang diunggah pada Bulan ${Z[B.value-1]}.`:"Belum ada foto dokumentasi fisik yang diunggah untuk pekerjaan ini."),1)]),e("button",{type:"button",onClick:t[11]||(t[11]=a=>m.value="upload"),class:"mt-2 px-4 py-2 rounded-xl bg-[#308e87] hover:bg-[#25736d] text-white font-black text-xs cursor-pointer inline-flex items-center space-x-1.5 shadow-sm"},[u(d(ae),{class:"w-4 h-4"}),t[35]||(t[35]=e("span",null,"Unggah Foto Sekarang",-1))])]))])):m.value==="timeline"?(n(),r("div",is,[e("div",ds,[e("div",us,[u(d(Ge),{class:"w-4 h-4 text-[#308e87]"}),e("span",cs," Kronologi Progres Fisik & Dokumentasi Foto (Januari – Desember "+s(k.tahun)+") ",1)]),e("div",ps,[e("span",bs," Total "+s(((Ce=x.value)==null?void 0:Ce.total_foto)||0)+" Foto Tersimpan ",1),e("button",{type:"button",onClick:t[12]||(t[12]=a=>R.value=!0),class:"px-3 py-1.5 rounded-xl bg-[#308e87] hover:bg-[#25736d] text-white text-xs font-black flex items-center space-x-1.5 shadow-sm active:scale-95 transition-all cursor-pointer",title:"Cetak Laporan Kronologi Progres Fisik & Dokumentasi Foto"},[u(d(pe),{class:"w-3.5 h-3.5"}),t[36]||(t[36]=e("span",null,"Cetak Laporan Progres",-1))])])]),e("div",xs,[(n(!0),r(M,null,T(((Pe=x.value)==null?void 0:Pe.timeline)||[],a=>(n(),r("div",{key:"timeline-b-"+a.bulan,class:"relative space-y-3"},[e("div",{class:y(["absolute -left-6 sm:-left-8 top-1 w-6 h-6 rounded-full border-2 border-white dark:border-[#141d30] flex items-center justify-center font-black text-[10px] shadow-sm z-10",a.foto_count>0?"bg-emerald-500 text-white":a.realisasi_fisik>0?"bg-teal-600 text-white":"bg-slate-200 dark:bg-slate-700 text-slate-500"])},s(a.bulan),3),e("div",fs,[e("div",vs,[e("span",hs," Bulan "+s(a.bulan_nama),1),e("span",{class:y(["px-2 py-0.5 rounded-md text-[10px] font-black",a.realisasi_fisik>=a.target_fisik?"bg-emerald-500/20 text-emerald-700 dark:text-emerald-300":"bg-rose-500/20 text-rose-700 dark:text-rose-300"])}," Fisik: "+s(a.realisasi_fisik)+"% (Target: "+s(a.target_fisik)+"%) ",3)]),e("div",ms,[e("span",gs,s(a.foto_count)+" foto ",1),e("button",{type:"button",onClick:g=>Ye(a.bulan),class:"px-2.5 py-1 rounded-lg bg-[#308e87]/10 hover:bg-[#308e87]/20 text-[#308e87] dark:text-[#3aada4] text-[10px] font-bold transition-colors cursor-pointer inline-flex items-center space-x-1"},[u(d(it),{class:"w-3 h-3"}),t[37]||(t[37]=e("span",null,"Upload Foto Bulan Ini",-1))],8,ks)])]),a.fotos.length>0?(n(),r("div",ws,[(n(!0),r(M,null,T(a.fotos,g=>(n(),r("div",{key:"tl-foto-"+g.id,class:"rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 group relative bg-slate-100 dark:bg-slate-900"},[e("div",{class:"h-28 overflow-hidden relative cursor-pointer",onClick:ie=>fe(g)},[e("img",{src:g.file_path,alt:g.nama_file,class:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"},null,8,ys),e("div",$s,[u(d(he),{class:"w-4 h-4"})])],8,_s),e("div",js,[e("p",{class:"font-bold text-slate-800 dark:text-slate-200 truncate",title:g.keterangan||g.nama_file},s(g.keterangan||g.nama_file),9,Fs),e("p",Cs,s(g.tgl_upload_fmt),1)])]))),128))])):(n(),r("div",Ps," Tidak ada dokumentasi foto untuk bulan ini. "))]))),128))])])):m.value==="compare"?(n(),r("div",Bs,[e("div",Ds,[e("div",Ms,[u(d(ue),{class:"w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0"}),t[38]||(t[38]=e("p",{class:"text-xs font-bold"}," Pilih dua foto dokumentasi dari bulan berbeda untuk membandingkan progres fisik secara interaktif (split-slider). ",-1))])]),e("div",Ts,[e("div",Ss,[t[40]||(t[40]=e("label",{class:"text-xs font-black text-[#308e87] uppercase tracking-wider block"}," Foto A (Kondisi Awal / Sebelum) ",-1)),G(e("select",{"onUpdate:modelValue":t[13]||(t[13]=a=>F.value=a),class:"w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#308e87] font-semibold cursor-pointer"},[t[39]||(t[39]=e("option",{value:null},"-- Pilih Foto Awal --",-1)),(n(!0),r(M,null,T(((Be=x.value)==null?void 0:Be.fotos)||[],a=>(n(),r("option",{key:"comp-a-"+a.id,value:a.id}," Bulan "+s(a.bulan_nama)+" ("+s(a.fisik_bulan)+"%) - "+s(a.keterangan||a.nama_file),9,zs))),128))],512),[[ce,F.value]])]),e("div",As,[t[42]||(t[42]=e("label",{class:"text-xs font-black text-[#f39159] uppercase tracking-wider block"}," Foto B (Kondisi Progres / Sesudah) ",-1)),G(e("select",{"onUpdate:modelValue":t[14]||(t[14]=a=>N.value=a),class:"w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#f39159] font-semibold cursor-pointer"},[t[41]||(t[41]=e("option",{value:null},"-- Pilih Foto Terkini --",-1)),(n(!0),r(M,null,T(((De=x.value)==null?void 0:De.fotos)||[],a=>(n(),r("option",{key:"comp-b-"+a.id,value:a.id}," Bulan "+s(a.bulan_nama)+" ("+s(a.fisik_bulan)+"%) - "+s(a.keterangan||a.nama_file),9,Ls))),128))],512),[[ce,N.value]])])]),V.value&&H.value?(n(),r("div",Rs,[e("div",{ref_key:"sliderContainer",ref:h,class:"relative w-full h-[380px] sm:h-[480px] rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-300 dark:border-slate-700 select-none bg-black",onMousemove:Ze,onTouchmove:qe},[e("img",{src:H.value.file_path,alt:H.value.nama_file,class:"absolute inset-0 w-full h-full object-contain pointer-events-none"},null,8,Ns),e("div",{class:"absolute inset-0 overflow-hidden pointer-events-none",style:de({width:Q.value+"%"})},[e("img",{src:V.value.file_path,alt:V.value.nama_file,class:"absolute inset-0 w-full h-full object-contain pointer-events-none",style:de({width:l.value?l.value+"px":"100%",maxWidth:"none"})},null,12,Us)],4),e("div",{class:"absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-ew-resize z-30 flex items-center justify-center pointer-events-none",style:de({left:Q.value+"%"})},[e("div",Ks,[u(d(dt),{class:"w-4 h-4 text-[#308e87]"})])],4),e("div",Is,[t[43]||(t[43]=e("span",{class:"text-emerald-300"},"Foto A:",-1)),te(" Bulan "+s(V.value.bulan_nama)+" ("+s(V.value.fisik_bulan)+"%) ",1)]),e("div",Gs,[t[44]||(t[44]=e("span",{class:"text-[#f8b088]"},"Foto B:",-1)),te(" Bulan "+s(H.value.bulan_nama)+" ("+s(H.value.fisik_bulan)+"%) ",1)]),t[45]||(t[45]=e("div",{class:"absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate-950/75 text-white/90 text-[10px] font-bold px-3 py-1 rounded-full pointer-events-none backdrop-blur-xs"}," Geser ke kiri / kanan untuk membandingkan ",-1))],544),e("div",Os,[e("span",null,"Sebelum: "+s(V.value.keterangan||V.value.nama_file),1),e("span",null,"Sesudah: "+s(H.value.keterangan||H.value.nama_file),1)])])):(n(),r("div",Js,[u(d(ue),{class:"w-10 h-10 mx-auto text-slate-400 opacity-60"}),t[46]||(t[46]=e("h4",{class:"font-black text-xs text-slate-700 dark:text-slate-300"},"Pilih Dua Foto untuk Memulai Perbandingan",-1)),t[47]||(t[47]=e("p",{class:"text-[11px] text-slate-400"},"Pastikan pekerjaan ini memiliki minimal 2 foto dari bulan yang berbeda.",-1))]))])):m.value==="upload"?(n(),r("div",Es,[e("div",Vs,[e("div",Hs,[u(d(ae),{class:"w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"}),t[48]||(t[48]=e("p",{class:"text-xs font-bold"}," Unggah banyak foto lapangan sekaligus. Drag & drop atau klik area di bawah. ",-1))])]),e("div",Ws,[e("div",null,[t[49]||(t[49]=e("label",{class:"block text-xs font-black text-slate-700 dark:text-slate-300 mb-1"}," Pilih Bulan Pelaksanaan: ",-1)),G(e("select",{"onUpdate:modelValue":t[15]||(t[15]=a=>U.value=a),class:"w-full px-3.5 py-2 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold focus:outline-none focus:border-emerald-500 cursor-pointer"},[(n(),r(M,null,T(12,a=>e("option",{key:"up-b-"+a,value:a}," Bulan "+s(Z[a-1])+" "+s(k.tahun),9,Xs)),64))],512),[[ce,U.value]])]),e("div",null,[t[50]||(t[50]=e("label",{class:"block text-xs font-black text-slate-700 dark:text-slate-300 mb-1"}," Keterangan Global (Opsional): ",-1)),G(e("input",{"onUpdate:modelValue":t[16]||(t[16]=a=>A.value=a),type:"text",placeholder:"Misal: Dokumentasi pengecoran tiang pancang...",class:"w-full px-3.5 py-2 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold focus:outline-none focus:border-emerald-500"},null,512),[[Ne,A.value]])])]),e("div",{class:y(["border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer relative",K.value?"border-emerald-500 bg-emerald-500/10 scale-[1.01]":"border-slate-300 dark:border-slate-700 hover:border-emerald-500/50 hover:bg-slate-50 dark:hover:bg-slate-900/30"]),onDragover:t[17]||(t[17]=W(a=>K.value=!0,["prevent"])),onDragleave:t[18]||(t[18]=W(a=>K.value=!1,["prevent"])),onDrop:W(tt,["prevent"]),onClick:t[19]||(t[19]=a=>{var g;return(g=o.$refs.fileInputRef)==null?void 0:g.click()})},[e("input",{ref_key:"fileInputRef",ref:E,type:"file",multiple:"",accept:"image/*",class:"hidden",onChange:et},null,544),e("div",Qs,[e("div",Zs,[u(d(ae),{class:"w-7 h-7"})]),t[51]||(t[51]=e("h4",{class:"text-sm font-black text-slate-800 dark:text-slate-200"}," Seret & Lepaskan Berkas Foto di Sini ",-1)),t[52]||(t[52]=e("p",{class:"text-xs text-slate-400 max-w-sm mx-auto font-medium"}," Atau klik untuk memilih file dari komputer. Format: JPG, PNG, WEBP (Maksimal 10MB per foto). ",-1))])],34),w.value.length>0?(n(),r("div",qs,[e("div",Ys,[e("h5",eo," Antrean Berkas Foto ("+s(w.value.length)+" file terpilih) ",1),e("button",{type:"button",onClick:t[20]||(t[20]=a=>w.value=[]),class:"text-xs font-bold text-rose-500 hover:underline cursor-pointer"}," Hapus Semua Antrean ")]),e("div",to,[(n(!0),r(M,null,T(w.value,(a,g)=>(n(),r("div",{key:"queue-"+g,class:"relative rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 flex flex-col space-y-1 shadow-2xs group"},[e("div",ao,[e("img",{src:a.previewUrl,alt:a.file.name,class:"w-full h-full object-cover"},null,8,so),e("button",{type:"button",onClick:ie=>at(g),class:"absolute top-1 right-1 p-1 rounded-md bg-rose-600 text-white shadow-xs opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer",title:"Hapus"},[u(d(se),{class:"w-3 h-3"})],8,oo)]),e("p",lo,s(a.file.name),1),e("p",no,s(be(a.file.size)),1)]))),128))]),e("div",ro,[e("button",{type:"button",onClick:st,disabled:i.value||w.value.length===0,class:"px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs transition-all shadow-md cursor-pointer flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"},[i.value?(n(),X(d(Je),{key:0,class:"w-4 h-4 animate-spin"})):(n(),X(d(ae),{key:1,class:"w-4 h-4"})),e("span",null,"Unggah "+s(w.value.length)+" Foto Sekarang",1)],8,io)])])):$("",!0)])):$("",!0)]),e("div",uo,[e("div",null,[t[53]||(t[53]=e("span",null,"Total Dokumentasi: ",-1)),e("strong",co,s(((Me=x.value)==null?void 0:Me.total_foto)||0)+" Foto",1)]),e("button",{type:"button",onClick:t[21]||(t[21]=a=>o.$emit("close")),class:"px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold cursor-pointer transition-colors"}," Tutup ")])],2),b.value&&c.value?(n(),r("div",{key:0,class:"fixed inset-0 z-60 bg-black/95 flex flex-col items-center justify-between p-4 backdrop-blur-lg animate-in fade-in zoom-in-95 duration-150 select-none",tabindex:"0",onKeydown:[ve(_e,["esc"]),ve(ye,["left"]),ve($e,["right"])]},[e("div",po,[e("div",bo,[e("span",xo,s(C.value+1)+" / "+s(q.value.length),1),e("span",fo," Bulan "+s(c.value.bulan_nama)+" (Fisik: "+s(c.value.fisik_bulan)+"%) ",1)]),e("div",vo,[e("button",{type:"button",onClick:t[22]||(t[22]=a=>L.value=Math.max(.5,L.value-.25)),class:"p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer",title:"Perkecil (-)"},[u(d(ut),{class:"w-4 h-4"})]),e("span",ho,s(Math.round(L.value*100))+"% ",1),e("button",{type:"button",onClick:t[23]||(t[23]=a=>L.value=Math.min(3,L.value+.25)),class:"p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer",title:"Perbesar (+)"},[u(d(he),{class:"w-4 h-4"})]),e("button",{type:"button",onClick:t[24]||(t[24]=a=>I.value=(I.value+90)%360),class:"p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer",title:"Putar 90 Derajat"},[u(d(Oe),{class:"w-4 h-4"})]),e("a",{href:c.value.file_path,download:c.value.nama_file,target:"_blank",class:"p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer inline-flex items-center",title:"Unduh Berkas"},[u(d(Ee),{class:"w-4 h-4"})],8,mo),e("button",{type:"button",onClick:_e,class:"p-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white cursor-pointer",title:"Tutup (Esc)"},[u(d(se),{class:"w-5 h-5"})])])]),e("div",go,[e("button",{type:"button",onClick:ye,disabled:C.value<=0,class:"absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white backdrop-blur-md transition-all cursor-pointer disabled:opacity-20 disabled:cursor-not-allowed z-20 shadow-xl",title:"Foto Sebelumnya (Panah Kiri)"},[u(d(ct),{class:"w-6 h-6"})],8,ko),e("div",wo,[e("img",{src:c.value.file_path,alt:c.value.nama_file,class:"max-w-full max-h-full object-contain transition-transform duration-200 shadow-2xl rounded-lg",style:de({transform:`scale(${L.value}) rotate(${I.value}deg)`})},null,12,_o)]),e("button",{type:"button",onClick:$e,disabled:C.value>=q.value.length-1,class:"absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white backdrop-blur-md transition-all cursor-pointer disabled:opacity-20 disabled:cursor-not-allowed z-20 shadow-xl",title:"Foto Berikutnya (Panah Kanan)"},[u(d(pt),{class:"w-6 h-6"})],8,yo)]),e("div",$o,[e("h4",jo,s(c.value.keterangan||c.value.nama_file),1),e("div",Fo,[e("span",null,s(c.value.tgl_upload_fmt),1),t[54]||(t[54]=e("span",null,"·",-1)),e("span",null,"Ukuran: "+s(be(c.value.ukuran_file)),1),c.value.user_upload?(n(),r("span",Co,"· Oleh: "+s(c.value.user_upload),1)):$("",!0)])])],32)):$("",!0),u(fa,{show:R.value,pekerjaan:(Te=x.value)==null?void 0:Te.pekerjaan,timeline:((Se=x.value)==null?void 0:Se.timeline)||[],fotos:((ze=x.value)==null?void 0:ze.fotos)||[],tahun:k.tahun,onClose:t[25]||(t[25]=a=>R.value=!1)},null,8,["show","pekerjaan","timeline","fotos","tahun"])])):$("",!0)}}};export{To as _};
