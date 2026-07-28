import React from "react";
import { statusStyle } from "../logic/constant";
import './Tile.css'

export default function Tile({letter, status}){

    return(
        <div
        className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center border-2 rounded text-lg sm:text-xl md:text-2xl font-bold uppercase select-none ${statusStyle[status]}`}
        >
            {letter}
        </div>
    )
}