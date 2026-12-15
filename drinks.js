// Common drinks in UK pubs, grouped by type. Add or remove freely: the app also accepts anything typed in.
window.DRINKS = {
  'Lager': [
    'Amstel','Asahi Super Dry','Beck\'s','Birra Moretti','Blue Moon','Brahma','Budvar','Budweiser','Camden Hells','Carling','Carlsberg','Carlsberg Export',
    'Coors','Corona','Cruzcampo','Estrella Damm','Estrella Galicia','Foster\'s','Grolsch','Harbour Lager','Heineken','Heineken Silver','Hoegaarden','Kirin Ichiban',
    'Kronenbourg 1664','Kronenbourg 1664 Blanc','Madri Excepcional','Menabrea','Mythos','Neck Oil','Peroni Nastro Azzurro','Pilsner Urquell','Poretti','San Miguel',
    'Sapporo','Singha','Sol','Staropramen','Stella Artois','Tiger','Tyskie','Warsteiner','Erdinger Weissbier','Paulaner Hefe-Weissbier','Stella Artois Unfiltered',
    'Cobra','Kingfisher','Desperados','Hop House 13','Lowenbrau','Holsten Pils','Red Stripe','Moretti Sicilian','Freedom Pilsner','Brixton Lager'
  ],
  'IPA / pale ale': [
    'BrewDog Punk IPA','BrewDog Hazy Jane','BrewDog Lost Lager','BrewDog Elvis Juice','Beavertown Neck Oil','Beavertown Gamma Ray','Camden Pale Ale','Camden IPA',
    'Goose Island IPA','Sierra Nevada Pale Ale','Lagunitas IPA','Brooklyn Lager','Meantime Pale Ale','Meantime London Lager','Thornbridge Jaipur','Oakham Citra',
    'Timothy Taylor Landlord','Sharp\'s Atlantic','Siren Soundwave','Cloudwater DIPA','Northern Monk Faith','Vocation Life & Death','Tiny Rebel Clwb Tropicana',
    'Fourpure Pils','Five Points Pale','Brixton Reliance Pale Ale','Wimbledon SW19','Big Smoke Solaris','St Austell Proper Job','Adnams Ghost Ship','Shipyard American Pale Ale',
    'Guinness Hop House','Greene King Yardbird','Hazy pale ale','Session IPA','West Coast IPA','Double IPA','NEIPA'
  ],
  'Ale / bitter': [
    'Doom Bar','London Pride','ESB','Greene King IPA','Abbot Ale','Old Speckled Hen','Hobgoblin','Spitfire','Bishops Finger','Marston\'s Pedigree',
    'Bombardier','Tribute','Landlord','Black Sheep Ale','Theakston Old Peculier','Wainwright','Hophead','Harvey\'s Sussex Best','Young\'s Bitter','Young\'s Special',
    'Brakspear Bitter','Courage Best','John Smith\'s','Tetley\'s','Boddingtons','Newcastle Brown Ale','Shepherd Neame Master Brew','Adnams Southwold Bitter',
    'Ruddles','Bass','Fuller\'s Frontier','Sambrook\'s Wandle','Guest ale','Real ale'
  ],
  'Stout / porter': [
    'Guinness','Guinness Extra Cold','Guinness 0.0','Murphy\'s','Beamish','Camden Stout','Left Hand Milk Stout','Young\'s Double Chocolate Stout','London Porter',
    'Titanic Plum Porter','Brixton Porter','Baby Guinness (shot)','Oatmeal stout','Imperial stout'
  ],
  'Cider': [
    'Strongbow','Strongbow Dark Fruit','Thatchers Gold','Thatchers Haze','Thatchers Rosé','Thatchers Blood Orange','Aspall','Magners','Magners Pear','Bulmers Original',
    'Bulmers Red Berries & Lime','Kopparberg Strawberry & Lime','Kopparberg Mixed Fruit','Kopparberg Pear','Rekorderlig Strawberry & Lime','Old Mout Kiwi & Lime',
    'Old Mout Berries & Cherries','Orchard Pig','Westons Old Rosie','Westons Stowford Press','Henry Westons Vintage','Inch\'s','Somersby','Cornish Orchards','Sxollie',
    'Angry Orchard','Scrumpy','Pear cider','Snakebite','Black Velvet'
  ],
  'Wine & fizz': [
    // White
    'Pinot Grigio','Sauvignon Blanc','Chardonnay','Chenin Blanc','Riesling','Albariño','Picpoul de Pinet','Viognier','Gewürztraminer','Grüner Veltliner','Soave','Gavi','Vinho Verde','Chablis','Sancerre','Pouilly-Fumé','Muscadet','White Rioja','Verdejo','Torrontés','Semillon','Pinot Blanc','Fiano','Vermentino','Marlborough Sauvignon Blanc',
    // Red
    'Merlot','Malbec','Shiraz','Syrah','Cabernet Sauvignon','Pinot Noir','Rioja','Rioja Reserva','Tempranillo','Grenache','Garnacha','Zinfandel','Primitivo','Montepulciano','Sangiovese','Chianti','Valpolicella','Amarone','Barolo','Nero d\'Avola','Côtes du Rhône','Châteauneuf-du-Pape','Bordeaux','Beaujolais','Carménère','Pinotage','Gamay','Mencía','Douro red','Red house wine',
    // Rosé
    'Rosé','Provence rosé','White Zinfandel','Pinot Grigio blush','Whispering Angel','Miraval','Mateus Rosé','Rosé house wine',
    // Popular brands
    'Echo Falls','Blossom Hill','Hardys','Yellow Tail','Jacob\'s Creek','Barefoot','Casillero del Diablo','Oyster Bay','Kim Crawford','Villa Maria','Campo Viejo','Gallo','Brancott Estate','Wolf Blass','McGuigan','I Heart','19 Crimes','Isla Negra','Trivento',
    // Sparkling
    'Prosecco','Prosecco rosé','Champagne','Cava','Crémant','English sparkling wine','Asti','Lambrusco','Moët & Chandon','Veuve Clicquot','Bollinger','Laurent-Perrier','Taittinger','Lanson','Pol Roger','Dom Pérignon','Freixenet','La Marca','Mionetto','Nyetimber','Chapel Down','Ridgeview',
    // Fortified and other
    'Port','Ruby port','Tawny port','Sherry','Fino sherry','Harveys Bristol Cream','Madeira','Marsala','Mulled wine','Spritzer','Kir','Kir Royale','Sangria','Bucks Fizz','Mimosa','Glass of house white','Glass of house red','Bottle of wine (shared)'
  ],
  'Spirit': [
    // Vodka
    'Smirnoff Red','Smirnoff Black','Absolut','Absolut Citron','Absolut Vanilia','Grey Goose','Belvedere','Ketel One','Ciroc','Russian Standard','Stolichnaya','Finlandia','Tito\'s','Au Vodka','Crystal Head','Chase Vodka','Black Cow',
    // Gin
    'Gordon\'s','Gordon\'s Pink','Gordon\'s Sicilian Lemon','Tanqueray','Tanqueray No. Ten','Tanqueray Flor de Sevilla','Bombay Sapphire','Bombay Bramble','Hendrick\'s','Beefeater','Beefeater Pink','Sipsmith','Plymouth','Whitley Neill','Malfy','Roku','Monkey 47','The Botanist','Brockmans','Aviation','Edinburgh Gin','Silent Pool','Warner\'s','Bloom','Opihr','Brooklyn Gin','Mermaid Gin','Slingsby','Portobello Road','Pink gin','Sloe gin',
    // Rum
    'Bacardi Carta Blanca','Bacardi Spiced','Bacardi Oakheart','Captain Morgan Original Spiced','Captain Morgan Dark','Captain Morgan White','Morgan\'s Spiced','Kraken','Sailor Jerry','Havana Club 3','Havana Club 7','Malibu','Lamb\'s Navy','Wray & Nephew','Appleton Estate','Mount Gay','Diplomatico','Don Papa','Plantation','Bumbu','Goslings','Dead Man\'s Fingers','Pussers','Old J Spiced','Koko Kanu',
    // Scotch whisky
    'Johnnie Walker Red Label','Johnnie Walker Black Label','Johnnie Walker Double Black','Johnnie Walker Gold','Johnnie Walker Blue','Famous Grouse','Bell\'s','Grant\'s','Teacher\'s','Whyte & Mackay','Dewar\'s','Chivas Regal 12','Ballantine\'s','J&B','Monkey Shoulder','Glenfiddich 12','Glenfiddich 15','Glenlivet 12','Glenmorangie Original','Macallan 12','Macallan Double Cask','Laphroaig 10','Lagavulin 16','Talisker 10','Ardbeg 10','Highland Park 12','Balvenie DoubleWood','Oban 14','Dalmore 12','Aberlour 12','Glengoyne','Auchentoshan','Bowmore','Jura','Bruichladdich','Caol Ila','Springbank','Singleton',
    // Irish whiskey
    'Jameson','Jameson Black Barrel','Bushmills','Bushmills Black Bush','Tullamore D.E.W.','Powers','Teeling','Redbreast 12','Green Spot','Writers\' Tears','Roe & Co','Slane','Paddy',
    // American and other whiskey
    'Jack Daniel\'s','Jack Daniel\'s Honey','Jack Daniel\'s Fire','Gentleman Jack','Jim Beam','Jim Beam Honey','Maker\'s Mark','Bulleit Bourbon','Bulleit Rye','Buffalo Trace','Woodford Reserve','Wild Turkey','Four Roses','Knob Creek','Evan Williams','Southern Comfort','Fireball','Crown Royal','Canadian Club','Suntory Toki','Hibiki Harmony','Nikka From the Barrel','Yamazaki 12','Penderyn',
    // Tequila and mezcal
    'Jose Cuervo Especial','Jose Cuervo Silver','Patrón Silver','Patrón Reposado','Olmeca Blanco','Olmeca Gold','Don Julio Blanco','Don Julio Reposado','Casamigos','El Jimador','Sierra','1800','Herradura','Cazcabel','Espolòn','Clase Azul','Del Maguey Vida Mezcal','Mezcal',
    // Brandy and cognac
    'Hennessy VS','Hennessy XO','Courvoisier VS','Rémy Martin VSOP','Martell VS','Three Barrels','Metaxa','Calvados','Armagnac','Grappa','Pisco',
    // Liqueurs and aperitifs
    'Baileys','Baileys Salted Caramel','Kahlúa','Tia Maria','Disaronno','Amaretto','Cointreau','Grand Marnier','Triple sec','Drambuie','Glayva','Frangelico','Chambord','Midori','Archers','Malibu','Southern Comfort','Jägermeister','Sambuca','Galliano','Limoncello','Licor 43','Aperol','Campari','Pimm\'s No. 1','Martini Rosso','Martini Bianco','Martini Extra Dry','Lillet Blanc','St-Germain','Passoã','Pernod','Ricard','Absinthe','Ouzo','Raki','Advocaat','Sheridan\'s','Cherry brandy','Kirsch','Schnapps','Peach schnapps','Butterscotch schnapps','Goldschläger','Tuaca','Strega','Benedictine','Chartreuse','Fernet-Branca','Underberg','Becherovka','Unicum','Malört'
  ],
  'Spirit & mixer': [
    'Gin & tonic','Gordon\'s & tonic','Bombay Sapphire & tonic','Tanqueray & tonic','Hendrick\'s & tonic','Beefeater & tonic','Whitley Neill Rhubarb & Ginger','Gordon\'s Pink & lemonade',
    'Malfy Rosa & tonic','Roku & tonic','Monkey 47 & tonic','Sipsmith & tonic','Vodka & Coke','Vodka & lemonade','Vodka, lime & soda','Vodka Red Bull','Smirnoff & Coke',
    'Absolut & cranberry','Grey Goose & soda','Ciroc & lemonade','Rum & Coke','Bacardi & Coke','Captain Morgan & Coke','Kraken & ginger beer','Dark & Stormy',
    'Malibu & pineapple','Morgan\'s Spiced & Coke','Havana Club & Coke','Jack Daniel\'s & Coke','Jack Daniel\'s Honey & lemonade','Jameson & ginger ale','Bell\'s & ginger',
    'Famous Grouse & soda','Johnnie Walker Red & Coke','Johnnie Walker Black','Glenfiddich 12','Glenlivet 12','Laphroaig 10','Talisker 10','Macallan 12','Lagavulin 16',
    'Monkey Shoulder','Maker\'s Mark','Bulleit Bourbon','Buffalo Trace','Woodford Reserve','Southern Comfort & lemonade','Disaronno & Coke','Pimm\'s & lemonade',
    'Aperol & soda','Martini Rosso & lemonade','Baileys on ice','Tia Maria & Coke','Hennessy & ginger','Courvoisier','Brandy & Coke','Tequila & tonic','Whisky & water'
  ],
  'Cocktail': [
    'Aperol Spritz','Hugo Spritz','Limoncello Spritz','Espresso Martini','Pornstar Martini','Mojito','Strawberry Mojito','Margarita','Tommy\'s Margarita','Paloma',
    'Pina Colada','Long Island Iced Tea','Sex on the Beach','Cosmopolitan','Negroni','Old Fashioned','Whisky Sour','Amaretto Sour','Daiquiri','Caipirinha',
    'Moscow Mule','Bloody Mary','Mai Tai','Woo Woo','Sea Breeze','Tom Collins','French Martini','Bellini','Mimosa','Zombie','Blue Lagoon','Pitcher'
  ],
  'Shot': [
    'Jägermeister','Jägerbomb','Sambuca','Black Sambuca','Tequila','Patrón','Olmeca','Jose Cuervo','Tequila Rose','Fireball','Apple Sourz','Cherry Sourz','Pineapple Sourz',
    'Corkys','Aftershock','Tuaca','Goldschläger','Absinthe','Baby Guinness','B-52','Slippery Nipple','Squashed Frog','Kamikaze','Lemon Drop','Pickleback',
    'Baileys shot','Tia Maria shot','Jack Daniel\'s Fire','Buffalo Trace shot','Vodka shot','Rum shot','Whisky shot','Limoncello','Ouzo','Raki','Grappa',
    'Fernet-Branca','Malört','Rumple Minze','Archers','Midori','Chambord','After Shock Blue','Disaronno shot','Café Patrón','Kahlúa','Vodka Redbull shot','Skittle bomb'
  ],
  'Alcohol-free / other': [
    'Guinness 0.0','Heineken 0.0','Peroni 0.0','Lucky Saint','Corona Cero','Erdinger Alkoholfrei','BrewDog Nanny State','Becks Blue','Coca-Cola','Diet Coke','Lemonade',
    'J2O','Lime & soda','Orange juice','Red Bull','Water','Hard seltzer','White Claw','Smirnoff Ice','WKD Blue','VK','Hooch','Bottle of Buckfast','Alcoholic ginger beer'
  ]
};
