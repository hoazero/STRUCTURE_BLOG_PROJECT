// const entries = [
//     {id: 1, name: "Nhật ký học tập"},
//     {id: 2, name: "Nhật ký mục tiêu và kế hoạch"},
//     {id: 3, name: "Nhật ký trải nghiệm học qua đời sống"},
// ];

// localStorage.setItem("entries", JSON.stringify(entries));

let entries = JSON.parse(localStorage.getItem("entries")) || [];

let tbody = document.getElementById("data-body");
let input = document.getElementById("cat-name");
let btnAdd = document.getElementById("btn-add");

let editingId = null;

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

function renderCategories() {
    tbody.innerHTML = "";

    entries.forEach((cat, index) => {
        tbody.innerHTML += `
        <tr>
                <td>${index + 1}</td>
                <td>${cat.name}</td>
                <td>
                    <button class="btn-edit" onclick="editCategory(${cat.id})">Edit</button>
                    <button class="btn-del" onclick="deleteCategory(${cat.id})">Delete</button>
                </td>
            </tr>
        `
    });
}

function createCategories(e) {
    e.preventDefault();

    input.addEventListener("input", () => {
        resetError(input);
    });

    let name = input.value.trim();
    let isValid = true;

    if(name === ""){
        showError(input, "không được để trống");
        isValid = false;
    }

    let isExist = entries.some(cat => 
        cat.name.toLowerCase().trim() === name.toLowerCase().trim()
    );

    if (isExist && editingId === null) {
        showError(input, "Danh mục đã tồn tại");
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    if (editingId !== null) {
        let index = entries.findIndex(en => en.id === editingId);
        if(index !== -1){
            entries[index].name = name;
        }

        editingId = null;
        btnAdd.textContent = "Add Category";
    }else {
        let newEntrie = {
            id: entries.length != 0 ? entries[entries.length - 1].id + 1 : 1,
            name: name
        };

        entries.push(newEntrie);
    }

    localStorage.setItem("entries", JSON.stringify(entries));

    input.value = "";
    renderCategories();
}

function editCategory(id) {
    let cat = entries.find(c => c.id === id);

    input.value = cat.name;
    editingId = id;

    btnAdd.textContent = "Update Category";
}

function deleteCategory(id) {
    if (!confirm("Bạn có chắc muốn xóa không?")) return;

    let articles = JSON.parse(localStorage.getItem("articles")) || [];

    let isUsed = articles.some(a => a.entriesId === id);

    if (isUsed) {
        alert("Danh mục đang được sử dụng, không thể xóa!");
        return;
    }

    entries = entries.filter(cat => cat.id !== id);
    localStorage.setItem("entries", JSON.stringify(entries));

    renderCategories();
}

renderCategories();