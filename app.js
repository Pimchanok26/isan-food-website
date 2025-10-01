/* app.js
   แก้ข้อมูลให้แสดงรูป + วิธีทำ + ประวัติ/ความเป็นมา
   เพิ่ม/แก้เมนูได้ใน array `dishes`
*/

const dishes = [
  {
    id: 'kang-nomai-ya-nang',
    title: 'แกงหน่อไม้ใบย่านาง',
    short: 'น้ำแกงสีเขียวเข้มจากใบย่านาง ใส่หน่อไม้ต้ม พริกสด ปรุงกับปลาร้า',
    img: "images/01.png",
    history: `แกงหน่อไม้ใบย่านางเป็นอาหารพื้นบ้านอีสานที่ใช้สมุนไพรและผักป่าหาง่ายในท้องถิ่น
    น้ำแกงสีเขียวจากใบย่านางช่วยขับรสขมอ่อน ๆ และความหอมเฉพาะตัว ทำให้เมนูนี้เป็นอาหารเพื่อสุขภาพและสะท้อนวิถีเกษตรกรรมพื้นบ้าน`,
    ingredients: [
      'หน่อไม้ต้ม 300 กรัม',
      'ใบย่านางสด 1 กำมือ (คั้นน้ำ)',
      'พริกสด 5–7 เม็ด',
      'ปลาร้าต้ม 3 ช้อนโต๊ะ',
      'เกลือ 1 ช้อนชา'
    ],
    steps: [
      'คั้นน้ำใบย่านางจนได้สีเขียวเข้ม',
      'ต้มหน่อไม้จนหายขม ใส่ลงในน้ำใบย่านาง',
      'ปรุงด้วยพริกสดและปลาร้า เคี่ยวจนเข้ากัน',
      'ชิมรสขมอ่อน ๆ หอมสมุนไพร'
    ]
  },
  {
    id: 'kang-pak-wan-ant-eggs',
    title: 'แกงผักหวานใส่ไข่มดแดง ',
    short: 'ผักหวานป่าต้มกับไข่มดแดงตามฤดูกาล หอมปลาร้าและข้าวคั่ว',
    img: "images/02.jpg",
    history: `แกงผักหวานใส่ไข่มดแดงเป็นเมนูตามฤดูกาลที่ต้องรอช่วงต้นฝน ไข่มดแดงที่มีรสมันถูกต้มรวมกับผักหวานป่าที่มีรสหวานธรรมชาติ
    เสริมด้วยปลาร้าและสมุนไพร ทำให้ได้กลิ่นและรสเฉพาะที่ชวนคิดถึงวิถีพื้นบ้าน`,
    ingredients: [
      'ผักหวานป่า 200 กรัม',
      'ไข่มดแดงสด 100 กรัม',
      'ปลาร้าต้ม 2–3 ช้อนโต๊ะ',
      'พริกแห้งโขลก 5 เม็ด',
      'ข้าวคั่ว 1 ช้อนโต๊ะ'
    ],
    steps: [
      'ต้มน้ำให้เดือดแล้วใส่พริกและปลาร้า',
      'เติมผักหวานลงไปพอสลด',
      'ใส่ไข่มดแดงตอนสุดท้าย',
      'ปรุงรสและโรยข้าวคั่ว'
    ]
  },
  {
    id: 'sup-nomai',
    title: 'ซุปหน่อไม้',
    short: 'หน่อไม้ต้มซอย คลุกข้าวคั่ว น้ำปลาร้า และสมุนไพร รสจัดแบบอีสานแท้',
    img: "images/03.jpg",
    history: `ซุปหน่อไม้เป็นเมนูพื้นบ้านยอดนิยมของชาวอีสาน ใช้วิธีนำหน่อไม้ต้มซอยละเอียด คลุกกับสมุนไพร ข้าวคั่ว และน้ำปลาร้า
    รสชาติเปรี้ยว เผ็ด เค็ม ชัดเจน กินคู่กับข้าวเหนียวได้ทุกมื้อ`,
    ingredients: [
      'หน่อไม้ต้มซอย 200 กรัม',
      'ข้าวคั่ว 1 ช้อนโต๊ะ',
      'น้ำปลาร้า 2 ช้อนโต๊ะ',
      'พริกป่น 1 ช้อนชา',
      'ผักชีฝรั่งซอย 1 กำมือ'
    ],
    steps: [
      'ซอยหน่อไม้ให้ละเอียด',
      'คลุกกับน้ำปลาร้าและพริกป่น',
      'เติมข้าวคั่วและสมุนไพร',
      'คลุกให้เข้ากันแล้วเสิร์ฟ'
    ]
  },
  {
    id: 'kang-hed-phor',
    title: 'แกงเห็ดเผาะ  ',
    short: 'เห็ดเผาะตามฤดูกาล มีรสหวานกรอบ ต้มใส่ใบแมงลักและปลาร้า',
    img: "images/04.jpg",
    history: `แกงเห็ดเผาะเป็นอาหารตามฤดูกาลที่คนอีสานรอคอย เห็ดเผาะมีรสกรอบหวาน เมื่อนำมาต้มกับใบแมงลักและปลาร้า
    จะได้กลิ่นหอมเฉพาะตัวที่ไม่มีเมนูไหนเหมือน`,
    ingredients: [
      'เห็ดเผาะสด 200 กรัม',
      'ใบแมงลัก 1 กำมือ',
      'ปลาร้าต้ม 2 ช้อนโต๊ะ',
      'พริกสด 4–5 เม็ด',
      'เกลือเล็กน้อย'
    ],
    steps: [
      'ต้มน้ำใส่พริกและปลาร้า',
      'ใส่เห็ดเผาะลงไปต้มจนสุก',
      'ปรุงรสและใส่ใบแมงลักตอนสุดท้าย'
    ]
  },
  {
    id: 'jaew-bong',
    title: 'แจ่วบอง (ปลาร้าบอง)',
    short: 'ปลาร้าต้มคลุกสมุนไพร รสเผ็ดหอม กินกับผักสด เก็บไว้ได้นาน',
    img: "images/05.jpg",
    history: `แจ่วบองคือการถนอมอาหารแบบพื้นบ้าน โดยใช้ปลาร้าต้มคลุกกับสมุนไพรและพริกป่น
    สามารถเก็บไว้ได้นาน ใช้กินกับผักสดหรือข้าวเหนียว เป็นน้ำพริกที่คู่กับวิถีอีสาน`,
    ingredients: [
      'ปลาร้าต้ม 200 กรัม',
      'พริกป่น 2 ช้อนโต๊ะ',
      'ตะไคร้ซอย 2 ต้น',
      'กระเทียมคั่ว 5 กลีบ',
      'ข่าโขลก 20 กรัม'
    ],
    steps: [
      'โขลกสมุนไพรและพริกเข้าด้วยกัน',
      'คลุกกับปลาร้าต้มจนเข้ากัน',
      'เก็บไว้ในภาชนะปิดสนิท'
    ]
  },
  {
    id: 'mok-hed-ant-eggs',
    title: 'หมกไข่มดแดง',
    short: 'ไข่มดแดงผสมเครื่องแกง ห่อใบตองนึ่ง หอมสมุนไพร',
    img: "images/06.jpg",
    history: `หมกเป็นวิธีการปรุงแบบอีสานแท้ ใช้วัตถุดิบตามฤดูกาล เช่น ไข่มดแดง คลุกกับเครื่องแกงแล้วห่อใบตองนึ่ง
    กลิ่นสมุนไพรจะอบอวลและให้รสชาติที่เข้มข้น`,
    ingredients: [
      'ไข่มดแดง 200 กรัม',
      'พริกแกง 2 ช้อนโต๊ะ',
      'ใบแมงลัก 1 กำมือ',
      'ตะไคร้ซอย 1 ต้น',
      'ใบตองสำหรับห่อ'
    ],
    steps: [
      'คลุกวัตถุดิบกับพริกแกงและสมุนไพร',
      'ห่อด้วยใบตองและมัดให้แน่น',
      'นึ่งจนสุกและหอม'
    ]
  },
  {
    id: 'koi-ant-eggs',
    title: 'ก้อยไข่มดแดง',
    short: 'คล้ายลาบ แต่ใช้ไข่มดแดงคลุกข้าวคั่ว น้ำมะนาว พริกป่น รสจัดจ้าน',
    img: "images/07.jpg",
    history: `ก้อยไข่มดแดงเป็นเมนูตามฤดูกาลช่วงต้นฝน ใช้ไข่มดแดงที่มีรสมัน คลุกกับสมุนไพร ข้าวคั่ว น้ำมะนาว และพริกป่น
    เป็นอาหารที่สะท้อนภูมิปัญญาการใช้วัตถุดิบธรรมชาติ`,
    ingredients: [
      'ไข่มดแดงสด 100 กรัม',
      'ข้าวคั่ว 1.5 ช้อนโต๊ะ',
      'น้ำมะนาว 2–3 ช้อนโต๊ะ',
      'น้ำปลา 1 ช้อนโต๊ะ',
      'พริกป่น 1 ช้อนชา',
      'หอมแดงซอย 2 หัว'
    ],
    steps: [
      'ล้างไข่มดแดงเบา ๆ',
      'คลุกกับสมุนไพร ข้าวคั่ว และเครื่องปรุง',
      'ปรับรสจัดจ้านแล้วเสิร์ฟ'
    ]
  },
  {
    id: 'om nóng wuua',
    title: 'อ่อมน้องวัว',
    short: 'เนื้อวัวหั่นเป็นชิ้น ต้มกับสมุนไพร ใส่ผักพื้นบ้าน หอมปลาร้าและกลิ่นข้าวคั่ว รสเข้มข้นแบบอีสานแท้',
    img: "images/08.jpg",
    history: `อ่อมวัวเป็นอาหารอีสานแท้ที่นิยมทำในครัวเรือนชนบท โดยใช้เนื้อวัวพื้นบ้านและผักพื้นบ้าน ทำให้ได้รสเข้มข้น หอมปลาร้าและข้าวคั่ว ถือเป็นเมนูที่นิยมเลี้ยงแขกบ้านแขกเมืองในงานบุญ`,
    ingredients: [
       "น้องวัว 300 กรัม (หั่นชิ้นพอดีคำ)",
      "ตะไคร้ 2 ต้น (ทุบและหั่นท่อน)",
      "ใบแมงลัก 1 กำ",
      "ใบย่านางคั้นน้ำ 1 ถ้วย",
      "ข้าวคั่ว 2 ช้อนโต๊ะ",
      "พริกสด 5-7 เม็ด",
      "ปลาร้าต้ม 2 ช้อนโต๊ะ",
      "น้ำปลา 1 ช้อนโต๊ะ",
      "เกลือเล็กน้อย"
    ],
    steps: [
       "1. ต้มน้ำใบย่านางในหม้อจนเดือด",
      "2. ใส่เนื้อวัวลงไป เคี่ยวจนเริ่มนุ่ม",
      "3. เติมตะไคร้ พริกสด และปรุงรสด้วยปลาร้า น้ำปลา และเกลือ",
      "4. โรยข้าวคั่วและใบแมงลัก คนให้เข้ากัน",
      "5. ตักเสิร์ฟร้อน ๆ กินกับข้าวเหนียว"
    ]
  },
  {
    id: 'sor yá-jú',
    title: 'ซอยจุ๊',
    short: 'เมนูดิบแบบอีสาน ใช้เนื้อวัวสดหรือหมู คลุกกับน้ำเพี้ย ข้าวคั่ว พริกป่น และสมุนไพร รสเผ็ดจัดจ้าน',
    img: "images/09.jpg",
     history: "ซอยจุ๊เป็นอาหารพื้นบ้านที่มักทำในวงเหล้า ใช้เนื้อสดที่เพิ่งเชือดใหม่ ๆ คลุกกับน้ำเพี้ยและเครื่องปรุงรสจัด ถือเป็นเมนูที่สะท้อนวิถีชีวิตและการกินของคนอีสานแท้ ๆ.",
    ingredients: [
      "เนื้อวัวสด 200 กรัม (สับหยาบ)",
      "น้ำเพี้ย (น้ำจากในกระเพาะวัว) 2 ช้อนโต๊ะ",
      "พริกป่น 1 ช้อนโต๊ะ",
      "ข้าวคั่ว 1 ช้อนโต๊ะ",
      "น้ำมะนาว 1 ช้อนโต๊ะ",
      "หอมแดงซอย 2 หัว",
      "สะระแหน่ 1 กำ",
      "เกลือเล็กน้อย"
    ],
    steps: [
      "1. สับเนื้อวัวสดให้หยาบพอประมาณ",
      "2. คลุกเนื้อกับน้ำเพี้ยให้เข้ากัน",
      "3. ใส่พริกป่น ข้าวคั่ว เกลือ และน้ำมะนาว",
      "4. เติมหอมแดงซอยและใบสะระแหน่",
      "5. คลุกเคล้าเบา ๆ แล้วเสิร์ฟทันที"
    ]
  }
];


