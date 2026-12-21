"""The words of every short, with the narrator, the sources and the post text. One entry per film.
{shown|spoken} shows one thing and says another. Run it to write films/<id>/script.json and print lengths."""
import json, os, re
SITE = "residualcontinuum.com"
F = {}
def film(id, n, title, hook, claim, verdict, narrator, mood, beats, caption, tags, sources):
    F[id] = dict(id=id, code=f"17.{n:02d}", series="New Evidence", title=title, hook=hook, claim=claim, verdict=verdict, narrator=narrator, mood=mood,
                 beats=[{"say": b} for b in beats], caption=f"{caption}\n\nVerdict: {verdict}. Weigh it yourself: {SITE}", hashtags=tags + " #WeighItYourself", sources=sources)

film("sahura-chamber", 1, "The Pyramid Room Everyone Mislabelled", "The wrong room, for almost 200 years.",
 "Where was King Sahura actually buried inside his pyramid?", "Established", "f", "tense", [
 "For almost two centuries, the plan of this pyramid was wrong.",
 "In {1837|eighteen thirty-seven}, John Perring got inside the pyramid of Sahura, at Abusir in Egypt. He found a room in the middle, and took it for the king's burial chamber. That plan stood.",
 "But it was only the room before the room. Behind its western wall, under metres of rubble, a team clearing the pyramid since {2019|twenty nineteen} found the real one.",
 "Almost nine metres long. The largest securely documented burial chamber of its age. And one of its roof beams, about {80|eighty} tonnes, had come down.",
 "Inside, somebody had been thorough. The king's basalt sarcophagus was smashed to pieces. There was rope under a piece of the lid. And in the floor where it once stood, a hole.",
 "The team's working idea is robbers, hunting for whatever might be hidden underneath.",
 "So, was this the king's burial chamber? Established. Who broke in, and when? Still an open question.",
 "One of Egypt's royal pyramids, on paper since {1837|eighteen thirty-seven}, and the most important room was missing."],
 "John Perring drew the inside of Sahura's pyramid in 1837 and took the middle room for the burial chamber. A team clearing the rubble has now found the real one behind its western wall, with a fallen beam of about 80 tonnes and a sarcophagus smashed to pieces.",
 "#Egypt #Pyramids #Archaeology #AncientEgypt", "Abusir Project 2026 (doi:10.1177/03075133261496303) · HeritageDaily, 4 Dec 2026")

film("cave-dna", 2, "They Left DNA on the Cave Wall", "The bare rock was the surprise.",
 "Can the DNA of Ice Age people survive on a cave wall?", "Strong evidence", "d", "warm", [
 "The people who went into these caves may have left more than paint. They left DNA.",
 "A team tested {54|fifty-four} samples from {11|eleven} caves in Spain and Portugal. Hand stencils. Simple marks. Flakes of pigment from Altamira.",
 "Five of them held ancient human DNA. And here is the odd part. Four of those five came from bare rock.",
 "The bare patches were the control samples. They were taken as the blank, to show what nothing looks like.",
 "Two samples held human DNA, and no trace of any animal. The team's suggestion: somebody put it there directly, perhaps with saliva.",
 "In one Spanish cave, it points to hunter-gatherers who lived in western Europe before farming arrived.",
 "So can DNA last thousands of years on a cave wall? Strong evidence. Is it the artist's? Awaiting evidence. The one painted panel that worked gave it up from the crust on top of the paint.",
 "But somebody stood here, in the dark. And the wall kept a little of them."],
 "54 samples from 11 caves in Spain and Portugal. Five held ancient human DNA, and four of those came from bare rock that was only sampled as a blank. What the walls of the painted caves may have kept.",
 "#CaveArt #AncientDNA #IceAge #Archaeology", "Bossoms Mesa et al. 2026, Nature Communications (doi:10.1038/s41467-026-74234-2)")

film("oldest-wreck", 3, "The Ship That Sank When Giza Was New", "The ship is gone. Its cargo isn't.",
 "Is the wreck off Kekova, Turkey, the oldest shipwreck ever found?", "Plausible", "a", "tense", [
 "This may be the oldest shipwreck ever found. And there is no ship.",
 "Off Kekova, in southern Turkey, local sailors gave an archaeologist a clue. In {2024|twenty twenty-four}, Hakan Öniz followed it down.",
 "The wood is gone. What was left was the cargo: big clay jars, stuck fast to a rocky slope. Freeing them took divers about four months.",
 "The first estimate is around four and a half thousand years old. That is the age of the Giza pyramids.",
 "And the jars are a clue. Many wear a raised belt of clay, and some of them, or their clay, may come from the Jordan Valley, far to the south east.",
 "Some still hold a residue you can see. Oil, wine, or resin? The tests aren't back.",
 "So, the oldest wreck we know? Plausible. The date is tentative, and the old record holder, off Greece, is only a few centuries younger.",
 "Somewhere behind those islands a crew ran for shelter. The pots remember the route."],
 "Local sailors gave the clue. On the sea floor off Kekova, Turkey: no ship at all, only its cargo of clay jars, stuck to the rock for perhaps 4,500 years. Is it the oldest shipwreck ever found?",
 "#Shipwreck #Turkey #BronzeAge #Archaeology", "Öniz & Öztosun 2026, Journal of Maritime Archaeology (doi:10.1007/s11457-026-09532-3) · Sowada 2026, The Conversation · ScienceDaily, 26 Oct 2026")

