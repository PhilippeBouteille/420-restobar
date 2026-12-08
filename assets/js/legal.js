/* Textos legales [es, en, pt]. Borrador: falta que el restaurante los valide.
   Los datos del responsable se completan en config.js (CONFIG.legal). */
const LEGAL_DATE = '2026-12-08';
const S = (h, ...p) => ({h, p});

const LEGAL = {
 privacidad: {
  title: ['Privacidad y cookies','Privacy and cookies','Privacidade e cookies'],
  sections: [
   S(['Responsable','Who is responsible','Responsável'], 'ID'),
   S(['Qué datos tratamos','What data we handle','Quais dados tratamos'],
     ['Este sitio no tiene cuentas de usuario, pagos ni base de datos propia. Al reservar, el formulario solo prepara un mensaje en tu dispositivo: nada se envía hasta que tú lo mandas por WhatsApp.',
      'This site has no user accounts, payments or database of its own. The booking form only drafts a message on your device: nothing is sent until you send it on WhatsApp.',
      'Este site não tem contas de usuário, pagamentos nem banco de dados próprio. O formulário de reserva apenas prepara uma mensagem no seu aparelho: nada é enviado até você mandar pelo WhatsApp.'],
     ['Si lo mandas, el restaurante recibe tu número, tu nombre, la fecha, la hora, el número de personas y tu comentario.',
      'If you send it, the restaurant receives your number, name, date, time, party size and comment.',
      'Se você enviar, o restaurante recebe seu número, nome, data, horário, número de pessoas e comentário.']),
   S(['Para qué los usamos','What we use it for','Para que usamos'],
     ['Solo para gestionar tu reserva y responderte, durante el tiempo necesario para ello. No vendemos ni cedemos tus datos, ni los usamos para publicidad.',
      'Only to manage your booking and reply to you, for as long as that requires. We do not sell or pass on your data, or use it for advertising.',
      'Somente para gerenciar sua reserva e responder, pelo tempo necessário para isso. Não vendemos nem repassamos seus dados, nem os usamos para publicidade.']),
   S(['Cookies y almacenamiento en tu navegador','Cookies and browser storage','Cookies e armazenamento no navegador'],
     ['El sitio no instala cookies de seguimiento, analítica ni publicidad. Guarda en tu navegador tres preferencias técnicas, que no te identifican:',
      'The site sets no tracking, analytics or advertising cookies. It stores three technical preferences in your browser, none of which identifies you:',
      'O site não instala cookies de rastreamento, análise ou publicidade. Guarda no seu navegador três preferências técnicas, que não identificam você:'],
     ['r420_lang: el idioma elegido. r420_aviso: que ya cerraste el aviso de cookies. r420_promo: que ya viste el anuncio de apertura (se borra al cerrar la pestaña).',
      'r420_lang: your chosen language. r420_aviso: that you closed the cookie notice. r420_promo: that you saw the opening announcement (cleared when you close the tab).',
      'r420_lang: o idioma escolhido. r420_aviso: que você fechou o aviso de cookies. r420_promo: que você viu o anúncio de abertura (apagado ao fechar a aba).'],
     ['Puedes borrarlas cuando quieras desde la configuración de tu navegador.',
      'You can delete them at any time in your browser settings.',
      'Você pode apagá-las quando quiser nas configurações do navegador.']),
   S(['Servicios de terceros','Third-party services','Serviços de terceiros'],
     ['El sitio está alojado en Vercel, que registra datos técnicos de conexión (como la dirección IP) para entregar las páginas y protegerlas.',
      'The site is hosted by Vercel, which logs technical connection data (such as IP address) to deliver and protect the pages.',
      'O site é hospedado na Vercel, que registra dados técnicos de conexão (como o endereço IP) para entregar e proteger as páginas.'],
     ['Los enlaces a WhatsApp, Instagram, Google Maps, Google Reseñas, Tripadvisor o Toteat abren servicios externos con sus propias políticas de privacidad.',
      'Links to WhatsApp, Instagram, Google Maps, Google Reviews, Tripadvisor or Toteat open external services with their own privacy policies.',
      'Os links para WhatsApp, Instagram, Google Maps, avaliações do Google, Tripadvisor ou Toteat abrem serviços externos com políticas próprias.']),
   S(['Tus derechos','Your rights','Seus direitos'],
     ['Según la Ley 19.628 puedes pedir saber qué datos tuyos tenemos, corregirlos, eliminarlos o bloquearlos. Escríbenos al correo indicado arriba. La Ley 21.719, que amplía estos derechos, rige desde el 15 de octubre de 2027.',
      'Under Chilean Law 19.628 you may ask what data we hold about you and have it corrected, deleted or blocked. Write to the email above. Law 21.719, which extends these rights, applies from 15 October 2027.',
      'Pela Lei chilena 19.628 você pode pedir para saber quais dados seus temos, corrigi-los, eliminá-los ou bloqueá-los. Escreva para o e-mail acima. A Lei 21.719, que amplia esses direitos, vale a partir de 15 de outubro de 2027.'])
  ]
 },
 condiciones: {
  title: ['Condiciones de uso','Terms of use','Condições de uso'],
  sections: [
   S(['Responsable','Who is responsible','Responsável'], 'ID'),
   S(['Qué es este sitio','What this site is','O que é este site'],
     ['Un sitio informativo sobre 420 Restobar: carta, novedades, ubicación y solicitud de reservas. No vende productos ni recibe pagos.',
      'An information site about 420 Restobar: menu, news, location and booking requests. It sells nothing and takes no payments.',
      'Um site informativo sobre o 420 Restobar: cardápio, novidades, localização e pedidos de reserva. Não vende produtos nem recebe pagamentos.']),
   S(['Carta y precios','Menu and prices','Cardápio e preços'],
     ['Los precios están en pesos chilenos. La disponibilidad de platos y productos puede variar según el día y la temporada. Las fotos e íconos son ilustrativos.',
      'Prices are in Chilean pesos. Availability of dishes and products may vary by day and season. Photos and icons are illustrative.',
      'Os preços estão em pesos chilenos. A disponibilidade de pratos e produtos pode variar conforme o dia e a temporada. Fotos e ícones são ilustrativos.'],
     ['Si tienes alergias o restricciones alimentarias, avisa antes de pedir: las descripciones pueden no nombrar todos los ingredientes.',
      'If you have allergies or dietary restrictions, tell us before ordering: descriptions may not name every ingredient.',
      'Se você tem alergias ou restrições alimentares, avise antes de pedir: as descrições podem não citar todos os ingredientes.']),
   S(['Reservas','Bookings','Reservas'],
     ['El mensaje de WhatsApp es una solicitud. La reserva queda hecha cuando el restaurante la confirma. Si no puedes venir, avisa por el mismo medio.',
      'The WhatsApp message is a request. The booking is made once the restaurant confirms it. If you cannot come, please tell us the same way.',
      'A mensagem de WhatsApp é um pedido. A reserva está feita quando o restaurante confirma. Se não puder vir, avise pelo mesmo canal.']),
   S(['Alcohol','Alcohol','Álcool'],
     ['Prohibida la venta de bebidas alcohólicas a menores de 18 años. El consumo nocivo de alcohol daña tu salud.',
      'Alcohol is not sold to anyone under 18. Harmful drinking damages your health.',
      'É proibida a venda de bebidas alcoólicas a menores de 18 anos. O consumo nocivo de álcool prejudica sua saúde.']),
   S(['Contenidos y enlaces','Content and links','Conteúdos e links'],
     ['Los textos, el logo y las imágenes pertenecen a 420 Restobar o a sus autores y no pueden reutilizarse sin permiso. No controlamos el contenido de los sitios externos enlazados.',
      'Text, logo and images belong to 420 Restobar or their authors and may not be reused without permission. We do not control the content of linked external sites.',
      'Textos, logo e imagens pertencem ao 420 Restobar ou a seus autores e não podem ser reutilizados sem permissão. Não controlamos o conteúdo dos sites externos vinculados.']),
   S(['Ley aplicable','Governing law','Lei aplicável'],
     ['Se aplica la ley chilena. Estas condiciones no limitan los derechos que te reconoce la Ley 19.496 de protección de los consumidores.',
      'Chilean law applies. These terms do not limit your rights under Law 19.496 on consumer protection.',
      'Aplica-se a lei chilena. Estas condições não limitam os direitos garantidos pela Lei 19.496 de defesa do consumidor.'])
  ]
 }
};