/* ====== UI ====== */
const grid = document.getElementById('dishesGrid');
const emptyBox = document.getElementById('empty');
const detailArea = document.getElementById('detailArea');
const detailContent = document.getElementById('detailContent');
const detailAside = document.getElementById('detailAside');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');

function renderGrid(items){
  grid.innerHTML = '';
  if(!items.length){
    grid.style.display='none';
    emptyBox.style.display='block';
    return;
  } else {
    grid.style.display='grid';
    emptyBox.style.display='none';
  }

  items.forEach(d => {
    const el = document.createElement('article');
    el.className = 'dish card';
    el.setAttribute('tabindex','0');
    el.innerHTML = `
      <img class="thumb" src="${d.img}" alt="${d.title}">
      <div class="card-body">
        <h3 class="title">${d.title}</h3>
        <div class="short">${d.short}</div>
        <div style="margin-top:10px">
          <button class="btn" data-id="${d.id}">ดูรายละเอียด</button>
        </div>
      </div>
    `;
    el.querySelector('.btn').addEventListener('click', () => showDetail(d.id));
    el.addEventListener('keydown', e => { if(e.key === 'Enter') showDetail(d.id); });
    // กดรูปเพื่อขยาย
    el.querySelector('.thumb').addEventListener('click', () => openModal(d.img, d.title));
    grid.appendChild(el);
  });
}

