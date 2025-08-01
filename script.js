function getJoke() {
  fetch('https://v2.jokeapi.dev/joke/Any?type=single')
    .then(response => response.json())
    .then(data => {
      const joke = data.joke;
      document.getElementById('joke').innerText = joke;
    })
    .catch(error => {
      document.getElementById('joke').innerText = 'Oops! Failed to load a joke.';
      console.error(error);
    });
}