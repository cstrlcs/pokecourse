import { useEffect, useState } from "react"
import { PokemonList } from "../components/PokemonList"
import { Form } from "../components/Form"
import type { PokeAPI } from "pokeapi-types"

export default function App() {
  const [list, setList] = useState<string[]>([])

  function addPokemon(value: string) {
    const pokemon = [...list, value]

    setList(pokemon)
    savePokemonList(pokemon)
  }

  function deletePokemon(value: string) {
    const pokemon = list.filter(item => item !== value)

    setList(pokemon)
    savePokemonList(pokemon)
  }

  function savePokemonList(values: string[]) {
    localStorage.setItem("@list", JSON.stringify(values))
  }

  function loadPokemonFromAPI() {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=10&offset=0")
      .then(response => response.json())
      .then((data: PokeAPI.NamedAPIResourceList) => {
        const pokemon = data.results.map(item => item.name);

        setList(pokemon);
        savePokemonList(pokemon)
      })
  }

  useEffect(() => {
    const myList = localStorage.getItem("@list")

    if (myList) {
      setList(JSON.parse(myList))
    } else {
      loadPokemonFromAPI()
    }
  }, [])

  return (
    <main>
      <Form data={list} onSubmit={addPokemon} onReset={loadPokemonFromAPI} />
      <PokemonList data={list} onDelete={deletePokemon} />
    </main>
  )
}
