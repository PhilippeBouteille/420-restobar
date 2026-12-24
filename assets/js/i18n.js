const T = {
 es:{alcohol:'Prohibida la venta de alcohol a menores de 18 años. El consumo nocivo de alcohol daña tu salud.',f_privacy:'Privacidad y cookies',f_terms:'Condiciones de uso',ck_text:'Sin cookies de seguimiento ni publicidad. Solo guardamos en tu navegador preferencias técnicas, como el idioma.',ck_ok:'Entendido',ck_more:'Más información',r_privacy:'Al enviar, tus datos llegan al restaurante por WhatsApp.',l_name:'Razón social',l_rut:'RUT',l_address:'Dirección',l_email:'Correo',l_pending:'Por completar',l_draft:'Borrador: faltan datos del responsable y la validación del restaurante.',l_version:(d)=>`Versión 1, ${d}`,
  nav_about:'Nosotros',search_short:'Buscar',about_title:'Nosotros',about_sub:'Quiénes somos y el lugar.',text_soon:'Texto por venir.',gallery:'Fotos',nav_map:'Cómo llegar',menu_btn:'Menú',nav_reviews:'Reseñas',back:'Volver a todas las categorías',back_short:'Categorías',rev_title:'Reseñas',rev_sub:'Lo que dicen quienes ya pasaron por la barra.',rev_count:(n,d)=>`${n} reseñas en Google al ${d}`,rev_read:'Leer reseñas',rev_write:'Dejar una reseña',rev_soon:'Ficha por activar. Aquí irá la nota y el enlace para opinar.',nav_menu:'La carta',nav_news:'Novedades',nav_visit:'Visítanos',book:'Reservar',book_table:'Reservar mesa',see_menu:'Ver la carta',
  h1:'<span>Somos de</span><span>montaña</span>',claim:'Sol, cerro y barra',
  where:'A 1 km al norte de Villa Cerro Castillo, Región de Aysén.',
  menu_title:'La carta',menu_sub:'Elige una categoría. Toca un plato para verlo en grande.',search:'Buscar un plato o ingrediente',
  items:'opciones',item:'opción',all:'Todo',photo:'Foto próximamente',results:'Resultados',noresult:'Nada con esa búsqueda. Prueba con otro ingrediente.',
  news_title:'Novedades',news_sub:'Eventos, platos de temporada y avisos.',read:'Leer más',example:'Ejemplo',
  visit_title:'Visítanos',how:'Cómo llegar',map:'Abrir en el mapa',closure:'Ejemplo de aviso: cerrado el 25 de diciembre.',
  closed:'Cerrado',open:'Abierto, horario por confirmar',today_open:'Hoy abrimos (horario por confirmar)',today_closed:'Hoy cerrado',
  days:['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],
  foot:'420 Restobar. Precios en pesos chilenos. Maqueta de presentación.',again:'Ver de nuevo el anuncio de apertura',
  r_title:'Reserva tu mesa',r_date:'Fecha',r_time:'Hora',r_people:'Personas',r_name:'Nombre',r_note:'Comentario (opcional)',
  r_wa:'Enviar por WhatsApp',r_toteat:'Reservar en línea con Toteat',r_toteat_off:'Reserva en línea con Toteat: por activar',
  r_nonum:'Maqueta: falta el número de WhatsApp del restaurante. Al tocar el botón, WhatsApp pedirá elegir un contacto.',
  r_closed:'Ese día el restaurante está cerrado. Elige de miércoles a domingo.',
  r_msg:(d)=>`Hola 420, quiero reservar una mesa para ${d.p} persona(s) el ${d.d} a las ${d.t}. Nombre: ${d.n}.${d.c?' '+d.c:''}`,
  close:'Cerrar',p_cta:'Reservar mesa'},
 en:{alcohol:'No alcohol sales to under-18s. Harmful drinking damages your health.',f_privacy:'Privacy and cookies',f_terms:'Terms of use',ck_text:'No tracking or advertising cookies. We only store technical preferences in your browser, such as your language.',ck_ok:'Got it',ck_more:'Learn more',r_privacy:'When you send it, your details reach the restaurant through WhatsApp.',l_name:'Legal name',l_rut:'Tax ID (RUT)',l_address:'Address',l_email:'Email',l_pending:'To be completed',l_draft:'Draft: owner details and the restaurant’s approval are still missing.',l_version:(d)=>`Version 1, ${d}`,
  nav_about:'About us',search_short:'Search',about_title:'About us',about_sub:'Who we are and the place.',text_soon:'Text coming soon.',gallery:'Photos',nav_map:'Directions',menu_btn:'Menu',nav_reviews:'Reviews',back:'Back to all categories',back_short:'Categories',rev_title:'Reviews',rev_sub:'What people say after a visit.',rev_count:(n,d)=>`${n} Google reviews as of ${d}`,rev_read:'Read reviews',rev_write:'Write a review',rev_soon:'Listing not yet active. The rating and review link will go here.',nav_menu:'Menu',nav_news:'News',nav_visit:'Visit',book:'Book',book_table:'Book a table',see_menu:'See the menu',
  h1:'<span>Somos de</span><span>montaña</span>',claim:'Sol, cerro y barra',
  where:'1 km north of Villa Cerro Castillo, Aysén Region, Chile.',
  menu_title:'Menu',menu_sub:'Pick a category. Tap a dish for a closer look.',search:'Search a dish or ingredient',
  items:'options',item:'option',all:'All',photo:'Photo coming soon',results:'Results',noresult:'Nothing matches. Try another ingredient.',
  news_title:'News',news_sub:'Events, seasonal dishes and notices.',read:'Read more',example:'Example',
  visit_title:'Visit us',how:'Getting here',map:'Open in maps',closure:'Sample notice: closed on 25 December.',
  closed:'Closed',open:'Open, hours to be confirmed',today_open:'Open today (hours to be confirmed)',today_closed:'Closed today',
  days:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  foot:'420 Restobar. Prices in Chilean pesos. Presentation mock-up.',again:'Show the opening announcement again',
  r_title:'Book your table',r_date:'Date',r_time:'Time',r_people:'Guests',r_name:'Name',r_note:'Comment (optional)',
  r_wa:'Send by WhatsApp',r_toteat:'Book online with Toteat',r_toteat_off:'Online booking with Toteat: not yet active',
  r_nonum:'Mock-up: the restaurant WhatsApp number is missing. WhatsApp will ask you to pick a contact.',
  r_closed:'The restaurant is closed that day. Choose Wednesday to Sunday.',
  r_msg:(d)=>`Hello 420, I would like to book a table for ${d.p} on ${d.d} at ${d.t}. Name: ${d.n}.${d.c?' '+d.c:''}`,
  close:'Close',p_cta:'Book a table'},
 pt:{alcohol:'Proibida a venda de álcool a menores de 18 anos. O consumo nocivo de álcool prejudica sua saúde.',f_privacy:'Privacidade e cookies',f_terms:'Condições de uso',ck_text:'Sem cookies de rastreamento ou publicidade. Só guardamos no seu navegador preferências técnicas, como o idioma.',ck_ok:'Entendi',ck_more:'Saiba mais',r_privacy:'Ao enviar, seus dados chegam ao restaurante pelo WhatsApp.',l_name:'Razão social',l_rut:'RUT',l_address:'Endereço',l_email:'E-mail',l_pending:'A completar',l_draft:'Rascunho: faltam os dados do responsável e a aprovação do restaurante.',l_version:(d)=>`Versão 1, ${d}`,
  nav_about:'Sobre nós',search_short:'Buscar',about_title:'Sobre nós',about_sub:'Quem somos e o lugar.',text_soon:'Texto em breve.',gallery:'Fotos',nav_map:'Como chegar',menu_btn:'Menu',nav_reviews:'Avaliações',back:'Voltar a todas as categorias',back_short:'Categorias',rev_title:'Avaliações',rev_sub:'O que dizem os que já passaram por aqui.',rev_count:(n,d)=>`${n} avaliações no Google em ${d}`,rev_read:'Ler avaliações',rev_write:'Deixar uma avaliação',rev_soon:'Perfil a ativar. A nota e o link para avaliar ficarão aqui.',nav_menu:'Cardápio',nav_news:'Novidades',nav_visit:'Visite',book:'Reservar',book_table:'Reservar mesa',see_menu:'Ver o cardápio',
  h1:'<span>Somos de</span><span>montaña</span>',claim:'Sol, serra e balcão',
  where:'A 1 km ao norte de Villa Cerro Castillo, Região de Aysén, Chile.',
  menu_title:'Cardápio',menu_sub:'Escolha uma categoria. Toque num prato para ver em destaque.',search:'Buscar um prato ou ingrediente',
  items:'opções',item:'opção',all:'Tudo',photo:'Foto em breve',results:'Resultados',noresult:'Nada encontrado. Tente outro ingrediente.',
  news_title:'Novidades',news_sub:'Eventos, pratos da temporada e avisos.',read:'Ler mais',example:'Exemplo',
  visit_title:'Visite-nos',how:'Como chegar',map:'Abrir no mapa',closure:'Exemplo de aviso: fechado em 25 de dezembro.',
  closed:'Fechado',open:'Aberto, horário a confirmar',today_open:'Hoje abrimos (horário a confirmar)',today_closed:'Hoje fechado',
  days:['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],
  foot:'420 Restobar. Preços em pesos chilenos. Maquete de apresentação.',again:'Ver de novo o anúncio de abertura',
  r_title:'Reserve sua mesa',r_date:'Data',r_time:'Horário',r_people:'Pessoas',r_name:'Nome',r_note:'Comentário (opcional)',
  r_wa:'Enviar pelo WhatsApp',r_toteat:'Reservar online com Toteat',r_toteat_off:'Reserva online com Toteat: a ativar',
  r_nonum:'Maquete: falta o número de WhatsApp do restaurante. O WhatsApp pedirá para escolher um contato.',
  r_closed:'O restaurante fecha nesse dia. Escolha de quarta a domingo.',
  r_msg:(d)=>`Olá 420, quero reservar uma mesa para ${d.p} pessoa(s) no dia ${d.d} às ${d.t}. Nome: ${d.n}.${d.c?' '+d.c:''}`,
  close:'Fechar',p_cta:'Reservar mesa'},
 fr:{alcohol:'Vente d’alcool interdite aux moins de 18 ans. L’abus d’alcool nuit à la santé.',f_privacy:'Confidentialité et cookies',f_terms:'Conditions d’utilisation',ck_text:'Aucun cookie de suivi ni de publicité. Nous gardons seulement dans votre navigateur des préférences techniques, comme la langue.',ck_ok:'Compris',ck_more:'En savoir plus',r_privacy:'En l’envoyant, vos données parviennent au restaurant par WhatsApp.',l_name:'Raison sociale',l_rut:'Identifiant fiscal (RUT)',l_address:'Adresse',l_email:'E-mail',l_pending:'À compléter',l_draft:'Brouillon : il manque les données du responsable et la validation du restaurant.',l_version:(d)=>`Version 1, ${d}`,
  nav_about:'À propos',search_short:'Chercher',about_title:'À propos',about_sub:'Qui nous sommes et le lieu.',text_soon:'Texte à venir.',gallery:'Photos',nav_map:'Itinéraire',menu_btn:'Menu',nav_reviews:'Avis',back:'Retour à toutes les catégories',back_short:'Catégories',rev_title:'Avis',rev_sub:'Ce qu’en disent ceux qui sont passés au bar.',rev_count:(n,d)=>`${n} avis sur Google au ${d}`,rev_read:'Lire les avis',rev_write:'Donner un avis',rev_soon:'Fiche à activer. La note et le lien pour donner un avis viendront ici.',nav_menu:'La carte',nav_news:'Actualités',nav_visit:'Venir',book:'Réserver',book_table:'Réserver une table',see_menu:'Voir la carte',
  h1:'<span>Somos de</span><span>montaña</span>',claim:'Sol, cerro y barra',
  where:'À 1 km au nord de Villa Cerro Castillo, région d’Aysén, Chili.',
  menu_title:'La carte',menu_sub:'Choisissez une catégorie. Touchez un plat pour le voir en grand.',search:'Chercher un plat ou un ingrédient',
  items:'choix',item:'choix',all:'Tout',photo:'Photo à venir',results:'Résultats',noresult:'Aucun résultat. Essayez un autre ingrédient.',
  news_title:'Actualités',news_sub:'Événements, plats de saison et annonces.',read:'Lire la suite',example:'Exemple',
  visit_title:'Nous rendre visite',how:'Comment venir',map:'Ouvrir la carte routière',closure:'Exemple d’annonce : fermé le 25 décembre.',
  closed:'Fermé',open:'Ouvert, horaire à confirmer',today_open:'Ouvert aujourd’hui (horaire à confirmer)',today_closed:'Fermé aujourd’hui',
  days:['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'],
  foot:'420 Restobar. Prix en pesos chiliens. Maquette de présentation.',again:'Revoir l’annonce d’ouverture',
  r_title:'Réservez votre table',r_date:'Date',r_time:'Heure',r_people:'Personnes',r_name:'Nom',r_note:'Commentaire (facultatif)',
  r_wa:'Envoyer par WhatsApp',r_toteat:'Réserver en ligne avec Toteat',r_toteat_off:'Réservation en ligne avec Toteat : à activer',
  r_nonum:'Maquette : il manque le numéro WhatsApp du restaurant. WhatsApp vous demandera de choisir un contact.',
  r_closed:'Le restaurant est fermé ce jour-là. Choisissez du mercredi au dimanche.',
  r_msg:(d)=>`Bonjour 420, je voudrais réserver une table pour ${d.p} personne(s) le ${d.d} à ${d.t}. Nom : ${d.n}.${d.c?' '+d.c:''}`,
  close:'Fermer',p_cta:'Réserver une table'},
 de:{alcohol:'Kein Alkoholverkauf an Personen unter 18 Jahren. Übermäßiger Alkoholkonsum schadet der Gesundheit.',f_privacy:'Datenschutz und Cookies',f_terms:'Nutzungsbedingungen',ck_text:'Keine Tracking- oder Werbecookies. Wir speichern in Ihrem Browser nur technische Einstellungen wie die Sprache.',ck_ok:'Verstanden',ck_more:'Mehr erfahren',r_privacy:'Beim Absenden erhält das Restaurant Ihre Angaben über WhatsApp.',l_name:'Firmenname',l_rut:'Steuernummer (RUT)',l_address:'Adresse',l_email:'E-Mail',l_pending:'Noch zu ergänzen',l_draft:'Entwurf: Angaben zum Verantwortlichen und die Freigabe des Restaurants fehlen noch.',l_version:(d)=>`Version 1, ${d}`,
  nav_about:'Über uns',search_short:'Suchen',about_title:'Über uns',about_sub:'Wer wir sind und der Ort.',text_soon:'Text folgt.',gallery:'Fotos',nav_map:'Anfahrt',menu_btn:'Menü',nav_reviews:'Bewertungen',back:'Zurück zu allen Kategorien',back_short:'Kategorien',rev_title:'Bewertungen',rev_sub:'Was Gäste nach ihrem Besuch sagen.',rev_count:(n,d)=>`${n} Google-Bewertungen, Stand ${d}`,rev_read:'Bewertungen lesen',rev_write:'Bewertung schreiben',rev_soon:'Eintrag noch nicht aktiv. Hier folgen Note und Bewertungslink.',nav_menu:'Speisekarte',nav_news:'Neuigkeiten',nav_visit:'Besuch',book:'Reservieren',book_table:'Tisch reservieren',see_menu:'Zur Speisekarte',
  h1:'<span>Somos de</span><span>montaña</span>',claim:'Sol, cerro y barra',
  where:'1 km nördlich von Villa Cerro Castillo, Region Aysén, Chile.',
  menu_title:'Speisekarte',menu_sub:'Wählen Sie eine Kategorie. Tippen Sie auf ein Gericht, um es groß zu sehen.',search:'Gericht oder Zutat suchen',
  items:'Angebote',item:'Angebot',all:'Alle',photo:'Foto folgt',results:'Ergebnisse',noresult:'Nichts gefunden. Versuchen Sie eine andere Zutat.',
  news_title:'Neuigkeiten',news_sub:'Veranstaltungen, Saisongerichte und Hinweise.',read:'Weiterlesen',example:'Beispiel',
  visit_title:'Besuchen Sie uns',how:'Anfahrt',map:'In Karten öffnen',closure:'Beispielhinweis: am 25. Dezember geschlossen.',
  closed:'Geschlossen',open:'Geöffnet, Uhrzeit noch offen',today_open:'Heute geöffnet (Uhrzeit noch offen)',today_closed:'Heute geschlossen',
  days:['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],
  foot:'420 Restobar. Preise in chilenischen Pesos. Präsentationsentwurf.',again:'Eröffnungshinweis erneut anzeigen',
  r_title:'Tisch reservieren',r_date:'Datum',r_time:'Uhrzeit',r_people:'Personen',r_name:'Name',r_note:'Anmerkung (optional)',
  r_wa:'Per WhatsApp senden',r_toteat:'Online mit Toteat reservieren',r_toteat_off:'Online-Reservierung mit Toteat: noch nicht aktiv',
  r_nonum:'Entwurf: Die WhatsApp-Nummer des Restaurants fehlt noch. WhatsApp fragt nach einem Kontakt.',
  r_closed:'An diesem Tag ist das Restaurant geschlossen. Wählen Sie Mittwoch bis Sonntag.',
  r_msg:(d)=>`Hallo 420, ich möchte einen Tisch für ${d.p} Person(en) am ${d.d} um ${d.t} reservieren. Name: ${d.n}.${d.c?' '+d.c:''}`,
  close:'Schließen',p_cta:'Tisch reservieren'}
};
/* Contenido de ejemplo: lo escribirá el restaurante desde el panel */
Object.assign(T.es, {"nav_hours": "Horarios", "nav_place": "Ubicación", "book": "Reserva", "book_table": "Reserva", "p_cta": "Reserva", "ev_btn": "Planifica tu evento", "ev_title": "Planifica tu evento", "ev_note": "Es una solicitud sujeta a nuestra aprobación, no una reserva confirmada.", "ev_date": "Fecha deseada", "ev_people": "Personas", "ev_type": "Tipo de evento", "ev_desc": "Cuéntanos de qué se trata", "ev_msg": "Hola 420, quiero solicitar un evento", "local_sub": "El punto de encuentro de la comunidad outdoor", "local_title": "El local", "friends_title": "Amigos del 420", "friends_sub": "Clubes, agrupaciones y deportistas cercanos a la casa.", "contact_title": "Contáctanos", "h_local": "Local", "h_kitchen": "Cocina", "tbc": "Por confirmar", "email": "Correo", "phone": "Teléfono / WhatsApp", "pet": "Pet friendly", "soon_h": ""});
Object.assign(T.en, {"nav_hours": "Hours", "nav_place": "Location", "book": "Book", "book_table": "Book", "p_cta": "Book", "ev_btn": "Plan your event", "ev_title": "Plan your event", "ev_note": "This is a request subject to our approval, not a confirmed booking.", "ev_date": "Preferred date", "ev_people": "Guests", "ev_type": "Type of event", "ev_desc": "Tell us about it", "ev_msg": "Hi 420, I would like to request an event", "local_sub": "Where the outdoor community meets", "local_title": "The place", "friends_title": "Friends of 420", "friends_sub": "Clubs, groups and athletes close to the house.", "contact_title": "Contact us", "h_local": "Restaurant", "h_kitchen": "Kitchen", "tbc": "To be confirmed", "email": "Email", "phone": "Phone / WhatsApp", "pet": "Pet friendly", "soon_h": ""});
Object.assign(T.pt, {"nav_hours": "Horários", "nav_place": "Localização", "book": "Reserva", "book_table": "Reserva", "p_cta": "Reserva", "ev_btn": "Planeje seu evento", "ev_title": "Planeje seu evento", "ev_note": "É uma solicitação sujeita à nossa aprovação, não uma reserva confirmada.", "ev_date": "Data desejada", "ev_people": "Pessoas", "ev_type": "Tipo de evento", "ev_desc": "Conte-nos do que se trata", "ev_msg": "Olá 420, quero solicitar um evento", "local_sub": "O ponto de encontro da comunidade outdoor", "local_title": "A casa", "friends_title": "Amigos do 420", "friends_sub": "Clubes, grupos e atletas próximos da casa.", "contact_title": "Fale conosco", "h_local": "Salão", "h_kitchen": "Cozinha", "tbc": "A confirmar", "email": "E-mail", "phone": "Telefone / WhatsApp", "pet": "Pet friendly", "soon_h": ""});
Object.assign(T.fr, {"nav_hours": "Horaires", "nav_place": "Accès", "book": "Réserver", "book_table": "Réserver", "p_cta": "Réserver", "ev_btn": "Votre événement", "ev_title": "Organisez votre événement", "ev_note": "C’est une demande soumise à notre accord, pas une réservation confirmée.", "ev_date": "Date souhaitée", "ev_people": "Personnes", "ev_type": "Type d’événement", "ev_desc": "Décrivez-nous votre projet", "ev_msg": "Bonjour 420, je souhaite proposer un événement", "local_sub": "Le rendez-vous de la communauté outdoor", "local_title": "La maison", "friends_title": "Les amis du 420", "friends_sub": "Clubs, associations et sportifs proches de la maison.", "contact_title": "Contactez-nous", "h_local": "Salle", "h_kitchen": "Cuisine", "tbc": "À confirmer", "email": "E-mail", "phone": "Téléphone / WhatsApp", "pet": "Pet friendly", "soon_h": ""});
Object.assign(T.de, {"nav_hours": "Zeiten", "nav_place": "Anfahrt", "book": "Reservieren", "book_table": "Reservieren", "p_cta": "Reservieren", "ev_btn": "Dein Event", "ev_title": "Plane dein Event", "ev_note": "Dies ist eine Anfrage, die wir bestätigen müssen, noch keine Reservierung.", "ev_date": "Wunschdatum", "ev_people": "Personen", "ev_type": "Art des Events", "ev_desc": "Erzähl uns davon", "ev_msg": "Hallo 420, ich möchte ein Event anfragen", "local_sub": "Der Treffpunkt der Outdoor-Community", "local_title": "Das Lokal", "friends_title": "Freunde des 420", "friends_sub": "Clubs, Gruppen und Sportler, die uns nahestehen.", "contact_title": "Kontakt", "h_local": "Lokal", "h_kitchen": "Küche", "tbc": "Wird bestätigt", "email": "E-Mail", "phone": "Telefon / WhatsApp", "pet": "Haustiere willkommen", "soon_h": ""});
Object.assign(T.es, {h_local:'Local', h_kitchen:'Cierre de cocina'});
Object.assign(T.en, {h_local:'Open', h_kitchen:'Kitchen closes'});
Object.assign(T.pt, {h_local:'Salão', h_kitchen:'Fecha a cozinha'});
Object.assign(T.fr, {h_local:'Salle', h_kitchen:'Fermeture cuisine'});
Object.assign(T.de, {h_local:'Lokal', h_kitchen:'Küche schliesst'});
Object.assign(T.es, {today_open:'Hoy abrimos de 09:00 a 00:00', open:'Hoy abrimos de 09:00 a 00:00'});
Object.assign(T.en, {today_open:'Open today, 09:00 to 00:00', open:'Open today, 09:00 to 00:00'});
Object.assign(T.pt, {today_open:'Hoje abrimos das 09:00 às 00:00', open:'Hoje abrimos das 09:00 às 00:00'});
Object.assign(T.fr, {today_open:'Ouvert aujourd’hui de 09:00 à 00:00', open:'Ouvert aujourd’hui de 09:00 à 00:00'});
Object.assign(T.de, {today_open:'Heute von 09:00 bis 00:00 geöffnet', open:'Heute von 09:00 bis 00:00 geöffnet'});
Object.assign(T.es, {pets_text:"En 420 Restobar, tus compañeros de 4 patas son siempre bienvenidos."});
Object.assign(T.en, {pets_text:"At 420 Restobar, your four-legged companions are always welcome."});
Object.assign(T.pt, {pets_text:"No 420 Restobar, os seus companheiros de 4 patas são sempre bem-vindos."});
Object.assign(T.fr, {pets_text:"Au 420 Restobar, vos compagnons à 4 pattes sont toujours les bienvenus."});
Object.assign(T.de, {pets_text:"Im 420 Restobar sind eure vierbeinigen Begleiter immer willkommen."});
