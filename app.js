
// Simple front-end logic for UGift MVP
const PRODUCTS = [
  {
    id: "A1",
    tag: "A",
    title_zh: "年節手作禮盒（經典款）",
    title_en: "Festive Handmade Box (Classic)",
    desc_zh: "內含茶葉、手工餅乾，MOQ 50，交期 7-10 工作天。",
    desc_en: "Includes tea and handmade cookies. MOQ 50, lead time 7-10 working days.",
    price_range: "NT$300-450",
    leadtime: "7-10 工作天",
    img: "",
    vendor: "小町手作",
    kpis: {ontime: "98%", defect: "0.5%"}
  },
  {
    id: "A2",
    tag: "A",
    title_zh: "中秋禮盒（豪華版）",
    title_en: "Mid-Autumn Deluxe Box",
    desc_zh: "高級月餅與茶組合，MOQ 30，交期 10-14 工作天。",
    desc_en: "Premium mooncakes and tea. MOQ 30, lead time 10-14 working days.",
    price_range: "NT$800-1200",
    leadtime: "10-14 工作天",
    img: "",
    vendor: "月光坊",
    kpis: {ontime: "95%", defect: "0.8%"}
  },
  {
    id: "C1",
    tag: "C",
    title_zh: "會議手提贈品組",
    title_en: "Conference Tote Gift Set",
    desc_zh: "含環保袋、筆記本、原子筆，MOQ 100，交期 5-8 工作天。",
    desc_en: "Includes tote, notebook, pen. MOQ 100, lead time 5-8 working days.",
    price_range: "NT$120-200",
    leadtime: "5-8 工作天",
    img: "",
    vendor: "綠色文創",
    kpis: {ontime: "99%", defect: "0.2%"}
  },
  {
    id: "C2",
    tag: "C",
    title_zh: "會議桌面小物套組",
    title_en: "Conference Desktop Kit",
    desc_zh: "品牌筆記與桌墊，MOQ 80，交期 6-9 工作天。",
    desc_en: "Branded notebook and desk pad. MOQ 80, lead time 6-9 working days.",
    price_range: "NT$200-350",
    leadtime: "6-9 工作天",
    img: "",
    vendor: "辦公良品",
    kpis: {ontime: "97%", defect: "0.4%"}
  }
];

let lang = "zh";
let inquiry = [];

function t(elZh, elEn){
  return lang === 'zh' ? elZh : elEn;
}

function renderProducts(filter="all"){
  const container = document.getElementById('products');
  container.innerHTML = '';
  const filtered = PRODUCTS.filter(p => filter==='all' ? true : p.tag===filter);
  filtered.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    const img = '<div style="background:#eee;height:140px;border-radius:6px;display:flex;align-items:center;justify-content:center;color:#999">產品圖</div>';
    card.innerHTML = `
      ${img}
      <h3 class="zh">${p.title_zh}</h3>
      <h3 class="en hidden">${p.title_en}</h3>
      <div class="meta zh">${p.vendor} • ${p.price_range} • ${p.leadtime}</div>
      <div class="meta en hidden">${p.vendor} • ${p.price_range} • ${p.leadtime}</div>
      <p class="zh">${p.desc_zh}</p>
      <p class="en hidden">${p.desc_en}</p>
      <div class="cta-row">
        <div style="font-size:13px;color:#666">準時率 ${p.kpis.ontime}</div>
        <div>
          <button class="btn" onclick="addToInquiry('${p.id}')">加入詢價</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function setLang(to){
  lang = to;
  document.documentElement.lang = to==='zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('.zh').forEach(e=> e.classList.toggle('hidden', to!=='zh'));
  document.querySelectorAll('.en').forEach(e=> e.classList.toggle('hidden', to!=='en'));
  document.querySelectorAll('.lang-toggle button').forEach(b=> b.classList.toggle('active', b.id === (to==='zh' ? 'lang-zh' : 'lang-en')));
}

function addToInquiry(id){
  const p = PRODUCTS.find(x=>x.id===id);
  const existing = inquiry.find(i=>i.id===id);
  if(existing) existing.qty += 1;
  else inquiry.push({id:p.id, title_zh:p.title_zh, title_en:p.title_en, qty:1, price_range:p.price_range});
  renderInquiry();
  openInquiry();
}

function renderInquiry(){
  const list = document.getElementById('inquiry-list');
  if(!list) return;
  if(inquiry.length===0){ list.innerHTML = '<p class="muted">詢價單為空 / Inquiry is empty</p>'; return; }
  list.innerHTML = '';
  inquiry.forEach(item=>{
    const div = document.createElement('div');
    div.className = 'inquiry-item';
    div.innerHTML = `
      <div style="flex:1">
        <div><strong class="zh">${item.title_zh}</strong><strong class="en hidden">${item.title_en}</strong></div>
        <div class="muted">${item.price_range}</div>
      </div>
      <div style="display:flex;gap:6px;align-items:center">
        <button class="btn" onclick="changeQty('${item.id}', -1)">-</button>
        <div style="min-width:28px;text-align:center">${item.qty}</div>
        <button class="btn" onclick="changeQty('${item.id}', 1)">+</button>
        <button class="btn outline" onclick="removeItem('${item.id}')">刪除</button>
      </div>
    `;
    list.appendChild(div);
  });
}

function changeQty(id, delta){
  const it = inquiry.find(x=>x.id===id);
  if(!it) return;
  it.qty += delta;
  if(it.qty < 1) it.qty = 1;
  renderInquiry();
}

function removeItem(id){
  inquiry = inquiry.filter(x=>x.id!==id);
  renderInquiry();
}

function openInquiry(){
  document.getElementById('inquiry-drawer').classList.remove('hidden');
  document.getElementById('inquiry-drawer').setAttribute('aria-hidden', 'false');
}

function closeInquiry(){
  document.getElementById('inquiry-drawer').classList.add('hidden');
  document.getElementById('inquiry-drawer').setAttribute('aria-hidden', 'true');
}

function downloadJSON(){
  const payload = {
    created_at: new Date().toISOString(),
    inquiry,
    address: document.getElementById('req-address').value,
    leadtime: document.getElementById('req-leadtime').value,
    notes: document.getElementById('req-notes').value
  };
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
  const dl = document.createElement('a');
  dl.setAttribute('href', dataStr);
  dl.setAttribute('download', 'ugift_inquiry.json');
  document.body.appendChild(dl);
  dl.click();
  dl.remove();
}

function sendInquiryDemo(){
  if(inquiry.length===0){ alert('詢價單為空 / Inquiry is empty'); return; }
  // simulate response
  alert(lang==='zh' ? '已送出詢價（示範）！供應商將於 3 個工作天內回覆。' : 'Inquiry sent (demo)! Vendors will reply within 3 business days.');
  // clear
  inquiry = [];
  renderInquiry();
  closeInquiry();
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderProducts();
  renderInquiry();
  // filter buttons
  document.querySelectorAll('.filter').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });
  // lang
  document.getElementById('lang-zh').addEventListener('click', ()=> setLang('zh'));
  document.getElementById('lang-en').addEventListener('click', ()=> setLang('en'));
  // inquiry UI
  document.getElementById('view-inquiry').addEventListener('click', openInquiry);
  document.getElementById('close-inquiry').addEventListener('click', closeInquiry);
  document.getElementById('download-json').addEventListener('click', downloadJSON);
  document.getElementById('send-inquiry').addEventListener('click', sendInquiryDemo);
});
