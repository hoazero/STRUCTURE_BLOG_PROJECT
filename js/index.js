function menuAvatar() {
    const avatarToggle = document.getElementById('avatarToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');

    // 1. Khi click vào avatar: Hiện hoặc Ẩn menu
    avatarToggle.addEventListener('click', function (event) {
        event.stopPropagation(); // Ngăn sự kiện click lan ra ngoài
        dropdownMenu.classList.toggle('show');
    });

    // 2. Khi click vào bất kỳ đâu ngoài menu: Tự động đóng menu
    window.addEventListener('click', function (event) {
        if (!dropdownMenu.contains(event.target) && !avatarToggle.contains(event.target)) {
            dropdownMenu.classList.remove('show');
        }
    });
}

menuAvatar();

const container = document.querySelector(".news-flex-container");
const pageList = document.querySelector(".pg-list");

let articles = JSON.parse(localStorage.getItem("articles")) || [];
const entries = JSON.parse(localStorage.getItem("entries")) || [];

// 🔥 dữ liệu hiển thị
let displayArticles = [...articles];

// đảo ngược để bài mới lên đầu
articles = articles.reverse();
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

            // 🔥 filter theo entriesId
            displayArticles = articles.filter(article =>
                article.entriesId === e.id
            );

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

renderPosts();
renderPagination();