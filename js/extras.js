/* أنيس — الخلفيات والقبلة والأذان */
(function () {
  var PAL = window.ANIS_PAL;
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* ================= الخلفيات ================= */
  function sky(ctx, W, H, stops) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  function stars(ctx, W, H, n, color, seed) {
    var s = seed || 7;
    function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    ctx.save();
    for (var i = 0; i < n; i++) {
      var x = rnd() * W, y = rnd() * H * 0.72, r = rnd() * 2.6 + 0.8;
      ctx.globalAlpha = 0.25 + rnd() * 0.7;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function crescent(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(cx + r * 0.42, cy - r * 0.22, r * 0.92, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function dome(ctx, cx, baseY, w, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, baseY);
    ctx.bezierCurveTo(cx - w / 2, baseY - w * 0.62, cx + w / 2, baseY - w * 0.62, cx + w / 2, baseY);
    ctx.closePath();
    ctx.fill();
    // هلال صغير على القبة
    ctx.beginPath();
    ctx.arc(cx, baseY - w * 0.46, w * 0.045, 0, Math.PI * 2);
    ctx.fill();
  }
  function minaret(ctx, x, baseY, h, w, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - w / 2, baseY - h, w, h);
    ctx.fillRect(x - w * 0.78, baseY - h * 0.82, w * 1.56, h * 0.045);
    ctx.fillRect(x - w * 0.62, baseY - h * 0.6, w * 1.24, h * 0.035);
    ctx.beginPath();
    ctx.moveTo(x - w * 0.62, baseY - h);
    ctx.lineTo(x, baseY - h - w * 1.5);
    ctx.lineTo(x + w * 0.62, baseY - h);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, baseY - h - w * 1.75, w * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  function mosqueSil(ctx, W, H, baseY, color, scale) {
    var s = scale || 1;
    ctx.save();
    ctx.fillStyle = color;
    ctx.fillRect(0, baseY, W, H - baseY);
    dome(ctx, W * 0.5, baseY, 420 * s, color);
    dome(ctx, W * 0.5 - 240 * s, baseY, 240 * s, color);
    dome(ctx, W * 0.5 + 240 * s, baseY, 240 * s, color);
    minaret(ctx, W * 0.5 - 420 * s, baseY, 900 * s, 56 * s, color);
    minaret(ctx, W * 0.5 + 420 * s, baseY, 900 * s, 56 * s, color);
    minaret(ctx, W * 0.5 - 560 * s, baseY, 640 * s, 42 * s, color);
    minaret(ctx, W * 0.5 + 560 * s, baseY, 640 * s, 42 * s, color);
    ctx.restore();
  }
  function archPath(ctx, cx, top, w, h) {
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, top + h);
    ctx.lineTo(cx - w / 2, top + h * 0.42);
    ctx.quadraticCurveTo(cx - w / 2, top, cx, top - h * 0.06);
    ctx.quadraticCurveTo(cx + w / 2, top, cx + w / 2, top + h * 0.42);
    ctx.lineTo(cx + w / 2, top + h);
    ctx.stroke();
  }
  function lantern(ctx, cx, cy, w, h, color, glow) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, cy - h / 2);
    ctx.stroke();
    if (glow) {
      var rg = ctx.createRadialGradient(cx, cy, 10, cx, cy, w * 3.4);
      rg.addColorStop(0, "rgba(255,214,140,0.42)");
      rg.addColorStop(1, "rgba(255,214,140,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, w * 3.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = color;
    }
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, cy - h / 2);
    ctx.lineTo(cx + w / 2, cy - h / 2);
    ctx.lineTo(cx + w * 0.34, cy + h / 2);
    ctx.lineTo(cx - w * 0.34, cy + h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy - h * 0.22 + i * h * 0.26, w * 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function geoFill(ctx, W, H, bg1, bg2, line, alpha, size) {
    sky(ctx, W, H, [[0, bg1], [1, bg2]]);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = line;
    ctx.lineWidth = 3;
    var s = size || 160;
    for (var y = -s; y < H + s; y += s) {
      for (var x = -s; x < W + s; x += s) {
        var cx = x + (Math.round(y / s) % 2 ? s / 2 : 0);
        ctx.beginPath();
        for (var i = 0; i < 8; i++) {
          var a = (Math.PI / 4) * i - Math.PI / 2;
          var px = cx + Math.cos(a) * s * 0.42;
          var py = y + Math.sin(a) * s * 0.42;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, y, s * 0.13, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  function textOn(ctx, W, H, lines, color, sub, y) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "rtl";
    var size = 66;
    var yy = y || H * 0.5;
    ctx.fillStyle = color;
    ctx.font = "700 " + size + "px sans-serif";
    lines.forEach(function (l, i) {
      ctx.fillText(l, W / 2, yy + i * size * 1.6);
    });
    if (sub) {
      ctx.globalAlpha = 0.8;
      ctx.font = "400 40px sans-serif";
      ctx.fillText(sub, W / 2, yy + lines.length * size * 1.6 + 26);
    }
    ctx.restore();
  }

  var WALLS = [
    { n: "مسجد عند الغروب", draw: function (ctx, W, H) {
        sky(ctx, W, H, [[0, "#2a1830"], [0.42, "#7c3b3a"], [0.72, "#d9784a"], [1, "#f2b06a"]]);
        ctx.save();
        var sg = ctx.createRadialGradient(W * 0.5, H * 0.68, 20, W * 0.5, H * 0.68, W * 0.55);
        sg.addColorStop(0, "rgba(255,236,190,0.95)");
        sg.addColorStop(1, "rgba(255,236,190,0)");
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
        ctx.fillStyle = "rgba(255,245,220,0.9)";
        ctx.beginPath();
        ctx.arc(W * 0.5, H * 0.7, 120, 0, Math.PI * 2);
        ctx.fill();
        mosqueSil(ctx, W, H, H * 0.78, "#2a1420", 1.05);
        ctx.globalAlpha = 0.25;
        ctx.fillStyle = "#ffd9a0";
        ctx.fillRect(0, H * 0.78, W, 6);
        ctx.globalAlpha = 1;
      } },
    { n: "ليل ونجوم وهلال", draw: function (ctx, W, H) {
        sky(ctx, W, H, [[0, "#040b18"], [0.6, "#0b2038"], [1, "#123449"]]);
        stars(ctx, W, H, 220, "#eaf2ff", 11);
        crescent(ctx, W * 0.72, H * 0.2, 120, "#f6e7bd");
        mosqueSil(ctx, W, H, H * 0.84, "#050d16", 0.92);
      }, txt: ["وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ", "فَهُوَ حَسْبُهُ"], sub: "الطلاق ٣" },
    { n: "أروقة وأقواس", draw: function (ctx, W, H) {
        sky(ctx, W, H, [[0, "#f6ecd8"], [1, "#e2cfae"]]);
        ctx.save();
        ctx.strokeStyle = "#8a6a3c";
        ctx.lineWidth = 10;
        for (var i = 0; i < 4; i++) {
          archPath(ctx, W * 0.5, H * (0.18 + i * 0.07), W * (0.86 - i * 0.16), H * 0.7);
        }
        ctx.restore();
        ctx.globalAlpha = 0.12;
        geoFill(ctx, W, H, "#f6ecd8", "#e8d6b6", "#8a6a3c", 0.16, 200);
        ctx.globalAlpha = 1;
        lantern(ctx, W * 0.5, H * 0.42, 130, 190, "#8a6a3c", true);
      }, txt: ["رَبِّ اشْرَحْ لِي صَدْرِي"], sub: "طه ٢٥" },
    { n: "فوانيس", draw: function (ctx, W, H) {
        sky(ctx, W, H, [[0, "#07231f"], [1, "#0d3a33"]]);
        ctx.globalAlpha = 0.10;
        geoFill(ctx, W, H, "#07231f", "#0d3a33", "#c9a96b", 0.18, 220);
        ctx.globalAlpha = 1;
        lantern(ctx, W * 0.24, H * 0.3, 150, 220, "#e3b877", true);
        lantern(ctx, W * 0.52, H * 0.2, 120, 180, "#e3b877", true);
        lantern(ctx, W * 0.78, H * 0.36, 165, 240, "#e3b877", true);
      } },
    { n: "زخرفة هندسية", draw: function (ctx, W, H) {
        geoFill(ctx, W, H, "#0e3a2c", "#06211a", "#d9b775", 0.5, 170);
        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = "#d9b775";
        ctx.lineWidth = 8;
        ctx.strokeRect(60, 60, W - 120, H - 120);
        ctx.restore();
      } },
    { n: "كثبان وهلال", draw: function (ctx, W, H) {
        sky(ctx, W, H, [[0, "#1b1030"], [0.5, "#4a2b4a"], [1, "#c96f4a"]]);
        stars(ctx, W, H, 90, "#f0e2ff", 23);
        crescent(ctx, W * 0.28, H * 0.18, 90, "#fbeccb");
        ctx.fillStyle = "#7a3b3a";
        ctx.beginPath();
        ctx.moveTo(0, H * 0.76);
        ctx.quadraticCurveTo(W * 0.35, H * 0.66, W, H * 0.78);
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#4a2028";
        ctx.beginPath();
        ctx.moveTo(0, H * 0.86);
        ctx.quadraticCurveTo(W * 0.5, H * 0.76, W, H * 0.88);
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      }, txt: ["وَعَسَى أَنْ تَكْرَهُوا شَيْئًا", "وَهُوَ خَيْرٌ لَكُمْ"], sub: "البقرة ٢١٦" },
    { n: "قبة من الداخل", draw: function (ctx, W, H) {
        sky(ctx, W, H, [[0, "#0b2b2a"], [1, "#061715"]]);
        ctx.save();
        ctx.strokeStyle = "#cfae6b";
        for (var i = 0; i < 7; i++) {
          ctx.globalAlpha = 0.5 - i * 0.05;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(W / 2, H * 0.3, 120 + i * 90, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
        for (var j = 0; j < 3; j++) {
          lantern(ctx, W * (0.28 + j * 0.22), H * (0.34 + (j % 2) * 0.06), 110, 160, "#e6c184", true);
        }
      } },
    { n: "باب وقوس", draw: function (ctx, W, H) {
        sky(ctx, W, H, [[0, "#123b3f"], [1, "#05191a"]]);
        ctx.save();
        var g = ctx.createLinearGradient(0, H * 0.2, 0, H);
        g.addColorStop(0, "rgba(230,193,132,0.22)");
        g.addColorStop(1, "rgba(230,193,132,0.02)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(W * 0.2, H * 0.92);
        ctx.lineTo(W * 0.2, H * 0.36);
        ctx.quadraticCurveTo(W * 0.2, H * 0.18, W * 0.5, H * 0.14);
        ctx.quadraticCurveTo(W * 0.8, H * 0.18, W * 0.8, H * 0.36);
        ctx.lineTo(W * 0.8, H * 0.92);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#cfae6b";
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.restore();
      }, txt: ["أَلَا بِذِكْرِ اللَّهِ", "تَطْمَئِنُّ الْقُلُوبُ"], sub: "الرعد ٢٨" },
    { n: "مدينة ومآذن", draw: function (ctx, W, H) {
        sky(ctx, W, H, [[0, "#080d20"], [0.65, "#132a45"], [1, "#1d4257"]]);
        stars(ctx, W, H, 140, "#dce9ff", 41);
        ctx.fillStyle = "#050a12";
        var baseY = H * 0.86;
        ctx.fillRect(0, baseY, W, H - baseY);
        minaret(ctx, W * 0.18, baseY, 620, 44, "#050a12");
        minaret(ctx, W * 0.5, baseY, 780, 52, "#050a12");
        minaret(ctx, W * 0.82, baseY, 560, 40, "#050a12");
        dome(ctx, W * 0.34, baseY, 190, "#050a12");
        dome(ctx, W * 0.66, baseY, 190, "#050a12");
        ctx.fillStyle = "rgba(255,214,140,0.55)";
        for (var i = 0; i < 26; i++) {
          var x = (i * 83) % W, y = baseY + 40 + ((i * 57) % 90);
          ctx.fillRect(x, y, 6, 10);
        }
      } },
    { n: "زخرفة وذكر", draw: function (ctx, W, H) {
        geoFill(ctx, W, H, "#2b2140", "#120c1f", "#c9a96b", 0.32, 190);
        textOn(ctx, W, H, ["لَا حَوْلَ", "وَلَا قُوَّةَ", "إِلَّا بِاللَّهِ"], "#f4eddc", null, H * 0.42);
      } },
    { n: "سماء هادية", draw: function (ctx, W, H) {
        sky(ctx, W, H, [[0, "#0b1b3a"], [0.55, "#20496b"], [1, "#7fa8b8"]]);
        stars(ctx, W, H, 60, "#ffffff", 5);
        crescent(ctx, W * 0.5, H * 0.24, 90, "#fdf3d8");
        ctx.fillStyle = "rgba(6,20,32,0.85)";
        ctx.beginPath();
        ctx.moveTo(0, H * 0.88);
        ctx.quadraticCurveTo(W * 0.4, H * 0.8, W, H * 0.9);
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      }, txt: ["إِنَّ مَعَ الْعُسْرِ يُسْرًا"], sub: "الشرح ٥" },
    { n: "إطار ذهبي", draw: function (ctx, W, H) {
        sky(ctx, W, H, [[0, "#4a2e1a"], [1, "#1d1108"]]);
        ctx.save();
        ctx.strokeStyle = "#e2ba79";
        ctx.lineWidth = 5;
        ctx.strokeRect(70, 70, W - 140, H - 140);
        ctx.globalAlpha = 0.5;
        ctx.lineWidth = 2;
        ctx.strokeRect(92, 92, W - 184, H - 184);
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = 0.14;
        geoFill(ctx, W, H, "#4a2e1a", "#1d1108", "#e2ba79", 0.4, 210);
        ctx.restore();
        textOn(ctx, W, H, ["الرَّاحِمُونَ", "يَرْحَمُهُمُ الرَّحْمَنُ"], "#f8eeda", null, H * 0.44);
      } }
  ];

  window.ANIS_WALLS = WALLS;

  window.wallView = function () {
    var wrap = el("div", "view");
    var h = el("div", "hdr");
    var b = el("button", "back", "‹");
    b.onclick = function () { location.hash = ""; };
    h.appendChild(b);
    var t = el("div", "hdr-t");
    t.appendChild(el("div", "hdr-h", "خلفيات إسلامية"));
    t.appendChild(el("div", "hdr-s", "اضغط على الخلفية تكبّرها وتحفظها"));
    h.appendChild(t);
    wrap.appendChild(h);
    wrap.appendChild(el("div", "intro", "خلفيات مرسومة جوه التطبيق، مفيش أي صورة محمّلة من النت. بعضها عليه ذكر وبعضها سايب عشان تحط عليه اللي تحبه."));

    var g = el("div", "wgrid");
    window.ANIS_WALLS.forEach(function (w, i) {
      var c = el("div", "wthumb");
      var cv = document.createElement("canvas");
      cv.width = 540; cv.height = 960;
      cv.className = "wcv";
      drawWall(cv, i, 540, 960);
      c.appendChild(cv);
      c.appendChild(el("div", "wname", w.n));
      c.onclick = function () { location.hash = "wall-" + i; };
      g.appendChild(c);
    });
    wrap.appendChild(g);
    return wrap;
  };

  function drawWall(cv, i, W, H) {
    var ctx = cv.getContext("2d");
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.scale(W / 1080, H / 1920);
    var W = window.ANIS_WALLS[i];
    W.draw(ctx, 1080, 1920);
    if (W.txt) textOn(ctx, 1080, 1920, W.txt, W.tc || "#f8f2e2", W.sub, W.ty || 1920 * 0.52);
    ctx.restore();
  }

  window.wallItemView = function (i) {
    var wrap = el("div", "view");
    var h = el("div", "hdr");
    var b = el("button", "back", "‹");
    b.onclick = function () { location.hash = "wall"; };
    h.appendChild(b);
    var t = el("div", "hdr-t");
    t.appendChild(el("div", "hdr-h", window.ANIS_WALLS[i].n));
    h.appendChild(t);
    wrap.appendChild(h);

    var cv = document.createElement("canvas");
    cv.width = 1080; cv.height = 1920;
    cv.className = "ccv big wall";
    drawWall(cv, i, 1080, 1920);
    wrap.appendChild(cv);

    var a = el("div", "acts");
    var save = el("button", "btn", "حفظ الخلفية");
    save.onclick = function () { window.anisSave(cv, "anis-wall-" + (i + 1)); };
    var share = el("button", "btn ghost", "مشاركة");
    share.onclick = function () { window.anisShare(cv, "anis-wall-" + (i + 1)); };
    a.appendChild(save); a.appendChild(share);
    wrap.appendChild(a);
    return wrap;
  };

  /* ================= القبلة ================= */
  var KAABA = { lat: 21.4225, lon: 39.8262 };

  function bearing(lat1, lon1, lat2, lon2) {
    var d2r = Math.PI / 180;
    var y = Math.sin((lon2 - lon1) * d2r) * Math.cos(lat2 * d2r);
    var x = Math.cos(lat1 * d2r) * Math.sin(lat2 * d2r) -
            Math.sin(lat1 * d2r) * Math.cos(lat2 * d2r) * Math.cos((lon2 - lon1) * d2r);
    var br = Math.atan2(y, x) / d2r;
    return (br + 360) % 360;
  }
  function distance(lat1, lon1, lat2, lon2) {
    var R = 6371, d2r = Math.PI / 180;
    var dLat = (lat2 - lat1) * d2r, dLon = (lon2 - lon1) * d2r;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * d2r) * Math.cos(lat2 * d2r) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(2 * R * Math.asin(Math.sqrt(a)));
  }

  window.qiblaView = function () {
    var wrap = el("div", "view");
    var h = el("div", "hdr");
    var b = el("button", "back", "‹");
    b.onclick = function () { location.hash = ""; };
    h.appendChild(b);
    var t = el("div", "hdr-t");
    t.appendChild(el("div", "hdr-h", "القبلة"));
    t.appendChild(el("div", "hdr-s", "اتجاه الكعبة من مكانك"));
    h.appendChild(t);
    wrap.appendChild(h);

    var cityIdx = 0;
    var dial = el("div", "dial");
    var ring = el("div", "dial-ring");
    for (var i = 0; i < 12; i++) {
      var tick = el("div", "tick");
      tick.style.transform = "rotate(" + (i * 30) + "deg)";
      ring.appendChild(tick);
    }
    var nN = el("div", "dial-n", "ش");
    var nE = el("div", "dial-e", "ق");
    var nS = el("div", "dial-s", "ج");
    var nW = el("div", "dial-w", "غ");
    var needle = el("div", "needle");
    var needleIn = el("div", "needle-in");
    needle.appendChild(needleIn);
    dial.appendChild(ring);
    dial.appendChild(nN); dial.appendChild(nE); dial.appendChild(nS); dial.appendChild(nW);
    dial.appendChild(needle);
    wrap.appendChild(dial);

    var info = el("div", "qinfo");
    wrap.appendChild(info);

    var sel = el("select", "sel");
    DATA.cities.forEach(function (c, i) {
      var o = document.createElement("option");
      o.value = i; o.textContent = c.n;
      sel.appendChild(o);
    });
    sel.onchange = function () { cityIdx = parseInt(sel.value, 10); update(); };
    wrap.appendChild(sel);

    var az = 0, brg = 0;
    function fmt(n) { return Math.round(n) + "°"; }

    function update() {
      var c = DATA.cities[cityIdx];
      brg = bearing(c.lat, c.lon, KAABA.lat, KAABA.lon);
      var km = distance(c.lat, c.lon, KAABA.lat, KAABA.lon);
      info.innerHTML = "";
      info.appendChild(el("div", "qi-b", "اتجاه القبلة: " + fmt(brg) + " من الشمال"));
      info.appendChild(el("div", "qi-s", c.n + " — المسافة للكعبة " + km + " كم"));
      needle.style.transform = "rotate(" + (brg - az) + "deg)";
    }
    update();

    window.onAzimuth = function (deg) {
      az = deg;
      needle.style.transform = "rotate(" + (brg - az) + "deg)";
    };

    var started = false;
    function start() {
      if (started) return;
      started = true;
      if (window.Android && Android.startCompass) {
        Android.startCompass();
      } else if (window.DeviceOrientationEvent) {
        window.addEventListener("deviceorientationabsolute", onDO, true);
        window.addEventListener("deviceorientation", onDO, true);
      }
    }
    function onDO(e) {
      var d = (e.webkitCompassHeading != null) ? e.webkitCompassHeading : (e.alpha != null ? (360 - e.alpha) : null);
      if (d != null) window.onAzimuth(d);
    }
    start();
    window.anisOnLeave = function () {
      try { if (window.Android && Android.stopCompass) Android.stopCompass(); } catch (e) {}
      window.removeEventListener("deviceorientationabsolute", onDO, true);
      window.removeEventListener("deviceorientation", onDO, true);
    };

    var note = el("div", "note", "البوصلة بتقرا حساس الاتجاه في الموبايل. لو الرقم مش ثابت، حرّك الموبايل بشكل رقم ٨ في الهوا دقيقة، وابعد عن أي حديد أو مغناطيس. التطبيق مش بياخد صلاحية الموقع، والمدينة انت اللي بتختارها.");
    wrap.appendChild(note);
    return wrap;
  };

  /* ================= الأذان ================= */
  window.adhanView = function () {
    var wrap = el("div", "view");
    var h = el("div", "hdr");
    var b = el("button", "back", "‹");
    b.onclick = function () { location.hash = ""; };
    h.appendChild(b);
    var t = el("div", "hdr-t");
    t.appendChild(el("div", "hdr-h", "الأذان"));
    t.appendChild(el("div", "hdr-s", "المسجد الحرام — بدون إنترنت"));
    h.appendChild(t);
    wrap.appendChild(h);

    var A = window.ANIS_ADHAN || {};
    if (!A.src) {
      wrap.appendChild(el("div", "intro", "قسم الأذان لسه مش جاهز."));
      return wrap;
    }

    wrap.appendChild(el("div", "intro", A.note || ""));

    var card = el("div", "acard");
    card.appendChild(el("div", "a-title", A.n || "الأذان"));
    card.appendChild(el("div", "a-sub", A.sub || ""));

    var au = document.createElement("audio");
    au.preload = "auto";
    au.src = A.src;
    card.appendChild(au);

    var bar = el("div", "abar");
    var fill = el("div", "afill");
    bar.appendChild(fill);
    card.appendChild(bar);

    var times = el("div", "atimes");
    var cur = el("span", "t-cur", "0:00");
    var tot = el("span", "t-tot", "0:00");
    times.appendChild(cur);
    times.appendChild(tot);
    card.appendChild(times);

    var btn = el("button", "abtn", "▶  شغّل الأذان");
    card.appendChild(btn);
    wrap.appendChild(card);

    var src = el("div", "asrc", A.credit || "");
    wrap.appendChild(src);

    function fmt(s) {
      if (!isFinite(s)) s = 0;
      var m = Math.floor(s / 60), x = Math.floor(s % 60);
      return m + ":" + (x < 10 ? "0" : "") + x;
    }
    au.addEventListener("loadedmetadata", function () { tot.textContent = fmt(au.duration); });
    au.addEventListener("timeupdate", function () {
      var p = au.duration ? (au.currentTime / au.duration) * 100 : 0;
      fill.style.width = p + "%";
      cur.textContent = fmt(au.currentTime);
    });
    au.addEventListener("ended", function () {
      btn.textContent = "▶  شغّل الأذان";
      fill.style.width = "0%";
      cur.textContent = "0:00";
      au.currentTime = 0;
    });
    btn.onclick = function () {
      if (au.paused) {
        au.play();
        btn.textContent = "❚❚  وقف الأذان";
      } else {
        au.pause();
        btn.textContent = "▶  شغّل الأذان";
      }
    };
    bar.onclick = function (e) {
      var r = bar.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      if (au.duration) { au.currentTime = Math.max(0, Math.min(1, x)) * au.duration; }
    };
    window.anisOnLeave = function () { try { au.pause(); } catch (e) {} };
    return wrap;
  };
})();
