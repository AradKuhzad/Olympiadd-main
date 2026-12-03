
const defaultOrders = [
    {
    id: 1001,
    price: 10,
    date: "2026-10-12"
    }
];
let orders;
async function loadOrders() {
    try {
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
    

    for (let i = 0; i < orders.length; i++) {
        let order = orders[i];

        let found =     let status = document.getElementById("filter").value;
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
