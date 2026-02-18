
import { useState, useEffect } from 'react'
import { images } from './assets/assets.js'
import { IconEasy, IconEspecial, IconHard, IconEspecialHard } from './assets/icons.jsx';
import './App.css'
const cards = [
  { isFlipped: false, isMatched: false, name: 'card1', image: images.card1 },
  { isFlipped: false, isMatched: false, name: 'card2', image: images.card2 },
  { isFlipped: false, isMatched: false, name: 'card3', image: images.card3 },
  { isFlipped: false, isMatched: false, name: 'card4', image: images.card4 },
  { isFlipped: false, isMatched: false, name: 'card5', image: images.card5 },
  { isFlipped: false, isMatched: false, name: 'card6', image: images.card6 },
  { isFlipped: false, isMatched: false, name: 'card7', image: images.card7 },
  { isFlipped: false, isMatched: false, name: 'card8', image: images.card8 },
];
const cardsDuplicated = [...cards, ...cards].sort(() => Math.random() - 0.5).map((card) => ({ ...card, id: Math.random() }));


function App() {
  const [gameMode, setGameMode] = useState(false);
  const [showPaused, setShowPaused] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gamescore, setGamescore] = useState(0);
  const [gamewinmodal, setGameWinmodal] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [dashboard, setDashboard] = useState(cardsDuplicated);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);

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
    setGamescore(prevScore => prevScore + 1);
    if (choiceOne.image === choiceTwo.image) {
      setDashboard(prevDashboard => {
        return prevDashboard.map(c => {
          if (c.image === choiceOne.image) {
            return { ...c, isMatched: true };
          }
          return c;
        }
        );
      });
      resetTurn();
    } else {
      setTimeout(() => {
        setDashboard(prevDashboard => {
          return prevDashboard.map(c => {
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
    if (dashboard.length > 0 && dashboard.every(card => card.isMatched)) {
      setFinalScore(gamescore);
      setGameWinmodal(true);
    }
  }, [dashboard]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
  };


  return (
    <>
      <div className='app-main-game'>
        {!gameStarted ? (
          <div className='game-menu'>
            <div className='game-selector'>
              <h1>Memorama</h1>
              <h2>Selecciona el modo de juego</h2>
              <button className='simple-game' onClick={() => setGameStarted(true)}>
                <IconEasy size={100} color='#535bf2' />
                Juego Facil
              </button>
              <button className='hard-game' onClick={() => setGameStarted(true)}>
                <IconHard size={100} color='#535bf2' />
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
              <button className="pause-button" onClick={() => setShowPaused(!showPaused)}>
                <svg width="32" height="32">
                  <use href='/public/items.svg#settings' />
                </svg>
              </button>
              {showPaused && (
                <div className="pause-menu">
                  <h2>Menu</h2>
                  <button className='menu-item' onClick={() => {
                    setGameStarted(false);
                    setShowPaused(false);
                    setDashboard(cardsDuplicated.sort(() => Math.random() - 0.5));
                    setGamescore(0);
                  }}>Regresar al Menú Principal</button>
                  <button className='menu-item' onClick={() => {
                    setDashboard(cardsDuplicated.sort(() => Math.random() - 0.5));
                    setGamescore(0);
                    setShowPaused(false);
                  }}>Reiniciar partida</button>
                </div>
              )}
            </div>
            <h1>Memorama unico</h1>
            <div className="game-board">
              {dashboard.map((card, index) => (
                <div key={index} className="card" onClick={() => manejarClick(card)}>
                  {(card.isFlipped || card.isMatched) ? <img src={card.image} alt={card.name} /> :
                    <div className="card-back">
                      <span>
                        ?
                      </span>
                    </div>}
                </div>
              ))}
            </div>
            <span className="score">Intentos: {gamescore}</span>
          </div>
        )
        }
        <div className="footer">
          <p>Desarrollado por im_markdev</p>

        </div>

      </div>
      {gamewinmodal && (
        <div className="win-modal">
          <div className="win-content">
            <span className="win-icon">🏆</span>
            <h2>Felicidades</h2>
            <p>Completaste el reto en <strong>{gamescore}</strong> movimientos.</p>
            <p>con minutos</p>
            <div className="win-buttons">
            <button className="items-win"onClick={() => {
              setGameWinmodal(false);
                    setDashboard(cardsDuplicated.sort(() => Math.random() - 0.5));
                    setGamescore(0);
                    setShowPaused(false);
            }}>
              <svg width="32" height="32">
                <use href='/public/items.svg#reload' />
              </svg>
            </button>
            <button className="items-win" onClick={() => {
                            setGameWinmodal(false);
              setGameStarted(false);
              setShowPaused(false);
              setDashboard(cardsDuplicated.sort(() => Math.random() - 0.5));
              setGamescore(0);
            }}>
              <svg width="32" height="32">
                <use href='/public/items.svg#home' />
              </svg>
            </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
