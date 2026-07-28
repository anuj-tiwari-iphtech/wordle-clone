import React from "react";
import { statusStyle } from "../logic/constant";
import './Tile.css'

export default function Tile({letter, status}){

    return(
        <div
            className={`w-14 h-14 flex items-center justify-center border-2 rounded text-2xl font-bold uppercase select-none ${statusStyle[status]}`}
        >
            {letter}
        </div>
    )
}