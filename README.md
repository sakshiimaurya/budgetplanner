# Startup Budget Planner

A simple, single-page web app to estimate total startup costs. Built with plain HTML, CSS, and JavaScript. Runs locally with no backend.

## Features
- Clean, professional single-page layout
- Input fields for major expense categories
  - Office Rent
  - Equipment
  - Marketing
  - Salaries
  - Miscellaneous
- "Calculate Total" button dynamically sums all entered expenses
- Result displayed in a highlighted card
- Basic input validation (empty/invalid/negative values ignored)
- "Reset" button clears all inputs and result
- Modern styling with Inter font, centered layout, soft shadows, pastel palette
- Optional: Displays a random business tip each time you calculate

## Getting Started
1. Open the `startup-budget-planner/` directory.
2. Double-click `index.html` to open it in your web browser.
   - Alternatively, right-click and choose "Open With" your preferred browser.
3. Enter amounts for each category and click "Calculate Total".
4. Click "Reset" to clear the form.

No server or package installation required.

## Notes
- Currency formatting uses your browser locale when possible, defaulting to USD.
- Negative values are treated as 0.
