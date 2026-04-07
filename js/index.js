function menuAvatar() {
    const avatarToggle = document.getElementById('avatarToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');

    if (!avatarToggle || !dropdownMenu) return;

    avatarToggle.addEventListener('click', function (event) {
        event.stopPropagation();
        dropdownMenu.classList.toggle('show');
    });

    window.addEventListener('click', function (event) {
        if (!event.target.closest('#profileBlock')) {
            dropdownMenu.classList.remove('show');
        }
    });
}

function logout() {
    const btnLogout = document.getElementById('btnLogout');

    if (!btnLogout) return;

    btnLogout.addEventListener('click', function (e) {
        e.preventDefault();

        localStorage.removeItem("currentUser");

        showToast("Đăng xuất thành công!");

        setTimeout(() => {
            window.location.href = "../pages/login.html";
        }, 1500);
    });
}

function changePassword() {
    const btnOpen = document.getElementById("openChangePassword");
    const box = document.getElementById("changePasswordBox");
    const btnSubmit = document.getElementById("btnChangePassword");

    if (!btnOpen || !box) return;

    btnOpen.addEventListener("click", function (e) {
        e.preventDefault();
        box.style.display = "block";
    });

    btnSubmit.addEventListener("click", function (e) {
        e.preventDefault();

        const oldPass = document.getElementById("oldPassword").value;
        const newPass = document.getElementById("newPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];
        let currentUser = JSON.parse(localStorage.getItem("currentUser"));

        let user = users.find(u => u.id === currentUser.id);

        if (!user) return;

        if (user.password !== oldPass) {
            showToast("Mật khẩu cũ không đúng!");
            return;
        }

        if (newPass.length < 6) {
            showToast("Mật khẩu mới phải >= 6 ký tự!");
            return;
        }

        user.password = newPass;

        localStorage.setItem("users", JSON.stringify(users));

        showToast("Đổi mật khẩu thành công!");

        box.style.display = "none";
        document.getElementById("oldPassword").value = "";
        document.getElementById("newPassword").value = "";
    });
}

function showToast(message) {
    const oldToast = document.querySelector(".toast");
    if (oldToast) oldToast.remove();

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add("show"), 100);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 1500);
}

menuAvatar();
changePassword();
logout();

const container = document.querySelector(".news-flex-container");
const pageList = document.querySelector(".pg-list");

const searchInput = document.getElementById("searchInput");
const btnSearch = document.getElementById("btnSearch");

let articles = JSON.parse(localStorage.getItem("articles")) || [];
const entries = JSON.parse(localStorage.getItem("entries")) || [];

let displayArticles = [...articles];

articles = [...articles].reverse();
displayArticles = [...articles];

const itemsPerPage = 6;
let currentPage = 1;

function getCategoryNameById(id) {
    const cat = entries.find(e => e.id === id);
    return cat ? cat.name : "Không xác định";
}

function renderPosts() {
    container.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    const currentArticles = displayArticles.slice(start, end);

    currentArticles.forEach(article => {
        const item = document.createElement("article");
        item.className = "news-entry";

        item.innerHTML = `
            <div class="news-entry-media">
                <img src="${article.image}" alt="Thumbnail">
            </div>

            <div class="news-entry-body">
                <span class="news-entry-date">Date: ${article.date}</span>

                <div class="news-entry-title-box">
                    <h3 class="news-entry-heading">
                        <a href="./pages/articleDetails.html?id=${article.id}">
                            ${article.title}
                        </a>
                    </h3>
                    <span class="news-icon-link">↗</span>
                </div>

                <p class="news-entry-summary">
                    ${article.content.slice(0, 100)}
                </p>

                <span class="news-entry-tag tag-ocean">
                    ${getCategoryNameById(article.entriesId)}
                </span>
            </div>
        `;

        container.appendChild(item);
    });
}

const categoryContainer = document.getElementById("categoryList");

function renderCategories() {
    categoryContainer.innerHTML = "";

    entries.forEach(e => {
        const a = document.createElement("a");
        a.href = "#";
        a.textContent = e.name;

        a.addEventListener("click", function (event) {
            event.preventDefault();

            document.querySelectorAll(".news-categories a")
                .forEach(link => link.classList.remove("active"));

            a.classList.add("active");

            displayArticles = articles.filter(article =>
                article.entriesId === e.id
            );

            if (searchInput) searchInput.value = "";

            currentPage = 1;

            renderPosts();
            renderPagination();
        });

        categoryContainer.appendChild(a);
    });
}

renderCategories();

const categoryLinks = document.querySelectorAll(".news-categories a");

categoryLinks.forEach((link, index) => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const selectedEntry = entries[index];
        if (!selectedEntry) return;

        displayArticles = articles.filter(a =>
            a.entriesId === selectedEntry.id
        );

        currentPage = 1;

        renderPosts();
        renderPagination();
    });
});


function renderFilteredPosts(filteredArticles) {
    container.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    const currentArticles = filteredArticles.slice(start, end);

    currentArticles.forEach(article => {
        const item = document.createElement("article");
        item.className = "news-entry1";

        item.innerHTML = `
            <article class="news-entry">
                <div class="news-entry-media">
                    <img src="${article.image}" alt="">
                </div>

                <div class="news-entry-body">
                    <span>Date: ${article.date}</span>

                    <h3 class="news-entry-heading">
                        <a href="./pages/articleDetails.html?id=${article.id}">
                            ${article.title}
                        </a>
                    </h3>

                    <p>${article.content.slice(0, 100)}...</p>

                    <span class="news-entry-tag tag-ocean">${article.entries}</span>
                </div>
            </article>
        `;

        container.appendChild(item);
    });
}

const showAllBtn = document.querySelector(".news-tab-item");

if (showAllBtn) {
    showAllBtn.addEventListener("click", function (e) {
        e.preventDefault();

        displayArticles = [...articles];
        if (searchInput) searchInput.value = "";
        currentPage = 1;

        renderPosts();
        renderPagination();
    });
}

function renderPagination() {
    pageList.innerHTML = "";

    const totalPages = Math.ceil(displayArticles.length / itemsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const span = document.createElement("span");
        span.textContent = i;
        span.className = "pg-item";

        if (i === currentPage) {
            span.classList.add("current");
        }

        span.addEventListener("click", () => {
            currentPage = i;
            renderPosts();
            renderPagination();
        });

        pageList.appendChild(span);
    }
}

document.querySelector(".pg-arrow:first-child").addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        renderPosts();
        renderPagination();
    }
});

document.querySelector(".pg-arrow:last-child").addEventListener("click", () => {
    const totalPages = Math.ceil(displayArticles.length / itemsPerPage);

    if (currentPage < totalPages) {
        currentPage++;
        renderPosts();
        renderPagination();
    }
});

function searchArticles() {
    const keyword = searchInput.value.toLowerCase();

    displayArticles = articles.filter(article =>
        article.title.toLowerCase().includes(keyword) ||
        article.content.toLowerCase().includes(keyword)
    );

    currentPage = 1;

    renderPosts();
    renderPagination();
}

if (btnSearch) {
    btnSearch.addEventListener("click", searchArticles);
}

if (searchInput) {
    searchInput.addEventListener("input", searchArticles);
}

renderPosts();
renderPagination();