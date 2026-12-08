/* Carta 420 Restobar, transcrita de "420_Menú_Español.pdf" y "English_Menu.pdf". Precios en CLP (los de la carta en español).
   Texto traducible: [es, en, pt, fr, de]. En la fase 2 estos datos vienen de Supabase. */
const I = (n, p, d, x) => ({ n, p: [].concat(p), d, x });
const MENU = [
 { id:'hamburguesas', icon:'burger', theme:'pine', face:'block',
   name:['Hamburguesas','Burgers','Hambúrgueres','Burgers','Burger'],
   note:['Acompañadas de papas rústicas. Todas tienen opción vegetariana.',
         'Served with rustic fries. All burgers have a vegetarian option.',
         'Acompanhados de batatas rústicas. Todos têm opção vegetariana.',
         'Servis avec des frites rustiques. Tous existent en version végétarienne.',
         'Mit rustikalen Pommes. Alle Burger gibt es auch vegetarisch.'],
   groups:[{ items:[
    I('Maitenal',10400,['Queso cheddar, cebolla morada, lechuga, tomate fresco, pepinillos y mayonesa de la casa.','Cheddar cheese, red onion, lettuce, fresh tomato, pickles & house-made mayonnaise.','Queijo cheddar, cebola roxa, alface, tomate fresco, picles e maionese da casa.','Cheddar, oignon rouge, laitue, tomate fraîche, cornichons et mayonnaise maison.','Cheddar, rote Zwiebel, Salat, frische Tomate, Gewürzgurken und hausgemachte Mayonnaise.']),
    I('Alero',10400,['Tocino, queso cheddar, cebolla caramelizada, tomate confitado, pepinillos y mayonesa picante.','Bacon, cheddar cheese, caramelized onion, caramelized tomato, pickles & spicy mayonnaise.','Bacon, queijo cheddar, cebola caramelizada, tomate confitado, picles e maionese picante.','Bacon, cheddar, oignon caramélisé, tomate confite, cornichons et mayonnaise piquante.','Bacon, Cheddar, karamellisierte Zwiebel, confierte Tomate, Gewürzgurken und scharfe Mayonnaise.']),
    I('Rincón Campero',12400,['Tocino, queso cheddar, cebolla morada, huevo frito, BBQ y mayonesa de la casa.','Bacon, cheddar cheese, red onion, fried egg, BBQ & house-made mayonnaise.','Bacon, queijo cheddar, cebola roxa, ovo frito, molho barbecue e maionese da casa.','Bacon, cheddar, oignon rouge, œuf au plat, sauce barbecue et mayonnaise maison.','Bacon, Cheddar, rote Zwiebel, Spiegelei, BBQ-Sauce und hausgemachte Mayonnaise.']),
    I('Águila',11200,['Tocino, queso mantecoso, tomates confitados, pesto y mayonesa de ajo.','Bacon, cheddar cheese, caramelized tomato, basil pesto & garlic mayonnaise.','Bacon, queijo mantecoso, tomates confitados, pesto e maionese de alho.','Bacon, fromage mantecoso, tomates confites, pesto et mayonnaise à l’ail.','Bacon, Mantecoso-Käse, confierte Tomaten, Pesto und Knoblauchmayonnaise.']),
    I('Aeródromo',11700,['Queso de cabra, pepino, chutney de morrón caramelizado y aliñado, rúcula y mayonesa de la casa.','Goat cheese, cucumber, chutney (caramelized & seasoned bell pepper), arugula & house-made mayonnaise.','Queijo de cabra, pepino, chutney de pimentão caramelizado, rúcula e maionese da casa.','Fromage de chèvre, concombre, chutney de poivron caramélisé et assaisonné, roquette et mayonnaise maison.','Ziegenkäse, Gurke, Chutney aus karamellisierter, gewürzter Paprika, Rucola und hausgemachte Mayonnaise.']),
    I('Vista Tehuelche',11700,['Tocino, queso cheddar, champiñones en mantequilla y ajo, tomates confitados, pepinillos, mostaza y mayonesa de la casa.','Bacon, cheddar cheese, mushrooms in butter & garlic, candied tomato, pickles, mustard & house-made mayonnaise.','Bacon, queijo cheddar, cogumelos na manteiga e alho, tomates confitados, picles, mostarda e maionese da casa.','Bacon, cheddar, champignons au beurre et à l’ail, tomates confites, cornichons, moutarde et mayonnaise maison.','Bacon, Cheddar, Champignons in Knoblauchbutter, confierte Tomaten, Gewürzgurken, Senf und hausgemachte Mayonnaise.']),
    I('El Puma',12400,['Queso azul, jamón serrano, tomate confitado, chutney, rúcula y mayonesa de la casa.','Blue cheese, serrano ham, caramelized tomato, chutney, arugula & house-made mayonnaise.','Queijo azul, presunto serrano, tomate confitado, chutney, rúcula e maionese da casa.','Fromage bleu, jambon serrano, tomate confite, chutney, roquette et mayonnaise maison.','Blauschimmelkäse, Serrano-Schinken, confierte Tomate, Chutney, Rucola und hausgemachte Mayonnaise.'])
   ]}]},
 { id:'pizzas', icon:'pizza', theme:'pine', face:'block',
   name:['Pizzas','Pizzas','Pizzas','Pizzas','Pizzas'],
   note:['Tamaño único de 30 cm.','One size, 30 cm.','Tamanho único de 30 cm.','Taille unique de 30 cm.','Eine Größe: 30 cm.'],
   groups:[{ items:[
    I('Margarita',15200,['Salsa de tomate y queso con tomates cherry y pesto de albahaca.','Tomato sauce & mozzarella with cherry tomato & basil pesto.','Molho de tomate e queijo com tomate-cereja e pesto de manjericão.','Sauce tomate et fromage, tomates cerises et pesto de basilic.','Tomatensauce und Käse mit Kirschtomaten und Basilikumpesto.']),
    I('Pepperoni',14000,['Salsa de tomate, queso, pepperoni y cebolla caramelizada.','Tomato sauce & mozzarella with pepperoni & caramelized onion.','Molho de tomate, queijo, pepperoni e cebola caramelizada.','Sauce tomate, fromage, pepperoni et oignon caramélisé.','Tomatensauce, Käse, Pepperoni-Salami und karamellisierte Zwiebel.']),
    I('Portobello',16500,['Salsa de tomate y queso con carne de res, tomates confitados y setas portobello.','Tomato sauce & mozzarella with shredded beef, caramelized tomato & portobello mushrooms.','Molho de tomate e queijo com carne bovina, tomates confitados e cogumelos portobello.','Sauce tomate et fromage, bœuf, tomates confites et champignons portobello.','Tomatensauce und Käse mit Rindfleisch, confierten Tomaten und Portobello-Pilzen.'],
      ['Opción morilla solo en temporada: + $900','Morel option (seasonal only): + $900','Opção com morchella só na temporada: + $900','Option morilles, en saison seulement : + $900','Mit Morcheln, nur in der Saison: + $900']),
    I('Camarones',16000,['Salsa de tomate y queso con camarones al ajo, cilantro y toque de limón.','Tomato sauce & mozzarella with garlic shrimp, cilantro & a touch of lemon.','Molho de tomate e queijo com camarões ao alho, coentro e um toque de limão.','Sauce tomate et fromage, crevettes à l’ail, coriandre et une touche de citron.','Tomatensauce und Käse mit Knoblauchgarnelen, Koriander und einem Hauch Zitrone.']),
    I('Patagona',16500,['Salsa de tomate, queso, mechada de cordero y rúcula.','Tomato sauce & mozzarella with shredded lamb & arugula.','Molho de tomate, queijo, cordeiro desfiado e rúcula.','Sauce tomate, fromage, agneau effiloché et roquette.','Tomatensauce, Käse, gezupftes Lamm und Rucola.'])
   ]}]},
 { id:'papas', icon:'fries', theme:'mustard', face:'block',
   name:['Papas rústicas','Rustic fries','Batatas rústicas','Frites rustiques','Rustikale Pommes'],
   note:['Porción individual o para compartir.','Small or large portion.','Porção individual ou para compartilhar.','Portion individuelle ou à partager.','Einzelportion oder zum Teilen.'],
   cols:[['Individual','Small portion','Individual','Individuelle','Einzeln'],['Para compartir','Large portion','Para compartilhar','À partager','Zum Teilen']],
   groups:[{ items:[
    I(['Papas simples','Papas simples','Batatas simples','Frites nature','Pommes pur'],[4500,6000],['Papas rústicas sin acompañamientos.','Rustic fries unaccompanied.','Batatas rústicas sem acompanhamentos.','Frites rustiques sans garniture.','Rustikale Pommes ohne Beilage.']),
    I('Bravas',[5200,6400],['Papas rústicas con merkén y mayonesa picante de la casa.','Rustic fries with merkén & house-made mayonnaise.','Batatas rústicas com merkén (pimenta defumada mapuche) e maionese picante da casa.','Frites rustiques au merkén (piment fumé mapuche) et mayonnaise piquante maison.','Rustikale Pommes mit Merkén (geräucherter Mapuche-Chili) und scharfer Mayonnaise des Hauses.']),
    I(['Champiñón','Champi','Cogumelos','Champignons','Champignon'],[5500,6800],['Salsa cheddar, cebolla caramelizada, champiñón al ajo y cilantro.','Cheddar sauce, caramelized onion, portobello mushrooms & cilantro.','Molho cheddar, cebola caramelizada, cogumelos ao alho e coentro.','Sauce cheddar, oignon caramélisé, champignons à l’ail et coriandre.','Cheddarsauce, karamellisierte Zwiebel, Knoblauchchampignons und Koriander.']),
    I(['Chorizo y mechada','Chorizo y mechada','Chouriço e carne desfiada','Chorizo et bœuf effiloché','Chorizo und Pulled Beef'],[6400,7900],['Salsa cheddar, cebolla caramelizada, chorizo y mechada de vacuno.','Cheddar sauce, caramelized onion, sausage, shredded beef & cilantro.','Molho cheddar, cebola caramelizada, chouriço e carne bovina desfiada.','Sauce cheddar, oignon caramélisé, chorizo et bœuf effiloché.','Cheddarsauce, karamellisierte Zwiebel, Chorizo und gezupftes Rindfleisch.'])
   ]}]},
 { id:'autor', icon:'citrus', theme:'rust', face:'brush',
   name:['Coctelería de autor','Signature cocktails','Coquetéis autorais','Cocktails signature','Signature-Cocktails'],
   groups:[{ items:[
    I('El Chival',6200,['Jägermeister, jugo de naranja, ginger ale y espumante.','Jägermeister, orange juice, ginger ale and prosecco.','Jägermeister, suco de laranja, ginger ale e espumante.','Jägermeister, jus d’orange, ginger ale et vin mousseux.','Jägermeister, Orangensaft, Ginger Ale und Schaumwein.']),
    I('Patagonia Mule',6900,['Gin Patagón, ginger beer de la zona, limón y menta de la huerta.','Patagonian gin, ginger beer from the area, lemon and fresh mint from the garden.','Gin Patagón, ginger beer local, limão e hortelã da horta.','Gin Patagón, ginger beer de la région, citron et menthe du potager.','Patagón-Gin, Ginger Beer aus der Region, Zitrone und Minze aus dem Garten.']),
    I('Lago Verde',6800,['Vodka Gabrí, pepino, limón, jarabe de maqui y soda.','Patagonian vodka, cucumber, lemon, maqui syrup and soda.','Vodka Gabrí, pepino, limão, xarope de maqui e soda.','Vodka Gabrí, concombre, citron, sirop de maqui et eau gazeuse.','Gabrí-Wodka, Gurke, Zitrone, Maqui-Sirup und Soda.']),
    I('Caipi-Ruta Austral',7400,['Cachaça, limón sutil, azúcar flor y frutos rojos de la región.','Cachaça, Pica lemon, sugar and red fruits of the region.','Cachaça, limão-galego, açúcar de confeiteiro e frutas vermelhas da região.','Cachaça, citron vert, sucre glace et fruits rouges de la région.','Cachaça, Limette, Puderzucker und rote Früchte aus der Region.']),
    I('Amanita',7300,['Gabrí gin, jugo de limón, jarabe de frambuesa y romero, ginger beer.','Gabrí gin, lemon juice, raspberry/rosemary syrup, ginger beer from the area.','Gin Gabrí, suco de limão, xarope de framboesa e alecrim, ginger beer.','Gin Gabrí, jus de citron, sirop framboise et romarin, ginger beer.','Gabrí-Gin, Zitronensaft, Himbeer-Rosmarin-Sirup, Ginger Beer.']),
    I('Boletus',7300,['Jugo de piña, ron, ron de coco, Ramazzotti, limón y panela.','Pineapple juice, rum, coconut rum, Ramazzotti, lemon and panela.','Suco de abacaxi, rum, rum de coco, Ramazzotti, limão e rapadura.','Jus d’ananas, rhum, rhum coco, Ramazzotti, citron et sucre de canne complet.','Ananassaft, Rum, Kokosrum, Ramazzotti, Zitrone und Vollrohrzucker.'])
   ]}]},
 { id:'especiales', icon:'pint', theme:'rust', face:'brush',
   name:['Especiales 420','420 specials','Especiais 420','Spécialités 420','420 Spezialitäten'],
   groups:[
    { name:['Cerveza Sendas','Sendas beer','Cerveja Sendas','Bière Sendas','Sendas-Bier'], items:[I(['Cerveza Sendas','Sendas beer','Cerveja Sendas','Bière Sendas','Sendas-Bier'],5000,['Variedades en schop artesanal.','Varieties of artisanal draught beer.','Chope artesanal em várias versões.','Plusieurs variétés de pression artisanale.','Verschiedene Sorten vom Fass, handwerklich gebraut.'])]},
    { name:['Mócteles','Mocktails','Mocktails','Mocktails','Mocktails'], items:[I('Cold Brew Tonic',5700),I('Lago Verde 0°',6200),I('Calafate Trip',6800)]},
    { name:['Rejugos','Re-jugos','Rejugos','Rejugos','Rejugos'], items:[I(['Jugo de manzana regional','Regional apple juice','Suco de maçã da região','Jus de pomme de la région','Apfelsaft aus der Region'],4500)]},
    { name:['Kombucha Armóniko','Armóniko’s kombucha','Kombucha Armóniko','Kombucha Armóniko','Armóniko-Kombucha'], items:[I(['Kombucha Armóniko','Armóniko’s kombucha','Kombucha Armóniko','Kombucha Armóniko','Armóniko-Kombucha'],3400,['Bebida fermentada.','Fermented drink.','Bebida fermentada.','Boisson fermentée.','Fermentiertes Getränk.'])]}
   ]},
 { id:'cocteleria', icon:'rocks', theme:'cream', face:'brush',
   name:['Coctelería','Cocktails','Coquetéis','Cocktails','Cocktails'],
   groups:[
    { name:['Gin','Gin','Gin','Gin','Gin'], items:[I('London Mule',6700),I('Tom Collins',6500),I('Tropical Gin',6600),I('Gin Tonic',6100)]},
    { name:['Vodka','Vodka','Vodka','Vodka','Wodka'], items:[I('Moscow Mule',6900),I('Espresso Martini',6400),I('Vodka Tonic',5700)]},
    { name:['Ron blanco','White rum','Rum branco','Rhum blanc','Weißer Rum'], items:[I(['Mojito clásico','Classic mojito','Mojito clássico','Mojito classique','Klassischer Mojito'],6000),I(['Mojito sabor','Flavored mojito','Mojito com sabor','Mojito aromatisé','Mojito mit Geschmack'],6400)]},
    { name:['Tequila','Tequila','Tequila','Tequila','Tequila'], items:[I('Margarita',5900),I('Muleta',6800),I('Tequila Sour',6300)]},
    { name:['Pisco','Pisco','Pisco','Pisco','Pisco'], items:[I('Pisco Sour',4600),I('Sour Catedral',5900),I('Maqui Sour',5300),I('Calafate Sour',5300)]},
    { name:['Vino','Wine','Vinho','Vin','Wein'], items:[I('Carmenere Sour',6800),I(['Tinto de Verano','Summer red wine','Tinto de Verano','Tinto de Verano','Tinto de Verano'],5600)]},
    { name:['Spritz','Spritz','Spritz','Spritz','Spritz'], items:[I('Aperol',6400),I('Ramazzotti',6400),I('Ginzzotti',5600)]},
    { name:['Shots','Shots','Shots','Shots','Shots'], items:[I(['El Jimador (2)','Jimador tequila','El Jimador (2)','El Jimador (2)','El Jimador (2)'],6200),I('Jägermeister',4200),I(['Mezcal (2)','Mezcal experience','Mezcal (2)','Mezcal (2)','Mezcal (2)'],12400)]}
   ]},
 { id:'largos', icon:'tall', theme:'pine', face:'brush',
   name:['Tragos largos','Long drinks','Drinks longos','Long drinks','Longdrinks'],
   groups:[{ items:[I('Alto del Carmen 35',5000),I('Mistral 35',5600),I('Mistral 40',6800),I('Fernet',5000),I('Gabrí',7000),I('Absolut',6800),I('Havana Reserva',6400),I('Jack Daniels',6900),I('Chivas Regal 12',7400)]}]},
 { id:'vinos', icon:'wine', theme:'pine', face:'brush',
   name:['Vinos y cervezas','Wine and beer','Vinhos e cervejas','Vins et bières','Wein und Bier'],
   groups:[
    { name:['Vinos','Wine','Vinhos','Vins','Weine'], cols:[['750 cc','750 cc','750 ml','750 ml','750 ml'],['375 cc','375 cc','375 ml','375 ml','375 ml'],['185 cc','185 cc','185 ml','185 ml','185 ml']],
      items:[I(['Botellas Morandé','Morandé bottles','Garrafas Morandé','Bouteilles Morandé','Morandé-Flaschen'],[10200,7600,3900],['Carmenere, Cabernet Sauvignon y Sauvignon Blanc.','Carmenere, Cabernet Sauvignon and Sauvignon Blanc.','Carmenere, Cabernet Sauvignon e Sauvignon Blanc.','Carmenère, cabernet sauvignon et sauvignon blanc.','Carmenere, Cabernet Sauvignon und Sauvignon Blanc.'])]},
    { name:['Cerveza en botellín','Bottled beer','Cerveja long neck','Bière en bouteille','Flaschenbier'], items:[I(['Artesanal','Artisanal','Artesanal','Artisanale','Craft-Bier'],4000),I('Lager',3200),I(['0° alcohol','0° alcohol','Sem álcool','Sans alcool','Alkoholfrei'],2900)]}
   ]},
 { id:'frias', icon:'soda', theme:'pine', face:'brush',
   name:['Bebidas frías','Cold drinks','Bebidas geladas','Boissons fraîches','Kalte Getränke'],
   groups:[
    { name:['Bebidas','Can drinks','Refrigerantes','Sodas en canette','Dosengetränke'], items:[I('Coca-Cola',2500),I('Coca-Cola Zero',2500),I('Sprite',2500),I('Sprite Zero',2500)]},
    { name:['Limonadas','Lemonade','Limonadas','Citronnades','Limonaden'], items:[I(['Limonada natural','Natural lemonade','Limonada natural','Citronnade nature','Zitronenlimonade'],3500),I(['Limonada menta jengibre','Ginger mint lemonade','Limonada de hortelã e gengibre','Citronnade menthe gingembre','Ingwer-Minz-Limonade'],3500)]},
    { name:['Jugos naturales','Natural juice','Sucos naturais','Jus naturels','Frische Säfte'], items:[I(['Mango','Mango','Manga','Mangue','Mango'],4000),I(['Piña','Pineapple','Abacaxi','Ananas','Ananas'],4000),I(['Frutilla','Strawberry','Morango','Fraise','Erdbeere'],4000)]},
    { name:['Energéticas','Energy drinks','Energéticos','Boissons énergisantes','Energydrinks'], items:[I('Redbull',4200),I(['Redbull Light','Light Redbull','Redbull Light','Redbull Light','Redbull Light'],4200)]}
   ]},
 { id:'cafeteria', icon:'coffee', theme:'cream', face:'brush',
   name:['Cafetería','Coffee','Cafeteria','Cafés et thés','Kaffee und Tee'],
   groups:[
    { name:['Calientes','Hot','Quentes','Chauds','Heiß'], items:[I('Espresso',3200),I('Americano',3200),I('Cappuccino',3900),I('Latte',3900),I('Mokka',4200),I(['Chocolate','Chocolate','Chocolate','Chocolat chaud','Heiße Schokolade'],3900),I(['Té','Tea','Chá','Thé','Tee'],2900)]},
    { name:['Frías','Cold','Gelados','Froids','Kalt'], items:[I(['Americano frío','Iced americano','Americano gelado','Americano glacé','Eis-Americano'],3600),I(['Latte frío','Iced latte','Latte gelado','Latte glacé','Eis-Latte'],4400),I('Cold Brew',3900),I(['Té frío','Iced tea','Chá gelado','Thé glacé','Eistee'],3300)]}
   ]}
];
