// Câu 1: Constructor Product
let Product = function (id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Tạo mảng products (ít nhất 6 sản phẩm, 2 danh mục)
let products = [];

products.push(new Product(1, "iPhone 15", 30000000, 10, "Phone", true));
products.push(new Product(2, "Samsung S24", 25000000, 5, "Phone", true));
products.push(new Product(3, "AirPods Pro", 6000000, 0, "Accessories", true));
products.push(new Product(4, "Sạc nhanh 65W", 800000, 20, "Accessories", true));
products.push(new Product(5, "Macbook M3", 45000000, 3, "Laptop", true));
products.push(new Product(6, "Chuột Logitech", 500000, 15, "Accessories", false));

console.log("===== Danh sách sản phẩm ban đầu =====");
console.log(products);

// Câu 3: Mảng mới chỉ chứa name, price
let namePriceList = products.map(e => ({
    name: e.name,
    price: e.price
}));
console.log("Câu 3:", namePriceList);

// Câu 4: Lọc sản phẩm còn hàng (quantity > 0)
let inStockProducts = products.filter(e => e.quantity > 0);
console.log("Câu 4:", inStockProducts);

// Câu 5: Có ít nhất 1 sản phẩm giá trên 30.000.000?
let hasExpensiveProduct = products.some(e => e.price > 30000000);
console.log("Câu 5:", hasExpensiveProduct);

// Câu 6: Tất cả sản phẩm danh mục "Accessories" có đang bán không?
let allAccessoriesAvailable = products
    .filter(e => e.category === "Accessories")
    .every(e => e.isAvailable === true);
console.log("Câu 6:", allAccessoriesAvailable);

// Câu 7: Tính tổng giá trị kho (price × quantity)
let totalInventoryValue = products.reduce((sum, e) => {
    return sum + (e.price * e.quantity);
}, 0);
console.log("Câu 7:", totalInventoryValue);

// Câu 8: for...of in Tên – Danh mục – Trạng thái
console.log("Câu 8:");
for (const p of products) {
    console.log(`Tên: ${p.name} - Danh mục: ${p.category} - Trạng thái: ${p.isAvailable}`);
}

// Câu 9: for...in in tên thuộc tính và giá trị
console.log("Câu 9:");
for (const index in products) {
    console.log("Sản phẩm", Number(index) + 1);
    for (const key in products[index]) {
        console.log(key + ":", products[index][key]);
    }
}

// Câu 10: Danh sách tên sản phẩm đang bán và còn hàng
let sellingAndInStock = products
    .filter(e => e.isAvailable === true && e.quantity > 0)
    .map(e => e.name);

console.log("Câu 10:", sellingAndInStock);
let content = document.getElementById("content");

function renderCard(title, data) {
    let div = document.createElement("div");
    div.className = "card";

    let h2 = document.createElement("h2");
    h2.innerText = title;
    div.appendChild(h2);

    if (Array.isArray(data)) {
        let ul = document.createElement("ul");
        data.forEach(item => {
            let li = document.createElement("li");

            if (typeof item === "object") {
                li.innerText =
                    `ID: ${item.id} | Tên: ${item.name} | Giá: ${item.price} | SL: ${item.quantity} | Danh mục: ${item.category} | Bán: ${item.isAvailable}`;
            } else {
                li.innerText = item;
            }

            ul.appendChild(li);
        });
        div.appendChild(ul);
    } else {
        div.innerHTML += `<p class="value">${data}</p>`;
    }

    content.appendChild(div);
}

// ===== HIỂN THỊ ĐỦ 10 CÂU =====
renderCard("Câu 1 & 2: Danh sách sản phẩm ban đầu", products);
renderCard("Câu 3: Name & Price", namePriceList);
renderCard("Câu 4: Sản phẩm còn hàng", inStockProducts);
renderCard("Câu 5: Có SP > 30tr?", hasExpensiveProduct);
renderCard("Câu 6: Accessories đều đang bán?", allAccessoriesAvailable);
renderCard("Câu 7: Tổng giá trị kho", totalInventoryValue);
renderCard("Câu 10: SP đang bán & còn hàng", sellingAndInStock);
