const API_BASE = "https://example-api.execute-api.aws-region.amazonaws.com/prod";

async function loadUsers() {
  const res = await fetch(`${API_BASE}/admin/users`, {
    headers: { "x-user-role": "ADMIN" }
  });
  const data = await res.json();

  const list = document.getElementById("users");
  list.innerHTML = "";

  data.data.forEach(user => {
    const li = document.createElement("li");
    li.innerText = `${user.email} - ${user.status}`;
    list.appendChild(li);
  });
}
