const users = JSON.parse(localStorage.getItem("users")) || [];

const tableBody = document.getElementById("userTableBody");
const userCount = document.getElementById("userCount");

function renderUsers() {
    tableBody.innerHTML = "";

    users.forEach(user => {
        let userNameEmail = user.email.split("@")[0];
        userNameEmail = "@" + userNameEmail;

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
        `
    });

    userCount.innerText = `${users.length} users`;
}

function toggleStatus(id) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.id === id);

    if (user) {
        user.status = user.status === "active" ? "blocked" : "active";
    }

    localStorage.setItem("users", JSON.stringify(users));

    renderUsers();
}

renderUsers();