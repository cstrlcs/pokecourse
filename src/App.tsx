import { useState } from "react"
import { List } from "./List"
import { Form } from "./Form"

/* 
 * Função auxiliar responsável por retornar uma lista inicial de Pokémons.
 * 
 * Neste momento, ela está apenas simulando dados locais (mock).
 * Em versões futuras, essa função será substituída por uma chamada real
 * para uma API (por exemplo, usando fetch ou React Query) que buscará
 * os Pokémons dinamicamente.
 */
function getPokemon() {
  return [
    "Eevee",
    "Bulbassauro",
    "Charmander",
  ]
}

/* 
 * Componente principal do aplicativo.
 * 
 * Ele é o “componente pai” — ou seja, é responsável por manter o estado global
 * e repassar dados e funções aos componentes filhos (List e Form).
 */
function App() {
  /*
   * useState: cria uma variável reativa (state) chamada `list`
   * e uma função `setList` para atualizá-la.
   * 
   * Inicialmente, `list` recebe o valor retornado de `getPokemon()`.
   * Sempre que `setList` for chamada, o React renderiza novamente o componente.
   */
  const [list, setList] = useState(getPokemon())

  /*
   * Função que adiciona um novo Pokémon à lista.
   * 
   * Ela será passada como propriedade (prop) para o componente <Form />,
   * que chamará essa função quando o usuário submeter o formulário.
   * 
   * Ao chamar `setList([...list, value])`, criamos um novo array
   * com os Pokémons anteriores e adicionamos o novo no final.
   */
  function addPokemon(value: string) {
    setList([...list, value])
  }

  return (
    <div>
      {/* 
        O componente <List /> é responsável apenas por exibir a lista de Pokémons.
        Recebe a lista atual através da prop `data`.
      */}
      <List data={list} />

      {/* 
        O componente <Form /> contém o campo e o botão de envio.
        Quando o usuário submete o formulário, ele chama `onSubmit(addPokemon)`.
      */}
      <Form onSubmit={addPokemon} />
    </div>
  )
}

export default App
