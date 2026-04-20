"use client"
import { useIngredientes } from "@/store/useIngredientes";
import PedidoItem from "./PedidoItem";

export default function Resumen() {
    const ingredientes = useIngredientes(state => state.ingredientes)
    return (
        <section className="w-1/2 border-2 rounded border-red-700">
            <h2 className="text-center text-white uppercase text-2xl underline m-6">Ingredientes de tu pizza:</h2>
            <ul className="flex flex-col justify-center items-center gap-4 text-xl">
                {
                    ingredientes.map(i => {
                        if (i.cantidad > 0) {
                            return (
                                <PedidoItem key={i.id} ingrediente={i} />
                            )
                        }
                    })
                }
            </ul>
        </section>
    )
}