from lib import film

P = "https://pmc.ncbi.nlm.nih.gov/articles/PMC4198250"
B = "https://www.biblicalarchaeology.org/daily/news/what-did-gladiators-eat/"
film("tf-gladiator-vegetarians", 36, "True or False?", "Were Gladiators Vegetarians?", "Gladiators ate no meat. True or false?",
 "Did Roman gladiators live mostly on barley and beans?", "Strong evidence", "f", "bright", [
 "One of the toughest men in the Roman world. What is under the lid? Barley and beans.",
 "Gladiators were vegetarians. True, or false?",
 "Three. Two. One.",
 "True. Almost. In {1993|nineteen ninety-three}, a gladiators' cemetery was found at Ephesus, in Turkey. Scientists tested the bones of {22|twenty-two} fighters.",
 "Bone keeps a record of your dinners. Theirs says: a lot of grain, probably plenty of beans, and only a little meat. It fits their nickname. Romans called them hordearii. The barley men.",
 "But here is the twist. Their neighbours in the city ate much the same. No secret fighter's diet. Just dinner.",
 "One thing was different. The fighters' bones held almost twice as much strontium, a metal you also find in wood ash. Perhaps from a drink.",
 "Pliny the Elder wrote it down: after a fight, gladiators drank ashes from the hearth, in water. A sports drink, made of fireplace.",
 "So, barley and beans, with very little meat? Strong evidence. The ash drink? A fair guess.",
 "Would you try the ash shake? Be honest."],
 "Gladiators had a nickname: hordearii, the barley men. Bones from their cemetery at Ephesus fit: grain, beans, very little meat. But their neighbours ate the same! Only the strontium differs, perhaps from a drink of ash. Would you try the ash shake?",
 "#Gladiators #AncientRome #TrueOrFalse #FoodHistory", "Lösch et al. 2014, PLOS ONE (doi:10.1371/journal.pone.0110489) · Pliny the Elder, Natural History · Flohr 2014",
 [("Barley was a main component of the gladiators' diet in the texts, and gave them the nickname hordearii", P, "reported in his Naturalis historia that barley (hordearii), a C3 plant, was a main component"),
  ("Almost twice the strontium to calcium ratio: about 1.26 against 0.67 micrograms per milligram", P, "The Sr/Ca-ratio for the gladiators is almost twice as high as for contemporary Romans."),
  ("Beans the most probable reason for the low nitrogen values; little animal protein", P, "the most probable cause for the depletion of 15N in Ephesus could have been a frequent consumption of legumes / a generally minor consumption of animal proteins"),
  ("53 individuals, 22 of them gladiators; cemetery found in 1993; 2nd to 3rd century", P, "In 1993, a gladiator cemetery was discovered in Ephesus, Turkey."),
  ("The neighbours ate the same: no significant difference in carbon or nitrogen (p = 0.821 and 0.775)", B, "consumed a mostly plant-based diet, as did the rest of the population in Ephesus"),
  ("Pliny, quoting Varro, on the ash drink after combat", B, "your hearth should be your medicine chest. Drink lye made from its ashes, and you will be cured"),
  ("The ash drink is a suggestion; other sources of calcium are possible, and the sample is small (Flohr's objections)", P, "might suggest a frequent use of a plant ash beverage / we cannot exclude some other mineral uptake of an unknown Ca supplier, such as dairy products"),
  ("Not different from everyone else, and the ash drink is not proven by the bones", "http://www.mikoflohr.org/blog/2014/10/26/hoezo-waren-romeinse-gladiatoren-vegetarisch/", "onderscheidden zich daarmee niet van de rest van de populatie")],
 say_as={"hordearii": "hor day ah ree ee"}, ask="Would you try the ash shake?")
