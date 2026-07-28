import { wordList, wordLength } from "./constant";

export function evaluateGuess(guess, solution){
    const result = ["absent","absent","absent","absent","absent","absent"]
    const guessLetters = guess.split("")
    const solutionLetters = solution.split("")

    // if letter guess right and in right place
    guessLetters.forEach((letter, i) => {
        if(letter == solutionLetters[i]){
            result[i] = "correct"
            solutionLetters[i] = "null"
        }
    });

    // if letter guess right and in wrong place
    guessLetters.forEach((letter, i) => {
        if(result[i] == "correct") return;

        let idx = solutionLetters.indexOf(letter)

        if(idx != -1){
            result[i] = "present"
            solutionLetters[idx] = "null"
        }
    })

    return result
}

export function pickWord() {
    return wordList[Math.floor(Math.random() * wordList.length)]
}

export function buildLetterStatus(guesses, solution) {
    const letterStatus = {};
    const rank = {correct: 3, present: 2, absent: 1};

    guesses.forEach((guess) => {
        const evalution = evaluateGuess(guess, solution);
        guess.split("").forEach((letter, i) => {
            const next = evalution[i];
            if(!letterStatus[letter] || rank[next] > rank[letterStatus[letter]]){
                letterStatus[letter] = next;
            }
        })
    })

    return letterStatus;
}