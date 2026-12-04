const HUMOR_API_KEY = "3d2767e06db144f398c631f971d56b8d";

// Random joke (Humor API)
async function getRandomJoke() {
    const output = document.getElementById("randomJoke");
    output.textContent = "Loading...";
    try {
        const response = await fetch(
            `https://api.humorapi.com/jokes/random?api-key=${HUMOR_API_KEY}`
        );
        if (response.status === 402) {
            output.textContent = "Could not load a joke, free plan's daily limit reached.";
            return;
        }
        if (!response.ok) throw new Error(`Status ${response.status}`);
        const data = await response.json();
        output.textContent = data.joke;
    } catch (error) {
        output.textContent = "Could not load a joke. Check your API key and try again.";
        console.error(error);
    }
}

// Dad joke (icanhazdadjoke)
async function getDadJoke() {
    const output = document.getElementById("dadJoke");
    output.textContent = "Loading...";
    try {
        const response = await fetch("https://icanhazdadjoke.com/", {
            headers: { "Accept": "application/json" }
        });
        if (!response.ok) throw new Error(`Status ${response.status}`);
        const data = await response.json();
        output.textContent = data.joke;
    } catch (error) {
        output.textContent = "Could not load a dad joke. Try again.";
        console.error(error);
    }
}

// Chuck Norris joke (chucknorris.io)
async function getChuckJoke() {
    const output = document.getElementById("chuckJoke");
    output.textContent = "Loading...";
    try {
        const response = await fetch("https://api.chucknorris.io/jokes/random");
        if (!response.ok) throw new Error(`Status ${response.status}`);
        const data = await response.json();
        output.textContent = data.value;
    } catch (error) {
        output.textContent = "Could not load a Chuck Norris joke. Try again.";
        console.error(error);
    }
}

// Random meme image (Humor API)
async function getRandomMeme() {
    const img = document.getElementById("randomMeme");
    try {
        const response = await fetch(
            `https://api.humorapi.com/memes/random?api-key=${HUMOR_API_KEY}&media-type=image`
        );
        if (response.status === 402) {
            img.style.display = "none";
            alert("Could not load a meme, free plan's daily limit reached.");
            return;
        }
        if (!response.ok) throw new Error(`Status ${response.status}`);
        const data = await response.json();
        img.src = data.url;
        img.alt = data.description || "Random Meme";
        img.style.display = "block";
    } catch (error) {
        img.style.display = "none";
        console.error(error);
        alert("Could not load a meme. Check your API key and try again.");
    }
}
