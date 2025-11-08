import { useState } from "react"

/*
 * Interface que define o tipo das propriedades (props) que o componente Form espera receber.
 * 
 * Neste caso, o componente espera receber uma função `onSubmit`,
 * que aceita uma string (o nome do Pokémon) e não retorna nada.
 */
interface FormProps {
    onSubmit: (value: string) => void
}

/*
 * Componente <Form /> — responsável por capturar a entrada do usuário.
 * 
 * Ele contém um campo de texto (input) e um botão.
 * Quando o usuário digita algo e clica em “Inserir”, o valor é enviado
 * para o componente pai (App) através da função `onSubmit`.
 */
export function Form({ onSubmit }: FormProps) {
    /*
     * State local `input`: armazena temporariamente o texto digitado pelo usuário.
     * 
     * useState("") define o valor inicial como uma string vazia.
     * Sempre que o usuário digita algo, `setInput` é chamada para atualizar o estado.
     */
    const [input, setInput] = useState("")

    /*
     * Função chamada ao clicar no botão “Inserir”.
     * 
     * - Envia o valor atual do input para o componente pai usando `onSubmit(input)`.
     * - Em seguida, limpa o campo de texto definindo `input` novamente como "".
     */
    function handleSubmit() {
        // Envia o valor digitado para o componente pai
        onSubmit(input)

        // Limpa o campo de texto após o envio
        setInput("")
    }

    return (
        <div>
            {/* 
                Campo de texto controlado.
                O valor exibido é o estado `input`, e cada mudança de texto atualiza esse estado.
            */}
            <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Insira o nome do Pokémon"
            />

            {/*
                Botão que, ao ser clicado, executa a função `handleSubmit()`,
                enviando o valor atual do input para o componente pai.
            */}
            <button onClick={handleSubmit}>Inserir</button>
        </div>
    )
}
