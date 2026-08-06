# ♠️ Blackjack Game

A full-stack Blackjack web application built with **React** and **Flask**. Players can start a new game, hit, stand, and play against a computer dealer using standard Blackjack rules.

## 🎮 Live Demo

**Play the game here:**  
👉 https://blackjack-game-seven-smoky.vercel.app

---

## ✨ Features

- 🎮 Play Blackjack against the dealer
- ♠️ Randomly shuffled 52-card deck
- 🃏 Hit and Stand actions
- 🧮 Automatic score calculation
- ✅ Ace value adjustment (11 → 1 when necessary)
- 🏆 Automatic winner detection
- 🔄 Start a new game anytime
- 🌐 React frontend communicating with a Flask backend using a REST API

---

## 🛠️ Technologies Used

### Frontend
- React
- JavaScript
- HTML5
- CSS3

### Backend
- Python
- Flask
- Flask-CORS

### Deployment
- Vercel (Frontend)
- Render (Backend)

---

## 📁 Project Structure

```text
blackjack-game/
│
├── backend/
│   ├── app.py
│   └── blackjack.py
│
├── blackjack-ui/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── requirements.txt
└── README.md
```

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/khon-p/blackjack-game.git
cd blackjack-game
```

### 2. Create a Python virtual environment

```bash
python -m venv .venv
```

Activate it (Windows):

```powershell
.\.venv\Scripts\Activate.ps1
```

### 3. Install backend dependencies

```bash
pip install -r requirements.txt
```

### 4. Install frontend dependencies

```bash
cd blackjack-ui
npm install
```

---

## ▶️ Running the Application

### Start the Flask backend

```bash
cd backend
python app.py
```

Runs on:

```
http://127.0.0.1:5000
```

### Start the React frontend

Open a second terminal:

```bash
cd blackjack-ui
npm start
```

Runs on:

```
http://localhost:3000
```

---

## ⚙️ How It Works

The React frontend communicates with the Flask backend using the Fetch API.

```
Player clicks "Hit"
        ↓
React sends POST request
        ↓
Flask processes the request
        ↓
Game logic updates
        ↓
JSON response returned
        ↓
React updates the UI
```

---

## 🚧 Future Improvements

- 🃏 Playing card images
- 🎨 Improved casino-style UI
- 🎞️ Card dealing animations
- 🔊 Sound effects
- 💰 Betting system
- 🔄 Multiple rounds
- 📊 Player statistics
- 📱 Responsive mobile design

---

## 📚 What I Learned

This project helped me learn:

- Building REST APIs with Flask
- Creating React components
- Frontend and backend communication
- State management
- Game logic implementation
- JSON data exchange
- Git and GitHub workflow
- Deploying full-stack applications with Render and Vercel

---

## 📄 License

This project is intended for educational and portfolio purposes.
