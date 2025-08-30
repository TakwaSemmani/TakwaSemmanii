const products = [
  {
    id: 1,
    name: "Red Dress",
    price: 50,
    category: "feminine",
    img: "https://i5.walmartimages.com/asr/bf9e61d6-d6cf-40d0-9a09-f49be3e9b6e9.17bbe5c721c2ea12430a89cc277e91e8.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF",
  },
  {
    id: 2,
    name: "Blue Shirt",
    price: 35,
    category: "male",
    img: "https://ethicalschoolwear.com/cdn/shop/files/light-blue-cotton-classic-fit-ethical-work-uniform-t-shirt.png?v=1733355112",
  },
  {
    id: 3,
    name: "Kids Jacket",
    price: 40,
    category: "kids",
    img: "https://m.media-amazon.com/images/I/61raIhRncZL._UY1000_.jpg",
  },
  {
    id: 4,
    name: "Black Heels",
    price: 60,
    category: "feminine",
    img: "https://cdn.laredoute.com/cdn-cgi/image/width=400,height=400,fit=pad,dpr=1/products/8/e/e/8ee2d44273d3ed1f59335f56865b8918.jpg",
  },
  {
    id: 5,
    name: "Jeans",
    price: 45,
    category: "male",
    img: " https://mac-mode.net/media/image/d0/bd/d9/kol_30_0501-21-0970l_h799_01_600x600.jpg",
  },


  {
    id: 6,
    name: "Kids T-shirt",
    price: 20,
    category: "kids",
    img: "https://static.thcdn.com/images/large/original//productimg/1600/1600/14546251-8275051397170586.jpg",
  },

  {
    id: 7,
    name: "Pink Trousers",
    price: 75,
    category: "feminine",
    img: "https://www.cordings.co.uk/media/catalog/product/cache/90cced69a688d3fb8b4ac2887336c7a4/t/r/tr466_pnkxx-a.jpg",
  },

  {
    id: 8,
    name: "Sneakers",
    price: 55,
    category: "male",
    img: "https://nothingnew.com/cdn/shop/products/1024x1024-Mens-Grand-White-101622-3.4_1024x1024.jpg",
  },

  {
    id: 9,
    name: "Kids Shoes",
    price: 35,
    category: "kids",
    img: "https://s.alicdn.com/@sc04/kf/H6d0243a0c26f4402b83046287136a3b01.jpg",
  },

  {
    id: 10,
    name: "Handbag",
    price: 65,
    category: "feminine",
    img: "https://m.media-amazon.com/images/I/71nO0HVUr8L._UY900_.jpg",
  },

  {
    id: 11,
    name: " Black Scarf",
    price: 40,
    category: "male",
    img: "https://turnbullandasser.com/cdn/shop/files/sctz501001_c1_1000x.jpg?v=1704654927",
  },

  {
    id: 12,
    name: "Grey Boots",
    price: 75,
    category: "feminine",
    img: "https://images1.sportpursuit.info/media/catalog/product/cache/1/image/800x800/040ec09b1e35df139433887a97daa66f/N/o/NoGrz_Apr21-NG_gquar_collgr_1_.webp",
  },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(category = "all") {
  const productList = document.getElementById("product-list");
  if (!productList) return;

  productList.innerHTML = "";
  const filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  filtered.forEach((p) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Panier</button>
    `;
    productList.appendChild(div);
  });
}

document.querySelectorAll("[data-category]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    displayProducts(link.dataset.category);
  });
});

window.onload = () => {
  displayProducts();
  displayCart();
};
