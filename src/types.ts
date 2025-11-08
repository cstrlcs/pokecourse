export interface Pokemon {
    name: string;
    url: string;
}

export interface PokemonAPI {
    count: number;
    next: string;
    previous: string | null;
    results: Pokemon[];
}
