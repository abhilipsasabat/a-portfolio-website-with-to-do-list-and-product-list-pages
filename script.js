let products = [
  { name: "iPhone", category: "mobile" },
  { name: "Samsung", category: "mobile" },
  { name: "Laptop", category: "laptop" }
];

function display(items) {
  let box = document.getElementById("products");
  box.innerHTML = "";
  items.forEach(p => {
    box.innerHTML += "<p>" + p.name + "</p>";
  });
}

function filterProducts(cat) {
  if (cat === "all") display(products);
  else display(products.filter(p => p.category === cat));
}

display(products);
