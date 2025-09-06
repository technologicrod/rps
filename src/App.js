import './App.css';
import React, { useState } from 'react';

function App() {
  const [player, setPlayer] = useState("");
  const [bot, setBot] = useState("");
  const [winner, setWinner] = useState("");
  const [pscore, setPscore] = useState(0);
  const [bscore, setBscore] = useState(0);
  const [round, setRound] = useState(1);

  const hands = ["rock", "paper", "scissors"];

  const handleClick = (choice) => {
    if (round > 5) return;

    setPlayer(choice);

    const botChoice = hands[Math.floor(Math.random() * 3)];
    setBot(botChoice);

    let result = "";
    if (choice === botChoice) {
      result = "Draw";
    } else if (
      (choice === "rock" && botChoice === "scissors") ||
      (choice === "paper" && botChoice === "rock") ||
      (choice === "scissors" && botChoice === "paper")
    ) {
      result = "Player Wins!";
      setPscore((prev) => prev + 1);
    } else {
      result = "Bot Wins!";
      setBscore((prev) => prev + 1);
    }
    setWinner(result);

    setRound((prev) => prev + 1);
  };

  const restartGame = () => {
    setPlayer("");
    setBot("");
    setWinner("");
    setPscore(0);
    setBscore(0);
    setRound(1);
  };

  const finalMessage = () => {
    if (pscore > bscore) return "Congrats! You Won!";
    if (pscore < bscore) return "Game Over! You Lost.";
    return "Draw. No Winner.";
  };

  const isGameOver = round > 5;

  return (
    <div className="App">
      <header className="App-header">
        <div className="scoreboard">
          Player Score: {pscore} <br />
          Bot Score: {bscore} <br />
          {!isGameOver && <>Round: {round}</>}
        </div>
        
        {!isGameOver ? (
          <div>
            <h1>Select your hand</h1>
            <div className="hand-selection">
              <img
                src={require("./assets/handrock.jpg")}
                alt="Rock"
                onClick={() => handleClick("rock")}
              />
              <img
                src={require("./assets/handpaper.jpg")}
                alt="Paper"
                onClick={() => handleClick("paper")}
              />
              <img
                src={require("./assets/handscissors.jpg")}
                alt="Scissors"
                onClick={() => handleClick("scissors")}
              />
            </div>
          </div>
        ) : (
          <div>
            <h2>{finalMessage()}</h2>
            <button className="btn btn-outline-info" onClick={restartGame}>
              Restart Game
            </button>
          </div>
        )}

        {player && bot && (
          <div>
            <p>
              Player chose: <strong>{player.charAt(0).toUpperCase() + player.slice(1)}</strong>
            </p>
            <p>
              Bot chose: <strong>{bot.charAt(0).toUpperCase() + bot.slice(1)}</strong>
            </p>
            <h3>{winner.charAt(0).toUpperCase() + winner.slice(1)}</h3>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
