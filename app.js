// Giỏ hàng gốc của khách hàng lưu trên hệ thống
let globalCart = {
    userId: "U123",
    totalPrice: 1500,
    items: ["Laptop", "Chuột không dây"],
    metadata: { isLocked: false } // Thuộc tính nested (lồng nhau)
};

// ------ Code cũ --------
// function previewCheckout(cartData, newDiscountAmount, extraGift) {
//     // LỖI NGHIÊM TRỌNG: Gán trực tiếp Object dẫn đến truyền tham chiếu
//     let tempCart = cartData; 
    
//     // Thay đổi trên giỏ hàng tạm
//     tempCart.totalPrice = tempCart.totalPrice - newDiscountAmount;
//     tempCart.items.push(extraGift);
//     tempCart.metadata.isLocked = true;
    
//     return tempCart; // Trả về giỏ hàng xem trước
// }

// -------- Code mới ---------
function previewCheckout(cart, discount, extraGift) {
    // Sử dụng Deep Copy structuredClone()
    const temp = structuredClone(cart);
    applyDiscount(temp, discount);
    applyExtraGift(temp, extraGift);
    isLocked(temp);
    return temp;
}

function applyDiscount(cart, discount) {
    return cart.totalPrice = cart.totalPrice - discount;
}

function applyExtraGift(cart, extraGift) {
    return cart.items = [...cart.items, extraGift];
}

function isLocked(cart) {
    return cart.metadata.isLocked = true;
}

// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
console.log("1. Giỏ hàng gốc TRƯỚC khi xem trước:", JSON.stringify(globalCart));

// Khách hàng bấm xem trước: Giảm 200k và tặng "Bàn di chuột"
let previewResult = previewCheckout(globalCart, 200, "Bàn di chuột");
console.log("2. Giỏ hàng xem trước (Hiển thị cho khách):", JSON.stringify(previewResult));

// LỖI: Giỏ hàng gốc đã bị thay đổi (Bị trừ tiền, thêm quà, khóa giỏ) dù chưa thanh toán!
console.log("3. Giỏ hàng gốc SAU khi xem trước (BỊ LỖI!):", JSON.stringify(globalCart));

// -------- Kết quả trước khi sửa code -----------
// 1. Giỏ hàng gốc TRƯỚC khi xem trước: {"userId":"U123","totalPrice":1500,"items":["Laptop","Chuột không dây"],"metadata":{"isLocked":false}}
// 2. Giỏ hàng xem trước (Hiển thị cho khách): {"userId":"U123","totalPrice":1300,"items":["Laptop","Chuột không dây","Bàn di chuột"],"metadata":{"isLocked":true}}
// 3. Giỏ hàng gốc SAU khi xem trước (BỊ LỖI!): {"userId":"U123","totalPrice":1300,"items":["Laptop","Chuột không dây","Bàn di chuột"],"metadata":{"isLocked":true}}

// ------- Kết quả sau khi sửa code -----------
// 1. Giỏ hàng gốc TRƯỚC khi xem trước: {"userId":"U123","totalPrice":1500,"items":["Laptop","Chuột không dây"],"metadata":{"isLocked":false}}
// 2. Giỏ hàng xem trước (Hiển thị cho khách): {"userId":"U123","totalPrice":1300,"items":["Laptop","Chuột không dây","Bàn di chuột"],"metadata":{"isLocked":true}}
// 3. Giỏ hàng gốc SAU khi xem trước (BỊ LỖI!): {"userId":"U123","totalPrice":1500,"items":["Laptop","Chuột không dây"],"metadata":{"isLocked":false}}