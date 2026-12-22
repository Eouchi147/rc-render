"""Batch 22: On the Menu, what the crowd ate at the Colosseum, from its drains."""
from lib import film

SM = "https://www.smithsonianmag.com/smart-news/ancient-roman-spectator-snacks-dog-bones-discovered-in-colosseum-dig-180981211/"
AN = "https://ansa.it/english/news/2022/11/25/colosseum-sewers-yield-morsels-eaten-during-shows_9dc396f3-ae11-42b8-9ba3-d3bcf03f017a.html"
AR = "https://news.artnet.com/art-world/rome-colosseum-drains-relics-coins-bones-snacks-2218940"

film("menu-colosseum-snacks", 72, "On the Menu", "The Colosseum's Snack Bar", "What did Rome snack on while the bears fought?",
 "What did people eat while they watched the shows at the Colosseum?", "Strong evidence", "f", "bright", [
 "Somebody ate this peach at the Colosseum. How do we know? They dropped the stone, and it rolled into the drain.",
 "In {2021|twenty twenty-one}, a team began clearing {70|seventy} metres of muddy drains under the arena. The crowd's snacks were still down there.",
 "Figs. Grapes. Cherries. Blackberries. Peaches. Olives. Nuts. And bits of barbecued meat. No popcorn, sadly.",
 "Now, whose bones lay in the same drains? Is it A, a bear? B, a lion? Or C, a sausage dog?",
 "Three. Two. One.",
 "All three. Bears and big cats died here, in the hunts. But the tiny dogs, built like dachshunds? Perhaps they were made to fight as well.",
 "The crowd lost more than lunch. Dice, for a quick game. A bone pin. Nails from shoes. And {53|fifty-three} bronze coins.",
 "So, snacks at the show? Strong evidence. But mud keeps no names. Nobody can say who ate what.",
 "Next time you are at a match, look under your seat. What will it say about you in {2,000|two thousand} years?"],
 "Figs, grapes, cherries, olives, nuts and grilled meat: the drains under the Colosseum kept what the crowd dropped, beside the bones of bears, lions and very small dogs. What will they find under your seat?",
 "#Archaeology #AncientRome #Colosseum #FoodHistory", "Parco archeologico del Colosseo, November 2022 (A. Russo, F. Rinaldi), as reported by ANSA, Artnet News and Smithsonian Magazine",
 [("Olives, nuts, meats, cherries, grapes, figs, blackberries and peaches came from the drains; bones of lions, bears and dogs", SM, "olives, nuts, meats, cherries, grapes, figs, blackberries and peaches / bones from lions, bears, dogs and other animals"),
  ("Pieces of barbecued meat, named by the dig's leader Federica Rinaldi; bones of lions, leopards, bears and very small dogs, thought to have fought each other or been killed by hunters", AN, "Among the tidbits found are pieces of barbecued meat, pizza, vegetables and fruit / Among the animal bones unearthed are those of lions, leopards, bears, and dogs including even tiny dachsunds / forced to fight each other or killed by hunters"),
  ("About 230 feet (70 metres) of drains, work from January 2021; the seeds were probably dropped by the audience; bone dice, a bone pin, shoe nails, 53 bronze coins of about 250 to 450", AR, "about 230 feet of muddy drains and sewers beneath the Colosseum / peach, fig, grape, blackberry, and cherry seeds (page summary: likely discarded under the stands while the audience snacked; bone game dice, a bone pin, shoe nails, 53 bronze coins)")],
 say_as={"dachshunds": "daks hunds"}, ask="What will they find under your seat?")
