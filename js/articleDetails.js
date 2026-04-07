// Lấy id từ URL (?id=...)
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

let articles = JSON.parse(localStorage.getItem("articles")) || [];

const article = articles.find(a => a.id == id);

if (!article) {
    alert("Không tìm thấy bài viết!");
    window.location.href = "./allMyPosts.html";
}

document.getElementById("articleTitle").textContent = article.title;
document.getElementById("articleContent").textContent = article.content;
document.getElementById("articleImage").src = article.image;