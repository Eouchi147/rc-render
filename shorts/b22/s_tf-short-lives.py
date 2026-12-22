"""Batch 22: tf-short-lives, why a life expectancy of thirty-five never meant old at thirty-five."""
from lib import film

film("tf-short-lives", 45, "True or False?", "Were People Once Old at 35?", "Old at 35? True or false.",
 "Were people in the past old at thirty-five?", "Strong evidence", "f", "warm", [
 "{35|Thirty-five} candles. In the past, that made you old. At least, that is what everyone says.",
 "And there is a real number behind it. In {1800|eighteen hundred}, no country on Earth had a life expectancy above {40|forty}.",
 "So. In the past, people were old at {35|thirty-five}: true, or false?",
 "Three. Two. One.",
 "False. The number is right. We just read it wrong.",
 "Put ten people on a seesaw, each at the age they died. Five as babies. Five at {70|seventy}. It balances at {35|thirty-five}. And nobody is sitting there.",
 "That is how an average hides its children. Among modern hunter-gatherers, only about six in ten lived to be {15|fifteen}.",
 "But the ones who grew up? Their most common age to die was about {72|seventy-two}. Even the Bible gives us threescore years and ten: that is {70|seventy}.",
 "Old at {35|thirty-five}? False. Strong evidence. Fewer people reached old age, but it was no miracle.",
 "So there were always grandmothers. What did yours teach you?"],
 "True or false: in the past, people were old at 35. False. A life expectancy of 35 is an average, and child deaths drag it down. Among hunter-gatherers, the adults most often died at about 72. What did your grandmother teach you?",
 "#History #TrueOrFalse #LifeExpectancy #Anthropology", "Gurven & Kaplan 2007, Population and Development Review 33 · Our World in Data · Psalm 90:10",
 [("The most common age of adult death among hunter-gatherers is about 72", "https://gurven.anth.ucsb.edu/sites/secure.lsit.ucsb.edu.anth.d7_gurven/files/sitefiles/papers/GurvenKaplan2007pdr.pdf", "The average modal age of adult death for hunter-gatherers is 72 with a range of 68 to 78 years"),
  ("Life expectancy at birth in the same groups is only 21 to 37 years", "https://gurven.anth.ucsb.edu/sites/secure.lsit.ucsb.edu.anth.d7_gurven/files/sitefiles/papers/GurvenKaplan2007pdr.pdf", "the average life expectancy at birth (e0) varies from 21 to 37 years"),
  ("About six in ten children lived to be 15 (57 per cent of hunter-gatherers; 64 and 67 per cent in the two other groups)", "https://gurven.anth.ucsb.edu/sites/secure.lsit.ucsb.edu.anth.d7_gurven/files/sitefiles/papers/GurvenKaplan2007pdr.pdf", "on average 57 percent, 64 percent, and 67 percent of children born survive to age 15 years"),
  ("Fewer reached old age than now, but those who reached 45 could expect about twenty more years", "https://gurven.anth.ucsb.edu/sites/secure.lsit.ucsb.edu.anth.d7_gurven/files/sitefiles/papers/GurvenKaplan2007pdr.pdf", "64 percent of traditional hunter-gatherers and 61 percent of forager-horticulturalists reach age 45 / Mean number of expected years of life, conditional on reaching age 45, is about two decades"),
  ("In 1800 no country had a life expectancy above 40", "https://ourworldindata.org/life-expectancy-globally", "no country in the world had a life expectancy longer than 40 years / Back in 1800, a newborn baby could only expect a short life, no matter where in the world it was born"),
  ("The Bible puts a life at seventy years", "https://biblehub.com/kjv/psalms/90-10.htm", "The days of our years are threescore years and ten; and if by reason of strength they be fourscore years"),
  ("The seesaw is plain arithmetic: five at 0 and five at 70 average 35. It is an illustration, not a real group", "https://gurven.anth.ucsb.edu/sites/secure.lsit.ucsb.edu.anth.d7_gurven/files/sitefiles/papers/GurvenKaplan2007pdr.pdf", "Infant mortality is over 30 times greater among hunter-gatherers")],
 ask="What did your grandmother teach you?")
