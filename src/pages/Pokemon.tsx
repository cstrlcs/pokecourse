import { useNavigate, useParams } from "react-router"
import { PokemonContent } from "../components/PokemonContent"

export function PokemonPage() {
    const { name } = useParams()
    const navigate = useNavigate()

    return <main>
        <button onClick={() => navigate(-1)}>⬅️ Voltar</button>
        <PokemonContent name={name!} />
    </main>
}