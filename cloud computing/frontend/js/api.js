const API_BASE = "https://example-api.execute-api.aws-region.amazonaws.com/prod";

async function createItem() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;

  await fetch(`${API_BASE}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price })
  });

  loadItems();
}

async function loadItems() {
  const res = await fetch(`${API_BASE}/items`);
  const data = await res.json();

  const list = document.getElementById("items");
  list.innerHTML = "";

  data.data.forEach(item => {
    const li = document.createElement("li");
    li.innerText = `${item.name} - ₹${item.price}`;
    list.appendChild(li);
  });
}
