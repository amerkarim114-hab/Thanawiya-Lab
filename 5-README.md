# Thanawiya Lab

Exam practice for the Egyptian Thanaweya Amma science track: multiple-choice
questions in physics and chemistry, each one with a worked solution that shows
the formula, the substitution and the final step.

Built by **Amer Karim** with HTML, CSS and JavaScript. No frameworks, no build
step, no accounts.

## What it does

- 40 questions across physics and chemistry, written to the secondary-school syllabus
- Filter by subject and by topic before starting a session
- Two modes: practice (each answer is marked as you go) and exam (marked at the end, with a clock)
- Session lengths of 10, 20 or the whole pool, in shuffled order
- Every question carries a three-step solution, so a wrong answer shows what to fix
- Results screen with a score, a breakdown by topic and a review of every question
- A "show only the ones I missed" filter on the review
- Keyboard play: 1–4 to pick an answer, Enter to check and to move on
- Your best score per subject and mode is kept in your own browser with localStorage

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: hero, setup panel, quiz card, results, topic list |
| `styles.css` | All styling, light paper theme, responsive down to phone width |
| `app.js` | Session state, question flow, marking, timer, results and review |
| `data.js` | The question bank: text, options, marked answer and solution steps |

## Topics covered

**Physics:** kinematics, Newton's laws, work, energy and power, momentum,
circular motion, electricity, waves, light, pressure.

**Chemistry:** moles, stoichiometry, solutions, gases, percentage composition,
acids and bases, atomic structure, periodicity, bonding, redox, equations,
organic chemistry, thermochemistry, rates, electrochemistry.

## Running it locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Licence

The code and the question bank are by Amer Karim. Use it to study; ask before
republishing the bank.
