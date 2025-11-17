import { useEffect, useState } from "react"
import type { PokeAPI } from "pokeapi-types";

interface PokemonCardProps {
  name: string
  onDelete: (value: string) => void
}

export function PokemonCard({ name, onDelete }: PokemonCardProps) {
  const [data, setData] = useState<PokeAPI.Pokemon | null>(null)

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then(response => response.json())
      .then((data: PokeAPI.Pokemon) => setData(data))
  }, [name])

  if (!data) {
    return null
  }

  return (
    <li
      key={name}
      className="relative bg-amber-200 p-2 w-32 items-center flex flex-col rounded-lg">
      <img src={data.sprites.front_default} />

      <a href={`/pokemon/${name}`} className=" capitalize">{name}</a>

      <button
        className="w-10 bg-red-500 h-10 rounded-full absolute top-2 right-2 text-white cursor-pointer hover:bg-red-400 hover:scale-110 active:scale-90 duration-200 shadow text-3xl leading-none"
        onClick={() => onDelete(name)}
      >
        ×
      </button>
    </li>
  )
}
