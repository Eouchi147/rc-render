"""22.95 play-senet: sit down opposite Queen Nefertari and make a move in senet."""
from lib import film

MP = "https://www.metmuseum.org/en/perspectives/ancient-egypt-board-games"
MN = "https://www.metmuseum.org/art/collection/search/548355"
WP = "https://en.wikipedia.org/wiki/Senet"
PI = "https://piccionep.people.cofc.edu/senet_web.html"
film("play-senet", 95, "Play It", "Can You Beat Queen Nefertari at Senet?", "The other seat is empty. Sit down.",
 "Do we know how senet was really played?", "Plausible", "d", "bright", [
 "Queen Nefertari is playing a game. But nobody is playing against her. So sit down. She is playing you.",
 "The game is senet. {30|Thirty} squares, in three rows. Run along the top, come back through the middle, then race along the last row.",
 "Four sticks are your dice. Throw them, and count the white sides.",
 "Now, watch the end. Square {26|twenty-six} is marked good. Square {27|twenty-seven} is marked water. Fall in, and you go back.",
 "Your move. You threw a one. Do you play A, the front piece? Or B, the back piece?",
 "Three. Two. One.",
 "B. The front piece was on {26|twenty-six}. One step more, and splash.",
 "One catch: no rule book survives. These rules are modern guesses, built from boards, paintings and texts. So is this how they played? Plausible.",
 "Tutankhamun was buried with at least five game boxes. The name means passing, and in time, the board became the road to the afterlife.",
 "So, did you save your piece? And would you dare to beat a queen?"],
 "Queen Nefertari plays senet against nobody. The empty seat is yours: 30 squares, four sticks, and one square of water near the end. No rule book survives, so the rules are modern guesses. Did you play A or B?",
 "#BoardGames #AncientEgypt #Senet #Nefertari", "Metropolitan Museum of Art, 30.4.145 and Ancient Egypt Board Games · Piccione, The Game of Senet · senet, reconstruction after Kendall",
 [("In her tomb (QV 66) the queen plays senet against an invisible opponent", MN, "the queen sits in front of a table playing a game of senet again an invisible opponent."),
  ("Thirty squares, three rows of ten; two players moved by throwing casting sticks or bones", PI, "The board has thirty squares in three parallel rows of ten; moves by throws of wooden casting sticks or knucklebones (reader's summary)"),
  ("The path is S-shaped, there and back; pieces were cones or spools; the last five squares are decorated", "https://www.metmuseum.org/en/essays/board-games-from-ancient-egypt-and-the-near-east", "The players moved their pieces in a boustrophedon (S-shaped) direction. / Its board is characterized by a pattern of three rows of ten squares, with the last five squares consistently decorated. / simple forms such as cones or spools"),
  ("Four flat sticks, one side white, one side black", WP, "a set of four flat wooden sticks with one side painted white and the other side painted black."),
  ("Square 26 carries the sign for good, square 27 the word for water; the last five squares are usually decorated", MP, "The last five squares (squares 26-30) are usually decorated. / Square 26 is usually marked with the sign for \"good\" (nefer). / the word for water (mu) in square 27"),
  ("In the modern rules a piece in the water goes back to square 15", WP, "A pawn landing here must move to House 15 or the first empty house before it (reader's summary)"),
  ("The original rules are not known; modern sets of rules are reconstructions", WP, "Due to the game falling out of use during the Roman period, the exact original rules of senet are not known."),
  ("Tutankhamun had no fewer than five game boxes; senet means passing and came to stand for the journey to the afterlife", MP, "King Tutankhamun was buried with no fewer than five game boxes. / In the New Kingdom, the game senet, which means 'passing,' became associated with the journey to the afterlife.")],
 say_as={"Nefertari": "Neffer-tary", "senet": "sennet", "Tutankhamun": "Toot-an-kah-moon"}, ask="A or B, and would you dare to beat a queen?")
