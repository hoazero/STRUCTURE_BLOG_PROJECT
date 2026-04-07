// Lấy id từ URL (?id=...)
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Lấy danh sách bài viết
let articles = JSON.parse(localStorage.getItem("articles")) || [];

// Tìm bài theo id
const article = articles.find(a => a.id == id);

// Nếu không có bài
if (!article) {
    alert("Không tìm thấy bài viết!");
    window.location.href = "./allMyPosts.html";
}

// ===== GÁN DỮ LIỆU =====
document.getElementById("articleTitle").textContent = article.title;
document.getElementById("articleContent").textContent = article.content;
document.getElementById("articleImage").src = article.image;