film("first-feast", 4, "Four Scratches on an Elephant", "2.6 million years old. Four cuts.",
 "Did our ancestors butcher an elephant 2.6 million years ago?", "Strong evidence", "f", "warm", [
 "Four scratches on a rib. They are two point six million years old. And they were made with a stone knife.",
 "This is the Afar, in Ethiopia. An elephant of about ten tonnes died by a lake, lying on its left side.",
 "Then came the guests. Crocodiles. Hyenas, who left {26|twenty-six} droppings. And somebody else, carrying stones.",
 "Around the bones lay {513|five hundred and thirteen} pieces of flaked stone. Some still fit back together, like a broken plate. They were struck right here.",
 "The stone was good, sharp stone, carried in on purpose. More than one individual would likely carry. So they came as a group, or they came back.",
 "Two hammerstones, too. One lay among pieces of the skull. Perhaps for the fat inside.",
 "So did they butcher it? Strong evidence. Did they hunt it? Nothing here shows that. It may simply have been found.",
 "Long before cities, before fire, before us: somebody looked at ten tonnes of elephant, and went to fetch the tools."],
 "Four cut marks on one rib, 513 pieces of flaked stone and the droppings of the competition. In Ethiopia, 2.6 million years ago, somebody took a stone knife to a ten-tonne elephant.",
 "#HumanEvolution #Ethiopia #StoneAge #Archaeology", "Ledi-Geraru Research Project 2026, Nature (doi:10.1038/s41586-026-11386-7) · HeritageDaily, 10 Dec 2026")

film("roman-concrete", 5, "The Concrete That Heals Itself", "Crack it. Add water. Wait.",
 "Could Roman concrete repair its own cracks?", "Strong evidence", "d", "bright", [
 "Crack this concrete, run water through it, and in two weeks the crack is gone.",
 "The dome of the Pantheon in Rome is nearly nineteen hundred years old. No steel inside. Still up.",
 "For years, people looked at Roman concrete and saw little white lumps. They blamed bad mixing.",
 "In {2023|twenty twenty-three}, a team led from MIT said no. The lumps are the trick. The Romans used quicklime, which heats up when it meets water, and leaves brittle white lumps of lime.",
 "When a crack opens, it runs through a lump. Water gets in, dissolves some of the lime, and it sets again as new stone, inside the crack.",
 "They tested it. The Roman recipe sealed itself within two weeks. The same mix without quicklime never did.",
 "Then Pompeii answered. On a building site buried in {79|seventy-nine} CE, the piles were still waiting: quicklime, already mixed in dry.",
 "Self-healing concrete? Strong evidence. Remember, though: we only see the Roman buildings that survived."],
 "Little white lumps in Roman concrete used to be blamed on bad mixing. They may be the reason it lasts. The lab test, and the building site at Pompeii that backed it up.",
 "#Rome #Pantheon #Pompeii #AncientEngineering", "Seymour et al. 2023, Science Advances (doi:10.1126/sciadv.add1602) · Vaserman et al. 2025, Nature Communications (doi:10.1038/s41467-025-66634-7)")

film("dodecahedron", 6, "Rome's Strangest Object", "130 of them. No instructions.",
 "What were the Roman dodecahedra for?", "Open question", "a", "bright", [
 "We have about {130|a hundred and thirty} of these from the Roman world. And nobody wrote down what they were for.",
 "Twelve faces. A hole in every face. A knob on every corner. Hollow, cast in bronze, and very hard to make.",
 "They turn up in Britain, France, Germany. Never in Italy. Not one is mentioned in any Roman text we have.",
 "In {2023|twenty twenty-three}, volunteers digging near the English village of Norton Disney found another one, in a pit with Roman pottery.",
 "A measuring tool? The sizes don't match each other. A tool of any kind? Theirs shows no wear at all.",
 "The volunteers lean towards ritual, something from local belief. But archaeologists say ritual a lot, when they are stuck.",
 "So what was it? Open question. A real one. Good evidence, and no answer.",
 "It took great skill, and somebody cared for it. Then they stopped, and took the reason with them. So: what is your guess?"],
 "Twelve faces, a hole in each, a knob on every corner. About 130 Roman dodecahedra are known, none from Italy, and no Roman text we have mentions them. What is your guess?",
 "#RomanEmpire #Dodecahedron #AncientMysteries #Archaeology", "Norton Disney History and Archaeology Group 2024 · Current Archaeology 429 (2025) · Hitchens")

