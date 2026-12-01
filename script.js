
// Store the two photographs
const photos = [
    "image.png",
    "marvellous.jpeg"
];

let currentPhoto = 0;

// Function to change photograph
function changePhoto() {
    currentPhoto = (currentPhoto + 1) % photos.length;

    document.getElementById("studentPhoto").src =
        photos[currentPhoto];
}
