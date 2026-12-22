"""Batch 22: cure-neanderthal-aspirin, poplar and Penicillium DNA in the tartar of an ill Neanderthal, put to a jury."""
from lib import film

N = "https://www.eurekalert.org/news-releases/519039"; S = "https://www.scientificamerican.com/article/neandertal-tooth-plaque-hints-at-meals-mdash-and-kisses/"; D = "https://www.cambridge.org/core/product/277868021F528D6011DC6A40FFE79C60/core-reader"
film("cure-neanderthal-aspirin", 58, "Would It Work?", "Did a Neanderthal Take Aspirin?", "He had toothache. Did he take something?",
 "Did a Neanderthal with an abscess treat himself with poplar and mould?", "Mixed record", "a", "tense", [
 "This Neanderthal had toothache. More than {40,000|forty thousand} years ago. Did he take something for it?",
 "He lived at El Sidrón cave, in Spain. An abscess had scarred his jaw. He also had a gut bug that causes diarrhoea. Not a good week.",
 "In {2017|twenty seventeen}, scientists tested his tartar, the hard crust a dentist scrapes off. It had trapped DNA.",
 "Exhibit A: poplar, a tree that holds salicylic acid, the natural painkiller behind aspirin. Exhibit B: Penicillium, the mould that gave us penicillin.",
 "So, members of the jury. The case for medicine: he was ill. And the other Neanderthals they tested had no such mould.",
 "The case against: the same study found a pine that grows only in East Asia. So some matches look wrong. And mould also grows on old food.",
 "Would it work? Mixed record. The DNA is there. The doctor's note is not.",
 "So, was it medicine, or a mouldy lunch? One seat is empty. You are the jury."],
 "A Neanderthal with a tooth abscess had DNA from poplar, which holds a natural painkiller, and from Penicillium mould in his tartar. Self-medication, say the authors. Others doubt what such DNA can prove. Medicine, or a mouldy lunch? You are the jury.",
 "#Neanderthal #Archaeology #HistoryOfMedicine #Science", "Weyrich et al. 2017, Nature 544 (doi:10.1038/nature21674) · Dickson et al. 2017, Antiquity 91, Forest moss: no part of the European Neanderthal diet",
 [("The El Sidrón Neanderthal had a dental abscess visible on the jawbone, and an intestinal parasite that causes acute diarrhoea", N, "suffered from a dental abscess visible on the jawbone"),
  ("Four Neanderthal samples from Spy (Belgium) and El Sidrón (Spain), about 42,000 to 50,000 years old", N, "about 42,000 to 50,000 years old (reader's paraphrase of the release)"),
  ("Poplar DNA; poplar holds salicylic acid", S, "DNA from poplar trees (parts of which contain salicyclic acid, historically used in aspirin)"),
  ("Penicillium, the source of penicillin, on one individual's teeth", S, "Penicillium mould (the source of penicillin) turned up on one individual's teeth."),
  ("The mould was not in the other samples; the authors read it as self-medication", N, "not seen in the other specimens / seem to be self-medicating"),
  ("The release itself speaks of mouldy plants", N, "moulded vegetation including Penicillium fungus"),
  ("The same list holds a pine of East Asia, so species names from this method are in doubt", D, "Pinus koraiensis / is endemic to East Asia / hardly any of the taxa identified through metagenomics are plausible dietary candidates"),
  ("An outside researcher, Hervé Bocherens (Tübingen), is not convinced by meals read from plaque DNA", S, "At the moment I would not consider the conclusion robust")],
 say_as={"Sidrón": "See dron", "salicylic": "sally sillic", "Penicillium": "Penny sillium"}, ask="Medicine, or a mouldy lunch?")
