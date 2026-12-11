# 🎬 React Quick Form

A movie preference survey form built with React, Vite and Tailwind CSS.

## Features
- Name and email fields with validation
- Choose one favorite movie from a list
- Optional comment
- Summary page after submitting
- Reset and start a new survey

## Tech Stack
React · Vite · Tailwind CSS · lucide-react

## Project Structure
```
src/
  constants/movies.js        movie list data
  utils/validation.js        form validation (no React)
  components/
    TextField.jsx            label + input/textarea + error
    Button.jsx               primary / secondary button with optional icon
    MovieList.jsx            radio list rendered from movies
    SurveyCard.jsx           card layout with header
    SurveyForm.jsx           form layout (no state)
    SurveySummary.jsx        submitted data summary
  App.jsx                    state and event handlers
```

## Getting Started
```
npm install
npm run dev
```
