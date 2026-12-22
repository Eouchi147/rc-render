"""Batch 22: price-first-coin, the Lydian lion: what it would buy, and how much gold was left out."""
from lib import film

K = "https://sardisexpedition.org/en/essays/latw-kroll-coins-of-sardis"
film("price-first-coin", 82, "Price Check", "The First Coins Were Short on Gold", "One small lion, or eight sheep?",
 "Did the makers of the first coins skimp on the gold?", "Strong evidence", "a", "warm", [
 "This tiny lump of metal is one of the first coins ever made. Look closely. There is a lion on it.",
 "It comes from Lydia, in what is now Turkey, about {2,600|twenty-six hundred} years ago. Under the temple of Artemis at Ephesus, archaeologists found {93|ninety-three} early coins, left as gifts for the goddess.",
 "So what could our lion buy? By one estimate, eight sheep.",
 "Now check the gold. The state valued this coin as {73|seventy-three} per cent gold. What does the lab say? A, {85|eighty-five} per cent? B, {73|seventy-three}? Or C, {54|fifty-four}?",
 "Three. Two. One.",
 "C. Fifty-four. The mint had stirred in extra silver, and a pinch of copper.",
 "That meant a profit of roughly fifteen to twenty per cent. One expert says the state could not resist the temptation.",
 "Short on gold? Strong evidence. The metal was measured. The motive is a modern reading.",
 "So: eight of your sheep, for one small lion. Deal, or no deal?"],
 "One of the first coins ever made, stamped in Lydia about 2,600 years ago. It was valued as 73 per cent gold. The lab found about 54. By one estimate it would buy eight sheep. Deal, or no deal?",
 "#Coins #Money #History #Archaeology", "John H. Kroll, The Coins of Sardis, in The Lydians and Their World, 2010 (sardisexpedition.org) · size: N. S. Berman, The Lydian Lion",
 [("Royal Lydian coins carry a lion's head in profile; the largest weighs 4.7 g, a third of a stater", K, "page as read: the largest lion-head coin weighs 4.7 g, or one-third of a Lydian weight stater"),
  ("The size of such a coin: 13 by 10 by 4 mm (search extract)", "https://www.neilsberman.com/pdf/news_The_Lydian_Lion.pdf", "The Lydian Lion Lydian electrum trite (4.71g, 13x10x4 mm)."),
  ("93 electrum coins under the Temple of Artemis at Ephesus, British Museum excavations of 1904 to 1905, offerings of the late seventh century BCE", K, "page as read: 93 electrum coins, deposited as offerings in the late seventh century BCE"),
  ("Eight sheep: Kroll's indication is a sheep, or a bushel of grain, for a 1/24 stater, from a law given to Solon and a rate of about 9 to 1; a third of a stater is eight times that (our sum)", K, "page as read: a 1/24-stater electrum coin was indicated to buy a sheep or a bushel of grain; an indication, not a certainty"),
  ("Valued as natural electrum, about 73 per cent gold; the lab found about 54 gold, 44 silver, 1 or 2 copper", K, "page as read: officially valued as natural electrum, about 73% gold and 27% silver; analysis found about 54% gold, 44% silver, and 1 or 2% copper"),
  ("A profit of roughly 15 to 20 per cent, and the temptation", K, "the Lydian state apparently could not resist the temptation")],
 say_as={"Lydia": "Liddy-uh", "Ephesus": "Eff-uh-sus"}, ask="Eight sheep for one small lion. Deal, or no deal?")
