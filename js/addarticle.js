const form = document.getElementById("articleForm");

const titleInput = document.getElementById("title");
const entriesSelect = document.getElementById("entriesSelect");
const moodSelect = document.getElementById("mood");
const contentInput = document.getElementById("content");
const imageInput = document.getElementById("image");

const statusInputs = document.querySelectorAll("input[name='status']");
const submitBtn = document.getElementById("submitBtn");

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

let articles = JSON.parse(localStorage.getItem("articles")) || [];
const editId = localStorage.getItem("editId");

function setError(input, message) {
    const field = input.closest(".field");
    const error = field.querySelector(".error");

    error.textContent = message;
    input.classList.add("input-error");
}

function clearError(input) {
    const field = input.closest(".field");
    const error = field.querySelector(".error");

    error.textContent = "";
    input.classList.remove("input-error");
}

[titleInput, entriesSelect, moodSelect, contentInput].forEach(input => {
    input.addEventListener("input", () => clearError(input));
});



function loadEntries() {
    const entries = JSON.parse(localStorage.getItem("entries")) || [];

    entriesSelect.innerHTML = `<option value="">-- Chọn chủ đề --</option>`;

    entries.forEach(e => {
        entriesSelect.innerHTML += `
            <option value="${e.id}">${e.name}</option>
        `;
    });
}

loadEntries();

function getStatus() {
    let value = "";
    statusInputs.forEach(r => {
        if (r.checked) value = r.value;
    });
    return value;
}

if (editId) {
    const article = articles.find(a => a.id == editId);

    if (article) {
        titleInput.value = article.title;
        entriesSelect.value = article.entriesId;
        contentInput.value = article.content;
        moodSelect.value = article.mood;

        statusInputs.forEach(r => {
            if (r.value === article.status) r.checked = true;
        });

        submitBtn.textContent = "Update";
    }
}

function validateForm() {
    let isValid = true;

    if (!titleInput.value.trim()) {
        setError(titleInput, "Không được để trống tiêu đề");
        isValid = false;
    }else if (titleInput.value.trim().length < 5) {
        setError(titleInput, "Phải ≥ 5 ký tự");
        isValid = false;
    } else {
        clearError(titleInput);
    }

    if (!entriesSelect.value) {
        setError(entriesSelect, "Vui lòng chọn chủ đề");
        isValid = false;
    } else {
        clearError(entriesSelect);
    }

    if (!contentInput.value.trim()) {
        setError(contentInput, "Không được để trống");
        isValid = false;
    } else if (contentInput.value.trim().length < 10) {
        setError(contentInput, "Quá ngắn");
        isValid = false;
    } else {
        clearError(contentInput);
    }

    if (!moodSelect.value) {
        setError(moodSelect, "Chọn cảm xúc");
        isValid = false;
    } else {
        clearError(moodSelect);
    }

    return isValid;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (!validateForm()) return;

    const file = imageInput.files[0];
    const oldArticle = articles.find(a => a.id == editId);

    if (file) {
        const reader = new FileReader();
        reader.onload = function() {
            saveArticle(reader.result);
        };
        reader.readAsDataURL(file);
    } else {
        if (editId && oldArticle) {
            saveArticle(oldArticle.image);
        } else {
            saveArticle("https://picsum.photos/100/60");
        }
    }
});

function saveArticle(image) {
    let articles = JSON.parse(localStorage.getItem("articles")) || [];

    const newArticle = {
        // giữ id khi edit
        id: editId 
            ? Number(editId) 
            : (articles.length ? articles[articles.length - 1].id + 1 : 1),

        title: titleInput.value.trim(),
        entriesId: Number(entriesSelect.value),
        content: contentInput.value.trim(),
        mood: moodSelect.value,
        status: getStatus(),
        image: image,
        userId: currentUser.role === "admin" ? 0 : currentUser.id,
        date: new Date().toISOString().split("T")[0]
    };

    if (editId) {
        const index = articles.findIndex(a => a.id == editId);

        if (index !== -1) {
            articles[index] = newArticle;
        }

        localStorage.removeItem("editId");
    } else {
        articles.push(newArticle);
        // articles.splice(0,0,newArticle);
    }

    localStorage.setItem("articles", JSON.stringify(articles));

    alert(editId ? "Cập nhật thành công!" : "Thêm bài thành công!");
    window.location.href = "article_manager.html";
}