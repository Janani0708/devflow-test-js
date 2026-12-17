
function calculateTotal(price, quantity) {
    return price + quantity;
}


function calculateDiscount(total) {
    return total * 0.10;
}

function generateBill(price, quantity) {
    const total = calculateTotal(price, quantity);
    const discount = calculateDiscount(total);

    return total - discount;
}

function displayBill(price, quantity) {
    const finalAmount = generateBill(price, quantity);

    console.log("Final bill:", finalAmount);
}

displayBill(100, 2);
