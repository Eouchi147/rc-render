"""Batch 22: first-can-opener, the tin can and its 45 year wait for something to open it."""
from lib import film

W, S, C = "https://en.wikipedia.org/wiki/Can_opener", "https://www.smithsonianmag.com/smart-news/why-can-opener-wasnt-invented-until-almost-50-years-after-can-180964590/", "https://connecticuthistory.org/?p=50742"
film("first-can-opener", 51, "Which Came First?", "The Can That Nobody Could Open", "Dinner is inside. There is no can opener.",
 "How long did the tin can wait for a can opener?", "Established", "f", "bright", [
 "Here is your dinner. It is inside this. And nobody has invented the can opener.",
 "Peter Durand patented the tin can in {1810|eighteen ten}. By {1813|eighteen thirteen}, a London factory was making them.",
 "They were built like safes: iron, up to nearly five millimetres thick. The can could weigh more than the food.",
 "How long was the wait for an opener? Is it A, five months? B, five years? Or C, {45|forty-five} years?",
 "Three. Two. One.",
 "C. {45|Forty-five} years. Robert Yeates made a claw for it in {1855|eighteen fifty-five}. Before that, the instructions said: chisel and hammer. Soldiers, the story goes, used bayonets.",
 "In {1858|eighteen fifty-eight}, Ezra Warner added a sickle, to saw round the lid. Shops kept one, and the clerk opened your can before you carried it home.",
 "Is the long wait real? Established. The patents are dated. The first cans were too thick for a gadget.",
 "The little wheel only came in {1870|eighteen seventy}. So what do you own today that is still waiting for its opener?"],
 "The tin can was patented in 1810. The first can opener came in 1855. In between, the advice was a chisel and a hammer. What do you own that is still impossible to open?",
 "#History #Inventions #FoodHistory #DidYouKnow", "Smithsonian Magazine 2017 · ConnecticutHistory.org, The First US Can Opener · Wikipedia, Can opener",
 [("Peter Durand patented the tin can in 1810; Bryan Donkin's London factory followed in 1813", W, "Preservation of food in tin cans was patented by Peter Durand in 1810. / who soon set up the world's first canning factory in London in 1813"),
  ("Early cans were wrought iron, up to 3/16 of an inch (4.8 mm) thick", C, "wrought-iron can with a tin lining, up to 3/16 of an inch thick (the reader's paraphrase of the page)"),
  ("The first cans weighed more than their food", W, "The first cans were robust containers, which weighed more than the food they contained"),
  ("The instructions: chisel and hammer", W, "Cut round the top near the outer edge with a chisel and hammer."),
  ("It was the maker's own advice", S, "A hammer and chisel wasn't just the informal method of opening these cans, it was the manufacturer's suggested method."),
  ("Robert Yeates, 1855, a claw", W, "devised the first claw-ended can opener with a hand-operated tool that haggled its way around the top of metal cans"),
  ("Ezra Warner, 5 January 1858: a blade, a guard and a sickle", W, "It consisted of a sharp sickle, which was pushed into the can and sawed around its edge."),
  ("Grocers' clerks opened the cans in the shop", C, "many grocery stores used it, with clerks opening cans for customers to take home (the reader's paraphrase of the page)"),
  ("Too thick for an opener", S, "But the first cans were just too thick to be opened in that fashion."),
  ("The rotating wheel, William Lyman, July 1870", W, "The first patent for a rotating wheel design was secured in July 1870 by William Lyman"),
  ("Soldiers and bayonets: a popular story, told as one", "https://historyfacts.com/science-industry/fact/canned-food-was-invented-for-military-use-but-soldiers-had-to-cut-cans-open-with-bayonets/", "Search extract (page title): Canned food was invented for military use, but soldiers had to cut cans open with bayonets.")],
 say_as={"Yeates": "Yates"}, ask="What do you own that is still waiting for its opener?")
