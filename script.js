// =========================================================================
// ฟังก์ชันที่ 1: ระบบยินดีต้อนรับเข้าสู่เว็บไซต์ (Welcome & Personalization)
// DOM Methods ที่ใช้: document.querySelector(), addEventListener(), .value,
// .textContent, classList.toggle()
// =========================================================================

// เข้าถึง Element ที่จำเป็นด้วย document.querySelector()
const welcomeModal = document.querySelector('#welcomeModal');
const userNameInput = document.querySelector('#userName');
const loginBtn = document.querySelector('#loginBtn');
const loginError = document.querySelector('#loginError');
const welcomeText = document.querySelector('#welcomeText');
const themeToggleBtn = document.querySelector('#themeToggleBtn');

// ดักจับการคลิกปุ่มยืนยันชื่อผู้ใช้
loginBtn.addEventListener('click', function () {
  // ดึงค่าจากช่อง input ด้วย .value และตัดช่องว่างหัว-ท้ายด้วย .trim()
  const name = userNameInput.value.trim();

  // ตรวจสอบว่าผู้ใช้กรอกชื่อหรือไม่ หากว่างให้แจ้งเตือน
  if (name === '') {
    loginError.textContent = 'กรุณากรอกชื่อของคุณก่อนเข้าสู่ระบบ';
    userNameInput.style.borderColor = 'red';
    return;
  }

  // หากกรอกสำเร็จ: อัปเดตชื่อบนส่วนหัวด้วย .textContent แล้วปิดหน้าต่าง Modal
  welcomeText.textContent = `ยินดีต้อนรับ คุณ${name} เข้าสู่ระบบ`;
  welcomeModal.classList.add('hidden');
});

// รองรับการกดปุ่ม Enter ในช่องกรอกชื่อเพื่อยืนยันได้เช่นกัน
userNameInput.addEventListener('keyup', function (e) {
  if (e.key === 'Enter') {
    loginBtn.click();
  }
});

// ดักจับการคลิกปุ่มสลับธีม Dark / Light Mode
themeToggleBtn.addEventListener('click', function () {
  // สลับคลาส dark-theme บน <body> ด้วย classList.toggle()
  document.body.classList.toggle('dark-theme');

  // เปลี่ยนข้อความบนปุ่มให้สอดคล้องกับธีมปัจจุบัน
  if (document.body.classList.contains('dark-theme')) {
    themeToggleBtn.textContent = 'โหมดสว่าง';
  } else {
    themeToggleBtn.textContent = 'โหมดมืด';
  }
});


// =========================================================================
// ฟังก์ชันที่ 2: ระบบหน้าร้านขายสินค้าไอที (Interactive Shop & Cart)
// DOM Methods ที่ใช้: document.createElement(), appendChild(),
// element.remove(), .innerHTML, Event Delegation
// =========================================================================

// เก็บข้อมูลสินค้าในรูปแบบ Array of Objects
// หมายเหตุ: สามารถเปลี่ยน URL ใน property "image" เป็นพาธรูปภาพจริงได้ภายหลัง
// เช่น image: "./images/mouse.jpg"
const products = [
  {
    id: 1,
    name: 'เมาส์ไร้สาย RGB',
    price: 490,
    image: 'assets/images/rgb_wireless_mouse.jpg'
  },
  {
    id: 2,
    name: 'คีย์บอร์ดกลไก',
    price: 1290,
    image: 'assets/images/mechanical_keyboard.jpg'
  },
  {
    id: 3,
    name: 'หูฟังตัดเสียงรบกวน',
    price: 890,
    image: 'assets/images/anc_headphone.jpg'
  },
  {
    id: 4,
    name: 'แผ่นรองเมาส์ Gaming XL',
    price: 350,
    image: 'assets/images/gaming_mousepad.jpg'
  }
];

const productListEl = document.querySelector('#productList');
const cartEl = document.querySelector('#cart');
const totalPriceEl = document.querySelector('#totalPrice');

// ตัวแปรเก็บราคารวมสุทธิปัจจุบัน
let totalPrice = 0;