renderGrid(dishes);

function showDetail(id){
  const d = dishes.find(x => x.id === id);
  if(!d) return;
  detailArea.style.display = 'grid';
  detailContent.innerHTML = `
    <h2 style="margin-top:0">${d.title}</h2>
    <img class="main" src="${d.img}" alt="${d.title}">
    <div class="h-section">
      <h4>คำอธิบาย (ความเป็นมา)</h4>
      <p>${d.history}</p>
    </div>
    <div class="h-section">
      <h4>วิธีทำ</h4>
      <ol>${d.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    </div>
  `;
  detailAside.innerHTML = `
    <h4>วัตถุดิบ</h4>
    <ul>${d.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
    <div style="margin-top:12px">
      <button class="btn" onclick="openModal('${d.img}','${d.title}')">ดูรูปขยาย</button>
      <button class="btn" style="margin-left:8px;background:transparent;color:var(--accent);border:1px solid rgba(192,57,43,0.12);" onclick="closeDetail()">ปิด</button>
    </div>
  `;
  detailArea.scrollIntoView({behavior:'smooth'});
}

function closeDetail(){
  detailArea.style.display = 'none';
}

/* modal */
function openModal(url, alt='รูปอาหาร'){
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  modalImg.src = url;
  modalImg.alt = alt;
}
modal.addEventListener('click', () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  modalImg.src = '';
});
document.addEventListener('keydown', e => { if(e.key === 'Escape') modal.classList.remove('open'); });

