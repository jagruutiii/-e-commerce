let products = [
{ id:1, name:"Stylish Kurti", price:799, category:"fashion", img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400" },
{ id:2, name:"Denim Jacket", price:1299, category:"fashion", img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400" },
{ id:3, name:"Wireless Earbuds", price:999, category:"electronics", img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400" },
{ id:4, name:"Smart Watch", price:1999, category:"electronics", img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
{ id:5, name:"Lipstick Combo", price:499, category:"beauty", img:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400" },
{ id:6, name:"Face Serum", price:699, category:"beauty", img:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400" },
];

let cart = [];
let currentFilter = 'all';

function displayProducts(list){
  let box = document.getElementById("products");
  box.innerHTML = "";
  list.forEach(p => {
    box.innerHTML += `
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart 🛒</button>
    </div>`;
  });
}

function filterProduct(cat){
  currentFilter = cat;
  if(cat === 'all') displayProducts(products);
  else displayProducts(products.filter(p => p.category === cat));
}

function searchProduct(){
  let val = document.getElementById("search").value.toLowerCase();
  let filtered = products.filter(p => p.name.toLowerCase().includes(val));
  if(currentFilter !== 'all') filtered = filtered.filter(p => p.category === currentFilter);
  displayProducts(filtered);
}

function addToCart(id){
  let item = products.find(p => p.id === id);
  cart.push(item);
  document.getElementById("cartCount").innerText = cart.length;
  alert(item.name + " added to cart! 🛒");
  updateCart();
}

function updateCart(){
  let box = document.getElementById("cartItems");
  box.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    box.innerHTML += `<p>${item.name} - ₹${item.price} <button onclick="removeItem(${index})">Remove</button></p>`;
  });
  document.getElementById("total").innerText = "Total: ₹" + total;
}

function removeItem(index){
  cart.splice(index, 1);
  document.getElementById("cartCount").innerText = cart.length;
  updateCart();
}

function showCart(){
  let box = document.getElementById("cartBox");
  box.style.display = box.style.display === "none" ? "block" : "none";
}

function checkout(){
  if(cart.length === 0) alert("Cart empty aahe!");
  else { alert("Order Placed Successfully! 🎉 Thank you for shopping!"); cart = []; document.getElementById("cartCount").innerText = 0; updateCart(); }
}

displayProducts(products);
