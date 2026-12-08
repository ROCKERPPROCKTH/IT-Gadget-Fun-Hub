const $ = (selector) => document.querySelector(selector);

const welcomeModal = $('#welcomeModal');
const appShell = $('#appShell');
const userNameInput = $('#userName');
const loginBtn = $('#loginBtn');
const loginError = $('#loginError');
const welcomeText = $('#welcomeText');
const themeToggleBtn = $('#themeToggleBtn');

function enterApp() {
  const name = userNameInput.value.trim();
  if (!name) {
    loginError.textContent = 'กรุณากรอกชื่อของคุณก่อนเข้าสู่ระบบ';
    userNameInput.classList.add('input-error');
    return;
  }
  welcomeText.textContent = `สวัสดี คุณ${name}`;
  welcomeModal.classList.add('hidden');
  appShell.classList.remove('hidden');
  document.body.classList.add('logged-in');
}
loginBtn.addEventListener('click', enterApp);
userNameInput.addEventListener('keydown', (event) => event.key === 'Enter' && enterApp());
themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  themeToggleBtn.textContent = document.body.classList.contains('dark-theme') ? 'โหมดสว่าง' : 'โหมดมืด';
});

const products = [
  { id: 1, name: 'เมาส์ไร้สาย RGB', price: 490, image: 'assets/images/rgb_wireless_mouse.jpg' },
  { id: 2, name: 'คีย์บอร์ดกลไก', price: 1290, image: 'assets/images/mechanical_keyboard.jpg' },
  { id: 3, name: 'หูฟังตัดเสียงรบกวน', price: 890, image: 'assets/images/anc_headphone.jpg' },
  { id: 4, name: 'แผ่นรองเมาส์ Gaming XL', price: 350, image: 'assets/images/gaming_mousepad.jpg' }
];
const productList = $('#productList');
const cart = $('#cart');
const totalPriceEl = $('#totalPrice');
const cartCount = $('#cartCount');
let totalPrice = 0;
let cartItems = 0;

products.forEach((product) => {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `<img src="${product.image}" alt="${product.name}" class="product-img"><div class="product-info"><h4>${product.name}</h4><p class="product-price">${product.price.toLocaleString()} บาท</p><button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">เพิ่มลงตะกร้า</button></div>`;
  productList.appendChild(card);
});

function updateCart() {
  totalPriceEl.textContent = totalPrice.toLocaleString();
  cartCount.textContent = cartItems;
}
productList.addEventListener('click', (event) => {
  if (!event.target.classList.contains('add-to-cart-btn')) return;
  const product = products.find((item) => item.id === Number(event.target.dataset.id));
  cart.querySelector('.empty-cart-msg')?.remove();
  const li = document.createElement('li');
  li.className = 'cart-item';
  li.dataset.price = product.price;
  li.innerHTML = `<span>${product.name}<small>${product.price.toLocaleString()} บาท</small></span><button class="remove-cart-btn" aria-label="ลบสินค้า">×</button>`;
  cart.appendChild(li);
  totalPrice += product.price;
  cartItems++;
  updateCart();
});
cart.addEventListener('click', (event) => {
  if (!event.target.classList.contains('remove-cart-btn')) return;
  const item = event.target.closest('.cart-item');
  totalPrice -= Number(item.dataset.price);
  cartItems--;
  item.remove();
  updateCart();
  if (cartItems === 0) cart.innerHTML = '<li class="empty-cart-msg">ยังไม่มีสินค้าในตะกร้า</li>';
});

const startGameBtn = $('#startGameBtn');
const clickTargetBtn = $('#clickTargetBtn');
const gameArea = $('#gameArea');
const timeLeftEl = $('#timeLeft');
const clickScoreEl = $('#clickScore');
const gameResultEl = $('#gameResult');
let score = 0;
let timeLeft = 10;
let gameTimer;

