import React, { useState } from "react";

function App() {
  const [player, setPlayer] = useState([]);
  const [dealer, setDealer] = useState([]);
  const [playerScore, setPlayerScore] = useState(0);
  const [dealerScore, setDealerScore] = useState("??");
  const [winner, setWinner] = useState(null);

  const callApi = async (endpoint) => {
    const res = await fetch(`http://127.0.0.1:5000/${endpoint}`, {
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

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Blackjack</h1>
      <button onClick={startGame}>Start Game</button>
      <button onClick={hit} disabled={winner}>Hit</button>
      <button onClick={stand} disabled={winner}>Stand</button>

      <h2>Dealer's Hand ({dealerScore})</h2>
      <p>{dealer.join(", ")}</p>

      <h2>Your Hand ({playerScore})</h2>
      <p>{player.join(", ")}</p>

      {winner && <h2>{winner}</h2>}
    </div>
  );
}

export default App;
