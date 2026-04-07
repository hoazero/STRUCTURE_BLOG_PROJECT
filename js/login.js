// let currentUser = JSON.parse(localStorage.getItem("currentUser"));

// if (currentUser) {
//     window.location.href = "../index.html";
// }

const users = JSON.parse(localStorage.getItem("users")) || [];

// let admin = [
//     {id: 1, firstname: "Nguyễn", lastname: "Xuân Hòa", email: "admin@gmail.com", password: "admin123"}
// ];

// localStorage.setItem("admin", JSON.stringify(admin));
let admin = JSON.parse(localStorage.getItem("admin")) || [];

let email = document.getElementById("loginEmail");
let password = document.getElementById("loginPassword");

function showError(input, message) {
    let parent = input.closest(".input-field");
    parent.classList.add("error");
    parent.querySelector(".error-msg").innerText = message;
}

function resetError(input) {
    let parent = input.closest(".input-field");
    parent.classList.remove("error");
    parent.querySelector(".error-msg").innerText = "";
}

function handleLogin(e) {
    e.preventDefault();

    let isValid = true;

    [email, password].forEach(input => resetError(input));

    if (email.value.trim() === "") {
        showError(email, "không được để trống");
        isValid = false;
    }

    if (password.value === "") {
        showError(password, "không được để trống");
        isValid = false;
    }

    if(!isValid){
        return;
    }

    let adminCheck = admin.find(ad => 
        ad.email === email.value && ad.password === password.value
    );

    if (adminCheck) {
        localStorage.setItem("currentUser", JSON.stringify({
            ...adminCheck,
            role: "admin"
        }));

        alert("Đăng nhập admin thành công!");
        window.location.href = "./user_manager.html";
        return;
    }

    let user = users.find(u => 
        u.email === email.value && u.password === password.value
    );

    if(!user) {
        showError(email, "Email hoặc mật khẩu không đúng");
        showError(password, "");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify({
        ...user,
        role: "user"
    }));

    alert("Đăng nhập thành công!");
    window.location.href = "../index.html";
}