function moveTarget() {
  const maxLeft = Math.max(gameArea.clientWidth - clickTargetBtn.offsetWidth - 16, 8);
  const maxTop = Math.max(gameArea.clientHeight - clickTargetBtn.offsetHeight - 16, 8);
  clickTargetBtn.style.left = `${8 + Math.floor(Math.random() * maxLeft)}px`;
  clickTargetBtn.style.top = `${8 + Math.floor(Math.random() * maxTop)}px`;
  clickTargetBtn.style.transform = 'none';
}
startGameBtn.addEventListener('click', () => {
  score = 0; timeLeft = 10;
  clickScoreEl.textContent = '0'; timeLeftEl.textContent = '10'; gameResultEl.textContent = '';
  clickTargetBtn.disabled = false; startGameBtn.disabled = true; moveTarget();
  clearInterval(gameTimer);
  gameTimer = setInterval(() => {
    timeLeft--; timeLeftEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(gameTimer);
      clickTargetBtn.disabled = true; startGameBtn.disabled = false;
      gameResultEl.textContent = `จบเกม! คุณทำคะแนนได้ ${score} ครั้ง`;
    }
  }, 1000);
});
clickTargetBtn.addEventListener('click', () => {
  if (timeLeft > 0) { score++; clickScoreEl.textContent = score; moveTarget(); }
});

const memoryGrid = $('#memoryGrid');
const memoryMoves = $('#memoryMoves');
const memoryResult = $('#memoryResult');
let memoryMoveCount = 0;
let openCards = [];
let memoryLocked = false;

function resetMemory() {
  const values = ['🎮','🎧','⌨️','🖱️','💻','📱','🎮','🎧','⌨️','🖱️','💻','📱'];

  // Fisher-Yates shuffle: สุ่มตำแหน่งไพ่ให้แตกต่างกันทุกครั้งที่เริ่มเกมใหม่
  for (let i = values.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [values[i], values[randomIndex]] = [values[randomIndex], values[i]];
  }

  memoryMoveCount = 0;
  openCards = [];
  memoryLocked = false;
  memoryMoves.textContent = '0';
  memoryResult.textContent = '';
  memoryGrid.innerHTML = '';

  values.forEach((value) => {
    const card = document.createElement('button');
    card.className = 'memory-card';
    card.dataset.value = value;
    card.setAttribute('aria-label', 'การ์ดที่ยังปิดอยู่');
    card.innerHTML = '<span class="card-back">?</span><span class="card-front">' + value + '</span>';
    memoryGrid.appendChild(card);
  });
}

memoryGrid.addEventListener('click', (event) => {
  const card = event.target.closest('.memory-card');
  if (!card || memoryLocked || card.classList.contains('matched') || card.classList.contains('open')) return;

  card.classList.add('open');
  card.setAttribute('aria-label', 'เปิดการ์ด ' + card.dataset.value);
  openCards.push(card);

  if (openCards.length === 2) {
    memoryMoveCount++;
    memoryMoves.textContent = memoryMoveCount;

    if (openCards[0].dataset.value === openCards[1].dataset.value) {
      openCards.forEach((item) => {
        item.classList.add('open', 'matched');
        item.setAttribute('aria-label', 'จับคู่แล้ว ' + item.dataset.value);
        item.setAttribute('aria-pressed', 'true');
      });
      openCards = [];

      if (document.querySelectorAll('.memory-card.matched').length === 12) {
        memoryResult.textContent = `คุณชนะใน ${memoryMoveCount} รอบการเปิด!`;
      }
    } else {
      memoryLocked = true;
      openCards.forEach((item) => item.classList.add('memory-mismatch'));

      setTimeout(() => {
        openCards.forEach((item) => {
          item.classList.remove('open', 'memory-mismatch');
          item.setAttribute('aria-label', 'การ์ดที่ยังปิดอยู่');
        });
        openCards = [];
        memoryLocked = false;
      }, 850);
    }
  }
});
$('#resetMemoryBtn').addEventListener('click', resetMemory);
resetMemory();

const chessBoard = $('#chessBoard');
const chessTurn = $('#chessTurn');
const chessStatus = $('#chessStatus');
const capturedPieces = $('#capturedPieces');
const initial = [
  ['♜','♞','♝','♛','♚','♝','♞','♜'],['♟','♟','♟','♟','♟','♟','♟','♟'],
  ['','','','','','','',''],['','','','','','','',''],['','','','','','','',''],['','','','','','','',''],
  ['♙','♙','♙','♙','♙','♙','♙','♙'],['♖','♘','♗','♕','♔','♗','♘','♖']
];
let chessState = [];
let selected = null;
let legalMoves = [];
let turn = 'white';
let captured = [];
const whitePieces = '♙♖♘♗♕♔';
const blackPieces = '♟♜♞♝♛♚';

