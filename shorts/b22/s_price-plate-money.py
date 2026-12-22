"""Batch 22: price-plate-money, Sweden's copper plate money and the first banknotes in Europe."""
from lib import film

RB = "https://www.riksbank.se/en-gb/about-the-riksbank/history/historical-timeline/1600-1699/"
film("price-plate-money", 87, "Price Check", "The Coin You Needed a Horse For", "One coin. Almost 20 kilos.",
 "Did Sweden's giant copper coins lead to Europe's first banknotes?", "Strong evidence", "f", "bright", [
 "This is one coin. It weighs almost {20|twenty} kilos. Please do not drop your change.",
 "It comes from Sweden, {1644|sixteen forty-four}. Ten daler, in solid copper. A Swedish museum calls it the largest coin in the world.",
 "Why so big? A coin had to be worth its own metal. Copper is worth less than silver, so you need far more.",
 "And Sweden was digging up more copper than it could sell. So it made giant coins, almost {27,000|twenty-seven thousand} like this one. Only eight are left.",
 "But try going shopping. What fixed it? A, a hole in the middle? B, a piece of paper? Or C, a wallet with wheels?",
 "Three. Two. One.",
 "B. Paper. In {1661|sixteen sixty-one}, Stockholms Banco issued the first real banknotes in Europe. The metal stayed behind. The promise fitted in a pocket.",
 "People loved them. Then the bank went bust.",
 "Did heavy coins bring in light money? Strong evidence. The central bank itself draws that line.",
 "How are you paying today? Cash, card, or horse?"],
 "In 1644 Sweden made a coin of solid copper that weighed 19.7 kilos. Money that heavy helped bring in something new: in 1661, the first real banknotes in Europe. What is the heaviest thing you ever paid with? Cash, card, or horse?",
 "#Sweden #Money #History #PriceCheck", "Economic Museum, Stockholm, The world's largest coin · Sveriges Riksbank, historical timeline: 1644, The world's largest coin; 1661, First banknotes in Europe",
 [("19.7 kilos, the largest coin in the world; 26,774 were made at Avesta in 1644 and 1645, only eight remain", "https://pengar.ekonomiskamuseet.se/objects.php?showcase=d1cb7528-6fbb-4558-9599-1670cafabadc&e=no&l=en", "It weighs 19.7 kilograms and is the largest coin in the world. / paraphrase: 26,774 were made at the Avesta mint between 1644 and 1645; only eight remain today"),
  ("The largest plate weighed almost 20 kilos; the page is titled 1644, The world's largest coin", RB + "the-worlds-largest-coin/", "The largest copper coin weighed almost 20 kilos."),
  ("Copper is worth less than silver, so the coins had to be large", RB + "the-worlds-largest-coin/", "As copper is worth less than silver, large plates of copper were needed to replace small silver coins."),
  ("Sweden had more copper than it could sell, and that is why it struck large coins", RB + "the-worlds-largest-coin/", "Sweden had problems selling all the copper produced in the country. / This was an important reason behind the minting of a great number of large copper coins up until 1644."),
  ("The impractical size of the coins helped lead to the first banknotes (last sentence of the page, read in paraphrase)", RB + "the-worlds-largest-coin/", "paraphrase: the large size made them impractical, which helped lead to the first banknotes"),
  ("Queen Kristina, 1644, ten daler (search extract: the title of the object page of the Swedish Economic Museum)", "https://pengar.ekonomiskamuseet.se/object_details.php?object=9EFB6295-7451-48CA-AECF-6C79B3225985&e=no&l=en", "10 daler silvermynt, Avesta, Kristina, 1644: 401540_KMK"),
  ("Stockholms Banco issued the first real banknotes in Europe; the page is titled 1661, First banknotes in Europe", RB + "first-banknotes-in-europe/", "Stockholms Banco issued the first real banknotes in Europe. They were a great success, but it all ended in a bank failure.")],
 say_as={"daler": "dahler"}, ask="Cash, card, or horse?")
