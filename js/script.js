$(document).ready(function(){
    let currentSlide = 0;
    const slides = $(".carousel-slide");
    const totalSlides = slides.length;
  
    function showSlide(index) {
      slides.hide();
      slides.eq(index).show();
    }
  
    
    
    $(".prev-button").click(function(){
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      showSlide(currentSlide);
    });
  
    $(".next-button").click(function(){
      currentSlide = (currentSlide + 1) % totalSlides;
      showSlide(currentSlide);
    });
  
    showSlide(currentSlide); // Mostra o primeiro slide ao carregar a página
  });

const coords = { x: 0, y: 0 };
const circles = document.querySelectorAll(".circle");

const colors = [
  "#fd55e4",
  "#ff5acf",
  "#ff66bd",
  "#ff75ad",
  "#ff86a0",
  "#ff9797",
  "#ffa893",
  "#ffb993",
  "#ffc899",
  "#ffd6a2",
  "#ffe3b0",
  "#ffefc1"

];

circles.forEach(function (circle, index) {
  circle.x = 0;
  circle.y = 0;
  circle.style.backgroundColor = colors[index % colors.length];
});

window.addEventListener("mousemove", function(e){
  coords.x = e.clientX;
  coords.y = e.clientY;
  
});

function animateCircles() {
  
  let x = coords.x;
  let y = coords.y;
  
  circles.forEach(function (circle, index) {
    circle.style.left = x - 12 + "px";
    circle.style.top = y - 12 + "px";
    
    circle.style.scale = (circles.length - index) / circles.length;
    
    circle.x = x;
    circle.y = y;

    const nextCircle = circles[index + 1] || circles[0];
    x += (nextCircle.x - x) * 0.3;
    y += (nextCircle.y - y) * 0.3;
  });
 
  requestAnimationFrame(animateCircles);
}

animateCircles();

