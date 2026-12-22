"""22.60 cure-willow-bark: a clergyman chews a tree in 1757, and how much of the aspirin legend is true."""
from lib import film

L = "https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-105721/"
C = "https://www.theconversation.com/hippocrates-and-willow-bark-what-you-know-about-the-history-of-aspirin-is-probably-wrong-148087"
R = "https://pmc.ncbi.nlm.nih.gov/articles/PMC4360122"
film("cure-willow-bark", 60, "Would It Work?", "He Chewed a Tree, Then Dosed 50 People", "Would it work?",
 "Did willow bark work before aspirin?", "Plausible", "f", "bright", [
 "Around {1757|seventeen fifty-seven}, an English clergyman chewed a tree. It tasted awful. So he gave it to {50|fifty} people.",
 "The tree was a willow. Edward Stone believed that cures grow near their causes. Fevers loved wet ground. So did willows.",
 "He dried a pound of bark on a baker's oven and dosed the sick every four hours. In {1763|seventeen sixty-three}, he told the Royal Society it hardly ever failed.",
 "Did the ancient Greek Hippocrates get there first, with willow for pain? True, or false?",
 "Three. Two. One.",
 "False, it seems. In his writings, willow turns up once: burn the leaves, and use the smoke.",
 "The bark does hold salicin, a cousin of aspirin. But the name aspirin comes from another plant: meadowsweet, or Spiraea.",
 "So, would his bark work? Plausible. A review of trials found moderate evidence that willow extract eases back pain.",
 "His toughest fevers only broke when he mixed in Peruvian bark. It holds quinine, which kills malaria.",
 "Wrong theory, right tree. Would you have swallowed it?"],
 "In 1763 an English clergyman told the Royal Society that willow bark cured fevers. The Hippocrates part of the aspirin story is much shakier. Would you have swallowed it?",
 "#Aspirin #HistoryOfMedicine #Willow #Mythbusting", "Stone 1763, Philosophical Transactions 53 · Wood 2015, Phil. Trans. R. Soc. B (PMC4360122) · The Conversation 2020 · Vlachojannis and others 2009, Phytotherapy Research",
 [("He tasted the bark about six years before 1763; it was very bitter; he gave it to about fifty people", L, "About six years ago, I accidentally tasted it, and was surprised at its extraordinary bitterness / It hath been given I believe to fifty persons"),
  ("Willows and agues share wet ground; remedies lie near causes", L, "As this tree delights in a moist or wet soil, where agues chiefly abound / that their remedies lie not far from their causes (second phrase: jimandreas.github.io copy of the letter)"),
  ("Near a pound, dried on a baker's oven; a dose every four hours; it never failed except in a few autumnal and quartan agues", L, "which I dried in a bag, upon the outside of a baker's oven, for more than three months / repeated it every four hours between the fits / never failed in the cure, except in a few autumnal and quartan agues"),
  ("Hippocrates barely mentions willow: one reference, burning the leaves for smoke. (The 2015 commentary, PMC4360122, still repeats that he knew of the bark for pain; the 2020 article went back to the texts)", C, "But his writings barely mention willow. (reader summary: only one reference, burning willow leaves to make smoke for fumigation)"),
  ("Salicin was named from willow bark in 1828; the name Aspirin comes from acetyl and Spiraea, meadowsweet", "https://www.sciencehistory.org/stories/magazine/aspirin-turn-century-miracle-drug", "the combination of acetyl; the Latin Spiraea / On 6 March 1899 the Bayer Company registered the product under the trade name Aspirin / isolated a yellow substance from the tannins of willow trees that he named salicin"),
  ("Willow bark extract and low back pain: moderate evidence", "https://pubmed.ncbi.nlm.nih.gov/19140170/", "The review provides moderate evidence of effectiveness for the use of ethanolic willow bark extract in low back pain."),
  ("The stubborn fevers yielded when Peruvian bark was added; quinine kills malaria parasites", R, "The active ingredient was the alkaloid quinine, an anti-malarial compound that acts to kill malarial parasites. / (letter) totally routed its adversary")],
 say_as={"salicin": "sallissin", "Spiraea": "Spy-ree-uh"}, ask="Would you have swallowed it?")
