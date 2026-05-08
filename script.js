const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    // ICON CHANGE

    if(document.body.classList.contains("light-mode")){

        themeToggle.innerHTML = `<i class="bi bi-sun-fill"></i>`;

    }else{

        themeToggle.innerHTML = `<i class="bi bi-moon-stars-fill"></i>`;

    }

});