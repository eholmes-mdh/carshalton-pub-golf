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
    'Pinot Grigio','Sauvignon Blanc','Chardonnay','Rioja','Merlot','Malbec','Shiraz','Cabernet Sauvignon','Pinot Noir','Rosé','Prosecco','Champagne','Cava',
    'Port','Sherry','Mulled wine','Spritzer','Kir Royale'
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