function renderChess() {
  chessBoard.innerHTML = '';
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const square = document.createElement('button');
      square.className = `chess-square ${(row + col) % 2 ? 'dark-square' : 'light-square'}`;
      square.dataset.row = row;
      square.dataset.col = col;
      square.textContent = chessState[row][col];

      if (selected?.row === row && selected?.col === col) {
        square.classList.add('selected');
      }

      if (legalMoves.some((move) => move.row === row && move.col === col)) {
        square.classList.add(chessState[row][col] ? 'legal-capture' : 'legal-move');
      }

      chessBoard.appendChild(square);
    }
  }
  chessTurn.textContent = turn === 'white' ? 'ขาว' : 'ดำ';
  capturedPieces.textContent = captured.length ? 'กินแล้ว: ' + captured.join(' ') : 'ไม่มีหมากที่ถูกกิน';
}

function isPathClear(from, to) {
  const dr = Math.sign(to.row - from.row);
  const dc = Math.sign(to.col - from.col);
  let row = from.row + dr;
  let col = from.col + dc;

  while (row !== to.row || col !== to.col) {
    if (chessState[row][col]) return false;
    row += dr;
    col += dc;
  }
  return true;
}

function validMove(from, to, piece) {
  const dr = to.row - from.row;
  const dc = to.col - from.col;
  const target = chessState[to.row][to.col];

  if (turn === 'white' ? !whitePieces.includes(piece) : !blackPieces.includes(piece)) return false;
  if (target && (turn === 'white' ? whitePieces.includes(target) : blackPieces.includes(target))) return false;

  if (piece === '♙' || piece === '♟') {
    const direction = piece === '♙' ? -1 : 1;
    const start = piece === '♙' ? 6 : 1;
    if (dc === 0 && dr === direction && !target) return true;
    if (dc === 0 && from.row === start && dr === 2 * direction && !target && !chessState[from.row + direction][from.col]) return true;
    return Math.abs(dc) === 1 && dr === direction && !!target;
  }

  if ('♖♜'.includes(piece)) {
    if (dr !== 0 && dc !== 0) return false;
    return isPathClear(from, to);
  }

  if ('♗♝'.includes(piece)) {
    if (Math.abs(dr) !== Math.abs(dc)) return false;
    return isPathClear(from, to);
  }

  if ('♕♛'.includes(piece)) {
    if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return false;
    return isPathClear(from, to);
  }

  if ('♘♞'.includes(piece)) {
    return (Math.abs(dr) === 2 && Math.abs(dc) === 1) || (Math.abs(dr) === 1 && Math.abs(dc) === 2);
  }

  if ('♔♚'.includes(piece)) {
    return Math.max(Math.abs(dr), Math.abs(dc)) === 1;
  }

  return false;
}

function getLegalMoves(from) {
  const piece = chessState[from.row][from.col];
  const moves = [];

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (validMove(from, { row, col }, piece)) {
        moves.push({ row, col });
      }
    }
  }

  return moves;
}