/* ====== คำแนะนำ ======
 - ถ้าต้องการเปลี่ยนรูป ให้วางไฟล์ในโฟลเดอร์ images/ แล้วเปลี่ยน d.img เป็น "images/ชื่อไฟล์.jpg"
 - เพิ่มเมนูใหม่ได้โดยเพิ่ม object ใน array dishes ข้างบน (ต้องมี id,title,short,img,history,ingredients,steps)
*/
/* CHAT WIDGET with settings & simple chatbot */
(function(){
  const STORAGE_KEY = 'isan_chat_v3_messages';
  const SOCIAL_KEY = 'isan_chat_v3_social';

  // default social (can be overridden by stored)
  const DEFAULT_SOCIAL = {
    fb: 'https://facebook.com/yourpage',
    ig: 'https://instagram.com/yourprofile',
    tt: 'https://www.tiktok.com/@yourprofile'
  };

  // elements
  const widget = document.getElementById('chatWidget');
  const panel = document.getElementById('chatPanel');
  const minBtn = document.getElementById('chatMinimize');
  const collapseBtn = document.getElementById('chatCollapse');
  const closeBtn = document.getElementById('chatClose');
  const settingsBtn = document.getElementById('chatSettingsBtn');
  const settingsModal = document.getElementById('chatSettingsModal');
  const saveSocialBtn = document.getElementById('saveSocial');
  const cancelSocialBtn = document.getElementById('cancelSocial');
  const inputFB = document.getElementById('setFB');
  const inputIG = document.getElementById('setIG');
  const inputTT = document.getElementById('setTT');

  const form = document.getElementById('chatForm');
  const nameInput = document.getElementById('chatName');
  const textInput = document.getElementById('chatText');
  const messagesBox = document.getElementById('chatMessages');
  const mailBtn = document.getElementById('chatSendMail');
  const socialArea = document.getElementById('socialLinksArea');

  // load/save helpers
  function loadMessages(){ try{ return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }catch(e){ return []; } }
  function saveMessages(list){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }catch(e){} }
  function loadSocial(){ try{ return JSON.parse(localStorage.getItem(SOCIAL_KEY) || 'null') || DEFAULT_SOCIAL; }catch(e){ return DEFAULT_SOCIAL; } }
  function saveSocial(obj){ try{ localStorage.setItem(SOCIAL_KEY, JSON.stringify(obj)); }catch(e){} }

  // render social links (with image + full name)
  function renderSocialLinks(){
    const s = loadSocial();
    socialArea.innerHTML = '';
    // fb
    const aFB = document.createElement('a');
    aFB.className = 'social-link';
    aFB.href = s.fb || '#';
    aFB.target = '_blank';
    aFB.rel = 'noopener';
    aFB.innerHTML = `<img src="images/icon-fb.png" alt="Facebook"> Facebook`;
    socialArea.appendChild(aFB);
    // ig
    const aIG = document.createElement('a');
    aIG.className = 'social-link';
    aIG.href = s.ig || '#';
    aIG.target = '_blank';
    aIG.rel = 'noopener';
    aIG.innerHTML = `<img src="images/icon-ig.png" alt="Instagram"> Instagram`;
    socialArea.appendChild(aIG);
    // tt
    const aTT = document.createElement('a');
    aTT.className = 'social-link';
    aTT.href = s.tt || '#';
    aTT.target = '_blank';
    aTT.rel = 'noopener';
    aTT.innerHTML = `<img src="images/icon-tt.png" alt="TikTok"> TikTok`;
    socialArea.appendChild(aTT);
  }

  // messages UI
  function renderMessages(){
    const list = loadMessages();
    messagesBox.innerHTML = '';
    if(list.length === 0){
      messagesBox.innerHTML = '<div class="msg bot"><div class="bubble">สวัสดีครับ! มีอะไรให้ช่วยไหมครับ 😊</div></div>';
      return;
    }
    list.forEach(m => {
      appendMsgToDOM(m);
    });
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function appendMsgToDOM(m){
    const el = document.createElement('div');
    el.className = 'msg ' + (m.type === 'user' ? 'user' : 'bot');
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const namePart = m.type === 'user' && m.name ? `<div style="font-weight:700;margin-bottom:4px">${escapeHtml(m.name)}</div>` : '';
    bubble.innerHTML = namePart + `<div>${escapeHtml(m.text)}</div><div class="meta">${new Date(m.t).toLocaleString()}</div>`;
    el.appendChild(bubble);
    messagesBox.appendChild(el);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function addMessage(name, text, type='user'){
    const list = loadMessages();
    const msg = { name: name||'', text: text||'', type: type, t: Date.now() };
    list.push(msg);
    saveMessages(list);
    appendMsgToDOM(msg);
  }

})();

/* CHAT WIDGET + SIMPLE CHATBOT
   วางทับ script แชทเดิมของคุณ
*/
(function(){
  // ====== CONFIG ======
  const CHAT_CONFIG = {
    useOpenAI: false, // ถ้า true จะพยายามส่งข้อความไปยัง openaiProxyUrl (ต้องมี server ของคุณ)
    openaiProxyUrl: '/api/chat', // ตัวอย่าง endpoint ของคุณ (server-side) -> ห้ามใส่ API key ใน frontend
    webhookUrl: '', // ถ้ามี webhook เอาไว้ส่งข้อความ (POST JSON)
    recipientEmail: 'isan@example.com' // สำหรับ mailto fallback
  };

  // ====== DOM elements (ต้องมีในหน้า) ======
  const widget = document.getElementById('chatWidget');
  const toggleBtn = document.getElementById('chatToggle'); // ปุ่มเปิด
  const panel = document.getElementById('chatPanel');
  const collapseBtn = document.getElementById('chatCollapse');
  const closeBtn = document.getElementById('chatClose');
  const form = document.getElementById('chatForm');
  const nameInput = document.getElementById('chatName');
  const textInput = document.getElementById('chatText');
  const messagesBox = document.getElementById('chatMessages');
  const mailBtn = document.getElementById('chatSendMail');

  // ====== storage keys ======
  const STORAGE_KEY = 'isan_chat_v4_messages';

  // ====== helpers ======
  function loadMessages(){ try{ return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch(e){ return []; } }
  function saveMessages(list){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch(e){} }

  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }

  function formatTime(ts){
    try{ return new Date(ts).toLocaleString(); } catch(e){ return ''; }
  }

  // ====== rendering ======
  function appendMessageToDOM(msg){
    const el = document.createElement('div');
    el.className = 'msg ' + (msg.type === 'user' ? 'user' : 'bot');
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const nameHtml = msg.type === 'user' && msg.name ? `<div style="font-weight:700;margin-bottom:6px">${escapeHtml(msg.name)}</div>` : '';
    bubble.innerHTML = nameHtml + `<div>${escapeHtml(msg.text)}</div><div class="meta">${formatTime(msg.t)}</div>`;
    el.appendChild(bubble);
    messagesBox.appendChild(el);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function renderMessages(){
    messagesBox.innerHTML = '';
    const list = loadMessages();
    if(list.length === 0){
      // initial greeting
      const greeting = { name:'บอท', text:'สวัสดีครับ! ผมช่วยได้เรื่องเมนูอาหารอีสาน พิมพ์คำถามหรือพิมพ์ "เมนู" เพื่อดูรายการ', type:'bot', t: Date.now() };
      appendMessageToDOM(greeting);
      return;
    }
    list.forEach(m => appendMessageToDOM(m));
  }

  function addMessage(name, text, type='user'){
    const list = loadMessages();
    const msg = { name: name || '', text: text || '', type, t: Date.now() };
    list.push(msg);
    saveMessages(list);
    appendMessageToDOM(msg);
  }

  // ====== typing indicator utilities ======
  let typingEl = null;
  function showTyping(){
    if(typingEl) return;
    typingEl = document.createElement('div');
    typingEl.className = 'msg bot typing';
    const bubble = document.createElement('div'); bubble.className = 'bubble';
    bubble.innerHTML = '<div class="dots">กำลังพิมพ์<span class="dot">.</span><span class="dot">.</span><span class="dot">.</span></div>';
    typingEl.appendChild(bubble);
    messagesBox.appendChild(typingEl);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }
  function hideTyping(){
    if(typingEl){ typingEl.remove(); typingEl = null; }
  }

  // ====== simple rule-based bot ======
  function simpleBotReply(userText){
    const t = userText.toLowerCase();
    // simple rules
    const rules = [
      { keys: ['สวัสดี','hello','hi'], reply: 'สวัสดีครับ 😊 ยินดีให้คำแนะนำเกี่ยวกับเมนูอีสานหากินยาก เช่น แกงเห็ดเผาะ หมกหน่อไม้ ก้อยไข่มดแดง ฯลฯ' },
      { keys: ['เมนู','รายการ','อาหาร'], reply: 'เรามีเมนู: แกงหน่อไม้ใบย่านาง, แกงผักหวานใส่ไข่มดแดง, ซุปหน่อไม้, แกงเห็ดเผาะ, แจ่วบอง, หมกเห็ดเผาะ, ก้อยไข่มดแดง' },
      { keys: ['แกงหน่อไม้','หน่อไม้'], reply: 'หมก/แกงหน่อไม้: หน่อไม้ต้ม+พริกแกง+ปลา/หมู ห่อใบตองหรือต้มกับใบย่านาง — ต้องการสูตรหรือส่วนผสมไหมครับ?' },
      { keys: ['ตอนไหน','เวลาทำการ','เวลา'], reply: 'เวลาทำการโดยทั่วไป: จันทร์-ศุกร์ 09:00-17:00 (ตอบอัตโนมัติช่วงนอกเวลาตอบช้าครับ)' },
      { keys: ['ขอบคุณ','thanks'], reply: 'ยินดีครับ/ค่ะ 😊 ถ้ามีคำถามอื่นถามได้เลย' },
      { keys: ['แจ่ว','ปลาร้า','แจ่วบอง'], reply: 'แจ่วบองคือปลาร้าต้มคลุกสมุนไพร สามารถเก็บได้นาน กินกับผักสด ถ้าต้องการผมส่งสูตรให้ได้' }
    ];
    for(const r of rules){
      for(const k of r.keys){
        if(t.includes(k)) return r.reply;
      }
    }
    return null;
  }

  // ====== AI proxy call (optional) ======
  async function callOpenAIProxy(userText){
    if(!CHAT_CONFIG.useOpenAI || !CHAT_CONFIG.openaiProxyUrl) return null;
    try{
      showTyping();
      // non-blocking call to your server endpoint that calls OpenAI (do NOT put API key in client)
      const res = await fetch(CHAT_CONFIG.openaiProxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText })
      });
      hideTyping();
      if(!res.ok) return null;
      const data = await res.json();
      // Expect server returns { reply: "..." }
      return data.reply || null;
    }catch(err){
      hideTyping();
      console.warn('openai proxy error', err);
      return null;
    }
  }

  // ====== central respond flow ======
  async function handleUserMessage(name, text){
    addMessage(name, text, 'user');

    // try rule-based
    const ruleReply = simpleBotReply(text);
    if(ruleReply){
      // small delay to feel natural
      showTyping();
      disableInput(true);
      setTimeout(()=>{
        hideTyping();
        addMessage('บอท', ruleReply, 'bot');
        disableInput(false);
      }, 500 + Math.random()*600);
      return;
    }

    // if configured, try openai proxy
    if(CHAT_CONFIG.useOpenAI && CHAT_CONFIG.openaiProxyUrl){
      showTyping(); disableInput(true);
      const aiReply = await callOpenAIProxy(text);
      hideTyping(); disableInput(false);
      if(aiReply){
        addMessage('บอท', aiReply, 'bot');
        return;
      }
    }

    // fallback generic reply
    showTyping(); disableInput(true);
    setTimeout(()=>{
      hideTyping();
      disableInput(false);
      addMessage('บอท', 'ขอโทษครับ ผมยังตอบอันนั้นไม่ได้อัตโนมัติ ลองพิมพ์คำถามเกี่ยวกับเมนูหรือวัตถุดิบเพื่อลองใหม่ หรือกดส่งเป็นอีเมลให้ทีมงานครับ', 'bot');
    }, 800 + Math.random()*600);
  }

  // ====== UI helpers ======
  function disableInput(state){
    textInput.disabled = !!state;
    nameInput.disabled = !!state;
    const btn = form.querySelector('button[type="submit"]');
    if(btn) btn.disabled = !!state;
  }

  // ====== form submit event ======
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    if(!text) return;
    handleUserMessage(name, text);
    textInput.value = '';
    textInput.focus();

    // optional: forward to webhook for logging (non-blocking)
    if(CHAT_CONFIG.webhookUrl){
      fetch(CHAT_CONFIG.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, text, page: location.href, ts: Date.now() })
      }).catch(()=>{/* ignore */});
    }
  });

  // ====== mail fallback ======
  mailBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    const list = loadMessages();
    let body = `ชื่อ: ${name || '-'}\nข้อความ: ${text || '-'}\n\nประวัติข้อความ:\n`;
    list.forEach(m => { body += `- ${formatTime(m.t)} ${m.name?('('+m.name+') '):''}: ${m.text}\n`; });
    const subject = encodeURIComponent('ติดต่อจากเว็บไซต์: ข้อความ');
    const mailto = `mailto:${CHAT_CONFIG.recipientEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });

  // ====== widget open/close ======
  toggleBtn.addEventListener('click', () => {
    widget.classList.add('open'); widget.classList.remove('collapsed');
    panel.setAttribute('aria-hidden','false');
    renderMessages();
    textInput.focus();
  });
  collapseBtn.addEventListener('click', () => {
    widget.classList.remove('open'); widget.classList.add('collapsed');
    panel.setAttribute('aria-hidden','true');
  });
  closeBtn.addEventListener('click', () => {
    widget.classList.remove('open'); widget.classList.add('collapsed');
    panel.setAttribute('aria-hidden','true');
  });

  // ESC to close
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') { widget.classList.remove('open'); widget.classList.add('collapsed'); panel.setAttribute('aria-hidden','true'); } });

  // ====== init ======
  renderMessages();

  // expose for debug
  window.ISAN_CHAT = {
    clearMessages: () => { localStorage.removeItem(STORAGE_KEY); messagesBox.innerHTML=''; renderMessages(); },
    addMessage
  };
})();

