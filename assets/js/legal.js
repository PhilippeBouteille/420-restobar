/* Textos legales [es, en, pt, fr, de]. Borrador: falta que el restaurante los valide.
   Los datos del responsable se completan en config.js (CONFIG.legal). */
const LEGAL_DATE = '2026-12-08';
const S = (h, ...p) => ({h, p});

const LEGAL = {
 privacidad: {
  title: ['Privacidad y cookies','Privacy and cookies','Privacidade e cookies','Confidentialité et cookies','Datenschutz und Cookies'],
  sections: [
   S(['Responsable','Who is responsible','Responsável','Responsable','Verantwortlicher'], 'ID'),
   S(['Qué datos tratamos','What data we handle','Quais dados tratamos','Quelles données nous traitons','Welche Daten wir verarbeiten'],
     ['Este sitio no tiene cuentas de usuario, pagos ni base de datos propia. Al reservar, el formulario solo prepara un mensaje en tu dispositivo: nada se envía hasta que tú lo mandas por WhatsApp.',
      'This site has no user accounts, payments or database of its own. The booking form only drafts a message on your device: nothing is sent until you send it on WhatsApp.',
      'Este site não tem contas de usuário, pagamentos nem banco de dados próprio. O formulário de reserva apenas prepara uma mensagem no seu aparelho: nada é enviado até você mandar pelo WhatsApp.','Ce site n’a ni comptes utilisateurs, ni paiements, ni base de données propre. Le formulaire de réservation ne fait que préparer un message sur votre appareil : rien n’est envoyé tant que vous ne l’envoyez pas par WhatsApp.','Diese Website hat keine Benutzerkonten, Zahlungen oder eigene Datenbank. Das Reservierungsformular entwirft nur eine Nachricht auf Ihrem Gerät: Nichts wird gesendet, bevor Sie sie selbst per WhatsApp abschicken.'],
     ['Si lo mandas, el restaurante recibe tu número, tu nombre, la fecha, la hora, el número de personas y tu comentario.',
      'If you send it, the restaurant receives your number, name, date, time, party size and comment.',
      'Se você enviar, o restaurante recebe seu número, nome, data, horário, número de pessoas e comentário.','Si vous l’envoyez, le restaurant reçoit votre numéro, votre nom, la date, l’heure, le nombre de personnes et votre commentaire.','Wenn Sie sie senden, erhält das Restaurant Ihre Nummer, Ihren Namen, Datum, Uhrzeit, Personenzahl und Anmerkung.']),
   S(['Para qué los usamos','What we use it for','Para que usamos','À quoi elles servent','Wofür wir sie nutzen'],
     ['Solo para gestionar tu reserva y responderte, durante el tiempo necesario para ello. No vendemos ni cedemos tus datos, ni los usamos para publicidad.',
      'Only to manage your booking and reply to you, for as long as that requires. We do not sell or pass on your data, or use it for advertising.',
      'Somente para gerenciar sua reserva e responder, pelo tempo necessário para isso. Não vendemos nem repassamos seus dados, nem os usamos para publicidade.','Uniquement à gérer votre réservation et à vous répondre, le temps nécessaire. Nous ne vendons ni ne cédons vos données, et ne les utilisons pas à des fins publicitaires.','Nur zur Bearbeitung Ihrer Reservierung und für die Antwort, so lange wie dafür nötig. Wir verkaufen oder übermitteln Ihre Daten nicht und nutzen sie nicht für Werbung.']),
   S(['Cookies y almacenamiento en tu navegador','Cookies and browser storage','Cookies e armazenamento no navegador','Cookies et stockage dans le navigateur','Cookies und Speicherung im Browser'],
     ['El sitio no instala cookies de seguimiento, analítica ni publicidad. Guarda en tu navegador tres preferencias técnicas, que no te identifican:',
      'The site sets no tracking, analytics or advertising cookies. It stores three technical preferences in your browser, none of which identifies you:',
      'O site não instala cookies de rastreamento, análise ou publicidade. Guarda no seu navegador três preferências técnicas, que não identificam você:','Le site n’installe aucun cookie de suivi, d’analyse ou de publicité. Il enregistre dans votre navigateur trois préférences techniques qui ne vous identifient pas :','Die Website setzt keine Tracking-, Analyse- oder Werbecookies. Sie speichert in Ihrem Browser drei technische Einstellungen, die Sie nicht identifizieren:'],
     ['r420_lang: el idioma elegido. r420_aviso: que ya cerraste el aviso de cookies. r420_promo: que ya viste el anuncio de apertura (se borra al cerrar la pestaña).',
      'r420_lang: your chosen language. r420_aviso: that you closed the cookie notice. r420_promo: that you saw the opening announcement (cleared when you close the tab).',
      'r420_lang: o idioma escolhido. r420_aviso: que você fechou o aviso de cookies. r420_promo: que você viu o anúncio de abertura (apagado ao fechar a aba).','r420_lang : la langue choisie. r420_aviso : l’avis sur les cookies a été fermé. r420_promo : l’annonce d’ouverture a été vue (effacé à la fermeture de l’onglet).','r420_lang: die gewählte Sprache. r420_aviso: der Cookie-Hinweis wurde geschlossen. r420_promo: der Eröffnungshinweis wurde gesehen (wird beim Schließen des Tabs gelöscht).'],
     ['Puedes borrarlas cuando quieras desde la configuración de tu navegador.',
      'You can delete them at any time in your browser settings.',
      'Você pode apagá-las quando quiser nas configurações do navegador.','Vous pouvez les effacer à tout moment dans les réglages de votre navigateur.','Sie können sie jederzeit in den Browsereinstellungen löschen.']),
   S(['Servicios de terceros','Third-party services','Serviços de terceiros','Services tiers','Dienste Dritter'],
     ['El sitio está alojado en Vercel, que registra datos técnicos de conexión (como la dirección IP) para entregar las páginas y protegerlas.',
      'The site is hosted by Vercel, which logs technical connection data (such as IP address) to deliver and protect the pages.',
      'O site é hospedado na Vercel, que registra dados técnicos de conexão (como o endereço IP) para entregar e proteger as páginas.','Le site est hébergé par Vercel, qui enregistre des données techniques de connexion (comme l’adresse IP) pour fournir et protéger les pages.','Die Website wird bei Vercel gehostet. Vercel protokolliert technische Verbindungsdaten (etwa die IP-Adresse), um die Seiten auszuliefern und zu schützen.'],
     ['Los enlaces a WhatsApp, Instagram, Google Maps, Google Reseñas, Tripadvisor o Toteat abren servicios externos con sus propias políticas de privacidad.',
      'Links to WhatsApp, Instagram, Google Maps, Google Reviews, Tripadvisor or Toteat open external services with their own privacy policies.',
      'Os links para WhatsApp, Instagram, Google Maps, avaliações do Google, Tripadvisor ou Toteat abrem serviços externos com políticas próprias.','Les liens vers WhatsApp, Instagram, Google Maps, les avis Google, Tripadvisor ou Toteat ouvrent des services externes avec leurs propres politiques de confidentialité.','Links zu WhatsApp, Instagram, Google Maps, Google-Bewertungen, Tripadvisor oder Toteat führen zu externen Diensten mit eigenen Datenschutzrichtlinien.']),
   S(['Tus derechos','Your rights','Seus direitos','Vos droits','Ihre Rechte'],
     ['Según la Ley 19.628 puedes pedir saber qué datos tuyos tenemos, corregirlos, eliminarlos o bloquearlos. Escríbenos al correo indicado arriba. La Ley 21.719, que amplía estos derechos, rige desde el 15 de octubre de 2027.',
      'Under Chilean Law 19.628 you may ask what data we hold about you and have it corrected, deleted or blocked. Write to the email above. Law 21.719, which extends these rights, applies from 15 October 2027.',
      'Pela Lei chilena 19.628 você pode pedir para saber quais dados seus temos, corrigi-los, eliminá-los ou bloqueá-los. Escreva para o e-mail acima. A Lei 21.719, que amplia esses direitos, vale a partir de 15 de outubro de 2027.','Selon la loi chilienne 19.628, vous pouvez demander quelles données nous détenons sur vous, les faire corriger, supprimer ou bloquer. Écrivez à l’e-mail ci-dessus. La loi 21.719, qui élargit ces droits, s’applique à partir du 15 octobre 2027.','Nach dem chilenischen Gesetz 19.628 können Sie Auskunft über Ihre Daten verlangen und sie berichtigen, löschen oder sperren lassen. Schreiben Sie an die oben genannte E-Mail-Adresse. Das Gesetz 21.719, das diese Rechte erweitert, gilt ab dem 15. Oktober 2027.'])
  ]
 },
 condiciones: {
  title: ['Condiciones de uso','Terms of use','Condições de uso','Conditions d’utilisation','Nutzungsbedingungen'],
  sections: [
   S(['Responsable','Who is responsible','Responsável','Responsable','Verantwortlicher'], 'ID'),
   S(['Qué es este sitio','What this site is','O que é este site','Ce qu’est ce site','Was diese Website ist'],
     ['Un sitio informativo sobre 420 Restobar: carta, novedades, ubicación y solicitud de reservas. No vende productos ni recibe pagos.',
      'An information site about 420 Restobar: menu, news, location and booking requests. It sells nothing and takes no payments.',
      'Um site informativo sobre o 420 Restobar: cardápio, novidades, localização e pedidos de reserva. Não vende produtos nem recebe pagamentos.','Un site d’information sur 420 Restobar : carte, actualités, accès et demandes de réservation. Il ne vend rien et n’encaisse aucun paiement.','Eine Informationsseite über das 420 Restobar: Speisekarte, Neuigkeiten, Lage und Reservierungsanfragen. Sie verkauft nichts und nimmt keine Zahlungen an.']),
   S(['Carta y precios','Menu and prices','Cardápio e preços','Carte et prix','Speisekarte und Preise'],
     ['Los precios están en pesos chilenos. La disponibilidad de platos y productos puede variar según el día y la temporada. Las fotos e íconos son ilustrativos.',
      'Prices are in Chilean pesos. Availability of dishes and products may vary by day and season. Photos and icons are illustrative.',
      'Os preços estão em pesos chilenos. A disponibilidade de pratos e produtos pode variar conforme o dia e a temporada. Fotos e ícones são ilustrativos.','Les prix sont en pesos chiliens. La disponibilité des plats et produits peut varier selon le jour et la saison. Les photos et icônes sont illustratives.','Die Preise sind in chilenischen Pesos. Die Verfügbarkeit von Gerichten und Produkten kann je nach Tag und Saison variieren. Fotos und Symbole dienen der Illustration.'],
     ['Si tienes alergias o restricciones alimentarias, avisa antes de pedir: las descripciones pueden no nombrar todos los ingredientes.',
      'If you have allergies or dietary restrictions, tell us before ordering: descriptions may not name every ingredient.',
      'Se você tem alergias ou restrições alimentares, avise antes de pedir: as descrições podem não citar todos os ingredientes.','En cas d’allergie ou de restriction alimentaire, prévenez avant de commander : les descriptions peuvent ne pas citer tous les ingrédients.','Bei Allergien oder Ernährungseinschränkungen sagen Sie bitte vor der Bestellung Bescheid: Die Beschreibungen nennen möglicherweise nicht alle Zutaten.']),
   S(['Reservas','Bookings','Reservas','Réservations','Reservierungen'],
     ['El mensaje de WhatsApp es una solicitud. La reserva queda hecha cuando el restaurante la confirma. Si no puedes venir, avisa por el mismo medio.',
      'The WhatsApp message is a request. The booking is made once the restaurant confirms it. If you cannot come, please tell us the same way.',
      'A mensagem de WhatsApp é um pedido. A reserva está feita quando o restaurante confirma. Se não puder vir, avise pelo mesmo canal.','Le message WhatsApp est une demande. La réservation est faite quand le restaurant la confirme. En cas d’empêchement, prévenez par le même moyen.','Die WhatsApp-Nachricht ist eine Anfrage. Die Reservierung gilt, sobald das Restaurant sie bestätigt. Falls Sie nicht kommen können, geben Sie bitte auf demselben Weg Bescheid.']),
   S(['Alcohol','Alcohol','Álcool','Alcool','Alkohol'],
     ['Prohibida la venta de bebidas alcohólicas a menores de 18 años. El consumo nocivo de alcohol daña tu salud.',
      'Alcohol is not sold to anyone under 18. Harmful drinking damages your health.',
      'É proibida a venda de bebidas alcoólicas a menores de 18 anos. O consumo nocivo de álcool prejudica sua saúde.','Vente de boissons alcoolisées interdite aux moins de 18 ans. L’abus d’alcool nuit à la santé.','Kein Verkauf alkoholischer Getränke an Personen unter 18 Jahren. Übermäßiger Alkoholkonsum schadet der Gesundheit.']),
   S(['Contenidos y enlaces','Content and links','Conteúdos e links','Contenus et liens','Inhalte und Links'],
     ['Los textos, el logo y las imágenes pertenecen a 420 Restobar o a sus autores y no pueden reutilizarse sin permiso. No controlamos el contenido de los sitios externos enlazados.',
      'Text, logo and images belong to 420 Restobar or their authors and may not be reused without permission. We do not control the content of linked external sites.',
      'Textos, logo e imagens pertencem ao 420 Restobar ou a seus autores e não podem ser reutilizados sem permissão. Não controlamos o conteúdo dos sites externos vinculados.','Les textes, le logo et les images appartiennent à 420 Restobar ou à leurs auteurs et ne peuvent être réutilisés sans autorisation. Nous ne contrôlons pas le contenu des sites externes liés.','Texte, Logo und Bilder gehören dem 420 Restobar oder ihren Urhebern und dürfen nicht ohne Erlaubnis weiterverwendet werden. Auf die Inhalte verlinkter externer Seiten haben wir keinen Einfluss.']),
   S(['Ley aplicable','Governing law','Lei aplicável','Droit applicable','Anwendbares Recht'],
     ['Se aplica la ley chilena. Estas condiciones no limitan los derechos que te reconoce la Ley 19.496 de protección de los consumidores.',
      'Chilean law applies. These terms do not limit your rights under Law 19.496 on consumer protection.',
      'Aplica-se a lei chilena. Estas condições não limitam os direitos garantidos pela Lei 19.496 de defesa do consumidor.','La loi chilienne s’applique. Ces conditions ne limitent pas les droits que vous reconnaît la loi 19.496 sur la protection des consommateurs.','Es gilt chilenisches Recht. Diese Bedingungen schränken Ihre Rechte nach dem Verbraucherschutzgesetz 19.496 nicht ein.'])
  ]
 }
};
