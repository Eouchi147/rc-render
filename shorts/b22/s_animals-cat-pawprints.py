"""22.93 animals-cat-pawprints: two medieval cats who left their mark on books. The page itself is the stage."""
from lib import film

APP = "https://theappendix.net/posts/2013/03/of-cats-and-manuscripts"
NG = "https://www.nationalgeographic.com/history/article/130326-animals-medieval-manuscript-books-cats-history"
TP = "https://thijsporck.com/2016/08/08/paws-pee-and-pests/"
film("animals-cat-pawprints", 93, "Animals", "The Cat Who Signed a Medieval Book", "Inky paws, 1445.",
 "Did cats really walk on medieval books?", "Established", "f", "bright", [
 "This page was written in {1445|fourteen forty-five}. Look closer. Somebody walked across it.",
 "A cat. In {2011|twenty eleven}, a historian found these paws in the archives of Dubrovnik. He thinks it pounced on the ink pot first, then the book.",
 "It was not alone. Around {1420|fourteen twenty}, in Deventer, a scribe left a book open overnight. By morning, a cat had peed on it.",
 "What did he do next? A, tear out the page? B, curse the cat in writing? Or C, blame a colleague?",
 "Three. Two. One.",
 "B. He left the rest of the page empty, and drew the cat. Then he wrote: cursed be the pesty cat that urinated over this book. His warning: never leave books open at night.",
 "So why keep one? Mice. A book in Cambridge has their tooth marks on every page.",
 "Did cats really walk on medieval books? Established. This one left its signature.",
 "Nearly six hundred years later, nothing has changed. What has your cat walked on?"],
 "A cat stepped in the ink and walked across a book in Dubrovnik in 1445. In Deventer, a scribe found his page wet one morning, drew the culprit and cursed it in Latin. What has your cat walked on? Names and photos, please.",
 "#CatsOfHistory #Medieval #Manuscripts #CatTok", "Filipović 2013, Of Cats and Manuscripts, The Appendix · Porck 2016, Paws, Pee and Pests · Cologne, Historisches Archiv, G.B. quarto 249, fol. 68r",
 [("The historian Emir Filipović, working in the Dubrovnik State Archives, found pages stained with cat paw prints; his reading is ink pot first, then book", APP, "I came across some pages which were stained with cat paw prints / pounced first on the ink container and then on the book, branding it for the ensuing centuries"),
  ("He found it in July 2011, in a 15th century manuscript from Dubrovnik", NG, "While thumbing through the medieval manuscript in July 2011 / a 15th century manuscript from Dubrovnik, Croatia"),
  ("The book dates to 1445 (search extract)", "https://www.mentalfloss.com/article/49796/book-1445-shows-cats-have-always-been-handful", "Book From 1445 Shows Cats Have Always Been a Handful"),
  ("Around 1420 a Deventer scribe found his page ruined by cat urine, left the rest empty, drew a cat and cursed it", TP, "A Deventer scribe, writing around 1420, found his manuscript ruined by a urine stain left there by a cat the night before. / He was forced to leave the rest of the page empty, drew a picture of a cat and cursed the creature with the following words / Cursed be the pesty cat that urinated over this book during the night in Deventer."),
  ("He warned others not to leave books open at night where cats can come", TP, "warns against leaving open books out at night where cats can reach them (reader's summary of the translated curse)"),
  ("Mice were worse: a Boethius of the eleventh century in Cambridge, Corpus Christi College MS 214", TP, "The manuscript has been all but devoured by rats and mice and every page shows the marks of their teeth.")],
 say_as={"Deventer": "Day-venter", "Dubrovnik": "Doo-brov-nick"}, ask="What has your cat walked on?")
