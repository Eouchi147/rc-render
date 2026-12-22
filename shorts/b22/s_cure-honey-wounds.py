"""Batch 22: cure-honey-wounds, honey on wounds from the Edwin Smith papyrus to the Cochrane review."""
from lib import film

E = "https://www.academia.dk/MedHist/Biblioteket/edwin-smith-surg-pap.php"
C = "https://cochranelibrary.com/cdsr/doi/10.1002/14651858.CD005083.pub4/pdf/CDSR/CD005083/CD005083_abstract.pdf"
A, M = "https://pmc.ncbi.nlm.nih.gov/articles/PMC6963415", "https://manukawoundscience.org/medical-grade-manuka-standards"
film("cure-honey-wounds", 52, "Would It Work?", "Honey on a Wound: Magic or Medicine?", "Ancient Egypt put honey on wounds. Does it work?",
 "Does honey help wounds heal?", "Mixed record", "a", "bright", [
 "Do not eat this honey. In ancient Egypt, it went on your wound.",
 "It is in a surgeon's scroll, about {3,600|three thousand six hundred} years old. Day one: fresh meat. After that: grease, honey and lint, every day, until the patient recovers.",
 "So does honey work? Is it A, never? B, on some wounds? Or C, on every wound?",
 "Three. Two. One.",
 "B. On some. In {2015|twenty fifteen}, reviewers weighed {26|twenty-six} trials, with {3,011|three thousand and eleven} patients.",
 "In two trials, second degree burns healed four to five days sooner than under ordinary dressings. Infected surgical cuts did better too, in one small trial. Leg ulcers and diabetic feet? Unclear.",
 "Why would it work? Honey is mostly sugar. It drags water out of bacteria. And it is acid.",
 "Would it work? Mixed record. Good on some burns, unproven on most wounds. And hospitals use sterile honey, not the jar on your toast.",
 "So the scroll was on to something. Which of your grandmother's cures deserves a trial?"],
 "An Egyptian surgeon's scroll, about 3,600 years old, treats wounds with grease, honey and lint. In 2015 a review of 26 trials found honey does speed up some burns. Which of your grandmother's cures deserves a trial?",
 "#AncientEgypt #Honey #HistoryOfMedicine #DidYouKnow", "Edwin Smith Surgical Papyrus, trans. Breasted 1930 · Jull et al. 2015, Cochrane Review (doi:10.1002/14651858.CD005083.pub4)",
 [("The scroll: fresh meat the first day, then grease, honey and lint", E, "Thou shouldst bind it with fresh meat the first day / treat afterwards with grease, honey (and) lint every day until he recovers"),
  ("The papyrus dates from the seventeenth century BCE", E, "The papyrus dates from the seventeenth century B.C."),
  ("26 trials, 3,011 people", C, "We identified 26 eligible trials (total of 3011 participants)."),
  ("Partial thickness (second degree) burns, 2 trials, 992 people: about 4 to 5 days sooner", C, "honey dressings heal partial thickness burns more quickly than conventional dressings / WMD -4.68 days"),
  ("Infected post-operative wounds, one trial of 50 people", C, "Honey healed infected post-operative wounds more quickly than antiseptic washes followed by gauze (1 trial, n=50)"),
  ("Leg ulcers and diabetic foot ulcers: unclear", C, "venous leg ulcers (2 trials, n= 476, low quality evidence) / diabetic foot ulcers (2 trials, n=93, low quality evidence)"),
  ("Sugar, little water and acid", A, "Carbohydrates up to 82.4 per cent of honey; low pH and high osmotic pressure; the osmotic gradient draws bacteria out of the wound (the reader's paraphrase of the page)"),
  ("Hospital honey is sterilised and is not the honey sold as food", M, "Gamma irradiation is commonly used to sterilize honey for medical use. / Do not use grocery store honey on wounds. / Hospitals and wound care clinics generally use FDA-cleared or CE-marked products.")],
 ask="Which of your grandmother's cures deserves a trial?")
