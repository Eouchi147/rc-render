"""Batch 22: animals-ibis, the ibis mummies of Thoth: wild birds, and parcels with no bird in them."""
from lib import film

PM, AR = "https://pmc.ncbi.nlm.nih.gov/articles/PMC6853290", "https://archaeology.org/issues/march-april-2014/features/egypt-animal-mummies-brooklyn-museum/"
film("animals-ibis", 88, "Animals", "The Bird Mummy With No Bird", "It should hold a bird. It holds feathers.",
 "Were Egypt's millions of mummified ibises wild birds?", "Plausible", "a", "bright", [
 "This mummy should hold a bird. The scan shows only feathers.",
 "It was a gift for Thoth, the Egyptian god of wisdom and writing. His bird was the ibis, and people gave him millions.",
 "One site alone holds about {4 million|four million}, packed underground.",
 "So where do you get four million birds? A, from huge farms? B, from the wild? Or C, from abroad?",
 "Three. Two. One.",
 "B. The wild, it seems. In {2019|twenty nineteen}, scientists read the DNA of {14|fourteen} mummies. It points to wild birds, kept tame for a short time.",
 "One priest wrote that he fed {60,000|sixty thousand} of them, on clover and bread.",
 "And the empty parcels? Scans keep finding them. One held snakes. An ancient text demands one god in one jar. Six priests went to prison.",
 "Wild birds? Plausible. Fourteen mummies cannot speak for millions.",
 "Your god ordered a bird. You sent feathers. Who gets the complaint?"],
 "Millions of ibises were wrapped and given to Thoth, the Egyptian god of writing. DNA points to wild birds, tamed for a short time. But scans show that some parcels hold no bird at all. You paid for a bird and got feathers: who do you complain to?",
 "#AncientEgypt #Ibis #Mummies #Animals", "Wasef et al. 2019, PLOS ONE (PMC6853290) · Archaeology Magazine, March 2014, Messengers to the Gods (Brooklyn Museum scans)",
 [("A bundle in the shape of an ibis holds only feathers", AR, "CT scans reveal that the bundle is stuffed with feathers, but no ibis skeleton."),
  ("Another ibis bundle holds snakes; others hold nothing", AR, "X-rays reveal multiple snakes in an \"ibis\" mummy, as well as mummy bundles without any remains"),
  ("The text that demands one god in one jar", AR, "The document outlines reforms that call for \"one god in one jar,\" meaning one whole animal per purchase."),
  ("Six priests were imprisoned; the exact crime is not certain", AR, "Whatever their crime, six priests were imprisoned."),
  ("Millions given to Thoth, god of wisdom and writing", PM, "One type were birds sacrificed in their millions to Thoth, the Egyptian god of wisdom and writing."),
  ("About four million at Tuna el-Gebel", PM, "contains approximately four million Sacred Ibis mummies, the largest known number of birds"),
  ("Fourteen mummies read; the DNA points to short-term taming of wild birds", PM, "the first study of complete mitochondrial genomes of 14 Sacred Ibis mummies / This suggests a sustained short-term taming of the wild migratory Sacred Ibis for the ritual yearly demand."),
  ("A priest, Hor of Sebennytos, fed about 60,000 ibises with clover and bread", PM, "clover and bread (Hor of Sebennytos, second century BC, about 60,000 Sacred Ibis)")],
 say_as={"Thoth": "Thohth"}, ask="Who gets the complaint?")
