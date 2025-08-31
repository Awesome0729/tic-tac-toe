import React, { useState } from 'react';

import xImage from '../assets/Xmark.png';
import oImage from '../assets/Circlemark.png';


const TicTacToe = () => {
  
  const [currentPlayer, setCurrentPlayer] = useState('X');
  

  const [board, setBoard] = useState(Array(9).fill(null));
  

  const [gameOver, setGameOver] = useState(false);
  

  const [winner, setWinner] = useState(null);

  const [animatedSquares, setAnimatedSquares] = useState(new Set());


  const checkWinner = (squares) => {

    const winningCombinations = [
      [0, 1, 2], 
      [3, 4, 5], 
      [6, 7, 8], 
      [0, 3, 6], 
      [1, 4, 7], 
      [2, 5, 8], 
      [0, 4, 8], 
      [2, 4, 6]  
    ];

   
    for (let combination of winningCombinations) {
      const [a, b, c] = combination;
      
      
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]; 
      }
    }
    
    return null; 
  };


  const checkDraw = (squares) => {
    
    return squares.every(square => square !== null);
  };

  
  const handleSquareClick = (index) => {
    
    if (gameOver || board[index]) {
      return;
    }

    setAnimatedSquares(prev => new Set([...prev, index]));
   
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    

    setBoard(newBoard);

    
    const winner = checkWinner(newBoard);
    if (winner) {
      setWinner(winner);
      setGameOver(true);
      return;
    }

 
    if (checkDraw(newBoard)) {
      setGameOver(true);
      return;
    }


    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');

    setTimeout(() => {
      setAnimatedSquares(prev => {
        const newSet = new Set(prev);
        newSet.delete(index);
        return newSet;
      });
    }, 600);
  };
  

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setGameOver(false);
    setWinner(null);
    setAnimatedSquares(new Set());
  };

   const renderSquareContent = (value, index) => {
    if (!value) return null;
    
    // Use imported images from assets folder
    const imagePath = value === 'X' ? xImage : oImage;
    const isAnimating = animatedSquares.has(index);
    
    return (
      <img 
        src={imagePath} 
        alt={value}
        className={`w-12 h-12 object-contain ${
          isAnimating ? 'animate-image-bounce' : ''
        }`}
        onError={(e) => {
          // Fallback to text if image fails to load
          e.target.style.display = 'none';
          e.target.nextSibling.style.display = 'block';
        }}
      />
    );
  };


   const renderSquare = (index) => {
    const isAnimating = animatedSquares.has(index);
    const hasValue = board[index];
    
    return (
      <button
        key={index}
        className={`w-20 h-20 border-2 border-gray-300 bg-gray-950 flex items-center justify-center ${
          isAnimating 
            ? 'animate-square-pop border-blue-400 bg-gradient-to-br from-blue-50 to-purple-50' 
            : 'border-gray-300 bg-gray-950'
        } ${
          hasValue 
            ? 'bg-gradient-to-br from-blue-950 to-purple-950 shadow-md' 
            : 'hover:bg-gray-950'
        }`}
        onClick={() => handleSquareClick(index)}
        style={{
          boxShadow: isAnimating 
            ? '0 10px 25px -5px rgba(59, 130, 246, 0.3)' 
            : hasValue 
              ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
              : '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
        }}
      >
        {renderSquareContent(board[index], index)}
    
      </button>
    );
  };


  const getStatusMessage = () => {
    if (winner) {
      return `Winner: ${winner}!`;
    } else if (gameOver) {
      return "It's a draw!";
    } else {
      return `Next player: ${currentPlayer}`;
    }
  };

  return (
    <div className="text-center">

      <h1 className="text-5xl font-bold text-yellow-300 mb-8 animate-pulse">
        Tic Tac Toe
      </h1>
      
  
      <div className="text-xl font-semibold text-yellow-200 mb-6 hover-lift transition-all duration-300">
        {getStatusMessage()}
      </div>
      
 
      <div className="grid grid-cols-3 mb-8 mx-auto w-fit">
        {board.map((_, index) => renderSquare(index))}
      </div>
      

      <button
        className="px-6 py-3 bg-blue-500 text-yellow-300 font-semibold rounded-lg hover:bg-blue-600 transition-colors shadow-lg"
        onClick={resetGame}
      >
        Reset
      </button>
    </div>
  );
};

export default TicTacToe; 