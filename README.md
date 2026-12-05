# 🎮 5×5 Tic-Tac-Toe Game

A simple, interactive, and responsive 5×5 Tic-Tac-Toe game built with **React.js** and **Vite**. This project is developed to practice React fundamentals while creating an enjoyable two-player gaming experience.

## 🌐 Live Demo

**Play the Game:** [5×5 Tic-Tac-Toe Game](https://jannatul-alia.github.io/Tic-Tac-Toe-Game/)

**GitHub Repository:** [Tic-Tac-Toe-Game](https://github.com/Jannatul-alia/Tic-Tac-Toe-Game)

## 📌 Project Overview

The 5×5 Tic-Tac-Toe Game is an extended version of the traditional 3×3 Tic-Tac-Toe game. It features a 5×5 board containing 25 squares where two players take turns placing their symbols (X and O).

The main objective is to match five identical symbols in a straight line to win the game.

## 🛠️ Technologies Used

- **HTML5** – Provides the basic application structure.
- **CSS3** – Handles styling, layout, colors, animations, and responsive design.
- **JavaScript (ES6+)** – Implements game logic and functionality.
- **React.js** – Builds interactive user interfaces.
- **Vite** – Provides a fast development environment and build tool.
- **Canvas Confetti** – Creates celebration animations when a player wins.

## ⚛️ React Concepts Used

This project helped me practice the following React concepts:

1. **Functional Components:** Built the application using React functional components.
2. **useState Hook:** Managed the game board, player turns, and game status.
3. **useEffect Hook:** Triggered the celebration animation when a player wins.
4. **Event Handling:** Used `onClick` to handle square selections and restart actions.
5. **Conditional Rendering:** Displayed messages based on the current game status.
6. **Lists and Keys:** Used `map()` to dynamically generate 25 game squares with unique keys.
7. **Array Methods:** Used methods such as `fill()`, `every()`, and `includes()` to manage game data.
8. **JSX:** Created and rendered the game interface using JSX.

## ✨ Main Features

- Interactive 5×5 game board with 25 squares.
- Two-player gameplay (X and O).
- Automatic player turn switching.
- Horizontal, vertical, and diagonal winning detection.
- Animated winning line highlighting.
- Different background colors for X and O.
- Confetti celebration when a player wins.
- Winner and draw messages.
- Restart button to start a new game.
- Responsive design for mobile and desktop devices.

## 🎯 Game Rules

- The game is played by two players: X and O.
- Player X always starts first.
- Players take turns selecting empty squares.
- Each square can only be selected once.
- A player must match five identical symbols in a straight line to win.

### 🏆 Winning Conditions

A player wins by matching five identical symbols in any of these directions:

1. **Horizontal:** Five symbols in the same row.
2. **Vertical:** Five symbols in the same column.
3. **Diagonal:** Five symbols in a diagonal line (both directions).

If all 25 squares are filled and neither player wins, the game ends in a draw.

## 🕹️ How to Play

1. Open the game using the Live Demo link.
2. Player X starts by clicking any empty square.
3. Player O takes the next turn.
4. Continue taking turns until a player matches five symbols in a straight line.
5. When a player wins, the winning combination is highlighted, and a confetti celebration appears.
6. If all squares are filled without a winner, a draw message is displayed.
7. Click the **Restart Game** button to start a new game.

## 🎉 Winning Celebration

When a player wins:

- A winner message appears.
- The five winning squares glow with an animation.
- An animated line highlights the winning combination.
- Colorful confetti appears to celebrate the victory.

## 🚀 How to Run the Project Locally

Follow these steps to run the project on your computer.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)

### Installation Steps

**Step 1: Clone the repository**

```bash
git clone https://github.com/Jannatul-alia/Tic-Tac-Toe-Game.git
```

**Step 2: Navigate to the project folder**

```bash
cd Tic-Tac-Toe-Game
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open the application**

Open the local URL displayed in your terminal (usually `http://localhost:5173/`) in your web browser.

## 📚 Learning Outcomes

Through this project, I gained practical experience with:

- React functional components and Hooks.
- State management using `useState`.
- Side effects using `useEffect`.
- JavaScript array methods and game logic.
- Event handling and conditional rendering.
- Dynamic rendering with JSX.
- CSS animations and responsive web design.
- Building and deploying a React application using Vite and GitHub Pages.

This project strengthened my understanding of React fundamentals and helped me gain hands-on experience in developing interactive web applications.

## 👩‍💻 Author

**Jannatul Alia**

Student | Computer Science & Technology (CST)

Chattogram Govt. Polytechnic Institute

**GitHub:** [Jannatul-alia](https://github.com/Jannatul-alia)

---

⭐ If you like this project, feel free to explore the repository and try the game!

**Thank you for checking out my 5×5 Tic-Tac-Toe Game!**
