/*
 * Interface que define o tipo das propriedades (props) recebidas pelo componente <List />.
 * 
 * Neste caso, ele recebe uma prop chamada `data`,
 * que é um array de strings contendo os nomes dos Pokémons.
 */
interface ListProps {
  data: string[]
}

/*
 * Componente <List /> — responsável apenas por exibir a lista de Pokémons.
 * 
 * Ele é um componente “apresentacional”: não tem estado próprio (state),
 * e depende totalmente dos dados recebidos do componente pai (App).
 */
export function List({ data }: ListProps) {
  return (
    <ul>
      {/*
        `data.map(...)` percorre cada item do array `data`
        e retorna um elemento <li> (item de lista) para cada Pokémon.

        O atributo `key={item}` é necessário para o React identificar
        cada item da lista de forma única e otimizar as renderizações.
      */}
      {data.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
