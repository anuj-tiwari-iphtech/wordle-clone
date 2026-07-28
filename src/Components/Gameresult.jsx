import React from "react"

export default function Gameresult({gameStatus, guesses, solution, onRestart}) {
  return (
    <div className="mb-6 text-center">
        {gameStatus === "won" ? (
            <p className="text-green-600 font-bold text-lg">
                You got it in {guesses.length} {guesses.length === 1 ? "try" : "tries"}!
            </p>
        ):(
            <p className="text-red-600 font-bold text-lg">
                Out of guesses - the word is {solution}
            </p>
        )} 

        <button onClick={onRestart}
            className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold"
        >
            Play Again
        </button>
    </div>
  )
}