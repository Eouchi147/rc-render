"""Batch 22: price-diocletian, the Edict on Maximum Prices of AD 301 at the self checkout."""
from lib import film

U = "https://www.hist.uib.no/antikk/dias/priceedict.pdf"
I = "https://imperiumromanum.pl/en/article/edict-of-diocletian-on-maximum-prices-from-301-ce/"
film("price-diocletian", 83, "Price Check", "Overcharge a Roman, and You Die", "One coin too many, and the penalty is death.",
 "Did a Roman emperor fix the price of a lion, on pain of death?", "Established", "d", "bright", [
 "Welcome to a Roman self checkout. Charge one coin too many, and the penalty is death.",
 "In {301|three hundred and one}, prices were running away. So the emperor Diocletian fixed some {1,400|fourteen hundred} top prices, for goods and wages, and had the list carved in stone.",
 "Let's shop. A haircut: {2|two} denarii. A pound of pork: {12|twelve}. A teacher: {50|fifty} a month, for each pupil. A farm worker's pay: {25|twenty-five} a day.",
 "And a lion? {150,000|A hundred and fifty thousand}. So what cost exactly the same? A, a racehorse? B, a pound of purple silk? Or C, ten camels?",
 "Three. Two. One.",
 "B. Purple silk. Our farm worker would need sixteen years, no days off, to buy one pound.",
 "And if a customer agreed to pay extra? Death for the customer, too.",
 "Did it work? One Roman writer says it wrecked trade, and led to bloodshed.",
 "The price list, and the death penalty: Established. The stones survive, in pieces.",
 "You are the emperor. You may fix one price. Which one?"],
 "In AD 301 the emperor Diocletian fixed top prices across the Roman Empire: a haircut 2 denarii, a pound of pork 12, a lion 150,000. The penalty for overcharging was death. You are the emperor now, and may fix one price. Which one?",
 "#RomanEmpire #History #Money #AncientRome", "Edict on Maximum Prices, AD 301, translation at the University of Bergen (hist.uib.no) · University of Kansas News, on the Aphrodisias panels · Imperium Romanum, Edict of Diocletian on Maximum Prices",
 [("Some 1,400 prices, for goods and for labour, carved in marble; large pieces survive at Aphrodisias", "https://news.ku.edu/news/article/extensive-project-new-book-reveal-monument-to-inflation-in-roman-times", "some 1,400 standard costs / over 62,000 individual carved letters / under penalty of death"),
  ("Haircut 2 denarii", U, "Barber For each client 2"),
  ("Pork 12 denarii a pound", U, "1a Pork 1 lb 12"),
  ("Teacher 50 denarii a month for each pupil", U, "66 Elementary teacher Monthly for each pupil 50"),
  ("Farm worker 25 denarii a day, with maintenance; 150,000 divided by 25 is 6,000 days, or 16.4 years", U, "1a Farm labourer, with maintenance For a day 25"),
  ("Lion 150,000", U, "1 Lion, first class 150.000"),
  ("Purple silk 150,000 a pound", U, "1a Unprocessed silk, dyed purple 1 lb 150.000"),
  ("Racehorse 100,000", U, "1a Race horse 100.000"),
  ("Ten camels would be 120,000", I, "Camel of Arabia, good quality – 12,000 denarii".replace("–", ":")),
  ("Death for overcharging", U, "he shall undergo a capital penalty."),
  ("Death for the buyer who agrees to pay more", U, "To the same penalty also will be subject that person who from his eagerness to buy colludes"),
  ("The writer Lactantius on the result", I, "contributed to the destruction of trade and bloodshed.")],
 say_as={"Diocletian": "Dye-oh-klee-shun", "denarii": "deh-nair-ee-eye"}, ask="You may fix one price. Which one?")
