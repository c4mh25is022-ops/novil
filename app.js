const foods = [
    {
        name: "Veg Burger",
        price: 50,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        name: "Pizza",
        price: 100,
        image: "https://images.unsplash.com/photo- pizza"
    },
    {
        name: "Masala Dosa",
        price: 60,
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500"
    },
    {
        name: "Veg Fried Rice",
        price: 80,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
        name: "Sandwich",
        price: 40,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
        name: "French Fries",
        price: 50,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    }
];

let cart = [];
let orders = [];

function displayFoods() {
    const list = document.getElementById("food-list");

    list.innerHTML = foods.map((food, index) => `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">
            <h3>${food.name}</h3>
            <p>Price: ₹${food.price}</p>
            <button onclick="addToCart(${index})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(index) {
    const food = foods[index];
    const item = cart.find(x => x.name === food.name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({...food, quantity: 1});
    }

    updateCart();
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function updateCart() {
    const container = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        container.innerHTML = cart.map((item, index) => {
            total += item.price * item.quantity;
            count += item.quantity;

            return `
                <div class="cart-row">
                    <span>${item.name} - ₹${item.price}</span>
                    <span>
                        <button onclick="changeQuantity(${index}, -1)">-</button>
                        ${item.quantity}
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </span>
                    <b>₹${item.price * item.quantity}</b>
                </div>
            `;
        }).join("");
    }

    document.getElementById("total").innerText = total;
    document.getElementById("cart-count").innerText = count;
}

function placeOrder() {
    const name = document.getElementById("student-name").value.trim();
    const studentId = document.getElementById("student-id").value.trim();
    const pickup = document.getElementById("pickup-time").value;

    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    if (!name || !studentId || !pickup) {
        alert("Please fill all the details!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const order = {
        number: orders.length + 1,
        name: name,
        studentId: studentId,
        pickup: pickup,
        items: cart.map(item => ({...item})),
        total: total
    };

    orders.push(order);

    alert("Order placed successfully!");

    cart = [];
    updateCart();

    document.getElementById("student-name").value = "";
    document.getElementById("student-id").value = "";
    document.getElementById("pickup-time").value = "";

    displayOrders();
}

function displayOrders() {
    const history = document.getElementById("order-history");

    history.innerHTML = orders.map(order => `
        <div class="order-card">
            <h3>Order #${order.number}</h3>
            <p>Student: ${order.name}</p>
            <p>College ID: ${order.studentId}</p>
            <p>Pickup Time: ${order.pickup}</p>
            <p>Items: ${order.items.map(item =>
                item.name + " x " + item.quantity
            ).join(", ")}</p>
            <h3>Total: ₹${order.total}</h3>
            <p> Status: Order Placed</p>
        </div>
    `).join("");
}

displayFoods();
updateCart();