"""Batch 22: On the Menu, the last meal of Tollund Man."""
from lib import film

AU = "https://mbg.au.dk/en/news-and-events/news-item/artikel/research-reveals-recipe-of-tollund-mans-last-meal"
LS = "https://www.livescience.com/bog-body-tollund-man-last-meal.html"
CU = "https://www.cambridge.org/core/journals/antiquity/article/abs/last-meal-of-tollund-man-new-analyses-of-his-gut-content/E79FB52BAEF8B59BE2280F182C76DEBF"
NG = "https://www.nationalgeographic.com/history/article/tollund-mans-last-meal"

film("menu-tollund-meal", 73, "On the Menu", "The Last Meal of Tollund Man", "A 2,400-year-old recipe, and the man who ate it",
 "What did Tollund Man eat before he died, about 2,400 years ago?", "Strong evidence", "a", "warm", [
 "This porridge recipe is {2,400|two thousand four hundred} years old. Nobody wrote it down. It was still inside the man who ate it.",
 "He is Tollund Man. In {1950|nineteen fifty}, a Danish family found him in a bog, laid down as if asleep.",
 "In {2021|twenty twenty-one}, scientists worked out his last meal. Barley, {335|three hundred and thirty-five} grams. Flax seeds, {16|sixteen}. And {29|twenty-nine} grams of a weed called pale persicaria.",
 "But one thing in that meal left no seeds. Is it A, honey? B, fish? Or C, beef?",
 "Three. Two. One.",
 "B. Fish, most likely, and an oily one. All that was left of it was proteins.",
 "The porridge was cooked in a clay pot, and it burnt a little. Tiny black crumbs gave that away.",
 "Twelve to twenty-four hours later, he was hanged, perhaps as a sacrifice.",
 "The recipe? Strong evidence. But was it a sacred meal, or an ordinary one? That is still unsolved.",
 "Somebody stirred that pot for him. What is the last meal somebody cooked for you?"],
 "Barley, flax, the seeds of a weed and probably some fish: the last meal of Tollund Man, about 2,400 years ago, down to the gram. Somebody cooked it for him. What is the last meal somebody cooked for you?",
 "#Archaeology #TollundMan #IronAge #FoodHistory", "Nielsen et al. 2021, Antiquity 95 (doi:10.15184/aqy.2021.98) · Aarhus University 2021",
 [("335 g barley, 29 g pale persicaria, 16 g flax; cooked in a clay pot; fish probably part of it, known from proteins; eaten 12 to 24 hours before death, around 400 BC; ritual or ordinary cooking: unsolved", AU, "In total 335g barley grains were used, 29g seeds of pale persicaria and 16g flax seeds / They also discovered that the meal included fish / the porridge was cooked in a clay pot / could be connected to the human sacrifice ritual, or it might have been part of ordinary Iron Age cooking / This mystery remains unsolved"),
  ("The study itself: porridge of barley, pale persicaria and flax, and probably some fish, 12 to 24 hours before he was killed", CU, "Some 12-24 hours before he was killed, he ate a porridge containing barley, pale persicaria and flax, and probably some fish"),
  ("Found in 1950 by a family from the village of Tollund; hanged and laid in a sleeping position; a fatty fish; died between 405 and 380 BC", LS, "The ancient man's remains were found in 1950 by a family from the nearby village of Tollund / Tollund Man had been hanged and placed in a sleeping position in a peat pit / ate a fatty fish along with the porridge about 12 to 24 hours before he died"),
  ("The porridge burnt a little", NG, "microscopic fragments of carbonized porridge that indicate it was cooked in a clay pot, and slightly burned at that")],
 say_as={"Tollund": "Tollun", "persicaria": "persi carria"}, ask="What is the last meal somebody cooked for you?")
