
// =====================================
// MIT CAMPUSBITE - MAIN JAVASCRIPT
// =====================================

// Product database

const foodItems = [
    {id:1, name:"Idli Sambar", price:30, category:"Breakfast", emoji:"🍛"},
    {id:2, name:"Masala Dosa", price:45, category:"Breakfast", emoji:"🥞"},
    {id:3, name:"Vada", price:20, category:"South Indian", emoji:"🍩"},
    {id:4, name:"Pongal", price:35, category:"South Indian", emoji:"🍚"},
    {id:5, name:"Veg Meals", price:80, category:"Lunch", emoji:"🍱"},
    {id:6, name:"North Indian Thali", price:100, category:"North Indian", emoji:"🍛"},
    {id:7, name:"Paneer Butter Masala", price:90, category:"North Indian", emoji:"🥘"},
    {id:8, name:"Veg Fried Rice", price:70, category:"Fast Food", emoji:"🍚"},
    {id:9, name:"Veg Burger", price:60, category:"Fast Food", emoji:"🍔"},
    {id:10, name:"Pizza", price:100, category:"Fast Food", emoji:"🍕"},
    {id:11, name:"Samosa", price:20, category:"Snacks", emoji:"🥟"},
    {id:12, name:"Sandwich", price:40, category:"Snacks", emoji:"🥪"},
    {id:13, name:"Fresh Juice", price:35, category:"Drinks", emoji:"🧃"},
    {id:14, name:"Cold Coffee", price:50, category:"Drinks", emoji:"🥤"},
    {id:15, name:"Tea", price:15, category:"Drinks", emoji:"☕"},
    {id:16, name:"Filter Coffee", price:25, category:"Drinks", emoji:"☕"}
];

const stationeryItems = [
    {id:101, name:"Notebook", price:50, emoji:"📓"},
    {id:102, name:"Blue Pen", price:10, emoji:"🖊️"},
    {id:103, name:"Pencil", price:5, emoji:"✏️"},
    {id:104, name:"Record Book", price:80, emoji:"📔"},
    {id:105, name:"File Folder", price:30, emoji:"📁"},
    {id:106, name:"Geometry Box", price:70, emoji:"📐"}
];

let cart = JSON.parse(localStorage.getItem("mitCart")) || [];
let orders = JSON.parse(localStorage.getItem("mitOrders")) || [];
let student = JSON.parse(localStorage.getItem("mitStudent")) || null;


// =====================================
// ROOM NUMBER ALLOCATION
// =====================================

const roomSelect = document.getElementById("room-number");

for(let i = 200; i <= 400; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = "Room " + i;
    roomSelect.appendChild(option);
}


// =====================================
// STUDENT DETAILS
// =====================================

function saveStudent() {

    const name = document.getElementById("student-name").value.trim();
    const usn = document.getElementById("student-usn").value.trim();
    const department = document.getElementById("department").value;
    const room = document.getElementById("room-number").value;

    if(!name || !usn || !department || !room) {
        alert("Please fill all student details!");
        return;
    }

    student = {
        name,
        usn,
        department,
        room
    };

    localStorage.setItem("mitStudent", JSON.stringify(student));

    document.getElementById("student-message").textContent =
        "Student details saved successfully!";

    document.getElementById("student-message").style.color = "green";
}


// Restore saved student details

function loadStudent() {

    if(student) {
        document.getElementById("student-name").value = student.name;
        document.getElementById("student-usn").value = student.usn;
        document.getElementById("department").value = student.department;
        document.getElementById("room-number").value = student.room;

        document.getElementById("student-message").textContent =
            "Saved student profile loaded.";
    }
}


// =====================================
// DISPLAY FOOD PRODUCTS
// =====================================

