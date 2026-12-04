# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# 🎮 5×5 Tic-Tac-Toe Game

A simple and interactive Tic-Tac-Toe game built with **React.js** and **Vite**. This project is designed to practice React fundamentals while creating a fun two-player game.

## 📌 Project Overview

The 5×5 Tic-Tac-Toe Game is an extended version of the traditional 3×3 Tic-Tac-Toe game. It provides a 5×5 game board containing 25 squares where two players take turns placing their symbols (X and O).

The main objective is to match five identical symbols in a straight line to win the game.

## 🛠️ Technologies Used

- **HTML5** – Basic application structure.
- **CSS3** – Styling, layout, colors, animations, and responsive design.
- **JavaScript (ES6+)** – Game logic and functionality.
- **React.js** – Building interactive user interfaces.
- **Vite** – React project setup and development server.
- **Canvas Confetti** – Celebration animation when a player wins.

## ⚛️ React Concepts Used

This project helped me practice the following React concepts:

1. **Functional Components:** Used React functional components to build the application.
2. **useState Hook:** Managed the game board and player turns.
3. **useEffect Hook:** Triggered the celebration animation when a player wins.
4. **Event Handling:** Used `onClick` to handle square clicks and restart actions.
5. **Conditional Rendering:** Displayed different messages depending on the game status.
6. **Lists and Keys:** Used `map()` to generate the 25 game squares dynamically with unique keys.
7. **Array Methods:** Used array operations such as `fill()`, `every()`, and `includes()` to manage game data.
8. **Component Rendering:** Used JSX to describe and render the game interface.

## ✨ Main Features

- 5×5 interactive game board with 25 squares.
- Two-player gameplay (X and O).
- Automatic player turn switching.
- Horizontal, vertical, and diagonal winning detection.
- Animated winning line highlighting.
- Different background colors for X and O.
- Confetti celebration when a player wins.
- Winner and draw messages.
- Restart button to start a new game.
- Responsive layout for mobile and desktop screens.

## 🎯 Game Rules

- The game is played by two players: X and O.
- Player X always starts first.
- Players take turns selecting empty squares.
- Each square can only be selected once.
- A player must match five identical symbols in a straight line to win.

### 🏆 Winning Conditions

A player wins by matching five identical symbols in any of these three directions:

1. **Horizontal:** Five symbols in the same row.
2. **Vertical:** Five symbols in the same column.
3. **Diagonal:** Five symbols in a diagonal line (both directions).

If all 25 squares are filled and neither player wins, the game ends in a draw.

## 🕹️ How to Play

1. Open the game in a web browser.
2. Player X starts the game by clicking any empty square.
3. Player O takes the next turn.
4. Continue taking turns until a player matches five symbols in a straight line.
5. When a player wins, the winning line is highlighted with an animation, and a confetti celebration appears.
6. If all squares are filled without a winner, a draw message is displayed.
7. Click the **Restart Game** button to play again.

## 🎉 Winning Celebration

When a player wins:

- A winner message appears.
- The five winning squares glow with an animation.
- An animated line highlights the winning combination.
- Colorful confetti appears on the screen to celebrate the victory.

## 🚀 How to Run the Project Locally

Follow these steps to run the project on your computer.

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Open the project folder**

```bash
cd tic-tac-toe-5x5
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Install Canvas Confetti**

```bash
npm install canvas-confetti
```

**Step 5: Start the development server**

```bash
npm run dev
```

Open the local URL shown in the terminal to play the game.

## 📚 Learning Outcomes

Through this project, I practiced React fundamentals, JavaScript array operations, event handling, state management, conditional rendering, and CSS animations.

It also helped me understand how to build an interactive web application using React.

## 👩‍💻 Author

**Jannatul Alia**

Student | Computer Science & Technology (CST)

Chattogram Govt. Polytechnic Institute

---

⭐ Thank you for checking out my 5×5 Tic-Tac-Toe Game!