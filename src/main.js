import "./style.css";

const jokeBtn = document.getElementById("jokeBtn");
const jokeText = document.getElementById("jokeText");

jokeBtn.addEventListener("click", async () => {
  const response = await fetch("https://v2.jokeapi.dev/joke/Any", {
    method: "GET",
  });
  const data = await response.json();
  if (data.setup) {
    jokeText.innerHTML = data.setup;
  } else {
    jokeText.innerHTML = data.joke;
  }
});
