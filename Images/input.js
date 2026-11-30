
let images = [
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600",
  "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600"
];

let i = 0;

function show(){
  document.getElementById("slide").src = images[i];
}
function next(){
  i = (i + 1) % images.length;
  show();
}
function prev(){
  i = (i - 1 + images.length) % images.length;
  show();
}

setInterval(next, 3000);
let products = [
  {
    name: "Classic Burger",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    desc: "Beef burger",
    price: "50 EGP"
  },
  {
    name: "Cheese Burger",
    img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400",
    desc: "With cheese",
    price: "65 EGP"
  },
  {
    name: "Pizza",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    desc: "Fresh pizza",
    price: "80 EGP"
  },
  {
    name: "French Fries",
    img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400",
    desc: "Crispy fries",
    price: "30 EGP"
  }
];

let box = document.getElementById("list");
products.forEach(p => {
  box.innerHTML += `
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <p><b>${p.price}</b></p>
      <button onclick="order('${p.name}')">Order Now</button>
    </div>
  `;
}) 
function order(name){
  alert("You ordered: " + name + " 🍔");
}

function check(e){
  e.preventDefault();

  let n = document.getElementById("name").value;
  let em = document.getElementById("email").value;
  let m = document.getElementById("message").value;
  let msg = document.getElementById("result");

  if(n == "" || em == "" || m == ""){
    msg.style.color = "red";
    msg.textContent = "Please fill in all fields.";
  }
  else if(!em.includes("@")){
    msg.style.color = "red";
    msg.textContent = "Please enter a valid email.";
  }
  else{
    msg.style.color = "green";
    msg.textContent = "Thank you " + n + "! Message sent."; 
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
  }
  return false;
}

