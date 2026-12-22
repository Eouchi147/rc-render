"""Batch 22: Would It Work? The eye remedy from Bald's Leechbook."""
from lib import film

film("cure-bald-eyesalve", 4, "Would It Work?", "The 1,000-Year-Old Recipe That Kills Germs", "Garlic, onion, wine, cow bile.",
 "Does the thousand-year-old eye remedy in Bald's Leechbook kill bacteria?", "Strong evidence", "a", "bright", [
 "Garlic. Onion. Wine. And the bile of a cow. A thousand years ago in England, this was eye medicine.",
 "The recipe is in Bald's Leechbook, a healer's handbook. Pound the garlic and onion. Add wine and bile. Leave it nine nights in a brass pot. Then, with a feather, dab it on the eye.",
 "In {2015|twenty fifteen}, scientists made it, and tried it on staph, the germ behind most styes. Did it A, do nothing? B, slow the germs? Or C, kill them?",
 "Three. Two. One.",
 "C. It killed them. Fresh, the mix left about one germ in a hundred alive. After nine days: one in ten thousand, or fewer.",
 "It takes the whole recipe. No ingredient did it alone. Leave out the garlic, or the wine, and it stopped working.",
 "So, does it kill germs? Strong evidence, in the lab. But nobody has shown that it cures people, and it may irritate the eye. Do not try it.",
 "Someone wrote this down before anyone had seen a germ. What else is waiting in an old book?"],
 "A 10th-century English recipe for a sore eye: garlic, onion, wine and cow bile, nine nights in a brass pot. In the lab it kills staph, and only the full recipe works. Not a proven treatment, so do not try it at home. Which old remedy should be tested next?",
 "#Medicine #MiddleAges #Science #History", "Harrison et al. 2015, mBio 6 (doi:10.1128/mBio.01129-15) · Furner-Pardoe et al. 2020, Scientific Reports 10 (doi:10.1038/s41598-020-69273-8) · Anonye et al. 2020 (doi:10.1038/s41598-020-74242-2)",
 [("The recipe: equal garlic and cropleac pounded together, wine and oxgall, nine nights in a brass vessel, on the eye at night with a feather; Bald's Leechbook, British Library Royal 12 D xvii, 10th century", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4542191", "The manuscript was written in the 10th century / the best medicine / The 'wen' is most likely a sty: an infection of an eyelash follicle"),
  ("Against Staphylococcus aureus biofilm in a model wound: about a 2-log drop when fresh (1 in 100 left), 4 to 5 logs after nine days (1 in 10,000 to 1 in 100,000 left)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4542191", "a 4- to 5-log drop if used after 9 days"),
  ("No ingredient worked alone; without garlic or without wine the effect was gone", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4542191", "Dropping either garlic or wine from ES-O or ES-L completely removed the bactericidal activity"),
  ("Repeated in 2020: several other bacteria killed too, and the whole recipe is needed; no data on curing people", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7387442", "Anti-biofilm efficacy of a medieval treatment for bacterial infection requires the combination of multiple ingredients"),
  ("It may irritate the eye", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7562736", "may act as an irritant if applied to the eyes"),
  ("In people only a 48-hour skin safety test has been done, on healthy volunteers", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9667429", "We cannot, therefore, generalise findings to other populations with significant comorbidity")],
 say_as={"Leechbook": "Leech book"}, ask="Which old remedy should be tested next?")
