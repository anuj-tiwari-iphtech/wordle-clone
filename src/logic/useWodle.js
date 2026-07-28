import { useState, useEffect, useCallback } from "react";
import { wordLength, maxGuesses } from "./constant";
import { evaluateGuess,pickWord, buildLetterStatus } from "./gameLogic";

export function useWordle() {
    const[solution, setSolution] = useState(pickWord);
    const[guesses, setGuesses] = useState([])
    const[currentGuess, setCurrentGuess] = useState("");
    const[gameStatus, setGameStatus] = useState("playing")
    const[message, setMessage] = useState("")

    const showMessage = (text) => {
        setMessage(text);
        setTimeout(() => setMessage(""), 1500)
    }

    const submitGuess = useCallback(() => {
        if(currentGuess.length !== wordLength){
            showMessage("TOO SHORT");
            return;
        }

        const nextGuesses = [...guesses, currentGuess];
        setGuesses(nextGuesses);
        setCurrentGuess("")

        if(currentGuess === solution){
            setGameStatus("won");
        }else if(nextGuesses.length === maxGuesses){
            setGameStatus("Lost")
        }
    },[currentGuess,guesses,solution])

    const handleKey = useCallback((key) => {
        if(gameStatus !== "playing") return;
        if( key === "ENTER") submitGuess();
        else if (key === "BACKSPACE") setCurrentGuess((g) => g.slice(0, -1));
        else if (/^[A-Z]$/.test(key) && currentGuess.length < wordLength) {
            setCurrentGuess((g) => g + key);
        }
    },[gameStatus, submitGuess, currentGuess])

    useEffect (() => {
        const onKeyDown = (e) => {
            if(e.key === "Enter") handleKey("ENTER")
            else if(e.key === "Backspace") handleKey("BACKSPACE")
            else if (/^[a-zA-Z]$/.test(e.key)) handleKey(e.key.toUpperCase());
        }
        window.addEventListener("keydown" , onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown)
    },[handleKey])

    const restart = () =>{
        setSolution(pickWord())
        setGuesses([])
        setCurrentGuess("")
        setGameStatus("playing")
        setMessage("")
    }

    const letterStatus = buildLetterStatus(guesses, solution)

    return{
        solution,
        guesses,
        currentGuess,
        gameStatus,
        message,
        letterStatus,
        handleKey,
        restart,
    }
}