"""22.94 animals-dog-epitaph: a gravestone speaks, and the viewer guesses who. Margarita, a white hunting dog from Gaul, and Patricus, from Italy."""
from lib import film

EH = "https://emilyshauser.weebly.com/hocw100/hocw69-epitaph-for-margarita-gaul-modern-france-1st-2nd-centuries-ce"
EI = "https://engelsbergideas.com/notebook/the-ancients-loved-dogs-too/"
film("animals-dog-epitaph", 94, "Animals", "Who Speaks from This Roman Grave?", "I was never chained up, it says.",
 "Did Romans mourn their dogs?", "Established", "a", "warm", [
 "A Roman gravestone speaks. I was born in Gaul, it says. I was never chained up, and never beaten.",
 "I would lie on a soft lap. And when I was tired, I had a cushion, laid out for me.",
 "So who is speaking? Is it A, a freed slave? B, a dancer? Or C, a dog?",
 "Three. Two. One.",
 "C. A dog, called Margarita. It means Pearl, and her coat was as white as snow.",
 "She was trained to run without fear in the woods, and to hunt in the hills. And she never barked more than necessary.",
 "She died giving birth. Someone gave her marble, and a poem, so she could tell us herself.",
 "She was not the only one. In Italy, someone buried Patricus. The stone says: I have carried you here, our puppy, wet with tears.",
 "Did Romans mourn their dogs? Established. They carved it in stone.",
 "Margarita is in the British Museum now. If your dog could leave one line, what would it say?"],
 "A Roman gravestone speaks in the first person: born in Gaul, never chained, always welcome on a lap. It belongs to Margarita, a white hunting dog. If your dog could leave one line in stone, what would it say?",
 "#DogsOfHistory #AncientRome #Dogs #BritishMuseum", "CIL VI 29896, British Museum, Epitaph for Margarita (translation: E. Hauser) · Epitaph for Patricus, Engelsberg Ideas",
 [("Margarita was born in Gaul, was never chained or beaten, lay on her owners' laps and had her own cushion", EH, "I was born in France. / I was never chained up / or beaten / and instead I'd lie on my master and mistress' soft lap / and I knew, when I was tired, to go to bed on the cushion laid out for me"),
  ("Her name means Pearl and her coat was white as snow", EH, "My name comes from a sea-pearl, to match my appearance. / my fur snow-white / Margarita ('Pearl')"),
  ("She was trained to run in the woods and hunt in the hills, and did not bark more than necessary", EH, "I was trained to run without fear in the woods and to hunt in the hills. / I didn't bark more than necessary"),
  ("She died giving birth, and lies under a small marble; 1st to 2nd century CE; British Museum", EH, "but now I've succumbed to death trying to give birth and the earth has covered me under this little marble."),
  ("The epitaph was for a beloved dog from Gaul that died, probably while giving birth", "https://www.eagle-network.eu/virtual-exhibition/inscriptions/4.3Margarita.html", "epitaph for a beloved dog that died, probably while giving birth; trained for hunting, later a house pet that rarely barked (reader's summary)"),
  ("Patricus, first century AD, Italy", EI, "I have carried you here, our puppy, wet with tears / what a pet, what a darling pet we've lost.")],
 say_as={"Patricus": "Pa-tree-kuss", "Gaul": "Gawl"}, ask="What one line would your dog leave in stone?")