// ฟังก์ชันวนลูปสร้างการ์ดสินค้าลงบนหน้าเว็บแบบอัตโนมัติ
function renderProducts() {
  products.forEach(function (product) {
    // สร้างแท็ก <div> ใหม่ด้วย document.createElement()
    const card = document.createElement('div');
    card.className = 'product-card';

    // กำหนดโครงสร้างการ์ดสินค้าด้วย .innerHTML พร้อมรูปภาพและปุ่มเพิ่มลงตะกร้า
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-img">
      <div class="product-info">
        <h4>${product.name}</h4>
        <p class="product-price">${product.price.toLocaleString()} บาท</p>
        <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
          เพิ่มลงตะกร้า
        </button>
      </div>
    `;

    // นำการ์ดที่สร้างไปต่อท้ายใน #productList ด้วย appendChild()
    productListEl.appendChild(card);
  });
}

// ฟังก์ชันอัปเดตราคารวมบนหน้าจอ
function updateTotalPrice() {
  totalPriceEl.textContent = totalPrice.toLocaleString();
}

// ใช้ Event Delegation ดักจับการคลิกปุ่ม "เพิ่มลงตะกร้า" จากกล่องแม่ (#productList)
productListEl.addEventListener('click', function (e) {
  // ตรวจสอบว่าสิ่งที่คลิกคือปุ่มที่มีคลาส add-to-cart-btn หรือไม่
  if (e.target.classList.contains('add-to-cart-btn')) {
    const productId = Number(e.target.dataset.id);
    const selectedProduct = products.find(function (item) {
      return item.id === productId;
    });

    if (selectedProduct) {
      addToCart(selectedProduct);
    }
  }
});

// ฟังก์ชันเพิ่มสินค้าลงในตะกร้า (#cart)
function addToCart(product) {
  // ลบข้อความ "ยังไม่มีสินค้าในตะกร้า" ออกหากมีอยู่
  const emptyMsg = cartEl.querySelector('.empty-cart-msg');
  if (emptyMsg) {
    emptyMsg.remove();
  }

  // สร้าง Element <li> ใหม่สำหรับสินค้าในตะกร้า
  const li = document.createElement('li');
  li.className = 'cart-item';
  li.dataset.price = product.price; // เก็บราคาไว้ใน data-price เพื่อใช้หักยอดตอนลบ

  li.innerHTML = `
    <span>${product.name} (${product.price.toLocaleString()} บ.)</span>
    <button class="btn btn-danger remove-cart-btn">ลบ</button>
  `;

  // เพิ่มรายการลงใน <ul id="cart"> ด้วย appendChild()
  cartEl.appendChild(li);

  // บวกยอดเงินและอัปเดตหน้าจอทันทีแบบเรียลไทม์
  totalPrice += product.price;
  updateTotalPrice();
}

// ใช้ Event Delegation ดักจับการคลิกปุ่ม "ลบ" ภายในตะกร้า (#cart)
cartEl.addEventListener('click', function (e) {
  if (e.target.classList.contains('remove-cart-btn')) {
    // หา Element แม่ <li> ของปุ่มลบที่ถูกคลิก
    const cartItem = e.target.closest('.cart-item');
    const itemPrice = Number(cartItem.dataset.price);

    // ลบรายการสินค้านั้นออกจากหน้าเว็บด้วย element.remove()
    cartItem.remove();

    // ตัดลดยอดเงินรวมทันที
    totalPrice -= itemPrice;
    updateTotalPrice();

    // หากลบจนไม่เหลือสินค้าในตะกร้า ให้แสดงข้อความตะกร้าว่างกลับมา
    if (cartEl.children.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'empty-cart-msg';
      emptyLi.textContent = 'ยังไม่มีสินค้าในตะกร้า';
      cartEl.appendChild(emptyLi);
    }
  }
});

// เรียกสร้างการ์ดสินค้าทันทีเมื่อเปิดเว็บ
renderProducts();


// =========================================================================
// ฟังก์ชันที่ 3: มินิเกมโต้ตอบ (ตัวเลือก ข: เกมทดสอบความเร็วคลิก 10 วินาที)
// DOM Methods ที่ใช้: setInterval(), clearInterval(), style.top/left,
// .disabled = true, Math.random()
// =========================================================================

const startGameBtn = document.querySelector('#startGameBtn');
const clickTargetBtn = document.querySelector('#clickTargetBtn');
const gameArea = document.querySelector('#gameArea');
const timeLeftEl = document.querySelector('#timeLeft');
const clickScoreEl = document.querySelector('#clickScore');
const gameResultEl = document.querySelector('#gameResult');

let score = 0;
let timeLeft = 10;
let gameTimer = null;

// ฟังก์ชันสุ่มย้ายตำแหน่งปุ่ม "คลิกฉันสิ!" ภายในกรอบ #gameArea
function moveTargetButton() {
  // คำนวณขอบเขตสูงสุดไม่ให้ปุ่มล้นออกนอกกรอบเกม
  const maxLeft = gameArea.clientWidth - clickTargetBtn.offsetWidth - 10;
  const maxTop = gameArea.clientHeight - clickTargetBtn.offsetHeight - 10;

  // สุ่มพิกัดใหม่ด้วย Math.random()
  const randomLeft = Math.floor(Math.random() * Math.max(maxLeft, 1));
  const randomTop = Math.floor(Math.random() * Math.max(maxTop, 1));

  // ยกเลิก transform เดิมแล้วกำหนดพิกัดใหม่ผ่าน style.left และ style.top
  clickTargetBtn.style.transform = 'none';
  clickTargetBtn.style.left = `${randomLeft}px`;
  clickTargetBtn.style.top = `${randomTop}px`;
}

// เมื่อกดปุ่มเริ่มเกม
startGameBtn.addEventListener('click', function () {
  // รีเซ็ตค่าเริ่มต้น
  score = 0;
  timeLeft = 10;
  clickScoreEl.textContent = score;
  timeLeftEl.textContent = timeLeft;
  gameResultEl.textContent = '';

  // เปิดใช้งานปุ่มเป้าหมาย และปิดปุ่มเริ่มเกมชั่วคราวด้วย .disabled = true
  clickTargetBtn.disabled = false;
  startGameBtn.disabled = true;

  // สุ่มตำแหน่งเริ่มต้นของปุ่ม
  moveTargetButton();

  // เริ่มนับถอยหลังทุกๆ 1 วินาที (1000 มิลลิวินาที) ด้วย setInterval()
  gameTimer = setInterval(function () {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;

    // เมื่อหมดเวลา 0 วินาที
    if (timeLeft <= 0) {
      clearInterval(gameTimer); // หยุดการนับเวลาด้วย clearInterval()
      clickTargetBtn.disabled = true; // ปิดการกดปุ่มเป้าหมาย
      startGameBtn.disabled = false; // เปิดปุ่มเริ่มเกมให้เล่นรอบใหม่ได้
      gameResultEl.textContent = `หมดเวลา! คุณทำคะแนนได้ทั้งหมด ${score} ครั้ง`;
    }
  }, 1000);
});

// เมื่อคลิกปุ่ม "คลิกฉันสิ!" ระหว่างเล่นเกม
clickTargetBtn.addEventListener('click', function () {
  if (timeLeft > 0) {
    score++;
    clickScoreEl.textContent = score;
    moveTargetButton(); // ย้ายปุ่มไปตำแหน่งสุ่มใหม่ทุกครั้งที่คลิก
  }
});


// =========================================================================
// ฟังก์ชันที่ 4: แบบสอบถามความพึงพอใจและตรวจสอบข้อมูล (Form Validation)
// DOM Methods ที่ใช้: e.preventDefault(), form.reset(), style.borderColor,
// querySelector('input[name="satisfaction"]:checked')
// =========================================================================

const surveyForm = document.querySelector('#surveyForm');
const fullNameInput = document.querySelector('#fullName');
const emailInput = document.querySelector('#email');
const ratingBox = document.querySelector('#ratingBox');
const feedbackInput = document.querySelector('#feedback');

const nameError = document.querySelector('#nameError');
const emailError = document.querySelector('#emailError');
const ratingError = document.querySelector('#ratingError');

const thankYouBox = document.querySelector('#thankYouBox');
const surveySummary = document.querySelector('#surveySummary');
const resetSurveyBtn = document.querySelector('#resetSurveyBtn');

// ดักจับเหตุการณ์การส่งฟอร์ม (submit)
surveyForm.addEventListener('submit', function (e) {
  // ป้องกันไม่ให้หน้าเว็บรีเฟรชใหม่ด้วย e.preventDefault()
  e.preventDefault();

  // ล้างสถานะสีกรอบและข้อความแจ้งเตือนก่อนตรวจสอบรอบใหม่
  let isValid = true;
  fullNameInput.style.borderColor = '';
  emailInput.style.borderColor = '';
  ratingBox.style.borderColor = '';
  nameError.textContent = '';
  emailError.textContent = '';
  ratingError.textContent = '';

  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  // ดึงค่า Radio button ที่ผู้ใช้เลือกด้วย :checked
  const selectedRating = document.querySelector('input[name="satisfaction"]:checked');
  const feedback = feedbackInput.value.trim() || 'ไม่มีข้อเสนอแนะเพิ่มเติม';

  // ตรวจสอบช่องชื่อ-นามสกุล
  if (fullName === '') {
    fullNameInput.style.borderColor = 'red';
    nameError.textContent = 'กรุณากรอกชื่อ-นามสกุล';
    isValid = false;
  }

  // ตรวจสอบช่องอีเมล (ต้องไม่ว่างและมีเครื่องหมาย @)
  if (email === '' || !email.includes('@')) {
    emailInput.style.borderColor = 'red';
    emailError.textContent = 'กรุณากรอกอีเมลให้ถูกต้อง';
    isValid = false;
  }

  // ตรวจสอบการเลือกระดับความพึงพอใจ
  if (!selectedRating) {
    ratingBox.style.borderColor = 'red';
    ratingError.textContent = 'กรุณาเลือกระดับความพึงพอใจ';
    isValid = false;
  }

  // หากข้อมูลครบถ้วนถูกต้อง
  if (isValid) {
    // ซ่อนแบบฟอร์มและแสดงกล่องขอบคุณพร้อมสรุปคำตอบทันที
    surveyForm.classList.add('hidden');
    thankYouBox.classList.remove('hidden');

    surveySummary.innerHTML = `
      <p><strong>ชื่อ-นามสกุล:</strong> ${fullName}</p>
      <p><strong>อีเมล:</strong> ${email}</p>
      <p><strong>ระดับความพึงพอใจ:</strong> ${selectedRating.value}</p>
      <p><strong>ข้อเสนอแนะ:</strong> ${feedback}</p>
    `;

    // ล้างค่าในฟอร์มให้กลับเป็นค่าว่างด้วย form.reset()
    surveyForm.reset();
  }
});

// ปุ่มสำหรับเปิดแบบฟอร์มกลับมาทำใหม่อีกครั้ง
resetSurveyBtn.addEventListener('click', function () {
  thankYouBox.classList.add('hidden');
  surveyForm.classList.remove('hidden');
});


// =========================================================================
// ฟังก์ชันที่ 5 (ส่วนเพิ่มเติม): นาฬิกาดิจิทัล & สมุดบันทึกสด
// DOM Methods / APIs ที่ใช้: new Date(), setInterval(), input event
// =========================================================================

// --- 5.1 ระบบ Live Text Counter ---
const liveNote = document.querySelector('#liveNote');
const charCount = document.querySelector('#charCount');
const clearNoteBtn = document.querySelector('#clearNoteBtn');
const MAX_CHARS = 200;

// ดักจับการพิมพ์ข้อความแบบสดๆ ด้วย Event 'input'
liveNote.addEventListener('input', function () {
  const currentLength = liveNote.value.length;
  charCount.textContent = `พิมพ์ไปแล้ว: ${currentLength} / ${MAX_CHARS} ตัวอักษร`;

  // หากเกิน 200 ตัวอักษรให้เปลี่ยนสีตัวอักษรเป็นสีแดง
  if (currentLength > MAX_CHARS) {
    charCount.classList.add('over-limit');
    liveNote.style.borderColor = 'red';
  } else {
    charCount.classList.remove('over-limit');
    liveNote.style.borderColor = '';
  }
});

// ปุ่มล้างข้อความในสมุดบันทึก
clearNoteBtn.addEventListener('click', function () {
  liveNote.value = '';
  charCount.textContent = `พิมพ์ไปแล้ว: 0 / ${MAX_CHARS} ตัวอักษร`;
  charCount.classList.remove('over-limit');
  liveNote.style.borderColor = '';
});

// --- 5.2 ระบบนาฬิกาดิจิทัลบนแถบเมนู ---
const digitalClock = document.querySelector('#digitalClock');

function updateClock() {
  // ดึงเวลาปัจจุบันจากเครื่องด้วย new Date()
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  digitalClock.textContent = `${hours}:${minutes}:${seconds}`;
}

// แสดงเวลาทันทีเมื่อเปิดหน้าเว็บ และอัปเดตทุกๆ 1 วินาทีแบบอัตโนมัติ
updateClock();
setInterval(updateClock, 1000);