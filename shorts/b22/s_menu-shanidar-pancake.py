"""Batch 22: On the Menu, the burnt crumb from Shanidar Cave and the Neanderthal pancake."""
from lib import film

LJ = "https://researchonline.ljmu.ac.uk/id/eprint/17110/16/Cooking%20in%20caves%20Palaeolithic%20carbonised%20plant%20food%20remains%20from%20Franchthi%20and%20Shanidar.pdf"
SJ = "https://www.joh.cam.ac.uk/node/12194"
YA = "https://uk.news.yahoo.com/oldest-cooked-meal-eaten-neanderthals-151842589.html"
LN = "https://www.ljmu.ac.uk/about-us/news/articles/2022/11/23/neanderthalcooks"

film("menu-shanidar-pancake", 74, "On the Menu", "The Neanderthal Pancake", "One burnt crumb, 70,000 years old",
 "Did Neanderthals make something like a pancake?", "Plausible", "d", "bright", [
 "Is this the oldest pancake in the world? All that is left is one burnt crumb, about {70,000|seventy thousand} years old. The cook was probably a Neanderthal.",
 "It comes from Shanidar Cave, in northern Iraq. The fireplaces there were a Neanderthal kitchen.",
 "Under the microscope, the crumb is a mix: bits of seed from the pea family, and grass.",
 "But wild peas are bitter. So what does a good cook do? Is it A, add honey? B, soak and pound them? Or C, peel every one?",
 "Three. Two. One.",
 "B. Soak, then pound. That is how the team reads the burnt food from this cave. They left some skins on, so a little bitterness stayed. Perhaps they liked it.",
 "Then the scientists tried a recipe, with seeds from near the cave. One called it a sort of pancake, with a sort of nutty taste.",
 "A Neanderthal pancake? Plausible. The mix is real. The flat, round shape is our guess, from a single crumb.",
 "So, would you eat one? And what goes on top?"],
 "One burnt crumb from Shanidar Cave, about 70,000 years old, holds seeds of the pea family and grass. Scientists cooked a modern version and got a nutty sort of pancake. What would you put on top?",
 "#Archaeology #Neanderthals #Shanidar #FoodHistory", "Kabukcu et al. 2022, Antiquity 97 (doi:10.15184/aqy.2022.143) · University of Cambridge and Liverpool John Moores University, November 2022",
 [("One charred food fragment from a Neanderthal-age (Mousterian) layer, pulses and grass; probably more than 70,000 to 75,000 years old; five more from later layers of 42,000 to 35,000 years ago", LJ, "The single fragment of charred food remain from a Mousterian layer at Shanidar Cave / contains pulse seed and seed coat fragments / the long cells characteristic of grasses (Poaceae) / probably date to >70 000-75 000 years ago"),
  ("Soaking, then pounding or rough grinding, takes out much of the bitter taste; nobody removed the whole seed coat, Neanderthal or modern human", SJ, "Their preparation through soaking and leaching followed by pounding or rough grinding would remove much of the bitter taste / Neither the Neanderthal nor early modern human chefs removed the entire seed coat"),
  ("The team cooked one of the recipes with seeds gathered near the cave", YA, "It made a sort of pancake-cum-flatbread which was really very palatable - a sort of nutty taste, Hunt said"),
  ("The fireplaces were a kitchen; probably early forms of flatbread", LN, "The hearths at Shanidar were their kitchen / chose to spice-up what were probably early forms of flatbread")],
 say_as={"Shanidar": "Shanny dar"}, ask="What goes on top?")
