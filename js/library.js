/* أنيس — المكتبة الإسلامية (نسخة خفيفة: الكتب تتحمّل مرة واحدة وتُحفظ على الجهاز) */
(function () {
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  var BASE = "https://hussein-zad.github.io/hussein-anis";

  var GROUPS = [
    {
      t: "الصيام ورمضان",
      books: [
        { id: "lib-01", t: "دليل الصيام — هداية الراغب — الدرس الأول", a: "أمجد سمير", p: 6 },
        { id: "lib-02", t: "دليل الأشهر الحرم وقضية الاختيار", a: "أمجد سمير", p: 20 },
        { id: "lib-03", t: "دليل الاستعداد لرمضان", a: "أمجد سمير", p: 18 },
        { id: "lib-04", t: "ملخص فقه الصيام — هداية الراغب — الدرس الأول", a: "", p: 1 },
        { id: "lib-05", t: "ملخص فقه الصيام — هداية الراغب — الدرس الثاني", a: "", p: 1 },
        { id: "lib-06", t: "ملخص فقه الصيام — هداية الراغب — الدرس الثالث", a: "", p: 1 },
        { id: "lib-07", t: "دليل فقه الصيام — هداية الراغب — الدرس الثالث", a: "", p: 28 },
        { id: "lib-08", t: "دليل من رأى الهلال وحده", a: "أمجد سمير", p: 18 },
        { id: "lib-09", t: "دليل منزلة اليقظة", a: "أمجد سمير", p: 20 },
        { id: "lib-11", t: "كيف نربي أبناءنا", a: "", p: 63 },
        { id: "lib-12", t: "كيف تحفظ القرآن الكريم — قواعد أساسية وطرق عملية", a: "يحيى الغوثاني", p: 199 }
      ]
    },
    {
      t: "كتب مختارة",
      books: [
        { id: "lib-13", t: "كيف عاملهم النبي صلى الله عليه وسلم", a: "", p: 802 },
        { id: "lib-14", t: "رسائل في الأمومة والأنوثة والحياة", a: "تسنيم راجح", p: 229 },
        { id: "lib-15", t: "كُتيب اكتشاف", a: "", p: 114 },
        { id: "lib-16", t: "كُتيب أركان المنهج النبوي", a: "", p: 92 }
      ]
    },
    {
      t: "مودة",
      books: [
        { id: "lib-10", t: "برنامج دورة مودة للمقبلين على الزواج", a: "", p: 30 }
      ]
    },
    {
      t: "كتب الأدعية والأذكار",
      books: [
        { id: "bk-01", t: "كتب الأدعية والأذكار", a: "", p: 1 },
        { id: "bk-02", t: "جوامع من أدعية النبي ﷺ وتعوذاته", a: "", p: 4 },
        { id: "bk-03", t: "ما لا يسع المسلم جهله", a: "", p: 157 },
        { id: "bk-04", t: "يا باغي الدعاء هاك — ١٠٠ دعاء", a: "", p: 56 },
        { id: "bk-08", t: "يا باغي الدعاء هاك — ٢٥٠ دعاء", a: "", p: 54 },
        { id: "bk-05", t: "الدعاء الشامل من القرآن والسنة", a: "", p: 8 },
        { id: "bk-06", t: "شمائل النبي ﷺ", a: "", p: 37 },
        { id: "bk-07", t: "من جوامع دعاء النبي ﷺ — بطاقة", a: "", p: 50 },
        { id: "bk-09", t: "خطتك يوم عرفة", a: "", p: 16 },
        { id: "bk-11", t: "بلانر حفظ القرآن الكريم", a: "", p: 7 }
      ]
    }
  ];

  function allBooks() {
    var out = [];
    GROUPS.forEach(function (g) { g.books.forEach(function (b) { out.push(b); }); });
    return out;
  }
  function findBook(id) {
    var r = null;
    allBooks().forEach(function (b) { if (b.id === id) r = b; });
    return r;
  }
  function libKey(id) { return "anis-book-" + id; }
  function isApp() { return !!(window.Android && Android.bookDownload); }
  function saved(id) {
    try { return isApp() && Android.bookSaved(id); } catch (e) { return false; }
  }

  function libraryView() {
    var wrap = el("div", "view");
    var h = el("div", "hdr");
    var b = el("button", "back", "‹");
    b.onclick = function () { location.hash = ""; };
    h.appendChild(b);
    var t = el("div", "hdr-t");
    t.appendChild(el("div", "hdr-h", "المكتبة الإسلامية"));
    t.appendChild(el("div", "hdr-s", "الكتب تتحمّل مرة واحدة وتفضل على جهازك"));
    h.appendChild(t);
    wrap.appendChild(h);

    wrap.appendChild(el("div", "intro", "دوس على أي كتاب ينزّل مرة واحدة ويُحفظ على جهازك، وبعد كده يفتح من غير نت خالص. الحجم الكلي للكتب حوالي ٨٠ ميجا لو نزّلتهم كلهم."));

    if (isApp()) {
      var done = allBooks().filter(function (bk) { return saved(bk.id); }).length;
      var allBtn = el("button", "btn widebtn", "نزّل كل الكتب (" + done + "/" + allBooks().length + " محمّل)");
      allBtn.onclick = function () { downloadAll(allBtn); };
      wrap.appendChild(allBtn);
    }

    GROUPS.forEach(function (g) {
      wrap.appendChild(el("div", "grp-h", g.t));
      var list = el("div", "blist");
      g.books.forEach(function (bk, i) {
        var c = el("a", "bitem");
        c.href = "#book-" + bk.id;
        c.appendChild(el("div", "bnum", (i + 1) + ""));
        var tx = el("div", "btx");
        tx.appendChild(el("div", "bt", bk.t));
        var sub = (bk.a ? bk.a + " · " : "") + bk.p + " صفحة";
        tx.appendChild(el("div", "bd", sub));
        c.appendChild(tx);
        var st = el("div", "bstate", saved(bk.id) ? "✓" : "↓");
        st.className = "bstate" + (saved(bk.id) ? " on" : "");
        c.appendChild(st);
        list.appendChild(c);
      });
      wrap.appendChild(list);
    });
    return wrap;
  }

  function downloadAll(btn) {
    var todo = allBooks().filter(function (b) { return !saved(b.id); });
    if (!todo.length) {
      window.anisToast ? window.anisToast("كل الكتب محمّلة") : alert("كل الكتب محمّلة");
      return;
    }
    var i = 0;
    btn.disabled = true;
    function next() {
      if (i >= todo.length) {
        btn.textContent = "كل الكتب اتحمّلت ✓";
        btn.disabled = false;
        return;
      }
      var bk = todo[i];
      btn.textContent = "بينزّل: " + bk.t.slice(0, 28) + " (" + (i + 1) + "/" + todo.length + ")";
      window.onBookProgress = function () {};
      window.onBookDone = function (id, ok) {
        i++;
        setTimeout(next, 150);
      };
      try { Android.bookDownload(bk.id, BASE + "/books/" + bk.id + ".pdf"); } catch (e) { i++; setTimeout(next, 150); }
    }
    next();
  }

  function ensurePdfJs(cb) {
    if (window.__anisPdfReady) { cb(); return; }
    if (window.__anisPdfQueue) { window.__anisPdfQueue.push(cb); return; }
    window.__anisPdfQueue = [cb];
    function load(src, done) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = done;
      s.onerror = done;
      document.body.appendChild(s);
    }
    load("vendor/pdf.worker.min.js", function () {
      load("vendor/pdf.min.js", function () {
        try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdf.worker.min.js"; } catch (e) {}
        window.__anisPdfReady = true;
        var q = window.__anisPdfQueue;
        window.__anisPdfQueue = null;
        for (var i = 0; i < q.length; i++) { q[i](); }
      });
    });
  }

  function bookView(id) {
    var bk = findBook(id);
    var wrap = el("div", "view");
    var h = el("div", "hdr");
    var b = el("button", "back", "‹");
    b.onclick = function () { location.hash = "library"; };
    h.appendChild(b);
    var t = el("div", "hdr-t");
    t.appendChild(el("div", "hdr-h", bk ? bk.t : "كتاب"));
    var st = el("div", "hdr-s", "");
    t.appendChild(st);
    h.appendChild(t);
    wrap.appendChild(h);

    var stage = el("div", "rstage");
    var cv = document.createElement("canvas");
    cv.className = "rcv";
    stage.appendChild(cv);
    wrap.appendChild(stage);

    var pbar = el("div", "dlbar");
    var pfill = el("div", "dlfill");
    pbar.appendChild(pfill);
    pbar.style.display = "none";
    wrap.appendChild(pbar);

    var msg = el("div", "dlmsg", "");
    wrap.appendChild(msg);

    var nav = el("div", "rnav");
    var prev = el("button", "btn ghost", "السابق");
    var info = el("div", "rinfo", "");
    var next = el("button", "btn ghost", "التالي");
    nav.appendChild(next);
    nav.appendChild(info);
    nav.appendChild(prev);
    nav.style.display = "none";
    wrap.appendChild(nav);

    var jump = el("button", "btn ghost widebtn", "الفهرس — اختار صفحة");
    jump.style.display = "none";
    wrap.appendChild(jump);

    var idx = el("div", "pgrid");
    idx.style.display = "none";
    wrap.appendChild(idx);

    var pdf = null, pages = 0, page = 1, rendering = false, pending = null;

    function renderPage(n) {
      if (!pdf) return;
      if (rendering) { pending = n; return; }
      rendering = true;
      page = Math.max(1, Math.min(pages, n));
      pdf.getPage(page).then(function (p) {
        var vp = p.getViewport({ scale: 1 });
        var maxW = Math.min(window.innerWidth - 20, 1100);
        var v = p.getViewport({ scale: maxW / vp.width });
        cv.width = Math.floor(v.width);
        cv.height = Math.floor(v.height);
        var ctx = cv.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, cv.width, cv.height);
        p.render({ canvasContext: ctx, viewport: v }).promise.then(function () {
          rendering = false;
          info.textContent = "صفحة " + page + " من " + pages;
          try { localStorage.setItem(libKey(id), String(page)); } catch (e) {}
          if (pending != null) { var q = pending; pending = null; renderPage(q); }
        }).catch(function () { rendering = false; });
      }).catch(function () {
        rendering = false;
        msg.textContent = "تعذّر عرض الصفحة";
      });
    }

    function showReader() {
      nav.style.display = "flex";
      jump.style.display = "block";
      pbar.style.display = "none";
      msg.textContent = "";
      st.textContent = bk && bk.a ? bk.a : "";
    }

    function startPdf(bytes) {
      ensurePdfJs(function () {
        window.pdfjsLib.getDocument({ data: bytes }).promise.then(function (doc) {
          pdf = doc;
          pages = doc.numPages;
          var last = 1;
          try { last = parseInt(localStorage.getItem(libKey(id)) || "1", 10) || 1; } catch (e) {}
          showReader();
          renderPage(Math.min(last, pages));
        }).catch(function () {
          msg.textContent = "الملف اتحمّل بس مش قادر أفتحه. جرّب تنزّله تاني.";
        });
      });
    }

    function loadSaved() {
      st.textContent = "جارٍ الفتح…";
      try {
        var size = Android.bookSavedSize(id);
        var CH = 384 * 1024, parts = [], total = 0, off = 0;
        while (off < size) {
          var b64 = Android.bookSavedChunk(id, off, Math.min(CH, size - off));
          if (!b64) { break; }
          var bin = atob(b64), arr = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) { arr[i] = bin.charCodeAt(i); }
          parts.push(arr);
          total += arr.length;
          off += CH;
        }
        var all = new Uint8Array(total), pos = 0;
        for (var k = 0; k < parts.length; k++) { all.set(parts[k], pos); pos += parts[k].length; }
        startPdf(all);
      } catch (e) {
        msg.textContent = "مش قادر أقرا الملف المحفوظ. جرّب تنزّله تاني.";
      }
    }

    function loadWeb() {
      st.textContent = "جارٍ التحميل…";
      var x = new XMLHttpRequest();
      x.open("GET", "books/" + id + ".pdf", true);
      x.responseType = "arraybuffer";
      x.onload = function () {
        if (x.status === 200 || x.status === 0) { startPdf(new Uint8Array(x.response)); }
        else { msg.textContent = "مش قادر أجيب الكتاب (" + x.status + ")"; }
      };
      x.onerror = function () { msg.textContent = "مش قادر أجيب الكتاب — اتأكد من النت"; };
      x.send();
    }

    function download() {
      st.textContent = "جارٍ تحميل الكتاب…";
      pbar.style.display = "block";
      pfill.style.width = "0%";
      msg.textContent = "بيتحمّل مرة واحدة وبعد كده يفتح من غير نت.";
      window.onBookProgress = function (bid, pct) {
        if (bid !== id) return;
        pfill.style.width = (pct < 0 ? 40 : pct) + "%";
        st.textContent = pct < 0 ? "جارٍ التحميل…" : "جارٍ التحميل… " + pct + "%";
      };
      window.onBookDone = function (bid, ok, why) {
        if (bid !== id) return;
        if (ok) {
          msg.textContent = "";
          loadSaved();
        } else {
          pbar.style.display = "none";
          st.textContent = "التحميل ما كمّلش";
          msg.textContent = "";
          var m = el("div", "dlmsg", why === "net" ? "النت قطع أو مش متاح. وصّل النت وجرّب تاني." : "حصلت مشكلة في التحميل (" + why + "). جرّب تاني.");
          wrap.insertBefore(m, pbar.nextSibling);
          var again = el("button", "btn widebtn", "جرّب تاني");
          again.onclick = function () { m.remove(); again.remove(); download(); };
          wrap.insertBefore(again, pbar.nextSibling);
        }
      };
      try {
        Android.bookDownload(id, BASE + "/books/" + id + ".pdf");
      } catch (e) {
        msg.textContent = "مش قادر أبدأ التحميل";
      }
    }

    prev.onclick = function () { if (page > 1) renderPage(page - 1); };
    next.onclick = function () { if (page < pages) renderPage(page + 1); };
    jump.onclick = function () {
      if (idx.style.display === "none") {
        idx.style.display = "grid";
        if (!idx.childNodes.length) {
          for (var i = 1; i <= pages; i++) {
            (function (n) {
              var b2 = el("button", "pnum", String(n));
              b2.onclick = function () { idx.style.display = "none"; renderPage(n); window.scrollTo(0, 0); };
              idx.appendChild(b2);
            })(i);
          }
        }
      } else {
        idx.style.display = "none";
      }
    };

    var sx = 0, sy = 0;
    stage.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      var dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) { if (page < pages) renderPage(page + 1); }
        else { if (page > 1) renderPage(page - 1); }
      }
    }, { passive: true });

    if (isApp()) {
      if (saved(id)) { loadSaved(); } else { download(); }
    } else {
      loadWeb();
    }

    return wrap;
  }

  window.libraryView = libraryView;
  window.bookView = bookView;
})();
