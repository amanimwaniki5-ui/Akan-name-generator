# Akan Name Generator

## Overview
The Akan Name Generator is a simple web application that assigns a traditional Akan name based on a person’s **date of birth** and **gender**. Akan names originate from Ghanaian culture, where children are named according to the day of the week they were born.

This project demonstrates:
- Collecting user input with HTML forms.
- Validating input using JavaScript.
- Using JavaScript’s `Date` object to calculate the day of the week.
- Mapping the weekday and gender to an Akan name.

---

## Features
- Input fields for **birthdate** and **gender**.
- Validation to ensure:
  - A valid date is entered.
  - Gender is selected.
- Automatic calculation of the day of the week.
- Display of the corresponding Akan name.

---

## Technologies Used
- **HTML**: Structure of the form and page.
- **CSS**: Styling (optional).
- **JavaScript**: Input validation, date calculation, and name generation.

---

##  Project Structure
akan-name-generator/
│
├── index.html        # Main HTML form
├── style.css         # Optional styling
└── script.js         # JavaScript logic

---

##  How to Use
1. Open `index.html` in a browser.
2. Enter your **birthdate**.
3. Select your **gender** from the dropdown.
4. Click **Submit**.
5. Your Akan name will be displayed on the page.

---

## Akan Names Reference
| Day of Week | Male Name | Female Name |
|-------------|-----------|-------------|
| Sunday      | Kwasi     | Akosua      |
| Monday      | Kwadwo    | Adwoa       |
| Tuesday     | Kwabena   | Abenaa      |
| Wednesday   | Kwaku     | Akua        |
| Thursday    | Yaw       | Yaa         |
| Friday      | Kofi      | Afua        |
| Saturday    | Kwame     | Ama         |

---

## Validation Rules
- **Birthdate** must be a valid calendar date.
- **Gender** must be selected (male or female).
- If any rule fails, an error message is shown.

---

MIT License Copyright (c) [2026] [The Akan Name generator]
## Design of the website
https://excalidraw.com/#json=FkN0OYiXXS2BYhgMj_tAe,a6f0jjjIUyrVBqKFaeWjvw