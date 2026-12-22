"""Batch 22: words-pompeii-graffiti, the walls of Pompeii as a comments section."""
from lib import film

W, P, FO = "https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices", "https://pastebin.com/C20dXFLZ", "https://sourcebooks.web.fordham.edu/ancient/pompeii-inscriptions.asp"
film("words-pompeii-graffiti", 77, "In Their Own Words", "Pompeii Had a Comments Section", "Pompeii had a comments section. It was the wall.",
 "Did people in Pompeii really write jokes, insults and bad reviews on the walls?", "Established", "d", "bright", [
 "Long before the internet, Pompeii had a comments section. It was the wall.",
 "In the Basilica, somebody wrote: I wonder, wall, that you have not collapsed, with the tedious scribbles of so many writers.",
 "Same building. A troll. Epaphra, you are bald!",
 "An angry review. Innkeeper! You sell us water, and keep the good wine for yourself!",
 "Lost property. A copper pot has been taken from this shop. Reward: {65|sixty-five} sesterces.",
 "At a bar, a whole thread. Successus the weaver loves Iris. She does not care. The reply: You are jealous, and I am better looking! The last word: You love Iris, but she does not love you.",
 "Now, one of these is fake. A, On April {19th|nineteenth}, I made bread. B, Stronnius knows nothing! Or C, Gladiators, wipe your feet!",
 "Three. Two. One.",
 "C. We made that up. The bread and the insult are real.",
 "Real graffiti? Established. In the year {79|seventy-nine}, Vesuvius buried the walls. Comments closed. So, your turn. What would you scratch on the wall?"],
 "Jokes, insults, a bad review, a missing pot and a love triangle: all of it scratched or painted on the walls of Pompeii before AD 79. Every one has a number in the great catalogue of Latin inscriptions. What would you scratch on the wall?",
 "#Pompeii #AncientRome #Graffiti #History", "Corpus Inscriptionum Latinarum IV: 64, 1816, 1904, 2409a, 3948, 8258, 8259, 8792 · World History Encyclopedia, Pompeii: Graffiti, Signs and Electoral Notices · Fordham Ancient History Sourcebook",
 [("The wall that has not collapsed", W, "I admire you, wall, for not having collapsed at having to carry the tedious scribblings of so many writers."),
  ("The same: CIL IV 1904, with the Latin and the Basilica", "https://sententiaeantiquae.com/2012/03/21/cil-iv-1904/", "admiror, paries, te non cecidisse ruinis, qui tot scriptorum taedia sustineas / I am amazed, wall, that you have not fallen in ruins, you who bear the weight of so many boring inscriptions."),
  ("Epaphra is bald: CIL IV 1816, the Basilica", P, "VIII.2, basilica, 1816: Epaphra, you are bald!"),
  ("The innkeeper", W, "You deserve to pay for all your tricks, innkeeper. Selling us water and keeping the good wine for yourself!"),
  ("The innkeeper, number, Latin and place: CIL IV 3948, an inn at I.2.24", "https://nunc.ch/en/too-much-water-in-wine-is-cheating/", "Innkeeper, may you in turn fall victim to such lies: you sell water, and drink the neat wine yourself!"),
  ("The copper pot", FO, "A copper pot has been taken from this shop. Whoever brings it back will receive 65 sesterces."),
  ("The copper pot, number: CIL IV 64", P, "VIII, Street of the Theaters, 64: A copper pot went missing from my shop."),
  ("Successus, Iris and the bar", W, "Successus the weaver loves a barmaid named Iris who does not care about him. And the more he begs, the less she cares."),
  ("The thread, on the entry wall of the inn at I.10.3: the rival, the reply, the last word", "https://foodanddining.omeka.net/exhibits/show/roman-cauponae/graffiti/a-roman-love-triangle", "A rival wrote this. / You who are bursting with jealousy, don't dare to harry someone who is more attractive than you. / You love Iris, who does not care about you."),
  ("The last word: CIL IV 8258 and 8259, the Bar of Prima (I.10.2-3)", P, "I have spoken. I have written all there is to say. You love Iris, but she does not love you."),
  ("The bread: CIL IV 8792, gladiators' barracks", P, "On April 19th, I made bread."),
  ("Stronnius: CIL IV 2409a", P, "Stronius Stronnius knows nothing!")],
 say_as={"Epaphra": "Eppa-fra", "Successus": "Suck-sessus", "Stronnius": "Stronny-us", "sesterces": "sester-seez"}, ask="What would you scratch on the wall?")
