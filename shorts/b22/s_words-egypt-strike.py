"""Batch 22: words-egypt-strike, the sit-ins of the royal tomb builders in year 29 of Ramesses III."""
from lib import film

U = "https://papyrus-stories.com/2022/03/15/the-first-recorded-strike-in-history/"
film("words-egypt-strike", 81, "In Their Own Words", "The First Strike on Record", "We are hungry!",
 "Did the men who built the royal tombs of Egypt go on strike?", "Established", "f", "tense", [
 "This is the first recorded strike in history. And we still have the workers' own words.",
 "They cut and painted the tombs of the pharaohs. In year {29|twenty-nine} of Ramesses the Third, about {1157 BCE|eleven fifty-seven B C E}, their pay was late. And their pay was grain.",
 "So they stopped work, and said why. We are hungry! For {18|eighteen} days have already passed in this month.",
 "What did they do next? A, block the Nile? B, sit down behind a temple? Or C, hide the king's coffin?",
 "Three. Two. One.",
 "B. A sit-in. Two days later they marched to another temple, and stayed all night.",
 "There, they gave officials the full list. There is neither clothing nor oil, neither fish nor vegetables.",
 "It worked. That same day, last month's grain was paid. But the next pay ran late too. So they walked out again. And again.",
 "The first recorded strike: Established. It is all on a papyrus, now in Turin.",
 "Your turn. You get one placard. What does it say?"],
 "About 1157 BCE, the men who built the pharaohs' tombs were not paid. They walked out, sat down behind a temple, and a papyrus kept their words: We are hungry! You get one placard today. What does it say?",
 "#AncientEgypt #History #Strike #Archaeology", "Turin Strike Papyrus, Museo Egizio, Turin, Cat. 1880 · Jenny Cromwell, The First Recorded Strike in History, Papyrus Stories, 2022",
 [("The words of day 10, second month of peret, year 29", U, "We are hungry! For 18 days have already passed in this month."),
  ("The first sit-in was behind the temple of Thutmose III; on day 12 the crew went to the Ramesseum and spent the night at its entrance", U, "Year 29, second month of peret, day 10 (page as read: behind the temple of Thutmosis III; day 12, the Ramesseum, the night at its entrance)"),
  ("The list given at the Ramesseum", U, "for there is neither clothing nor oil, neither fish nor vegetables."),
  ("Grain was the pay, and it stayed short: a mayor gave emmer to tide them over", U, "50 sacks of emmer for their sustenance until Pharaoh gives you rations."),
  ("Paid that day, then late again: rations for the first month of peret came on the day of the Ramesseum protest; each payment was only a temporary measure and there were later strikes, the last entry at the temple of Merenptah in the first month of shemu", U, "Year 29, first month of shemu, day 13.")],
 say_as={"Ramesses": "Ram-uh-seez"}, ask="You get one placard. What does it say?")
