const table = document.getElementById("ordersTable");
const form = document.getElementById("orderForm");

let editId = null;
let orders = [];

const defaultOrders = [
    {
        id: 1001,
        customer: "آراد",
        product: "لپتاپ",
        quantity: 2,
        price: 10,
        status: "Pending",
        date: "2026-10-12"
    }
];


async function loadOrders() {
    try {
        const response = await fetch("./../Database/order.json");

        if (!response.ok) {
            throw new Error("Failed to load orders");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid JSON format");
        }

        orders = data.map(order => ({
            ...order,
            status: order.status || "Pending"
        }));

    } catch (error) {
        orders = [...defaultOrders];
        console.error(error);
    }

    showOrders();
}


function showOrders() {
    table.innerHTML = "";

    const text = document.getElementById("search").value.toLowerCase();
    const status = document.getElementById("filter").value;

    for (let i = 0; i < orders.length; i++) {
        const order = orders[i];

        const found = order.customer.toLowerCase().includes(text);

        if (found && (status === "All" || order.status === status)) {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${order.id}</td>
                <td>${order.customer}</td>
                <td>${order.product}</td>
                <td>${order.quantity}</td>
                <td>${order.price}</td>
                <td>${order.status}</td>
                <td>${order.date}</td>
                <td>
                    <button type="button" onclick="editOrder(${order.id})">
                        Edit
                    </button>
                </td>
            `;

            table.appendChild(row);
        }
    }
}


document.getElementById("search").addEventListener("input", showOrders);


document.getElementById("filter").addEventListener("change", showOrders);


document.getElementById("addbtn").addEventListener("click", function() {
    editId = null;
    form.reset();
    form.classList.remove("hidden");
});


function editOrder(id) {
    const order = orders.find(item => item.id === id);

    if (!order) return;

    editId = id;

    document.getElementById("customer").value = order.customer;
    document.getElementById("product").value = order.product;
    document.getElementById("quantity").value = order.quantity;
    document.getElementById("price").value = order.price;
    document.getElementById("status").value = order.status;
    document.getElementById("date").value = order.date;

    form.classList.remove("hidden");
}


form.addEventListener("submit", function(event) {
    event.preventDefault();

    const order = {
        customer: document.getElementById("customer").value.trim(),
        product: document.getElementById("product").value.trim(),
        quantity: Number(document.getElementById("quantity").value),
        price: Number(document.getElementById("price").value),
        status: document.getElementById("status").value,
        date: document.getElementById("date").value
    };

    if (
        !order.customer ||
        !order.product ||
        !order.date ||
        !Number.isFinite(order.quantity) ||
        !Number.isFinite(order.price) ||
        order.quantity <= 0 ||
        order.price < 0
    ) {
        alert("Please enter valid information.");
        return;
    }

    if (editId === null) {

        order.id = orders.length > 0
            ? Math.max(...orders.map(item => item.id)) + 1
            : 1001;

        orders.push(order);

    } else {

        const index = orders.findIndex(item => item.id === editId);

        if (index !== -1) {
            orders[index] = {
                ...order,
                id: editId
            };
        }

        editId = null;
    }

    form.reset();
    form.classList.add("hidden");

    showOrders();
});


document.getElementById("cancelBtn").addEventListener("click", function() {
    editId = null;
    form.reset();
    form.classList.add("hidden");
});


loadOrders();
