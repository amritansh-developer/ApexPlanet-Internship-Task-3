const images = [
    "https://picsum.photos/id/1015/600/300",
    "https://picsum.photos/id/1016/600/300",
    "https://picsum.photos/id/1018/600/300",
    "https://picsum.photos/id/1020/600/300"
];

let index = 0;

function showImage() {
    document.getElementById("carouselImage").src = images[index];
}

function nextImage() {
    index = (index + 1) % images.length;
    showImage();
}

function prevImage() {
    index = (index - 1 + images.length) % images.length;
    showImage();
}


async function getJoke() {
    const jokeText = document.getElementById("jokeText");
    jokeText.innerText = "Loading joke...";

    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();
        jokeText.innerText = `${data.setup} 😂 ${data.punchline}`;
    } catch (error) {
        jokeText.innerText = "Failed to load joke. Try again!";
    }
}