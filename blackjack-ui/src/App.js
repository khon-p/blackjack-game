import React, { useState } from "react";
import "./App.css";
import * as deck from "@letele/playing-cards";

function App() {
  const [player, setPlayer] = useState([]);
  const [dealer, setDealer] = useState([]);
  const [playerScore, setPlayerScore] = useState(0);
  const [dealerScore, setDealerScore] = useState("??");
  const [winner, setWinner] = useState(null);

  const API_URL =
  process.env.REACT_APP_API_URL || "http://127.0.0.1:5000";

  const callApi = async (endpoint) => {
  const res = await fetch(`${API_URL}/${endpoint}`, {
    method: "POST",
  });

  return res.json();
};

  const startGame = async () => {
    const data = await callApi("start");
    setPlayer(data.player);
    setDealer(data.dealer);
    setPlayerScore(data.player_score);
    setDealerScore(data.dealer_score);
    setWinner(null);
  };

  const hit = async () => {
    const data = await callApi("hit");
    setPlayer(data.player);
    setDealer(data.dealer);
    setPlayerScore(data.player_score);
    setDealerScore(data.dealer_score);
    setWinner(data.winner);
  };

  const stand = async () => {
    const data = await callApi("stand");
    setPlayer(data.player);
    setDealer(data.dealer);
    setPlayerScore(data.player_score);
    setDealerScore(data.dealer_score);
    setWinner(data.winner);
  };

  const renderCard = (card, index) => {
  if (card === "Hidden") {
    const CardBack = deck.B1;

    return (
      <div className="card-image" key={index}>
        <CardBack />
      </div>
    );
  }

  const [rank, suit] = card.split(" of ");

  const suitLetters = {
    Hearts: "H",
    Diamonds: "D",
    Clubs: "C",
    Spades: "S",
  };

  const rankLetters = {
    A: "a",
    J: "j",
    Q: "q",
    K: "k",
  };

  const cardName = suitLetters[suit] + (rankLetters[rank] || rank);

  const CardPicture = deck[cardName];

  if (!CardPicture) {
    return (
      <div className="card" key={index}>
        {card}
      </div>
    );
  }

  return (
    <div className="card-image" key={index}>
      <CardPicture />
    </div>
  );
};
 return (
  <div className="game">
    <div className="table">
      <h1 className="title">🃏 Blackjack</h1>

      <div className="buttons">
        <button onClick={startGame}>Start Game</button>
        <button onClick={hit} disabled={winner}>Hit</button>
        <button onClick={stand} disabled={winner}>Stand</button>
      </div>

      <div className="hand">
        <h2>Dealer's Hand</h2>
        <div className="score">Score: {dealerScore}</div>

        <div className="cards">
          {dealer.map(renderCard)}
        </div>
      </div>

      <div className="hand">
        <h2>Your Hand</h2>
        <div className="score">Score: {playerScore}</div>

        <div className="cards">
          {player.map(renderCard)}
        </div>
      </div>

      {winner && <div className="message">{winner}</div>}
    </div>
  </div>
);
}

export default App;
