const imageSession = document.querySelector(".displayed-img")
const thumbBar = document.querySelector(".thumbnails")
const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");


const pic = [
    {
        fileName:"pic1.jpg",
        alt:"Closeup of a human eye"
    },
    {
        fileName:"pic2.jpg",
        alt:"Closeup of a human eye"
    },
    {
        fileName:"pic3.jpg",
        alt:"Closeup of a human eye"
    },
    {
        fileName:"pic4.jpg",
        alt:"Closeup of a human eye"
    },
    {
        fileName:"pic5.jpg",
        alt:"Closeup of a human eye"
    },
    {
        fileName:"pic4.jpg",
        alt:"Closeup of a human eye"
    },
    
]

const baseURL = "https://mdn.github.io/shared-assets/images/examples/learn/gallery/";
const displayedImage = document.querySelector(".displayed-img");

for (const element of pic) {
    const newImage = document.createElement("img")
    newImage.src =`${baseURL}${element.fileName}`
    newImage.alt =element.alt;
    thumbBar.appendChild(newImage);

    newImage.addEventListener("click", updateDisplayImage);
    function updateDisplayImage(e) {
        displayedImage.src = e.target.src;
        displayedImage.alt = e.target.alt;
    }
}

btn.addEventListener("click", () => {

    if (btn.classList.contains("dark")) {
        btn.textContent = "Lighten";
        overlay.style.backgroundColor = "rgb(0 0 0 / 0.5)";
    } else {
        btn.textContent = "Darken";
        overlay.style.backgroundColor = "rgb(0 0 0 / 0)";
    }

    btn.classList.toggle("dark");

});
