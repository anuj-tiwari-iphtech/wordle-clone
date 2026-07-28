# Wordle Clone
 
A React clone of Wordle — guess a 5-letter word in 6 tries. Built with component-based architecture (Board, Tile, Keyboard, GameResult, Message), a custom `useWordle` hook for game state, and pure functions for guess evaluation.
 
## Features
- 6 guess attempts, 5-letter words
- Color-coded feedback (green = correct spot, yellow = wrong spot, gray = not in word)
- On-screen and physical keyboard input
- Tile flip reveal animation on submit
- Restart / play again
- Responsive layout
## Tech Stack
- React (hooks, functional components)
- Tailwind CSS (with plain CSS fallback for animations)
## Getting Started
 
### Install dependencies
```bash
npm install
```
 
### Run the development server
```bash
npm run dev
```
 
## Project Structure
```
src/
├── logic/
│   ├── constant.js      
│   ├── gameLogic.js      
│   └── useWordle.js      
├── Components/
│   ├── Tile.jsx
│   ├── Board.jsx
│   ├── Keyboard.jsx
│   ├── Message.jsx
│   └── Gameresult.jsx
└── Wordle.jsx             
```
 