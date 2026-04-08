import PedidoItem from "./PedidoItem";

export default function Resumen({ingredientes}) {
    return (
        <section className="w-1/2 border-2 rounded border-red-700">
            <h2 className="text-center text-white uppercase text-2xl underline m-6">Ingredientes de tu pizza:</h2>
            <ul className="flex flex-col justify-center items-center gap-4 text-xl">
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
                <PedidoItem />
            </ul>
        </section>
    )
}