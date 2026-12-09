// Slideshow Function
let slideIndex = 0;

function showSlides() {
let slides = document.getElementsByClassName("slide");

for (let i = 0; i < slides.length; i++) {
slides[i].style.display = "none";
}

slideIndex++;

if (slideIndex > slides.length) {
slideIndex = 1;
}

slides[slideIndex - 1].style.display = "block";

setTimeout(showSlides, 3000);
}

showSlides();


// Volunteer Registration Progress
let progress = 0;

const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const join = document.getElementById("join");
const reset = document.getElementById("reset");
const message = document.getElementById("message");

// Update Progress
function updateProgress() {
bar.style.width = progress + "%";
percentage.textContent = progress + "%";

if (progress === 100) {
message.textContent = "Registration full!";
join.disabled = true;
} else {
message.textContent = "";
join.disabled = false;
}
}

// Join Button
join.addEventListener("click", function () {
if (progress < 100) {
progress += 10;
updateProgress();
}
});

// Reset Button
reset.addEventListener("click", function () {
progress = 0;
updateProgress();
});


// FAQ Collapsible Function
const btn = document.querySelectorAll(".collapsible");

btn.forEach(function(button) {
button.addEventListener("click", function () {
const panel = this.nextElementSibling;

if (panel.style.display !== "block") {
panel.style.display = "block";
} else {
panel.style.display = "none";
}
});
});