chessBoard.addEventListener('click', (event) => {
  const square = event.target.closest('.chess-square');
  if (!square) return;

  const row = Number(square.dataset.row);
  const col = Number(square.dataset.col);
  const piece = chessState[row][col];

  if (!selected) {
    if (piece && (turn === 'white' ? whitePieces.includes(piece) : blackPieces.includes(piece))) {
      selected = { row, col };
      legalMoves = getLegalMoves(selected);
      chessStatus.textContent = legalMoves.length
        ? 'เลือกช่องสีน้ำเงินที่จุดสีเหลือง'
        : 'หมากตัวนี้ไม่มีช่องเดิน';
    }
  } else {
    const canMove = legalMoves.some((move) => move.row === row && move.col === col);

    if (canMove) {
      if (piece) captured.push(piece);
      chessState[row][col] = chessState[selected.row][selected.col];
      chessState[selected.row][selected.col] = '';
      selected = null;
      legalMoves = [];
      turn = turn === 'white' ? 'black' : 'white';
      chessStatus.textContent = `ตา${turn === 'white' ? 'ขาว' : 'ดำ'}เดิน`;
    } else if (piece && (turn === 'white' ? whitePieces.includes(piece) : blackPieces.includes(piece))) {
      selected = { row, col };
      legalMoves = getLegalMoves(selected);
      chessStatus.textContent = legalMoves.length
        ? 'เลือกช่องสีน้ำเงินที่จุดสีเหลือง'
        : 'หมากตัวนี้ไม่มีช่องเดิน';
    } else {
      selected = null;
      legalMoves = [];
      chessStatus.textContent = 'การเดินไม่ถูกต้อง ลองเลือกหมากใหม่';
    }
  }

  renderChess();
});

function resetChess() {
  chessState = initial.map((row) => [...row]);
  selected = null;
  legalMoves = [];
  turn = 'white';
  captured = [];
  chessStatus.textContent = 'รอขาวเดินก่อน';
  renderChess();
}
$('#resetChessBtn').addEventListener('click', resetChess); resetChess();

document.querySelectorAll('.game-tab').forEach((tab) => tab.addEventListener('click', () => {
  document.querySelectorAll('.game-tab').forEach((item) => item.classList.remove('active'));
  document.querySelectorAll('.game-panel').forEach((panel) => panel.classList.remove('active'));
  tab.classList.add('active'); $('#' + tab.dataset.target).classList.add('active');
}));

const surveyForm = $('#surveyForm');
surveyForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let valid = true;
  $('#fullName').style.borderColor = ''; $('#email').style.borderColor = ''; $('#ratingBox').style.borderColor = '';
  $('#nameError').textContent = ''; $('#emailError').textContent = ''; $('#ratingError').textContent = '';
  const name = $('#fullName').value.trim(); const email = $('#email').value.trim();
  const rating = document.querySelector('input[name="satisfaction"]:checked');
  if (!name) { $('#fullName').style.borderColor = 'var(--danger)'; $('#nameError').textContent = 'กรุณากรอกชื่อ-นามสกุล'; valid = false; }
  if (!email || !email.includes('@')) { $('#email').style.borderColor = 'var(--danger)'; $('#emailError').textContent = 'กรุณากรอกอีเมลให้ถูกต้อง'; valid = false; }
  if (!rating) { $('#ratingBox').style.borderColor = 'var(--danger)'; $('#ratingError').textContent = 'กรุณาเลือกระดับความพึงพอใจ'; valid = false; }
  if (valid) {
    surveyForm.classList.add('hidden'); $('#thankYouBox').classList.remove('hidden');
    $('#surveySummary').innerHTML = `<p><strong>ชื่อ:</strong> ${name}</p><p><strong>อีเมล:</strong> ${email}</p><p><strong>ความพึงพอใจ:</strong> ${rating.value}</p><p><strong>ข้อเสนอแนะ:</strong> ${$('#feedback').value.trim() || 'ไม่มีข้อเสนอแนะเพิ่มเติม'}</p>`;
  }
});
$('#resetSurveyBtn').addEventListener('click', () => { $('#thankYouBox').classList.add('hidden'); surveyForm.classList.remove('hidden'); surveyForm.reset(); });

const liveNote = $('#liveNote');
liveNote.addEventListener('input', () => {
  const length = liveNote.value.length;
  $('#charCount').textContent = `พิมพ์ไปแล้ว: ${length} / 200 ตัวอักษร`;
  $('#charCount').classList.toggle('over-limit', length > 200);
  liveNote.style.borderColor = length > 200 ? 'var(--danger)' : '';
});
$('#clearNoteBtn').addEventListener('click', () => { liveNote.value = ''; $('#charCount').textContent = 'พิมพ์ไปแล้ว: 0 / 200 ตัวอักษร'; liveNote.style.borderColor = ''; });

function updateClock() { const now = new Date(); $('#digitalClock').textContent = [now.getHours(), now.getMinutes(), now.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':'); }
updateClock(); setInterval(updateClock, 1000);
