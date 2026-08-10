const API = "https://pokeapi.co/api/v2/pokemon/";

async function buscarPokemon(nome) {
    const resposta = await fetch(`${API}${nome.toLowerCase()}`);

    if (!resposta.ok) {
        throw new Error("Pokémon não encontrado");
    }

    const pokemon = await resposta.json();

    console.log(pokemon);
}
