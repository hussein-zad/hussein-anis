/* أنيس — خلفيات إضافية (مرسومة بالكود) */
(function () {
  var W = window.ANIS_WALLS;
  if (!W) { return; }

  function sky(ctx, w, h, stops) {
    var g = ctx.createLinearGradient(0, 0, 0, h);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }
  function stars(ctx, w, h, n, color, seed, maxY) {
    var s = seed || 3;
    function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    ctx.save();
    for (var i = 0; i < n; i++) {
      ctx.globalAlpha = 0.2 + rnd() * 0.75;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(rnd() * w, rnd() * (maxY || h * 0.75), rnd() * 2.4 + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function crescent(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(cx + r * 0.42, cy - r * 0.2, r * 0.9, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function dome(ctx, cx, baseY, w, color, tall) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, baseY);
    ctx.bezierCurveTo(cx - w / 2, baseY - w * (tall || 0.7), cx + w / 2, baseY - w * (tall || 0.7), cx + w / 2, baseY);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, baseY - w * (tall || 0.7) * 0.78, w * 0.05, 0, Math.PI * 2); ctx.fill();
  }
  function minaret(ctx, x, baseY, h, w, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - w / 2, baseY - h, w, h);
    ctx.fillRect(x - w * 0.8, baseY - h * 0.8, w * 1.6, h * 0.04);
    ctx.fillRect(x - w * 0.65, baseY - h * 0.58, w * 1.3, h * 0.03);
    ctx.beginPath();
    ctx.moveTo(x - w * 0.65, baseY - h);
    ctx.lineTo(x, baseY - h - w * 1.6);
    ctx.lineTo(x + w * 0.65, baseY - h);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(x, baseY - h - w * 1.9, w * 0.3, 0, Math.PI * 2); ctx.fill();
  }
  function mosque(ctx, w, h, baseY, color, s) {
    s = s || 1;
    ctx.save();
    ctx.fillStyle = color;
    ctx.fillRect(0, baseY, w, h - baseY);
    dome(ctx, w * 0.5, baseY, 430 * s, color);
    dome(ctx, w * 0.5 - 250 * s, baseY, 240 * s, color, 0.55);
    dome(ctx, w * 0.5 + 250 * s, baseY, 240 * s, color, 0.55);
    minaret(ctx, w * 0.5 - 430 * s, baseY, 880 * s, 54 * s, color);
    minaret(ctx, w * 0.5 + 430 * s, baseY, 880 * s, 54 * s, color);
    ctx.restore();
  }
  function arch(ctx, cx, top, w, h, lw, color) {
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = lw || 10;
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, top + h);
    ctx.lineTo(cx - w / 2, top + h * 0.42);
    ctx.quadraticCurveTo(cx - w / 2, top, cx, top - h * 0.07);
    ctx.quadraticCurveTo(cx + w / 2, top, cx + w / 2, top + h * 0.42);
    ctx.lineTo(cx + w / 2, top + h);
    ctx.stroke();
    ctx.restore();
  }
  function lantern(ctx, cx, cy, w, h, color, glow) {
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, cy - h / 2); ctx.stroke();
    if (glow) {
      var rg = ctx.createRadialGradient(cx, cy, 8, cx, cy, w * 3.2);
      rg.addColorStop(0, "rgba(255,214,140,0.4)");
      rg.addColorStop(1, "rgba(255,214,140,0)");
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(cx, cy, w * 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = color;
    }
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, cy - h / 2);
    ctx.lineTo(cx + w / 2, cy - h / 2);
    ctx.lineTo(cx + w * 0.32, cy + h / 2);
    ctx.lineTo(cx - w * 0.32, cy + h / 2);
    ctx.closePath(); ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    for (var i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(cx, cy - h * 0.2 + i * h * 0.24, w * 0.09, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function geo(ctx, w, h, c1, c2, line, alpha, size, kind) {
    sky(ctx, w, h, [[0, c1], [1, c2]]);
    ctx.save();
    ctx.globalAlpha = alpha; ctx.strokeStyle = line; ctx.lineWidth = 3;
    var s = size || 160;
    for (var y = -s; y < h + s; y += s) {
      for (var x = -s; x < w + s; x += s) {
        var cx = x + (Math.round(y / s) % 2 ? s / 2 : 0);
        ctx.beginPath();
        if (kind === 2) {
          ctx.arc(cx, y, s * 0.4, 0, Math.PI * 2);
        } else if (kind === 3) {
          ctx.moveTo(cx, y - s * 0.4);
          ctx.lineTo(cx + s * 0.4, y);
          ctx.lineTo(cx, y + s * 0.4);
          ctx.lineTo(cx - s * 0.4, y);
          ctx.closePath();
        } else {
          for (var i = 0; i < 8; i++) {
            var a = (Math.PI / 4) * i - Math.PI / 2;
            var px = cx + Math.cos(a) * s * 0.42, py = y + Math.sin(a) * s * 0.42;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
        }
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  function rain(ctx, w, h, color, n, alpha) {
    ctx.save();
    ctx.strokeStyle = color; ctx.globalAlpha = alpha || 0.35; ctx.lineWidth = 2;
    var s = 17;
    function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (var i = 0; i < (n || 260); i++) {
      var x = rnd() * w, y = rnd() * h, len = 30 + rnd() * 70;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + len); ctx.stroke();
    }
    ctx.restore();
  }
  function dunes(ctx, w, h, colors, baseY) {
    colors.forEach(function (c, i) {
      ctx.fillStyle = c;
      var y = (baseY || h * 0.72) + i * h * 0.09;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.quadraticCurveTo(w * (0.25 + i * 0.15), y - h * 0.09, w, y + h * 0.03);
      ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    });
  }
  function txt(ctx, w, h, lines, color, sub, y) {
    ctx.save();
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = "rtl";
    var size = 62;
    ctx.fillStyle = color;
    ctx.font = "700 " + size + "px sans-serif";
    lines.forEach(function (l, i) { ctx.fillText(l, w / 2, y + i * size * 1.6); });
    if (sub) {
      ctx.globalAlpha = 0.85; ctx.font = "400 38px sans-serif";
      ctx.fillText(sub, w / 2, y + lines.length * size * 1.6 + 20);
    }
    ctx.restore();
  }
  function frame(ctx, w, h, color, m) {
    m = m || 60;
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = 6;
    ctx.strokeRect(m, m, w - m * 2, h - m * 2);
    ctx.globalAlpha = 0.5; ctx.lineWidth = 2;
    ctx.strokeRect(m + 20, m + 20, w - (m + 20) * 2, h - (m + 20) * 2);
    ctx.restore();
  }

  var NEW = [
    { n: "فجر وردي", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#1d2547"], [0.45, "#6b4a6b"], [0.75, "#d58a86"], [1, "#f7c9a3"]]);
        stars(c, w, h, 70, "#ffe9e2", 5, h * 0.4);
        mosque(c, w, h, h * 0.8, "#2a1a2a", 1);
      }, txt: ["إِنَّ الصَّلَاةَ كَانَتْ", "عَلَى الْمُؤْمِنِينَ كِتَابًا", "مَوْقُوتًا"], sub: "النساء ١٠٣", ty: 560 },
    { n: "مطر على المسجد", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#0a1220"], [0.6, "#16283c"], [1, "#22404f"]]);
        stars(c, w, h, 40, "#cfe0ff", 9, h * 0.35);
        mosque(c, w, h, h * 0.84, "#060d16", 0.95);
        rain(c, w, h, "#a9c7d8", 320, 0.28);
      } },
    { n: "مآذن في الليل", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#050a16"], [1, "#112b3d"]]);
        stars(c, w, h, 170, "#e6f0ff", 31);
        crescent(c, w * 0.78, h * 0.16, 78, "#f7e9c4");
        var by = h * 0.9;
        c.fillStyle = "#04080f"; c.fillRect(0, by, w, h - by);
        minaret(c, w * 0.14, by, 700, 40, "#04080f");
        minaret(c, w * 0.34, by, 900, 46, "#04080f");
        minaret(c, w * 0.62, by, 760, 42, "#04080f");
        minaret(c, w * 0.86, by, 640, 36, "#04080f");
      } },
    { n: "قبة خضراء", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#0d3a2c"], [1, "#04140f"]]);
        c.save(); c.globalAlpha = 0.18; c.fillStyle = "#d9b775";
        for (var i = 0; i < 9; i++) {
          c.beginPath(); c.arc(w / 2, h * 0.62, 120 + i * 70, Math.PI, 0); c.fill();
        }
        c.restore();
        c.fillStyle = "#d9b775";
        c.beginPath(); c.arc(w / 2, h * 0.62 - 620, 26, 0, Math.PI * 2); c.fill();
        c.fillRect(w / 2 - 6, h * 0.62 - 600, 12, 90);
      }, txt: ["رَبَّنَا آتِنَا مِنْ", "لَدُنْكَ رَحْمَةً"], sub: "الكهف ١٠", ty: 1250 },
    { n: "باب خشبي", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#3a2416"], [1, "#170d07"]]);
        c.fillStyle = "#5b3a22"; c.fillRect(w * 0.18, h * 0.2, w * 0.64, h * 0.8);
        c.strokeStyle = "#d9b775"; c.lineWidth = 8;
        c.strokeRect(w * 0.18, h * 0.2, w * 0.64, h * 0.8);
        c.beginPath(); c.moveTo(w / 2, h * 0.2); c.lineTo(w / 2, h); c.stroke();
        c.fillStyle = "#d9b775";
        for (var y = h * 0.28; y < h; y += 120) {
          for (var x = w * 0.26; x < w * 0.8; x += 120) {
            c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2); c.fill();
          }
        }
      }, txt: ["ادْخُلُوهَا بِسَلَامٍ", "آمِنِينَ"], sub: "الحجر ٤٦", ty: 380 },
    { n: "زخرفة دافية", draw: function (c, w, h) {
        geo(c, w, h, "#4a2e1a", "#1c1008", "#e2ba79", 0.45, 175, 1);
        frame(c, w, h, "#e2ba79", 70);
      }, txt: ["الْحَمْدُ لِلَّهِ", "رَبِّ الْعَالَمِينَ"], sub: "الفاتحة ٢", ty: 900 },
    { n: "زخرفة باردة", draw: function (c, w, h) {
        geo(c, w, h, "#0d2a44", "#05121d", "#8fb6cf", 0.4, 190, 2);
      } },
    { n: "هلال على تلة", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#0a1430"], [0.6, "#1d3357"], [1, "#3d5b76"]]);
        stars(c, w, h, 130, "#e8f1ff", 13, h * 0.6);
        crescent(c, w * 0.66, h * 0.24, 110, "#fdf2d2");
        c.fillStyle = "#07101d";
        c.beginPath();
        c.moveTo(0, h * 0.84); c.quadraticCurveTo(w * 0.5, h * 0.74, w, h * 0.86);
        c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill();
      } },
    { n: "نجوم ومجرة", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#03060f"], [0.5, "#0a1730"], [1, "#101f3d"]]);
        c.save();
        var g = c.createLinearGradient(0, h * 0.15, w, h * 0.55);
        g.addColorStop(0, "rgba(190,205,255,0)");
        g.addColorStop(0.5, "rgba(200,210,255,0.16)");
        g.addColorStop(1, "rgba(190,205,255,0)");
        c.fillStyle = g; c.fillRect(0, h * 0.1, w, h * 0.5);
        c.restore();
        stars(c, w, h, 420, "#ffffff", 71, h * 0.75);
      } },
    { n: "فانوس كبير", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#0a2a26"], [1, "#04120f"]]);
        geo(c, w, h, "#0a2a26", "#04120f", "#cfae6b", 0.14, 210, 1);
        lantern(c, w / 2, h * 0.45, 300, 420, "#e6c184", true);
      } },
    { n: "ثلاث فوانيس باردة", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#101a3a"], [1, "#050a18"]]);
        stars(c, w, h, 90, "#dbe6ff", 23, h * 0.5);
        lantern(c, w * 0.26, h * 0.34, 150, 220, "#cfe0f2", true);
        lantern(c, w * 0.5, h * 0.24, 120, 180, "#cfe0f2", true);
        lantern(c, w * 0.74, h * 0.4, 165, 240, "#cfe0f2", true);
      } },
    { n: "أروقة وأعمدة", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#f3e8d2"], [1, "#dcc7a2"]]);
        c.strokeStyle = "#8a6a3c"; c.lineWidth = 12;
        for (var i = 0; i < 5; i++) {
          var x = w * 0.5 + (i - 2) * 230;
          arch(c, x, h * 0.26, 190, h * 0.6, 12, "#8a6a3c");
        }
        c.fillStyle = "rgba(138,106,60,0.12)";
        c.fillRect(0, h * 0.86, w, h * 0.14);
      }, txt: ["وَأَقِيمُوا الصَّلَاةَ", "وَآتُوا الزَّكَاةَ"], sub: "البقرة ٤٣", tc: "#4a3418", ty: 980 },
    { n: "محراب", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#0f3a33"], [1, "#04140f"]]);
        c.save();
        c.fillStyle = "rgba(217,183,117,0.10)";
        c.beginPath();
        c.moveTo(w * 0.28, h * 0.92); c.lineTo(w * 0.28, h * 0.4);
        c.quadraticCurveTo(w * 0.28, h * 0.2, w * 0.5, h * 0.16);
        c.quadraticCurveTo(w * 0.72, h * 0.2, w * 0.72, h * 0.4);
        c.lineTo(w * 0.72, h * 0.92); c.closePath(); c.fill();
        c.strokeStyle = "#cfae6b"; c.lineWidth = 7; c.stroke();
        c.restore();
        lantern(c, w * 0.5, h * 0.46, 100, 150, "#e6c184", true);
      } },
    { n: "كثبان ذهبية", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#2a2f5e"], [0.5, "#8a5f7a"], [1, "#e8a97a"]]);
        crescent(c, w * 0.74, h * 0.16, 70, "#fff3d6");
        dunes(c, w, h, ["#c98a5a", "#a06a44", "#6f4530"], h * 0.7);
      }, txt: ["فَاصْبِرْ صَبْرًا جَمِيلًا"], sub: "المعارج ٥", ty: 420 },
    { n: "بحر وسماء", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#08243c"], [0.55, "#1e5a72"], [1, "#5f9fae"]]);
        c.fillStyle = "#0b2a3a";
        c.fillRect(0, h * 0.62, w, h * 0.38);
        c.strokeStyle = "rgba(255,255,255,0.16)"; c.lineWidth = 3;
        for (var i = 0; i < 16; i++) {
          var y = h * 0.64 + i * 22;
          c.beginPath();
          for (var x = 0; x < w; x += 20) {
            c.lineTo(x, y + Math.sin((x + i * 40) / 60) * 5);
          }
          c.stroke();
        }
        crescent(c, w * 0.3, h * 0.18, 66, "#fdf0cf");
      } },
    { n: "سحاب وذهب", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#12203a"], [0.5, "#7a4a3a"], [1, "#e8a95f"]]);
        c.save(); c.globalAlpha = 0.35; c.fillStyle = "#2a1a24";
        for (var i = 0; i < 14; i++) {
          var x = (i * 190) % w, y = h * (0.2 + (i % 5) * 0.08);
          c.beginPath();
          c.ellipse(x, y, 190, 42, 0, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      } },
    { n: "أرابيسك", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#0b2f2b"], [1, "#05130f"]]);
        c.save();
        c.strokeStyle = "#cfae6b"; c.globalAlpha = 0.5; c.lineWidth = 4;
        for (var i = 0; i < 7; i++) {
          c.beginPath();
          c.ellipse(w / 2, h * 0.5, 120 + i * 95, 300 + i * 130, 0, 0, Math.PI * 2);
          c.stroke();
        }
        c.restore();
      }, txt: ["سُبْحَانَ اللَّهِ", "وَبِحَمْدِهِ"], sub: "", ty: 900 },
    { n: "شفق بنفسجي", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#1b1233"], [0.45, "#4a2a5e"], [0.75, "#a05a7a"], [1, "#e8a48a"]]);
        stars(c, w, h, 60, "#ffe6f2", 17, h * 0.35);
        mosque(c, w, h, h * 0.82, "#1a0f22", 1.05);
      } },
    { n: "ليلة القدر", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#04070f"], [0.6, "#0b1a30"], [1, "#122844"]]);
        stars(c, w, h, 380, "#ffffff", 101, h * 0.8);
        crescent(c, w * 0.5, h * 0.2, 84, "#f8ecc8");
      }, txt: ["لَيْلَةُ الْقَدْرِ", "خَيْرٌ مِنْ أَلْفِ شَهْرٍ"], sub: "القدر ٣", ty: 1160 },
    { n: "رمضان كريم", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#0a2b26"], [1, "#04100d"]]);
        geo(c, w, h, "#0a2b26", "#04100d", "#d9b775", 0.16, 200, 1);
        crescent(c, w * 0.5, h * 0.3, 130, "#f5e3b0");
        lantern(c, w * 0.2, h * 0.62, 130, 200, "#e6c184", true);
        lantern(c, w * 0.8, h * 0.66, 130, 200, "#e6c184", true);
      }, txt: ["رَمَضَان كَرِيم"], sub: "", ty: 1300 },
    { n: "إطار على أخضر", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#12503c"], [1, "#07271d"]]);
        frame(c, w, h, "#d9b775", 66);
        c.save(); c.globalAlpha = 0.12;
        geo(c, w, h, "#12503c", "#07271d", "#d9b775", 0.3, 200, 3);
        c.restore();
      }, txt: ["وَمَا تَوْفِيقِي", "إِلَّا بِاللَّهِ"], sub: "هود ٨٨", ty: 900 },
    { n: "أسود وذهبي", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#141210"], [1, "#050404"]]);
        c.save(); c.globalAlpha = 0.55;
        geo(c, w, h, "#141210", "#050404", "#c9a45f", 0.5, 150, 3);
        c.restore();
        frame(c, w, h, "#c9a45f", 70);
      } },
    { n: "مآذن وقت المغرب", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#2b1a35"], [0.45, "#7c3f42"], [0.72, "#d97a4a"], [1, "#f3b978"]]);
        c.fillStyle = "rgba(255,240,200,0.85)";
        c.beginPath(); c.arc(w * 0.5, h * 0.72, 96, 0, Math.PI * 2); c.fill();
        mosque(c, w, h, h * 0.82, "#26121c", 0.98);
      } },
    { n: "قباب متتابعة", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#0e2a44"], [1, "#04101a"]]);
        c.save(); c.globalAlpha = 0.8;
        for (var i = 0; i < 4; i++) {
          dome(c, w * (0.2 + i * 0.2), h * (0.62 + (i % 2) * 0.1), 260, "#cfe0ea", 0.6);
        }
        c.restore();
        c.fillStyle = "#04101a"; c.fillRect(0, h * 0.86, w, h * 0.14);
      } },
    { n: "سماء صافية", draw: function (c, w, h) {
        sky(c, w, h, [[0, "#123a5c"], [0.5, "#2f7391"], [1, "#8fc0c9"]]);
        c.save(); c.globalAlpha = 0.22; c.fillStyle = "#ffffff";
        for (var i = 0; i < 8; i++) {
          c.beginPath();
          c.ellipse((i * 260) % w, h * (0.2 + (i % 4) * 0.1), 220, 46, 0, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      }, txt: ["وَهُوَ مَعَكُمْ", "أَيْنَ مَا كُنْتُمْ"], sub: "الحديد ٤", ty: 1250 }
  ];

  NEW.forEach(function (x) { W.push(x); });
})();
