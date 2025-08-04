const breedSelect = document.getElementById("breedSelect");
const dogImage = document.getElementById("dogImage");
const refreshButton = document.getElementById("refreshButton");

let selectedBreed = "";

// Fetch all breeds for dropdown
fetch("https://dog.ceo/api/breeds/list/all")
  .then(res => res.json())
  .then(data => {
    const breeds = Object.keys(data.message);
    breeds.forEach(breed => {
      const option = document.createElement("option");
      option.value = breed;
      option.textContent = breed.charAt(0).toUpperCase() + breed.slice(1);
      breedSelect.appendChild(option);
    });
  });

// Function to fetch dog image
function fetchDogImage(breed = "") {
  const url = breed 
    ? `https://dog.ceo/api/breed/${breed}/images/random`
    : "https://dog.ceo/api/breeds/image/random";

  fetch(url)
    .then(res => res.json())
    .then(data => {
      dogImage.src = data.message;
    });
}

// Initial dog image on page load
fetchDogImage();


breedSelect.addEventListener("change", () => {
  selectedBreed = breedSelect.value;
  fetchDogImage(selectedBreed);
});


refreshButton.addEventListener("click", () => {
  fetchDogImage(selectedBreed);
});