film("roanoke", 7, "Roanoke: The Clue Was the Address", "One word on a post.",
 "What happened to the lost colony of Roanoke?", "Plausible", "f", "tense", [
 "More than a hundred people vanished, and left one word carved on a post.",
 "Roanoke Island, {1587|fifteen eighty-seven}. An English colony, short of supplies. Its governor, John White, sailed home for help. It took him three years to get back.",
 "The place was empty. And there, on the post: Croatoan.",
 "It sounds like a curse. It was an address. Croatoan was the next island down the coast, home to people the English knew. And they had agreed to carve where they were going.",
 "White set out to look. A storm turned him away, and he never got there.",
 "Today it is called Hatteras. In {2025|twenty twenty-five}, archaeologists there reported heaps of tiny iron flakes, the kind that fly off a blacksmith's hammer. The layer dates to about the right time.",
 "Case closed? Not yet. Sceptics want to see a forge, or a grave. And it hasn't been through peer review.",
 "So: they moved in with the neighbours? Plausible. The strangest thing about the lost colony may be that it told us where it went."],
 "More than a hundred English colonists vanished from Roanoke and left one word: Croatoan. It was not a curse. It was the name of the next island. What the iron flakes on Hatteras can and cannot tell us.",
 "#Roanoke #LostColony #AmericanHistory #Archaeology", "Horton, reported in Live Science 2025 · History.com 2025 · Ewen & Shields 2024, Becoming the Lost Colony")

film("otzi", 8, "The Oldest Cold Case in Europe", "Shot in the back.",
 "How did Ötzi the Iceman die, and who was he?", "Established", "d", "tense", [
 "The victim is about {45|forty-five}. He has been dead for five thousand three hundred years. And he was shot in the back.",
 "Hikers found him in {1991|nineteen ninety-one}, high in the Alps, melting out of the ice. They call him Ötzi.",
 "The arrow went in behind his left shoulder and cut an artery. He bled to death. But look at his right hand. It is sliced almost to the bone. Perhaps from blocking a blade.",
 "His last meal was still inside him. Ibex, deer, and wheat.",
 "In {2023|twenty twenty-three}, his DNA was read again, properly. His skin was darker than most Europeans' today. He was probably going bald. And about {90|ninety} per cent of his ancestry goes back to early farmers from Anatolia, today's Turkey.",
 "So for thirty years, we had probably been drawing his face wrong.",
 "Killed by an arrow? Established. Who, and why? An open question.",
 "Five thousand years of evidence, a body, a weapon. And not one suspect."],
 "Shot from behind, with a cut on his hand that came first. Ötzi the Iceman is Europe's oldest cold case, and in 2023 his DNA changed the face we had been drawing for 30 years.",
 "#Otzi #Iceman #ColdCase #AncientDNA", "Wang et al. 2023, Cell Genomics (doi:10.1016/j.xgen.2023.100377) · Smithsonian Magazine 2023 · South Tyrol Museum of Archaeology")

film("nazca-ai", 9, "The Nazca Drawings You Walk Past", "303 new ones. In six months.",
 "What did AI find in the Nazca desert, and what were the drawings for?", "Plausible", "a", "bright", [
 "In six months, a computer helped find {303|three hundred and three} new drawings in the Nazca desert. That nearly doubled a century of work.",
 "You know the famous ones. A hummingbird, a monkey. Around ninety metres long, best seen from the air.",
 "These are different. Small, about nine metres. Faded, on hillsides. The AI searched photographs of the whole desert, and people walked out to check.",
 "And they don't show the same things. The giants are mostly wild animals. The small ones are mostly people, llamas, and severed heads.",
 "Now look where they sit. About forty metres from an old footpath, on average. You could see them as you walked.",
 "So the team has an idea. The giants were for ceremonies. The small ones were for travellers: pictures by the road, with something to say.",
 "Roadside pictures? Plausible. Nobody from Nazca left us a caption.",
 "For a century we looked for the answer from the sky. Part of it was at the side of the path."],
 "AI helped find 303 new Nazca drawings in six months. They are small, they show people and llamas instead of giant birds, and they sit beside old footpaths. Were they pictures for travellers?",
 "#Nazca #Peru #AI #Archaeology", "Sakai et al. 2024, PNAS (doi:10.1073/pnas.2407652121)")

