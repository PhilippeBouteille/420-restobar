/* ---------- Ajustes del restaurante (fase 2: editables en el panel) ---------- */
const CONFIG = {
  whatsapp: '56982650104',  // número con código de país, sin "+" ni espacios
  toteatUrl: '',   // enlace público de reservas de Toteat, si existe
  heroPhoto: '/assets/img/hero-cerro-castillo.webp',   // foto de fondo de la portada
  openDays: [0,1,2,3,4,5,6],  // 0 = domingo. Abierto todos los días.
  promo: true,     // anuncio al abrir el sitio
  google: { rating: 4.7, count: 49, date: '2026-12-08',   // ficha de Google en esa fecha
            url: 'https://maps.google.com/maps?cid=6206707695748250710',
            write: 'https://search.google.com/local/writereview?placeid=ChIJG_zo-A-pkr0RVvzBxcOnIlY' },
  tripadvisorUrl: '',      // enlace de la ficha, cuando exista
  legal: {                 // datos del responsable, para las páginas legales
    draft: false,           // muestra el aviso de borrador
    name: '',              // razón social
    rut: '',
    address: '',
    email: '420Restobar.cc@gmail.com'   // canal para ejercer los derechos sobre datos
  }
};
// Contacto (por completar)
CONFIG.email = '420Restobar.cc@gmail.com';
CONFIG.phone = '+56 9 8265 0104';
CONFIG.instagram = 'https://www.instagram.com/420restobar/';
// Horarios por día (0 = domingo): lunes a sábado y domingo
const byDay = (semana, domingo) => Object.fromEntries(CONFIG.openDays.map(d => [d, d === 0 ? domingo : semana]));
CONFIG.hoursLocal = byDay('13:30 – 23:30', '13:30 – 20:30');
CONFIG.hoursKitchen = byDay('22:30', '20:00');   // hora de cierre de la cocina

/* El local: tres fotos (URL por completar) */
const LOCAL = [
 {photo:'assets/img/fotos/vista-ventana.webp', t:['La vista','The view','A vista','La vue','Die Aussicht'],
  d:['El cerro Castillo y el valle del río Ibáñez desde tu mesa.','Cerro Castillo and the Ibáñez river valley from your table.','O Cerro Castillo e o vale do rio Ibáñez direto da sua mesa.','Le Cerro Castillo et la vallée du río Ibáñez depuis votre table.','Der Cerro Castillo und das Tal des Río Ibáñez von deinem Tisch aus.']},
 {photo:'assets/img/fotos/mural.webp', t:['El mural','The mural','O mural','La fresque','Das Wandbild'],
  d:['Escalada, bicicleta y cerro pintados de punta a punta del salón.','Climbing, cycling and mountains painted across the whole room.','Escalada, bicicleta e montanha pintadas de ponta a ponta do salão.','Escalade, vélo et montagne peints d’un bout à l’autre de la salle.','Klettern, Radfahren und Berge quer durch den ganzen Raum gemalt.']},
 {photo:'assets/img/fotos/salon.webp', t:['El salón','The room','O salão','La salle','Der Gastraum'],
  d:['Un lugar con onda para antes y después del cerro.','A cool spot for before and after the mountain.','Um lugar cheio de estilo para antes e depois da montanha.','Un lieu plein d’ambiance, avant et après la montagne.','Ein Ort mit Flair für vor und nach der Tour.']}
];
/* Amigos del 420: agregar o quitar líneas */
const FRIENDS = [
 {photo:'', name:['Nombre del club','Club name','Nome do clube','Nom du club','Name des Clubs'], text:['Una frase corta sobre el grupo.','A short line about the group.','Uma frase curta sobre o grupo.','Une phrase courte sur le groupe.','Ein kurzer Satz über die Gruppe.']},
 {photo:'', name:['Agrupación','Association','Associação','Association','Verein'], text:['Descuento para sus integrantes.','Discount for members.','Desconto para os integrantes.','Remise pour les membres.','Rabatt für Mitglieder.']},
 {photo:'', name:['Deportista local','Local athlete','Atleta local','Sportif local','Lokaler Sportler'], text:['A quién apoyamos y en qué.','Who we support and in what.','Quem apoiamos e em quê.','Qui nous soutenons et pour quoi.','Wen wir unterstützen und wobei.']}
];
CONFIG.heroPhoto = '/assets/img/fotos/hero-ventana.webp';
const PHOTOS = {
 'Margarita|15200':'assets/img/fotos/pizza-margarita.webp',
 'Champiñón|5500':'assets/img/fotos/papas-champinon.webp'
};  // 'Maitenal': 'URL'

/* Novedades y anuncio de apertura (ejemplos) */
const POSTS = [
 {icon:'pizza',date:'2026-12-04',t:['Temporada de morillas','Morel season','Temporada de morchella','La saison des morilles','Morchelsaison'],
  b:['Cuando hay morilla, se puede sumar a la pizza Portobello por $900. Aquí el restaurante cuenta desde cuándo está disponible.','When morels are in, you can add them to the Portobello pizza for $900. The restaurant announces here when they are available.','Quando há morchella, dá para acrescentá-la à pizza Portobello por $900. Aqui o restaurante avisa quando está disponível.','En saison, on peut ajouter des morilles à la pizza Portobello pour $900. Le restaurant annonce ici quand elles sont disponibles.','In der Saison gibt es Morcheln zur Pizza Portobello für $900. Hier meldet das Restaurant, wann sie verfügbar sind.']},
 {icon:'longs',ic:'pint',date:'2026-12-01',t:['Música en vivo','Live music','Música ao vivo','Musique en direct','Livemusik'],
  b:['Texto de ejemplo para anunciar una tocata: fecha, hora, quién toca y cómo reservar.','Sample text announcing a gig: date, time, who is playing and how to book.','Texto de exemplo para anunciar um show: data, horário, quem toca e como reservar.','Texte d’exemple pour annoncer un concert : date, heure, artistes et réservation.','Beispieltext für ein Konzert: Datum, Uhrzeit, wer spielt und wie man reserviert.']},
 {icon:'citrus',date:'2026-11-28',t:['Horario de verano','Summer hours','Horário de verão','Horaires d’été','Sommeröffnungszeiten'],
  b:['Texto de ejemplo para avisar un cambio de horario durante la temporada alta.','Sample text for a change of hours during high season.','Texto de exemplo para avisar uma mudança de horário na alta temporada.','Texte d’exemple pour annoncer un changement d’horaire en haute saison.','Beispieltext für geänderte Öffnungszeiten in der Hochsaison.']}
];
const PROMO = {icon:'pint',t:['Noche de cerveza Sendas','Sendas beer night','Noite de cerveja Sendas','Soirée bière Sendas','Sendas-Bierabend'],
 b:['Anuncio de ejemplo. Aquí va el evento o la promoción del momento.','Sample announcement. The current event or offer goes here.','Anúncio de exemplo. Aqui entra o evento ou a promoção do momento.','Annonce d’exemple. L’événement ou l’offre du moment vient ici.','Beispielanzeige. Hier steht die aktuelle Veranstaltung oder Aktion.']};

/* ---------- Lógica ---------- */
