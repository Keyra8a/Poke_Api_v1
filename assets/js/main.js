document.getElementById('search-btn').addEventListener('click', buscarPokemon);

function buscarPokemon() {
    const nombre = document.getElementById('pokemon-input').value.trim().toLowerCase();
    const url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;
    const card = document.getElementById('pokemon-card');
    const errorMsg = document.getElementById('error-msg');

    // Ocultar mensajes previos
    card.classList.add('hidden');
    errorMsg.classList.add('hidden');

    if (nombre === '') {
        errorMsg.textContent = 'Por favor, escribe un nombre.';
        errorMsg.classList.remove('hidden');
        return;
    }

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Pokémon no encontrado');
            }
            return response.json();
        })
        .then(data => {
            const pokemonName = data.name.charAt(0).toUpperCase() + data.name.slice(1);
            const pokemonImage = data.sprites.other['official-artwork'].front_default;

            document.getElementById('pokemon-name').textContent = pokemonName;
            document.getElementById('pokemon-img').src = pokemonImage;
            card.classList.remove('hidden');
        })
        .catch(() => {
            errorMsg.textContent = 'No se encontró el Pokémon. Intenta de nuevo.';
            errorMsg.classList.remove('hidden');
        });
}
