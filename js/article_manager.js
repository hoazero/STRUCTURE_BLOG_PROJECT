// let articles = [
//     {id: 1, title: "Deadline đầu tiên của kỳ học", entriesId: 1,   
//         userId: 1,  
//         content: "Hôm nay mình vừa nộp xong bài tập lớn. Mệt nhưng thấy rất nhẹ nhõm!", 
//         mood: "Căng thẳng", status: "public", image: "../assets/images/Imagedata1.png", date: "2025-02-23"
//     },

//     {id: 2, title: "Cà phê chiều chủ nhật", entriesId: 3, 
//         userId: 2, 
//         content: "Ngồi một mình trong quán quen, nghe nhạc lofi và viết vài dòng nhật ký...", 
//         mood: "Thư giãn", status: "public", image: "../assets/images/Imagedata2.png", date:"2025-03-15"
//     },
// ];

// localStorage.setItem("articles", JSON.stringify(articles));
const tbody = document.getElementById("tbody-input");
const pageNumbers = document.querySelector(".page-numbers");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let articles = JSON.parse(localStorage.getItem("articles")) || [];

let currentPage = 1;
const perPage = 2;

function getCategoryNameById(id) {
    let entries = JSON.parse(localStorage.getItem("entries")) || [];
    let cat = entries.find(c => c.id === id);
    return cat ? cat.name : "Không xác định";
}

function renderArticles() {
    tbody.innerHTML = "";

    const start = (currentPage - 1) * perPage;
    const pageData = articles.slice(start, start + perPage);

    if (articles.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7">Không có bài viết</td></tr>`;
        return;
    }

    pageData.forEach(article => {
        let categoryName = getCategoryNameById(article.entriesId);

        tbody.innerHTML += `
        <tr>
            <td><img src="${article.image}" width="80"></td>
            <td>${article.title}</td>
            <td>${categoryName}</td>
            <td>${article.content}</td>
            <td>
                <span class="badge-status ${article.status}">
                    ${article.status}
                </span>
            </td>
            <td>
                <select class="status-select" onchange="changeStatus(${article.id}, this.value)">
                    <option value="public" ${article.status === 'public' ? 'selected' : ''}>Public</option>
                    <option value="private" ${article.status === 'private' ? 'selected' : ''}>Private</option>
                </select>
            </td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editArticle(${article.id})">Sửa</button>
                <button class="btn-delete" onclick="deleteArticle(${article.id})">Xóa</button>
            </td>
        </tr>
        `;
    });

    renderPagination();
}

function deleteArticle(id) {
    if (!confirm("Bạn có chắc muốn xóa bài viết này?")) return;

    articles = articles.filter(a => a.id !== id);
    localStorage.setItem("articles", JSON.stringify(articles));

    const totalPages = Math.ceil(articles.length / perPage);
    if (currentPage > totalPages) currentPage = totalPages || 1;

    renderArticles();
}

function editArticle(id) {
    localStorage.setItem("editId", id);
    window.location.href = "addarticle.html";
}

function changeStatus(id, value) {
    const index = articles.findIndex(a => a.id === id);
    if (index !== -1) {
        articles[index].status = value;
        localStorage.setItem("articles", JSON.stringify(articles));
        renderArticles();
    }
}

function renderPagination() {
    const totalPages = Math.ceil(articles.length / perPage);
    // const container = document.querySelector(".page-numbers");

    pageNumbers.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.innerHTML += `
            <span class="${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">
                ${i}
            </span>
        `;
    }

    if (prevBtn && nextBtn) {
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
    }
}

function goToPage(page) {
    currentPage = page;
    renderArticles();
}

if (prevBtn) {
    prevBtn.addEventListener("click", function () {
        if (currentPage > 1) {
            currentPage--;
            renderArticles();
        }
    });
}

if (nextBtn) {
    nextBtn.addEventListener("click", function () {
        const totalPages = Math.ceil(articles.length / perPage);

        if (currentPage < totalPages) {
            currentPage++;
            renderArticles();
        }
    });
}

renderArticles();