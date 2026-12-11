/* J J Agency — site behaviour (no libraries) */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }

  /* ---------------- Gujarati text ---------------- */
  var GU = {
    welcome: "J J એજન્સીમાં આપનું સ્વાગત છે",
    tagline: "મેનપાવર સપ્લાય અને ફેસિલિટી સેવાઓ",
    nav_about: "અમારા વિશે", nav_services: "સેવાઓ", nav_insights: "એક નજરે", nav_coverage: "કાર્યક્ષેત્ર", nav_contact: "સંપર્ક",
    call: "કૉલ કરો",
    hero_badge: "અમદાવાદ · સમગ્ર ગુજરાતમાં સેવા",
    hero_title: "સંપૂર્ણ મેનપાવર સપ્લાય સોલ્યુશન્સ",
    hero_lead: "સમગ્ર ગુજરાતમાં સરકારી, અર્ધ-સરકારી, ખાનગી અને ઔદ્યોગિક ક્ષેત્રો માટે વિશ્વસનીય માનવબળ.",
    cta_request: "માનવબળની માંગ કરો", cta_services: "સેવાઓ જુઓ",
    chip_gov: "સરકારી", chip_office: "ઓફિસ", chip_house: "હાઉસકીપિંગ", chip_ind: "ઔદ્યોગિક", chip_contract: "કોન્ટ્રાક્ટ સ્ટાફિંગ",
    partner: "આપનો વિશ્વસનીય મેનપાવર ભાગીદાર",
    stat_sectors: "સેવા ક્ષેત્રો", stat_roles: "જોબ રોલ્સ", stat_cities: "શહેરો અને જિલ્લા", stat_levels: "કૌશલ્ય સ્તર",
    wa_chat: "WhatsApp પર વાત કરો",
    since_badge_title: "પ્રોપ્રાઇટરશિપ", since_badge_text: "GST, EPF અને ESIC રજિસ્ટર્ડ",
    lbl_epf: "EPF કોડ નંબર", lbl_esic: "ESIC કોડ નંબર",
    about_eyebrow: "J J એજન્સી વિશે",
    about_title: "ગુજરાતમાં આપનો વિશ્વસનીય મેનપાવર ભાગીદાર",
    about_p1: "J J એજન્સી અમદાવાદ, ગુજરાત સ્થિત મેનપાવર સપ્લાય અને સ્ટાફિંગ સેવા પ્રદાતા છે. અમે સરકારી સંસ્થાઓ, નગરપાલિકાઓ, ખાનગી કંપનીઓ અને ઔદ્યોગિક એકમોને વિશ્વસનીય માનવબળ પૂરું પાડીએ છીએ.",
    about_p2: "ડેટા એન્ટ્રી ઓપરેટર અને ઓફિસ સ્ટાફથી લઈને હાઉસકીપિંગ ટીમ અને ફેક્ટરી કામદારો સુધી, અમે કુશળ, અર્ધ-કુશળ અને બિનકુશળ માનવબળ પૂરું પાડીએ છીએ અને કાયદાકીય પાલનમાં પણ સહાય કરીએ છીએ.",
    proprietor: "પ્રોપ્રાઇટર, J J એજન્સી",
    svc_eyebrow: "અમે શું કરીએ છીએ", svc_title: "અમારી મુખ્ય સેવાઓ",
    svc_sub: "ચાર સેવા ક્ષેત્રો, તેત્રીસ જોબ રોલ્સ, એક વિશ્વસનીય ભાગીદાર.",
    svc1: "સરકારી અને મ્યુનિસિપલ માનવબળ", svc2: "ઓફિસ અને વહીવટી સ્ટાફ", svc3: "હાઉસકીપિંગ અને સફાઈ", svc4: "ઔદ્યોગિક માનવબળ સપ્લાય",
    extra1_t: "ફેસિલિટી સપોર્ટ સેવાઓ", extra1_d: "ઓફિસ, કેમ્પસ અને ઇમારતોના રોજિંદા સંચાલન માટે સહાયક સ્ટાફ.",
    extra2_t: "કોન્ટ્રાક્ટ સ્ટાફિંગ", extra2_d: "પ્રોજેક્ટ, સીઝન અને ટેન્ડરની જરૂરિયાત મુજબ કોન્ટ્રાક્ટ પર માનવબળ.",
    ins_eyebrow: "એક નજરે", ins_title: "આંકડામાં J J એજન્સી",
    stat_sectors_long: "સેવા ક્ષેત્રો", stat_roles_long: "અમે પૂરા પાડતા જોબ રોલ્સ", stat_cities_long: "સેવા આપતા શહેરો અને જિલ્લા", stat_promises: "સેવાના વચનો",
    chart_title: "ક્ષેત્ર મુજબ જોબ રોલ્સ", chart_sub: "અમારા 33 રોલ્સમાં દરેક ક્ષેત્રનો હિસ્સો જોવા માટે ક્ષેત્ર પર ટેપ કરો.",
    view_pie: "પાઇ", view_bar: "બાર", total_roles: "કુલ રોલ્સ",
    why_eyebrow: "અમને શા માટે પસંદ કરો", why_title: "J J એજન્સી શા માટે?",
    why1: "વ્યાવસાયિક મેનપાવર વ્યવસ્થાપન", why2: "કુશળ, અર્ધ-કુશળ અને બિનકુશળ માનવબળ", why3: "સરકારી ટેન્ડર સેવા સહાય",
    why4: "સમયસર માનવબળની ફાળવણી", why5: "પારદર્શક અને વિશ્વસનીય સેવા", why6: "કાયદાકીય પાલન (કમ્પ્લાયન્સ) સહાય",
    proc_title: "અમારી કાર્યપદ્ધતિ",
    proc1: "તમારી જરૂરિયાત જણાવો", proc1d: "જરૂરી રોલ્સ, સ્ટાફની સંખ્યા, સ્થળ અને સમયગાળો જણાવો.",
    proc2: "પસંદગી અને ચકાસણી", proc2d: "દરેક રોલ માટે યોગ્ય ઉમેદવારોની પસંદગી.",
    proc3: "સ્થળ પર ફાળવણી", proc3d: "નક્કી કરેલી તારીખે સ્ટાફ આપના સ્થળે હાજર.",
    proc4: "સતત સહાય", proc4d: "દેખરેખ, બદલી અને કમ્પ્લાયન્સ સહાય.",
    cov_eyebrow: "અમારું સેવા ક્ષેત્ર", cov_title: "સમગ્ર ગુજરાત",
    cov_p: "આ શહેરો અને જિલ્લાઓ સહિત સમગ્ર ગુજરાતમાં સેવા ઉપલબ્ધ છે; અન્ય જિલ્લાઓમાં પણ માંગ મુજબ.",
    hq: "મુખ્ય ઓફિસ", more_districts: "+ અન્ય જિલ્લાઓ",
    contact_eyebrow: "સંપર્ક કરો", contact_title: "માનવબળ જોઈએ છે? વાત કરીએ.",
    lbl_phone: "મોબાઇલ", lbl_email: "ઇમેઇલ", lbl_addr: "ઓફિસ", lbl_prop: "પ્રોપ્રાઇટર",
    form_title: "પૂછપરછ મોકલો", form_note: "આપની પૂછપરછ WhatsApp માં ખુલશે, J J એજન્સીને મોકલવા તૈયાર.",
    f_name: "તમારું નામ", f_org: "કંપની / વિભાગ", f_phone: "ફોન", f_count: "જરૂરી સ્ટાફ", f_service: "સેવા",
    f_city: "શહેર / જિલ્લો", f_msg: "સંદેશ", f_send: "WhatsApp પર મોકલો", f_err: "કૃપા કરીને તમારું નામ અને ફોન નંબર લખો.",
    rights: "સર્વાધિકાર સુરક્ષિત."
  };
  var SECTORS_GU = ["સરકારી અને મ્યુનિસિપલ", "ઓફિસ અને વહીવટી", "હાઉસકીપિંગ અને સફાઈ", "ઔદ્યોગિક"];

  var lang = "en";
  var i18nEls = $$("[data-i18n]");
  i18nEls.forEach(function (el) { el.dataset.en = el.textContent.trim(); });

  function setLang(next) {
    lang = next;
    document.documentElement.lang = next === "gu" ? "gu" : "en";
    i18nEls.forEach(function (el) {
      var t = next === "gu" ? (GU[el.dataset.i18n] || el.dataset.en) : el.dataset.en;
      if (el.hasAttribute("data-split")) splitWords(el, t, true);
      else el.textContent = t;
    });
    $$("#langToggle span").forEach(function (s) { s.classList.toggle("is-active", s.dataset.lang === next); });
    store("jj-lang", next);
    buildChart(true);
  }
  $("#langToggle").addEventListener("click", function () { setLang(lang === "en" ? "gu" : "en"); });

  /* ---------------- Hero title word reveal ---------------- */
  function splitWords(el, text, show) {
    el.innerHTML = "";
    text.split(/\s+/).forEach(function (w, i) {
      var outer = document.createElement("span");
      outer.className = "w";
      var inner = document.createElement("span");
      inner.textContent = w;
      inner.style.transitionDelay = (i * 90) + "ms";
      outer.appendChild(inner);
      el.appendChild(outer);
      el.appendChild(document.createTextNode(" "));
    });
    if (show) { el.classList.remove("is-in"); void el.offsetWidth; el.classList.add("is-in"); }
  }
  var heroTitle = $(".hero__title");
  splitWords(heroTitle, heroTitle.dataset.en, false);

  /* ---------------- Welcome screen ---------------- */
  var preloader = $("#preloader");
  var toast = $("#toast");
  document.body.classList.add("is-loading");
  function showToast(msg, ms) {
    toast.textContent = msg;
    toast.classList.add("is-show");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(function () { toast.classList.remove("is-show"); }, ms || 3200);
  }
  function finishIntro() {
    if (finishIntro.done) return;
    finishIntro.done = true;
    preloader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    setTimeout(function () { heroTitle.classList.add("is-in"); }, 150);
    var firstVisit = !store("jj-visited");
    store("jj-visited", "1");
    setTimeout(function () {
      showToast(lang === "gu" ? "👋 નમસ્તે! J J એજન્સીમાં આપનું સ્વાગત છે" : (firstVisit ? "👋 Namaste! Welcome to J J Agency" : "👋 Welcome back to J J Agency"));
    }, 1400);
  }
  window.addEventListener("load", function () { setTimeout(finishIntro, reduceMotion ? 0 : 1500); });
  setTimeout(finishIntro, 4000); // never keep people waiting if photos are slow

  var savedLang = store("jj-lang");
  if (savedLang === "gu") setLang("gu");

  /* ---------------- Nav: scrolled state, progress bar, active link ---------------- */
  var nav = $("#nav"), progress = $("#scrollProgress"), toTop = $("#toTop"), heroBg = $("#heroBg");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle("is-scrolled", y > 30);
    progress.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    toTop.classList.toggle("is-visible", y > window.innerHeight * .8);
    if (!reduceMotion && y < window.innerHeight * 1.2) heroBg.style.transform = "translateY(" + (y * 0.3) + "px) scale(1.08)";
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

  var navLinks = $$(".nav__links a");
  var sectionSpy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id); });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(function (s) { sectionSpy.observe(s); });

  /* Mobile menu */
  var burger = $("#burger"), menu = $("#navLinks");
  function closeMenu() { menu.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () {
    var open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  navLinks.forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("click", function (e) { if (!nav.contains(e.target)) closeMenu(); });

  /* ---------------- Scroll reveal ---------------- */
  $$("[data-reveal]").forEach(function (el) { if (el.dataset.delay) el.style.setProperty("--d", el.dataset.delay + "ms"); });
  var revealer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      revealer.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$("[data-reveal]").forEach(function (el) { revealer.observe(el); });

  /* ---------------- Counting numbers ---------------- */
  function countUp(el) {
    var to = parseFloat(el.dataset.to), dur = reduceMotion ? 0 : 1800, start = null;
    if (!dur) { el.textContent = to; return; }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(to * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counter = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      setTimeout(function () { countUp(e.target); }, 250);
      counter.unobserve(e.target);
    });
  }, { threshold: 0.6 });
  $$(".count").forEach(function (el) { counter.observe(el); });

  /* ---------------- Chart: roles by sector (counted from the service lists) ---------------- */
  var COLORS = ["#d4a63a", "#4f8cff", "#35c2a1", "#e46a6a"];
  var svcCards = $$(".svc");
  var DATA = svcCards.map(function (card, i) {
    return { key: "svc" + (i + 1), value: $$(".roles li", card).length, color: COLORS[i] };
  });
  var TOTAL = DATA.reduce(function (s, d) { return s + d.value; }, 0);
  var donut = $("#donut"), legend = $("#legend"), barView = $("#barView");
  var donutValue = $("#donutValue"), donutLabel = $("#donutLabel");
  var chartShown = false;
  var R = 80, C = 2 * Math.PI * R, GAP = 3;

  function sectorName(i) {
    return lang === "gu" ? SECTORS_GU[i] : $("h3", svcCards[i]).dataset.en.replace(" Supply", "").replace(" Staff", "");
  }

  function buildChart(keepShown) {
    donut.innerHTML = "";
    legend.innerHTML = "";
    barView.innerHTML = "";
    var ns = "http://www.w3.org/2000/svg";
    var bg = document.createElementNS(ns, "circle");
    bg.setAttribute("cx", 110); bg.setAttribute("cy", 110); bg.setAttribute("r", R);
    bg.setAttribute("fill", "none"); bg.setAttribute("stroke", "rgba(255,255,255,.06)"); bg.setAttribute("stroke-width", 26);
    donut.appendChild(bg);

    var bars = document.createElement("div");
    bars.className = "bars";
    var max = Math.max.apply(null, DATA.map(function (d) { return d.value; }));
    var offset = 0;

    DATA.forEach(function (d, i) {
      var len = (d.value / TOTAL) * C;
      var arc = document.createElementNS(ns, "circle");
      arc.setAttribute("class", "seg-arc");
      arc.setAttribute("cx", 110); arc.setAttribute("cy", 110); arc.setAttribute("r", R);
      arc.setAttribute("stroke", d.color);
      arc.setAttribute("stroke-dashoffset", -offset);
      arc.dataset.len = Math.max(len - GAP, 0);
      arc.style.strokeDasharray = (chartShown ? arc.dataset.len : 0) + " " + C;
      arc.dataset.i = i;
      donut.appendChild(arc);
      offset += len;

      var pct = Math.round((d.value / TOTAL) * 100);
      var li = document.createElement("li");
      li.dataset.i = i;
      li.innerHTML = '<i style="background:' + d.color + '"></i><span></span><b>' + d.value + '<small>' + pct + '%</small></b>';
      $("span", li).textContent = sectorName(i);
      legend.appendChild(li);

      var row = document.createElement("div");
      row.className = "bar__row";
      row.dataset.i = i;
      row.innerHTML = '<div class="bar__label"><span></span><b>' + d.value + '</b></div><div class="bar__track"><div class="bar__fill" style="background:linear-gradient(90deg,' + d.color + 'aa,' + d.color + ')"></div></div>';
      $("span", row).textContent = sectorName(i);
      $(".bar__fill", row).dataset.w = (d.value / max) * 100;
      if (chartShown) $(".bar__fill", row).style.width = $(".bar__fill", row).dataset.w + "%";
      bars.appendChild(row);
    });
    barView.appendChild(bars);
    donutLabel.textContent = lang === "gu" ? GU.total_roles : "Total roles";
    donutValue.textContent = TOTAL;

    $$(".seg-arc, .legend li, .bar__row").forEach(function (el) {
      el.addEventListener("mouseenter", function () { highlight(+el.dataset.i); });
      el.addEventListener("mouseleave", function () { highlight(-1); });
      el.addEventListener("click", function () { highlight(+el.dataset.i, true); });
    });
    if (!keepShown) chartShown = false;
  }

  function highlight(i, sticky) {
    if (sticky && highlight.locked === i) { i = -1; }
    if (sticky) highlight.locked = i;
    if (!sticky && highlight.locked !== undefined && highlight.locked !== -1 && i === -1) i = highlight.locked;
    $$(".seg-arc").forEach(function (a) {
      a.classList.toggle("is-dim", i > -1 && +a.dataset.i !== i);
      a.classList.toggle("is-hot", +a.dataset.i === i);
    });
    $$(".legend li").forEach(function (l) { l.classList.toggle("is-hot", +l.dataset.i === i); });
    $$(".bar__row").forEach(function (r) { r.style.opacity = i > -1 && +r.dataset.i !== i ? .4 : 1; });
    if (i > -1) {
      donutValue.textContent = DATA[i].value;
      donutLabel.textContent = sectorName(i);
    } else {
      donutValue.textContent = TOTAL;
      donutLabel.textContent = lang === "gu" ? GU.total_roles : "Total roles";
    }
  }

  function animateChart() {
    chartShown = true;
    $$(".seg-arc").forEach(function (a, i) {
      setTimeout(function () { a.style.strokeDasharray = a.dataset.len + " " + C; }, reduceMotion ? 0 : i * 180);
    });
    $$(".bar__fill").forEach(function (f, i) {
      setTimeout(function () { f.style.width = f.dataset.w + "%"; }, reduceMotion ? 0 : i * 140);
    });
  }

  buildChart(false);
  new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (e) { if (e.isIntersecting) { animateChart(); obs.disconnect(); } });
  }, { threshold: 0.35 }).observe($(".chart-card"));

  $$(".seg button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".seg button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
      var pie = b.dataset.view === "pie";
      $("#pieView").classList.toggle("is-active", pie);
      $("#barView").classList.toggle("is-active", !pie);
      if (!pie) {
        $$(".bar__fill").forEach(function (f) { f.style.width = "0"; });
        requestAnimationFrame(function () { requestAnimationFrame(function () {
          $$(".bar__fill").forEach(function (f, i) { setTimeout(function () { f.style.width = f.dataset.w + "%"; }, i * 120); });
        }); });
      }
    });
  });

  /* ---------------- 3D tilt + light sheen on glass cards (mouse only) ---------------- */
  if (finePointer && !reduceMotion) {
    $$(".tilt").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", x * 100 + "%");
        card.style.setProperty("--my", y * 100 + "%");
        card.style.transform = "perspective(900px) rotateX(" + ((0.5 - y) * 6) + "deg) rotateY(" + ((x - 0.5) * 8) + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });

    /* Magnetic buttons */
    $$(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.18) + "px," + ((e.clientY - r.top - r.height / 2) * 0.25) + "px)";
      });
      btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
    });
  }

  /* ---------------- Gold welcome drops in the hero ---------------- */
  (function drops() {
    var canvas = $("#drops");
    if (!canvas || reduceMotion) return;
    var ctx = canvas.getContext("2d"), parts = [], w, h, dpr, running = true;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(70, w / 18));
      parts = [];
      for (var i = 0; i < n; i++) parts.push(make(true));
    }
    function make(anywhere) {
      return { x: Math.random() * w, y: anywhere ? Math.random() * h : -10, r: Math.random() * 2.2 + .6, s: Math.random() * .6 + .25, drift: (Math.random() - .5) * .3, a: Math.random() * .5 + .2, tw: Math.random() * Math.PI * 2 };
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y += p.s; p.x += p.drift; p.tw += .03;
        if (p.y > h + 10) parts[i] = make(false);
        var alpha = p.a * (0.6 + Math.sin(p.tw) * 0.4);
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, "rgba(241,207,111," + alpha + ")");
        g.addColorStop(1, "rgba(241,207,111,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    size();
    window.addEventListener("resize", size);
    new IntersectionObserver(function (e) {
      var vis = e[0].isIntersecting;
      if (vis && !running) { running = true; requestAnimationFrame(frame); }
      running = vis;
    }).observe(canvas);
    requestAnimationFrame(frame);
  })();

  /* ---------------- Service cards: show 4 roles, the rest behind "show more" ---------------- */
  var SHOW_ROLES = window.matchMedia("(max-width: 640px)").matches ? 3 : 4;
  function moreLabel(btn) {
    var open = btn.closest(".svc").classList.contains("is-open");
    var n = btn.dataset.extra;
    btn.textContent = open ? (lang === "gu" ? "ઓછું બતાવો" : "Show less")
                           : (lang === "gu" ? "+" + n + " વધુ રોલ્સ" : "+" + n + " more roles");
  }
  $$(".svc").forEach(function (card) {
    var items = $$(".roles li", card);
    if (items.length <= SHOW_ROLES + 1) return;
    items.slice(SHOW_ROLES).forEach(function (li) { li.classList.add("is-extra"); });
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "roles-more";
    btn.dataset.extra = items.length - SHOW_ROLES;
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () {
      var open = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      moreLabel(btn);
    });
    $(".svc__body", card).appendChild(btn);
    moreLabel(btn);
  });
  var _setLang = setLang;
  setLang = function (next) { _setLang(next); $$(".roles-more").forEach(moreLabel); };

  /* ---------------- Background videos ----------------
     Loaded only when their section comes near the screen, paused when off screen.
     Skipped for people who ask for less motion or have Data Saver on; the photo shows instead. */
  (function videos() {
    var vids = $$(".bg-video");
    var saveData = navigator.connection && navigator.connection.saveData;
    if (!vids.length || reduceMotion || saveData) return;
    var small = window.matchMedia("(max-width: 720px)").matches;

    function load(v) {
      if (v.dataset.loaded) return;
      v.dataset.loaded = "1";
      v.src = small ? (v.dataset.srcSm || v.dataset.src) : v.dataset.src;
      v.addEventListener("playing", function () { v.classList.add("is-playing"); }, { once: true });
      v.addEventListener("error", function () { v.remove(); }, { once: true });
    }
    function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { load(v); play(v); }
        else if (v.dataset.loaded) v.pause();
      });
    }, { rootMargin: "300px 0px" });

    vids.forEach(function (v) {
      v.muted = true;
      if (v.hasAttribute("data-eager")) load(v);
      io.observe(v);
    });
    document.addEventListener("visibilitychange", function () {
      vids.forEach(function (v) { if (document.hidden) v.pause(); });
    });
  })();

  /* ---------------- Enquiry form → WhatsApp ---------------- */
  var form = $("#enquiry"), err = $("#formError");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ["name", "phone"].forEach(function (n) {
      var bad = !f[n].value.trim();
      f[n].closest(".field").classList.toggle("is-invalid", bad);
      if (bad) ok = false;
    });
    err.hidden = ok;
    if (!ok) return;
    var lines = [
      "Hello J J Agency, I have a manpower enquiry.",
      "Name: " + f.name.value.trim(),
      f.org.value.trim() ? "Company / Department: " + f.org.value.trim() : "",
      "Phone: " + f.phone.value.trim(),
      "Service: " + f.service.value,
      f.count.value ? "Staff needed: " + f.count.value : "",
      f.city.value.trim() ? "City / District: " + f.city.value.trim() : "",
      f.msg.value.trim() ? "Message: " + f.msg.value.trim() : ""
    ].filter(Boolean).join("\n");
    window.open("https://wa.me/919638404285?text=" + encodeURIComponent(lines), "_blank", "noopener");
    showToast(lang === "gu" ? "✅ WhatsApp ખુલી રહ્યું છે…" : "✅ Opening WhatsApp…");
  });

  $("#year").textContent = new Date().getFullYear();
})();
