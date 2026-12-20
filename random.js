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

        const type = document.createElement("p");
        type.textContent = "Type: " +
            pokemon.types.map(t => t.type.name).join(", ");

        result.append(name, image, type);

    } catch (error) {
        result.textContent = "Could not load Pokémon. Try again!";
    }

});
