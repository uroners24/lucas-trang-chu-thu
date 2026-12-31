/* CHỈ DÙNG KHI GẮN VÀO WEB. Thẻ hàng do web in ra: thay ảnh nhỏ 280 px bằng ảnh nền trắng sạch 600 px, rút gọn tên, viết số theo kiểu Việt Nam.
   Hàng mới chưa có ảnh riêng thì giữ nguyên ảnh và tên của web. File này chạy trước phần mã chung của trang. */
(function () {
  'use strict';
  var TEN = {9672:"Dán iPad Paperlike Nhật hộp xanh",10070:"Dán iPad ESR Paperlike",11685:"Túi chống sốc laptop Lucas chống nước",13270:"Bộ vệ sinh MacBook JRC 5in1",14125:"Túi đeo chéo Tomtoc<span class=\"mt0\"> Shoulder Bag</span>",21810:"Túi chống sốc Lucas Plus có quai",22700:"Case bàn phím<span class=\"mt0\"> iPad</span> WiWU MagTouch",33676:"Túi phụ kiện WiWU Minimal Tech Pouch",33922:"Case bàn phím WiWU Protective",34212:"Pin<span class=\"mt0\"> dự phòng</span> iPhone WiWU Power Pod",34436:"Case iPad WiWU Classic II",35173:"Dán iPad JCPAL PaperTech<span class=\"mt0\"> Nhật Bản</span>",35607:"Chuột<span class=\"mt0\"> trong suốt</span> WiWU Crystal WM105",36375:"Túi<span class=\"mt0\"> chống sốc</span> Innostyle OmniProtect",36455:"Túi xách MacBook Tomtoc Briefcase",39397:"Túi<span class=\"mt0\"> da</span> phụ kiện WiWU Salem<span class=\"mt0\"> chống trộm</span>",39517:"Pin SHARGE Shargeek 170",42927:"Pin Joway JP326 30W 10.000mAh",43972:"Bàn phím<span class=\"mt0\"> cơ</span> Lofree Edge siêu mỏng",44439:"Hub HyperDrive Next 7in1 <span class=\"kx\">USB-C</span>",45071:"CarPlay không dây WiWU CP001",45281:"Bàn phím gập WiWU <span class=\"kx\">FMK-05</span>",45652:"Củ sạc Anker Zolo 140W kèm cáp<span class=\"mt0\"> USB-C</span>",45738:"Cáp <span class=\"kx\">USB-C</span> Anker Zolo 240W<span class=\"mt0\"> bọc nylon</span>",46133:"Case bàn phím<span class=\"mt0\"> iPad</span> WiWU<span class=\"mt0\"> 3in1</span> <span class=\"kx\">MK-005</span>",47448:"Tẩu sạc Anker<span class=\"mt0\"> Nano</span> 75W có cáp rút",47558:"Củ sạc kiêm pin WiWU 6in1<span class=\"mt0\"> 15.000mAh</span>",48210:"Túi<span class=\"mt0\"> xách MacBook</span> Tomtoc Defender A22",49560:"Case bàn phím<span class=\"mt0\"> iPad</span> WiWU <span class=\"kx\">MK-007</span> Pro",50458:"Củ sạc Anker Nano 45W",51417:"Ốp PITAKA Ultra-slim iPhone 17",51513:"Ốp<span class=\"mt0\"> trong</span> WiWU iShield Evo iPhone 17",51650:"Ốp<span class=\"mt0\"> nhám</span> HODA Rough<span class=\"mt0\">,</span> iPhone 18, 17",52272:"Dock sạc từ tính WiWU 3in1 Qi2.2",52476:"Dock sạc MAXCO 3in1<span class=\"mt0\"> Qi2</span> tự<span class=\"mt0\"> động</span> xoay",52707:"Bàn phím gập Nillkin NKF01 có touchpad",53151:"Cáp Thunderbolt 5 Anker Prime<span class=\"mt0\"> 80Gbps</span>",53329:"Pin MagSafe SHARGE ICEMAG 3<span class=\"mt0\"> Qi2.2 25W</span>",53435:"Pin MagSafe MiPow 3in1 mỏng",53690:"Cáp dây rút <span class=\"kx\">USB-C</span> MiPow MX10",53760:"Tripod MagSafe Ulanzi <span class=\"kx\">MT-85</span>",53796:"Ốp Aulumu A17<span class=\"mt0\"> Aramid Fiber</span> iPhone 17",54461:"Balo Tomtoc Navigator T71 24L",56043:"Bộ dán MacBook Air JRC 5in1<span class=\"mt0\"> full body</span>",57501:"Cáp Thunderbolt 5 WiWU C102<span class=\"mt0\"> dài 1,8m</span>",57509:"Sạc<span class=\"mt0\"> không dây</span> ô tô LISEN Qi2.2 25W",57516:"Giá đỡ<span class=\"mt0\"> MagSafe</span> LISEN hút chân không",57565:"Tẩu sạc LISEN 4in1 69W dây rút",62998:"Giá đỡ MagSafe LISEN xoay 360°",64037:"Ốp WiWU<span class=\"mt0\"> AeroGuard</span> xoay, iPhone 18, 17",64390:"Kính<span class=\"mt0\"> HODA</span> chống nhìn trộm iPhone 18",72080:"Pin SHARGE Shargeek 300<span class=\"mt0\">, 24.000mAh</span>",72359:"Bút cảm ứng WiWU AI Pencil S1",76267:"Case bàn phím<span class=\"mt0\"> iPad</span> Inateck KB04122",77322:"Pin SHARGE<span class=\"mt0\"> Retractable</span> 45W cáp rút",77368:"Pin MagSafe SHARGE M8<span class=\"mt0\"> có màn hình</span>",77630:"Cáp<span class=\"mt0\"> nam châm</span> SHARGE MagLoop 240W",78826:"Dán MacBook chống chói<span class=\"mt0\"> AR</span> JRC<span class=\"mt0\"> Matte</span>",79093:"Trạm sạc<span class=\"mt0\"> không dây</span> WiWU WH300 4in1<span class=\"mt0\"> 25W</span>",79939:"Bàn phím<span class=\"mt0\"> cơ</span> IQUNIX Magi65<span class=\"mt0\">, Magi65 Pro</span>",79944:"Bàn phím IQUNIX EZ<span class=\"mt0\"> Magnetic</span> X Ultra",81337:"Paperlike 3 cho iPad, bản 1 miếng"};
  var hop = document.querySelector('[data-goc]'), goc = hop ? hop.getAttribute('data-goc') : '';
  Array.prototype.forEach.call(document.querySelectorAll('.lc .wc>.product-small'), function (the) {
    var ma = (/(?:^|\s)post-(\d+)/.exec(the.className) || [])[1], ten = TEN[ma];
    var anh = the.querySelector('.box-image img'), chu = the.querySelector('.product-title a'), ban = the.querySelector('.kv-sold'), sao = the.querySelector('.star-rating .rating');
    if (ten && goc && anh) {
      var nguon = goc + '/img/the/' + ma + '.webp', cu = anh.getAttribute('data-lzt-src') || anh.getAttribute('src');
      anh.removeAttribute('srcset'); anh.removeAttribute('sizes'); anh.removeAttribute('data-lzt-srcset');
      anh.addEventListener('error', function () { if (cu && anh.src !== cu) { anh.classList.remove('can'); anh.src = cu; } }, { once: true });     /* thiếu ảnh riêng thì trả về ảnh của web */
      if (anh.hasAttribute('data-lzt-src')) { anh.setAttribute('data-lzt-src', nguon); }
      anh.loading = 'lazy'; anh.src = nguon; anh.classList.add('can');
    }
    if (ten && chu) { chu.setAttribute('aria-label', chu.textContent.trim()); chu.innerHTML = ten; }
    if (sao) { the.querySelector('.col-inner').classList.add('coSao'); sao.textContent = parseFloat(sao.textContent.replace(',', '.')).toFixed(1).replace('.', ','); }
    if (ban) {
      var so = (/[\d.,]+k?\+?/i.exec(ban.textContent) || [''])[0];
      if (/k/i.test(so) || parseInt(so.replace(/\D/g, ''), 10) >= 10) { ban.textContent = 'Đã bán ' + so; the.querySelector('.col-inner').classList.add('coBan'); } else { ban.parentNode.removeChild(ban); ban = null; }     /* bán vài cái thì không ghi */
    }
    if (!sao && !ban && chu) {                                  /* chưa có đánh giá và số bán: ghi một dòng để thẻ nào cũng cao bằng nhau, đáy thẻ không hở */
      var dong = document.createElement('span');
      dong.className = 'kv-sold'; dong.textContent = 'Hàng chính hãng'; chu.parentNode.parentNode.appendChild(dong);
    }
  });
})();

