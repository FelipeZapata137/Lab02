const apiKey = "m0enHkiQIvE9msJl45aUDZHnpH9YDzBo";
const query = "pikachu";
const urlGifs = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${query}&limit=4`;

fetch(urlGifs)
  .then(response => response.json())
  .then(data => {
    const gifsContainer = document.getElementById("gifs");
    gifsContainer.innerHTML = "";

    data.data.forEach(gif => {
      const gifUrl = gif.images.original.url;

      const col = document.createElement("div");
      col.className = "col-12 col-sm-6 col-md-3 mb-3 d-flex justify-content-center";

      const card = document.createElement("div");
      card.className = "border rounded-3 shadow-sm";
      card.style.width = "300px";
      card.style.height = "300px";

      const img = document.createElement("img");
      img.src = gifUrl;
      img.alt = query;
      img.className = "w-100 h-100 object-fit-cover rounded";

      card.appendChild(img);
      col.appendChild(card);
      gifsContainer.appendChild(col);
    });
  })
  .catch(error => console.error("Error al cargar los GIFs:", error));