film("emperor-mercury", 10, "The Tomb That Is Leaking Mercury", "Nobody has opened it.",
 "Are there really rivers of mercury in the First Emperor's tomb?", "Plausible", "f", "tense", [
 "There is a tomb in China that nobody has opened. And something is leaking out of it.",
 "Under this hill lies China's first emperor. His terracotta army stands guard nearby. Building it all took {38|thirty-eight} years.",
 "An ancient historian, Sima Qian, wrote what was inside: rivers and lakes, made of liquid mercury.",
 "It sounds like a legend. So in {2016|twenty sixteen}, scientists parked a truck by the mound, and fired a laser through the air above it.",
 "Normal air there holds five to ten nanograms of mercury in every cubic metre. Over the tomb, they measured up to {27|twenty-seven}.",
 "Earlier teams had found it in the soil as well. The idea: mercury, seeping up through cracks, after more than two thousand years.",
 "Rivers of mercury? Plausible. The metal seems to be there. The rivers, nobody has seen.",
 "And they are in no hurry. Open it now, and the air could ruin what is inside. So the emperor waits, and the hill breathes out."],
 "An ancient historian wrote that China's first emperor was buried with rivers of mercury. In 2016 scientists fired a laser over the unopened tomb, and found mercury in the air.",
 "#China #TerracottaArmy #QinShiHuang #Archaeology", "Zhao et al. 2020, Scientific Reports (doi:10.1038/s41598-020-67305-x) · Sima Qian, Shiji 6")

film("karahan-face", 11, "The Pillar Finally Has a Face", "11,000 years old. Looking back.",
 "Do the T-shaped pillars of Göbekli Tepe's world stand for people?", "Strong evidence", "d", "warm", [
 "For thirty years, we knew these stones had arms. Now one of them has a face.",
 "This is the country of Göbekli Tepe, in south east Turkey. Eleven thousand years ago, people raised great stone pillars here, shaped like a letter T.",
 "Some have arms, carved down the sides. Hands that meet at the front. Even clothing. But the top was always blank.",
 "So the idea was that the T is a person, and the crossbar is the head. It was a good idea. It was missing one thing.",
 "In {2025|twenty twenty-five}, at Karahan Tepe, it turned up. A heavy brow. A straight nose. Deep eyes. About as tall as a child, looking straight ahead.",
 "And it did not come from a grand temple. It stood in a building with grinding stones, the kind for making food.",
 "Do the pillars stand for people? Strong evidence. Which people? Ancestors, spirits, someone they knew? That is open.",
 "Eleven thousand years with its face in the earth. And the first thing it does is look at you."],
 "The T-shaped pillars of Göbekli Tepe's world have arms, hands and clothing, but never a face. In 2025, at Karahan Tepe, one turned up. What it settles, and what it doesn't.",
 "#KarahanTepe #GobekliTepe #Neolithic #Archaeology", "Republic of Türkiye, Ministry of Culture 2025 · Karul, in Smithsonian Magazine, 10 Oct 2025")

film("sanxingdui", 12, "Who Broke the Bronze Faces?", "Smashed. Burned. Buried with care.",
 "Why were the treasures of Sanxingdui broken and buried?", "Open question", "a", "tense", [
 "Three thousand years ago, somebody smashed a city's greatest treasures. Then buried them with care.",
 "Sanxingdui, in China. Eight pits, packed with bronze, gold, jade, and elephant tusks. The largest mask is wider than a person's arm is long, with eyes that stand out on stalks.",
 "Nothing like these faces had been found in China before. And the city left no writing we have found. Not one line.",
 "Most of it was smashed on purpose, laid in the ground, and set on fire.",
 "Then came a strange clue. Pieces from different pits fit together. One statue was rebuilt from five pieces, out of three separate pits.",
 "So some of these pits may be parts of one event. Not a slow habit. A plan.",
 "Why do it? War. An earthquake. A fight between priests and kings. Every idea has its champion. Open question.",
 "Invaders leave a mess. This was tidy. Whoever broke these faces may have been the very people who made them."],
 "Eight pits of smashed bronze faces, gold and elephant tusks, and pieces from different pits that fit together. Who broke the treasures of Sanxingdui, and why bury them so carefully?",
 "#Sanxingdui #China #BronzeAge #AncientMysteries", "Archaeology Magazine, Nov/Dec 2024 · Smithsonian Magazine 2022 · Sichuan Provincial Institute of Cultural Relics and Archaeology")

def spoken(t): return re.sub(r"\{[^|}]*\|([^}]*)\}", r"\1", t)
if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    for id, f in F.items():
        d = os.path.join(here, "films", id); os.makedirs(d, exist_ok=True)
        txt = " ".join(spoken(b["say"]) for b in f["beats"]); assert not re.search("[\u2013\u2014]|\\.\\.\\.", json.dumps(f, ensure_ascii=False)), id
        json.dump(f, open(os.path.join(d, "script.json"), "w"), indent=1, ensure_ascii=False)
        print(id, f["narrator"], len(txt.split()), "words", round(len(txt.split()) / 2.5), "s")
