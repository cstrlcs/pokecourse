import type { PropsWithChildren } from "react";
import { Outlet } from "react-router";

export function Layout(props: PropsWithChildren) {
    return <div {...props} className="bg-amber-100 min-h-screen flex flex-col items-center gap-4">
        <header className="p-4">
            <img src="https://raw.githubusercontent.com/PokeAPI/media/master/logo/pokeapi_256.png" />

            <h1 className="text-center text-3xl font-bold">PokéCourse</h1>
            <h3>Escolha e guarde sua lista de pokémon</h3>
        </header>

        <main className="p-4">
            <Outlet />
        </main>
    </div>
}