# 06. Manual user test: protocol and results

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.4 (the author's verdict on `NFR-02`; UT-02 withdrawn): the protocol, and section 8: what the author ran with Tester 1 on 2026-12-06. **The ten tasks of this protocol were not run as written; the result cells of sections 3 to 7 are empty** |
| Date | 2026-12-06 |
| Status | A user test was run by the author on 2026-12-06 about 21:35 on the public site, with seven points of his own (section 8; the full record is `docs/06-testing.md`, 2.5). This protocol was written the same evening and was not the script of that session. A cell of sections 3 to 7 is filled in only by the person who watched a test run with these tasks |
| Requirements | `NFR-02` (usability), `NFR-08` (compatibility), `NFR-10` (language quality); backlog `B-30` (this protocol and its results) and `B-19` (fixes for what it finds); assumption `AS-5` |
| Tool and model | Claude Code, Claude Fable 5.2 (a subagent wrote the first version; the author reviews it) |

## 1. Purpose

`NFR-02` in `docs/01-requirements.md` says: "In the manual test, Tester 1 completes every
task without help." A machine cannot show that. It needs a person who has not seen the
site before. This file is the script for that test and the place where its results are
written down.

**What it covers**

| Requirement | What the test shows |
|---|---|
| `NFR-02` Usability | Whether a new visitor finds the main things without help: the language, the pages, the language switch, the theme, the contact. |
| `NFR-08` Compatibility | Whether the site works on the tester's own phone and laptop, in the browsers they really use. The facts go into section 3. |
| `NFR-10` Language quality | Which words read strangely to a reader of Russian or Kazakh (question Q3 in section 5). |

**What it does not cover, because another file does**

- How the glass, the ink lines, the portrait and the page transitions look in each
  browser: `docs/evidence/manual/2026-12-05-cross-browser-checklist.md`.
- The review of the Russian and Kazakh texts, string by string (84 strings):
  `docs/evidence/manual/2026-12-06-translation-review-checklist.md`. A word that the
  tester stumbles over here is copied into the last table of that checklist.
- The three real messages through the contact form (`AC-18`). The author sends them
  himself (`docs/06-testing.md`, row N-02). **The tester sends no message.**
- Everything the automated tests cover (`docs/06-testing.md`, section 3).

**About the plan.** The plan in `docs/01-requirements.md` put this test on the evening of
5 December, with an iPhone and a Windows laptop (`AS-5`, still "Open"). It did not take
place then. The test needs the public site, so it runs after the upload and after
`npm run test:deployed` has passed.

## 2. Before the test

**Prepare**

1. The public address: <https://yergali-ussibaliyev.great-site.net>. Open it once
   yourself and see that the site is there.
2. Two devices of the tester, if possible: a phone and a laptop. The tester uses their
   own browser, as it is. Do not open the site for them.
3. A quiet 20 minutes, this file open on your own device, and a clock for the times.
4. On the tester's devices the site should be new: no page of it open, nothing saved.

**Say to the tester, before the first task**

- "This is a test of the website, not of you. If something is hard to find, the site is
  wrong, not you."
- "Please think aloud: say what you are looking for and what you expect to happen."
- "I will read ten small tasks. I will not help, unless you ask or get stuck. Say 'done'
  when you think a task is finished, or 'I give up'."

**Consent, in one sentence.** Read it aloud and go on only after a "yes": "I write down
what you do and say, without your name: in my notes you are 'Tester 1'; there is no
photo and no recording, and the notes are published with my coursework."

The repository is public. So write no name, no account and nothing else that identifies
the tester into this file.

**Rules for the observer**

- Read each task word for word. Do not name the menu item or the button that solves it.
- Wait. Give a hint only when the tester asks for one or has been stuck for about a
  minute. Write the hint down.
- "Done without help" has three values:
  **yes** (no hint), **with a hint** (the observer said something that helped),
  **no** (the tester gave up, or the observer had to show the way).
- Write what you saw, not what you think the tester meant.

## 3. Facts about the session

To be filled in by the observer. An empty cell means: not recorded.

| Fact | Phone | Laptop |
|---|---|---|
| Date and time of the session | | |
| Device (kind and system, for example "iPhone, iOS …" or "laptop, Windows …") | | |
| Browser and its version | | |
| Width of the window, roughly (laptop only) | – | |
| Language the tester chose on the first page | | |
| Was one language marked "Suggested for you"? Which? | | |
| Native language of the tester (optional) | | |
| Has the tester seen the site before? | | |
| Observer | | |

## 4. Tasks

Tasks 1 to 7 are done on the phone, tasks 8 to 10 on the laptop. If there is only one
device, do all ten on it and write that into section 3. Task 10 needs a keyboard.

### 4.1 The script

"Success" is for the observer and is not read aloud.

| # | Device | Read this to the tester | Success | Requirements |
|---|---|---|---|---|
| 1 | Phone | "Open this address. You want to read the site in the language you like best. Go on until you are on the first real page." | The tester chooses one of the three languages on the first page and arrives on the home page in that language. | `FR-01`, `AC-01`, `NFR-02` |
| 2 | Phone | "Find out which university subjects he has already completed. Name one, and tell me what he says he learned in it." | The tester reaches the Education page and names one of the six completed subjects with something from its description. | `FR-06`, `FR-11`, `AC-12`, `AC-21`, `NFR-02` |
| 3 | Phone | "He has built some things together with other people. Find one. What was his part in it, and which technologies were used?" | The tester reaches the Projects page and reads out the role and the technologies of one team project. | `FR-07`, `AC-14`, `NFR-02` |
| 4 | Phone | "Stay where you are. Now read this same page in one of the other two languages." | The tester uses the language switch and arrives on the same page in the other language, not on the home page. | `FR-03`, `AC-03`, `AC-04`, `NFR-02` |
| 5 | Phone | "The page is too bright for you (or too dark). Change how the site looks, without touching the settings of your phone. Then go to another page." | The tester finds the theme button and changes the theme. The next page keeps the choice. | `FR-14`, `AC-30`, `AC-35` |
| 6 | Phone | "You want to get in touch with him. Find out which ways there are. Then type only your first name into the form, leave the rest empty, and press the button of the form. Tell me what the page says now." | The tester reaches the Contact page, names the three links and the form, and understands from the messages in their language what is missing. **Nothing is sent** (a form with empty fields is not sent, `AC-17`). | `FR-09`, `FR-10`, `AC-16`, `AC-17`, `NFR-02`, `NFR-10` |
| 7 | Phone | "Before you would really write to him: find out who receives what you type, and how long it is kept." | The tester finds the privacy statement on the Contact page and says, in their own words, that the message goes through a form service to him and is deleted after his reply, at the latest after 90 days. | `FR-09`, `AC-16`, `NFR-04` |
| 8 | Laptop | (The observer types an address of the site with a mistake in it, for example the chosen language folder followed by a word that is no page.) "A friend sent you this link. Find your way back into the site." | The tester reads the "page not found" page in the language of the address and uses its link to the home page. | `FR-13`, `AC-26`, `NFR-09` |
| 9 | Laptop | "When was this website last changed?" | The tester finds the date of the last update at the end of a page and reads it out. | `FR-18`, `AC-33`, `AC-42` |
| 10 | Laptop | "Please put the mouse aside. With the keyboard only, go to the page where you can write to him, and put the cursor into the first field of the form." | The tester reaches the Contact page and the name field with the keyboard alone. At every step it is visible where the focus is. | `FR-11`, `AC-22`, `NFR-02`, `NFR-08` |

Notes for the observer:

- Task 6: stay beside the tester. If the tester fills in all three fields, stop them
  before they press the button. A complete form would send a real message.
- Task 6 and 7: if the tester follows one of the three links or the link to the privacy
  policy of the form service, they leave the site. Whether they find the way back is
  worth a line in the notes.
- Task 8: note which address you typed.

### 4.2 Results

One row per task. "Time" is from the end of reading the task to "done" or "I give up".

| # | Done without help (yes / with a hint / no) | Time | What the tester did and said (and the hint, if one was given) |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | | | |

### 4.3 What the observer noticed on the devices (`NFR-08`)

Not a task. Write down anything that looked broken, cut off, overlapping or slow on the
tester's device, with the page and the task during which it showed.

| Device | Page | What was seen |
|---|---|---|
| | | |
| | | |
| | | |

## 5. After the tasks

Ask the questions as they stand and write the answers in the tester's words, shortened.

| # | Question | Answer |
|---|---|---|
| Q1 | "What was unclear, or harder to find than you expected?" | |
| Q2 | "What did you look for and not find? What is missing on the site?" | |
| Q3 | "Was there a word or a sentence that read strangely or wrong in Russian or Kazakh? Show it to me." (Write the page and the words.) | |
| Q4 | "Was there anything that annoyed you: movement, colours, size of the text, speed?" | |
| Q5 | "How easy was it to find what I asked for? From 1 (very hard) to 5 (very easy)." | \_\_ of 5 |
| Q6 | "Is there anything else you want to say about the site?" | |

## 6. Defects found

A defect is something on the site that made a task fail, needed a hint, or was named in
section 4.3 or section 5. One row each. The table is empty until the test has run.

Severity: **high** = a task could not be finished; **medium** = a task needed a hint or
a long detour; **low** = it was noticed, but it stopped nobody (a word, a detail of the
look).

Decision: "fix now", "fix in Iteration 2" (backlog `B-19`), or "accept as a limitation"
(then it becomes a row in `docs/08-launch.md`, section 2). The author decides.

| ID | Task or question | What happened | Severity | Decision | Fixed in commit |
|---|---|---|---|---|---|
| UT-01 | | | | | |
| UT-02 | | | | | |
| UT-03 | | | | | |
| UT-04 | | | | | |
| UT-05 | | | | | |

## 7. Result against `NFR-02`

To be filled in by the author after the test.

- Tasks done without help: \_\_ of \_\_.
- Tasks done with a hint: \_\_. Tasks not done: \_\_.
- `NFR-02`, "Tester 1 completes every task without help": \_\_ (met / not met).
- Number of defects found: \_\_ (high \_\_, medium \_\_, low \_\_).

What happens with the defects:

1. Each one gets a row in section 6 and the author's decision.
2. Fixes belong to backlog item `B-19` ("Fixes for the defects found in the user test",
   Iteration 2). A fix names its ID (`UT-01` …) in the commit message, and the commit
   goes into the last column of section 6.
3. A wording problem in Russian or Kazakh is also written into the last table of
   `docs/evidence/manual/2026-12-06-translation-review-checklist.md`.
4. After the test, row N-06 of `docs/06-testing.md` (section 5) is updated to point to
   this file and to say what the result was.
5. If the test is run a second time after fixes, the second run gets its own copy of
   sections 3 to 7 below this one, with its date. The first results are not overwritten.

## 8. What was run on 2026-12-06 (user test round 2)

The author ran a shorter test of his own with Tester 1 on the public site, on an
iPhone X with Safari and on a Windows laptop with Chrome, and reported it in the
session. The record, in his words, is in `docs/06-testing.md`, section 2.5. This table
only says which tasks of this protocol his seven points touch, so that nobody reads the
empty cells above as "passed" or as "failed".

| Point of the author | Nearest task here | Difference |
|---|---|---|
| 1. First impression | none | A question, not a task |
| 2. Find the previous school | 2 | The same page (Education), another thing to find |
| 3. Switch to Kazakh and open Projects | 3 and 4 | The language was named to the tester; the role and the technologies of a project were not asked for |
| 4. Dark mode | 5 | Whether the next page kept the theme was not reported |
| 5. The photo and its lens | none | Not in this protocol. Finding UT-01 |
| 6. Contact form: an invalid email address, then a real message | 6 | This protocol sends nothing; the author's point sent a real message, which failed (`DEF-12`) |
| 7. Anything confusing, broken or slow | Q1 and Q4 | |
| not run | 1, 7, 8, 9, 10 | The first page as a task, the privacy statement, "page not found", the date, the keyboard alone |

Findings: `DEF-12` and UT-01, with what was done, in `docs/06-testing.md`, 2.5. (UT-02
was withdrawn there: it was an interpretation by Claude Code, not a finding.) The
author's decisions (his statement of 2026-12-06, about 22:43): UT-01 is accepted as a limitation (L-05 in
`docs/08-launch.md`); Tester 1 needed no hint on any point; `NFR-02` is met.
