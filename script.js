const ratingButtons = document.querySelectorAll(".valu-num");
const submitBtn = document.querySelector(".submit-btn");
const resultRating = document.getElementById("rating-value");
const cardRating = document.querySelector(".rating-state");
const cardThankYou = document.querySelector(".thank-you-state");

let selectedRating = 0;

ratingButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    ratingButtons.forEach((el) => el.classList.remove("valu-num-active"));

    btn.classList.add("valu-num-active");

    selectedRating = btn.textContent;
  });
});

submitBtn.addEventListener("click", () => {
  if (selectedRating !== 0) {
    resultRating.textContent = selectedRating;
    cardRating.style.display = "none";
    cardThankYou.style.display = "flex";
  } else {
    alert("Choose rate first");
  }
});
