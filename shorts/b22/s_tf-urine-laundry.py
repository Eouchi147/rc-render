from lib import film

O = "https://scholarlypublications.universiteitleiden.nl/access/item:2716027/download"
S = "https://atlas.perseus.tufts.edu/library/passage/urn:cts:latinLit:phi1348.abo020.perseus-eng2:23/text/"
V = "https://parisianfields.com/2016/01/31/vespasiennes-does-a-roman-emperor-deserve-this-2/"
film("tf-urine-laundry", 37, "True or False?", "Did Romans Wash Clothes in Urine?", "The Roman detergent. True or false?",
 "Did the Romans wash their clothes with urine?", "Strong evidence", "a", "bright", [
 "A clean white tunic. And the secret ingredient? It comes from you.",
 "The Romans washed their clothes in urine. True, or false?",
 "Three. Two. One.",
 "True. Leave urine to go stale, and it makes ammonia. And ammonia lifts grease.",
 "The job belonged to the fuller. His workers stood in tubs and trod the cloth with their feet. Then they rinsed it, in cleaner and cleaner water.",
 "But the story has grown. Historian Miko Flohr says the usual cleaner was clay, called fuller's earth. And nothing shows that these shops stank more than others.",
 "Then came the tax. Emperor Vespasian put one on urine. His son Titus complained.",
 "So Vespasian held a coin under his nose. Does it smell? No. And yet, it comes from urine. Hence the saying: money does not stink.",
 "Urine in the wash? Strong evidence. A stinking city? Not proven.",
 "Paris even named its street urinals after him: vespasiennes. So, would you wear the tunic?"],
 "Romans did wash clothes with stale urine: it makes ammonia, and ammonia lifts grease. An emperor even taxed it. But the usual cleaner was clay, and nothing shows that Roman laundries stank out the street. Would you wear the tunic?",
 "#AncientRome #TrueOrFalse #HistoryFacts #Laundry", "Flohr 2017, Fulling, Oxford Classical Dictionary · Suetonius, Life of Vespasian 23 · Pliny, Natural History 28",
 [("Fullers used alkaline chemicals, aged urine and fuller's earth, against grease; Pliny mentions the urine", O, "alkaline chemicals, including fuller's earth (calcium montmorillonite) and aged urine (i.e., ammonia) / served to dissolve animal fats and remove stains / urine use is mentioned in literary sources (Plin. NH 28.26)"),
  ("The part of urine has been overstated; clay was the more common cleaner", O, "The use of human urine has been overstated by 20th-century scholars / fuller's earth appears to have been the more common chemical agent"),
  ("Workers trod the cloth in tubs between low walls; the rinse went from dirtier to cleaner water", O, "trample the textile under foot / tubs fixed in a bed of waterproof mortar surrounded by a low wall that could be used by workers to support their arms / in which clothes moved step by step from dirtier to cleaner water"),
  ("No evidence of more smell than other crafts; the shops were not pushed to the edge of town", O, "There is no evidence suggesting that fulling caused more nuisance than other urban crafts / it is clear that the process was not spatially marginalized"),
  ("Titus blamed his father for the tax on urine; the coin under the nose; it came from urine", S, "in the reader's paraphrase: Titus blamed him for even laying a tax upon urine; a coin from the first payment held to his nose (Suetonius, Vespasian 23)"),
  ("The Paris street urinals were named vespasiennes, after the emperor", V, "giving them a new name: Vespasiennes / Money has no smell")],
 say_as={"vespasiennes": "vespasienne"}, ask="Would you wear the tunic?")
