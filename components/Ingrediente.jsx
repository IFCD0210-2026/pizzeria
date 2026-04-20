// export default function Ingrediente({ ingrediente, ingredientes, setIngredientes }) {
//     const sumarIngrediente = () => {
//         let ingredienteEditado = {
//             id: ingrediente.id,
//             nombre: ingrediente.nombre,
//             cantidad: ingrediente.cantidad + 1
//         }

//         const ingredientesEditados = ingredientes.map(i => i.id == ingrediente.id ? ingredienteEditado : i)
//         setIngredientes(ingredientesEditados)
//     }
//     const restarIngrediente = () => {
//         let ingredienteEditado = {
//             id: ingrediente.id,
//             nombre: ingrediente.nombre,
//             cantidad: ingrediente.cantidad < 1 ? 0 : ingrediente.cantidad - 1
//         }

//         const ingredientesEditados = ingredientes.map(i => i.id == ingrediente.id ? ingredienteEditado : i)
//         setIngredientes(ingredientesEditados)
//     }
//     return (
//         <li className="flex items-center gap-4 bg-white rounded w-1/2 justify-between p-2">
//             <button
//                 className="bg-red-400 py-1 px-2 rounded hover:bg-red-500 active:bg-red-600"
//             onClick={restarIngrediente}
//             >
//                 - 1
//             </button>
//             <span>{ingrediente.nombre}</span>
//             <button
//                 className="bg-yellow-500 py-1 px-2 rounded hover:bg-yellow-600 active:bg-yellow-700"
//                 onClick={sumarIngrediente}
//             >
//                 + 1
//             </button>
//         </li>
//     )
// }

import { useIngredientes } from "@/store/useIngredientes"
export default function Ingrediente({ ingrediente }) {

    const sumarIngrediente = useIngredientes((state) => state.sumarIngrediente)
    const restarIngrediente = useIngredientes((state) => state.restarIngrediente)

    return (
        <li className="flex items-center gap-4 bg-white rounded w-1/2 justify-between p-2">
            <button
                className="bg-red-400 py-1 px-2 rounded hover:bg-red-500 active:bg-red-600"
                onClick={() => restarIngrediente(ingrediente)}
            >
                - 1
            </button>
            <span>{ingrediente.nombre}</span>
            <button
                className="bg-yellow-500 py-1 px-2 rounded hover:bg-yellow-600 active:bg-yellow-700"
                onClick={() => sumarIngrediente(ingrediente)}
            >
                + 1
            </button>
        </li>
    )
}