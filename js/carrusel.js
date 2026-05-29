let indice = 0;
let imagenes = [
    "Img/img1.jpg",
    "Img/img2.jpg",
    "Img/img3.jpg",
    "Img/img4.jpg",
    "Img/img5.jpg"
];

const elementoImagen = document.getElementById("imagenes");

document.getElementById("siguiente").addEventListener("click", () => {
    if (indice < imagenes.length - 1) {
        indice++;
        elementoImagen.setAttribute("src", imagenes[indice]);
    }
});

document.getElementById("anterior").addEventListener("click", () => {
    if (indice > 0) {
        indice--;
        elementoImagen.setAttribute("src", imagenes[indice]);
    }
});
