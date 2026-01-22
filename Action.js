// Action.js
const images = [
  "/All Photo/photo1.jpg",
  "/All Photo/photo3.webp",
  "/All Photo/photo4.jpg"
];


let currentIndex = 0;
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

// فتح الصورة عند الضغط
document.querySelectorAll(".product img").forEach(img => {
  img.addEventListener("click", (e) => {
    currentIndex = parseInt(e.target.dataset.index);
    lightboxImg.src = images[currentIndex];
    lightbox.style.display = "flex";
  });
});

// أغلق Lightbox
document.getElementById("close").addEventListener("click", () => {
  lightbox.style.display = "none";
});

// الأسهم للتنقل بين الصور
document.getElementById("prev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  lightboxImg.src = images[currentIndex];
});

document.getElementById("next").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  lightboxImg.src = images[currentIndex];
});
