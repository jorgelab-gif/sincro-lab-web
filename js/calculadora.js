/* Sincro Lab · Calculadora interactiva de precios (ES/EN/FR/PT) · Cuota fija + Cuota híbrida */
(function () {
  var tiersWrap = document.getElementById("sl-calc-tiers");
  if (!tiersWrap) return;

  var lang = (document.documentElement.lang || "es").slice(0, 2).toLowerCase();
  var ALLOWED_TYPES = ["hotel", "hotel-boutique", "camping", "glamping", "gestor-vut", "casa-rural", "otro"];

  /* Valores por defecto = /data/pricing.json (se sobrescriben si el JSON carga bien) */
  var pricing = {
    perBooking: 1.5,
    cmSetup: 190,
    webSetup: 490,
    seoMonthly: 400,
    packSetup: 590,
    packMonthlySaving: 49,
    defaultBookings: 10,
    hybridByFixed: { 39: 19, 79: 39, 129: 69, 229: 119, 529: 249 }
  };

  var i18n = {
    es: {
      cm: "Channel Manager + PMS ligero integrado + reservas directas",
      web: "Web profesional + motor de reservas",
      seo: "SEO local",
      none: "Ninguno",
      from: function (n) { return "Desde " + n + " € + IVA"; },
      zero: "0 €",
      month: function (n) { return n + " €/mes + IVA"; },
      customImpl: "Plan a medida",
      customMonth: "Plan a medida (migración asistida) — pídenos presupuesto",
      save: function (custom) { return "Pack completo aplicado: ahorras 90 € en la implementación" + (custom ? "." : " y 49 €/mes."); },
      saveHybrid: "Pack completo aplicado: ahorras 90 € en la implementación. El precio publicado del Pack (desde 390 €/mes) corresponde a la cuota fija.",
      ctaCustom: "Pedir presupuesto a medida",
      ctaDefault: "Contactar ya con estos datos",
      contactUrl: "/contacto/",
      fixedName: "Cuota fija (0 % comisiones)",
      hybridName: "Cuota híbrida (base reducida + por reserva)",
      dec: ",",
      money: function (s) { return s + " €"; },
      breakdown: function (base, n, fee, total) { return "Base híbrida " + base + " €/mes + " + n + " reservas × " + fee + " € = " + total + " €/mes (antes de otros servicios). Reservas manuales: 0 €."; },
      compare: function (f, h, n) { return "Comparativa con " + n + " reservas de portales/web al mes: cuota fija " + f + " · cuota híbrida " + h + "."; },
      recoHybrid: function (d) { return "Con este volumen te sale más rentable la cuota híbrida: ahorras unos " + d + " al mes."; },
      recoFixed: function (d) { return "Con este volumen te sale más rentable la cuota fija (0 % comisiones): ahorras unos " + d + " al mes frente a la híbrida."; },
      recoEqual: "Con este volumen ambas modalidades cuestan lo mismo.",
      recoNoCm: "La modalidad de cuota se aplica al Channel Manager: márcalo para comparar.",
      recoCustom: "Para más de 50 unidades preparamos un plan a medida."
    },
    en: {
      cm: "Channel Manager + integrated light PMS + direct bookings",
      web: "Professional website + booking engine",
      seo: "Local SEO",
      none: "None",
      from: function (n) { return "From €" + n + " + VAT"; },
      zero: "€0",
      month: function (n) { return "€" + n + "/month + VAT"; },
      customImpl: "Tailored plan",
      customMonth: "Tailored plan (assisted migration) — ask for a quote",
      save: function (custom) { return "Full Pack applied: you save €90 on setup" + (custom ? "." : " and €49/month."); },
      saveHybrid: "Full Pack applied: you save €90 on setup. The published Full Pack price (from €390/month) applies to the fixed fee.",
      ctaCustom: "Request a tailored quote",
      ctaDefault: "Contact us with this setup",
      contactUrl: "/en/contact/",
      fixedName: "Fixed fee (0% commission)",
      hybridName: "Hybrid fee (reduced base + per booking)",
      dec: ".",
      money: function (s) { return "€" + s; },
      breakdown: function (base, n, fee, total) { return "Hybrid base €" + base + "/month + " + n + " bookings × €" + fee + " = €" + total + "/month (before other services). Manual bookings: €0."; },
      compare: function (f, h, n) { return "Comparison with " + n + " OTA/website bookings per month: fixed fee " + f + " · hybrid fee " + h + "."; },
      recoHybrid: function (d) { return "At this volume the hybrid fee works out cheaper: you save about " + d + " per month."; },
      recoFixed: function (d) { return "At this volume the fixed fee (0% commission) works out cheaper: you save about " + d + " per month versus hybrid."; },
      recoEqual: "At this volume both plans cost the same.",
      recoNoCm: "The fee plan applies to the Channel Manager: tick it to compare.",
      recoCustom: "For more than 50 units we prepare a tailored plan."
    },
    fr: {
      cm: "Channel Manager + PMS léger intégré + réservations directes",
      web: "Site web pro + moteur de réservation",
      seo: "SEO local",
      none: "Aucun",
      from: function (n) { return "À partir de " + n + " € HT"; },
      zero: "0 €",
      month: function (n) { return n + " €/mois HT"; },
      customImpl: "Offre sur mesure",
      customMonth: "Offre sur mesure (migration accompagnée) — demandez un devis",
      save: function (custom) { return "Pack complet appliqué : vous économisez 90 € sur la mise en place" + (custom ? "." : " et 49 €/mois."); },
      saveHybrid: "Pack complet appliqué : vous économisez 90 € sur la mise en place. Le tarif publié du Pack complet (à partir de 390 €/mois) correspond à l’abonnement fixe.",
      ctaCustom: "Demander un devis sur mesure",
      ctaDefault: "Nous contacter avec cette estimation",
      contactUrl: "/fr/contact/",
      fixedName: "Abonnement fixe (0 % de commission)",
      hybridName: "Abonnement hybride (base réduite + par réservation)",
      dec: ",",
      money: function (s) { return s + " €"; },
      breakdown: function (base, n, fee, total) { return "Base hybride " + base + " €/mois + " + n + " réservations × " + fee + " € = " + total + " €/mois (avant autres services). Réservations manuelles : 0 €."; },
      compare: function (f, h, n) { return "Comparatif avec " + n + " réservations OTA/site web par mois : abonnement fixe " + f + " · abonnement hybride " + h + "."; },
      recoHybrid: function (d) { return "Avec ce volume, l’abonnement hybride est plus avantageux : vous économisez environ " + d + " par mois."; },
      recoFixed: function (d) { return "Avec ce volume, l’abonnement fixe (0 % de commission) est plus avantageux : vous économisez environ " + d + " par mois par rapport à l’hybride."; },
      recoEqual: "Avec ce volume, les deux formules coûtent pareil.",
      recoNoCm: "La formule d’abonnement s’applique au Channel Manager : cochez-le pour comparer.",
      recoCustom: "Pour plus de 50 unités, nous préparons une offre sur mesure."
    },
    pt: {
      cm: "Channel Manager + PMS ligeiro integrado + reservas diretas",
      web: "Site profissional + motor de reservas",
      seo: "SEO local",
      none: "Nenhum",
      from: function (n) { return "Desde " + n + " € + IVA"; },
      zero: "0 €",
      month: function (n) { return n + " €/mês + IVA"; },
      customImpl: "Plano à medida",
      customMonth: "Plano à medida (migração assistida) — peça orçamento",
      save: function (custom) { return "Pack completo aplicado: poupa 90 € na implementação" + (custom ? "." : " e 49 €/mês."); },
      saveHybrid: "Pack completo aplicado: poupa 90 € na implementação. O preço publicado do Pack completo (desde 390 €/mês) corresponde à quota fixa.",
      ctaCustom: "Pedir orçamento à medida",
      ctaDefault: "Contactar já com estes dados",
      contactUrl: "/pt/contacto/",
      fixedName: "Quota fixa (0 % de comissões)",
      hybridName: "Quota híbrida (base reduzida + por reserva)",
      dec: ",",
      money: function (s) { return s + " €"; },
      breakdown: function (base, n, fee, total) { return "Base híbrida " + base + " €/mês + " + n + " reservas × " + fee + " € = " + total + " €/mês (antes de outros serviços). Reservas manuais: 0 €."; },
      compare: function (f, h, n) { return "Comparação com " + n + " reservas de portais/site por mês: quota fixa " + f + " · quota híbrida " + h + "."; },
      recoHybrid: function (d) { return "Com este volume compensa-te mais a quota híbrida: poupas cerca de " + d + " por mês."; },
      recoFixed: function (d) { return "Com este volume compensa-te mais a quota fixa (0 % de comissões): poupas cerca de " + d + " por mês face à híbrida."; },
      recoEqual: "Com este volume as duas modalidades custam o mesmo.",
      recoNoCm: "A modalidade de quota aplica-se ao Channel Manager: marca-o para comparar.",
      recoCustom: "Para mais de 50 unidades preparamos um plano à medida."
    }
  };

  var t = i18n[lang] || i18n.es;
  var buttons = tiersWrap.querySelectorAll("button");
  if (!buttons.length) return;
  var sel = buttons[0];
  var cm = document.getElementById("sl-cm");
  var w = document.getElementById("sl-web");
  var se = document.getElementById("sl-seo");
  var elImpl = document.getElementById("sl-impl");
  var elMonth = document.getElementById("sl-month");
  var elSave = document.getElementById("sl-save");
  var elCta = document.getElementById("sl-cta");
  if (!cm || !w || !se || !elImpl || !elMonth || !elSave || !elCta) return;

  var modesWrap = document.getElementById("sl-calc-modes");
  var modeButtons = modesWrap ? modesWrap.querySelectorAll("button[data-mode]") : [];
  var mode = "fixed";
  var bookingsInput = document.getElementById("sl-bookings");
  var elBreakdown = document.getElementById("sl-breakdown");
  var elCompare = document.getElementById("sl-compare");
  var elReco = document.getElementById("sl-reco");

  var rawTipo = (new URLSearchParams(window.location.search).get("tipo") || "").trim().toLowerCase();
  var safeTipo = ALLOWED_TYPES.indexOf(rawTipo) !== -1 ? rawTipo : "";

  function fmt(n) {
    var r = Math.round(n * 100) / 100;
    var s = (Math.abs(r - Math.round(r)) < 0.001) ? String(Math.round(r)) : r.toFixed(2);
    return s.replace(".", t.dec);
  }
  function money(n) { return t.money(fmt(n)); }

  function bookings() {
    if (!bookingsInput) return pricing.defaultBookings;
    var n = parseInt(bookingsInput.value, 10);
    if (isNaN(n) || n < 0) return 0;
    return Math.min(n, 10000);
  }

  function hybridBase(btn) {
    var attr = Number(btn.getAttribute("data-hybrid"));
    if (attr > 0) return attr;
    return pricing.hybridByFixed[Number(btn.dataset.fee)] || 0;
  }

  function update() {
    if (se.checked && !w.checked) {
      w.checked = true;
    }

    var fee = Number(sel.dataset.fee) || 0;
    var custom = fee === 0;
    var hybrid = mode === "hybrid";
    var n = bookings();
    var base = hybridBase(sel);
    var impl = 0;
    var sv = [];
    var extras = 0;

    if (cm.checked) { impl += pricing.cmSetup; sv.push(t.cm); }
    if (w.checked) { impl += pricing.webSetup; sv.push(t.web); }
    if (se.checked) { extras += pricing.seoMonthly; sv.push(t.seo); }

    var pack = sv.length === 3;
    if (pack) impl = pricing.packSetup;

    var fixedM = (cm.checked && !custom ? fee : 0) + extras;
    var hybridM = (cm.checked && !custom ? base + n * pricing.perBooking : 0) + extras;
    if (pack && !custom) fixedM -= pricing.packMonthlySaving;

    var m = hybrid ? hybridM : fixedM;

    var it = impl ? t.from(impl) : t.zero;
    var mt = t.month(fmt(m));
    if (custom && cm.checked) {
      it = t.customImpl;
      mt = t.customMonth;
    }

    elImpl.textContent = it;
    elMonth.textContent = mt;
    elSave.textContent = pack ? (hybrid && !custom ? t.saveHybrid : t.save(custom)) : "";
    elCta.textContent = custom ? t.ctaCustom : t.ctaDefault;

    if (elBreakdown) {
      elBreakdown.textContent = (hybrid && cm.checked && !custom)
        ? t.breakdown(fmt(base), n, fmt(pricing.perBooking), fmt(base + n * pricing.perBooking))
        : "";
    }
    if (elCompare || elReco) {
      var cmp = "";
      var reco = "";
      if (!cm.checked) {
        reco = t.recoNoCm;
      } else if (custom) {
        reco = t.recoCustom;
      } else {
        cmp = t.compare(t.month(fmt(fixedM)), t.month(fmt(hybridM)), n);
        var diff = Math.round((fixedM - hybridM) * 100) / 100;
        if (diff > 0) reco = t.recoHybrid(money(diff));
        else if (diff < 0) reco = t.recoFixed(money(-diff));
        else reco = t.recoEqual;
      }
      if (elCompare) elCompare.textContent = cmp;
      if (elReco) elReco.textContent = reco;
    }

    var params = new URLSearchParams({
      unidades: (sel.dataset.label || "").slice(0, 60),
      num: String(sel.dataset.units || ""),
      servicios: (sv.join(", ") || t.none).slice(0, 200),
      alta: it.slice(0, 80),
      cuota: mt.slice(0, 100),
      pack: pack ? "si" : "no",
      modalidad: hybrid ? "hibrida" : "fija"
    });
    if (hybrid && cm.checked && !custom) params.set("reservas", String(n));
    if (safeTipo) params.set("tipo", safeTipo);
    elCta.setAttribute("href", t.contactUrl + "?" + params.toString());
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (other) {
        other.setAttribute("aria-pressed", "false");
        other.classList.add("btn--ghost");
      });
      btn.setAttribute("aria-pressed", "true");
      btn.classList.remove("btn--ghost");
      sel = btn;
      update();
    });
  });

  modeButtons.forEach(function (btn) {
    if (btn.getAttribute("aria-pressed") === "true") mode = btn.getAttribute("data-mode") === "hybrid" ? "hybrid" : "fixed";
    btn.addEventListener("click", function () {
      modeButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", "false");
        other.classList.add("btn--ghost");
      });
      btn.setAttribute("aria-pressed", "true");
      btn.classList.remove("btn--ghost");
      mode = btn.getAttribute("data-mode") === "hybrid" ? "hybrid" : "fixed";
      update();
    });
  });

  if (bookingsInput) {
    bookingsInput.addEventListener("input", update);
    bookingsInput.addEventListener("change", function () {
      bookingsInput.value = String(bookings());
      update();
    });
  }

  cm.addEventListener("change", update);
  w.addEventListener("change", function () {
    if (!w.checked && se.checked) {
      se.checked = false;
    }
    update();
  });
  se.addEventListener("change", function () {
    if (se.checked && !w.checked) {
      w.checked = true;
    }
    update();
  });

  /* Fuente de verdad compartida con agentes: /data/pricing.json */
  if (window.fetch) {
    fetch("/data/pricing.json", { credentials: "omit" }).then(function (res) {
      return res.ok ? res.json() : null;
    }).then(function (data) {
      if (!data || !data.tiers) return;
      var map = {};
      data.tiers.forEach(function (tier) {
        if (!tier.custom && tier.fixed_monthly > 0 && tier.hybrid_base_monthly > 0) {
          map[tier.fixed_monthly] = tier.hybrid_base_monthly;
        }
      });
      pricing.hybridByFixed = map;
      (data.plans || []).forEach(function (p) {
        if (p.id === "hybrid" && p.per_booking_fee && typeof p.per_booking_fee.ota === "number") {
          pricing.perBooking = p.per_booking_fee.ota;
        }
      });
      if (data.setup && data.setup.channel_manager_from > 0) pricing.cmSetup = data.setup.channel_manager_from;
      if (data.website_booking_engine && data.website_booking_engine.setup_from > 0) pricing.webSetup = data.website_booking_engine.setup_from;
      if (data.local_seo && data.local_seo.monthly > 0) pricing.seoMonthly = data.local_seo.monthly;
      if (data.full_pack && data.full_pack.setup_from > 0) pricing.packSetup = data.full_pack.setup_from;
      if (data.full_pack && typeof data.full_pack.monthly_saving === "number") pricing.packMonthlySaving = data.full_pack.monthly_saving;
      buttons.forEach(function (btn) {
        var hb = map[Number(btn.dataset.fee)];
        if (hb) btn.setAttribute("data-hybrid", String(hb));
      });
      update();
    }).catch(function () { /* se usan los valores por defecto */ });
  }

  update();
})();
