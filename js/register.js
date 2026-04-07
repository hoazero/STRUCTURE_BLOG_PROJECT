// const users = [
//     {
//     id: 1,
//     firstname: "Lê",
//     lastname: "Minh Thu",
//     email: "minhthu@gmail.com",
//     password: "123456",
//     status: "active"
//     },
//     {
//     id: 2,
//     firstname: "Vũ",
//     lastname: "Hồng Vân",
//     email: "hongvan@yahoo.com",
//     password: "abc123",
//     status: "active"
//     }
// ]

// localStorage.setItem("users", JSON.stringify(users));

const users = JSON.parse(localStorage.getItem("users")) || [];

// console.log(users);
let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");
let emailAddress = document.getElementById("emailAddress");
let password = document.getElementById("password");
let confirmPass = document.getElementById("confirmPass");

function showError(input, message) {
    // input.classList.add("error");
    let parent = input.closest(".group, .input-data");
    parent.classList.add("error");

    const msgSpan = parent.querySelector(".error-msg");
    msgSpan.innerText = message;
};

function resetError(input) {
    let parent = input.closest(".group, .input-data");
    parent.classList.remove("error");
    parent.querySelector(".error-msg").innerText = "";
};

function validateDataUser(e) {
    e.preventDefault();

    let isValid = true;

    [firstName, lastName, emailAddress, password, confirmPass].forEach(input => {
        input.addEventListener("input", () => {
            resetError(input);
        }); 
    });



    if(firstName.value.trim() === ""){
        showError(firstName, "không được để trống");
        isValid = false;
    }

    if(lastName.value.trim() === ""){
        showError(lastName, "không được để trống");
        isValid = false;
    }

// /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if(emailAddress.value.trim() === ""){
        showError(emailAddress, "không được để trống");
        isValid = false;
    }else if (!emailRegex.test(emailAddress.value.trim())){
        showError(emailAddress, "email không đúng định dạng");
        isValid = false;
    }
    let isExist = users.some(user => user.email === emailAddress.value);
    if (isExist) {
        showError(emailAddress, "Email đã tồn tại");
        return;
    }

    if(password.value === ""){
        showError(password, "không được để trống");
        isValid = false;
    }else if (password.value.length < 6) {
        showError(password, "mật khẩu tối thiểu 6 kí tự");
        isValid = false;
    }

    if (confirmPass.value === ""){
        showError(confirmPass, "không được để trống");
        isValid = false;
    }else if (confirmPass.value !== password.value){
        showError(confirmPass, "mật khẩu phải trùng khớp"); 
        isValid = false;
    }

    if (isValid) {
        let newUser = {
            id: users.length != 0 ? users[users.length - 1].id + 1 : 1,
            firstname: firstName.value,
            lastname: lastName.value,
            email: emailAddress.value,
            password: password.value
        }

        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        alert("Đăng ký thành công!");
        window.location.href = 'login.html';
    }
}
