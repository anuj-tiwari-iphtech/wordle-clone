import React from "react";
import { keyboardRow, statusStyle } from "../logic/constant";

export default function Keyboard({onKey, letterStatus}){

    const keyClass = (key) => {
        const base =
          "flex items-center justify-center rounded font-semibold uppercase " +
          "select-none cursor-pointer active:scale-95 transition-transform";
          const size = key.length > 1 ? "px-2 sm:px-3 h-10 sm:h-12 text-[10px] sm:text-xs" : "w-7 sm:w-9 h-10 sm:h-12 text-xs sm:text-sm";
        const color =
          key.length > 1
            ? "bg-gray-300 hover:bg-gray-400 text-gray-900"
            : statusStyle[letterStatus[key] || "empty"];
        return `${base} ${size} ${color}`;
    };

    return(
        <div className="flex flex-col gap-1.5 items-center border-2 border-gray-300 rounded-lg p-3">
            {keyboardRow.map((row, i) => (
                <div key={i} className="flex gap-1.5">
                    {row.map((key) => (
                        <button key={key} className={keyClass(key)} onClick={() => onKey(key)}>
                            {key === "BACKSPACE" ? "<-" : key === "ENTER" ? "Enter" : key}
                        </button>
                    ))}
                </div>
            ))}
        </div>
    )
}