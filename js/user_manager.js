const users = JSON.parse(localStorage.getItem("users")) || [];

const tableBody = document.getElementById("userTableBody");
const userCount = document.getElementById("userCount");

const searchInput = document.getElementById("searchUser");
const sortBtn = document.getElementById("sortName");

const pagination = document.getElementById("pagination");
const btnPrev = document.querySelector(".btn-prev");
const btnNext = document.querySelector(".btn-next");

let filteredUsers = [...users];
let currentPage = 1;
const itemsPerPage = 5;

function sidebarLogout() {
    const logoutBtn = document.getElementById("btnLogoutSidebar");

    if (!logoutBtn) return;

    logoutBtn.addEventListener("click", function (e) {
        e.preventDefault();

        localStorage.removeItem("currentUser");

        showToast("Đăng xuất thành công!");

        setTimeout(() => {
            window.location.href = "../pages/login.html";
        }, 1500);
    });
}

function showToast(message) {
    const oldToast = document.querySelector(".toast");
    if (oldToast) oldToast.remove();

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 1500);
}

sidebarLogout();

function renderUsers() {
    tableBody.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    const pageUsers = filteredUsers.slice(start, end);

    pageUsers.forEach(user => {
        let userNameEmail = "@" + user.email.split("@")[0];

        let statusText = user.status === "blocked" ? "bị khóa" : "hoạt động";
        let statusClass = user.status === "blocked" ? "blocked" : "active";

        tableBody.innerHTML += `
        <tr>
            <td class="user-info">
                <img src="../assets/icons/Avatar.png" alt="">
                <div>
                    <strong>${user.firstname} ${user.lastname}</strong>
                    <span>${userNameEmail}</span>
                </div>
            </td>
            <td><span class="status ${statusClass}">${statusText}</span></td>
            <td>${user.email}</td>
            <td class="actions">
                <a href="" class="block" onclick="toggleStatus(${user.id})">block</a>
                <a href="" class="unblock" onclick="toggleStatus(${user.id})">unblock</a> 
            </td>
        </tr>
        `;
    });

    userCount.innerText = `${filteredUsers.length} users`;

    renderPagination();
}

function toggleStatus(id) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.id === id);

    if (user) {
        user.status = user.status === "active" ? "blocked" : "active";
    }

    localStorage.setItem("users", JSON.stringify(users));

    window.users = users;
    filteredUsers = [...users];
    applySearch(); 
}

function applySearch() {
    const keyword = searchInput.value.toLowerCase();

    filteredUsers = users.filter(user =>
        user.firstname.toLowerCase().includes(keyword) ||
        user.lastname.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword)
    );

    currentPage = 1;

    renderUsers();
}

searchInput.addEventListener("input", applySearch);

function sortUsers() {
    filteredUsers.sort((a, b) =>
        (a.firstname + " " + a.lastname).localeCompare(b.firstname + " " + b.lastname)
    );

    renderUsers();
}

sortBtn.addEventListener("click", sortUsers);

function renderPagination() {
    pagination.innerHTML = "";

    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const span = document.createElement("span");
        span.innerText = i;

        if (i === currentPage) span.classList.add("active");

        span.addEventListener("click", () => {
            currentPage = i;
            renderUsers();
        });

        pagination.appendChild(span);
    }
}

btnPrev.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        renderUsers();
    }
});

btnNext.addEventListener("click", () => {
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

    if (currentPage < totalPages) {
        currentPage++;
        renderUsers();
    }
});

renderUsers();