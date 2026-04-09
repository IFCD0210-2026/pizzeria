export default function PedidoItem({ ingrediente }) {
    return (
        <li>{ingrediente.nombre} x {ingrediente.cantidad}</li>
    )
}