const container = document.querySelector(".news-flex-container");
const pageList = document.querySelector(".pg-list");

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "../pages/login.html";
}

let articles = JSON.parse(localStorage.getItem("articles")) || [];
const entries = JSON.parse(localStorage.getItem("entries")) || [];

articles = articles.filter(a => a.userId === currentUser.id);
articles = [...articles].reverse();

let displayArticles = [...articles];

const itemsPerPage = 3;
let currentPage = 1;

const searchInput = document.getElementById("searchInput");
const btnSearch = document.getElementById("btnSearch");

function getCategoryNameById(id) {
    let cat = entries.find(e => e.id === id);
    return cat ? cat.name : "Không xác định";
}

function renderPosts() {
    container.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    const currentArticles = displayArticles.slice(start, end);
    if (currentArticles.length === 0) {
        container.innerHTML = `<p>Chưa có bài viết nào</p>`;
        return;
    }

    currentArticles.forEach(article => {
        const item = document.createElement("article");
        item.className = "news-entry1";

        item.innerHTML = `
            <div class="news-entry-media">
                <img src="${article.image}" alt="">
            </div>

            <div class="news-entry-body">
                <span>Date: ${article.date}</span>

                <h3 class="news-entry-heading">
                    <a href="../pages/articleDetails.html?id=${article.id}">
                        ${article.title}
                    </a>
                </h3>

                <p>${article.content}</p>

                <div class="news-entry-footer">
                    <span class="news-entry-tag tag-violet">
                    ${getCategoryNameById(article.entriesId)}</span>
                    <a class="edit-post">Edit your post</a>
                </div>
            </div>
        `;

        container.appendChild(item);
    });
}

function renderPagination() {
    pageList.innerHTML = "";

    const totalPages = Math.ceil(displayArticles.length / itemsPerPage);
    // if (totalPages <= 1) return;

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