function displayFood(items) {

    const foodList = document.getElementById("food-list");

    foodList.innerHTML = "";

    items.forEach(item => {

        foodList.innerHTML += `
            <div class="product-card">

                <div class="product-emoji">${item.emoji}</div>

                <h3>${item.name}</h3>

                <p>${item.category}</p>

                <div class="price">₹${item.price}</div>

                <button onclick="addToCart(${item.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}


// =====================================
// CATEGORY FILTER
// =====================================

function showCategory(category) {

    if(category === "all") {
        displayFood(foodItems);
    } else {
        const filtered = foodItems.filter(
            item => item.category === category
        );

        displayFood(filtered);
    }
}


// =====================================
// DISPLAY STATIONERY
// =====================================

function displayStationery() {

    const list = document.getElementById("stationery-list");

    list.innerHTML = "";

    stationeryItems.forEach(item => {

        list.innerHTML += `
            <div class="product-card">

                <div class="product-emoji">${item.emoji}</div>

                <h3>${item.name}</h3>

                <div class="price">₹${item.price}</div>

                <button onclick="addToCart(${item.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}


// =====================================
// ADD PRODUCTS TO CART
// =====================================

function addToCart(id) {

    const allProducts = [...foodItems, ...stationeryItems];

    const product = allProducts.find(item => item.id === id);

    if(!product) return;

    const existing = cart.find(item => item.id === id);

    if(existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();

    alert(product.name + " added to cart!");
}


// =====================================
// ADD PRINTING ORDER
// =====================================

function addPrintOrder() {

    const fileInput = document.getElementById("print-file");
    const copies = Number(document.getElementById("copies").value);
    const pages = Number(document.getElementById("pages").value);
    const type = document.getElementById("print-type").value;

    if(!fileInput.files.length) {
        alert("Please select a document!");
        return;
    }

    if(pages < 1 || copies < 1 ||
       !Number.isInteger(pages) || !Number.isInteger(copies)) {
        alert("Enter valid pages and copies!");
        return;
    }

    const file = fileInput.files[0];

    const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png"
    ];

    if(!allowedTypes.includes(file.type)) {
        alert("Please select a PDF, JPG or PNG file.");
        return;
    }

    const rate = type === "bw" ? 2 : 10;
    const total = pages * copies * rate;

    const printItem = {
        id: Date.now(),
        name: "Printing: " + file.name,
        price: total,
        quantity: 1,
        emoji: "🖨️",
        details: `${pages} pages × ${copies} copies`,
        type: type === "bw" ? "Black & White" : "Colour"
    };

    cart.push(printItem);

    saveCart();

    document.getElementById("print-message").textContent =
        "Printing request added! Amount: ₹" + total;

    fileInput.value = "";
}


// =====================================
// SAVE CART
// =====================================

function saveCart() {

    localStorage.setItem("mitCart", JSON.stringify(cart));

    displayCart();
}


// =====================================
// DISPLAY CART
// =====================================

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if(cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>
                    <h3>${item.emoji} ${item.name}</h3>
                    <p>₹${item.price} × ${item.quantity}</p>
                    ${item.details ? `<p>${item.details} (${item.type})</p>` : ""}
                    <strong>₹${itemTotal}</strong>
                </div>

                <div class="cart-actions">

                    <button onclick="changeQuantity(${index}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                    <button class="remove-btn"
                        onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

            </div>
        `;
    });

    document.getElementById("total").textContent = total;
    document.getElementById("cart-count").textContent = count;
}


// =====================================
// CHANGE QUANTITY
// =====================================

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if(cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
}


// =====================================
// REMOVE ITEM
// =====================================

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();
}


// =====================================
// PLACE ORDER
// =====================================

function placeOrder() {

    if(!student) {
        alert("Please save your student details first!");
        location.href = "#student";
        return;
    }

    if(cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const order = {

        orderId: "MIT" + Date.now(),

        student: {...student},

        items: cart.map(item => ({...item})),

        total: total,

        status: "Pending",

        date: new Date().toLocaleString(),

        deliveryEstimate: "Within 10 minutes"

    };

    orders.unshift(order);

    localStorage.setItem("mitOrders", JSON.stringify(orders));

    cart = [];

    saveCart();

    document.getElementById("success-message").innerHTML = `
        <strong>Order ID:</strong> ${order.orderId}<br>
        <strong>Student:</strong> ${student.name}<br>
        <strong>Room:</strong> ${student.room}<br>
        <strong>Total:</strong> ₹${total}
    `;

    document.getElementById("success").hidden = false;

    document.getElementById("success").scrollIntoView({
        behavior: "smooth"
    });

    displayOrders();
}


// =====================================
// ORDER HISTORY
// =====================================

function displayOrders() {

    const history = document.getElementById("order-history");

    history.innerHTML = "";

    if(orders.length === 0) {
        history.innerHTML = "<p>No orders placed yet.</p>";
        return;
    }

    orders.forEach(order => {

        const items = order.items.map(item =>
            `${item.name} × ${item.quantity}`
        ).join(", ");

        const canCancel = order.status === "Pending";

        history.innerHTML += `

            <div class="order-card">

                <h3>Order ID: ${order.orderId}</h3>

                <p><strong>Student:</strong> ${order.student.name}</p>

                <p><strong>USN:</strong> ${order.student.usn}</p>

                <p><strong>Department:</strong> ${order.student.department}</p>

                <p><strong>Delivery Room:</strong> ${order.student.room}</p>

                <p><strong>Items:</strong> ${items}</p>

                <p><strong>Total:</strong> ₹${order.total}</p>

                <p><strong>Date:</strong> ${order.date}</p>

                <p><strong>Estimated delivery:</strong> ${order.deliveryEstimate}</p>

                <span class="status ${order.status.toLowerCase()}">
                    ${order.status}
                </span>

                ${canCancel ? `
                    <br>
                    <button class="cancel-btn"
                        onclick="cancelOrder('${order.orderId}')">
                        Cancel Order
                    </button>
                ` : ""}

            </div>
        `;
    });
}


// =====================================
// CANCEL ORDER
// =====================================

function cancelOrder(orderId) {

    const confirmCancel = confirm(
        "Are you sure you want to cancel this order?"
    );

    if(!confirmCancel) return;

    const order = orders.find(o => o.orderId === orderId);

    if(!order || order.status !== "Pending") {
        alert("This order cannot be cancelled now.");
        return;
    }

    order.status = "Cancelled";

    localStorage.setItem("mitOrders", JSON.stringify(orders));

    alert("Your order has been cancelled successfully!");

    displayOrders();
}


// =====================================
// VIEW ORDERS
// =====================================

function goToOrders() {

    document.getElementById("orders").scrollIntoView({
        behavior: "smooth"
    });
}


// =====================================
// INITIALIZE WEBSITE
// =====================================

displayFood(foodItems);
displayStationery();
displayCart();
loadStudent();
displayOrders();
