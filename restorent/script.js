const form = document.querySelector("#loginForm");

const username = document.querySelector("#username");
const password = document.querySelector("#password");

const error = document.querySelector("#error");

const eyeBtn = document.querySelector("#eyeBtn");


// PASSWORD SHOW / HIDE
eyeBtn.onclick = function () {

    if (password.type === "password") {

        password.type = "text";

        eyeBtn.innerHTML =
            `<i class="fa-solid fa-eye-slash"></i>`;

    } else {

        password.type = "password";

        eyeBtn.innerHTML =
            `<i class="fa-solid fa-eye"></i>`;
    }
};


// LOGIN
form.onsubmit = function (e) {

    e.preventDefault();

    let user = username.value.trim();
    let pass = password.value.trim();


    // Empty validation
    if (user === "" || pass === "") {

        error.innerText =
            "Please enter username and password";

        error.classList.remove("hidden");

        return;
    }


    // Password validation
    if (pass.length < 6) {

        error.innerText =
            "Password must contain at least 6 characters";

        error.classList.remove("hidden");

        return;
    }


    // Success
    error.classList.add("hidden");

    alert("Welcome " + user + " ❤️");

};