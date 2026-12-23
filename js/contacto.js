/* Sincro Lab · Prerrellenado seguro + protección antibot multicapa (5 capas) */
(function () {
  var form = document.getElementById("form-contacto");
  if (!form) return;

  var lang = (document.documentElement.lang || "es").slice(0, 2).toLowerCase();
  var ALLOWED_TYPES = ["hotel", "hotel-boutique", "camping", "glamping", "gestor-vut", "casa-rural", "otro"];

  var msg = {
    es: {
      tooFast: "Por seguridad, espera unos segundos antes de enviar el formulario.",
      noInteract: "Interactúa con los campos del formulario antes de enviarlo.",
      tooManyLinks: "Por seguridad antispam, no incluyas 3 o más enlaces en el mensaje.",
      tooLong: "El mensaje supera la longitud máxima permitida (3000 caracteres).",
      prefill: function (u, s, p, a, c) {
        return "Hola, he usado la calculadora de precios y me interesa:\n- Unidades: " + u +
          "\n- Servicios: " + s + (p ? " (Pack completo)" : "") +
          "\n- Implementación estimada: " + a +
          "\n- Cuota mensual (sin permanencia): " + c +
          "\n\nMe gustaría ponerlo en marcha.";
      }
    },
    en: {
      tooFast: "For security, please wait a few seconds before submitting the form.",
      noInteract: "Please interact with the form fields before submitting.",
      tooManyLinks: "For anti-spam protection, please do not include 3 or more links in your message.",
      tooLong: "Your message exceeds the maximum allowed length (3,000 characters).",
      prefill: function (u, s, p, a, c) {
        return "Hi, I used the pricing calculator and I'm interested in:\n- Units: " + u +
          "\n- Services: " + s + (p ? " (Full Pack)" : "") +
          "\n- Estimated setup: " + a +
          "\n- Monthly fee (no lock-in): " + c +
          "\n\nI'd like to get started.";
      }
    },
    fr: {
      tooFast: "Par sécurité, veuillez patienter quelques secondes avant d'envoyer le formulaire.",
      noInteract: "Veuillez interagir avec les champs du formulaire avant de l'envoyer.",
      tooManyLinks: "Par mesure antispam, veuillez ne pas inclure 3 liens ou plus dans votre message.",
      tooLong: "Votre message dépasse la longueur maximale autorisée (3 000 caractères).",
      prefill: function (u, s, p, a, c) {
        return "Bonjour, j'ai utilisé votre calculateur de tarifs et je suis intéressé(e) par :\n- Unités : " + u +
          "\n- Services : " + s + (p ? " (Pack complet)" : "") +
          "\n- Mise en place estimée : " + a +
          "\n- Abonnement mensuel (sans engagement) : " + c +
          "\n\nJ'aimerais démarrer rapidement.";
      }
    },
    pt: {
      tooFast: "Por segurança, aguarde alguns segundos antes de enviar o formulário.",
      noInteract: "Interaja com os campos do formulário antes de o enviar.",
      tooManyLinks: "Por proteção antispam, não inclua 3 ou mais ligações na mensagem.",
      tooLong: "A mensagem excede o limite máximo permitido (3000 caracteres).",
      prefill: function (u, s, p, a, c) {
        return "Olá, usei a vossa calculadora de preços e tenho interesse em:\n- Unidades: " + u +
          "\n- Serviços: " + s + (p ? " (Pack completo)" : "") +
          "\n- Implementação estimada: " + a +
          "\n- Mensalidade (sem fidelização): " + c +
          "\n\nGostaria de avançar.";
      }
    }
  };

  var t = msg[lang] || msg.es;

  function cleanParam(val, maxLen) {
    if (!val) return "";
    return String(val).replace(/[\u0000-\u001F\u007F<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLen);
  }

  /* Prerrellenado seguro desde parámetros URL (solo .value, nunca innerHTML) */
  try {
    var p = new URLSearchParams(window.location.search);
    var numRaw = p.get("num");
    var tipoRaw = cleanParam(p.get("tipo"), 30).toLowerCase();
    var unidades = cleanParam(p.get("unidades"), 60);

    if (numRaw) {
      var n = parseInt(numRaw, 10);
      var elAloj = document.getElementById("f-aloj");
      if (elAloj && !isNaN(n) && n >= 1 && n <= 999) elAloj.value = String(n);
    }
    if (tipoRaw && ALLOWED_TYPES.indexOf(tipoRaw) !== -1) {
      var elTipo = document.getElementById("f-tipo");
      if (elTipo) elTipo.value = tipoRaw;
    }
    if (unidades) {
      var elMsg = document.getElementById("f-msg");
      if (elMsg && !elMsg.value) {
        var servicios = cleanParam(p.get("servicios"), 200);
        var alta = cleanParam(p.get("alta"), 80);
        var cuota = cleanParam(p.get("cuota"), 100);
        var isPack = p.get("pack") === "si";
        elMsg.value = t.prefill(unidades, servicios, isPack, alta, cuota);
      }
    }
  } catch (err) {
    /* Ignorar parámetros malformados */
  }

  /* Antibot Capa 3: temporizador mínimo humano (3 segundos) */
  var loadedAt = Date.now();

  /* Antibot Capa 4: señal de interacción humana real antes de activar el endpoint */
  var hasInteracted = false;
  function markHuman() { hasInteracted = true; }
  ["pointermove", "keydown", "touchstart", "focusin"].forEach(function (ev) {
    document.addEventListener(ev, markHuman, { once: true, passive: true });
  });

  var statusEl = document.getElementById("f-status");
  function showStatus(text) {
    if (statusEl) {
      statusEl.textContent = text;
      statusEl.hidden = !text;
    }
  }

  form.addEventListener("submit", function (e) {
    showStatus("");

    /* Capa 1 y 2: doble honeypot (_honey nativo + company_fax señuelo) -> bloqueo silencioso */
    var hp1 = form.querySelector('input[name="_honey"]');
    var hp2 = form.querySelector('input[name="company_fax"]');
    if ((hp1 && hp1.value.trim() !== "") || (hp2 && hp2.value.trim() !== "")) {
      e.preventDefault();
      return;
    }

    /* Capa 3: tiempo mínimo >= 3000 ms desde la carga */
    if (Date.now() - loadedAt < 3000) {
      e.preventDefault();
      showStatus(t.tooFast);
      return;
    }

    /* Capa 4: interacción real + aplicación dinámica del action */
    if (!hasInteracted) {
      e.preventDefault();
      showStatus(t.noInteract);
      return;
    }

    /* Capa 5: filtro antispam de URLs múltiples y longitud en el mensaje */
    var elMsg = document.getElementById("f-msg");
    if (elMsg) {
      var val = elMsg.value || "";
      if (val.length > 3000) {
        e.preventDefault();
        showStatus(t.tooLong);
        return;
      }
      var links = val.match(/(https?:\/\/|www\.)/gi);
      if (links && links.length >= 3) {
        e.preventDefault();
        showStatus(t.tooManyLinks);
        return;
      }
    }

    var endpoint = form.getAttribute("data-action");
    if (!endpoint || !/^https:\/\/formsubmit\.co\//.test(endpoint)) {
      e.preventDefault();
      return;
    }
    form.setAttribute("action", endpoint);
  });
})();
