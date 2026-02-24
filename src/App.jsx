import { useState, useEffect } from "react";
import { images } from "./assets/assets.js";
import {
  IconEasy,
  IconEspecial,
  IconHard,
  IconEspecialHard,
} from "./assets/icons.jsx";
import "./App.css";
const cards = [
  { isFlipped: false, isMatched: false, name: "card1", image: images.card1 },
  { isFlipped: false, isMatched: false, name: "card2", image: images.card2 },
  { isFlipped: false, isMatched: false, name: "card3", image: images.card3 },
  { isFlipped: false, isMatched: false, name: "card4", image: images.card4 },
  { isFlipped: false, isMatched: false, name: "card5", image: images.card5 },
  { isFlipped: false, isMatched: false, name: "card6", image: images.card6 },
  { isFlipped: false, isMatched: false, name: "card7", image: images.card7 },
  { isFlipped: false, isMatched: false, name: "card8", image: images.card8 },
  { isFlipped: false, isMatched: false, name: "card9", image: images.card9 },
  { isFlipped: false, isMatched: false, name: "card10", image: images.card10 },
  { isFlipped: false, isMatched: false, name: "card11", image: images.card11 },
  { isFlipped: false, isMatched: false, name: "card12", image: images.card12 },
];
const description = {
  easy: "Modo Facil: 8 parejas y sin límite de tiempo para practicar.",
  hard: "Modo Difícil: 12 parejas y cronómetro con bonificación de +5s por match.",
  especial: "Próximamente: Las cartas cambian de lugar cuando fallas.",
  especialHard: "Próximamente: El reto definitivo para expertos.",
};
function App() {
  const [gameMode, setGameMode] = useState("easy");
  const [showPaused, setShowPaused] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gamescore, setGamescore] = useState(0);
  const [gamewinmodal, setGameWinmodal] = useState(false);
  const [gamelostmodal, setGameLostmodal] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [dashboard, setDashboard] = useState([]);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [hovertext, setHoverText] = useState("");
  const [timer, setTimer] = useState(12);
  const [bonusTime, setBonusTime] = useState(false);

  const selectgame = (modo) => {
    const numberpar = modo === "easy" ? 8 : 12;
    const cartselect = cards.slice(0, numberpar);
    const newcards = [...cartselect, ...cartselect]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }));
    setTimer(12);
    setBonusTime(false);
    setDashboard(newcards);
    setGamescore(0);
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
    setGameMode(modo);
    setGameStarted(true);
    setGameWinmodal(false);
    setShowPaused(false);
  };
  const manejarClick = (card) => {
    if (disabled || card.isFlipped || card.isMatched) return;
    const updatedashboard = dashboard.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true };
      }
      return c;
    });
    setDashboard(updatedashboard);
    if (choiceOne === null) {
      setChoiceOne(card);
    } else if (choiceTwo === null && card !== choiceOne) {
      setChoiceTwo(card);
      setDisabled(true);
    }
  };

  const comparecards = () => {
    setGamescore((prevScore) => prevScore + 1);
    if (choiceOne.image === choiceTwo.image) {
      setDashboard((prevDashboard) => {
        return prevDashboard.map((c) => {
          if (c.image === choiceOne.image) {
            return { ...c, isMatched: true };
          }
          return c;
        });
      });
      setTimer((prev) => (gameMode === "hard" ? prev + 5 : prev));
      setBonusTime(true);
      setTimeout(() => setBonusTime(false), 600);
      resetTurn();
    } else {
      setTimeout(() => {
        setDashboard((prevDashboard) => {
          return prevDashboard.map((c) => {
            if (c.id === choiceOne.id || c.id === choiceTwo.id) {
              return { ...c, isFlipped: false };
            }
            return c;
          });
        });
        resetTurn();
      }, 1000);
    }
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      comparecards();
    }
  }, [choiceOne, choiceTwo]);
  useEffect(() => {
    if (dashboard.length > 0 && dashboard.every((card) => card.isMatched)) {
      setFinalScore(gamescore);
      setGameWinmodal(true);
    }
  }, [dashboard]);
  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
  };

  useEffect(() => {
    let interval = null;
    if (gameStarted && !gamewinmodal && !showPaused && !gamelostmodal) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            if (gameMode === "hard") {
              setGameLostmodal(true);
              setDisabled(true);
              return 0;
            }
            return 10;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameStarted, gamewinmodal, showPaused, gamelostmodal, gameMode]);

  return (
    <>
      <div className="app-main-game">
        {!gameStarted ? (
          <div className="game-menu">
            <div className="game-selector">
              <h1>Memorama</h1>
              <h2>Selecciona el modo de juego</h2>
              <button
                className="simple-game"
                onClick={() => selectgame("easy")}
                onMouseEnter={() => setHoverText(description.easy)}
                onMouseLeave={() => setHoverText("")}
              >
                <IconEasy size={100} color="#535bf2" />
                Juego Facil
              </button>
              <button
                className="hard-game"
                onClick={() => selectgame("hard")}
                onMouseEnter={() => setHoverText(description.hard)}
                onMouseLeave={() => setHoverText("")}
              >
                <IconHard size={100} color="#535bf2" />
                Juego difícil
              </button>
              {/*
              <button className='especial-mode'>
                <IconEspecial size={100} color='#535bf2' />
                Modo especial
              </button>
              <button className='especial-hard-mode' >
                <IconEspecialHard size={100} color='#535bf2' />
                Modo especial
              </button>
                          <button className='start' onClick={() => setGameStarted(true)}> Empezar </button>
                          */}
            </div>
          </div>
        ) : (
          <div className="app-container">
            <div className="settings-menu">
              <button
                className="pause-button"
                onClick={() => setShowPaused(!showPaused)}
              >
                <svg width="32" height="32">
                  <use href="/public/items.svg#settings" />
                </svg>
              </button>
              {showPaused && (
                <div className="pause-menu">
                  <h2>Menu</h2>
                  <button
                    className="menu-item"
                    onClick={() => setGameStarted(false)}
                  >
                    Regresar al Menú Principal
                  </button>
                  <button
                    className="menu-item"
                    onClick={() => selectgame(gameMode)}
                  >
                    Reiniciar partida
                  </button>
                </div>
              )}
            </div>
            <h1>Memorama unico</h1>
            <div
              className={`game-board ${gameMode === "hard" ? "grid-hard" : "grid-easy"}`}
            >
              {dashboard.map((card, index) => (
                <div
                  key={index}
                  className="card"
                  onClick={() => manejarClick(card)}
                >
                  {card.isFlipped || card.isMatched ? (
                    <img src={card.image} alt={card.name} />
                  ) : (
                    <div className="card-back">
                      <span>?</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="score-timer">
              <span className="score">Intentos: {gamescore}</span>
              {gameMode === "hard" && (
                <div className={`timer-display 
  ${timer <= 3 ? "low-time" : ""} 
  ${bonusTime ? "bonus-time" : ""}`}
                >
                  Tiempo: <strong>{timer}s</strong>
                </div>
              )}
            </div>
          </div>
        )}
        <div className="footer">
          <p>Desarrollado por im_markdev</p>
          <div className="mode-description-container">
            {hovertext && <p className="mode-description-text">{hovertext}</p>}
          </div>
        </div>
      </div>
      {gamewinmodal && (
        <div className="win-modal">
          <div className="win-content">
            <span className="win-icon">🏆</span>
            <h2>Felicidades</h2>
            <p>
              Completaste el reto en <strong>{finalScore}</strong> movimientos.
            </p>
            <div className="win-buttons">
              <button
                className="items-win"
                onClick={() => selectgame(gameMode)}
              >
                Reiniciar
              </button>
              <button
                className="items-win"
                onClick={() => {
                  setGameStarted(false);
                  setGameWinmodal(false);
                  setGameLostmodal(false);
                  setDashboard([]);
                  setGamescore(0);
                  setTimer(10);
                  setChoiceOne(null);
                  setChoiceTwo(null);
                }}
              >
                Inicio
              </button>
            </div>
          </div>
        </div>
      )}
      {gamelostmodal && (
        <div className="win-modal lost">
          <div className="win-content">
            <span className="win-icon">💀</span>
            <h2>¡Tiempo Agotado!</h2>
            <p>Quieres intentarlo de nuevo?</p>
            <div className="win-buttons">
              <button
                className="items-win"
                onClick={() => {
                  setGameLostmodal(false);
                  selectgame("hard");
                }}
              >
                Reintentar
              </button>
              <button
                className="items-win"
                onClick={() => {
                  setGameLostmodal(false);
                  setGameStarted(false);
                }}
              >
                Inicio
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
