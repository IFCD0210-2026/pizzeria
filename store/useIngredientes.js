import { create } from "zustand"
import { persist } from "zustand/middleware"

export const useIngredientes = create(
    persist((set) => ({
        ingredientes: [
            { id: 1, nombre: "Mozzarela", cantidad: 0 },
            { id: 2, nombre: "Tomate", cantidad: 0 },
            { id: 3, nombre: "Piña", cantidad: 0 },
            { id: 4, nombre: "Bacon", cantidad: 0 },
            { id: 5, nombre: "Pulled Pork", cantidad: 0 },
        ],

        sumarIngrediente: (ingrediente) =>
            set((state) => ({
                ingredientes: state.ingredientes.map((i) =>
                    i.id === ingrediente.id
                        ? { ...i, cantidad: i.cantidad + 1 }
                        : i
                )
            })),

        restarIngrediente: (ingrediente) =>
            set((state) => ({
                ingredientes: state.ingredientes.map((i) =>
                    i.id === ingrediente.id
                        ? { ...i, cantidad: i.cantidad > 0 ? i.cantidad - 1 : 0 }
                        : i
                )
            }))
    }))
)