"""Batch 22: cure-pozzino-pills, the zinc tablets in a tin from the Pozzino shipwreck."""
from lib import film

P = "https://pmc.ncbi.nlm.nih.gov/articles/PMC3557061"; C = "https://www.chemistryworld.com/news/digging-up-ancient-drug-formulations-/5780.article"
film("cure-pozzino-pills", 59, "Would It Work?", "The Pills From the Shipwreck", "Lost at sea for 2,000 years. Still in the tin.",
 "Were the tablets from the Pozzino shipwreck a real medicine for sore eyes?", "Plausible", "d", "warm", [
 "These pills sank with a ship, more than {2,000|two thousand} years ago. The tin kept them dry.",
 "The wreck lies off Tuscany, {18|eighteen} metres down. On board: a bronze cupping vessel, a stone mortar, and {136|a hundred and thirty-six} little wooden vials. Probably a doctor's kit.",
 "And one small tin of flat grey tablets, {4|four} centimetres wide. Try swallowing that.",
 "So what were they for? Is it A, seasickness? B, sore eyes? Or C, hair loss?",
 "Three. Two. One.",
 "B. Sore eyes, say the chemists. In {2013|twenty thirteen}, they read the recipe. Mostly zinc. Then starch, beeswax, pine resin, fats, and threads of linen.",
 "You did not swallow it. You ground it up with water, and dabbed it on. Pliny himself wrote that zinc ore was good for eyes.",
 "Would it work? Plausible. We still put zinc in wound dressings. But one expert calls the eye evidence a little thin. How well it worked, nobody knows.",
 "The tin came without instructions. Would you put it in your eye?"],
 "A Roman-era ship sank off Tuscany with a doctor's kit on board, and a tin of grey tablets inside it. Chemists found mostly zinc, with beeswax, pine resin and linen. Probably for sore eyes, though not everyone is sure. Would you put it in your eye?",
 "#Shipwreck #Rome #HistoryOfMedicine #Archaeology", "Giachi et al. 2013, PNAS 110, 1193-1196 (doi:10.1073/pnas.1216776110) · Chemistry World, January 2013",
 [("The wreck: Gulf of Baratti, about 18 m down, found in 1974, probably 140 to 130 BC", P, "a depth of about 18 m / the second half of the second century B.C. (probably 140 to 130 B.C.) [dash in the page written as 'to']"),
  ("The kit: 136 boxwood vials, tin boxes, a small stone mortar, a bronze cupping vessel, an iron probe", P, "a physician was traveling by sea with his professional equipment"),
  ("The tablets: grey discs about 4 cm wide and up to 1 cm thick, in a tin box (the paper counts six in the abstract, five in the text, so the film gives no count)", P, "six flat, gray, discoid tablets / were five discoid tablets / in diameter, with a maximum thickness of 1 cm"),
  ("Zinc about 75 per cent of what the microscope measured; hydrozincite and smithsonite the main ingredients; starch, beeswax, plant and animal fats, pine resin, linen fibres", P, "the main element (75%) / by far the most abundant ingredients"),
  ("Eye medicine, from the ingredients and the round shape", P, "is consistent with an ophthalmic use"),
  ("Pliny and Dioscorides wrote that cadmia (zinc ore) was useful for eye medicines", P, "Pliny and Dioscorides are said to have described cadmia as useful for eye medicines (reader's paraphrase of the paper)"),
  ("Not swallowed: mixed with water, used on the body", C, "were instead intended to be suspended in water and used topically / they were then ground down with a liquid, normally water or milk"),
  ("Doubt: Jackson on the eye evidence", C, "the evidence is still a little thin to conclusively say that Pozzino tablets are intended for ocular use"),
  ("The sealed tin kept them dry; how well the medicine worked is not known", "https://www.smithsonianmag.com/legacy_blog/whats-inside-a-2000-year-old-shipwreck-preserved-roman-pill/", "Because the vessels had been sealed, the pills had been kept completely dry over the years. / it remains to be seen just how effective this sort of compound would have been"),
  ("Zinc today", C, "Zinc oxide, for example, is used in bandages and wound dressings to prevent microbial growth")],
 say_as={"Pozzino": "Pot zeeno", "Pliny": "Plinny"}, ask="Would you put it in your eye?")
