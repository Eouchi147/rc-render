from lib import film

W = "https://www.worldtreeproject.org/exhibits/show/miscon/drinkingskulls"
B = "https://pmc.ncbi.nlm.nih.gov/articles/PMC3040189"
N = "https://www.nhm.ac.uk/discover/the-cannibals-of-goughs-cave.html"
T = "https://thethegns.blogspot.com/2012/02/vikings-fact-or-fiction-1-skull-cups.html"
film("tf-skull-cups", 38, "True or False?", "Did Vikings Drink From Skulls?", "A cup made of a skull. True or false?",
 "Did Vikings drink from the skulls of their enemies?", "Established", "d", "tense", [
 "A Viking raises his cup. And the cup is the skull of an enemy.",
 "Vikings drank from skulls. True, or false?",
 "Three. Two. One.",
 "False. It began with a bad translation. In {1636|sixteen thirty-six}, a Danish scholar, Ole Worm, printed an old poem in Latin.",
 "In the poem, heroes will drink beer from the curved branches of skulls. It is a riddle. What curved thing grows out of a skull? A horn.",
 "The Latin turned the horns into the skulls of men they had killed. And the story spread.",
 "But here is the twist. Real skull cups do exist. In Gough's Cave, in England, people shaped three of them, about {14,700|fourteen thousand seven hundred} years ago.",
 "Two adults and a child. Cleaned with care, and chipped to an even rim. Probably used as cups, perhaps in a ritual.",
 "Norse legend has one vengeful smith who makes such cups. But as a Viking habit? A mistranslation. Established.",
 "One old riddle, one wrong word. What is the strangest cup you ever drank from?"],
 "The Vikings' skull cups come from a riddle that went wrong: a poem says curved branches of skulls, which means horns. But real skull cups exist, in an English cave, about 14,700 years old. What is the strangest cup you ever drank from?",
 "#Vikings #TrueOrFalse #HistoryMyths #IceAge", "Krákumál 25 · Worm 1636, Danica literatura antiquissima · Bello et al. 2011, PLOS ONE (doi:10.1371/journal.pone.0017026)",
 [("The poem Krákumál, verse 25: beer from the curved branches of skulls, a riddle word for horns", W, "drink beer at once from the curved branches of skulls / Curved branches of skulls is a kenning meaning a horn"),
  ("Worm's Latin: heroes hoping to drink from the skulls of those they had killed", W, "Sperabant Heroes se in aula Othini bibituros ex craniis eorum qvos occiderant"),
  ("Worm's book came out in 1636; no documentary evidence for the habit; Völund's cups in the Poetic Edda", T, "Runer seu Danica literatura antiquissima, 1636 CE / there is no documentary evidence that the Danes, Swedes or Norse practised this singular act"),
  ("The 1636 text is named in the skull cup study too", B, "Viking tribes by Mágnus Ólafsson in the Krakumal written in 1636"),
  ("Three skull cups from Gough's Cave: two adults and a child of about 3; about 14,700 years; chipped to an even rim; probably cups", B, "Three skull-cups have been identified amongst the human bones from Gough's Cave / Direct determinations on two of the vaults (14,700 cal BP) / carefully controlled chipping to straighten the rim of the skull-cups / suggests they were also used as containers or drinking-cups"),
  ("In Cheddar Gorge, Somerset; part of a ritual", N, "Three skulls were carefully shaped to create cups or bowls / as part of a ritual / about 14,700 years ago")],
 say_as={"Worm": "Vorm"}, ask="What is the strangest cup you ever drank from?")
