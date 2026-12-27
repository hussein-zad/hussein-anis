/* أنيس — الأذكار: شاشة كاملة + شاشة لكل قسم (صباح / مساء / نوم / بعد الصلاة / رقية)
   العدّاد في مكانه (مفيش رجوع لفوق) + صوت لكل ذكر + تشغيل القسم ورا بعض */
(function () {

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function key(g, i) { return "anis-adhkar-" + g + "-" + i; }
  function readCount(g, i) {
    try { return parseInt(localStorage.getItem(key(g, i)) || "0", 10) || 0; } catch (e) { return 0; }
  }
  function audioMap() { return window.ANIS_ADHKAR_AUDIO || {}; }

  /* تقدّم قسم: كام ذكر خلص من كام */
  function progress(gi) {
    var D = window.DATA.adhkar, g = D.groups[gi];
    var done = 0;
    g.items.forEach(function (it, ii) { if (readCount(gi, ii) >= it.n) done++; });
    return { done: done, total: g.items.length, pct: g.items.length ? Math.round(done / g.items.length * 100) : 0 };
  }
  window.adhkarProgress = progress;

  /* يبني كارت ذكر واحد */
  function buildCard(g, gi, it, ii, gAudio) {
    var card = el("div", "acard2");
    card.id = "adh-" + gi + "-" + ii;

    var top = el("div", "a2top");
    top.appendChild(el("div", "a2t", it.t));
    var cnt = el("div", "a2n", "× " + it.n);
    top.appendChild(cnt);
    card.appendChild(top);

    var body = el("div", "a2body");
    String(it.body || "").split("\n").forEach(function (line, k) {
      if (k > 0) body.appendChild(document.createElement("br"));
      body.appendChild(document.createTextNode(line));
    });
    card.appendChild(body);
    if (it.src) card.appendChild(el("div", "a2src", it.src));

    var foot = el("div", "a2foot");
    var btn = el("button", "a2btn", "قريت");
    var done = readCount(gi, ii);

    function paint() {
      if (done >= it.n) {
        card.classList.add("done");
        btn.textContent = "✓ تم";
        btn.classList.add("ok");
      } else {
        card.classList.remove("done");
        btn.textContent = "قريت" + (it.n > 1 ? " (" + done + "/" + it.n + ")" : "");
        btn.classList.remove("ok");
      }
    }
    btn.onclick = function (ev) {
      if (ev) { ev.preventDefault(); ev.stopPropagation(); }
      done = Math.min(it.n, done + 1);
      try { localStorage.setItem(key(gi, ii), String(done)); } catch (e) {}
      paint();
      if (window.ISL && window.ISL.helpers && done >= it.n) window.ISL.helpers.toast("تم ✓");
      var pr = document.getElementById("grp-progress");
      if (pr) { var p = progress(gi); pr.textContent = p.done + " / " + p.total; }
      return false;
    };
    paint();
    foot.appendChild(btn);

    var aurl = audioMap()[gi + "-" + ii];
    if (aurl && window.ISL) {
      var myIdx = gAudio.length;
      gAudio.push({ url: aurl, title: it.t || (g.t + " " + (ii + 1)) });
      var pb = el("button", "a2play", "▶");
      pb.onclick = function (ev) {
        if (ev) { ev.preventDefault(); ev.stopPropagation(); }
        ISL.audio.toggle(aurl, it.t || g.t, gAudio, myIdx);
        return false;
      };
      ISL.audio.on(function (st) {
        var on = st.cur && st.cur.url === aurl && st.playing;
        pb.textContent = on ? "⏸" : "▶";
        if (on) pb.classList.add("on"); else pb.classList.remove("on");
      });
      foot.appendChild(pb);
    }
    card.appendChild(foot);
    return card;
  }

  /* يبني قسم كامل جوه wrap */
  function buildGroup(wrap, gi, opts) {
    var D = window.DATA.adhkar, g = D.groups[gi];
    var gAudio = [];
    var list = el("div", "alist");

    g.items.forEach(function (it, ii) { list.appendChild(buildCard(g, gi, it, ii, gAudio)); });

    var bar = el("div", "grp-bar");
    var pr = progress(gi);
    var label = el("div", "grp-prog");
    label.id = "grp-progress";
    label.textContent = pr.done + " / " + pr.total;
    bar.appendChild(label);

    if (gAudio.length > 1 && window.ISL) {
      var all = el("button", "btn ghost sm", "▶ اسمع القسم كله");
      all.onclick = function () { ISL.audio.playList(gAudio, 0); };
      bar.appendChild(all);
    }
    if (!opts || !opts.noReset) {
      var reset = el("button", "btn ghost sm", "ابدأ من جديد");
      reset.onclick = function () {
        try { g.items.forEach(function (it, ii) { localStorage.removeItem(key(gi, ii)); }); } catch (e) {}
        if (window.ISL) ISL.helpers.toast("اتصفّر القسم");
        location.reload();
      };
      bar.appendChild(reset);
    }
    wrap.appendChild(bar);
    wrap.appendChild(list);
    return { audio: gAudio, progress: pr };
  }

  function header(title, sub, backHash) {
    var h = el("div", "hdr");
    var b = el("button", "back", "‹");
    b.onclick = function () { location.hash = backHash || ""; };
    h.appendChild(b);
    var t = el("div", "hdr-t");
    t.appendChild(el("div", "hdr-h", title));
    if (sub) t.appendChild(el("div", "hdr-s", sub));
    h.appendChild(t);
    return h;
  }

  /* شاشة الأذكار الكاملة */
  window.adhkarView = function () {
    var D = window.DATA.adhkar;
    var wrap = el("div", "view");
    wrap.appendChild(header(D.title, "دوس «قريت» على كل ذكر"));
    wrap.appendChild(el("div", "intro", D.intro));

    /* روابط سريعة للأقسام */
    var chips = el("div", "adhkar-jump");
    D.groups.forEach(function (g, gi) {
      var c = el("button", "adhkar-jump-b", g.t);
      c.onclick = function () { location.hash = "adhkar-g" + gi; };
      chips.appendChild(c);
    });
    wrap.appendChild(chips);

    D.groups.forEach(function (g, gi) {
      var head = el("div", "grp-h", g.t);
      head.onclick = function () { location.hash = "adhkar-g" + gi; };
      wrap.appendChild(head);
      if (g.note) wrap.appendChild(el("div", "grp-n", g.note));
      buildGroup(wrap, gi, { noReset: true });
    });

    var reset = el("button", "btn ghost widebtn", "ابدأ من جديد (كل الأقسام)");
    reset.onclick = function () {
      try {
        D.groups.forEach(function (g, gi) {
          g.items.forEach(function (it, ii) { localStorage.removeItem(key(gi, ii)); });
        });
      } catch (e) {}
      location.hash = "adhkar";
      setTimeout(function () { location.reload(); }, 30);
    };
    wrap.appendChild(reset);
    return wrap;
  };

  /* شاشة قسم واحد */
  window.adhkarGroupView = function (gi) {
    var D = window.DATA.adhkar, g = D.groups[gi];
    var wrap = el("div", "view");
    if (!g) { wrap.appendChild(el("div", "intro", "القسم مش موجود")); return wrap; }
    wrap.appendChild(header(g.t, "دوس «قريت» على كل ذكر، والعدّاد في مكانه", "adhkar"));
    if (g.note) wrap.appendChild(el("div", "grp-n", g.note));
    buildGroup(wrap, gi);
    return wrap;
  };
})();
