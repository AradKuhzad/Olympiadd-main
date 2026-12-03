const table = document.getElementById("ordersTable");
const form = document.getElementById("orderForm");

let editId = null;

const defaultOrders = [
    {
    id: 1001,
    customer: "آراد",
    product: "لپتاپ",
    quantity: 2,
    price: 10,
    date: "2026-10-12"
    }
];

let orders;
async function loadOrders() {
    try {
    const response = await fetch("./../Database/order.json")
     if (!response.ok) {
        throw new Error("Something went wrong")
     }
     orders = await response.json()   
    } catch (error) {
        orders = defaultOrders;
        console.error(error)
    }
     ShowOrder();
    }
    


function ShowOrder() {
    table.innerHTML = "";

    let text = document.getElementById("search").value.toLowerCase();
    let status = document.getElementById("filter").value;

    for (let i = 0; i < orders.length; i++) {
        let order = orders[i];

        let found = order.customer.toLowerCase().includes(text);
        if (found && (status === "All" || order.status === status)) {
            let row = document.createElement("tr");
            row.innerHTML = `
                <td>${order.id}</td>
                <td>${order.customer}</td>
                <td>${order.product}</td>
                <td>${order.quantity}</td>
                <td>${order.price}</td>
                <td>${order.status}</td>
                <td>${order.date}</td>
                <td><button onclick="editOrder(${order.id}>Edit</button>"</td>
                `;
                table.appendChild(row);
            }
        }
    }














    loadOrders();
