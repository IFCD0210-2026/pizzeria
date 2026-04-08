"use client"
import { useEffect, useState } from "react";
import Menu from "./Menu";
import Resumen from "./Resumen";

export default function Dashboard() {
    const [ingredientes, setIngredientes] = useState([
        {
            id: 1,
            nombre: "Mozzarela",
            cantidad: 0
        },
        {
            id: 2,
            nombre: "Tomate",
            cantidad: 0
        },
        {
            id: 3,
            nombre: "Piña",
            cantidad: 0
        },
        {
            id: 4,
            nombre: "Bacon",
            cantidad: 0
        },
        {
            id: 5,
            nombre: "Pulled Pork",
            cantidad: 0
        },
    ])
    useEffect(() => console.log(ingredientes), [ingredientes])
    return (
        <main className="flex w-full bg-emerald-400 min-h-screen">
            <Menu ingredientes={ingredientes} setIngredientes={setIngredientes} />
            <Resumen ingredientes={ingredientes} />
        </main>
    )
}