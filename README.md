# Lab 4 – JavaScript Console Quiz Game

## Description
A console-based quiz game written in plain JavaScript (no HTML or DOM). It asks 6 questions using `prompt()`, gives feedback with `alert()`, tracks the score and shows the final result.

## Concepts used
- Array of objects (`quizQuestions`) storing question, answer and hint
- `runQuiz()` function holding the quiz logic
- `for` loop to ask each question
- `toLowerCase()` and `trim()` to normalize input
- `if / else` for checking answers
- `score` variable for tracking performance

## Extra improvements
- Hints shown for wrong answers
- Score-based messages (perfect / good / keep practicing)
- High score saved with `localStorage`
- Restart option after the quiz ends
- Cancel handling if the user closes a prompt

## How to run
1. Open any browser (Chrome / Edge / Firefox).
2. Press **F12** and open the **Console** tab.
3. Copy the entire contents of `quiz.js`, paste it into the console and press **Enter**.
4. Answer each prompt and read the feedback. Final score appears at the end.

> Tip: if the browser blocks pasting, type `allow pasting` and press Enter first.
