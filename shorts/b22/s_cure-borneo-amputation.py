"""Batch 22: cure-borneo-amputation, the child of Liang Tebo, a healed amputation 31,000 years old."""
from lib import film

P, U = "https://pmc.ncbi.nlm.nih.gov/articles/PMC9477728/", "https://www.sydney.edu.au/news-opinion/news/2022/09/08/stone-age-surgery-earliest-evidence-of-amputation-found-archaeology.html"
film("cure-borneo-amputation", 53, "Would It Work?", "The Oldest Operation We Know", "A Stone Age child lost a foot. To a surgeon.",
 "Did a child survive an amputation 31,000 years ago?", "Strong evidence", "d", "warm", [
 "A child in Borneo once lost a foot. Not to an animal. To a surgeon, {31,000|thirty-one thousand} years ago.",
 "The grave is in a cave called Liang Tebo. The left foot is missing, with the end of the leg above it.",
 "How long did the patient live? Is it A, a few days? B, a few months? Or C, six years or more?",
 "Three. Two. One.",
 "C. Six to nine years, at least. The bone healed over, with no sign of infection. The child grew up, to about twenty.",
 "An accident? A fall or a bite crushes bone. This cut is clean and slanted: a sharp edge.",
 "Then came years of help. In steep limestone hills, the patient rarely walked. Others must have cared for them.",
 "Would it work? Strong evidence. One skeleton, but clear bone. The next oldest the team could find is about {24,000|twenty-four thousand} years younger.",
 "At the end, someone set stones by the head and arms. No name survives. Only the care. Who would carry you?"],
 "In a cave in Borneo lies a person whose lower left leg was cut off, probably in childhood, about 31,000 years ago. It healed, and they lived at least 6 to 9 more years. Somebody cared for them all that time. Who would carry you?",
 "#Borneo #Archaeology #HistoryOfMedicine #StoneAge", "Maloney et al. 2022, Nature (doi:10.1038/s41586-022-05160-8) · University of Sydney 2022",
 [("Surgical amputation of the lower third of the left leg", P, "distal third of TB1's lower leg was removed through deliberate surgical amputation"),
  ("Between 31,000 and 30,000 years old; probably done in childhood", P, "a secure Late Pleistocene age of between 31,000 and 30,000 years for TB1 / probably as a child"),
  ("Lived at least 6 to 9 years more, died at about 19 to 20", P, "TB1 died a minimum of 6-9 years after the initial trauma / approximately 19-20 years of age at the time of death (dashes in the source changed to hyphens)"),
  ("No infection", P, "There is no evidence of infection in the left limb."),
  ("Not an accident or an animal", P, "Blunt-force trauma from an accident or an animal attack typically causes comminuted and crushing fractures. / clearly simple and oblique / use of a sharp instrument"),
  ("Care by others, in rugged country", P, "overcome by a high degree of community care / TB1 was rarely ambulatory owing to the incapacitating nature of the injury / a rugged and mountainous karst terrain"),
  ("The next oldest case is about 7,000 years old, in France", P, "a European Neolithic farmer (found in Buthiers-Boulancourt, France) / to around 7,000 years ago"),
  ("Stones set by the head and arms; a piece of red ochre", P, "Limestone rocks were positioned above the head and each arm / a 22 mm by 17 mm nodule of red ochre"),
  ("The team's conclusion", U, "The only conclusion was this was stone age surgery.")],
 say_as={"Liang": "Lee-ang", "Tebo": "Teh-bo"}, ask="Who would carry you?")
