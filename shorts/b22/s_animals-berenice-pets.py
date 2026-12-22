"""Batch 22: animals-berenice-pets, the pet cemetery of a Red Sea port, nearly 600 cats, dogs and monkeys."""
from lib import film

LS, SM = "https://www.livescience.com/oldest-pet-cemetery-ancient-egypt.html", "https://www.smithsonianmag.com/smart-news/ancient-egyptians-took-good-care-their-pets-180977172/"
film("animals-berenice-pets", 89, "Animals", "They Buried Their Pets With Collars On", "This old dog had almost no teeth. Somebody kept feeding it.",
 "Were the animals buried at Berenice pets?", "Strong evidence", "d", "warm", [
 "This dog was old, with almost no teeth left. And somebody kept feeding it.",
 "It lived in {Berenice|Berra nigh see}, a port on Egypt's Red Sea coast, almost two thousand years ago.",
 "Outside the town, archaeologists found {585|five hundred and eighty-five} buried animals. {536|Five hundred and thirty-six} cats, {32|thirty-two} dogs, {15|fifteen} monkeys, one fox, and one falcon.",
 "So what was this place? A, a rubbish dump? B, gifts to a god? Or C, somebody's pets?",
 "Three. Two. One.",
 "C. Pets, the excavators say. Many of the cats wore iron collars, or necklaces of beads.",
 "One big dog was wrapped in a mat of palm leaves. And a monkey was buried with three kittens.",
 "Not everyone agreed. Some experts saw a rubbish dump. Some say the ancient world had no idea of pets.",
 "Pets? Strong evidence. Nobody buys a necklace for rubbish.",
 "If they had names, the names are lost. So tell us: what is yours called?"],
 "Nearly 2,000 years ago, in a port on Egypt's Red Sea coast, people buried 585 animals. Many cats wore collars or beads, and old dogs with almost no teeth had been fed. If they had names, those are lost. What is yours called?",
 "#Pets #Cats #Dogs #AncientEgypt", "Osypińska et al. 2021, World Archaeology (as reported by Live Science and Smithsonian Magazine, 2021)",
 [("585 animals: 536 cats, 32 dogs, 15 monkeys, one fox, one falcon", LS, "of the 585 animals they excavated, 536 were cats, 32 dogs, 15 monkeys, one fox and one falcon."),
  ("First and second centuries CE, just outside the city walls", SM, "The cemetery, which dates to the first and second centuries A.D., was located just outside the city walls."),
  ("Old dogs, nearly toothless", LS, "Her team also found dogs, some nearly toothless, that made it to old age"),
  ("They had to be fed, sometimes with special food", SM, "Such animals had to be fed to survive, sometimes with special foods in the case of the almost-toothless animals."),
  ("Collars and necklaces", LS, "many of the cats wore iron-made collars or beaded necklaces"),
  ("The dog in the palm mat, with two halves of a jar over it", LS, "was wrapped in a mat of palm leaves and someone had carefully placed two halves of a large vessel (amphora) on his body"),
  ("The monkey and three kittens; the grave also held a grass basket", LS, "In one case, a macaque monkey was buried with three kittens, a grass basket, cloth, vessel fragments"),
  ("Pets, not offerings, say the excavators", LS, "we think that in Berenice the animals were not sacrifices to the gods, but just pets."),
  ("Doubts: a rubbish dump; found below a Roman one", SM, "at the time, some experts questioned whether the site was actually a cemetery or a rubbish dump containing animal bones."),
  ("Doubts: no idea of pets in the ancient world", LS, "Many scholars argue that the ancient world had no concept of 'pets,'")],
 ask="What is yours called?")
