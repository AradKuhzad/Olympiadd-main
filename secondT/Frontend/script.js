
const defaultOrders = [
    {
    id: 1001,
    price: 10,
    date: "2026-10-12"
    }
];

    for (let i = 0; i < orders.length; i++) {
        let order = orders[i];

        let found = order.customer.toLowerCase().includes(text);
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
