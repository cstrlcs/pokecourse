import { useForm } from "react-hook-form"

interface FormProps {
    data: string[]
    onSubmit: (value: string) => void
    onReset: () => void
}

interface FormData {
    name: string
}

export function Form({ data, onSubmit, onReset }: FormProps) {
    const { register, reset, handleSubmit, setError, formState } = useForm<FormData>()

    async function submitForm({ name }: FormData) {
        const formattedName = name.toLowerCase()

        if (data.includes(formattedName)) {
            setError("name", { message: "Já existe esse Pokémon cadastrado" });
            return
        }

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${formattedName}`)

        if (!response.ok) {
            setError("name", { message: "Pokémon não encontrado." })
            return
        }

        onSubmit(formattedName)
        reset()

    }

    return (
        <form className="mb-4 flex gap-2 justify-center" onSubmit={handleSubmit(submitForm)}>
            <div className="flex flex-col">
                <input
                    {...register("name", { required: "É necessário inserir um pokemón" })}
                    className={`p-2 border bg-white border-gray-200 rounded-md ${formState.errors.name ? "border-red-500" : ""}`}
                    placeholder="Insira o nome do Pokémon"
                />

                {formState.errors.name?.message &&
                    <span className="text-red-500 py-2">
                        {formState.errors.name?.message}
                    </span>
                }
            </div>

            <div>
                <button type="submit" className="p-2 rounded-md bg-green-200 px-4">Inserir</button>
                <button onClick={onReset} className="ml-2 p-2 rounded-md bg-red-200 px-4">Redefinir</button>
            </div>
        </form>
    )
}
