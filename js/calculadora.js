/* Sincro Lab · Calculadora interactiva de precios (ES/EN/FR/PT) */
(function () {
  var tiersWrap = document.getElementById("sl-calc-tiers");
  if (!tiersWrap) return;

  var lang = (document.documentElement.lang || "es").slice(0, 2).toLowerCase();
  var ALLOWED_TYPES = ["hotel", "hotel-boutique", "camping", "glamping", "gestor-vut", "casa-rural", "otro"];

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
      ctaCustom: "Pedir presupuesto a medida",
      ctaDefault: "Contactar ya con estos datos",
      contactUrl: "/contacto/"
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
      ctaCustom: "Request a tailored quote",
      ctaDefault: "Contact us with this setup",
      contactUrl: "/en/contact/"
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
      ctaCustom: "Demander un devis sur mesure",
      ctaDefault: "Nous contacter avec cette estimation",
      contactUrl: "/fr/contact/"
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
      ctaCustom: "Pedir orçamento à medida",
      ctaDefault: "Contactar já com estes dados",
      contactUrl: "/pt/contacto/"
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

  var rawTipo = (new URLSearchParams(window.location.search).get("tipo") || "").trim().toLowerCase();
  var safeTipo = ALLOWED_TYPES.indexOf(rawTipo) !== -1 ? rawTipo : "";

  function update() {
    if (se.checked && !w.checked) {
      w.checked = true;
    }

    var fee = Number(sel.dataset.fee) || 0;
    var custom = fee === 0;
    var impl = 0;
    var m = 0;
    var save = "";
    var sv = [];

    if (cm.checked) { impl += 190; m += custom ? 0 : fee; sv.push(t.cm); }
    if (w.checked) { impl += 490; sv.push(t.web); }
    if (se.checked) { m += 400; sv.push(t.seo); }

    if (sv.length === 3) {
      impl = 590;
      if (!custom) m -= 49;
      save = t.save(custom);
    }

    var it = impl ? t.from(impl) : t.zero;
    var mt = t.month(m);
    if (custom && cm.checked) {
      it = t.customImpl;
      mt = t.customMonth;
    }

    elImpl.textContent = it;
    elMonth.textContent = mt;
    elSave.textContent = save;
    elCta.textContent = custom ? t.ctaCustom : t.ctaDefault;

    var params = new URLSearchParams({
      unidades: (sel.dataset.label || "").slice(0, 60),
      num: String(sel.dataset.units || ""),
      servicios: (sv.join(", ") || t.none).slice(0, 200),
      alta: it.slice(0, 80),
      cuota: mt.slice(0, 100),
      pack: sv.length === 3 ? "si" : "no"
    });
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

  update();
})();
