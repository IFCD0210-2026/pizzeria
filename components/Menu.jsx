"use client"
import { useIngredientes } from "@/store/useIngredientes";
import Ingrediente from "./Ingrediente";

export default function Menu() {
    const ingredientes = useIngredientes(state => state.ingredientes)
    return (
        <section className="w-1/2 border-2 rounded border-red-700">
            <h1 className="text-center text-white uppercase text-2xl underline m-6">Menu</h1>
            <h2 className="text-center text-white text-xl m-6">Haz tu propia pizza:</h2>
            <ul className="flex flex-col justify-center items-center gap-4 text-xl">
                {
                    ingredientes.map(i => <Ingrediente key={i.id} ingrediente={i} />)
                }
            </ul>
        </section>
    )
}