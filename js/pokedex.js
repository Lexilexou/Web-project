const searchButton = document.getElementById("search-button");
const pokemonInput = document.getElementById("pokemon-input");
const result = document.getElementById("pokemon-result");

searchButton.addEventListener("click", async function () {

    const name = pokemonInput.value.trim().toLowerCase();

    if (!name) {
        result.textContent = "Please enter a Pokémon name.";
        return;
    }

    result.textContent = "Loading...";

    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`
        );

        if (!response.ok) {
            throw new Error("Pokémon not found");
        }

        const pokemon = await response.json();
        // Get Pokémon species information
const speciesResponse = await fetch(
    `https://pokeapi.co/api/v2/pokemon-species/${pokemon.id}/`
);

if (!speciesResponse.ok) {
    throw new Error("Failed to load species");
}

const species = await speciesResponse.json();

        result.innerHTML = "";

        const title = document.createElement("h2");
        title.textContent = pokemon.name;

        const image = document.createElement("img");
        image.src = pokemon.sprites.front_default;
        image.alt = pokemon.name;

        const type = document.createElement("p");
        type.textContent = "Type: " +
            pokemon.types.map(t => t.type.name).join(", ");

	const hp = document.createElement("p");
        hp.textContent = "Base HPs: " + pokemon.stats.find(s => s.stat.name === "hp").base_stat;

        const at = document.createElement("p");
        at.textContent = "Base Attack: " + pokemon.stats.find(s => s.stat.name === "attack").base_stat;

        const sat = document.createElement("p");
        sat.textContent = "Base Special Attack: " + pokemon.stats.find(s => s.stat.name === "special-attack").base_stat;

        const df = document.createElement("p");
        df.textContent = "Base Defense: " + pokemon.stats.find(s => s.stat.name === "defense").base_stat;

        const sdf = document.createElement("p");
        sdf.textContent = "Base Special Defense: " + pokemon.stats.find(s => s.stat.name === "special-defense").base_stat;


        const category = document.createElement("p");



const englishGenus = species.genera.find(
    item => item.language.name === "en"
);

category.textContent = "Category: " +
    (englishGenus ? englishGenus.genus : "Unknown");

result.append(title, image, type, hp, at, sat, df, sdf, category);

    } catch (error) {
        result.textContent = "Pokémon not found. Try again!";
    }

});