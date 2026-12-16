document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("bookingForm");
  const formAlert = document.getElementById("formAlert");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add("was-validated");
    } else {
      formAlert.classList.remove("d-none");
      form.reset();
      form.classList.remove("was-validated");
    }
  });
});