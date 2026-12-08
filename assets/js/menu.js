/* Carta 420 Restobar, transcrita de "420_Menú_Español.pdf". Precios en CLP.
   Texto traducible: [es, en, pt]. En la fase 2 estos datos vienen de Supabase. */
const I = (n, p, d, x) => ({ n, p: [].concat(p), d, x });
const MENU = [
 { id:'hamburguesas', icon:'burger', theme:'pine', face:'block',
   name:['Hamburguesas','Burgers','Hambúrgueres'],
   note:['Acompañadas de papas rústicas. Todas tienen opción vegetariana.',
         'Served with rustic fries. All of them have a vegetarian option.',
         'Acompanhados de batatas rústicas. Todos têm opção vegetariana.'],
   groups:[{ items:[
    I('Maitenal',10400,['Queso cheddar, cebolla morada, lechuga, tomate fresco, pepinillos y mayonesa de la casa.','Cheddar, red onion, lettuce, fresh tomato, pickles and house mayo.','Queijo cheddar, cebola roxa, alface, tomate fresco, picles e maionese da casa.']),
    I('Alero',10400,['Tocino, queso cheddar, cebolla caramelizada, tomate confitado, pepinillos y mayonesa picante.','Bacon, cheddar, caramelised onion, confit tomato, pickles and spicy mayo.','Bacon, queijo cheddar, cebola caramelizada, tomate confitado, picles e maionese picante.']),
    I('Rincón Campero',12400,['Tocino, queso cheddar, cebolla morada, huevo frito, BBQ y mayonesa de la casa.','Bacon, cheddar, red onion, fried egg, BBQ sauce and house mayo.','Bacon, queijo cheddar, cebola roxa, ovo frito, molho barbecue e maionese da casa.']),
    I('Águila',11200,['Tocino, queso mantecoso, tomates confitados, pesto y mayonesa de ajo.','Bacon, mantecoso cheese, confit tomatoes, pesto and garlic mayo.','Bacon, queijo mantecoso, tomates confitados, pesto e maionese de alho.']),
    I('Aeródromo',11700,['Queso de cabra, pepino, chutney de morrón caramelizado y aliñado, rúcula y mayonesa de la casa.','Goat cheese, cucumber, caramelised bell pepper chutney, rocket and house mayo.','Queijo de cabra, pepino, chutney de pimentão caramelizado, rúcula e maionese da casa.']),
    I('Vista Tehuelche',11700,['Tocino, queso cheddar, champiñones en mantequilla y ajo, tomates confitados, pepinillos, mostaza y mayonesa de la casa.','Bacon, cheddar, garlic butter mushrooms, confit tomatoes, pickles, mustard and house mayo.','Bacon, queijo cheddar, cogumelos na manteiga e alho, tomates confitados, picles, mostarda e maionese da casa.']),
    I('El Puma',12400,['Queso azul, jamón serrano, tomate confitado, chutney, rúcula y mayonesa de la casa.','Blue cheese, serrano ham, confit tomato, chutney, rocket and house mayo.','Queijo azul, presunto serrano, tomate confitado, chutney, rúcula e maionese da casa.'])
   ]}]},
 { id:'pizzas', icon:'pizza', theme:'pine', face:'block',
   name:['Pizzas','Pizzas','Pizzas'],
   note:['Tamaño único de 30 cm.','One size, 30 cm.','Tamanho único de 30 cm.'],
   groups:[{ items:[
    I('Margarita',15200,['Salsa de tomate y queso con tomates cherry y pesto de albahaca.','Tomato sauce and cheese with cherry tomatoes and basil pesto.','Molho de tomate e queijo com tomate-cereja e pesto de manjericão.']),
    I('Pepperoni',14000,['Salsa de tomate, queso, pepperoni y cebolla caramelizada.','Tomato sauce, cheese, pepperoni and caramelised onion.','Molho de tomate, queijo, pepperoni e cebola caramelizada.']),
    I('Portobello',16500,['Salsa de tomate y queso con carne de res, tomates confitados y setas portobello.','Tomato sauce and cheese with beef, confit tomatoes and portobello mushrooms.','Molho de tomate e queijo com carne bovina, tomates confitados e cogumelos portobello.'],
      ['Opción morilla solo en temporada: + $900','Morel option, in season only: + $900','Opção com morchella só na temporada: + $900']),
    I('Camarones',16000,['Salsa de tomate y queso con camarones al ajo, cilantro y toque de limón.','Tomato sauce and cheese with garlic shrimp, coriander and a touch of lemon.','Molho de tomate e queijo com camarões ao alho, coentro e um toque de limão.']),
    I('Patagona',16500,['Salsa de tomate, queso, mechada de cordero y rúcula.','Tomato sauce, cheese, pulled lamb and rocket.','Molho de tomate, queijo, cordeiro desfiado e rúcula.'])
   ]}]},
 { id:'papas', icon:'fries', theme:'mustard', face:'block',
   name:['Papas rústicas','Rustic fries','Batatas rústicas'],
   note:['Porción individual o para compartir.','Single or sharing portion.','Porção individual ou para compartilhar.'],
   cols:[['Individual','Single','Individual'],['Para compartir','To share','Para compartilhar']],
   groups:[{ items:[
    I(['Papas simples','Plain fries','Batatas simples'],[4500,6000],['Papas rústicas sin acompañamientos.','Rustic fries, no toppings.','Batatas rústicas sem acompanhamentos.']),
    I('Bravas',[5200,6400],['Papas rústicas con merkén y mayonesa picante de la casa.','Rustic fries with merkén (smoked Mapuche chilli) and house spicy mayo.','Batatas rústicas com merkén (pimenta defumada mapuche) e maionese picante da casa.']),
    I(['Champiñón','Mushroom','Cogumelos'],[5500,6800],['Salsa cheddar, cebolla caramelizada, champiñón al ajo y cilantro.','Cheddar sauce, caramelised onion, garlic mushrooms and coriander.','Molho cheddar, cebola caramelizada, cogumelos ao alho e coentro.']),
    I(['Chorizo y mechada','Chorizo and pulled beef','Chouriço e carne desfiada'],[6400,7900],['Salsa cheddar, cebolla caramelizada, chorizo y mechada de vacuno.','Cheddar sauce, caramelised onion, chorizo and pulled beef.','Molho cheddar, cebola caramelizada, chouriço e carne bovina desfiada.'])
   ]}]},
 { id:'autor', icon:'citrus', theme:'rust', face:'brush',
   name:['Coctelería de autor','Signature cocktails','Coquetéis autorais'],
   groups:[{ items:[
    I('El Chival',6200,['Jägermeister, jugo de naranja, ginger ale y espumante.','Jägermeister, orange juice, ginger ale and sparkling wine.','Jägermeister, suco de laranja, ginger ale e espumante.']),
    I('Patagonia Mule',6900,['Gin Patagón, ginger beer de la zona, limón y menta de la huerta.','Patagón gin, local ginger beer, lemon and mint from the garden.','Gin Patagón, ginger beer local, limão e hortelã da horta.']),
    I('Lago Verde',6800,['Vodka Gabrí, pepino, limón, jarabe de maqui y soda.','Gabrí vodka, cucumber, lemon, maqui berry syrup and soda.','Vodka Gabrí, pepino, limão, xarope de maqui e soda.']),
    I('Caipi-Ruta Austral',7400,['Cachaça, limón sutil, azúcar flor y frutos rojos de la región.','Cachaça, key lime, icing sugar and local red berries.','Cachaça, limão-galego, açúcar de confeiteiro e frutas vermelhas da região.']),
    I('Amanita',7300,['Gabrí gin, jugo de limón, jarabe de frambuesa y romero, ginger beer.','Gabrí gin, lemon juice, raspberry and rosemary syrup, ginger beer.','Gin Gabrí, suco de limão, xarope de framboesa e alecrim, ginger beer.']),
    I('Boletus',7300,['Jugo de piña, ron, ron de coco, Ramazzotti, limón y panela.','Pineapple juice, rum, coconut rum, Ramazzotti, lemon and panela sugar.','Suco de abacaxi, rum, rum de coco, Ramazzotti, limão e rapadura.'])
   ]}]},
 { id:'especiales', icon:'pint', theme:'rust', face:'brush',
   name:['Especiales 420','420 specials','Especiais 420'],
   groups:[
    { name:['Cerveza Sendas','Sendas beer','Cerveja Sendas'], items:[I('Cerveza Sendas',5000,['Variedades en schop artesanal.','Craft draught, several styles.','Chope artesanal em várias versões.'])]},
    { name:['Mócteles','Mocktails','Mocktails'], items:[I('Cold Brew Tonic',5700),I('Lago Verde 0°',6200),I('Calafate Trip',6800)]},
    { name:['Rejugos','Rejugos','Rejugos'], items:[I(['Jugo de manzana regional','Local apple juice','Suco de maçã da região'],4500)]},
    { name:['Kombucha Armóniko','Armóniko kombucha','Kombucha Armóniko'], items:[I('Kombucha Armóniko',3400,['Bebida fermentada.','Fermented drink.','Bebida fermentada.'])]}
   ]},
 { id:'cocteleria', icon:'rocks', theme:'cream', face:'brush',
   name:['Coctelería','Cocktails','Coquetéis'],
   groups:[
    { name:['Gin','Gin','Gin'], items:[I('London Mule',6700),I('Tom Collins',6500),I('Tropical Gin',6600),I('Gin Tonic',6100)]},
    { name:['Vodka','Vodka','Vodka'], items:[I('Moscow Mule',6900),I('Espresso Martini',6400),I('Vodka Tonic',5700)]},
    { name:['Ron blanco','White rum','Rum branco'], items:[I(['Mojito clásico','Classic mojito','Mojito clássico'],6000),I(['Mojito sabor','Flavoured mojito','Mojito com sabor'],6400)]},
    { name:['Tequila','Tequila','Tequila'], items:[I('Margarita',5900),I('Muleta',6800),I('Tequila Sour',6300)]},
    { name:['Pisco','Pisco','Pisco'], items:[I('Pisco Sour',4600),I('Sour Catedral',5900),I('Maqui Sour',5300),I('Calafate Sour',5300)]},
    { name:['Vino','Wine','Vinho'], items:[I('Carmenere Sour',6800),I('Tinto de Verano',5600)]},
    { name:['Spritz','Spritz','Spritz'], items:[I('Aperol',6400),I('Ramazzotti',6400),I('Ginzzotti',5600)]},
    { name:['Shots','Shots','Shots'], items:[I('El Jimador (2)',6200),I('Jägermeister',4200),I('Mezcal (2)',12400)]}
   ]},
 { id:'largos', icon:'tall', theme:'pine', face:'brush',
   name:['Tragos largos','Long drinks','Drinks longos'],
   groups:[{ items:[I('Alto del Carmen 35',5000),I('Mistral 35',5600),I('Mistral 40',6800),I('Fernet',5000),I('Gabrí',7000),I('Absolut',6800),I('Havana Reserva',6400),I('Jack Daniels',6900),I('Chivas Regal 12',7400)]}]},
 { id:'vinos', icon:'wine', theme:'pine', face:'brush',
   name:['Vinos y cervezas','Wine and beer','Vinhos e cervejas'],
   groups:[
    { name:['Vinos','Wine','Vinhos'], cols:[['750 cc','750 ml','750 ml'],['375 cc','375 ml','375 ml'],['185 cc','185 ml','185 ml']],
      items:[I(['Botellas Morandé','Morandé bottles','Garrafas Morandé'],[10200,7600,3900],['Carmenere, Cabernet Sauvignon y Sauvignon Blanc.','Carmenere, Cabernet Sauvignon and Sauvignon Blanc.','Carmenere, Cabernet Sauvignon e Sauvignon Blanc.'])]},
    { name:['Cerveza en botellín','Bottled beer','Cerveja long neck'], items:[I(['Artesanal','Craft','Artesanal'],4000),I('Lager',3200),I(['0° alcohol','Alcohol-free','Sem álcool'],2900)]}
   ]},
 { id:'frias', icon:'soda', theme:'pine', face:'brush',
   name:['Bebidas frías','Cold drinks','Bebidas geladas'],
   groups:[
    { name:['Bebidas','Soft drinks','Refrigerantes'], items:[I('Coca-Cola',2500),I('Coca-Cola Zero',2500),I('Sprite',2500),I('Sprite Zero',2500)]},
    { name:['Limonadas','Lemonades','Limonadas'], items:[I(['Limonada natural','Classic lemonade','Limonada natural'],3500),I(['Limonada menta jengibre','Mint and ginger lemonade','Limonada de hortelã e gengibre'],3500)]},
    { name:['Jugos naturales','Fresh juices','Sucos naturais'], items:[I(['Mango','Mango','Manga'],4000),I(['Piña','Pineapple','Abacaxi'],4000),I(['Frutilla','Strawberry','Morango'],4000)]},
    { name:['Energéticas','Energy drinks','Energéticos'], items:[I('Redbull',4200),I('Redbull Light',4200)]}
   ]},
 { id:'cafeteria', icon:'coffee', theme:'cream', face:'brush',
   name:['Cafetería','Coffee and tea','Cafeteria'],
   groups:[
    { name:['Calientes','Hot','Quentes'], items:[I('Espresso',3200),I('Americano',3200),I('Cappuccino',3900),I('Latte',3900),I('Mokka',4200),I('Chocolate',3900),I(['Té','Tea','Chá'],2900)]},
    { name:['Frías','Iced','Gelados'], items:[I(['Americano frío','Iced americano','Americano gelado'],3600),I(['Latte frío','Iced latte','Latte gelado'],4400),I('Cold Brew',3900),I(['Té frío','Iced tea','Chá gelado'],3300)]}
   ]}
];
