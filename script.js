alert("Ariana Creative Tech JavaScript is connected!");
console.log("JavaScript is working!");
document.addEventListener("DOMContentLoaded", function () {

  const navigationButtons = document.querySelectorAll(".nav-button");
  const pages = document.querySelectorAll(".page");
  const shortcutButtons = document.querySelectorAll("[data-go]");

  function showPage(pageName) {

    pages.forEach(function (page) {
      page.classList.remove("active");
    });

    navigationButtons.forEach(function (button) {
      button.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    const selectedButton = document.querySelector(
      `.nav-button[data-page="${pageName}"]`
    );

    if (selectedPage) {
      selectedPage.classList.add("active");
    }

    if (selectedButton) {
      selectedButton.classList.add("active");
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }

  // NAVIGATION BUTTONS
  navigationButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const pageName = button.dataset.page;

      showPage(pageName);

    });

  });

  // HOME PAGE SHORTCUT BUTTONS
  shortcutButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const pageName = button.dataset.go;

      showPage(pageName);

    });

  });

  // AUTOMATIC COPYRIGHT YEAR
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
