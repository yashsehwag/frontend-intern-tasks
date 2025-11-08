// JSON data (can be fetched from a file or API in real cases)
const products = [
  {
    name: "Wireless Headphones",
    description: "Noise-cancelling over-ear headphones with Bluetooth.",
    price: "$99",
    image: "https://cdn-icons-png.flaticon.com/512/1040/1040230.png"
  },
  {
    name: "Smartwatch",
    description: "Track fitness and notifications on your wrist.",
    price: "$149",
    image: "https://cdn-icons-png.flaticon.com/512/3305/3305677.png"
  },
  {
    name: "Laptop Stand",
    description: "Ergonomic stand for better posture while working.",
    price: "$39",
    image: "https://cdn-icons-png.flaticon.com/512/741/741407.png"
  }
];

const container = document.getElementById("productContainer");

// Generate product cards dynamically
products.forEach((item) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${item.image}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p>${item.description}</p>
    <p><strong>${item.price}</strong></p>
    <button class="view-btn">View Details</button>
  `;
  container.appendChild(card);
});

// Add button click events
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("view-btn")) {
    const name = e.target.parentElement.querySelector("h3").innerText;
    alert(`You selected: ${name}`);
  }
});
