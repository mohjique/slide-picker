// The 53 slide types. "n" is the slide number in the library deck.
// Edit the text here; the cards and prompts update by themselves.
const CATS = [
 {
  "name": "Housekeeping",
  "thought": "I need to get the deck set up before the argument starts.",
  "types": [
   {
    "n": 1,
    "id": "title-slide",
    "name": "Title slide",
    "line": "Names the project, client and date",
    "keywords": "cover opening",
    "layout": "A full-width cover. A solid color block on the left holds the project name in large type, with the client name and date under it. Leave generous empty space on the right.",
    "takeaway": "",
    "fields": [
     [
      "Project name",
      "CRM migration plan"
     ],
     [
      "Client",
      "Riverside Food Pantry"
     ],
     [
      "Date and occasion",
      "Final presentation, April 2027"
     ]
    ],
    "icon": "<rect x=\"0\" y=\"62\" width=\"160\" height=\"28\" rx=\"0\" fill=\"#CFE0B8\"/><path d=\"M112 0h48v46z\" fill=\"#DDDBD2\"/><rect x=\"14\" y=\"38\" width=\"96\" height=\"34\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"24\" y=\"48\" width=\"50\" height=\"5\" rx=\"1\" fill=\"#FFFBF2\"/><rect x=\"24\" y=\"59\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#CFE0B8\"/>"
   },
   {
    "n": 2,
    "id": "agenda",
    "name": "Agenda",
    "line": "The stops this deck will make",
    "keywords": "outline contents overview",
    "layout": "Three to five overlapping circles in a row, stepping from light to dark, each numbered. A short label sits directly under each circle.",
    "takeaway": "Five stops, ending with the decision we need",
    "fields": [
     [
      "Agenda items, in order",
      "Context; What we found; Options; Recommendation; Next steps"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"32\" cy=\"50\" r=\"15\" fill=\"#CFE0B8\"/><circle cx=\"56\" cy=\"50\" r=\"15\" fill=\"#A2C279\"/><circle cx=\"80\" cy=\"50\" r=\"15\" fill=\"#74A33D\"/><circle cx=\"104\" cy=\"50\" r=\"15\" fill=\"#4C7520\"/><circle cx=\"128\" cy=\"50\" r=\"15\" fill=\"#6F7378\"/><rect x=\"24\" y=\"26\" width=\"16\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"48\" y=\"72\" width=\"16\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"72\" y=\"26\" width=\"16\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"96\" y=\"72\" width=\"16\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"120\" y=\"26\" width=\"16\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 3,
    "id": "section-divider",
    "name": "Section divider",
    "line": "Signals that a new topic is starting",
    "keywords": "break chapter transition",
    "layout": "A solid color block fills the left half of the slide and bleeds off the left edge. It holds the section name in large type and one line on what the section answers. Nothing else.",
    "takeaway": "",
    "fields": [
     [
      "Section name",
      "What we found"
     ],
     [
      "Question this section answers",
      "Why do new volunteers stop coming?"
     ]
    ],
    "icon": "<rect x=\"0\" y=\"22\" width=\"84\" height=\"46\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"14\" y=\"34\" width=\"16\" height=\"2\" rx=\"0\" fill=\"#FFFBF2\"/><rect x=\"14\" y=\"42\" width=\"46\" height=\"7\" rx=\"1\" fill=\"#FFFBF2\"/><rect x=\"14\" y=\"55\" width=\"32\" height=\"3\" rx=\"1\" fill=\"#CFE0B8\"/>"
   },
   {
    "n": 4,
    "id": "executive-summary",
    "name": "Executive summary",
    "line": "The whole argument on one page",
    "keywords": "tldr overview key findings",
    "layout": "Four stacked rows. Each row has a bold claim on the left and one line of evidence on the right. The last row, the recommendation, is a solid color band so it reads first.",
    "takeaway": "Fixing follow-up will do more for retention than recruiting harder",
    "fields": [
     [
      "Situation",
      "Demand is up a third in two years"
     ],
     [
      "Finding",
      "Most new volunteers never return"
     ],
     [
      "Cause",
      "Nobody contacts them after shift one"
     ],
     [
      "Recommendation",
      "Assign one owner for follow-up"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"26\" width=\"8\" height=\"8\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"25\" y=\"27\" width=\"58\" height=\"6\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"102\" cy=\"30\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"108\" cy=\"30\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"114\" cy=\"30\" r=\"2\" fill=\"#6F7378\"/><rect x=\"10\" y=\"40\" width=\"8\" height=\"8\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"25\" y=\"41\" width=\"46\" height=\"6\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"102\" cy=\"44\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"108\" cy=\"44\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"114\" cy=\"44\" r=\"2\" fill=\"#6F7378\"/><rect x=\"10\" y=\"54\" width=\"8\" height=\"8\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"25\" y=\"55\" width=\"64\" height=\"6\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"102\" cy=\"58\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"108\" cy=\"58\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"114\" cy=\"58\" r=\"2\" fill=\"#6F7378\"/><rect x=\"10\" y=\"68\" width=\"8\" height=\"8\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"25\" y=\"69\" width=\"52\" height=\"6\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"102\" cy=\"72\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"108\" cy=\"72\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"114\" cy=\"72\" r=\"2\" fill=\"#6F7378\"/>"
   }
  ]
 },
 {
  "name": "Breaking down the problem",
  "thought": "I need to pin down what's really going on.",
  "types": [
   {
    "n": 5,
    "id": "situation-complication-resolution",
    "name": "Situation, complication, resolution",
    "line": "What's true, what changed, what to do",
    "keywords": "scr story narrative pyramid",
    "layout": "Three equal panels left to right, linked by small arrows. Color steps from neutral to light to solid, so the eye lands on the resolution.",
    "takeaway": "Growth is outrunning a process built for a smaller team",
    "fields": [
     [
      "Situation: what is stable and agreed",
      "The pantry serves families every week"
     ],
     [
      "Complication: what changed",
      "Demand grew faster than the volunteer base"
     ],
     [
      "Resolution: what to do",
      "Move scheduling and follow-up into one system"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"26\" width=\"38\" height=\"50\" rx=\"3\" fill=\"#DDDBD2\"/><circle cx=\"23\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"29\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"35\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><rect x=\"61\" y=\"26\" width=\"38\" height=\"50\" rx=\"3\" fill=\"#CFE0B8\"/><circle cx=\"74\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"86\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><rect x=\"112\" y=\"26\" width=\"38\" height=\"50\" rx=\"3\" fill=\"#74A33D\"/><circle cx=\"125\" cy=\"51\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"131\" cy=\"51\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"137\" cy=\"51\" r=\"2\" fill=\"#FFFBF2\"/><path d=\"M51 46l7 5-7 5zM102 46l7 5-7 5z\" fill=\"#6F7378\"/>"
   },
   {
    "n": 6,
    "id": "smart-problem",
    "name": "SMART problem",
    "line": "Turns a vague client goal into one testable question",
    "keywords": "problem statement scope goal specific measurable",
    "layout": "Left two-thirds: five rows, each with a circled letter (S, M, A, R, T), the word it stands for and one line of detail. Right third: a solid panel with the finished problem question in large type.",
    "takeaway": "One question the whole project has to answer",
    "fields": [
     [
      "Specific: the exact target area",
      "Families served each week"
     ],
     [
      "Measurable: how success is counted",
      "20% more than today"
     ],
     [
      "Action-oriented: the lever",
      "Donor partnerships and volunteers"
     ],
     [
      "Relevant: link to the mission",
      "Reach more households in need"
     ],
     [
      "Time-related: the deadline",
      "By the end of 2027"
     ],
     [
      "Full problem question",
      "How can the pantry serve 20% more families by the end of 2027 through donor partnerships and volunteers?"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"17\" cy=\"27\" r=\"5.5\" fill=\"#74A33D\"/><text x=\"17\" y=\"29.8\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"8\" fill=\"#FFFBF2\">S</text><rect x=\"28\" y=\"25\" width=\"44\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"17\" cy=\"40\" r=\"5.5\" fill=\"#74A33D\"/><text x=\"17\" y=\"42.8\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"8\" fill=\"#FFFBF2\">M</text><rect x=\"28\" y=\"38\" width=\"36\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"17\" cy=\"53\" r=\"5.5\" fill=\"#74A33D\"/><text x=\"17\" y=\"55.8\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"8\" fill=\"#FFFBF2\">A</text><rect x=\"28\" y=\"51\" width=\"48\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"17\" cy=\"66\" r=\"5.5\" fill=\"#74A33D\"/><text x=\"17\" y=\"68.8\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"8\" fill=\"#FFFBF2\">R</text><rect x=\"28\" y=\"64\" width=\"40\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"17\" cy=\"79\" r=\"5.5\" fill=\"#74A33D\"/><text x=\"17\" y=\"81.8\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"8\" fill=\"#FFFBF2\">T</text><rect x=\"28\" y=\"77\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"94\" y=\"26\" width=\"54\" height=\"50\" rx=\"3\" fill=\"#74A33D\"/><text x=\"121\" y=\"63\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"34\" fill=\"#FFFBF2\">?</text>"
   },
   {
    "n": 7,
    "id": "swot",
    "name": "SWOT",
    "line": "Strengths and weaknesses inside, opportunities and threats outside",
    "keywords": "framework internal external strengths weaknesses opportunities threats",
    "layout": "A 2x2 grid. Top row is internal (strengths, weaknesses), bottom row is external (opportunities, threats). Each box has a bold name and two short points. Label the rows Internal and External.",
    "takeaway": "Strong community trust is being held back by weak internal structure",
    "fields": [
     [
      "Strengths",
      "Loyal donors; trusted name"
     ],
     [
      "Weaknesses",
      "Unclear roles; no shared data"
     ],
     [
      "Opportunities",
      "Local employers want volunteer days"
     ],
     [
      "Threats",
      "Rising food costs; staff burnout"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"26\" y=\"23\" width=\"52\" height=\"27\" rx=\"3\" fill=\"#74A33D\"/><text x=\"52\" y=\"42\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"16\" fill=\"#FFFBF2\">S</text><rect x=\"82\" y=\"23\" width=\"52\" height=\"27\" rx=\"3\" fill=\"#4C7520\"/><text x=\"108\" y=\"42\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"16\" fill=\"#FFFBF2\">W</text><rect x=\"26\" y=\"53\" width=\"52\" height=\"27\" rx=\"3\" fill=\"#A2C279\"/><text x=\"52\" y=\"72\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"16\" fill=\"#FFFBF2\">O</text><rect x=\"82\" y=\"53\" width=\"52\" height=\"27\" rx=\"3\" fill=\"#6F7378\"/><text x=\"108\" y=\"72\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"16\" fill=\"#FFFBF2\">T</text>"
   },
   {
    "n": 8,
    "id": "issue-or-driver-tree",
    "name": "Issue or driver tree",
    "line": "One problem broken into its causes",
    "keywords": "root cause mece breakdown hypothesis why",
    "layout": "A left-to-right tree: one root box, two branches, four leaves, joined by thin connectors. Branches must not overlap and together must cover the whole problem. Fill only the leaf that matters most in solid color.",
    "takeaway": "Retention, not recruitment, explains most of the gap",
    "fields": [
     [
      "Root problem",
      "Not enough volunteers per shift"
     ],
     [
      "Branch 1 and its two causes",
      "Too few join: low awareness; slow sign-up"
     ],
     [
      "Branch 2 and its two causes",
      "Too few return: no follow-up; poor shift fit"
     ],
     [
      "Cause to highlight",
      "No follow-up"
     ]
    ],
    "icon": "<path d=\"M42 45h10M52 25v40M52 25h10M52 65h10M94 25h10M104 15v20M104 15h10M104 35h10M94 65h10M104 55v20M104 55h10M104 75h10\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"2\"/><rect x=\"10\" y=\"36\" width=\"32\" height=\"18\" rx=\"2\" fill=\"#74A33D\"/><circle cx=\"20\" cy=\"45\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"26\" cy=\"45\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"32\" cy=\"45\" r=\"2\" fill=\"#FFFBF2\"/><rect x=\"62\" y=\"17\" width=\"32\" height=\"16\" rx=\"2\" fill=\"#CFE0B8\"/><rect x=\"62\" y=\"57\" width=\"32\" height=\"16\" rx=\"2\" fill=\"#CFE0B8\"/><rect x=\"114\" y=\"9\" width=\"36\" height=\"12\" rx=\"2\" fill=\"#DDDBD2\"/><rect x=\"114\" y=\"29\" width=\"36\" height=\"12\" rx=\"2\" fill=\"#DDDBD2\"/><rect x=\"114\" y=\"49\" width=\"36\" height=\"12\" rx=\"2\" fill=\"#DDDBD2\"/><rect x=\"114\" y=\"69\" width=\"36\" height=\"12\" rx=\"2\" fill=\"#DDDBD2\"/>"
   },
   {
    "n": 9,
    "id": "research-findings",
    "name": "Research findings",
    "line": "What we learned, gathered around one question",
    "keywords": "interviews survey analysis results discovery",
    "layout": "A large magnifying glass in the center holds the research question. Three findings sit on each side, each with a bold label and one line.",
    "takeaway": "Six interviews point to the same missing step",
    "fields": [
     [
      "Research question",
      "Why do volunteers leave?"
     ],
     [
      "Up to six findings",
      "No follow-up; Unclear roles; Long shifts; Hard sign-up; Parking; Few friends there"
     ],
     [
      "Source and sample",
      "Interviews with 12 volunteers"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"76\" y=\"64\" width=\"8\" height=\"20\" rx=\"3\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"48\" r=\"21\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"48\" r=\"16\" fill=\"#FFFBF2\"/><circle cx=\"74\" cy=\"48\" r=\"2\" fill=\"#74A33D\"/><circle cx=\"80\" cy=\"48\" r=\"2\" fill=\"#74A33D\"/><circle cx=\"86\" cy=\"48\" r=\"2\" fill=\"#74A33D\"/><circle cx=\"46\" cy=\"32\" r=\"4.5\" fill=\"#74A33D\"/><circle cx=\"114\" cy=\"32\" r=\"4.5\" fill=\"#74A33D\"/><rect x=\"14\" y=\"30\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"122\" y=\"30\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"46\" cy=\"49\" r=\"4.5\" fill=\"#74A33D\"/><circle cx=\"114\" cy=\"49\" r=\"4.5\" fill=\"#74A33D\"/><rect x=\"14\" y=\"47\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"122\" y=\"47\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"46\" cy=\"66\" r=\"4.5\" fill=\"#74A33D\"/><circle cx=\"114\" cy=\"66\" r=\"4.5\" fill=\"#74A33D\"/><rect x=\"14\" y=\"64\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"122\" y=\"64\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   }
  ]
 },
 {
  "name": "Making a point",
  "thought": "I have one message, and it has to stick.",
  "types": [
   {
    "n": 10,
    "id": "statement",
    "name": "Statement",
    "line": "One sentence, with the words that matter in color",
    "keywords": "quote definition message takeaway bold",
    "layout": "A full-bleed solid color background with one sentence in very large type. Set the two or three words that matter in a contrasting tone. One small supporting line at most.",
    "takeaway": "",
    "fields": [
     [
      "The sentence",
      "People stay where someone remembers their name"
     ],
     [
      "Words to emphasize",
      "remembers their name"
     ],
     [
      "Supporting line",
      "What we heard in almost every interview"
     ]
    ],
    "icon": "<rect x=\"0\" y=\"0\" width=\"160\" height=\"90\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"72\" y=\"22\" width=\"16\" height=\"2\" rx=\"0\" fill=\"#FFFBF2\"/><rect x=\"30\" y=\"33\" width=\"58\" height=\"7\" rx=\"1\" fill=\"#CFE0B8\"/><rect x=\"92\" y=\"33\" width=\"38\" height=\"7\" rx=\"1\" fill=\"#FFFBF2\"/><rect x=\"42\" y=\"47\" width=\"76\" height=\"7\" rx=\"1\" fill=\"#FFFBF2\"/><circle cx=\"74\" cy=\"68\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"80\" cy=\"68\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"86\" cy=\"68\" r=\"2\" fill=\"#FFFBF2\"/>"
   },
   {
    "n": 11,
    "id": "big-number",
    "name": "Big number",
    "line": "One stat worth remembering",
    "keywords": "kpi statistic percent figure",
    "layout": "One enormous number on the left, taking about half the slide. To its right, a bold line saying what it means and a smaller line with context. Source at the bottom.",
    "takeaway": "Most new volunteers never come back",
    "fields": [
     [
      "The number",
      "62%"
     ],
     [
      "What it counts",
      "of new volunteers never return for a second shift"
     ],
     [
      "Why it matters",
      "Every lost volunteer costs an hour of training"
     ],
     [
      "Source",
      "Client sign-in sheets, 2026"
     ]
    ],
    "icon": "<text x=\"80\" y=\"55\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"42\" fill=\"#74A33D\">87%</text><circle cx=\"74\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"86\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 12,
    "id": "testimonials",
    "name": "Testimonials",
    "line": "Makes the point in real people's words",
    "keywords": "quote customer voice client interview",
    "layout": "Three equal columns. Each has a large quotation mark, a short quote and the speaker's name and role with a small avatar. Only use real quotes that I supply.",
    "takeaway": "Volunteers, staff and donors all describe the same gap",
    "fields": [
     [
      "Quote 1, name and role",
      "Real quote; name; role"
     ],
     [
      "Quote 2, name and role",
      "Real quote; name; role"
     ],
     [
      "Quote 3, name and role",
      "Real quote; name; role"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><g transform=\"translate(12 25) scale(0.55)\"><path d=\"M0 22V12Q0 2 10 0v5q-4 1-4 6h5v11zM15 22V12Q15 2 25 0v5q-4 1-4 6h5v11z\" fill=\"#74A33D\"/></g><rect x=\"12\" y=\"43\" width=\"36\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"12\" y=\"51\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"17\" cy=\"69\" r=\"5\" fill=\"#CFE0B8\"/><circle cx=\"28\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"34\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"40\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><g transform=\"translate(62 25) scale(0.55)\"><path d=\"M0 22V12Q0 2 10 0v5q-4 1-4 6h5v11zM15 22V12Q15 2 25 0v5q-4 1-4 6h5v11z\" fill=\"#74A33D\"/></g><rect x=\"62\" y=\"43\" width=\"36\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"62\" y=\"51\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"67\" cy=\"69\" r=\"5\" fill=\"#CFE0B8\"/><circle cx=\"78\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"84\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"90\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><g transform=\"translate(112 25) scale(0.55)\"><path d=\"M0 22V12Q0 2 10 0v5q-4 1-4 6h5v11zM15 22V12Q15 2 25 0v5q-4 1-4 6h5v11z\" fill=\"#74A33D\"/></g><rect x=\"112\" y=\"43\" width=\"36\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"112\" y=\"51\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"117\" cy=\"69\" r=\"5\" fill=\"#CFE0B8\"/><circle cx=\"128\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"140\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 13,
    "id": "reasons-checklist",
    "name": "Reasons checklist",
    "line": "Every reason to say yes, ticked off",
    "keywords": "why choose us benefits persuade partner",
    "layout": "A wide tinted panel with six reasons in two columns of three. Each has a check mark in a solid circle, a bold two-to-three-word reason and one line of support.",
    "takeaway": "Six reasons this is the right time to switch",
    "fields": [
     [
      "Six reasons, each with one line",
      "Lower cost: no new licenses; Fast setup: live in weeks"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"24\" width=\"140\" height=\"56\" rx=\"2\" fill=\"#74A33D\"/><path d=\"M20 37l3 3 6-7\" fill=\"none\" stroke=\"#FFFBF2\" stroke-width=\"2\"/><rect x=\"36\" y=\"34\" width=\"36\" height=\"5\" rx=\"1\" fill=\"#CFE0B8\"/><path d=\"M88 37l3 3 6-7\" fill=\"none\" stroke=\"#FFFBF2\" stroke-width=\"2\"/><rect x=\"104\" y=\"34\" width=\"36\" height=\"5\" rx=\"1\" fill=\"#CFE0B8\"/><path d=\"M20 53l3 3 6-7\" fill=\"none\" stroke=\"#FFFBF2\" stroke-width=\"2\"/><rect x=\"36\" y=\"50\" width=\"36\" height=\"5\" rx=\"1\" fill=\"#CFE0B8\"/><path d=\"M88 53l3 3 6-7\" fill=\"none\" stroke=\"#FFFBF2\" stroke-width=\"2\"/><rect x=\"104\" y=\"50\" width=\"36\" height=\"5\" rx=\"1\" fill=\"#CFE0B8\"/><path d=\"M20 69l3 3 6-7\" fill=\"none\" stroke=\"#FFFBF2\" stroke-width=\"2\"/><rect x=\"36\" y=\"66\" width=\"36\" height=\"5\" rx=\"1\" fill=\"#CFE0B8\"/><path d=\"M88 69l3 3 6-7\" fill=\"none\" stroke=\"#FFFBF2\" stroke-width=\"2\"/><rect x=\"104\" y=\"66\" width=\"36\" height=\"5\" rx=\"1\" fill=\"#CFE0B8\"/>"
   },
   {
    "n": 14,
    "id": "recommendation-cluster",
    "name": "Recommendation cluster",
    "line": "One recommendation argued from several angles",
    "keywords": "proposal improvement hexagon support",
    "layout": "A honeycomb of five hexagons down the center, stepping from light to dark, each naming one angle. A thin line runs from each hexagon to a short argument on the nearest side.",
    "takeaway": "Every angle points to investing in social media first",
    "fields": [
     [
      "Recommendation",
      "Invest in social media first"
     ],
     [
      "Five angles with one line each",
      "Reach: where supporters already are; Cost: staff time only"
     ]
    ],
    "icon": "<path d=\"M82.0 20.0L75.0 32.1L61.0 32.1L54.0 20.0L61.0 7.9L75.0 7.9z\" fill=\"#CFE0B8\"/><path d=\"M106.0 34.0L99.0 46.1L85.0 46.1L78.0 34.0L85.0 21.9L99.0 21.9z\" fill=\"#A2C279\"/><path d=\"M82.0 48.0L75.0 60.1L61.0 60.1L54.0 48.0L61.0 35.9L75.0 35.9z\" fill=\"#74A33D\"/><path d=\"M106.0 62.0L99.0 74.1L85.0 74.1L78.0 62.0L85.0 49.9L99.0 49.9z\" fill=\"#4C7520\"/><path d=\"M81.0 76.0L74.5 87.3L61.5 87.3L55.0 76.0L61.5 64.7L74.5 64.7z\" fill=\"#6F7378\"/><rect x=\"12\" y=\"18\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"12\" y=\"46\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"12\" y=\"74\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"114\" y=\"32\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"114\" y=\"60\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 15,
    "id": "text-with-pull-out",
    "name": "Text with pull-out",
    "line": "Paragraphs, with the key line lifted into green",
    "keywords": "prose columns callout narrative about",
    "layout": "Two text columns, about 60 words each. The most important sentence is lifted into a solid color block that sits in the left column.",
    "takeaway": "The background, for readers who weren't in the room",
    "fields": [
     [
      "Background paragraph",
      "What the reader needs to know first"
     ],
     [
      "Key sentence to lift out",
      "The client has doubled in size without adding structure"
     ],
     [
      "Second paragraph",
      "What it means for this project"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"25\" width=\"64\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"10\" y=\"32\" width=\"58\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"10\" y=\"39\" width=\"62\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"84\" y=\"25\" width=\"64\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"84\" y=\"32\" width=\"58\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"84\" y=\"39\" width=\"62\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"10\" y=\"48\" width=\"64\" height=\"16\" rx=\"2\" fill=\"#74A33D\"/><circle cx=\"36\" cy=\"56\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"42\" cy=\"56\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"48\" cy=\"56\" r=\"2\" fill=\"#FFFBF2\"/><rect x=\"84\" y=\"48\" width=\"60\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"84\" y=\"55\" width=\"60\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"84\" y=\"62\" width=\"60\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"84\" y=\"69\" width=\"60\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"10\" y=\"69\" width=\"58\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/>"
   }
  ]
 },
 {
  "name": "Grouping ideas",
  "thought": "I have several ideas that carry equal weight.",
  "types": [
   {
    "n": 16,
    "id": "pillars",
    "name": "Pillars",
    "line": "Three to five equal ideas under one message",
    "keywords": "three columns key points themes",
    "layout": "Three equal columns. Each has an icon in a solid circle at the top, a bold two-to-three-word heading and one or two lines of text. All columns share the same height.",
    "takeaway": "Three changes work together to keep volunteers",
    "fields": [
     [
      "Pillar 1",
      "Welcome: a named contact from day one"
     ],
     [
      "Pillar 2",
      "Match: shifts that fit each person"
     ],
     [
      "Pillar 3",
      "Thank: a note after every shift"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"24\" width=\"42\" height=\"56\" rx=\"3\" fill=\"#CFE0B8\"/><circle cx=\"31\" cy=\"38\" r=\"8\" fill=\"#74A33D\"/><rect x=\"18\" y=\"52\" width=\"26\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"25\" cy=\"68\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"31\" cy=\"68\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"37\" cy=\"68\" r=\"2\" fill=\"#6F7378\"/><rect x=\"59\" y=\"24\" width=\"42\" height=\"56\" rx=\"3\" fill=\"#CFE0B8\"/><circle cx=\"80\" cy=\"38\" r=\"8\" fill=\"#74A33D\"/><rect x=\"67\" y=\"52\" width=\"26\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"74\" cy=\"68\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"68\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"86\" cy=\"68\" r=\"2\" fill=\"#6F7378\"/><rect x=\"108\" y=\"24\" width=\"42\" height=\"56\" rx=\"3\" fill=\"#CFE0B8\"/><circle cx=\"129\" cy=\"38\" r=\"8\" fill=\"#74A33D\"/><rect x=\"116\" y=\"52\" width=\"26\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"123\" cy=\"68\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"129\" cy=\"68\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"135\" cy=\"68\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 17,
    "id": "icon-grid",
    "name": "Icon grid",
    "line": "Six or more short items, each with an icon",
    "keywords": "list features many items",
    "layout": "Six items in a 2-column, 3-row grid. Each has a small icon in a rounded color tile, a bold label and one short line.",
    "takeaway": "What the new system will handle",
    "fields": [
     [
      "Six items with one line each",
      "Scheduling: shifts and reminders; Donors: gifts and thank-you notes"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"12\" y=\"25\" width=\"13\" height=\"13\" rx=\"3\" fill=\"#74A33D\"/><rect x=\"31\" y=\"26\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"32\" cy=\"36\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"38\" cy=\"36\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"44\" cy=\"36\" r=\"2\" fill=\"#6F7378\"/><rect x=\"84\" y=\"25\" width=\"13\" height=\"13\" rx=\"3\" fill=\"#74A33D\"/><rect x=\"103\" y=\"26\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"104\" cy=\"36\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"110\" cy=\"36\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"116\" cy=\"36\" r=\"2\" fill=\"#6F7378\"/><rect x=\"12\" y=\"44\" width=\"13\" height=\"13\" rx=\"3\" fill=\"#74A33D\"/><rect x=\"31\" y=\"45\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"32\" cy=\"55\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"38\" cy=\"55\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"44\" cy=\"55\" r=\"2\" fill=\"#6F7378\"/><rect x=\"84\" y=\"44\" width=\"13\" height=\"13\" rx=\"3\" fill=\"#74A33D\"/><rect x=\"103\" y=\"45\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"104\" cy=\"55\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"110\" cy=\"55\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"116\" cy=\"55\" r=\"2\" fill=\"#6F7378\"/><rect x=\"12\" y=\"63\" width=\"13\" height=\"13\" rx=\"3\" fill=\"#74A33D\"/><rect x=\"31\" y=\"64\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"32\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"38\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"44\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><rect x=\"84\" y=\"63\" width=\"13\" height=\"13\" rx=\"3\" fill=\"#74A33D\"/><rect x=\"103\" y=\"64\" width=\"34\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"104\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"110\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"116\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 18,
    "id": "numbered-points",
    "name": "Numbered points",
    "line": "A counted list beside one picture",
    "keywords": "list tips ranked keys",
    "layout": "A simple illustration on the left third. Four numbered rows on the right, each with a number in a solid circle, a bold heading and one line.",
    "takeaway": "Four habits that make client meetings work",
    "fields": [
     [
      "What to illustrate",
      "A meeting around a table"
     ],
     [
      "Four points with one line each",
      "Send the agenda early: give people a day to prepare"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"12\" y=\"28\" width=\"54\" height=\"48\" rx=\"3\" fill=\"#CFE0B8\"/><circle cx=\"39\" cy=\"42\" r=\"6\" fill=\"#74A33D\"/><rect x=\"30\" y=\"50\" width=\"18\" height=\"16\" rx=\"6\" fill=\"#74A33D\"/><circle cx=\"84\" cy=\"30\" r=\"5.5\" fill=\"#74A33D\"/><text x=\"84\" y=\"33\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"8\" fill=\"#FFFBF2\">1</text><rect x=\"95\" y=\"28\" width=\"48\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"84\" cy=\"45\" r=\"5.5\" fill=\"#74A33D\"/><text x=\"84\" y=\"48\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"8\" fill=\"#FFFBF2\">2</text><rect x=\"95\" y=\"43\" width=\"38\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"84\" cy=\"60\" r=\"5.5\" fill=\"#74A33D\"/><text x=\"84\" y=\"63\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"8\" fill=\"#FFFBF2\">3</text><rect x=\"95\" y=\"58\" width=\"52\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"84\" cy=\"75\" r=\"5.5\" fill=\"#74A33D\"/><text x=\"84\" y=\"78\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"8\" fill=\"#FFFBF2\">4</text><rect x=\"95\" y=\"73\" width=\"42\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 19,
    "id": "hub-and-spoke",
    "name": "Hub and spoke",
    "line": "One central idea with its parts around it",
    "keywords": "radial center spokes surround",
    "layout": "A large solid circle in the center names the idea. Six smaller nodes, three per side, connect to it with thin lines. Each has a short label and one line of text.",
    "takeaway": "One shared record sits behind every team's work",
    "fields": [
     [
      "Central idea",
      "One shared record"
     ],
     [
      "Six spokes with one line each",
      "Volunteers: hours and skills; Donors: gifts and contacts"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><path d=\"M80 50L48 32M80 50L112 32\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"2\"/><path d=\"M80 50L48 50M80 50L112 50\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"2\"/><path d=\"M80 50L48 68M80 50L112 68\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"50\" r=\"17\" fill=\"#74A33D\"/><circle cx=\"74\" cy=\"50\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"80\" cy=\"50\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"86\" cy=\"50\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"48\" cy=\"32\" r=\"5\" fill=\"#A2C279\"/><circle cx=\"112\" cy=\"32\" r=\"5\" fill=\"#A2C279\"/><rect x=\"14\" y=\"30\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"120\" y=\"30\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"48\" cy=\"50\" r=\"5\" fill=\"#A2C279\"/><circle cx=\"112\" cy=\"50\" r=\"5\" fill=\"#A2C279\"/><rect x=\"14\" y=\"48\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"120\" y=\"48\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"48\" cy=\"68\" r=\"5\" fill=\"#A2C279\"/><circle cx=\"112\" cy=\"68\" r=\"5\" fill=\"#A2C279\"/><rect x=\"14\" y=\"66\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"120\" y=\"66\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 20,
    "id": "puzzle",
    "name": "Puzzle",
    "line": "Parts that only work when they fit together",
    "keywords": "synergy fit interlock combine",
    "layout": "Four interlocking puzzle pieces form a square in the center, each in a different tone and holding a number. A bold heading and one line sit beside each piece.",
    "takeaway": "Take away one piece and the plan stops working",
    "fields": [
     [
      "Piece 1",
      "People: one named owner"
     ],
     [
      "Piece 2",
      "Process: a written follow-up step"
     ],
     [
      "Piece 3",
      "Data: one shared record"
     ],
     [
      "Piece 4",
      "Funding: a small yearly budget"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"52\" y=\"24\" width=\"27\" height=\"27\" rx=\"2\" fill=\"#CFE0B8\"/><rect x=\"81\" y=\"24\" width=\"27\" height=\"27\" rx=\"2\" fill=\"#74A33D\"/><rect x=\"52\" y=\"53\" width=\"27\" height=\"27\" rx=\"2\" fill=\"#6F7378\"/><rect x=\"81\" y=\"53\" width=\"27\" height=\"27\" rx=\"2\" fill=\"#A2C279\"/><circle cx=\"81\" cy=\"37\" r=\"5\" fill=\"#CFE0B8\"/><circle cx=\"94\" cy=\"53\" r=\"5\" fill=\"#74A33D\"/><circle cx=\"79\" cy=\"67\" r=\"5\" fill=\"#A2C279\"/><circle cx=\"65\" cy=\"51\" r=\"5\" fill=\"#6F7378\"/><rect x=\"14\" y=\"35\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"118\" y=\"35\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"14\" y=\"65\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"118\" y=\"65\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   }
  ]
 },
 {
  "name": "Showing data",
  "thought": "I have numbers that prove something.",
  "types": [
   {
    "n": 21,
    "id": "chart-with-takeaways",
    "name": "Chart with takeaways",
    "line": "The data, plus what it means",
    "keywords": "graph bar column analysis so what",
    "layout": "A column chart fills the left two-thirds. All bars are light except the one that proves the point, which is solid. Three short takeaways sit on the right. Label bars directly and remove gridlines.",
    "takeaway": "Weekly visits have risen every quarter this year",
    "fields": [
     [
      "Chart data: labels and values",
      "Q1 120; Q2 145; Q3 170; Q4 215"
     ],
     [
      "Bar to highlight",
      "Q4"
     ],
     [
      "Three takeaways",
      "What changed; Why; What it means"
     ],
     [
      "Source",
      "Client visit log, 2026"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"14\" y=\"58\" width=\"14\" height=\"20\" rx=\"0\" fill=\"#CFE0B8\"/><rect x=\"34\" y=\"48\" width=\"14\" height=\"30\" rx=\"0\" fill=\"#CFE0B8\"/><rect x=\"54\" y=\"40\" width=\"14\" height=\"38\" rx=\"0\" fill=\"#CFE0B8\"/><rect x=\"74\" y=\"26\" width=\"14\" height=\"52\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"78\" width=\"84\" height=\"2\" rx=\"0\" fill=\"#6F7378\"/><circle cx=\"110\" cy=\"34\" r=\"3.5\" fill=\"#74A33D\"/><circle cx=\"122\" cy=\"34\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"128\" cy=\"34\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"34\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"110\" cy=\"52\" r=\"3.5\" fill=\"#74A33D\"/><circle cx=\"122\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"128\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"110\" cy=\"70\" r=\"3.5\" fill=\"#74A33D\"/><circle cx=\"122\" cy=\"70\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"128\" cy=\"70\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"70\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 22,
    "id": "kpi-dashboard",
    "name": "KPI dashboard",
    "line": "A few key metrics at a glance",
    "keywords": "metrics rings progress scorecard",
    "layout": "Four progress rings in a row, each with its percentage in the center, a bold metric name and one line comparing it with the target.",
    "takeaway": "Three of four measures are on target",
    "fields": [
     [
      "Four metrics: name, value, target",
      "Shifts filled, 82%, target 80%"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"31\" cy=\"45\" r=\"14\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"7\" pathLength=\"100\" stroke-dasharray=\"100 0\" transform=\"rotate(-90 31 45)\"/><circle cx=\"31\" cy=\"45\" r=\"14\" fill=\"none\" stroke=\"#74A33D\" stroke-width=\"7\" pathLength=\"100\" stroke-dasharray=\"25 75\" transform=\"rotate(-90 31 45)\"/><rect x=\"19\" y=\"68\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"25\" cy=\"79\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"31\" cy=\"79\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"37\" cy=\"79\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"45\" r=\"14\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"7\" pathLength=\"100\" stroke-dasharray=\"100 0\" transform=\"rotate(-90 80 45)\"/><circle cx=\"80\" cy=\"45\" r=\"14\" fill=\"none\" stroke=\"#74A33D\" stroke-width=\"7\" pathLength=\"100\" stroke-dasharray=\"45 55\" transform=\"rotate(-90 80 45)\"/><rect x=\"68\" y=\"68\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"74\" cy=\"79\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"79\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"86\" cy=\"79\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"129\" cy=\"45\" r=\"14\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"7\" pathLength=\"100\" stroke-dasharray=\"100 0\" transform=\"rotate(-90 129 45)\"/><circle cx=\"129\" cy=\"45\" r=\"14\" fill=\"none\" stroke=\"#74A33D\" stroke-width=\"7\" pathLength=\"100\" stroke-dasharray=\"70 30\" transform=\"rotate(-90 129 45)\"/><rect x=\"117\" y=\"68\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"123\" cy=\"79\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"129\" cy=\"79\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"135\" cy=\"79\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 23,
    "id": "donut-breakdown",
    "name": "Donut breakdown",
    "line": "How a whole splits into shares",
    "keywords": "pie percentage share split composition",
    "layout": "A large donut chart on the left with the total in the center. On the right, a direct list of up to four shares, largest first, each with its percentage in large type.",
    "takeaway": "Nearly half of all funding comes from one source",
    "fields": [
     [
      "What the whole is",
      "Total funding"
     ],
     [
      "Up to four shares that add to 100%",
      "Grants 44%; Individuals 28%; Events 18%; Other 10%"
     ],
     [
      "Source",
      "Client accounts, 2026"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"80\" cy=\"51\" r=\"20\" fill=\"none\" stroke=\"#74A33D\" stroke-width=\"13\" pathLength=\"100\" stroke-dasharray=\"44 56\" transform=\"rotate(-90 80 51)\"/><circle cx=\"80\" cy=\"51\" r=\"20\" fill=\"none\" stroke=\"#CFE0B8\" stroke-width=\"13\" pathLength=\"100\" stroke-dasharray=\"25 75\" transform=\"rotate(68.4 80 51)\"/><circle cx=\"80\" cy=\"51\" r=\"20\" fill=\"none\" stroke=\"#A2C279\" stroke-width=\"13\" pathLength=\"100\" stroke-dasharray=\"16 84\" transform=\"rotate(158.4 80 51)\"/><circle cx=\"80\" cy=\"51\" r=\"20\" fill=\"none\" stroke=\"#6F7378\" stroke-width=\"13\" pathLength=\"100\" stroke-dasharray=\"15 85\" transform=\"rotate(216 80 51)\"/><rect x=\"16\" y=\"36\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"118\" y=\"36\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"16\" y=\"62\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"118\" y=\"62\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 24,
    "id": "people-pictogram",
    "name": "People pictogram",
    "line": "A share of people, drawn as people",
    "keywords": "demographics audience survey population",
    "layout": "Three rows of ten person icons. Filled icons show the share, the rest stay pale. The percentage sits at the right in large type and the group name at the left.",
    "takeaway": "Returning volunteers are mostly students",
    "fields": [
     [
      "Three groups with percentages",
      "Students 70%; Working adults 40%; Retirees 20%"
     ],
     [
      "Who was counted",
      "Volunteers with two or more shifts"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"16\" cy=\"32\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"11.05\" y=\"36.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"27.5\" cy=\"32\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"22.55\" y=\"36.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"39\" cy=\"32\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"34.05\" y=\"36.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"50.5\" cy=\"32\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"45.55\" y=\"36.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"62\" cy=\"32\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"57.05\" y=\"36.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"73.5\" cy=\"32\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"68.55\" y=\"36.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"85\" cy=\"32\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"80.05\" y=\"36.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"96.5\" cy=\"32\" r=\"3.3000000000000003\" fill=\"#DDDBD2\"/><rect x=\"91.55\" y=\"36.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#DDDBD2\"/><circle cx=\"108\" cy=\"32\" r=\"3.3000000000000003\" fill=\"#DDDBD2\"/><rect x=\"103.05\" y=\"36.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#DDDBD2\"/><circle cx=\"119.5\" cy=\"32\" r=\"3.3000000000000003\" fill=\"#DDDBD2\"/><rect x=\"114.55\" y=\"36.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#DDDBD2\"/><circle cx=\"16\" cy=\"58\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"11.05\" y=\"62.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"27.5\" cy=\"58\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"22.55\" y=\"62.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"39\" cy=\"58\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"34.05\" y=\"62.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"50.5\" cy=\"58\" r=\"3.3000000000000003\" fill=\"#74A33D\"/><rect x=\"45.55\" y=\"62.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#74A33D\"/><circle cx=\"62\" cy=\"58\" r=\"3.3000000000000003\" fill=\"#DDDBD2\"/><rect x=\"57.05\" y=\"62.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#DDDBD2\"/><circle cx=\"73.5\" cy=\"58\" r=\"3.3000000000000003\" fill=\"#DDDBD2\"/><rect x=\"68.55\" y=\"62.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#DDDBD2\"/><circle cx=\"85\" cy=\"58\" r=\"3.3000000000000003\" fill=\"#DDDBD2\"/><rect x=\"80.05\" y=\"62.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#DDDBD2\"/><circle cx=\"96.5\" cy=\"58\" r=\"3.3000000000000003\" fill=\"#DDDBD2\"/><rect x=\"91.55\" y=\"62.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#DDDBD2\"/><circle cx=\"108\" cy=\"58\" r=\"3.3000000000000003\" fill=\"#DDDBD2\"/><rect x=\"103.05\" y=\"62.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#DDDBD2\"/><circle cx=\"119.5\" cy=\"58\" r=\"3.3000000000000003\" fill=\"#DDDBD2\"/><rect x=\"114.55\" y=\"62.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#DDDBD2\"/><rect x=\"134\" y=\"38\" width=\"16\" height=\"6\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"134\" y=\"64\" width=\"16\" height=\"6\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 25,
    "id": "ranked-bars",
    "name": "Ranked bars",
    "line": "What's biggest, in order",
    "keywords": "horizontal bar chart top rank",
    "layout": "Horizontal bars sorted from largest to smallest, labels on the left and values at the bar ends. Only the top bar is solid; the others are light. No axis or gridlines.",
    "takeaway": "Friends bring in more volunteers than any other channel",
    "fields": [
     [
      "Items and values",
      "Friends 46; Campus events 28; Social media 17; Website 9"
     ],
     [
      "Unit",
      "New sign-ups per month"
     ],
     [
      "Source",
      "Sign-up form, 2026"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"27\" width=\"24\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"42\" y=\"25\" width=\"92\" height=\"9\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"41\" width=\"24\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"42\" y=\"39\" width=\"70\" height=\"9\" rx=\"1\" fill=\"#CFE0B8\"/><rect x=\"10\" y=\"55\" width=\"24\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"42\" y=\"53\" width=\"50\" height=\"9\" rx=\"1\" fill=\"#CFE0B8\"/><rect x=\"10\" y=\"69\" width=\"24\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"42\" y=\"67\" width=\"32\" height=\"9\" rx=\"1\" fill=\"#CFE0B8\"/>"
   },
   {
    "n": 26,
    "id": "waterfall",
    "name": "Waterfall",
    "line": "The gains and losses between two totals",
    "keywords": "bridge variance revenue margin",
    "layout": "A waterfall chart. The start and end totals are full-height bars. Increases and decreases float between them in two clearly different tones. Label every bar with its value.",
    "takeaway": "New grants more than cover the rise in food costs",
    "fields": [
     [
      "Starting total",
      "2026 budget, 100"
     ],
     [
      "Increases",
      "New grants +30; Events +15"
     ],
     [
      "Decreases",
      "Food costs -20; Rent -10"
     ],
     [
      "Ending total",
      "2027 budget, 115"
     ],
     [
      "Unit",
      "$ thousands"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"12\" y=\"50\" width=\"18\" height=\"28\" rx=\"0\" fill=\"#6F7378\"/><rect x=\"36\" y=\"38\" width=\"18\" height=\"12\" rx=\"0\" fill=\"#CFE0B8\"/><rect x=\"60\" y=\"26\" width=\"18\" height=\"12\" rx=\"0\" fill=\"#CFE0B8\"/><rect x=\"84\" y=\"26\" width=\"18\" height=\"9\" rx=\"0\" fill=\"#DDDBD2\"/><rect x=\"108\" y=\"35\" width=\"18\" height=\"6\" rx=\"0\" fill=\"#DDDBD2\"/><rect x=\"132\" y=\"41\" width=\"18\" height=\"37\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"78\" width=\"142\" height=\"2\" rx=\"0\" fill=\"#6F7378\"/>"
   },
   {
    "n": 27,
    "id": "data-table",
    "name": "Data table",
    "line": "Exact figures, with the key row highlighted",
    "keywords": "financials years numbers grid",
    "layout": "A clean table with a dark header row, right-aligned numbers and thin row dividers. One key row is filled in a light tint and set in bold. No vertical lines.",
    "takeaway": "Income has grown faster than costs for three years",
    "fields": [
     [
      "Column headings",
      "2024; 2025; 2026"
     ],
     [
      "Rows with values",
      "Income 410, 455, 520; Costs 400, 430, 465"
     ],
     [
      "Row to highlight",
      "Surplus"
     ],
     [
      "Unit and source",
      "$ thousands, client accounts"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"23\" width=\"140\" height=\"12\" rx=\"0\" fill=\"#6F7378\"/><circle cx=\"22\" cy=\"29\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"28\" cy=\"29\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"34\" cy=\"29\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"74\" cy=\"29\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"80\" cy=\"29\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"86\" cy=\"29\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"126\" cy=\"29\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"132\" cy=\"29\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"138\" cy=\"29\" r=\"2\" fill=\"#FFFBF2\"/><rect x=\"10\" y=\"37\" width=\"140\" height=\"12\" rx=\"0\" fill=\"#DDDBD2\"/><circle cx=\"22\" cy=\"43\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"28\" cy=\"43\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"34\" cy=\"43\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"74\" cy=\"43\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"43\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"86\" cy=\"43\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"126\" cy=\"43\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"132\" cy=\"43\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"138\" cy=\"43\" r=\"2\" fill=\"#6F7378\"/><rect x=\"10\" y=\"51\" width=\"140\" height=\"12\" rx=\"0\" fill=\"#74A33D\"/><circle cx=\"22\" cy=\"57\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"28\" cy=\"57\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"34\" cy=\"57\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"74\" cy=\"57\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"80\" cy=\"57\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"86\" cy=\"57\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"126\" cy=\"57\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"132\" cy=\"57\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"138\" cy=\"57\" r=\"2\" fill=\"#FFFBF2\"/><rect x=\"10\" y=\"65\" width=\"140\" height=\"12\" rx=\"0\" fill=\"#DDDBD2\"/><circle cx=\"22\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"28\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"34\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"74\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"86\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"126\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"132\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"138\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 28,
    "id": "budget-table",
    "name": "Budget table",
    "line": "Line items adding up to a total",
    "keywords": "cost invoice price expense quote",
    "layout": "A table of line items with quantity, unit cost and line total. The total sits in a solid band at the bottom right in larger type. Check that every sum is right.",
    "takeaway": "The first year costs less than one part-time hire",
    "fields": [
     [
      "Line items: item, quantity, unit cost",
      "Licenses, 8, $120; Training, 2, $300; Data clean-up, 1, $500"
     ],
     [
      "Total",
      "$2,060"
     ],
     [
      "What is not included",
      "Staff time"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"23\" width=\"140\" height=\"9\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"35\" width=\"52\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"126\" y=\"35\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#A2C279\"/><rect x=\"10\" y=\"46\" width=\"40\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"126\" y=\"46\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#A2C279\"/><rect x=\"10\" y=\"57\" width=\"46\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"126\" y=\"57\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#A2C279\"/><rect x=\"10\" y=\"66\" width=\"140\" height=\"1.5\" rx=\"0\" fill=\"#DDDBD2\"/><rect x=\"84\" y=\"71\" width=\"66\" height=\"11\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"90\" y=\"74.5\" width=\"18\" height=\"4\" rx=\"1\" fill=\"#FFFBF2\"/><rect x=\"122\" y=\"74.5\" width=\"22\" height=\"4\" rx=\"1\" fill=\"#FFFBF2\"/>"
   }
  ]
 },
 {
  "name": "Comparing",
  "thought": "I need to weigh things side by side.",
  "types": [
   {
    "n": 29,
    "id": "versus",
    "name": "Versus",
    "line": "Two sides, head to head",
    "keywords": "vs good bad contrast competitor",
    "layout": "Two figures or icons facing each other with a small VS badge between them. Three matching points are listed on each outer side, in the same order on both.",
    "takeaway": "The two approaches differ most in who does the work",
    "fields": [
     [
      "Side A name and three points",
      "In-house: full control; slower; lower cost"
     ],
     [
      "Side B name and three points",
      "Agency: less control; faster; higher cost"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"50\" cy=\"36\" r=\"8.399999999999999\" fill=\"#74A33D\"/><rect x=\"37.4\" y=\"47.2\" width=\"25.2\" height=\"22.4\" rx=\"8.399999999999999\" fill=\"#74A33D\"/><circle cx=\"110\" cy=\"36\" r=\"8.399999999999999\" fill=\"#6F7378\"/><rect x=\"97.4\" y=\"47.2\" width=\"25.2\" height=\"22.4\" rx=\"8.399999999999999\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"49\" r=\"9\" fill=\"#A2C279\"/><text x=\"80\" y=\"52.5\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"9\" fill=\"#FFFBF2\">VS</text><rect x=\"12\" y=\"32\" width=\"18\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"130\" y=\"32\" width=\"18\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"12\" y=\"46\" width=\"18\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"130\" y=\"46\" width=\"18\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"12\" y=\"60\" width=\"18\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"130\" y=\"60\" width=\"18\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 30,
    "id": "before-and-after",
    "name": "Before and after",
    "line": "Yesterday or today, next to what's next",
    "keywords": "change transformation current future state",
    "layout": "Two equal panels with an arrow between them. The left panel is neutral, the right is solid color. Three matching points in each, in the same order.",
    "takeaway": "One system replaces four spreadsheets",
    "fields": [
     [
      "Before: three points",
      "Four spreadsheets; Manual reminders; No history"
     ],
     [
      "After: three points",
      "One shared record; Automatic reminders; Full history"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"25\" width=\"56\" height=\"54\" rx=\"3\" fill=\"#DDDBD2\"/><rect x=\"94\" y=\"25\" width=\"56\" height=\"54\" rx=\"3\" fill=\"#74A33D\"/><path d=\"M72 49h8v-5l9 8-9 8v-5h-8z\" fill=\"#6F7378\"/><circle cx=\"32\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"38\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"44\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"116\" cy=\"52\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"122\" cy=\"52\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"128\" cy=\"52\" r=\"2\" fill=\"#FFFBF2\"/>"
   },
   {
    "n": 31,
    "id": "pros-and-cons",
    "name": "Pros and cons",
    "line": "What counts for and against one choice",
    "keywords": "positive negative advantages tradeoffs",
    "layout": "Two equal cards, each with a header band. Pros on the left with check marks, cons on the right with crosses. Three points each, one line per point.",
    "takeaway": "The gains are lasting and the costs are one-time",
    "fields": [
     [
      "The choice being judged",
      "Moving to a new CRM"
     ],
     [
      "Three pros",
      "One source of truth; Less manual work; Better donor follow-up"
     ],
     [
      "Three cons",
      "Setup time; Staff training; Yearly fee"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"24\" width=\"67\" height=\"11\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"35\" width=\"67\" height=\"45\" rx=\"0\" fill=\"#CFE0B8\"/><path d=\"M16 47l3 3 6-7\" fill=\"none\" stroke=\"#4C7520\" stroke-width=\"2\"/><rect x=\"30\" y=\"45\" width=\"38\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><path d=\"M16 65l3 3 6-7\" fill=\"none\" stroke=\"#4C7520\" stroke-width=\"2\"/><rect x=\"30\" y=\"63\" width=\"38\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"83\" y=\"24\" width=\"67\" height=\"11\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"83\" y=\"35\" width=\"67\" height=\"45\" rx=\"0\" fill=\"#DDDBD2\"/><path d=\"M90 44l6 6M96 44l-6 6\" fill=\"none\" stroke=\"#6F7378\" stroke-width=\"2\"/><rect x=\"103\" y=\"45\" width=\"38\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><path d=\"M90 62l6 6M96 62l-6 6\" fill=\"none\" stroke=\"#6F7378\" stroke-width=\"2\"/><rect x=\"103\" y=\"63\" width=\"38\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 32,
    "id": "feature-matrix",
    "name": "Feature matrix",
    "line": "Which options include which features",
    "keywords": "vendor software tiers pricing checkmark crm",
    "layout": "A table with options as columns and features as rows. Cells hold a check or a cross. Price sits in the bottom row. Tint the recommended column from top to bottom.",
    "takeaway": "Only Option B covers every must-have",
    "fields": [
     [
      "Options (columns)",
      "Option A; Option B; Option C"
     ],
     [
      "Features (rows)",
      "Contact records; Email reminders; Reports; Volunteer portal"
     ],
     [
      "Which option has which",
      "A: 1, 2; B: all; C: 1, 3"
     ],
     [
      "Price of each",
      "$0; $20; $45 a month"
     ],
     [
      "Recommended option",
      "Option B"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"46\" y=\"23\" width=\"104\" height=\"10\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"40\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><path d=\"M59 42l3 3 6-7\" fill=\"none\" stroke=\"#74A33D\" stroke-width=\"2\"/><path d=\"M94 42l3 3 6-7\" fill=\"none\" stroke=\"#74A33D\" stroke-width=\"2\"/><path d=\"M129 42l3 3 6-7\" fill=\"none\" stroke=\"#74A33D\" stroke-width=\"2\"/><rect x=\"10\" y=\"52\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><path d=\"M59 54l3 3 6-7\" fill=\"none\" stroke=\"#74A33D\" stroke-width=\"2\"/><path d=\"M95 51l6 6M101 51l-6 6\" fill=\"none\" stroke=\"#6F7378\" stroke-width=\"2\"/><path d=\"M129 54l3 3 6-7\" fill=\"none\" stroke=\"#74A33D\" stroke-width=\"2\"/><rect x=\"10\" y=\"64\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><path d=\"M60 63l6 6M66 63l-6 6\" fill=\"none\" stroke=\"#6F7378\" stroke-width=\"2\"/><path d=\"M95 63l6 6M101 63l-6 6\" fill=\"none\" stroke=\"#6F7378\" stroke-width=\"2\"/><path d=\"M129 66l3 3 6-7\" fill=\"none\" stroke=\"#74A33D\" stroke-width=\"2\"/><rect x=\"46\" y=\"74\" width=\"104\" height=\"9\" rx=\"0\" fill=\"#6F7378\"/><circle cx=\"57\" cy=\"78.5\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"63\" cy=\"78.5\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"69\" cy=\"78.5\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"92\" cy=\"78.5\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"98\" cy=\"78.5\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"104\" cy=\"78.5\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"127\" cy=\"78.5\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"133\" cy=\"78.5\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"139\" cy=\"78.5\" r=\"2\" fill=\"#FFFBF2\"/>"
   },
   {
    "n": 33,
    "id": "2x2-matrix",
    "name": "2x2 matrix",
    "line": "Options plotted on two factors",
    "keywords": "impact effort prioritization quadrant positioning",
    "layout": "A large 2x2 grid with a labeled axis on each side. Items are plotted as labeled dots. The winning quadrant is tinted and its best item is larger and solid.",
    "takeaway": "Two quick wins deserve to go first",
    "fields": [
     [
      "Horizontal axis, low to high",
      "Effort"
     ],
     [
      "Vertical axis, low to high",
      "Impact"
     ],
     [
      "Items and where each sits",
      "Follow-up emails: low effort, high impact"
     ],
     [
      "Item to highlight",
      "Follow-up emails"
     ]
    ],
    "icon": "<rect x=\"34\" y=\"10\" width=\"45\" height=\"33\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"34\" y=\"46\" width=\"45\" height=\"33\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"82\" y=\"46\" width=\"45\" height=\"33\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"82\" y=\"10\" width=\"45\" height=\"33\" rx=\"1\" fill=\"#CFE0B8\"/><circle cx=\"50\" cy=\"30\" r=\"4\" fill=\"#6F7378\"/><circle cx=\"64\" cy=\"64\" r=\"4\" fill=\"#6F7378\"/><circle cx=\"98\" cy=\"58\" r=\"4\" fill=\"#6F7378\"/><circle cx=\"110\" cy=\"24\" r=\"7\" fill=\"#74A33D\"/>"
   },
   {
    "n": 34,
    "id": "harvey-ball-grid",
    "name": "Harvey ball grid",
    "line": "Options scored by how full each circle is",
    "keywords": "criteria evaluation scoring vendor",
    "layout": "A grid with options as rows and criteria as columns. Each cell holds a circle filled 0, 25, 50, 75 or 100%. Highlight the winning row with a light tint. Include a small key.",
    "takeaway": "Option B is the only one with no weak spot",
    "fields": [
     [
      "Options (rows)",
      "Option A; Option B; Option C"
     ],
     [
      "Criteria (columns)",
      "Cost; Ease of use; Support; Fit"
     ],
     [
      "Score for each, from 0 to 4",
      "A: 4, 2, 1, 2; B: 3, 4, 3, 4; C: 1, 3, 4, 2"
     ],
     [
      "How scores were given",
      "Team demo and price check"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"62\" cy=\"32\" r=\"7\" fill=\"#CFE0B8\"/><circle cx=\"62\" cy=\"32\" r=\"7\" fill=\"#74A33D\"/><circle cx=\"97\" cy=\"32\" r=\"7\" fill=\"#CFE0B8\"/><path d=\"M97 32v-7a7 7 0 0 1 0 14z\" fill=\"#74A33D\"/><circle cx=\"132\" cy=\"32\" r=\"7\" fill=\"#CFE0B8\"/><path d=\"M132 32v-7a7 7 0 0 1 7 7z\" fill=\"#74A33D\"/><circle cx=\"62\" cy=\"51\" r=\"7\" fill=\"#CFE0B8\"/><path d=\"M62 51v-7a7 7 0 0 1 7 7z\" fill=\"#74A33D\"/><circle cx=\"97\" cy=\"51\" r=\"7\" fill=\"#CFE0B8\"/><circle cx=\"97\" cy=\"51\" r=\"7\" fill=\"#74A33D\"/><circle cx=\"132\" cy=\"51\" r=\"7\" fill=\"#CFE0B8\"/><path d=\"M132 51v-7a7 7 0 0 1 0 14z\" fill=\"#74A33D\"/><circle cx=\"62\" cy=\"70\" r=\"7\" fill=\"#CFE0B8\"/><path d=\"M62 70v-7a7 7 0 0 1 0 14z\" fill=\"#74A33D\"/><circle cx=\"97\" cy=\"70\" r=\"7\" fill=\"#CFE0B8\"/><path d=\"M97 70v-7a7 7 0 1 1 -7 7z\" fill=\"#74A33D\"/><circle cx=\"132\" cy=\"70\" r=\"7\" fill=\"#CFE0B8\"/><circle cx=\"132\" cy=\"70\" r=\"7\" fill=\"#74A33D\"/><circle cx=\"14\" cy=\"32\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"20\" cy=\"32\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"26\" cy=\"32\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"14\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"20\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"26\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"14\" cy=\"70\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"20\" cy=\"70\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"26\" cy=\"70\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 35,
    "id": "option-cards",
    "name": "Option cards",
    "line": "A few choices with your pick marked",
    "keywords": "alternatives recommended choice decision",
    "layout": "Three cards side by side. The recommended card is taller, solid color and marked Recommended. Each card has a name, a one-line description, cost and time.",
    "takeaway": "We recommend the middle path",
    "fields": [
     [
      "Option 1: name, what it is, cost, time",
      "Do nothing; keep spreadsheets; $0; none"
     ],
     [
      "Option 2: name, what it is, cost, time",
      "One CRM; move everything over; $2,000; 8 weeks"
     ],
     [
      "Option 3: name, what it is, cost, time",
      "Custom build; built for you; $15,000; 6 months"
     ],
     [
      "Recommended option",
      "Option 2"
     ]
    ],
    "icon": "<rect x=\"12\" y=\"20\" width=\"40\" height=\"52\" rx=\"3\" fill=\"#DDDBD2\"/><rect x=\"58\" y=\"11\" width=\"44\" height=\"69\" rx=\"3\" fill=\"#74A33D\"/><rect x=\"108\" y=\"20\" width=\"40\" height=\"52\" rx=\"3\" fill=\"#DDDBD2\"/><path d=\"M72 31l6 6 11-12\" fill=\"none\" stroke=\"#FFFBF2\" stroke-width=\"3\"/><circle cx=\"26\" cy=\"46\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"32\" cy=\"46\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"38\" cy=\"46\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"74\" cy=\"58\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"80\" cy=\"58\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"86\" cy=\"58\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"122\" cy=\"46\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"128\" cy=\"46\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"46\" r=\"2\" fill=\"#6F7378\"/>"
   }
  ]
 },
 {
  "name": "How it works",
  "thought": "I need to explain how this runs or fits together.",
  "types": [
   {
    "n": 36,
    "id": "process-flow",
    "name": "Process flow",
    "line": "Steps that happen in order",
    "keywords": "chevron stages sequence workflow",
    "layout": "Four or five connected chevrons across the slide, stepping from light to dark. Each holds a short verb. One or two lines of detail sit under each.",
    "takeaway": "Four steps take a volunteer from sign-up to regular",
    "fields": [
     [
      "Steps, in order, with one line each",
      "Sign up: short form; Match: pick a shift; Welcome: meet a lead; Return: thank-you and next date"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><path d=\"M10 30h30l8 13-8 13h-30l8-13z\" fill=\"#CFE0B8\"/><circle cx=\"23\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"29\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"35\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><path d=\"M44 30h30l8 13-8 13h-30l8-13z\" fill=\"#A2C279\"/><circle cx=\"57\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"63\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"69\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><path d=\"M78 30h30l8 13-8 13h-30l8-13z\" fill=\"#74A33D\"/><circle cx=\"91\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"97\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"103\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><path d=\"M112 30h30l8 13-8 13h-30l8-13z\" fill=\"#4C7520\"/><circle cx=\"125\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"131\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"137\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 37,
    "id": "cycle",
    "name": "Cycle",
    "line": "Steps that loop back to the start",
    "keywords": "donor stewardship continuous loop circular",
    "layout": "Five numbered circles evenly spaced around a ring with small arrows between them. The name of the cycle is in the center. Labels sit outside the ring.",
    "takeaway": "Good stewardship is what starts the next gift",
    "fields": [
     [
      "Name of the cycle",
      "Donor cycle"
     ],
     [
      "Steps in order, with one line each",
      "Identify; Research; Cultivate; Ask; Thank"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"80\" cy=\"52\" r=\"24\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"3\" pathLength=\"100\" stroke-dasharray=\"13 87\" transform=\"rotate(-77.4 80 52)\"/><circle cx=\"80\" cy=\"52\" r=\"24\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"3\" pathLength=\"100\" stroke-dasharray=\"13 87\" transform=\"rotate(-5.3999999999999915 80 52)\"/><circle cx=\"80\" cy=\"52\" r=\"24\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"3\" pathLength=\"100\" stroke-dasharray=\"13 87\" transform=\"rotate(66.6 80 52)\"/><circle cx=\"80\" cy=\"52\" r=\"24\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"3\" pathLength=\"100\" stroke-dasharray=\"13 87\" transform=\"rotate(138.6 80 52)\"/><circle cx=\"80\" cy=\"52\" r=\"24\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"3\" pathLength=\"100\" stroke-dasharray=\"13 87\" transform=\"rotate(210.60000000000002 80 52)\"/><circle cx=\"80\" cy=\"28\" r=\"7\" fill=\"#74A33D\"/><circle cx=\"102.82508151268304\" cy=\"44.58274619961168\" r=\"7\" fill=\"#A2C279\"/><circle cx=\"94.1082852161768\" cy=\"71.41536217171875\" r=\"7\" fill=\"#A2C279\"/><circle cx=\"65.89531283203776\" cy=\"71.41797620489636\" r=\"7\" fill=\"#A2C279\"/><circle cx=\"57.17354440883519\" cy=\"44.58697597841604\" r=\"7\" fill=\"#A2C279\"/><circle cx=\"74\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"86\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><rect x=\"14\" y=\"40\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"120\" y=\"40\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"14\" y=\"66\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"120\" y=\"66\" width=\"26\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 38,
    "id": "walkthrough",
    "name": "Walkthrough",
    "line": "One step per slide, on a line that runs through",
    "keywords": "step by step training sop tutorial",
    "layout": "A vertical line runs down the center from below the title to the bottom edge, with a large numbered circle on it. Text for the step is on one side, a picture or screenshot on the other. Make one slide per step and swap sides each time.",
    "takeaway": "Step 2 of 4: add a new volunteer",
    "fields": [
     [
      "Step number and total",
      "2 of 4"
     ],
     [
      "Step name",
      "Add a new volunteer"
     ],
     [
      "What to do, in one to three lines",
      "Open Contacts, choose New, fill in name and email"
     ],
     [
      "What the picture shows",
      "The New Contact screen"
     ]
    ],
    "icon": "<rect x=\"79\" y=\"0\" width=\"2\" height=\"90\" rx=\"0\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"30\" r=\"11\" fill=\"#74A33D\"/><text x=\"80\" y=\"34.5\" text-anchor=\"middle\" font-family=\"Lato,Arial,sans-serif\" font-weight=\"900\" font-size=\"13\" fill=\"#FFFBF2\">2</text><rect x=\"16\" y=\"28\" width=\"46\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"16\" y=\"40\" width=\"40\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"16\" y=\"47\" width=\"44\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"16\" y=\"54\" width=\"34\" height=\"3\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"100\" y=\"48\" width=\"46\" height=\"24\" rx=\"3\" fill=\"#CFE0B8\"/><circle cx=\"123\" cy=\"30\" r=\"5.4\" fill=\"#74A33D\"/><rect x=\"114.9\" y=\"37.2\" width=\"16.2\" height=\"14.4\" rx=\"5.4\" fill=\"#74A33D\"/>"
   },
   {
    "n": 39,
    "id": "gears",
    "name": "Gears",
    "line": "Parts that drive each other",
    "keywords": "mechanism interdependent engine",
    "layout": "Three interlocking gears in the center, the main one larger and solid. Each has a number. A heading and one line sit beside each gear.",
    "takeaway": "When matching works, retention and referrals follow",
    "fields": [
     [
      "Main driver",
      "Good matching"
     ],
     [
      "Two parts it drives",
      "Retention; Referrals"
     ],
     [
      "One line on each",
      "How this part affects the others"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"80\" cy=\"50\" r=\"17\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"50\" r=\"18.5\" fill=\"none\" stroke=\"#6F7378\" stroke-width=\"4\" pathLength=\"80\" stroke-dasharray=\"5 5\"/><circle cx=\"80\" cy=\"50\" r=\"10.54\" fill=\"#74A33D\"/><circle cx=\"49\" cy=\"62\" r=\"10\" fill=\"#6F7378\"/><circle cx=\"49\" cy=\"62\" r=\"11.5\" fill=\"none\" stroke=\"#6F7378\" stroke-width=\"4\" pathLength=\"80\" stroke-dasharray=\"5 5\"/><circle cx=\"49\" cy=\"62\" r=\"6.2\" fill=\"#74A33D\"/><circle cx=\"111\" cy=\"62\" r=\"10\" fill=\"#6F7378\"/><circle cx=\"111\" cy=\"62\" r=\"11.5\" fill=\"none\" stroke=\"#6F7378\" stroke-width=\"4\" pathLength=\"80\" stroke-dasharray=\"5 5\"/><circle cx=\"111\" cy=\"62\" r=\"6.2\" fill=\"#74A33D\"/><rect x=\"12\" y=\"38\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"120\" y=\"38\" width=\"28\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 40,
    "id": "funnel",
    "name": "Funnel",
    "line": "How a large pool narrows by stage",
    "keywords": "pipeline conversion tam sam som donors volunteers",
    "layout": "Four stacked bands that narrow toward the bottom, stepping from light to dark. The stage name and count are inside or beside each band, with the conversion rate between stages on the right.",
    "takeaway": "The biggest drop is between the first and second shift",
    "fields": [
     [
      "Stages with counts, top to bottom",
      "Signed up 400; First shift 240; Second shift 90; Regular 60"
     ],
     [
      "Drop to call out",
      "First to second shift"
     ]
    ],
    "icon": "<path d=\"M16 11h88l-8 15H24z\" fill=\"#DDDBD2\"/><path d=\"M25 28h70l-8 15H33z\" fill=\"#CFE0B8\"/><path d=\"M34 45h52l-8 15H42z\" fill=\"#A2C279\"/><path d=\"M43 62h34l-8 16H51z\" fill=\"#74A33D\"/><circle cx=\"122\" cy=\"18\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"128\" cy=\"18\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"18\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"122\" cy=\"35\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"128\" cy=\"35\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"35\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"122\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"128\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"52\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"122\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"128\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"69\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 41,
    "id": "category-tree",
    "name": "Category tree",
    "line": "One thing split into its types",
    "keywords": "hierarchy services breakdown branches",
    "layout": "One circle at the top connects down to three equal cards. Each card has an icon, a bold name and two short examples.",
    "takeaway": "Support falls into three types, each with its own owner",
    "fields": [
     [
      "Top item",
      "Volunteer roles"
     ],
     [
      "Three types with examples",
      "Front desk: check-in, phones; Warehouse: sorting, packing; Drivers: pick-up, delivery"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><path d=\"M80 34v12M31 46h98M31 46v8M80 46v8M129 46v8\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"29\" r=\"8\" fill=\"#74A33D\"/><rect x=\"10\" y=\"56\" width=\"42\" height=\"24\" rx=\"3\" fill=\"#CFE0B8\"/><circle cx=\"31\" cy=\"55\" r=\"6\" fill=\"#6F7378\"/><circle cx=\"25\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"31\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"37\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><rect x=\"59\" y=\"56\" width=\"42\" height=\"24\" rx=\"3\" fill=\"#CFE0B8\"/><circle cx=\"80\" cy=\"55\" r=\"6\" fill=\"#6F7378\"/><circle cx=\"74\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"80\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"86\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><rect x=\"108\" y=\"56\" width=\"42\" height=\"24\" rx=\"3\" fill=\"#CFE0B8\"/><circle cx=\"129\" cy=\"55\" r=\"6\" fill=\"#6F7378\"/><circle cx=\"123\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"129\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"135\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 42,
    "id": "org-chart",
    "name": "Org chart",
    "line": "Who's involved and who reports to whom",
    "keywords": "hierarchy roles structure staff reporting",
    "layout": "A top-down org chart: one lead, three managers and one team under each. Boxes show the name in bold with the role below. Highlight the role this project adds or changes.",
    "takeaway": "One new role closes the follow-up gap",
    "fields": [
     [
      "Lead: name and role",
      "Name, Executive director"
     ],
     [
      "Managers: name and role",
      "Name, Programs; Name, Volunteers; Name, Finance"
     ],
     [
      "Teams under each",
      "Program staff; Shift leads; Bookkeeper"
     ],
     [
      "Role to highlight",
      "Volunteers manager"
     ]
    ],
    "icon": "<path d=\"M80 40v8M31 48h98M31 48v8M80 48v8M129 48v8\" fill=\"none\" stroke=\"#DDDBD2\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"12\" r=\"4.5\" fill=\"#74A33D\"/><rect x=\"73.25\" y=\"18\" width=\"13.5\" height=\"12\" rx=\"4.5\" fill=\"#74A33D\"/><rect x=\"59\" y=\"30\" width=\"42\" height=\"11\" rx=\"5\" fill=\"#6F7378\"/><circle cx=\"31\" cy=\"56\" r=\"3.3000000000000003\" fill=\"#A2C279\"/><rect x=\"26.05\" y=\"60.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#A2C279\"/><rect x=\"11\" y=\"69\" width=\"40\" height=\"10\" rx=\"5\" fill=\"#74A33D\"/><circle cx=\"80\" cy=\"56\" r=\"3.3000000000000003\" fill=\"#A2C279\"/><rect x=\"75.05\" y=\"60.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#A2C279\"/><rect x=\"60\" y=\"69\" width=\"40\" height=\"10\" rx=\"5\" fill=\"#74A33D\"/><circle cx=\"129\" cy=\"56\" r=\"3.3000000000000003\" fill=\"#A2C279\"/><rect x=\"124.05\" y=\"60.4\" width=\"9.9\" height=\"8.8\" rx=\"3.3000000000000003\" fill=\"#A2C279\"/><rect x=\"109\" y=\"69\" width=\"40\" height=\"10\" rx=\"5\" fill=\"#74A33D\"/>"
   }
  ]
 },
 {
  "name": "Showing our work",
  "thought": "They need to see who we are and what we did.",
  "types": [
   {
    "n": 43,
    "id": "meet-the-team",
    "name": "Meet the team",
    "line": "Faces, names and roles",
    "keywords": "bios consultants people introduction",
    "layout": "Five equal photo tiles in a row. Under each: the name in bold color, the role, and one line on what they worked on. The team lead comes first.",
    "takeaway": "The five people who worked on this project",
    "fields": [
     [
      "Team lead: name and focus",
      "Name, project plan"
     ],
     [
      "Consultants: names and focus",
      "Name, research; Name, CRM build"
     ],
     [
      "Photos",
      "Attach one per person"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"25\" width=\"32\" height=\"32\" rx=\"2\" fill=\"#CFE0B8\"/><circle cx=\"26\" cy=\"36\" r=\"4.800000000000001\" fill=\"#74A33D\"/><rect x=\"18.8\" y=\"42.4\" width=\"14.4\" height=\"12.8\" rx=\"4.800000000000001\" fill=\"#74A33D\"/><rect x=\"14\" y=\"62\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"20\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"26\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"32\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><rect x=\"46\" y=\"25\" width=\"32\" height=\"32\" rx=\"2\" fill=\"#CFE0B8\"/><circle cx=\"62\" cy=\"36\" r=\"4.800000000000001\" fill=\"#A2C279\"/><rect x=\"54.8\" y=\"42.4\" width=\"14.4\" height=\"12.8\" rx=\"4.800000000000001\" fill=\"#A2C279\"/><rect x=\"50\" y=\"62\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"56\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"62\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"68\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><rect x=\"82\" y=\"25\" width=\"32\" height=\"32\" rx=\"2\" fill=\"#CFE0B8\"/><circle cx=\"98\" cy=\"36\" r=\"4.800000000000001\" fill=\"#A2C279\"/><rect x=\"90.8\" y=\"42.4\" width=\"14.4\" height=\"12.8\" rx=\"4.800000000000001\" fill=\"#A2C279\"/><rect x=\"86\" y=\"62\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"92\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"98\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"104\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><rect x=\"118\" y=\"25\" width=\"32\" height=\"32\" rx=\"2\" fill=\"#CFE0B8\"/><circle cx=\"134\" cy=\"36\" r=\"4.800000000000001\" fill=\"#A2C279\"/><rect x=\"126.8\" y=\"42.4\" width=\"14.4\" height=\"12.8\" rx=\"4.800000000000001\" fill=\"#A2C279\"/><rect x=\"122\" y=\"62\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"128\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"140\" cy=\"74\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 44,
    "id": "services",
    "name": "Services",
    "line": "What we offer, with a photo each",
    "keywords": "offerings capabilities what we do",
    "layout": "Four equal photo cards. Each has a solid label band with the service name and one line of text beneath it.",
    "takeaway": "Four ways we work with nonprofits",
    "fields": [
     [
      "Four services with one line each",
      "Strategy: where to focus; Operations: how work gets done; Marketing: who hears about it; Technology: tools that fit"
     ],
     [
      "Photos",
      "Attach one per service"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"25\" width=\"32\" height=\"38\" rx=\"2\" fill=\"#DDDBD2\"/><path d=\"M12 61l9-14 6 8 4-5 7 11z\" fill=\"#A2C279\"/><rect x=\"10\" y=\"66\" width=\"32\" height=\"12\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"20\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"26\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"32\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><rect x=\"46\" y=\"25\" width=\"32\" height=\"38\" rx=\"2\" fill=\"#DDDBD2\"/><path d=\"M48 61l9-14 6 8 4-5 7 11z\" fill=\"#A2C279\"/><rect x=\"46\" y=\"66\" width=\"32\" height=\"12\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"56\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"62\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"68\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><rect x=\"82\" y=\"25\" width=\"32\" height=\"38\" rx=\"2\" fill=\"#DDDBD2\"/><path d=\"M84 61l9-14 6 8 4-5 7 11z\" fill=\"#A2C279\"/><rect x=\"82\" y=\"66\" width=\"32\" height=\"12\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"92\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"98\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"104\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><rect x=\"118\" y=\"25\" width=\"32\" height=\"38\" rx=\"2\" fill=\"#DDDBD2\"/><path d=\"M120 61l9-14 6 8 4-5 7 11z\" fill=\"#A2C279\"/><rect x=\"118\" y=\"66\" width=\"32\" height=\"12\" rx=\"1\" fill=\"#74A33D\"/><circle cx=\"128\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"134\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"140\" cy=\"72\" r=\"2\" fill=\"#FFFBF2\"/>"
   },
   {
    "n": 45,
    "id": "case-study",
    "name": "Case study",
    "line": "One client: the brief, the work, the highlights",
    "keywords": "example past project program outline",
    "layout": "A large photo on the left. On the right: the client name, then three rows for the challenge, what we did and the result. The result row is highlighted.",
    "takeaway": "A small team moved years of records in one semester",
    "fields": [
     [
      "Client or type of client",
      "Community nonprofit"
     ],
     [
      "Challenge",
      "Records spread over many files"
     ],
     [
      "What we did",
      "Built and filled one CRM"
     ],
     [
      "Result, with a number if you have one",
      "One shared record for the whole team"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"24\" width=\"60\" height=\"56\" rx=\"2\" fill=\"#CFE0B8\"/><path d=\"M16 74l16-24 11 14 8-9 14 19z\" fill=\"#A2C279\"/><circle cx=\"54\" cy=\"36\" r=\"5\" fill=\"#74A33D\"/><rect x=\"82\" y=\"26\" width=\"40\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"87\" cy=\"42\" r=\"4.5\" fill=\"#74A33D\"/><rect x=\"98\" y=\"40\" width=\"46\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"87\" cy=\"57\" r=\"4.5\" fill=\"#74A33D\"/><rect x=\"98\" y=\"55\" width=\"46\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"87\" cy=\"72\" r=\"4.5\" fill=\"#74A33D\"/><rect x=\"98\" y=\"70\" width=\"46\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 46,
    "id": "product-demo",
    "name": "Product demo",
    "line": "Your work on a real screen, with callouts",
    "keywords": "mockup prototype crm app laptop phone website",
    "layout": "A laptop mockup on the left holding a screenshot. Three numbered callouts on the right match numbered markers on the screen.",
    "takeaway": "Everything about a volunteer now lives on one screen",
    "fields": [
     [
      "What the screenshot shows",
      "The volunteer record page"
     ],
     [
      "Three callouts",
      "Contact details; Shift history; Next reminder"
     ],
     [
      "Screenshot",
      "Attach the image"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"12\" y=\"28\" width=\"78\" height=\"44\" rx=\"3\" fill=\"#6F7378\"/><rect x=\"16\" y=\"32\" width=\"70\" height=\"36\" rx=\"0\" fill=\"#FFFBF2\"/><rect x=\"20\" y=\"36\" width=\"22\" height=\"28\" rx=\"1\" fill=\"#CFE0B8\"/><rect x=\"46\" y=\"36\" width=\"36\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"46\" y=\"45\" width=\"36\" height=\"19\" rx=\"1\" fill=\"#A2C279\"/><rect x=\"6\" y=\"73\" width=\"90\" height=\"5\" rx=\"2\" fill=\"#6F7378\"/><circle cx=\"108\" cy=\"36\" r=\"4.5\" fill=\"#74A33D\"/><rect x=\"118\" y=\"34\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"108\" cy=\"53\" r=\"4.5\" fill=\"#74A33D\"/><rect x=\"118\" y=\"51\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"108\" cy=\"70\" r=\"4.5\" fill=\"#74A33D\"/><rect x=\"118\" y=\"68\" width=\"30\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/>"
   },
   {
    "n": 47,
    "id": "project-gallery",
    "name": "Project gallery",
    "line": "Several projects at once",
    "keywords": "portfolio ongoing work samples",
    "layout": "A checkerboard of eight equal tiles, four across and two down. Photos alternate with solid tiles that hold a project name and one line.",
    "takeaway": "Four projects this semester, four kinds of help",
    "fields": [
     [
      "Four projects with one line each",
      "Food pantry: volunteer plan; Day care: CRM"
     ],
     [
      "Photos",
      "Attach one per project"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"53\" width=\"35\" height=\"29\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"24\" width=\"35\" height=\"29\" rx=\"0\" fill=\"#DDDBD2\"/><circle cx=\"21.5\" cy=\"67\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"27.5\" cy=\"67\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"33.5\" cy=\"67\" r=\"2\" fill=\"#FFFBF2\"/><rect x=\"45\" y=\"24\" width=\"35\" height=\"29\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"45\" y=\"53\" width=\"35\" height=\"29\" rx=\"0\" fill=\"#DDDBD2\"/><circle cx=\"56.5\" cy=\"38\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"62.5\" cy=\"38\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"68.5\" cy=\"38\" r=\"2\" fill=\"#FFFBF2\"/><rect x=\"80\" y=\"53\" width=\"35\" height=\"29\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"80\" y=\"24\" width=\"35\" height=\"29\" rx=\"0\" fill=\"#DDDBD2\"/><circle cx=\"91.5\" cy=\"67\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"97.5\" cy=\"67\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"103.5\" cy=\"67\" r=\"2\" fill=\"#FFFBF2\"/><rect x=\"115\" y=\"24\" width=\"35\" height=\"29\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"115\" y=\"53\" width=\"35\" height=\"29\" rx=\"0\" fill=\"#DDDBD2\"/><circle cx=\"126.5\" cy=\"38\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"132.5\" cy=\"38\" r=\"2\" fill=\"#FFFBF2\"/><circle cx=\"138.5\" cy=\"38\" r=\"2\" fill=\"#FFFBF2\"/>"
   },
   {
    "n": 48,
    "id": "client-list",
    "name": "Client list",
    "line": "Who has trusted us, as a wall of logos",
    "keywords": "partners logos references sponsors",
    "layout": "Eight logos in a tidy grid, four across and two down, each centered in an equal light tile. All logos appear at a similar visual size.",
    "takeaway": "Nonprofits across the region have worked with us",
    "fields": [
     [
      "Client names",
      "Up to eight"
     ],
     [
      "Logos",
      "Attach each file, with permission to use it"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"25\" width=\"42\" height=\"24\" rx=\"3\" fill=\"#DDDBD2\"/><circle cx=\"31\" cy=\"37\" r=\"7\" fill=\"#74A33D\"/><rect x=\"59\" y=\"25\" width=\"42\" height=\"24\" rx=\"3\" fill=\"#DDDBD2\"/><path d=\"M88.0 37.0L84.0 43.9L76.0 43.9L72.0 37.0L76.0 30.1L84.0 30.1z\" fill=\"#6F7378\"/><rect x=\"108\" y=\"25\" width=\"42\" height=\"24\" rx=\"3\" fill=\"#DDDBD2\"/><rect x=\"122\" y=\"31\" width=\"14\" height=\"12\" rx=\"3\" fill=\"#A2C279\"/><rect x=\"10\" y=\"54\" width=\"42\" height=\"24\" rx=\"3\" fill=\"#DDDBD2\"/><circle cx=\"31\" cy=\"66\" r=\"7\" fill=\"#A2C279\"/><rect x=\"59\" y=\"54\" width=\"42\" height=\"24\" rx=\"3\" fill=\"#DDDBD2\"/><path d=\"M88.0 66.0L84.0 72.9L76.0 72.9L72.0 66.0L76.0 59.1L84.0 59.1z\" fill=\"#74A33D\"/><rect x=\"108\" y=\"54\" width=\"42\" height=\"24\" rx=\"3\" fill=\"#DDDBD2\"/><rect x=\"122\" y=\"60\" width=\"14\" height=\"12\" rx=\"3\" fill=\"#6F7378\"/>"
   }
  ]
 },
 {
  "name": "Planning and closing",
  "thought": "I need them to agree on what happens next.",
  "types": [
   {
    "n": 49,
    "id": "gantt-chart",
    "name": "Gantt chart",
    "line": "What happens when, by workstream",
    "keywords": "schedule roadmap months project plan",
    "layout": "A grid with months across the top and five workstreams down the side. Bars show when each runs: solid for done, light for planned. Mark the final deadline with a diamond.",
    "takeaway": "We can be live before the summer break",
    "fields": [
     [
      "Months or weeks",
      "January to June"
     ],
     [
      "Workstreams with start and end",
      "Research: Jan; Design: Feb to Mar; Build: Mar to Apr; Training: May; Launch: Jun"
     ],
     [
      "Done so far",
      "Research"
     ],
     [
      "Final deadline",
      "June 15"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"40\" y=\"23\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"78\" y=\"23\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#DDDBD2\"/><rect x=\"116\" y=\"23\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#DDDBD2\"/><circle cx=\"14\" cy=\"39\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"20\" cy=\"39\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"26\" cy=\"39\" r=\"2\" fill=\"#6F7378\"/><rect x=\"40\" y=\"34\" width=\"44\" height=\"10\" rx=\"2\" fill=\"#74A33D\"/><circle cx=\"14\" cy=\"55\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"20\" cy=\"55\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"26\" cy=\"55\" r=\"2\" fill=\"#6F7378\"/><rect x=\"68\" y=\"50\" width=\"50\" height=\"10\" rx=\"2\" fill=\"#CFE0B8\"/><circle cx=\"14\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"20\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"26\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><rect x=\"102\" y=\"66\" width=\"36\" height=\"10\" rx=\"2\" fill=\"#74A33D\"/><path d=\"M145 65l6 6-6 6-6-6z\" fill=\"#6F7378\"/>"
   },
   {
    "n": 50,
    "id": "timeline",
    "name": "Timeline",
    "line": "Key dates in order, past or future",
    "keywords": "milestones history deliverables semester",
    "layout": "A horizontal line with five evenly spaced markers. Dates and events alternate above and below the line. The key milestone is larger and solid.",
    "takeaway": "Five dates to hold this semester",
    "fields": [
     [
      "Dates and events, in order",
      "Feb 3, kickoff; Feb 24, findings; Mar 24, midpoint; Apr 14, draft; Apr 28, final"
     ],
     [
      "Milestone to highlight",
      "Apr 28, final presentation"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"8\" y=\"50\" width=\"144\" height=\"5\" rx=\"2\" fill=\"#6F7378\"/><circle cx=\"26\" cy=\"52.5\" r=\"6\" fill=\"#74A33D\"/><circle cx=\"26\" cy=\"52.5\" r=\"2.5\" fill=\"#FFFBF2\"/><rect x=\"14\" y=\"30\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"20\" cy=\"40\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"26\" cy=\"40\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"32\" cy=\"40\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"62\" cy=\"52.5\" r=\"6\" fill=\"#74A33D\"/><circle cx=\"62\" cy=\"52.5\" r=\"2.5\" fill=\"#FFFBF2\"/><rect x=\"50\" y=\"66\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"56\" cy=\"77\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"62\" cy=\"77\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"68\" cy=\"77\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"98\" cy=\"52.5\" r=\"6\" fill=\"#74A33D\"/><circle cx=\"98\" cy=\"52.5\" r=\"2.5\" fill=\"#FFFBF2\"/><rect x=\"86\" y=\"30\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"92\" cy=\"40\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"98\" cy=\"40\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"104\" cy=\"40\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"52.5\" r=\"6\" fill=\"#4C7520\"/><circle cx=\"134\" cy=\"52.5\" r=\"2.5\" fill=\"#FFFBF2\"/><rect x=\"122\" y=\"66\" width=\"24\" height=\"4\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"128\" cy=\"77\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"77\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"140\" cy=\"77\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 51,
    "id": "risks-and-mitigations",
    "name": "Risks and mitigations",
    "line": "What could go wrong, and the fix for each",
    "keywords": "threat contingency assumptions",
    "layout": "A table with four rows. Columns: risk, likelihood, impact, what we'll do and owner. Show likelihood and impact as low, medium or high in small colored pills, with the word written out.",
    "takeaway": "The biggest risk is staff time, and it can be planned for",
    "fields": [
     [
      "Risks with likelihood and impact",
      "Staff too busy to train: high, medium"
     ],
     [
      "What we'll do about each",
      "Two short sessions instead of one long one"
     ],
     [
      "Owner of each",
      "Name or role"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"24\" width=\"140\" height=\"16\" rx=\"2\" fill=\"#DDDBD2\"/><path d=\"M24 27l6 10H18z\" fill=\"#6F7378\"/><circle cx=\"44\" cy=\"32\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"50\" cy=\"32\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"56\" cy=\"32\" r=\"2\" fill=\"#6F7378\"/><path d=\"M76 30h8v-3l7 5-7 5v-3h-8z\" fill=\"#74A33D\"/><circle cx=\"114\" cy=\"32\" r=\"2\" fill=\"#74A33D\"/><circle cx=\"120\" cy=\"32\" r=\"2\" fill=\"#74A33D\"/><circle cx=\"126\" cy=\"32\" r=\"2\" fill=\"#74A33D\"/><rect x=\"10\" y=\"43\" width=\"140\" height=\"16\" rx=\"2\" fill=\"#DDDBD2\"/><path d=\"M24 46l6 10H18z\" fill=\"#6F7378\"/><circle cx=\"44\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"50\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"56\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><path d=\"M76 49h8v-3l7 5-7 5v-3h-8z\" fill=\"#74A33D\"/><circle cx=\"114\" cy=\"51\" r=\"2\" fill=\"#74A33D\"/><circle cx=\"120\" cy=\"51\" r=\"2\" fill=\"#74A33D\"/><circle cx=\"126\" cy=\"51\" r=\"2\" fill=\"#74A33D\"/><rect x=\"10\" y=\"62\" width=\"140\" height=\"16\" rx=\"2\" fill=\"#DDDBD2\"/><path d=\"M24 65l6 10H18z\" fill=\"#6F7378\"/><circle cx=\"44\" cy=\"70\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"50\" cy=\"70\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"56\" cy=\"70\" r=\"2\" fill=\"#6F7378\"/><path d=\"M76 68h8v-3l7 5-7 5v-3h-8z\" fill=\"#74A33D\"/><circle cx=\"114\" cy=\"70\" r=\"2\" fill=\"#74A33D\"/><circle cx=\"120\" cy=\"70\" r=\"2\" fill=\"#74A33D\"/><circle cx=\"126\" cy=\"70\" r=\"2\" fill=\"#74A33D\"/>"
   },
   {
    "n": 52,
    "id": "ask-or-next-steps",
    "name": "Ask or next steps",
    "line": "The decision needed, who acts, by when",
    "keywords": "action items decision owner handoff",
    "layout": "A solid band at the top states the one decision needed. Under it, a list of four actions, each with an owner and a date aligned in columns.",
    "takeaway": "We need a yes today to start on time",
    "fields": [
     [
      "Decision needed",
      "Approve the CRM plan and budget"
     ],
     [
      "Actions with owner and date",
      "Sign the agreement, director, Feb 1; Export records, office lead, Feb 8"
     ]
    ],
    "icon": "<rect x=\"10\" y=\"7\" width=\"14\" height=\"1.5\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"10\" y=\"11\" width=\"34\" height=\"5\" rx=\"1\" fill=\"#6F7378\"/><rect x=\"47\" y=\"11\" width=\"28\" height=\"5\" rx=\"1\" fill=\"#74A33D\"/><rect x=\"10\" y=\"24\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#74A33D\"/><path d=\"M13 31l3 3 6-7\" fill=\"none\" stroke=\"#FFFBF2\" stroke-width=\"2\"/><rect x=\"32\" y=\"28\" width=\"56\" height=\"6\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"108\" cy=\"31\" r=\"7\" fill=\"#CFE0B8\"/><circle cx=\"128\" cy=\"31\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"31\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"140\" cy=\"31\" r=\"2\" fill=\"#6F7378\"/><rect x=\"10\" y=\"44\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#74A33D\"/><path d=\"M13 51l3 3 6-7\" fill=\"none\" stroke=\"#FFFBF2\" stroke-width=\"2\"/><rect x=\"32\" y=\"48\" width=\"44\" height=\"6\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"108\" cy=\"51\" r=\"7\" fill=\"#CFE0B8\"/><circle cx=\"128\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"140\" cy=\"51\" r=\"2\" fill=\"#6F7378\"/><rect x=\"10\" y=\"64\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#CFE0B8\"/><rect x=\"32\" y=\"68\" width=\"50\" height=\"6\" rx=\"1\" fill=\"#6F7378\"/><circle cx=\"108\" cy=\"71\" r=\"7\" fill=\"#CFE0B8\"/><circle cx=\"128\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"134\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/><circle cx=\"140\" cy=\"71\" r=\"2\" fill=\"#6F7378\"/>"
   },
   {
    "n": 53,
    "id": "thank-you",
    "name": "Thank you",
    "line": "Closes the deck, with contact details",
    "keywords": "end questions q&a contact",
    "layout": "A full-bleed solid color background. Thank you in very large type on the left, with contact details in one short row beneath it.",
    "takeaway": "",
    "fields": [
     [
      "Contact name and email",
      "Name, name@example.org"
     ],
     [
      "Other links",
      "Website; LinkedIn"
     ]
    ],
    "icon": "<rect x=\"0\" y=\"0\" width=\"160\" height=\"90\" rx=\"0\" fill=\"#74A33D\"/><rect x=\"12\" y=\"28\" width=\"16\" height=\"2\" rx=\"0\" fill=\"#FFFBF2\"/><rect x=\"12\" y=\"36\" width=\"44\" height=\"8\" rx=\"1\" fill=\"#CFE0B8\"/><rect x=\"60\" y=\"36\" width=\"30\" height=\"8\" rx=\"1\" fill=\"#FFFBF2\"/><circle cx=\"15\" cy=\"64\" r=\"3\" fill=\"#FFFBF2\"/><rect x=\"23\" y=\"62\" width=\"32\" height=\"4\" rx=\"1\" fill=\"#CFE0B8\"/><circle cx=\"75\" cy=\"64\" r=\"3\" fill=\"#FFFBF2\"/><rect x=\"83\" y=\"62\" width=\"32\" height=\"4\" rx=\"1\" fill=\"#CFE0B8\"/><circle cx=\"15\" cy=\"74\" r=\"3\" fill=\"#FFFBF2\"/><rect x=\"23\" y=\"72\" width=\"32\" height=\"4\" rx=\"1\" fill=\"#CFE0B8\"/><circle cx=\"75\" cy=\"74\" r=\"3\" fill=\"#FFFBF2\"/><rect x=\"83\" y=\"72\" width=\"32\" height=\"4\" rx=\"1\" fill=\"#CFE0B8\"/>"
   }
  ]
 }
];
