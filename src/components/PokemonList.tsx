import { PokemonCard } from "./PokemonCard"

interface PokemonListProps {
  data: string[]
  onDelete: (value: string) => void
}

export function PokemonList({ data, onDelete }: PokemonListProps) {
  return (
    <ul className="flex gap-4 w-full flex-wrap justify-center">
      {data.map((item) => (
        <PokemonCard key={item} name={item} onDelete={onDelete} />
      ))}
    </ul>
  )
}
