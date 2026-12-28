/* أنيس — المحرك الأساسي */
(function () {
  var D = window.DATA || {};
  var root = document.getElementById("app");

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function esc(s) {
    return String(s == null ? "" : s);
  }
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  window.anisToast = toast;

  function header(title, sub) {
    var h = el("div", "hdr");
    var b = el("button", "back", "‹");
    b.setAttribute("aria-label", "رجوع");
    b.onclick = function () { location.hash = ""; };
    h.appendChild(b);
    var w = el("div", "hdr-t");
    w.appendChild(el("div", "hdr-h", title));
    if (sub) w.appendChild(el("div", "hdr-s", sub));
    h.appendChild(w);
    return h;
  }

  function para(text) {
    var d = el("div", "para");
    String(text).split("\n").forEach(function (line, i) {
      if (i > 0) d.appendChild(document.createElement("br"));
      d.appendChild(document.createTextNode(line));
    });
    return d;
  }

  function itemCard(it, idx) {
    var c = el("div", "it");
    if (it.t) c.appendChild(el("div", "it-t", it.t));
    if (it.when) c.appendChild(el("div", "it-w", it.when));
    if (it.body) c.appendChild(para(it.body));
    if (it.daleel) c.appendChild(el("div", "it-d", it.daleel));
    if (it.src) c.appendChild(el("div", "it-s", it.src));
    return c;
  }

  function sectionView(key) {
    var d = D[key];
    var wrap = el("div", "view");
    wrap.appendChild(header(d.title));
    if (d.intro) wrap.appendChild(el("div", "intro", d.intro));

    if (key === "ramadan" && d.zad) wrap.appendChild(zadCard(d.zad));

    if (d.items) {
      d.items.forEach(function (it) { wrap.appendChild(itemCard(it)); });
    }
    if (d.groups) {
      d.groups.forEach(function (g) {
        wrap.appendChild(el("div", "grp-h", g.t));
        if (g.note) wrap.appendChild(el("div", "grp-n", g.note));
        (g.items || []).forEach(function (it) { wrap.appendChild(itemCard(it)); });
      });
    }
    return wrap;
  }

  function zadCard(z) {
    var c = el("a", "zad");
    c.href = z.url;
    c.onclick = function (e) {
      e.preventDefault();
      openUrl(z.url);
      return false;
    };
    var top = el("div", "zad-top");
    top.appendChild(el("div", "zad-badge", "زَاد"));
    top.appendChild(el("div", "zad-arrow", "↗"));
    c.appendChild(top);
    c.appendChild(el("div", "zad-t", z.t));
    c.appendChild(el("div", "zad-d", z.d));
    c.appendChild(el("div", "zad-btn", "حمّل تطبيق زَاد"));
    return c;
  }

  /* ---------- كارت تحميل تطبيق أنيس ---------- */
  var ANIS_APK = "https://github.com/hussein-zad/hussein-zad.github.io/releases/download/anis-1.24/anis.apk";

  function anisDlCard() {
    var c = el("a", "zad dl");
    c.href = ANIS_APK;
    c.setAttribute("rel", "noopener");
    c.onclick = function (e) {
      e.preventDefault();
      openUrl(ANIS_APK);
      return false;
    };
    var top = el("div", "zad-top");
    top.appendChild(el("div", "zad-badge", "أنيس"));
    top.appendChild(el("div", "zad-arrow", "\u2193"));
    c.appendChild(top);
    c.appendChild(el("div", "zad-t", "حمّل تطبيق أنيس على الموبايل"));
    c.appendChild(el("div", "zad-d", "الإصدار ١.٢٤ — أندرويد، شغال من غير إنترنت."));
    c.appendChild(el("div", "zad-btn", "تحميل التطبيق — الإصدار ١.٢٤"));
    return c;
  }

  function openUrl(u) {
    try {
      if (window.Android && Android.openUrl) { Android.openUrl(u); return; }
    } catch (e) {}
    window.open(u, "_blank");
  }

  /* ---------- الرئيسية ---------- */
  var SECTIONS = [
    { k: "cards", t: "خلفيات وصور", d: "مواعظ وحكم وآيات تتحفظ على الموبايل", ic: "❖" },
    { k: "wall", t: "خلفيات إسلامية", d: "خلفيات مرسومة لشاشة الموبايل", ic: "☾" },
    { k: "adhkar", t: "الأذكار", d: "صباح ومساء ونوم، بالسور كاملة", ic: "❁" },
    { k: "mahmoum", t: "للمهموم والحزين", d: "الهم، الرزق، الأولاد، السعي، فقد طفل — بآيات وقصص الأنبياء", ic: "♥" },
    { k: "hisn", t: "حصن المسلم", d: "١٣٢ بابًا بنصّها وعددها وصوتها", ic: "❁" },
    { k: "surahs", t: "السور كاملة", d: "الإخلاص ٣ مرات، والفلق، والناس — مكتوبة ومسموعة", ic: "☪" },
    { k: "anasheed", t: "تواشيح وإنشاد", d: "النقشبندي وطوبار — تسجيلاتهم الأصلية", ic: "♪" },
    { k: "sad", t: "الحزن والهم والضيق", d: "أدعية الهم والكرب والخوف والحيرة", ic: "♥" },
    { k: "rizq", t: "الرزق والأولاد والسعي", d: "لما الرزق يضيق أو السعي ما يجيبش نتيجة", ic: "◈" },
    { k: "ruqya", t: "الرقية والأدعية", d: "الرقية الشرعية، أدعية الذرية، الدنيا والآخرة، والرزق — بمصادرها", ic: "🛡" },
    { k: "dhikr", t: "الاستغفار والحمد", d: "صيغ الاستغفار والحمد والتسبيح والصلاة على النبي ﷺ بمصادرها", ic: "❁" },
    { k: "kids", t: "الأطفال والتربية الإسلامية", d: "الصلاة خطوة بخطوة، أذكار، أخلاق، قصص", ic: "☘" },
    { k: "family", t: "الشباب والبنات والأمهات", d: "البيت وأول مدرسة فيه", ic: "⌂" },
    { k: "youngman", t: "المسلم الشاب", d: "الصلاة، الصحبة، الشغل، الزواج، الفتن", ic: "✦" },
    { k: "girl", t: "الفتاة المسلمة", d: "الحياء، الثقة، الحدود، الطموح", ic: "✿" },
    { k: "sexed", t: "التربية الجنسية", d: "بلسان شرعي وتربوي محترم", ic: "✧" },
    { k: "ramadan", t: "رمضان — شهر الخير", d: "فضل الصيام، ليلة القدر، زكاة الفطر، جدول", ic: "☪" },
    { k: "library", t: "المكتبة الإسلامية", d: "كتب تقراها جوّه التطبيق بدون نت", ic: "▤" },
    { k: "qibla", t: "القبلة", d: "بوصلة اتجاه الكعبة من مدينتك", ic: "➤" },
    { k: "adhan", t: "الأذان", d: "أذان بصوت الشيخ نصر الدين طوبار بدون نت", ic: "♪" }
  ];

  /* ---------- أذكار الصباح والمساء: أول حاجة في الرئيسية ---------- */
  function playAdhkarGroup(gi) {
    var D = window.DATA.adhkar, g = D.groups[gi], list = [];
    var map = window.ANIS_ADHKAR_AUDIO || {};
    g.items.forEach(function (it, ii) {
      var u = map[gi + "-" + ii];
      if (u) list.push({ url: u, title: it.t || g.t });
    });
    if (!list.length) { if (window.ISL) ISL.helpers.toast("الصوت مش متاح"); return; }
    if (window.ISL) ISL.audio.playList(list, 0);
  }

  /* الصباح من الفجر للمغرب، والمساء من المغرب للفجر — بمواقيت التطبيق نفسه */
  function adhkarWindow() {
    try {
      var T = (window.ISL_ADHAN && window.ISL_ADHAN.todayTimes) ? window.ISL_ADHAN.todayTimes() : null;
      if (!T || !T.length) return -1;
      var f = -1, mg = -1;
      T.forEach(function (t, i) {
        if (!t || !t.n) return;
        if (f < 0 && t.n.indexOf("فجر") >= 0) f = i;
        if (mg < 0 && t.n.indexOf("مغرب") >= 0) mg = i;
      });
      if (f < 0) f = 0;
      if (mg < 0) mg = 4;
      if (!T[f] || !T[mg]) return -1;
      var d = new Date(), now = d.getHours() * 60 + d.getMinutes();
      return (now >= T[f].min && now < T[mg].min) ? 0 : 1;
    } catch (e) { return -1; }
  }

  function adhkarHero() {
    var wrap = el("div", "adhkar-hero");
    var cur = adhkarWindow();
    var cards = [[0, "أذكار الصباح", "☀"], [1, "أذكار المساء", "☾"]];
    if (cur === 1) cards = [cards[1], cards[0]];
    if (cur >= 0) {
      var tip = el("div", "ah-tip", cur === 0 ? "دلوقتي وقت أذكار الصباح (من الفجر للمغرب)" : "دلوقتي وقت أذكار المساء (من المغرب للفجر)");
      wrap.appendChild(tip);
    }
    cards.forEach(function (x) {
      var gi = x[0];
      var pr = window.adhkarProgress ? window.adhkarProgress(gi) : { done: 0, total: 0, pct: 0 };
      var c = el("div", "ah-card");
      c.onclick = function () { location.hash = "adhkar-g" + gi; };
      if (cur >= 0 && gi !== cur) c.style.opacity = "0.55";
      c.appendChild(el("div", "ah-ic", x[2]));
      c.appendChild(el("div", "ah-t", x[1]));
      if (cur >= 0 && gi === cur) c.appendChild(el("div", "ah-now", "دلوقتي"));
      c.appendChild(el("div", "ah-p", pr.done + " / " + pr.total));
      var bar = el("div", "ah-bar");
      var fill = el("div", "ah-fill");
      fill.style.width = pr.pct + "%";
      bar.appendChild(fill);
      c.appendChild(bar);
      var pb = el("button", "ah-play", "▶ اسمع");
      pb.onclick = function (ev) { if (ev) ev.stopPropagation(); playAdhkarGroup(gi); };
      c.appendChild(pb);
      wrap.appendChild(c);
    });
    return wrap;
  }

  /* ---------- تطبيقات تانية (بتفتح في المتصفح) ---------- */
  function appsCard() {
    var APPS = [
      ["زَاد — رفيقك في رمضان", "https://hussein-zad.github.io/"],
      ["أذكاري حياتي نجاتي", "https://hussein-zad.github.io/adhkar/"],
      ["صلاتي حياتي", "https://hussein-zad.github.io/hussein-salahi/"],
      ["نَفَحات — دعاء عند فتح التليفون", "https://hussein-zad.github.io/dl/nafahat.apk"],
      ["إذاعة القرآن الكريم", "https://hussein-quran.surge.sh/"]
    ];
    var w = el("div", "apps-x");
    w.appendChild(el("div", "apps-x-t", "تطبيقات تانية"));
    APPS.forEach(function (x) {
      var b = el("button", "apps-x-b");
      b.appendChild(el("span", "apps-x-n", x[0]));
      b.appendChild(el("span", "apps-x-a", "\u2197"));
      b.onclick = function () {
        if (window.ZadNative && window.ZadNative.openUrl) { window.ZadNative.openUrl(x[1]); return; }
        window.open(x[1], "_blank");
      };
      w.appendChild(b);
    });
    return w;
  }

  function homeView() {
    var wrap = el("div", "view home");
    var hero = el("div", "hero");
    var img = el("img", "hero-img");
    img.src = "kaaba.jpg";
    img.alt = "الكعبة المشرفة";
    hero.appendChild(img);
    var ov = el("div", "hero-ov");
    ov.appendChild(el("div", "hero-name", "حسين أيمن — أخصائي نفسي إكلينكي"));
    ov.appendChild(el("div", "hero-app", "أنيس"));
    ov.appendChild(el("div", "hero-sub", "أنيس المسلم — رفيقك في كل حال"));
    hero.appendChild(ov);
    wrap.appendChild(hero);

    var quote = el("div", "home-quote");
    quote.appendChild(el("div", "hq-t", "«أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ»"));
    quote.appendChild(el("div", "hq-s", "الرعد ٢٨"));
    wrap.appendChild(quote);

    if (window.ISL_ADHAN) {
      var strip = ISL_ADHAN.strip();
      strip.onclick = function () { location.hash = "adhan"; };
      wrap.appendChild(strip);
    }

    wrap.appendChild(adhkarHero());

    wrap.appendChild(anisDlCard());

    var g = el("div", "grid");
    SECTIONS.forEach(function (s) {
      var c = el("a", "card");
      c.href = "#" + s.k;
      c.appendChild(el("div", "card-ic", s.ic));
      c.appendChild(el("div", "card-t", s.t));
      c.appendChild(el("div", "card-d", s.d));
      g.appendChild(c);
    });
    wrap.appendChild(g);

    wrap.appendChild(zadCard(D.ramadan.zad));

    wrap.appendChild(appsCard());

    var foot = el("div", "foot");
    foot.appendChild(el("div", "foot-1", "أنيس المسلم"));
    foot.appendChild(el("div", "foot-2", "أ. حسين أيمن محمد — أخصائي نفسي إكلينكي"));
    foot.appendChild(el("div", "foot-3", "التطبيق شغال بدون إنترنت، وبدون أي صلاحيات"));
    wrap.appendChild(foot);
    return wrap;
  }

  /* ---------- معرض الكروت ---------- */
  function cardsView() {
    var wrap = el("div", "view");
    wrap.appendChild(header(D.cards.title));
    wrap.appendChild(el("div", "intro", D.cards.intro));
    var g = el("div", "cgrid");
    D.cards.items.forEach(function (it, i) {
      var c = el("div", "cthumb");
      var cv = document.createElement("canvas");
      cv.width = 1080; cv.height = 1350;
      cv.className = "ccv";
      drawCard(cv, it, i);
      c.appendChild(cv);
      c.onclick = function () { location.hash = "card-" + i; };
      g.appendChild(c);
    });
    wrap.appendChild(g);
    return wrap;
  }

  function cardView(i) {
    var it = D.cards.items[i];
    var wrap = el("div", "view");
    wrap.appendChild(header("صورة " + (i + 1) + " من " + D.cards.items.length));
    var box = el("div", "cbig");
    var cv = document.createElement("canvas");
    cv.width = 1080; cv.height = 1350;
    cv.className = "ccv big";
    drawCard(cv, it, i);
    box.appendChild(cv);
    wrap.appendChild(box);
    wrap.appendChild(actions(cv, "anis-" + (i + 1)));
    var nav = el("div", "cnav");
    if (i > 0) {
      var p = el("button", "btn ghost", "السابق");
      p.onclick = function () { location.hash = "card-" + (i - 1); };
      nav.appendChild(p);
    }
    if (i < D.cards.items.length - 1) {
      var n = el("button", "btn ghost", "التالي");
      n.onclick = function () { location.hash = "card-" + (i + 1); };
      nav.appendChild(n);
    }
    wrap.appendChild(nav);
    return wrap;
  }

  function actions(cv, name) {
    var a = el("div", "acts");
    var save = el("button", "btn", "حفظ الصورة");
    save.onclick = function () { saveCanvas(cv, name); };
    var share = el("button", "btn ghost", "مشاركة");
    share.onclick = function () { shareCanvas(cv, name); };
    a.appendChild(save);
    a.appendChild(share);
    return a;
  }

  function saveCanvas(cv, name) {
    var data = cv.toDataURL("image/png");
    if (window.Android && Android.saveImage) {
      toast(Android.saveImage(data, name));
    } else {
      var a = document.createElement("a");
      a.href = data; a.download = name + ".png"; a.click();
      toast("اتحمّلت الصورة");
    }
  }
  function shareCanvas(cv, name) {
    var data = cv.toDataURL("image/png");
    if (window.Android && Android.shareImage) {
      var r = Android.shareImage(data, name);
      if (r) toast(r);
    } else {
      saveCanvas(cv, name);
    }
  }
  window.anisSave = saveCanvas;
  window.anisShare = shareCanvas;

  /* ---------- رسم الكروت ---------- */
  var PAL = [
    { a: "#10402f", b: "#062018", ink: "#f6efdf", gold: "#d9b775" },
    { a: "#1b2c4d", b: "#0b1322", ink: "#f3ecd9", gold: "#c9a45f" },
    { a: "#3c2030", b: "#180d14", ink: "#f7ecdc", gold: "#d9a86c" },
    { a: "#123b3f", b: "#07201f", ink: "#eef5ef", gold: "#cfae6b" },
    { a: "#4a2e1a", b: "#22130a", ink: "#f8eeda", gold: "#e2ba79" },
    { a: "#2b2140", b: "#140e22", ink: "#f2edf8", gold: "#c9a96b" },
    { a: "#0e3550", b: "#051924", ink: "#eaf3f8", gold: "#c7a660" },
    { a: "#2f3b2a", b: "#141c12", ink: "#f2f0e2", gold: "#cdae70" }
  ];
  window.ANIS_PAL = PAL;

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  window.anisRoundRect = roundRect;

  function geoBand(ctx, W, y, h, color, alpha) {
    // شريط زخرفي هندسي بسيط
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    var step = 54;
    for (var x = -step; x < W + step; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + step / 2, y + h / 2);
      ctx.lineTo(x + step, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + step / 2, y + h / 2);
      ctx.lineTo(x + step, y + h);
      ctx.stroke();
    }
    ctx.restore();
  }

  function starPattern(ctx, W, H, color, alpha, size) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    var s = size || 120;
    for (var y = -s; y < H + s; y += s) {
      for (var x = -s; x < W + s; x += s) {
        var cx = x + (Math.round(y / s) % 2 ? s / 2 : 0);
        drawStar8(ctx, cx, y, s * 0.42);
      }
    }
    ctx.restore();
  }
  function drawStar8(ctx, cx, cy, r) {
    ctx.beginPath();
    for (var i = 0; i < 8; i++) {
      var a = (Math.PI / 4) * i - Math.PI / 2;
      var x = cx + Math.cos(a) * r;
      var y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.rect(cx - r * 0.7, cy - r * 0.7, r * 1.4, r * 1.4);
    ctx.stroke();
  }

  function wrapText(ctx, text, maxW) {
    var words = String(text).split(/\s+/);
    var lines = [], line = "";
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawCard(cv, it, idx) {
    var ctx = cv.getContext("2d");
    var W = cv.width, H = cv.height;
    var p = PAL[idx % PAL.length];
    ctx.clearRect(0, 0, W, H);

    var g = ctx.createLinearGradient(0, 0, W * 0.4, H);
    g.addColorStop(0, p.a);
    g.addColorStop(1, p.b);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    var rg = ctx.createRadialGradient(W / 2, H * 0.35, 40, W / 2, H * 0.35, W * 0.9);
    rg.addColorStop(0, "rgba(255,255,255,0.10)");
    rg.addColorStop(1, "rgba(0,0,0,0.18)");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);

    starPattern(ctx, W, H, p.gold, 0.10, 150);

    // إطار
    ctx.strokeStyle = p.gold;
    ctx.lineWidth = 6;
    ctx.strokeRect(46, 46, W - 92, H - 92);
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 66, W - 132, H - 132);
    ctx.globalAlpha = 1;

    // زخرفة الزوايا
    corner(ctx, 46, 46, 1, 1, p.gold);
    corner(ctx, W - 46, 46, -1, 1, p.gold);
    corner(ctx, 46, H - 46, 1, -1, p.gold);
    corner(ctx, W - 46, H - 46, -1, -1, p.gold);

    // نوع النص
    ctx.fillStyle = p.gold;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "rtl";
    var kind = it.kind || "";
    if (kind) {
      ctx.font = "600 46px sans-serif";
      var kw = ctx.measureText(kind).width;
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = p.ink;
      roundRect(ctx, W / 2 - kw / 2 - 46, 150, kw + 92, 96, 48);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = p.gold;
      ctx.fillText(kind, W / 2, 200);
    }

    geoBand(ctx, W, 280, 60, p.gold, 0.35);

    // النص
    var txt = it.txt || "";
    var maxW = W - 240;
    var size = 78;
    var lines = [];
    for (; size >= 40; size -= 4) {
      ctx.font = "700 " + size + "px sans-serif";
      lines = wrapText(ctx, txt, maxW);
      if (lines.length * size * 1.55 < H * 0.52) break;
    }
    ctx.fillStyle = p.ink;
    ctx.font = "700 " + size + "px sans-serif";
    ctx.direction = "rtl";
    var lh = size * 1.55;
    var startY = H / 2 - ((lines.length - 1) * lh) / 2 + 10;
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], W / 2, startY + i * lh);
    }

    // المصدر
    if (it.src) {
      ctx.fillStyle = p.gold;
      ctx.globalAlpha = 0.95;
      ctx.font = "500 44px sans-serif";
      ctx.fillText(it.src, W / 2, startY + lines.length * lh + 40);
      ctx.globalAlpha = 1;
    }

    geoBand(ctx, W, H - 340, 60, p.gold, 0.35);

    // التذييل
    ctx.fillStyle = p.gold;
    ctx.font = "600 40px sans-serif";
    ctx.fillText("أنيس المسلم", W / 2, H - 230);
    ctx.globalAlpha = 0.75;
    ctx.fillStyle = p.ink;
    ctx.font = "400 34px sans-serif";
    ctx.fillText("حسين أيمن — أخصائي نفسي إكلينكي", W / 2, H - 175);
    ctx.globalAlpha = 1;
  }

  function corner(ctx, x, y, sx, sy, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y + 70 * sy);
    ctx.lineTo(x, y);
    ctx.lineTo(x + 70 * sx, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 30 * sx, y + 30 * sy, 10, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  /* ---------- غلاف صفحات الأذكار الموسّعة ---------- */
  function islView(node) {
    var w = el("div", "view");
    if (!(node && node.querySelector && node.querySelector(".isl-back"))) {
      var bar = el("div", "isl-anis-bar");
      var b = el("button", "back", "‹");
      b.onclick = function () { location.hash = ""; };
      bar.appendChild(b);
      w.appendChild(bar);
    }
    if (node && node.classList) node.classList.add("isl-dark");
    if (node) w.appendChild(node);
    return w;
  }
  if (window.ISL) {
    ISL.bindChapter(function (id) { location.hash = id ? "hisn-" + id : "hisn"; });
  }

  /* ---------- التوجيه ---------- */
  function render() {
    var h = (location.hash || "").replace("#", "");
    root.innerHTML = "";
    window.scrollTo(0, 0);
    if (window.anisOnLeave) { window.anisOnLeave(); window.anisOnLeave = null; }

    if (!h) { root.appendChild(homeView()); return; }
    if (h.indexOf("card-") === 0) {
      root.appendChild(cardView(parseInt(h.slice(5), 10) || 0));
      return;
    }
    if (h === "cards") { root.appendChild(cardsView()); return; }
    if (h === "wall") { root.appendChild(window.wallView ? window.wallView() : el("div", "view")); return; }
    if (h.indexOf("wall-") === 0) {
      root.appendChild(window.wallItemView ? window.wallItemView(parseInt(h.slice(5), 10) || 0) : el("div", "view"));
      return;
    }
    if (h === "qibla") { root.appendChild(window.qiblaView ? window.qiblaView() : el("div", "view")); return; }
    if (h === "adhkar") { root.appendChild(window.adhkarView ? window.adhkarView() : el("div", "view")); return; }
    if (h.indexOf("adhkar-g") === 0) {
      var gi = parseInt(h.substring(8), 10);
      if (isNaN(gi)) gi = 0;
      root.appendChild(window.adhkarGroupView ? window.adhkarGroupView(gi) : el("div", "view"));
      return;
    }
    if (h === "library") { root.appendChild(window.libraryView ? window.libraryView() : el("div", "view")); return; }
    if (h.indexOf("book-") === 0) {
      root.appendChild(window.bookView ? window.bookView(h.slice(5)) : el("div", "view"));
      return;
    }
    if (h === "adhan") {
      root.appendChild(window.ISL_ADHAN ? islView(ISL_ADHAN.view()) : el("div", "view"));
      return;
    }
    if (h === "mahmoum") { root.appendChild(islView(ISL.ui.mahmoum())); return; }
    if (h === "hisn") { root.appendChild(islView(ISL.ui.hisnIndex())); return; }
    if (h.indexOf("hisn-") === 0) { root.appendChild(islView(ISL.ui.hisnChapter(parseInt(h.slice(5), 10) || 0))); return; }
    if (h === "surahs") { root.appendChild(islView(ISL.ui.surahs())); return; }
    if (h === "anasheed") { root.appendChild(islView(ISL.ui.anasheed())); return; }
    if (D[h]) { root.appendChild(sectionView(h)); return; }
    root.appendChild(homeView());
  }

  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", function () {
    var sp = document.getElementById("splash");
    if (sp) {
      setTimeout(function () { sp.classList.add("gone"); }, 2100);
      sp.onclick = function () { sp.classList.add("gone"); };
    }
    render();
  });
  if (document.readyState !== "loading") {
    setTimeout(function () { render(); }, 0);
  }
})();
