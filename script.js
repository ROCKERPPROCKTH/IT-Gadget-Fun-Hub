<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>IT Shop & Games Hub</title>
  <link rel="stylesheet" href="assets/styles.css">
  <script src="https://kit.fontawesome.com/a076d05399.js"></script>
</head>
<body>
  <!-- ฟังก์ชันที่ 1: ระบบยินดีต้อนรับเข้าสู่เว็บไซต์ (Welcome & Personalization) -->
  <div id="welcomeModal" class="modal">
    <div class="modal-content">
      <span class="close" id="closeWelcomeModal">&times;</span>
      <h2>ยินดีต้อนรับสู่เว็บไซต์ของเรา!</h2>
      <label for="userName">กรุณากรอกชื่อของคุณ:</label>
      <input type="text" id="userName" placeholder="ชื่อ-นามสกุล">
      <div class="error-message" id="loginError"></div>
      <button id="loginBtn" class="btn">เข้าสู่ระบบ</button>
      <p>หรือ <a href="#" id="guestLogin">เข้าสู่ระบบในนามผู้เยี่ยมชม</a></p>
    </div>
  </div>

  <!-- ส่วนหลักของแอปพลิเคชัน -->
  <div id="appShell" class="hidden">
    <!-- แถบเมนู -->
    <header>
      <div class="logo">IT Shop & Games Hub</div>
      <div id="digitalClock" class="clock"></div>
      <button id="themeToggleBtn" class="btn">โหมดมืด</button>
    </header>

    <!-- แถบเมนูด้านข้าง -->
    <nav>
      <ul>
        <li><a href="#welcomeSection" class="active">ยินดีต้อนรับ</a></li>
        <li><a href="#shopSection">หน้าร้านสินค้า</a></li>
        <li><a href="#gamesSection">มินิเกม</a></li>
        <li><a href="#surveySection">แบบสอบถาม</a></li>
        <li><a href="#notesSection">สมุดบันทึก</a></li>
      </ul>
    </nav>

    <!-- เนื้อหาหลัก -->
    <main>
      <!-- ฟังก์ชันที่ 2: ระบบหน้าร้านขายสินค้าไอที (Interactive Shop & Cart) -->
      <section id="shopSection" class="active">
        <h2>หน้าร้านสินค้า</h2>
        <div id="productList" class="product-list"></div>
        <div id="cart" class="cart">
          <h3>ตะกร้าสินค้า</h3>
          <ul id="cartItems"></ul>
          <div class="cart-summary">
            <span>ราคารวม:</span>
            <span id="totalPrice">0</span> บาท
          </div>
          <button id="checkoutBtn" class="btn">ชำระเงิน</button>
        </div>
      </section>

      <!-- ฟังก์ชันที่ 3: มินิเกมโต้ตอบ (Interactive Mini-Games) -->
      <section id="gamesSection" class="hidden">
        <h2>มินิเกม</h2>
        <!-- เกมทดสอบความเร็วคลิก -->
        <div id="clickTestGame" class="game-panel">
          <h3>เกมทดสอบความเร็วคลิก</h3>
          <button id="startGameBtn" class="btn">เริ่มเกม</button>
          <div id="gameArea" class="game-area">
            <button id="clickTargetBtn" class="click-target">คลิกฉันสิ!</button>
          </div>
          <div class="game-info">
            <div>เวลาที่เหลือ: <span id="timeLeft">10</span> วินาที</div>
            <div>คะแนน: <span id="clickScore">0</span></div>
          </div>
          <div id="gameResult" class="game-result"></div>
        </div>

        <!-- เกมจับคู่การ์ดความจำ -->
        <div id="memoryGame" class="game-panel hidden">
          <h3>เกมจับคู่การ์ดความจำ</h3>
          <div id="memoryGrid" class="memory-grid"></div>
          <div class="game-info">
            <div>จำนวนการเปิดการ์ด: <span id="memoryMoves">0</span> ครั้ง</div>
            <div id="memoryResult" class="game-result"></div>
          </div>
          <button id="resetMemoryBtn" class="btn">เริ่มใหม่</button>
        </div>

        <!-- เกมหมากรุกคลาสสิก -->
        <div id="chessGame" class="game-panel hidden">
          <h3>เกมหมากรุกคลาสสิก</h3>
          <div id="chessBoard" class="chess-board"></div>
          <div class="game-info">
            <div id="chessTurn">ตาขาว</div>
            <div id="chessStatus" class="chess-status">รอขาวเดินก่อน</div>
            <div id="capturedPieces" class="captured-pieces">ไม่มีหมากที่ถูกกิน</div>
          </div>
          <button id="resetChessBtn" class="btn">เริ่มใหม่</button>
        </div>
      </section>

      <!-- ฟังก์ชันที่ 4: แบบสอบถามความพึงพอใจและตรวจสอบข้อมูล (Form Validation) -->
      <section id="surveySection" class="hidden">
        <h2>แบบสอบถามความพึงพอใจ</h2>
        <form id="surveyForm" class="survey-form">
          <div class="form-group">
            <label for="fullName">ชื่อ-นามสกุล:</label>
            <input type="text" id="fullName" required>
            <div class="error-message" id="nameError"></div>
          </div>
          <div class="form-group">
            <label for="email">อีเมล:</label>
            <input type="email" id="email" required>
            <div class="error-message" id="emailError"></div>
          </div>
          <div class="form-group" id="ratingBox">
            <label>ระดับความพึงพอใจ:</label>
            <div>
              <input type="radio" id="verySatisfied" name="satisfaction" value="very_satisfied">
              <label for="verySatisfied">Very Satisfied</label>
            </div>
            <div>
              <input type="radio" id="satisfied" name="satisfaction" value="satisfied">
              <label for="satisfied">Satisfied</label>
            </div>
            <div>
              <input type="radio" id="neutral" name="satisfaction" value="neutral">
              <label for="neutral">Neutral</label>
            </div>
            <div>
              <input type="radio" id="dissatisfied" name="satisfaction" value="dissatisfied">
              <label for="dissatisfied">Dissatisfied</label>
            </div>
            <div>
              <input type="radio" id="veryDissatisfied" name="satisfaction" value="very_dissatisfied">
              <label for="veryDissatisfied">Very Dissatisfied</label>
            </div>
            <div class="error-message" id="ratingError"></div>
          </div>
          <div class="form-group">
            <label for="feedback">ข้อเสนอแนะเพิ่มเติม:</label>
            <textarea id="feedback" rows="4"></textarea>
          </div>
          <button type="submit" class="btn">ส่งแบบสอบถาม</button>
        </form>
        <div id="thankYouBox" class="thank-you hidden">
          <h3>ขอบคุณสำหรับความคิดเห็นของคุณ!</h3>
          <div id="surveySummary" class="survey-summary"></div>
          <button id="resetSurveyBtn" class="btn">ทำแบบสอบถามอีกครั้ง</button>
        </div>
      </section>

      <!-- ฟังก์ชันที่ 5: สมุดบันทึกสด (Live Text Counter) -->
      <section id="notesSection" class="hidden">
        <h2>สมุดบันทึกสด</h2>
        <textarea id="liveNote" rows="10" placeholder="พิมพ์บันทึกของคุณที่นี่..."></textarea>
        <div id="charCount" class="char-count">พิมพ์ไปแล้ว: 0 / 200 ตัวอักษร</div>
        <button id="clearNoteBtn" class="btn">ล้างข้อความ</button>
      </section>
    </main>

    <!-- ส่วนท้าย -->
    <footer>
      <p>&copy; 2023 IT Shop & Games Hub. สงวนลิขสิทธิ์.</p>
    </footer>
  </div>

  <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
  <script src="https://code.jquery.com/ui/1.12.1/jquery-ui.min.js"></script>
  <script src="assets/scripts.js"></script>
</body>
</html>