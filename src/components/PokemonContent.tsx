import { useEffect, useState } from "react"
import type { PokeAPI } from "pokeapi-types";

interface PokemonContentProps {
  name: string
}

export function PokemonContent({ name }: PokemonContentProps) {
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
      className="relative w-64 items-center flex flex-col rounded-lg">
      <img
        className="w-48"
        src={data.sprites.front_default}
      />

      <h3 className="text-2xl capitalize">{data.name}</h3>

      <p>Stats</p>

      <ul className="flex flex-col gap-2">
        {data.stats.map(stat =>
          <li key={stat.stat.name} className="bg-green-100 p-1 px-4 rounded-md gap-8 flex justify-between">
            <span>{stat.stat.name}:</span>
            <span className="font-bold text-2xl">{stat.base_stat}</span>
          </li>
        )}
      </ul>
    </li>
  )
}
