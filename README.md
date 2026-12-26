# Tip Calculator

**Live Demo: https://aungKphyo.github.io/Tip-Calculator/**

A simple tip calculator built with HTML, CSS and JavaScript.

Enter the bill amount and a tip percentage, press **CALCULATE**, and it shows the total to pay.

## How it works

```
total = bill + bill × (tip % / 100)
```

For example, a $50 bill with a 10% tip → $55 total.

## Features

- Bill amount and tip percentage inputs
- One-click calculation with an inline JavaScript `calculate()` function
- Total shown instantly on the page — no reload, no server

## Tech Stack

- **HTML / CSS / JavaScript** — no framework, custom `style.css`, JavaScript inline in `index.html`

## Project Structure

```text
Tip-Calculator/
├── index.html
└── style.css
```

## Run Locally

Just open `index.html` in a browser — no build step, no server needed.

```bash
git clone https://github.com/aungKphyo/Tip-Calculator.git
cd Tip-Calculator
# open index.html
```

## Author

**Aung Khant Phyo** — Computer Science applicant, Fall 2027

- Portfolio: https://aungKphyo.github.io
- GitHub: https://github.com/aungKphyo
