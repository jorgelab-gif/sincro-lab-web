/* Sincro Lab · Demo interactiva (ES/EN/FR/PT). Datos de ejemplo, sin registro ni envíos.
   Sin JS inline: todo se enlaza con addEventListener. El DOM se crea con textContent. */
(function () {
  "use strict";
  var root = document.getElementById("demo");
  if (!root) return;

  var lang = (document.documentElement.lang || "es").slice(0, 2).toLowerCase();
  if (["es", "en", "fr", "pt"].indexOf(lang) < 0) lang = "es";
  var LOCALE = { es: "es-ES", en: "en-GB", fr: "fr-FR", pt: "pt-PT" }[lang];

  /* ---------- Traducciones ---------- */
  var T = {
    es: {
      scen: { hotel: "Hotel boutique", camping: "Camping", glamping: "Glamping", apartamentos: "Gestor de apartamentos" },
      scenNames: { hotel: "Hotel Boutique La Alhambra", camping: "Camping Sierra Nevada", glamping: "Glamping Valle del Genil", apartamentos: "Granada Stays · 5 apartamentos" },
      units: {
        hotel: ["Habitación Doble Superior", "Suite Jardín", "Habitación Deluxe con vistas", "Suite Ático", "Habitación Individual"],
        camping: ["Parcela Confort 12", "Parcela Premium 24", "Bungalow Pino", "Bungalow Olivo", "Mobil-home Laguna"],
        glamping: ["Domo Estrella", "Tienda Safari 1", "Tienda Safari 2", "Cabaña del Bosque", "Yurta Luna"],
        apartamentos: ["Apartamento Albaicín", "Loft Realejo", "Estudio Centro", "Apartamento Catedral", "Ático Mirador"]
      },
      unitLabel: { hotel: "Habitación", camping: "Parcela / alojamiento", glamping: "Alojamiento", apartamentos: "Apartamento" },
      tabs: ["Calendario y Channel Manager", "Operación (PMS)", "Motor de reservas", "Canales y resumen"],
      tabsShort: ["Calendario", "Operación", "Motor", "Canales"],
      ch: { booking: "Booking.com", airbnb: "Airbnb", expedia: "Expedia", direct: "Web directa", blocked: "Bloqueado" },
      hintCal: "Prueba esto: haz clic en un precio para cambiar la tarifa, en un hueco libre para bloquear la fecha o en una reserva para ver la ficha del huésped.",
      simulate: "Simular reserva entrante",
      reset: "Reiniciar demo",
      unit: "Unidad",
      free: "Libre",
      blockedShort: "Bloq.",
      syncRate: "Tarifa de {u} el {d}: {p}. Sincronizada al instante con Booking.com, Airbnb, Expedia y tu web directa.",
      syncBlock: "{u} bloqueada el {d}. El bloqueo se ha enviado a todos los canales.",
      syncUnblock: "{u} libre de nuevo el {d}. Disponibilidad reabierta en todos los canales.",
      incoming: "Nueva reserva de {c}: {g}, {u} ({n} noches). Disponibilidad cerrada al instante en el resto de canales: sin overbooking.",
      noSpace: "No queda hueco libre en este escenario. Reinicia la demo para volver a empezar.",
      rateTitle: "Editar tarifa",
      rateFor: "{u} · {d}",
      rateLabel: "Precio por noche (€)",
      save: "Guardar y sincronizar",
      cancel: "Cancelar",
      invalidRate: "Escribe un precio entre 1 y 5000 €.",
      arrivals: "Llegadas", departures: "Salidas", inhouse: "En casa",
      none: "Nadie hoy",
      nights: "{n} noches", night1: "1 noche",
      cleaning: "Limpieza de hoy",
      cleanStates: { pendiente: "Pendiente", limpieza: "En limpieza", lista: "Lista" },
      cleanHint: "Haz clic en una tarjeta para cambiar su estado.",
      progress: "{a} de {b} unidades listas",
      templates: "Plantillas de check-in",
      tplFor: "Mensaje para",
      wa: "WhatsApp", email: "Correo",
      copy: "Copiar mensaje", copied: "¡Copiado!", copyFail: "Selecciona el texto y cópialo",
      nothingSent: "En la demo no se envía nada: solo ves cómo quedaría el mensaje.",
      subject: "Tu llegada a {p}",
      tplText: "¡Hola, {g}! Te esperamos en {p} el {ci}. Tu alojamiento: {u}.\n\nCheck-in a partir de las 15:00. Te enviaremos el código de acceso la mañana de tu llegada.\n\nSi necesitas cualquier cosa, escríbenos por aquí. ¡Hasta pronto!",
      guest: "Ficha del huésped",
      fName: "Huésped", fChannel: "Canal", fUnit: "Unidad", fDates: "Fechas", fAmount: "Importe", fStatus: "Estado del check-in", fNotes: "Notas (puedes editarlas)",
      stPending: "Pendiente", stDone: "Check-in hecho", stOut: "Salida realizada",
      close: "Cerrar",
      notesSaved: "Nota guardada (solo en esta demo).",
      engineTitle: "Reserva directa en la web del alojamiento",
      checkin: "Llegada", checkout: "Salida", guestsN: "Huéspedes", pickUnit: "Alojamiento",
      search: "Ver disponibilidad",
      perNight: "{p} / noche",
      total: "Total directo",
      otaPrice: "Lo que le cuesta al alojamiento venderlo en Booking/Airbnb (≈15 % de comisión)",
      save1: "Ahorro en comisiones",
      simulateDirect: "Simular reserva directa",
      yourName: "Nombre del huésped (opcional)",
      directDone: "Reserva directa de {g} confirmada: {u}, {n}. Ya aparece en el Calendario y en Operación, con 0 % de comisión.",
      notAvail: "Esas fechas no están libres para este alojamiento. Prueba otras fechas u otro alojamiento.",
      badDates: "La salida tiene que ser posterior a la llegada.",
      guests: ["1 huésped", "2 huéspedes", "3 huéspedes", "4 huéspedes", "5 huéspedes", "6 huéspedes"],
      engineNote: "0 % de comisión por reserva directa. El huésped paga en la web del alojamiento.",
      channelsTitle: "Canales conectados",
      synced: "Sincronizado", justNow: "hace un momento", secondsAgo: "hace {s} s",
      kpiOcc: "Ocupación (14 días)", kpiDirect: "Ingresos por web directa", kpiSaved: "Comisiones ahorradas", kpiRes: "Reservas en el calendario",
      log: "Últimos movimientos",
      logEmpty: "Todavía no has tocado nada. Cambia una tarifa o simula una reserva y lo verás aquí.",
      demoGuest: "Huésped demo"
    },
    en: {
      scen: { hotel: "Boutique hotel", camping: "Campsite", glamping: "Glamping", apartamentos: "Vacation rental manager" },
      scenNames: { hotel: "La Alhambra Boutique Hotel", camping: "Sierra Nevada Campsite", glamping: "Genil Valley Glamping", apartamentos: "Granada Stays · 5 apartments" },
      units: {
        hotel: ["Superior Double Room", "Garden Suite", "Deluxe Room with View", "Penthouse Suite", "Single Room"],
        camping: ["Comfort Pitch 12", "Premium Pitch 24", "Pine Bungalow", "Olive Bungalow", "Lagoon Mobile Home"],
        glamping: ["Star Dome", "Safari Tent 1", "Safari Tent 2", "Forest Cabin", "Moon Yurt"],
        apartamentos: ["Albaicín Apartment", "Realejo Loft", "City Centre Studio", "Cathedral Apartment", "Mirador Penthouse"]
      },
      unitLabel: { hotel: "Room", camping: "Pitch / unit", glamping: "Unit", apartamentos: "Apartment" },
      tabs: ["Calendar & Channel Manager", "Operations (PMS)", "Booking engine", "Channels & overview"],
      tabsShort: ["Calendar", "Operations", "Engine", "Channels"],
      ch: { booking: "Booking.com", airbnb: "Airbnb", expedia: "Expedia", direct: "Direct website", blocked: "Blocked" },
      hintCal: "Give it a go: click a price to change the rate, click an empty slot to block the date, or click a booking to open the guest's details.",
      simulate: "Simulate incoming booking",
      reset: "Reset demo",
      unit: "Unit",
      free: "Free",
      blockedShort: "Blocked",
      syncRate: "Rate for {u} on {d}: {p}. Synced instantly with Booking.com, Airbnb, Expedia and your direct website.",
      syncBlock: "{u} blocked on {d}. The block has been sent to every channel.",
      syncUnblock: "{u} is available again on {d}. Availability reopened on every channel.",
      incoming: "New {c} booking: {g}, {u} ({n} nights). Availability closed straight away on the other channels — no double bookings.",
      noSpace: "There's no free slot left in this scenario. Reset the demo to start again.",
      rateTitle: "Edit rate",
      rateFor: "{u} · {d}",
      rateLabel: "Price per night (€)",
      save: "Save and sync",
      cancel: "Cancel",
      invalidRate: "Enter a price between €1 and €5,000.",
      arrivals: "Arrivals", departures: "Departures", inhouse: "In-house",
      none: "Nobody today",
      nights: "{n} nights", night1: "1 night",
      cleaning: "Today's housekeeping",
      cleanStates: { pendiente: "To do", limpieza: "In progress", lista: "Ready" },
      cleanHint: "Click a card to change its status.",
      progress: "{a} of {b} units ready",
      templates: "Check-in templates",
      tplFor: "Message for",
      wa: "WhatsApp", email: "Email",
      copy: "Copy message", copied: "Copied!", copyFail: "Select the text and copy it",
      nothingSent: "Nothing is sent in the demo — this just shows how the message would look.",
      subject: "Your arrival at {p}",
      tplText: "Hi {g}! We're looking forward to welcoming you to {p} on {ci}. Your accommodation: {u}.\n\nCheck-in is from 3 pm. We'll send you the access code on the morning of your arrival.\n\nIf you need anything, just reply here. See you soon!",
      guest: "Guest details",
      fName: "Guest", fChannel: "Channel", fUnit: "Unit", fDates: "Dates", fAmount: "Amount", fStatus: "Check-in status", fNotes: "Notes (feel free to edit)",
      stPending: "Pending", stDone: "Checked in", stOut: "Checked out",
      close: "Close",
      notesSaved: "Note saved (in this demo only).",
      engineTitle: "Direct booking on the property's website",
      checkin: "Check-in", checkout: "Check-out", guestsN: "Guests", pickUnit: "Accommodation",
      search: "Check availability",
      perNight: "{p} / night",
      total: "Direct total",
      otaPrice: "What it costs the property to sell it on Booking/Airbnb (≈15% commission)",
      save1: "Commission saved",
      simulateDirect: "Simulate direct booking",
      yourName: "Guest name (optional)",
      directDone: "Direct booking confirmed for {g}: {u}, {n}. It's now in the Calendar and in Operations, with 0% commission.",
      notAvail: "Those dates aren't free for this accommodation. Try different dates or another unit.",
      badDates: "Check-out must be after check-in.",
      guests: ["1 guest", "2 guests", "3 guests", "4 guests", "5 guests", "6 guests"],
      engineNote: "0% commission on direct bookings. The guest pays on the property's own website.",
      channelsTitle: "Connected channels",
      synced: "Synced", justNow: "just now", secondsAgo: "{s}s ago",
      kpiOcc: "Occupancy (14 days)", kpiDirect: "Direct website revenue", kpiSaved: "Commission saved", kpiRes: "Bookings on the calendar",
      log: "Latest activity",
      logEmpty: "You haven't changed anything yet. Edit a rate or simulate a booking and it will show up here.",
      demoGuest: "Demo guest"
    },
    fr: {
      scen: { hotel: "Hôtel boutique", camping: "Camping", glamping: "Glamping", apartamentos: "Gestionnaire de locations" },
      scenNames: { hotel: "Hôtel Boutique La Alhambra", camping: "Camping Sierra Nevada", glamping: "Glamping Vallée du Genil", apartamentos: "Granada Stays · 5 appartements" },
      units: {
        hotel: ["Chambre Double Supérieure", "Suite Jardin", "Chambre Deluxe avec vue", "Suite Penthouse", "Chambre Simple"],
        camping: ["Emplacement Confort 12", "Emplacement Premium 24", "Bungalow Pin", "Bungalow Olivier", "Mobil-home Lagon"],
        glamping: ["Dôme Étoile", "Tente Safari 1", "Tente Safari 2", "Cabane de la Forêt", "Yourte Lune"],
        apartamentos: ["Appartement Albaicín", "Loft Realejo", "Studio Centre-ville", "Appartement Cathédrale", "Penthouse Mirador"]
      },
      unitLabel: { hotel: "Chambre", camping: "Emplacement", glamping: "Hébergement", apartamentos: "Appartement" },
      tabs: ["Calendrier et Channel Manager", "Opérations (PMS)", "Moteur de réservation", "Canaux et synthèse"],
      tabsShort: ["Calendrier", "Opérations", "Moteur", "Canaux"],
      ch: { booking: "Booking.com", airbnb: "Airbnb", expedia: "Expedia", direct: "Site en direct", blocked: "Bloqué" },
      hintCal: "À vous de jouer : cliquez sur un prix pour modifier le tarif, sur une case libre pour bloquer la date, ou sur une réservation pour ouvrir la fiche du client.",
      simulate: "Simuler une réservation entrante",
      reset: "Réinitialiser la démo",
      unit: "Unité",
      free: "Libre",
      blockedShort: "Bloqué",
      syncRate: "Tarif de {u} le {d} : {p}. Synchronisé instantanément avec Booking.com, Airbnb, Expedia et votre site en direct.",
      syncBlock: "{u} bloqué le {d}. Le blocage a été envoyé à tous les canaux.",
      syncUnblock: "{u} de nouveau disponible le {d}. Disponibilité rouverte sur tous les canaux.",
      incoming: "Nouvelle réservation {c} : {g}, {u} ({n} nuits). Disponibilité fermée aussitôt sur les autres canaux : pas de surbooking.",
      noSpace: "Il ne reste plus de créneau libre dans ce scénario. Réinitialisez la démo pour recommencer.",
      rateTitle: "Modifier le tarif",
      rateFor: "{u} · {d}",
      rateLabel: "Prix par nuit (€)",
      save: "Enregistrer et synchroniser",
      cancel: "Annuler",
      invalidRate: "Saisissez un prix entre 1 et 5 000 €.",
      arrivals: "Arrivées", departures: "Départs", inhouse: "Sur place",
      none: "Personne aujourd'hui",
      nights: "{n} nuits", night1: "1 nuit",
      cleaning: "Ménage du jour",
      cleanStates: { pendiente: "À faire", limpieza: "En cours", lista: "Prêt" },
      cleanHint: "Cliquez sur une carte pour changer son statut.",
      progress: "{a} hébergements prêts sur {b}",
      templates: "Modèles de message d'arrivée",
      tplFor: "Message pour",
      wa: "WhatsApp", email: "E-mail",
      copy: "Copier le message", copied: "Copié !", copyFail: "Sélectionnez le texte puis copiez-le",
      nothingSent: "Rien n'est envoyé dans la démo : vous voyez simplement à quoi ressemblerait le message.",
      subject: "Votre arrivée à {p}",
      tplText: "Bonjour {g} ! Nous avons hâte de vous accueillir à {p} le {ci}. Votre hébergement : {u}.\n\nArrivée à partir de 15 h. Nous vous enverrons le code d'accès le matin de votre arrivée.\n\nSi vous avez besoin de quoi que ce soit, répondez simplement ici. À très bientôt !",
      guest: "Fiche client",
      fName: "Client", fChannel: "Canal", fUnit: "Unité", fDates: "Dates", fAmount: "Montant", fStatus: "Statut d'arrivée", fNotes: "Notes (modifiables)",
      stPending: "En attente", stDone: "Arrivée effectuée", stOut: "Départ effectué",
      close: "Fermer",
      notesSaved: "Note enregistrée (dans cette démo uniquement).",
      engineTitle: "Réservation en direct sur le site de l'établissement",
      checkin: "Arrivée", checkout: "Départ", guestsN: "Voyageurs", pickUnit: "Hébergement",
      search: "Voir les disponibilités",
      perNight: "{p} / nuit",
      total: "Total en direct",
      otaPrice: "Ce que coûte à l'établissement une vente via Booking/Airbnb (≈15 % de commission)",
      save1: "Commissions économisées",
      simulateDirect: "Simuler une réservation directe",
      yourName: "Nom du client (facultatif)",
      directDone: "Réservation directe confirmée pour {g} : {u}, {n}. Elle apparaît déjà dans le Calendrier et dans Opérations, avec 0 % de commission.",
      notAvail: "Ces dates ne sont pas libres pour cet hébergement. Essayez d'autres dates ou un autre hébergement.",
      badDates: "Le départ doit être après l'arrivée.",
      guests: ["1 voyageur", "2 voyageurs", "3 voyageurs", "4 voyageurs", "5 voyageurs", "6 voyageurs"],
      engineNote: "0 % de commission sur les réservations directes. Le client paie sur le site de l'établissement.",
      channelsTitle: "Canaux connectés",
      synced: "Synchronisé", justNow: "à l'instant", secondsAgo: "il y a {s} s",
      kpiOcc: "Taux d'occupation (14 jours)", kpiDirect: "Revenus du site en direct", kpiSaved: "Commissions économisées", kpiRes: "Réservations au calendrier",
      log: "Dernières actions",
      logEmpty: "Vous n'avez encore rien modifié. Changez un tarif ou simulez une réservation et vous le verrez ici.",
      demoGuest: "Client démo"
    },
    pt: {
      scen: { hotel: "Hotel boutique", camping: "Parque de campismo", glamping: "Glamping", apartamentos: "Gestor de alojamento local" },
      scenNames: { hotel: "Hotel Boutique La Alhambra", camping: "Parque de Campismo Serra Nevada", glamping: "Glamping Vale do Genil", apartamentos: "Granada Stays · 5 apartamentos" },
      units: {
        hotel: ["Quarto Duplo Superior", "Suite Jardim", "Quarto Deluxe com vista", "Suite Cobertura", "Quarto Individual"],
        camping: ["Alvéolo Conforto 12", "Alvéolo Premium 24", "Bungalow Pinheiro", "Bungalow Oliveira", "Mobil-home Lagoa"],
        glamping: ["Domo Estrela", "Tenda Safari 1", "Tenda Safari 2", "Cabana da Floresta", "Yurt Lua"],
        apartamentos: ["Apartamento Albaicín", "Loft Realejo", "Estúdio Centro", "Apartamento Sé", "Cobertura Miradouro"]
      },
      unitLabel: { hotel: "Quarto", camping: "Alvéolo / unidade", glamping: "Alojamento", apartamentos: "Apartamento" },
      tabs: ["Calendário e Channel Manager", "Operação (PMS)", "Motor de reservas", "Canais e resumo"],
      tabsShort: ["Calendário", "Operação", "Motor", "Canais"],
      ch: { booking: "Booking.com", airbnb: "Airbnb", expedia: "Expedia", direct: "Site direto", blocked: "Bloqueado" },
      hintCal: "Experimente: clique num preço para alterar a tarifa, num espaço livre para bloquear a data ou numa reserva para ver a ficha do hóspede.",
      simulate: "Simular reserva recebida",
      reset: "Reiniciar demo",
      unit: "Unidade",
      free: "Livre",
      blockedShort: "Bloq.",
      syncRate: "Tarifa de {u} a {d}: {p}. Sincronizada na hora com Booking.com, Airbnb, Expedia e o seu site direto.",
      syncBlock: "{u} bloqueado a {d}. O bloqueio foi enviado para todos os canais.",
      syncUnblock: "{u} disponível outra vez a {d}. Disponibilidade reaberta em todos os canais.",
      incoming: "Nova reserva da {c}: {g}, {u} ({n} noites). Disponibilidade fechada na hora nos outros canais: sem overbooking.",
      noSpace: "Já não há espaço livre neste cenário. Reinicie a demo para começar de novo.",
      rateTitle: "Editar tarifa",
      rateFor: "{u} · {d}",
      rateLabel: "Preço por noite (€)",
      save: "Guardar e sincronizar",
      cancel: "Cancelar",
      invalidRate: "Escreva um preço entre 1 e 5000 €.",
      arrivals: "Chegadas", departures: "Saídas", inhouse: "Na casa",
      none: "Ninguém hoje",
      nights: "{n} noites", night1: "1 noite",
      cleaning: "Limpeza de hoje",
      cleanStates: { pendiente: "Pendente", limpieza: "Em limpeza", lista: "Pronta" },
      cleanHint: "Clique num cartão para mudar o estado.",
      progress: "{a} de {b} unidades prontas",
      templates: "Modelos de check-in",
      tplFor: "Mensagem para",
      wa: "WhatsApp", email: "Email",
      copy: "Copiar mensagem", copied: "Copiado!", copyFail: "Selecione o texto e copie-o",
      nothingSent: "Na demo não se envia nada: só vê como ficaria a mensagem.",
      subject: "A sua chegada a {p}",
      tplText: "Olá, {g}! Estamos à sua espera em {p} no dia {ci}. O seu alojamento: {u}.\n\nCheck-in a partir das 15:00. Enviaremos o código de acesso na manhã da sua chegada.\n\nSe precisar de alguma coisa, responda por aqui. Até breve!",
      guest: "Ficha do hóspede",
      fName: "Hóspede", fChannel: "Canal", fUnit: "Unidade", fDates: "Datas", fAmount: "Valor", fStatus: "Estado do check-in", fNotes: "Notas (pode editá-las)",
      stPending: "Pendente", stDone: "Check-in feito", stOut: "Check-out feito",
      close: "Fechar",
      notesSaved: "Nota guardada (só nesta demo).",
      engineTitle: "Reserva direta no site do alojamento",
      checkin: "Chegada", checkout: "Saída", guestsN: "Hóspedes", pickUnit: "Alojamento",
      search: "Ver disponibilidade",
      perNight: "{p} / noite",
      total: "Total direto",
      otaPrice: "O que custa ao alojamento vender pela Booking/Airbnb (≈15 % de comissão)",
      save1: "Poupança em comissões",
      simulateDirect: "Simular reserva direta",
      yourName: "Nome do hóspede (opcional)",
      directDone: "Reserva direta de {g} confirmada: {u}, {n}. Já aparece no Calendário e na Operação, com 0 % de comissão.",
      notAvail: "Essas datas não estão livres para este alojamento. Experimente outras datas ou outro alojamento.",
      badDates: "A saída tem de ser depois da chegada.",
      guests: ["1 hóspede", "2 hóspedes", "3 hóspedes", "4 hóspedes", "5 hóspedes", "6 hóspedes"],
      engineNote: "0 % de comissão por reserva direta. O hóspede paga no site do alojamento.",
      channelsTitle: "Canais ligados",
      synced: "Sincronizado", justNow: "agora mesmo", secondsAgo: "há {s} s",
      kpiOcc: "Ocupação (14 dias)", kpiDirect: "Receita do site direto", kpiSaved: "Comissões poupadas", kpiRes: "Reservas no calendário",
      log: "Últimos movimentos",
      logEmpty: "Ainda não mexeu em nada. Altere uma tarifa ou simule uma reserva e verá aqui.",
      demoGuest: "Hóspede demo"
    }
  };
  var t = T[lang];
  function f(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] !== undefined ? String(vars[k]) : m; });
  }

  /* ---------- Utilidades DOM ---------- */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = String(text);
    return e;
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
  function $(id) { return document.getElementById(id); }
  var money = new Intl.NumberFormat(LOCALE, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  var dayFmt = new Intl.DateTimeFormat(LOCALE, { weekday: "short" });
  var dateFmt = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short" });
  var fullFmt = new Intl.DateTimeFormat(LOCALE, { weekday: "long", day: "numeric", month: "long" });

  var DAYS = 14;
  var today = new Date(); today.setHours(12, 0, 0, 0);
  function dayDate(i) { var d = new Date(today.getTime()); d.setDate(d.getDate() + i); return d; }
  function isoDate(i) { var d = dayDate(i); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function nightsTxt(n) { return n === 1 ? t.night1 : f(t.nights, { n: n }); }

  /* ---------- Datos de ejemplo ---------- */
  var GUESTS = ["Marta Gil", "Tom Becker", "Lucía Romero", "Sophie Martin", "James Walker", "Ana Costa", "Lukas Weber", "Chiara Rossi", "Pedro Alves", "Emma Dubois", "Hugo Navarro", "Inês Ferreira", "Noah Smith", "Camille Laurent", "Julia Moreno"];
  var BASE = { hotel: [110, 165, 140, 210, 85], camping: [32, 42, 78, 78, 95], glamping: [145, 120, 120, 135, 160], apartamentos: [95, 110, 75, 120, 150] };
  var COMM = 0.15;

  /* [unidad, inicio, noches, canal] — inicio negativo = huésped que ya estaba */
  var SEED = {
    hotel: [[0, -2, 4, "booking"], [0, 4, 3, "airbnb"], [0, 9, 2, "direct"], [1, -1, 3, "direct"], [1, 3, 4, "expedia"], [1, 8, 3, "booking"], [2, 0, 2, "airbnb"], [2, 3, 3, "booking"], [2, 7, 4, "direct"], [3, -3, 3, "expedia"], [3, 1, 3, "booking"], [3, 6, 2, "airbnb"], [3, 10, 4, "direct"], [4, 2, 2, "booking"], [4, 5, 3, "expedia"], [4, 11, 2, "airbnb"]],
    camping: [[0, -1, 5, "booking"], [0, 6, 4, "direct"], [1, 0, 3, "airbnb"], [1, 5, 5, "booking"], [2, -2, 3, "direct"], [2, 2, 4, "expedia"], [2, 8, 3, "airbnb"], [3, 1, 2, "booking"], [3, 4, 3, "direct"], [3, 9, 4, "expedia"], [4, -1, 1, "airbnb"], [4, 3, 3, "booking"], [4, 7, 5, "direct"]],
    glamping: [[0, -1, 3, "airbnb"], [0, 3, 2, "direct"], [0, 7, 3, "booking"], [1, 0, 2, "booking"], [1, 4, 3, "airbnb"], [1, 9, 2, "direct"], [2, -2, 4, "direct"], [2, 5, 2, "expedia"], [2, 8, 4, "airbnb"], [3, 1, 3, "booking"], [3, 6, 3, "direct"], [4, -1, 1, "expedia"], [4, 2, 3, "airbnb"], [4, 6, 4, "booking"]],
    apartamentos: [[0, -3, 5, "airbnb"], [0, 3, 4, "booking"], [0, 9, 3, "direct"], [1, -1, 2, "booking"], [1, 2, 3, "direct"], [1, 6, 5, "airbnb"], [2, 0, 3, "expedia"], [2, 4, 2, "airbnb"], [2, 8, 4, "booking"], [3, -2, 2, "direct"], [3, 1, 4, "airbnb"], [3, 7, 3, "expedia"], [4, 0, 1, "booking"], [4, 2, 5, "direct"], [4, 8, 2, "airbnb"], [4, 11, 3, "booking"]]
  };
  var CLEAN_SEED = ["lista", "limpieza", "pendiente", "pendiente", "lista"];
  var NOTE_SEED = { es: ["Pide cuna para bebé", "Llega tarde, sobre las 23:00", "Cliente habitual", "Aniversario: detalle de bienvenida", ""], en: ["Needs a baby cot", "Late arrival, around 11 pm", "Returning guest", "Anniversary: welcome treat", ""], fr: ["Demande un lit bébé", "Arrivée tardive, vers 23 h", "Client fidèle", "Anniversaire : attention de bienvenue", ""], pt: ["Pede berço para bebé", "Chega tarde, por volta das 23:00", "Cliente habitual", "Aniversário: oferta de boas-vindas", ""] }[lang];

  var state = null;
  var nextId = 1;
  var lastSync = Date.now();
  var log = [];

  function priceFor(u, d) {
    var base = BASE[state.scen][u];
    var wd = dayDate(d).getDay();
    var p = base + ((wd === 5 || wd === 6) ? Math.round(base * 0.15) : 0);
    var o = state.rates[u + ":" + d];
    return o !== undefined ? o : p;
  }
  function bookingTotal(b) { var s = 0; for (var d = b.start; d < b.start + b.nights; d++) s += d >= 0 && d < DAYS ? priceFor(b.unit, d) : BASE[state.scen][b.unit]; return s; }
  function cellBooking(u, d) {
    for (var i = 0; i < state.bookings.length; i++) { var b = state.bookings[i]; if (b.unit === u && d >= b.start && d < b.start + b.nights) return b; }
    return null;
  }
  function isFree(u, from, to) {
    for (var d = from; d < to; d++) { if (d < 0 || d >= DAYS) return false; if (cellBooking(u, d) || state.blocks[u + ":" + d]) return false; }
    return true;
  }

  function loadScenario(scen) {
    state = { scen: scen, bookings: [], blocks: {}, rates: {}, clean: CLEAN_SEED.slice(), selected: null };
    SEED[scen].forEach(function (s, i) {
      state.bookings.push({ id: nextId++, unit: s[0], start: s[1], nights: s[2], ch: s[3], guest: GUESTS[(i * 7 + scen.length) % GUESTS.length], notes: NOTE_SEED[i % NOTE_SEED.length], status: null });
    });
    state.blocks["3:12"] = true; state.blocks["4:" + (scen === "camping" ? 12 : 9)] = scen !== "hotel";
    if (scen === "hotel") state.blocks["2:12"] = true;
    log = [];
    lastSync = Date.now();
    $("demo-prop").textContent = t.scenNames[scen];
    document.querySelectorAll("[data-scen]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-scen") === scen ? "true" : "false"); });
    renderAll();
  }

  /* ---------- Avisos ---------- */
  var toastTimer = null;
  function toast(msg, kind) {
    var box = $("demo-toast");
    box.textContent = msg;
    box.className = "demo-toast is-show" + (kind ? " demo-toast--" + kind : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.remove("is-show"); }, 6500);
    lastSync = Date.now();
    log.unshift(msg);
    if (log.length > 6) log.pop();
    renderLog();
  }

  /* ---------- Pestañas ---------- */
  var tabBtns = Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));
  function showTab(name, focus) {
    tabBtns.forEach(function (b) {
      var on = b.getAttribute("data-tab") === name;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    document.querySelectorAll("[data-panel]").forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== name; });
  }
  tabBtns.forEach(function (b, i) {
    b.addEventListener("click", function () { showTab(b.getAttribute("data-tab")); });
    b.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = (i + 1) % tabBtns.length;
      if (e.key === "ArrowLeft") n = (i - 1 + tabBtns.length) % tabBtns.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabBtns.length - 1;
      if (n !== null) { e.preventDefault(); showTab(tabBtns[n].getAttribute("data-tab"), true); }
    });
  });

  /* ---------- Calendario ---------- */
  var rateTarget = null;
  function renderCalendar() {
    var grid = $("demo-cal");
    clear(grid);
    grid.style.setProperty("--days", String(DAYS));
    var corner = el("div", "cal-corner", t.unitLabel[state.scen]);
    grid.appendChild(corner);
    for (var d = 0; d < DAYS; d++) {
      var h = el("div", "cal-day" + (d === 0 ? " is-today" : "") + ((dayDate(d).getDay() % 6 === 0) ? " is-weekend" : ""));
      h.appendChild(el("span", "cal-dow", dayFmt.format(dayDate(d)).replace(".", "")));
      h.appendChild(el("span", "cal-num", String(dayDate(d).getDate())));
      grid.appendChild(h);
    }
    var units = t.units[state.scen];
    for (var u = 0; u < units.length; u++) {
      grid.appendChild(el("div", "cal-unit", units[u]));
      var d2 = 0;
      while (d2 < DAYS) {
        var b = cellBooking(u, d2);
        if (b) {
          var end = Math.min(DAYS, b.start + b.nights);
          var span = end - d2;
          var btn = el("button", "cal-res cal-res--" + b.ch + (b.isNew ? " is-new" : ""));
          btn.type = "button";
          btn.style.gridColumn = "span " + span;
          btn.setAttribute("data-res", String(b.id));
          var label = (b.start < 0 && d2 === 0 ? "◂ " : "") + b.guest.split(" ")[0];
          btn.appendChild(el("span", "cal-res-name", label));
          if (span > 1) btn.appendChild(el("span", "cal-res-ch", t.ch[b.ch]));
          btn.setAttribute("aria-label", b.guest + " · " + t.ch[b.ch] + " · " + units[u] + " · " + nightsTxt(b.nights));
          grid.appendChild(btn);
          d2 = end;
          continue;
        }
        var key = u + ":" + d2;
        var cell = el("div", "cal-cell" + (state.blocks[key] ? " is-blocked" : "") + ((dayDate(d2).getDay() % 6 === 0) ? " is-weekend" : ""));
        if (state.blocks[key]) {
          var ub = el("button", "cal-block", t.blockedShort);
          ub.type = "button";
          ub.setAttribute("data-block", key);
          ub.setAttribute("aria-label", t.ch.blocked + " · " + units[u] + " · " + dateFmt.format(dayDate(d2)));
          cell.appendChild(ub);
        } else {
          var pr = el("button", "cal-price", money.format(priceFor(u, d2)));
          pr.type = "button";
          pr.setAttribute("data-rate", key);
          pr.setAttribute("aria-label", t.rateTitle + " · " + units[u] + " · " + dateFmt.format(dayDate(d2)) + " · " + money.format(priceFor(u, d2)));
          var bl = el("button", "cal-free");
          bl.type = "button";
          bl.setAttribute("data-block", key);
          bl.setAttribute("aria-label", t.free + " · " + units[u] + " · " + dateFmt.format(dayDate(d2)));
          bl.appendChild(el("span", "", ""));
          cell.appendChild(pr);
          cell.appendChild(bl);
        }
        grid.appendChild(cell);
        d2++;
      }
    }
  }

  $("demo-cal").addEventListener("click", function (e) {
    var r = e.target.closest("[data-res]");
    if (r) { openGuest(Number(r.getAttribute("data-res"))); return; }
    var p = e.target.closest("[data-rate]");
    if (p) { openRate(p.getAttribute("data-rate")); return; }
    var b = e.target.closest("[data-block]");
    if (b) { toggleBlock(b.getAttribute("data-block")); }
  });

  function keyParts(key) { var a = key.split(":"); return [Number(a[0]), Number(a[1])]; }
  function toggleBlock(key) {
    var kp = keyParts(key), u = kp[0], d = kp[1];
    var blocked = !!state.blocks[key];
    if (blocked) delete state.blocks[key]; else state.blocks[key] = true;
    renderAll();
    var vars = { u: t.units[state.scen][u], d: dateFmt.format(dayDate(d)) };
    toast(f(blocked ? t.syncUnblock : t.syncBlock, vars));
    var again = document.querySelector('[data-block="' + key + '"]');
    if (again) again.focus({ preventScroll: true });
  }

  var rateDlg = $("demo-rate-dialog");
  function openRate(key) {
    rateTarget = key;
    var kp = keyParts(key);
    $("demo-rate-for").textContent = f(t.rateFor, { u: t.units[state.scen][kp[0]], d: fullFmt.format(dayDate(kp[1])) });
    $("demo-rate-input").value = String(priceFor(kp[0], kp[1]));
    $("demo-rate-error").textContent = "";
    if (typeof rateDlg.showModal === "function") rateDlg.showModal(); else rateDlg.setAttribute("open", "");
    $("demo-rate-input").focus();
    $("demo-rate-input").select();
  }
  function closeRate() { if (typeof rateDlg.close === "function") rateDlg.close(); else rateDlg.removeAttribute("open"); }
  $("demo-rate-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!rateTarget) return;
    var v = Math.round(Number(String($("demo-rate-input").value).replace(",", ".")));
    if (!isFinite(v) || v < 1 || v > 5000) { $("demo-rate-error").textContent = t.invalidRate; return; }
    var kp = keyParts(rateTarget);
    state.rates[rateTarget] = v;
    closeRate();
    renderAll();
    toast(f(t.syncRate, { u: t.units[state.scen][kp[0]], d: dateFmt.format(dayDate(kp[1])), p: money.format(v) }));
  });
  $("demo-rate-cancel").addEventListener("click", closeRate);

  var incomingToggle = 0;
  function addIncoming() {
    var channels = ["booking", "airbnb", "expedia"];
    var units = t.units[state.scen];
    for (var attempt = 0; attempt < 80; attempt++) {
      var u = Math.floor(Math.random() * units.length);
      var n = 1 + Math.floor(Math.random() * 3);
      var s = Math.floor(Math.random() * (DAYS - n));
      if (isFree(u, s, s + n)) {
        var ch = channels[incomingToggle++ % channels.length];
        var b = { id: nextId++, unit: u, start: s, nights: n, ch: ch, guest: GUESTS[(nextId * 3) % GUESTS.length], notes: "", status: null, isNew: true };
        state.bookings.push(b);
        renderAll();
        toast(f(t.incoming, { c: t.ch[ch], g: b.guest, u: units[u], n: n }), "new");
        return;
      }
    }
    toast(t.noSpace);
  }
  $("demo-simulate").addEventListener("click", addIncoming);
  $("demo-reset").addEventListener("click", function () { loadScenario(state.scen); });

  /* ---------- Ficha del huésped ---------- */
  var drawer = $("demo-drawer");
  var drawerId = null;
  var lastFocus = null;
  function statusOf(b) {
    if (b.status) return b.status;
    if (b.start + b.nights <= 0) return "stOut";
    if (b.start < 0) return "stDone";
    return "stPending";
  }
  function findBooking(id) { for (var i = 0; i < state.bookings.length; i++) if (state.bookings[i].id === id) return state.bookings[i]; return null; }
  function openGuest(id) {
    var b = findBooking(id);
    if (!b) return;
    drawerId = id;
    lastFocus = document.activeElement;
    state.selected = id;
    fillDrawer(b);
    drawer.hidden = false;
    $("demo-backdrop").hidden = false;
    document.body.classList.add("demo-lock");
    $("demo-drawer-close").focus();
    renderOps();
  }
  function fillDrawer(b) {
    $("demo-g-name").textContent = b.guest;
    $("demo-g-channel").textContent = t.ch[b.ch];
    $("demo-g-channel").className = "demo-chip demo-chip--" + b.ch;
    $("demo-g-unit").textContent = t.units[state.scen][b.unit];
    var ci = Math.max(b.start, -30);
    $("demo-g-dates").textContent = dateFmt.format(dayDate(b.start)) + " → " + dateFmt.format(dayDate(b.start + b.nights)) + " · " + nightsTxt(b.nights);
    $("demo-g-amount").textContent = money.format(bookingTotal(b));
    var sel = $("demo-g-status");
    sel.value = statusOf(b);
    $("demo-g-notes").value = b.notes || "";
  }
  function closeGuest() {
    drawer.hidden = true;
    $("demo-backdrop").hidden = true;
    document.body.classList.remove("demo-lock");
    drawerId = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $("demo-drawer-close").addEventListener("click", closeGuest);
  $("demo-backdrop").addEventListener("click", closeGuest);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !drawer.hidden) closeGuest(); });
  $("demo-g-notes").addEventListener("change", function () {
    var b = findBooking(drawerId);
    if (b) { b.notes = this.value.slice(0, 500); toast(t.notesSaved); }
  });
  $("demo-g-status").addEventListener("change", function () {
    var b = findBooking(drawerId);
    if (b) { b.status = this.value; renderOps(); }
  });

  /* ---------- Operación ---------- */
  function resItem(b, kind) {
    var li = el("li");
    var btn = el("button", "ops-res");
    btn.type = "button";
    btn.setAttribute("data-res", String(b.id));
    var top = el("span", "ops-res-top");
    top.appendChild(el("span", "ops-res-name", b.guest));
    top.appendChild(el("span", "demo-chip demo-chip--" + b.ch, t.ch[b.ch]));
    btn.appendChild(top);
    btn.appendChild(el("span", "ops-res-sub", t.units[state.scen][b.unit] + " · " + nightsTxt(b.nights)));
    li.appendChild(btn);
    return li;
  }
  function renderOps() {
    var lists = { arr: [], dep: [], in: [] };
    state.bookings.forEach(function (b) {
      var end = b.start + b.nights;
      if (b.start === 0) lists.arr.push(b);
      if (end === 0) lists.dep.push(b);
      if (b.start < 0 && end > 0) lists.in.push(b);
    });
    [["arr", "demo-arrivals"], ["dep", "demo-departures"], ["in", "demo-inhouse"]].forEach(function (p) {
      var ul = $(p[1]);
      clear(ul);
      if (!lists[p[0]].length) ul.appendChild(el("li", "ops-empty", t.none));
      lists[p[0]].forEach(function (b) { ul.appendChild(resItem(b)); });
      $(p[1] + "-n").textContent = String(lists[p[0]].length);
    });
    renderCleaning();
    renderTemplates();
  }
  document.querySelector(".ops-lists") && document.querySelector(".ops-lists").addEventListener("click", function (e) {
    var r = e.target.closest("[data-res]");
    if (r) openGuest(Number(r.getAttribute("data-res")));
  });

  var CLEAN_ORDER = ["pendiente", "limpieza", "lista"];
  function renderCleaning() {
    var box = $("demo-clean");
    clear(box);
    var ready = 0;
    t.units[state.scen].forEach(function (name, u) {
      var st = state.clean[u];
      if (st === "lista") ready++;
      var card = el("button", "clean-card clean-card--" + st);
      card.type = "button";
      card.setAttribute("data-clean", String(u));
      card.appendChild(el("span", "clean-name", name));
      card.appendChild(el("span", "clean-state", t.cleanStates[st]));
      box.appendChild(card);
    });
    var total = t.units[state.scen].length;
    $("demo-clean-progress").textContent = f(t.progress, { a: ready, b: total });
    $("demo-clean-bar").style.width = Math.round((ready / total) * 100) + "%";
    $("demo-clean-barwrap").setAttribute("aria-valuenow", String(ready));
    $("demo-clean-barwrap").setAttribute("aria-valuemax", String(total));
  }
  $("demo-clean").addEventListener("click", function (e) {
    var c = e.target.closest("[data-clean]");
    if (!c) return;
    var u = Number(c.getAttribute("data-clean"));
    var i = CLEAN_ORDER.indexOf(state.clean[u]);
    state.clean[u] = CLEAN_ORDER[(i + 1) % CLEAN_ORDER.length];
    renderCleaning();
    var again = document.querySelector('[data-clean="' + u + '"]');
    if (again) again.focus({ preventScroll: true });
  });

  var tplMode = "wa";
  function templateGuests() {
    return state.bookings.filter(function (b) { return b.start >= 0; }).sort(function (a, b) { return a.start - b.start; });
  }
  function renderTemplates() {
    var sel = $("demo-tpl-guest");
    var prev = state.selected;
    clear(sel);
    var list = templateGuests();
    list.forEach(function (b) {
      var o = el("option", "", b.guest + " · " + t.units[state.scen][b.unit] + " · " + dateFmt.format(dayDate(b.start)));
      o.value = String(b.id);
      sel.appendChild(o);
    });
    var chosen = list.filter(function (b) { return b.id === prev; })[0] || list[0];
    if (chosen) { sel.value = String(chosen.id); state.selected = chosen.id; }
    renderTemplateText();
  }
  function renderTemplateText() {
    var b = findBooking(state.selected) || templateGuests()[0];
    var out = $("demo-tpl-text");
    if (!b) { out.textContent = ""; return; }
    var txt = f(t.tplText, { g: b.guest.split(" ")[0], p: t.scenNames[state.scen].split(" · ")[0], ci: fullFmt.format(dayDate(b.start)), u: t.units[state.scen][b.unit] });
    if (tplMode === "email") txt = f(t.subject, { p: t.scenNames[state.scen].split(" · ")[0] }) + "\n\n" + txt;
    out.textContent = txt;
  }
  $("demo-tpl-guest").addEventListener("change", function () { state.selected = Number(this.value); renderTemplateText(); });
  document.querySelectorAll("[data-tpl]").forEach(function (b) {
    b.addEventListener("click", function () {
      tplMode = b.getAttribute("data-tpl");
      document.querySelectorAll("[data-tpl]").forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
      renderTemplateText();
    });
  });
  $("demo-copy").addEventListener("click", function () {
    var btn = this;
    var text = $("demo-tpl-text").textContent;
    function ok() { btn.textContent = t.copied; btn.classList.add("is-copied"); setTimeout(function () { btn.textContent = t.copy; btn.classList.remove("is-copied"); }, 2200); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.className = "demo-clip";
      document.body.appendChild(ta); ta.select();
      var done = false;
      try { done = document.execCommand("copy"); } catch (err) { done = false; }
      document.body.removeChild(ta);
      if (done) ok(); else btn.textContent = t.copyFail;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
  });

  /* ---------- Motor de reservas ---------- */
  function fillEngineUnits() {
    var sel = $("demo-be-unit");
    clear(sel);
    t.units[state.scen].forEach(function (n, i) { var o = el("option", "", n); o.value = String(i); sel.appendChild(o); });
    var g = $("demo-be-guests");
    clear(g);
    t.guests.forEach(function (n, i) { var o = el("option", "", n); o.value = String(i + 1); g.appendChild(o); });
    g.value = "2";
    $("demo-be-in").min = isoDate(0); $("demo-be-in").max = isoDate(DAYS - 2);
    $("demo-be-out").min = isoDate(1); $("demo-be-out").max = isoDate(DAYS);
    /* Fechas por defecto: el primer hueco libre de 3 noches (si no, de 2 o 1) */
    var pick = null;
    [3, 2, 1].some(function (n) {
      for (var a = 0; a + n <= DAYS && !pick; a++) for (var u = 0; u < t.units[state.scen].length && !pick; u++) if (isFree(u, a, a + n)) pick = { a: a, n: n, u: u };
      return !!pick;
    });
    if (!pick) pick = { a: 0, n: 1, u: 0 };
    $("demo-be-in").value = isoDate(pick.a);
    $("demo-be-out").value = isoDate(pick.a + pick.n);
    sel.value = String(pick.u);
    $("demo-be-result").hidden = true;
    $("demo-be-msg").textContent = "";
  }
  function idxFromIso(v) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v || "")) return null;
    for (var i = -1; i <= DAYS + 1; i++) if (isoDate(i) === v) return i;
    return null;
  }
  var beQuote = null;
  function quote() {
    var a = idxFromIso($("demo-be-in").value), z = idxFromIso($("demo-be-out").value);
    var u = Number($("demo-be-unit").value);
    var msg = $("demo-be-msg");
    $("demo-be-result").hidden = true;
    beQuote = null;
    if (a === null || z === null || z <= a) { msg.textContent = t.badDates; return; }
    if (a < 0 || z > DAYS) { msg.textContent = t.notAvail; return; }
    if (!isFree(u, a, z)) { msg.textContent = t.notAvail; return; }
    var total = 0;
    for (var d = a; d < z; d++) total += priceFor(u, d);
    var n = z - a;
    beQuote = { u: u, a: a, z: z, total: total, n: n };
    msg.textContent = "";
    $("demo-be-unitname").textContent = t.units[state.scen][u] + " · " + dateFmt.format(dayDate(a)) + " → " + dateFmt.format(dayDate(z)) + " · " + nightsTxt(n);
    $("demo-be-avg").textContent = f(t.perNight, { p: money.format(Math.round(total / n)) });
    $("demo-be-total").textContent = money.format(total);
    $("demo-be-comm").textContent = money.format(Math.round(total * COMM));
    $("demo-be-save").textContent = money.format(Math.round(total * COMM));
    $("demo-be-result").hidden = false;
  }
  $("demo-be-form").addEventListener("submit", function (e) { e.preventDefault(); quote(); });
  $("demo-be-book").addEventListener("click", function () {
    if (!beQuote) return;
    var q = beQuote;
    if (!isFree(q.u, q.a, q.z)) { $("demo-be-msg").textContent = t.notAvail; $("demo-be-result").hidden = true; return; }
    var name = $("demo-be-name").value.trim().slice(0, 60) || t.demoGuest;
    var b = { id: nextId++, unit: q.u, start: q.a, nights: q.n, ch: "direct", guest: name, notes: "", status: null, isNew: true };
    state.bookings.push(b);
    $("demo-be-result").hidden = true;
    beQuote = null;
    renderAll();
    toast(f(t.directDone, { g: name, u: t.units[state.scen][q.u], n: nightsTxt(q.n) }), "new");
  });

  /* ---------- Canales y resumen ---------- */
  function renderChannels() {
    var chans = ["booking", "airbnb", "expedia", "direct"];
    var box = $("demo-channels");
    clear(box);
    chans.forEach(function (c) {
      var li = el("li", "chan");
      li.appendChild(el("span", "demo-dot demo-dot--" + c));
      li.appendChild(el("span", "chan-name", t.ch[c]));
      var s = el("span", "chan-state");
      s.appendChild(el("span", "chan-live", ""));
      s.appendChild(el("span", "", t.synced));
      s.appendChild(el("span", "chan-time", ""));
      li.appendChild(s);
      var cnt = state.bookings.filter(function (b) { return b.ch === c; }).length;
      li.appendChild(el("span", "chan-count", String(cnt)));
      box.appendChild(li);
    });
    updateSyncTimes();
    var occ = 0, direct = 0, saved = 0;
    for (var u = 0; u < 5; u++) for (var d = 0; d < DAYS; d++) { var b = cellBooking(u, d); if (b) { occ++; if (b.ch === "direct") { var p = priceFor(u, d); direct += p; saved += p * COMM; } } }
    $("kpi-occ").textContent = Math.round((occ / (5 * DAYS)) * 100) + " %";
    $("kpi-direct").textContent = money.format(direct);
    $("kpi-saved").textContent = money.format(Math.round(saved));
    $("kpi-res").textContent = String(state.bookings.length);
  }
  function updateSyncTimes() {
    var s = Math.round((Date.now() - lastSync) / 1000);
    var txt = s < 5 ? t.justNow : f(t.secondsAgo, { s: s });
    document.querySelectorAll(".chan-time").forEach(function (e) { e.textContent = " · " + txt; });
  }
  setInterval(updateSyncTimes, 5000);
  function renderLog() {
    var ul = $("demo-log");
    if (!ul) return;
    clear(ul);
    if (!log.length) { ul.appendChild(el("li", "ops-empty", t.logEmpty)); return; }
    log.forEach(function (m) { ul.appendChild(el("li", "", m)); });
  }

  function renderAll() {
    renderCalendar();
    renderOps();
    renderChannels();
    renderLog();
  }

  /* ---------- Escenarios y parámetro ?tipo= ---------- */
  document.querySelectorAll("[data-scen]").forEach(function (b) {
    b.addEventListener("click", function () {
      var s = b.getAttribute("data-scen");
      if (["hotel", "camping", "glamping", "apartamentos"].indexOf(s) < 0) return;
      loadScenario(s);
      fillEngineUnits();
    });
  });
  var tipo = null;
  try { tipo = new URLSearchParams(window.location.search).get("tipo"); } catch (e) { tipo = null; }
  tipo = typeof tipo === "string" ? tipo.toLowerCase().trim() : "";
  var initial = ["hotel", "camping", "glamping", "apartamentos"].indexOf(tipo) >= 0 ? tipo : "hotel";

  /* Textos estáticos de la interfaz que dependen del idioma ya están en el HTML; aquí solo dinámicos. */
  tabBtns.forEach(function (b, i) { var s = b.querySelector(".tab-long"); if (s) s.textContent = t.tabs[i]; var sh = b.querySelector(".tab-short"); if (sh) sh.textContent = t.tabsShort[i]; });
  showTab("cal");
  loadScenario(initial);
  fillEngineUnits();
})();
