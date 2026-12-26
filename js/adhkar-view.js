/* أنيس — شاشة الأذكار (كروت رأسية بعدّاد، من غير أي رجوع لفوق) */
(function () {
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function key(g, i) { return "anis-adhkar-" + g + "-" + i; }

  window.adhkarView = function () {
    var D = window.DATA.adhkar;
    var wrap = el("div", "view");
    var h = el("div", "hdr");
    var b = el("button", "back", "‹");
    b.onclick = function () { location.hash = ""; };
    h.appendChild(b);
    var t = el("div", "hdr-t");
    t.appendChild(el("div", "hdr-h", D.title));
    t.appendChild(el("div", "hdr-s", "دوس «قريت» على كل ذكر"));
    h.appendChild(t);
    wrap.appendChild(h);
    wrap.appendChild(el("div", "intro", D.intro));

    D.groups.forEach(function (g, gi) {
      wrap.appendChild(el("div", "grp-h", g.t));
      if (g.note) wrap.appendChild(el("div", "grp-n", g.note));

      var list = el("div", "alist");
      g.items.forEach(function (it, ii) {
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

        var btn = el("button", "a2btn", "قريت");
        var done = 0;
        try { done = parseInt(localStorage.getItem(key(gi, ii)) || "0", 10) || 0; } catch (e) {}

        function paint() {
          if (done >= it.n) {
            card.classList.add("done");
            btn.textContent = "✓ تم";
            btn.classList.add("ok");
            cnt.textContent = "× " + it.n;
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
          return false;
        };
        paint();
        card.appendChild(btn);
        list.appendChild(card);
      });
      wrap.appendChild(list);
    });

    var reset = el("button", "btn ghost widebtn", "ابدأ من جديد");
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
})();