/* Phần giữa trang chủ Lucas.vn, bản 10 (30/12/2026). Không dùng thư viện ngoài. Đầu trang, menu, chân trang vẫn do web lo.
   1. Phim   2. Slider đầu trang   3. Nhảy tới khối   4. Hàng kéo ngang, thẻ chọn   5. Hộp video   6. Chuẩn bị trước lúc máy rảnh   7. Khối trồi lên khi cuộn, số chạy */
(function () {
  'use strict';
  var lc = document.querySelectorAll('.lc');
  if (!lc.length) { return; }
  var goc = lc.length > 1 ? lc[0].parentNode : lc[0];         /* trang mẫu: một khung .lc; gắn bằng UX Builder: mỗi phần là một Section .lc */
  var tim = function (s, n) { return (n || goc).querySelector(s); };
  var het = function (s, n) { return Array.prototype.slice.call((n || goc).querySelectorAll(s)); };
  var nhin = function (nut, viec, chon) {
    if (!('IntersectionObserver' in window)) { return null; }
    var m = new IntersectionObserver(function (ds) { ds.forEach(viec); }, chon || {});
    [].concat(nut).forEach(function (x) { if (x) { m.observe(x); } });
    return m;
  };
  var it = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nho = window.matchMedia('(max-width:539px)');
  var mang = navigator.connection || {};
  var tiet = mang.saveData === true || /[23]g$/.test(mang.effectiveType || '');
  var coPhim = !it && !tiet;                                  /* mạng yếu hoặc máy tắt hiệu ứng: chỉ dùng ảnh */

  /* ---------- 1. Phim: chọn bản máy khách giải mã bằng chip, để chạy mượt và đỡ tốn pin ---------- */
  var duoi = '.mp4';
  var chonBan = (function () {
    var hevc = 'video/mp4; codecs="hvc1.2.4.L123.B0"', thu = document.createElement('video');
    var doan = function () { if (thu.canPlayType(hevc) === 'probably') { duoi = '.hevc.mp4'; } };
    if (!navigator.mediaCapabilities || !navigator.mediaCapabilities.decodingInfo) { doan(); return Promise.resolve(); }
    return navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: hevc, width: 1600, height: 900, bitrate: 3000000, framerate: 60 } })
      .then(function (k) { if (k.supported && k.smooth && k.powerEfficient) { duoi = '.hevc.mp4'; } }, doan);
  })();
  var nap = function (v) {
    var ban = (v.dataset.ban || ',').split(','), ten = v.dataset.phim + ban[nho.matches ? 1 : 0] + duoi;   /* đuôi tên phim: máy tính, điện thoại */
    if (v.dataset.co) { return; }                              /* đã nạp thì giữ nguyên, xoay máy cũng không tải lại */
    v.dataset.co = ten;
    v.preload = 'auto';
    v.src = ten;
    v.load();
  };
  var chayPhim = function (v, duoc, hong) {                   /* gọi "duoc" khi khung hình đầu tiên thật sự hiện ra */
    var xong = false, bao = function () { if (!xong) { xong = true; duoc(); } };
    v.onplaying = function () { if (v.requestVideoFrameCallback) { v.requestVideoFrameCallback(bao); } else { window.setTimeout(bao, 60); } };
    var p = v.play();
    if (!p || !p.catch) { return; }
    p.catch(function () {
      if (v.error && duoi !== '.mp4') { duoi = '.mp4'; v.removeAttribute('data-co'); nap(v); chayPhim(v, duoc, hong); } else if (hong) { hong(); }
    });
  };

  /* ---------- 2. Slider đầu trang: kéo theo ngón tay, chạy vòng ---------- */
  var bn = tim('[data-bn]');
  if (bn) { banner(); }
  function banner() {
    var ds = tim('.bn-ds', bn), o = het('.bn-o', ds), muc = het('.bn-m li', bn), n = o.length;
    var i = 0, ban = false, an = false, san = false, luot = 0, giu = false, re = false;
    var hinh = function (x) { het('[data-srcset]', x).forEach(function (a) { a.loading = 'eager'; a.srcset = a.dataset.srcset; a.removeAttribute('data-srcset'); }); };
    var phim = function (x) { return tim('video', x); };
    var dich = function (px, em, nghi) {                       /* nghi: đứng yên thì hai slide bên lùi thêm 3px, mép ô không hở màu của chúng */
      o.forEach(function (x, k) {
        var d = ((k - i) % n + n) % n;
        if (d > n / 2) { d -= n; }
        x.classList.toggle('gan', Math.abs(d) <= 1);
        x.style.transition = em && Math.abs(d) <= 1 ? 'transform .5s cubic-bezier(.22,.8,.24,1)' : 'none';
        x.style.transform = 'translate3d(calc(' + d * 100 + '% + ' + (px + (nghi ? d * 3 : 0)) + 'px),0,0)';
      });
    };
    var vach = function (l) { if (l === luot) { bn.classList.add('chay'); } };
    var capNhat = function () {
      var nghi = an || giu || re || document.hidden, v = phim(o[i]);
      bn.classList.toggle('dung', nghi);
      if (!san || !v || !v.dataset.co) { return; }
      if (an || document.hidden) { v.pause(); } else if (v.paused && !v.ended) { v.play().catch(function () {}); }
    };
    var phat = function () {
      var l = ++luot, x = o[i], v = phim(x), sau = o[(i + 1) % n];
      bn.style.setProperty('--g', x.dataset.giay + 's');
      if (it) { return; }
      window.setTimeout(function () { hinh(sau); if (coPhim && l === luot && phim(sau)) { nap(phim(sau)); } }, 1200);   /* tải trước banner kế tiếp */
      if (!v || !coPhim) { vach(l); return; }
      nap(v);
      if (v.currentTime) { v.currentTime = 0; }
      chayPhim(v, function () { if (l === luot) { x.classList.add('phim'); vach(l); capNhat(); } }, function () { vach(l); });
      window.setTimeout(function () { vach(l); }, 2500);     /* mạng chậm: vẫn đổi banner, dùng ảnh */
    };
    var toi = function (buoc) {                                /* buoc: số banner đi tới (âm là lùi) */
      if (ban || !buoc) { return; }
      var cu = o[i], moi = (i + buoc % n + n) % n, xa = Math.abs(buoc) > 1;
      hinh(o[moi]); hinh(o[(moi + 1) % n]); hinh(o[(moi - 1 + n) % n]);
      bn.classList.remove('chay');
      ban = true;
      if (xa) { o[moi].style.transition = 'none'; o[moi].classList.add('gan'); o[moi].style.transform = 'translate3d(' + (buoc > 0 ? 100 : -100) + '%,0,0)'; o[moi].getBoundingClientRect(); }
      if (xa) {
        [cu, o[moi]].forEach(function (x) { x.style.transition = it ? 'none' : 'transform .5s cubic-bezier(.22,.8,.24,1)'; });
        cu.style.transform = 'translate3d(' + (buoc > 0 ? -100 : 100) + '%,0,0)'; o[moi].style.transform = 'none';
        i = moi;
      } else { dich(0, false); ds.getBoundingClientRect(); i = moi; dich(0, !it); }
      cu.classList.remove('on'); cu.inert = true; o[i].classList.add('on'); o[i].inert = false; bn.classList.toggle('sangx', o[i].classList.contains('sang'));
      muc.forEach(function (m, k) { m.classList.toggle('on', k === i); tim('button', m).setAttribute('aria-current', k === i ? 'true' : 'false'); });
      window.setTimeout(function () {
        cu.classList.remove('phim');
        if (phim(cu)) { phim(cu).pause(); }
        ban = false; dich(0, false, true);
      }, it ? 0 : 520);
      if (san) { phat(); }
    };
    dich(0, false, true);
    muc.forEach(function (m, k) { tim('button', m).addEventListener('click', function () { toi(k - i); }); });
    tim('.bn-m', bn).addEventListener('animationend', function (e) { if (e.animationName === 'vach') { toi(1); } });

    /* Kéo bằng ngón tay hoặc chuột */
    var x0 = 0, dx = 0, t0 = 0, keo = false, id = null;
    ds.addEventListener('pointerdown', function (e) { if (ban || (e.pointerType === 'mouse' && e.button)) { return; } x0 = e.clientX; dx = 0; t0 = e.timeStamp; id = e.pointerId; keo = false; hinh(o[(i + 1) % n]); hinh(o[(i - 1 + n) % n]); });
    ds.addEventListener('pointermove', function (e) {
      if (id !== e.pointerId) { return; }
      dx = e.clientX - x0;
      if (!keo && Math.abs(dx) > 8) { keo = true; giu = true; ds.classList.add('keo'); try { ds.setPointerCapture(id); } catch (loi) { /* con trỏ đã nhả */ } capNhat(); }
      if (keo) { dich(dx, false); }
    });
    var tha = function (e) {
      if (id !== e.pointerId) { return; }
      id = null;
      if (!keo) { return; }
      giu = false; ds.classList.remove('keo');
      var nhanh = Math.abs(dx) / Math.max(1, e.timeStamp - t0) > 0.35, qua = Math.abs(dx) > ds.clientWidth * 0.22 || (nhanh && Math.abs(dx) > 24);
      if (e.type === 'pointerup' && qua) { toi(dx < 0 ? 1 : -1); } else { dich(0, !it); capNhat(); window.setTimeout(function () { if (!ban && id === null) { dich(0, false, true); } }, 520); }
    };
    ds.addEventListener('pointerup', tha);
    ds.addEventListener('pointercancel', tha);
    ds.addEventListener('click', function (e) { if (keo) { e.preventDefault(); e.stopPropagation(); keo = false; } }, true);
    ds.addEventListener('dragstart', function (e) { e.preventDefault(); });
    if (window.matchMedia('(hover:hover)').matches) {          /* đang rê chuột trên banner thì không tự đổi */
      bn.addEventListener('mouseenter', function () { re = true; capNhat(); });
      bn.addEventListener('mouseleave', function () { re = false; capNhat(); });
    }
    bn.addEventListener('focusin', function (e) { try { giu = e.target.matches(':focus-visible'); } catch (loi) { giu = false; } capNhat(); });
    bn.addEventListener('focusout', function () { giu = false; capNhat(); });
    nhin(ds, function (x) { an = !x.isIntersecting; capNhat(); }, { threshold: 0.25 });
    document.addEventListener('visibilitychange', capNhat);
    window.addEventListener('pageshow', capNhat);

    /* Chỉ bắt đầu sau khi trang đã hiện xong, để ảnh và chữ luôn ra trước; mã đo lường tải ì ạch thì đợi tối đa 4 giây */
    var bat = false, batDau = function () { if (!bat) { bat = true; chonBan.then(function () { san = true; bn.classList.add('san'); phat(); }); } };
    if (document.readyState === 'complete') { batDau(); } else { window.addEventListener('load', batDau); window.setTimeout(batDau, 4000); }
  }

  /* Phim trong các khối bên dưới: tới gần mới nạp, vào màn hình mới chạy, ra ngoài thì nghỉ */
  het('[data-chay]').forEach(function (hop) {
    var v = tim('video', hop);
    if (!v || !coPhim) { return; }
    nhin(hop, function (x) { if (x.isIntersecting) { chonBan.then(function () { nap(v); }); } }, { rootMargin: '500px 0px' });
    nhin(hop, function (x) {
      if (x.isIntersecting) { chonBan.then(function () { nap(v); chayPhim(v, function () { hop.classList.add('phim'); }); }); } else { v.pause(); }
    }, { threshold: 0.35 });
  });

  /* Video thật: tự lặp, không tiếng, chỉ chạy khi nằm trong màn hình */
  het('video[data-lap]').forEach(function (v) {
    if (!coPhim) { return; }
    nhin(v, function (x) {
      if (!x.isIntersecting) { v.pause(); return; }
      if (!v.getAttribute('src')) { v.src = v.dataset.lap; }
      var p = v.play(); if (p && p.catch) { p.catch(function () { /* trình duyệt chặn thì giữ ảnh */ }); }
    }, { threshold: nho.matches ? 0.8 : 0.3 });                 /* điện thoại: chỉ thẻ đứng giữa mới chạy */
  });

  /* ---------- 3. Nhảy tới khối: chừa chỗ cho đầu trang của web đang ghim trên cùng ---------- */
  var dauWeb = document.getElementById('masthead');
  var caoDau = function () { return dauWeb ? dauWeb.offsetHeight : 0; };
  goc.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null, dich = a && a.getAttribute('href').length > 1 ? document.getElementById(a.getAttribute('href').slice(1)) : null;
    if (!dich) { return; }
    e.preventDefault(); e.stopPropagation();
    var le = function () { return parseFloat(getComputedStyle(dich).paddingTop) || 0; };     /* khoảng thở trên đầu khối không tính */
    var lech = function () { return dich.getBoundingClientRect().top + (dich.classList.contains('k') ? le() : 0) - caoDau() - (dich.classList.contains('k') ? 20 : 0); };
    var di = function (kieu) { window.scrollTo({ top: Math.max(0, lech() + window.pageYOffset), behavior: kieu }); };
    di(it ? 'auto' : 'smooth');
    [900, 1500].forEach(function (t) { window.setTimeout(function () { if (Math.abs(lech()) > 40) { di('auto'); } }, t); });   /* khối ở giữa vừa được vẽ thì chỉnh lại cho đúng chỗ */
  });

  /* ---------- 4. Hàng kéo ngang và thẻ ngân sách ---------- */
  het('.ry').forEach(function (h) {
    var r = tim('.rl', h), l = tim('.mt.l', h), p = tim('.mt.p', h);
    if (!r || !l) { return; }
    var xem = function () { l.classList.toggle('nghi', r.scrollLeft < 8); p.classList.toggle('nghi', r.scrollLeft > r.scrollWidth - r.clientWidth - 8); };
    var di = function (d) { r.scrollBy({ left: d * r.clientWidth * 0.84, behavior: it ? 'auto' : 'smooth' }); };
    l.addEventListener('click', function () { di(-1); });
    p.addEventListener('click', function () { di(1); });
    var cho = 0;
    r.addEventListener('scroll', function () { window.clearTimeout(cho); cho = window.setTimeout(xem, 90); }, { passive: true });
    nhin(h, function (x) { if (x.isIntersecting) { xem(); } });
  });
  /* Điện thoại: hàng video có thẻ đứng giữa. Mở ra là đứng ở thẻ thứ hai, nên hai bên cùng hé thẻ */
  var reel = tim('.vd .rl');
  if (reel && nho.matches && 'IntersectionObserver' in window) {
    var the = het('li', reel), daDat = false;
    var giua = new IntersectionObserver(function (ds) { ds.forEach(function (x) { x.target.classList.toggle('giua', x.intersectionRatio > 0.78); }); }, { root: reel, threshold: [0.4, 0.8, 1] });
    the.forEach(function (x) { giua.observe(x); });
    nhin(reel, function (x) {
      if (daDat || !x.isIntersecting || !the[1]) { return; }
      daDat = true; reel.classList.add('co');
      reel.scrollLeft = the[1].offsetLeft - reel.offsetLeft - (reel.clientWidth - the[1].offsetWidth) / 2;
    }, { rootMargin: '400px 0px' });
  }
  document.addEventListener('touchstart', function () { /* để Safari trên iPhone cho nút lún khi chạm */ }, { passive: true });
  het('.hd details').forEach(function (d) { d.addEventListener('toggle', function () { d.classList.toggle('mo', d.open); }); });      /* xoay mũi tên của câu đang mở */
  var cau4 = tim('.hd ul + ul details');
  if (cau4 && nho.matches) { cau4.open = false; }               /* điện thoại: hai cột hỏi đáp xếp chồng, chỉ mở câu đầu tiên */
  het('.tb').forEach(function (hang) {
    var nut = het('button', hang);
    var chon = function (b, focus) {
      nut.forEach(function (x) {
        var bat = x === b, bang = document.getElementById(x.getAttribute('aria-controls'));
        x.classList.toggle('on', bat); x.setAttribute('aria-selected', bat ? 'true' : 'false'); x.tabIndex = bat ? 0 : -1;
        if (bang) { bang.classList.toggle('on', bat); if (bat) { het('.cho0', bang).forEach(function (y) { y.classList.remove('cho0'); }); } }
      });
      if (focus) { b.focus(); }
    };
    nut.forEach(function (b, k) {
      b.addEventListener('click', function () { chon(b, false); });
      b.addEventListener('pointerenter', function () { het('img', document.getElementById(b.getAttribute('aria-controls'))).forEach(function (x) { x.loading = 'eager'; }); });
      b.addEventListener('keydown', function (e) {
        var c = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (c) { e.preventDefault(); chon(nut[(k + c + nut.length) % nut.length], true); }
      });
    });
  });

  /* ---------- 5. Hộp xem video: chỉ gọi YouTube khi khách bấm ---------- */
  var hv = tim('.hv'), truocHop = null;
  var dongHop = function () {
    if (!hv || !hv.classList.contains('on')) { return; }
    hv.classList.remove('on'); tim('.v', hv).textContent = ''; document.documentElement.style.overflow = '';
    if (truocHop) { truocHop.focus({ preventScroll: true }); }
  };
  het('[data-yt]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!hv) { window.open('https://www.youtube.com/shorts/' + b.dataset.yt, '_blank', 'noopener'); return; }
      var f = document.createElement('iframe'), a = tim('a', hv);
      truocHop = b;
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&playsinline=1&rel=0';
      f.title = tim('b', b).textContent; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
      tim('.v', hv).textContent = ''; tim('.v', hv).appendChild(f);
      a.href = b.dataset.mua; a.firstChild.textContent = b.dataset.nut;
      hv.classList.add('on'); document.documentElement.style.overflow = 'hidden';
      tim('button', hv).focus({ preventScroll: true });
    });
  });
  if (hv) { hv.addEventListener('click', function (e) { if (e.target === hv || (e.target.closest && e.target.closest('button'))) { dongHop(); } }); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { dongHop(); } });
  window.addEventListener('pagehide', dongHop);                /* bấm mua hàng rồi Back: không để hộp mở sẵn */

  /* ---------- 6. Chuẩn bị trước lúc máy rảnh: dựng sẵn từng khối, nạp ảnh trước khoảng ba màn hình; logo trôi ngoài màn hình thì dừng ---------- */
  var ranh = window.requestIdleCallback ? function (f) { window.requestIdleCallback(f, { timeout: 700 }); } : function (f) { window.setTimeout(f, 60); };
  var khoiSau = het('.cv'), dung = function () {
    var x = khoiSau.shift();
    if (!x) { return; }
    x.style.contentVisibility = 'visible';                       /* dựng một lần để trình duyệt nhớ chiều cao thật, rồi cho khối ở xa nghỉ lại: cuộn vừa nhẹ vừa không giật trang */
    window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { x.style.contentVisibility = ''; ranh(dung); }); });
  };
  var chuanBi = function () { window.setTimeout(function () { ranh(dung); }, 500); };
  if (document.readyState === 'complete') { chuanBi(); } else { window.addEventListener('load', chuanBi); }
  if (!tiet) {
    var napAnh = nhin(het('img[loading="lazy"]'), function (x) { if (x.isIntersecting) { x.target.loading = 'eager'; napAnh.unobserve(x.target); } }, { rootMargin: '2400px 0px' });
  }

  /* ---------- 7. Khối trồi nhẹ lên khi khách cuộn tới, bốn con số chạy từ 0. Máy tắt hiệu ứng thì mọi thứ hiện sẵn ---------- */
  if (!it && 'IntersectionObserver' in window) {
    var chon = nho.matches ? '.td,.ke .gk,.bc .tt,.qt-c,.sh,.so,.bg1,.bu' : '.td,.st-c,.tt,.qt-c,.sh,.so li,.bg1,.bu';           /* thẻ hàng thì hiện sẵn: cuộn nhanh tới đâu thấy hàng tới đó */
    var cho = het(chon).filter(function (x) { return !x.closest('.tp:not(.on)') && (x.closest('.cv') || x.getBoundingClientRect().top > window.innerHeight * 0.92); });
    var het0 = function (e) {
      if (e.target !== e.currentTarget || e.propertyName !== 'transform') { return; }
      e.currentTarget.classList.remove('cho0', 'vao0'); e.currentTarget.style.removeProperty('--i'); e.currentTarget.removeEventListener('transitionend', het0);
    };
    var canh = new IntersectionObserver(function (ds) {
      var dem = [];
      ds.forEach(function (x) {
        if (!x.isIntersecting) { return; }
        var t = x.target, k = dem.filter(function (y) { return y === t.parentNode; }).length;      /* các ô cùng hàng hiện lần lượt */
        dem.push(t.parentNode); canh.unobserve(t);
        t.style.setProperty('--i', Math.min(k, 7)); t.addEventListener('transitionend', het0); t.classList.add('vao0');
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.04 });
    cho.forEach(function (x) { x.classList.add('cho0'); canh.observe(x); });

    var viet = function (n, le) { return le ? n.toFixed(1).replace('.', ',') : Math.round(n).toLocaleString('vi-VN'); };
    het('[data-dem]').forEach(function (b) {
      var m = /^([\d.,]+)(.*)$/.exec(b.textContent), le = m && m[1].indexOf(',') > 0, dich = m && parseFloat(le ? m[1].replace(',', '.') : m[1].replace(/\./g, '')), da = false;
      if (!dich) { return; }
      nhin(b, function (x) {
        if (!x.isIntersecting || da) { return; }
        da = true;
        var dau = null, buoc = function (t) {
          dau = dau || t;
          var k = Math.min(1, (t - dau) / 1300), e = 1 - Math.pow(1 - k, 4);
          b.textContent = (k < 1 ? viet(dich * e, le) : m[1]) + m[2];
          if (k < 1) { window.requestAnimationFrame(buoc); }
        };
        window.requestAnimationFrame(buoc);
      }, { threshold: 0.5 });
    });
  }
})();
