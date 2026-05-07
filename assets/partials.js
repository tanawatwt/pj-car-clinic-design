(function(){
  const active = document.body.dataset.page || 'home';
  const pages = [
    {id:'home', label:'หน้าแรก', href:'index.html'},
    {id:'services', label:'บริการ', href:'services.html'},
    {id:'gallery', label:'ผลงาน', href:'gallery.html'},
    {id:'about', label:'เกี่ยวกับ', href:'about.html'},
    {id:'blog', label:'บทความ', href:'blog.html'},
    {id:'contact', label:'ติดต่อ', href:'contact.html'},
  ];

  const PHONE_DISPLAY = '083-515-0505';
  const PHONE_TEL = '+66835150505';
  const EMAIL = 'info@pjcarclinic.com';
  const LINE_ID = '@pjcarclinic';
  const LINE_URL = 'https://line.me/R/ti/p/@pjcarclinic';
  const FB_URL = 'https://facebook.com/pjcarclinic';
  const IG_URL = 'https://instagram.com/pjcarclinic';
  const ADDR_LINE = '123/45 ถ.เพชรเกษม 98/2 แขวงบางแค เขตบางแค กรุงเทพฯ 10160';

  const annoHTML = `
    <a class="skip-link" href="#main">ข้ามไปยังเนื้อหาหลัก</a>
    <div class="anno" role="complementary" aria-label="ข้อมูลติดต่อและเวลาทำการ">
      <div class="anno-inner">
        <div class="anno-left">
          <span><b>WARRANTY</b> รับประกันงานสี 2 ปี</span>
          <span class="sep"></span>
          <span>✉ ${EMAIL}</span>
        </div>
        <div class="anno-right">
          <span><b>OPEN MON-SAT</b> 08:30 – 17:30</span>
          <span class="sep"></span>
          <span>📍 อู่ซ่อมสีรถยนต์ไฟฟ้าบางแค กรุงเทพฯ</span>
        </div>
      </div>
    </div>`;

  const navHTML = `
    <header class="nav" role="banner">
      <div class="nav-inner">
        <a class="brand" href="index.html" aria-label="PJ Car Clinic — หน้าแรก">
          <img src="assets/logo.png" alt="โลโก้ PJ Car Clinic — อู่ซ่อมสีรถยนต์และรถไฟฟ้า บางแค" width="44" height="44"/>
          <div class="b-text"><b>PJ CARCLINIC</b><span>CARE · SERVICE · TRUST</span></div>
        </a>
        <nav class="primary" aria-label="เมนูหลัก">
          ${pages.map(p=>`<a href="${p.href}"${p.id===active?' aria-current="page" class="active"':''}>${p.label}</a>`).join('')}
        </nav>
        <div class="nav-icons">
          <a class="nav-ic" href="tel:${PHONE_TEL}" aria-label="โทร ${PHONE_DISPLAY}" title="โทร ${PHONE_DISPLAY}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .3 2 .7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.5c.9.4 1.8.6 2.8.7a2 2 0 011.7 2.1z"/></svg>
          </a>
          <a class="btn btn-primary hide-mobile" href="contact.html">นัดหมาย / Book
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </a>
          <button class="nav-toggle" aria-label="เปิดเมนู" aria-expanded="false" aria-controls="mobile-drawer" type="button">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
      </div>
      <div class="drawer" id="mobile-drawer" aria-hidden="true">
        <nav aria-label="เมนูบนมือถือ">
          ${pages.map(p=>`<a href="${p.href}"${p.id===active?' aria-current="page" class="active"':''}>${p.label}</a>`).join('')}
          <a class="btn btn-primary" href="contact.html" style="margin-top:16px">นัดหมาย / ขอใบเสนอราคา</a>
          <a class="btn btn-ghost" href="tel:${PHONE_TEL}">☎ ${PHONE_DISPLAY}</a>
        </nav>
      </div>
    </header>`;

  const footerHTML = `
    <footer class="site" role="contentinfo">
      <div class="foot-inner">
        <div class="foot-brand">
          <a class="brand" href="index.html" aria-label="PJ Car Clinic">
            <img src="assets/logo.png" alt="" width="44" height="44"/>
            <div class="b-text"><b>PJ CARCLINIC</b><span>CARE · SERVICE · TRUST</span></div>
          </a>
          <p><strong>Body &amp; Paint Specialist</strong> — <strong>อู่ซ่อมสีรถยนต์ไฟฟ้าบางแค</strong> All in One stop service เชี่ยวชาญรถ EV และรถยุโรป ใช้สีนิปปอน 2K ทั้งระบบ กาพ่นเกรดไฮเอน (SATA · DeVilbiss · Sagola) Spectrometer สีตรง รับประกัน 2 ปี</p>
          <div class="socials" aria-label="ช่องทางโซเชียล">
            <a href="${FB_URL}" aria-label="Facebook PJ Car Clinic" rel="noopener" target="_blank"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 10-11.5 9.87v-7H8v-3h2.5V9.5c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 3h-2.3v7A10 10 0 0022 12z"/></svg></a>
            <a href="${LINE_URL}" aria-label="LINE ${LINE_ID}" rel="noopener" target="_blank"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11c0 4 3.5 7.4 8.3 8.1.6.1.9.5.7 1.1l-.3 1c-.1.3-.2 1 .9.6 1.1-.5 6-3.5 8.2-6 1.5-1.6 2.2-3.3 2.2-5C22 6.6 17.5 3 12 3z"/></svg></a>
            <a href="${IG_URL}" aria-label="Instagram PJ Car Clinic" rel="noopener" target="_blank"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></a>
          </div>
        </div>
        <div class="foot-col">
          <h5>เมนู</h5>
          <ul>${pages.map(p=>`<li><a href="${p.href}">${p.label}</a></li>`).join('')}</ul>
        </div>
        <div class="foot-col">
          <h5>บริการ</h5>
          <ul>
            <li><a href="services.html#ev">ซ่อมสีรถยนต์ EV / ยุโรป</a></li>
            <li><a href="services.html#heavy">ซ่อมรถยนต์เสียหายหนัก</a></li>
            <li><a href="services.html#spot-repair">ซ่อมสีเฉพาะจุด (เริ่ม ฿2,500)</a></li>
            <li><a href="services.html#insurance">เคลมประกันภัย 10+ บริษัท</a></li>
            <li><a href="services.html#ceramic">เคลือบเซรามิก</a></li>
            <li><a href="services.html#wrap">Wrap / ฟิล์มใสกันรอย</a></li>
          </ul>
        </div>
        <div class="foot-col">
          <h5>ติดต่อ</h5>
          <ul>
            <li>📞 <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a> (คุณเจ)</li>
            <li>💬 LINE: <a href="${LINE_URL}" rel="noopener" target="_blank">${LINE_ID}</a></li>
            <li>📘 <a href="${FB_URL}" rel="noopener" target="_blank">facebook.com/pjcarclinic</a></li>
            <li style="margin-top:14px;color:rgba(255,255,255,0.55);max-width:240px;line-height:1.55">
              ${ADDR_LINE}
            </li>
            <li style="margin-top:10px;color:rgba(255,255,255,0.55)">จ.-ส. 08:30 – 17:30 (อาทิตย์ปิด)</li>
          </ul>
        </div>
      </div>
      <div class="foot-bottom">
        <div>© ${new Date().getFullYear()} PJ Car Clinic. All rights reserved.</div>
        <div>ซ่อมด้วยใจ · Made with care in Bang Khae</div>
      </div>
    </footer>
    <div class="floaters" aria-label="ปุ่มติดต่อด่วน">
      <a class="floater line" href="${LINE_URL}" title="LINE ${LINE_ID}" aria-label="แชทผ่าน LINE ${LINE_ID}" rel="noopener" target="_blank">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11c0 4 3.5 7.4 8.3 8.1.6.1.9.5.7 1.1l-.3 1c-.1.3-.2 1 .9.6 1.1-.5 6-3.5 8.2-6 1.5-1.6 2.2-3.3 2.2-5C22 6.6 17.5 3 12 3z"/></svg>
      </a>
      <a class="floater" href="tel:${PHONE_TEL}" title="โทร ${PHONE_DISPLAY}" aria-label="โทร ${PHONE_DISPLAY}">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .3 2 .7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.5c.9.4 1.8.6 2.8.7a2 2 0 011.7 2.1z"/></svg>
      </a>
    </div>`;

  document.body.insertAdjacentHTML('afterbegin', annoHTML + navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  const toggle = document.querySelector('.nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }));
  }
})();
