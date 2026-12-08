/* ---------- Ajustes del restaurante (fase 2: editables en el panel) ---------- */
const CONFIG = {
  whatsapp: '',    // número con código de país, sin "+" ni espacios
  toteatUrl: '',   // enlace público de reservas de Toteat, si existe
  heroPhoto: '/assets/img/hero-cerro-castillo.webp',   // foto de fondo de la portada
  openDays: [0,3,4,5,6],  // 0 = domingo. Por confirmar.
  promo: true,     // anuncio al abrir el sitio
  google: { rating: 4.7, count: 49, date: '2026-12-08',   // ficha de Google en esa fecha
            url: 'https://maps.google.com/maps?cid=6206707695748250710',
            write: 'https://search.google.com/local/writereview?placeid=ChIJG_zo-A-pkr0RVvzBxcOnIlY' },
  tripadvisorUrl: '',      // enlace de la ficha, cuando exista
  legal: {                 // datos del responsable, para las páginas legales
    draft: true,           // muestra el aviso de borrador
    name: '',              // razón social
    rut: '',
    address: '',
    email: ''              // canal para ejercer los derechos sobre datos
  }
};
const PHOTOS = {};  // 'Maitenal': 'URL'

/* Novedades y anuncio de apertura (ejemplos) */
const POSTS = [
 {icon:'pizza',date:'2026-12-04',t:['Temporada de morillas','Morel season','Temporada de morchella','La saison des morilles','Morchelsaison'],
  b:['Cuando hay morilla, se puede sumar a la pizza Portobello por $900. Aquí el restaurante cuenta desde cuándo está disponible.','When morels are in, you can add them to the Portobello pizza for $900. The restaurant announces here when they are available.','Quando há morchella, dá para acrescentá-la à pizza Portobello por $900. Aqui o restaurante avisa quando está disponível.','En saison, on peut ajouter des morilles à la pizza Portobello pour $900. Le restaurant annonce ici quand elles sont disponibles.','In der Saison gibt es Morcheln zur Pizza Portobello für $900. Hier meldet das Restaurant, wann sie verfügbar sind.']},
 {icon:'longs',ic:'pint',date:'2026-12-01',t:['Música en vivo','Live music','Música ao vivo','Musique en direct','Livemusik'],
  b:['Texto de ejemplo para anunciar una tocata: fecha, hora, quién toca y cómo reservar.','Sample text announcing a gig: date, time, who is playing and how to book.','Texto de exemplo para anunciar um show: data, horário, quem toca e como reservar.','Texte d’exemple pour annoncer un concert : date, heure, artistes et réservation.','Beispieltext für ein Konzert: Datum, Uhrzeit, wer spielt und wie man reserviert.']},
 {icon:'citrus',date:'2026-11-28',t:['Horario de verano','Summer hours','Horário de verão','Horaires d’été','Sommeröffnungszeiten'],
  b:['Texto de ejemplo para avisar un cambio de horario durante la temporada alta.','Sample text for a change of hours during high season.','Texto de exemplo para avisar uma mudança de horário na alta temporada.','Texte d’exemple pour annoncer un changement d’horaire en haute saison.','Beispieltext für geänderte Öffnungszeiten in der Hochsaison.']}
];
const PROMO = {icon:'citrus',t:['Noche de coctelería de autor','Signature cocktail night','Noite de coquetéis autorais','Soirée cocktails signature','Signature-Cocktail-Abend'],
 b:['Anuncio de ejemplo. Aquí va el evento o la promoción del momento.','Sample announcement. The current event or offer goes here.','Anúncio de exemplo. Aqui entra o evento ou a promoção do momento.','Annonce d’exemple. L’événement ou l’offre du moment vient ici.','Beispielanzeige. Hier steht die aktuelle Veranstaltung oder Aktion.']};

/* ---------- Lógica ---------- */
