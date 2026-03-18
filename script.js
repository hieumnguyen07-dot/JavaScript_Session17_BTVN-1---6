const products = [
    { id: 1, name: "Bánh Chưng Tranh Khúc", price: 150000, img: "img/banhchung.webp" },
    { id: 2, name: "Giò Lụa Ước Lễ", price: 180000, img: "img/giolua.jpg" },
    { id: 3, name: "Cành Đào Nhật Tân", price: 500000, img: "img/canhdao.webp" },
    { id: 4, name: "Mứt Tết Thập Cẩm", price: 120000, img: "img/muttet.webp" },
    { id: 5, name: "Lì Xì May Mắn", price: 20000, img: "img/lixi.webp" },
    { id: 6, name: "Dưa Hấu Khắc Chữ", price: 60000, img: "img/duahau.jpg" }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

const productList = document.getElementById('product-list');
const cartList = document.getElementById('cart-list');
const totalPriceElement = document.getElementById('total-price');
const btnCheckout = document.getElementById('btn-checkout');

function renderProducts() {
    if (!productList) return;
    productList.innerHTML = "";
    products.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price.toLocaleString()}đ</p>
                <button class="btn-add" onclick="addToCart(${product.id})">Thêm vào giỏ</button>
            </div>
        `;
    });
}
function renderCart() {
    if (!cartList) return;
    cartList.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartList.innerHTML = '<li class="empty-msg">Chưa có món nào...</li>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            cartList.innerHTML += `
                <li>
                    <span class="cart-item-name">${item.name}</span>
                    <div>
                        <span class="cart-item-price">${item.price.toLocaleString()}đ</span>
                        <button class="btn-remove" onclick="removeFromCart(${index})">X</button>
                    </div>
                </li>
            `;
        });
    }

    totalPriceElement.innerText = total.toLocaleString() + "đ";
    
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push({...product});
        renderCart();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

if (btnCheckout) {
    btnCheckout.onclick = function() {
        if (cart.length > 0) {
            alert("Đã thanh toán thành công!");
            cart = [];
            localStorage.removeItem('cart');
            renderCart();
        } else {
            alert("Giỏ hàng đang trống!");
        }
    };
}
renderProducts();
renderCart();