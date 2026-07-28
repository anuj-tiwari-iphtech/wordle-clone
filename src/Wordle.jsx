import React from "react";
import { useWordle } from "./logic/useWodle";
import Board from "./Components/Board";
import Gameresult from "./Components/Gameresult";
import Keyboard from "./Components/Keyboard";
import Message from "./Components/Message";

export default function Wordle(){
    const {
        solution,
        guesses,
        currentGuess,
        gameStatus,
        message,
        letterStatus,
        handleKey,
        restart,
    } = useWordle()

    return(
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8 px-4">
            <h1 className="text-4xl font-bold tracking-wide mb-1">WORDLE CLONE</h1>
            <p className="text-gray-500 text-sm mb-6">Guess the 5-letter word in 6 tries</p>

            <Message text={message}/>

            <Board guesses={guesses} currentGuess={currentGuess} solution={solution}/>

            {gameStatus !== "playing" && (
                <Gameresult
                    gameStatus={gameStatus}
                    guesses={guesses}
                    solution={solution}
                    onRestart={restart}
                />

            )}

            <Keyboard onKey={handleKey} letterStatus={letterStatus}/>

        </div>
    )
}