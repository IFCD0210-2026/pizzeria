import Menu from "./Menu";
import Resumen from "./Resumen";

export default function Dashboard() {
    
    return (
        <main className="flex w-full bg-emerald-400 min-h-screen">
            <Menu/>
            <Resumen/>
        </main>
    )
}