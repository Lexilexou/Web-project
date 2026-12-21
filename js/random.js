const button = document.getElementById("random-button");
const result = document.getElementById("pokemon-result");

button.addEventListener("click", async function () {

    const randomId = Math.floor(Math.random() * 1025) + 1;

    result.textContent = "Loading...";

    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${randomId}`
        );

        if (!response.ok) {
            throw new Error("Failed to load Pokémon");
        }

        const pokemon = await response.json();

        result.innerHTML = "";

        const name = document.createElement("h2");
        name.textContent = pokemon.name;

        const image = document.createElement("img");
        image.src = pokemon.sprites.front_default;
        image.alt = pokemon.name;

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

        const type = document.createElement("p");
        type.textContent = "Type: " + pokemon.types.map(t => t.type.name).join(", ");

        result.append(name, image, hp, at, sat, df, sdf, type);

    } catch (error) {
        result.textContent = "Could not load Pokémon. Try again!";
    }

});