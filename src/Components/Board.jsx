import React from "react";
import Tile from "./Tile";

import { wordLength,maxGuesses } from "../logic/constant";
import { evaluateGuess } from "../logic/gameLogic";

export default function Board({guesses, currentGuess, solution}){

    const rows = [];

    for(let i=0; i<maxGuesses; i++){
        if(i<guesses.length){
            const evaluation = evaluateGuess(guesses[i], solution);
            rows.push(
                <div key={i} className="flex gap-1.5 justify-center">
                    {guesses[i].split("").map((letter, j) => (
                        <Tile key={j} letter={letter} status={evaluation[j]}/>
                    ))}

                </div>
            )
        }else if(i === guesses.length){
            const letters = currentGuess.padEnd(wordLength, " ").split("")
            rows.push(
                <div key={i} className="flex gap-1.5 justify-center">
                    {letters.map((letter, j) => (
                        <Tile key={j} letter={letter.trim()} status={letter.trim() ? "typing" : "empty"}/>
                    ))}
                </div>
            )
        }else {
            rows.push(
                <div key={i} className="flex gap-1.5 justify-center">
                    {Array(wordLength).fill(null).map((_, j) => (
                        <Tile key={j} letter="" status="empty"/>
                    ))}

                </div>
            )
        }
    }


    return(
       <div className="flex flex-col gap-1.5 mb-6">{rows}</div>
    )
}