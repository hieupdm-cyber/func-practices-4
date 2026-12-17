Làm mentor cho tôi nhé
Được. Tôi sẽ đóng vai Mentor / Tester, còn bạn là Software Engineer chịu trách nhiệm phân tích và sửa lỗi hệ thống ShopBug.

Tôi sẽ tuân thủ các nguyên tắc sau:
1. Không viết code thay bạn: Bạn sẽ tự phân tích, thiết kế và triển khai.
2. Không đi trước tiến độ: Chỉ làm việc ở bước bạn yêu cầu.
3. Mentor bằng câu hỏi: Tôi sẽ đặt câu hỏi gợi mở để bạn tự tìm ra vấn đề trước khi đưa ra lời giải thích.
4. Review như Tech Lead: Tôi sẽ phản biện logic, chỉ ra lỗ hổng và đánh giá chất lượng code.
5. Tester khó tính: Tôi sẽ tạo các tình huống kiểm thử để tìm lỗi, đặc biệt là lỗi đột biến dữ liệu ở các tầng lồng nhau.
6. Chuẩn bị bảo vệ: Tôi sẽ giúp bạn hiểu bản chất để trả lời vấn đáp, không học thuộc máy móc.
Nguyên tắc làm việc: Không tiết lộ đáp án trước khi bạn tự thử. Nếu bạn sai, tôi sẽ giải thích tại sao và gợi ý hướng sửa thay vì lập tức đưa code hoàn chỉnh.

unction previewCheckout(cart, discount, extraGift) {
    const temp = [...cart];
    applyDiscount(temp, discount);
    applyExtraGift(temp, extraGift);
}

function applyDiscount(cart, discount) {
    return cart.totalPrice - discount;
}

function applyExtraGift(cart, extraGift) {
    return cart.items.push(extraGift);
}
Tôi sẽ review đoạn code này như Tech Lead. Chưa sửa code thay bạn nhé.

1. Những vấn đề tôi phát hiện
Có 4 vấn đề cần bạn xem xét:

Vị trí

Vấn đề

Mức độ

const temp = [...cart]

Spread đang được dùng như thể cart là Array

Nghiêm trọng

applyDiscount()

Chỉ tính toán rồi return kết quả, chưa cập nhật temp

Cần xử lý

applyExtraGift()

cart.items.push() làm thay đổi mảng gốc nếu vẫn dùng chung reference

Nghiêm trọng

previewCheckout()

Không return kết quả xem trước

Thiếu chức năng

2. Mentor challenge
Tôi muốn bạn tự suy nghĩ và trả lời 3 câu hỏi:

Câu 1. cart của bạn là Object hay Array? Nhìn vào cấu trúc globalCart trong đề bài, bạn có thấy const temp = [...cart] phù hợp không?

Câu 2. Giả sử bạn sử dụng:

const temp = { ...cart };

Thì:

temp.totalPrice có dùng chung reference với cart.totalPrice không?

temp.items có dùng chung reference với cart.items không?

temp.metadata có dùng chung reference với cart.metadata không?

Câu 3. Trong applyExtraGift(), tại sao push() có thể làm thay đổi dữ liệu gốc dù bạn đã sử dụng Spread Operator?

3. Yêu cầu tiếp theo
Hãy trả lời 3 câu hỏi trên trước khi sửa code.

Tôi muốn bạn hiểu rõ Shallow Copy và Reference Sharing trước khi chuyển sang Deep Copy.

Chưa cần viết lại hàm.

function previewCheckout(cart, discount, extraGift) {
    const temp = {...cart};
    applyDiscount(temp, discount);
    applyExtraGift(temp, extraGift);
    return temp;
}

function applyDiscount(cart, discount) {
    return cart.totalPrice = cart.totalPrice - discount;
}

function applyExtraGift(cart, extraGift) {
    return cart.items.concat(extraGift);
}
Tiến bộ tốt! Bạn đã sửa được 2 vấn đề quan trọng: sử dụng Spread Operator đúng với Object và thêm return temp.

Tuy nhiên, phiên bản hiện tại vẫn chưa hoạt động đúng như mong muốn. Tôi sẽ review từng phần.

1. Code review
Thành phần

Đánh giá

Nhận xét

{...cart}

Đúng

Tạo Object mới nhưng chỉ Shallow Copy

applyDiscount()

Đúng

Cập nhật totalPrice của Object mới

applyExtraGift()

Chưa đúng

concat() trả về Array mới nhưng bạn chưa gán kết quả

return temp

Đúng

Trả về giỏ hàng xem trước

2. Vấn đề cần suy nghĩ
Tôi muốn bạn chú ý dòng này:

return cart.items.concat(extraGift);

concat() không thay đổi Array ban đầu. Nó trả về một Array mới.

Nhưng nếu bạn không sử dụng kết quả trả về thì chuyện gì xảy ra?

Ví dụ:

const original = ["Laptop", "Mouse"];
const result = original.concat("Keyboard");

original hiện có bao nhiêu phần tử?

result hiện có bao nhiêu phần tử?

3. Thử thách quan trọng hơn: Shallow Copy
Giả sử bạn đã sửa được vấn đề concat().

Tôi muốn bạn kiểm tra thêm hai thuộc tính:

temp.items
temp.metadata

Với cách copy hiện tại:

const temp = {...cart};

Nếu bạn thực hiện:

temp.metadata.isLocked = true;

Liệu cart.metadata.isLocked có bị thay đổi không?

Đây mới chính là cái bẫy của bài thực hành.

4. Nhiệm vụ tiếp theo
Chưa cần chuyển sang Deep Copy.

Hãy làm 2 việc:

Tự sửa applyExtraGift() để kết quả được cập nhật vào giỏ hàng tạm.

Giải thích tại sao temp.metadata.isLocked = true vẫn có thể làm thay đổi globalCart.metadata.isLocked.

Tôi sẽ review tiếp trước khi cho bạn chuyển sang Bước 3: Deep Copy.

function applyExtraGift(cart, extraGift) {
    return cart.items = [...cart.items, extraGift];
}
Đạt yêu cầu phần Array
Tốt! Đây là một cách giải quyết hợp lý.

function applyExtraGift(cart, extraGift) {
    return cart.items = [...cart.items, extraGift];
}

1. Code review
Bạn đang kết hợp hai thao tác:

[...cart.items, extraGift]: Tạo một Array mới, không thay đổi Array cũ.

cart.items = ...: Gán Array mới vào thuộc tính items của Object cart.

Vì temp đã được tạo bằng Shallow Copy nên việc thay thế thuộc tính temp.items không làm thay đổi globalCart.items.

2. Nhưng vẫn còn một lỗ hổng
Hãy nhìn lại:

const temp = { ...cart };

Giả sử tiếp theo bạn thực hiện:

temp.metadata.isLocked = true;

Bạn có nghĩ globalCart.metadata.isLocked vẫn sẽ bị thay đổi không?

Câu hỏi bảo vệ:

Tại sao temp.items = [...] không ảnh hưởng đến cart.items, nhưng temp.metadata.isLocked = true lại có thể ảnh hưởng đến cart.metadata.isLocked?

Đây là đặc điểm của Shallow Copy hay Deep Copy?

3. Đánh giá hiện tại
Tiêu chí

Trạng thái

Copy Object bằng Spread

Đạt

Cập nhật totalPrice

Đạt

Tạo Array mới cho items

Đạt

Bảo vệ Object nested metadata

Chưa đạt

Deep Copy toàn bộ giỏ hàng

Chưa đạt

Chưa được nghiệm thu. Hãy giải thích hai câu hỏi trên. Sau đó chúng ta sẽ thiết kế phương án Deep Copy.

walk me through
Được. Tôi sẽ walk you through từng bước như một buổi Pair Programming. Tôi sẽ giải thích bản chất, đưa ví dụ nhỏ, rồi để bạn tự dự đoán kết quả trước khi đi tiếp.

Chúng ta bắt đầu từ vấn đề quan trọng nhất: Tại sao Shallow Copy bảo vệ được items nhưng không bảo vệ được metadata?

Step 1. Hiểu cấu trúc dữ liệu ban đầu
Giả sử globalCart có cấu trúc:

let globalCart = {
    userId: "U123",
    totalPrice: 1500,
    items: ["Laptop", "Chuột không dây"],
    metadata: {
        isLocked: false
    }
};

Có hai loại dữ liệu:

Primitive: userId, totalPrice, isLocked.

Reference: items (Array), metadata (Object).

Lưu ý: isLocked là primitive, nhưng nó nằm bên trong một Object.

Step 2. Điều gì xảy ra khi Shallow Copy?
const temp = { ...globalCart };

Spread Operator tạo một Object mới, nhưng chỉ sao chép các thuộc tính ở tầng đầu tiên.

Hãy hình dung bộ nhớ như sau:

Trước khi copy

globalCart

Object gốc

totalPrice: 1500

items → Array A

metadata → Object B

Sau khi copy

globalCart

totalPrice: 1500

items → Array A

metadata → Object B

temp

totalPrice: 1500

items → Array A

metadata → Object B

Hai Object ngoài khác nhau, nhưng cùng tham chiếu đến Array A và Object B.

Điều quan trọng:

temp và globalCart là hai Object khác nhau.

temp.items và globalCart.items vẫn tham chiếu cùng một Array.

temp.metadata và globalCart.metadata vẫn tham chiếu cùng một Object.

Step 3. Tại sao items của bạn đã an toàn?
Bạn viết:

cart.items = [...cart.items, extraGift];

Giả sử cart chính là temp.

Điều gì xảy ra?

Spread tạo một Array mới.

Array mới chứa các phần tử cũ và extraGift.

Bạn gán Array mới vào temp.items.

globalCart.items vẫn trỏ đến Array cũ.

Đây là cách bạn đã cắt đứt liên kết tham chiếu ở thuộc tính items.

Step 4. Tại sao metadata vẫn bị lỗi?
Giả sử bạn viết:

temp.metadata.isLocked = true;

JavaScript sẽ:

Truy cập Object mà temp.metadata đang tham chiếu đến.

Thay đổi thuộc tính isLocked của Object đó.

Vì globalCart.metadata cũng tham chiếu đến chính Object đó, dữ liệu gốc bị thay đổi.

Đó chính là Data Mutation ngoài ý muốn.

Step 5. Kiểm tra kiến thức của bạn
Bây giờ tôi muốn bạn tự dự đoán kết quả. Chưa chạy code nhé.

Mini knowledge check

3/3 câu
Câu 1. Sau khi chạy `const temp = {...globalCart}`, hai biến temp và globalCart có phải cùng một Object không?


Có

Không
Chính xác

Spread tạo một Object mới ở tầng ngoài.

Câu 2. Sau khi chạy `temp.metadata.isLocked = true`, globalCart.metadata.isLocked sẽ thế nào?


Vẫn là false

Trở thành true
Chính xác

Hai Object cùng tham chiếu đến một metadata Object.

Câu 3. Nếu chạy `temp.items = [...temp.items, 'Gift']`, globalCart.items có thêm Gift không?


Có

Không
Chính xác

Bạn thay thế thuộc tính items trên temp bằng một Array mới.

Sau khi hoàn thành, chúng ta sẽ sang bước tiếp theo: tự thiết kế Deep Copy cho metadata và toàn bộ giỏ hàng, thay vì chỉ vá từng thuộc tính riêng lẻ.

hoàn thành
3/3 câu chính xác Xuất sắc! Bạn đã hiểu đúng cơ chế Shallow Copy và Reference Sharing.

1. Tổng kết kiến thức
Kiến thức

Kết quả

Spread tạo Object mới

Hiểu đúng

Primitive được sao chép giá trị

Hiểu đúng

Nested Object vẫn dùng chung reference

Hiểu đúng

Gán Array mới giúp tránh mutation

Hiểu đúng

2. Chuyển sang thử thách tiếp theo: Deep Copy
Bây giờ hãy quay lại bài ShopBug.

Mục tiêu là:

temp phải là Object độc lập với globalCart.

temp.items phải là Array độc lập.

temp.metadata phải là Object độc lập.

Thay đổi bất kỳ tầng dữ liệu nào trong temp cũng không ảnh hưởng globalCart.

Có ba hướng bạn có thể nghiên cứu:

JSON.parse(JSON.stringify(cart))

structuredClone(cart)

Tự viết hàm Deep Copy bằng đệ quy.

Câu hỏi của Mentor:

Nếu bài toán chỉ sử dụng các kiểu dữ liệu thông thường như String, Number, Boolean, Array và Object lồng nhau, bạn muốn thử phương pháp nào trước?

Tôi khuyên bạn tự chọn và giải thích lý do. Chưa cần viết code ngay.

Hướng 1 là như nào, 2 như nào?
Hai hướng này đều giúp bạn tạo Deep Copy, nhưng cơ chế hoạt động và giới hạn khác nhau. Tôi sẽ giải thích bằng chính bài toán ShopBug.

1. Hướng 1: JSON.parse(JSON.stringify(cart))
Đây là kỹ thuật Deep Copy truyền thống trong JavaScript.

Nó thực hiện hai thao tác:

JSON.stringify(cart): Chuyển Object thành chuỗi JSON.

JSON.parse(...): Chuyển chuỗi JSON trở lại thành một Object mới.

Ví dụ:

const original = {
    userId: "U123",
    totalPrice: 1500,
    items: ["Laptop", "Mouse"],
    metadata: {
        isLocked: false
    }
};

const copy = JSON.parse(JSON.stringify(original));

Kết quả:

copy là Object mới.

copy.items là Array mới.

copy.metadata là Object mới.

Thử thay đổi:

copy.metadata.isLocked = true;
copy.items.push("Keyboard");

console.log(original.metadata.isLocked); // false
console.log(original.items); // ["Laptop", "Mouse"]

Ưu điểm
Dễ hiểu, dễ triển khai.

Deep Copy được các Object/Array chứa dữ liệu JSON thông thường.

Không cần tự viết thuật toán đệ quy.

Nhược điểm
Không bảo toàn được một số kiểu dữ liệu đặc biệt:

Kiểu dữ liệu

Kết quả

String, Number, Boolean

Giữ nguyên

Array, Object

Copy

Date

Chuyển thành String

undefined

Bị loại bỏ trong Object

Function

Bị loại bỏ

Map, Set

Không được bảo toàn

Circular Reference

Gây lỗi

Ví dụ với Date:

const original = {
    createdAt: new Date()
};

const copy = JSON.parse(JSON.stringify(original));

console.log(copy.createdAt instanceof Date); // false

2. Hướng 2: structuredClone(cart)
Đây là API có sẵn trong JavaScript hiện đại, được thiết kế để tạo bản sao độc lập của dữ liệu có cấu trúc.

Ví dụ:

const original = {
    userId: "U123",
    totalPrice: 1500,
    items: ["Laptop", "Mouse"],
    metadata: {
        isLocked: false
    }
};

const copy = structuredClone(original);

Kiểm tra:

copy.metadata.isLocked = true;
copy.items.push("Keyboard");

console.log(original.metadata.isLocked); // false
console.log(original.items); // ["Laptop", "Mouse"]

Kết quả tương tự hướng 1, nhưng có nhiều ưu điểm hơn.

Ưu điểm
Hỗ trợ Date.

Hỗ trợ Map, Set.

Hỗ trợ Array và Object lồng nhau.

Hỗ trợ Circular Reference.

Không cần chuyển đổi qua JSON String.

Nhược điểm
Không clone được Function.

Không clone được một số kiểu dữ liệu như DOM Node.

Một số thuộc tính đặc biệt như getter/setter, descriptor và prototype tùy chỉnh không được bảo toàn đầy đủ.

Có thể phát sinh DataCloneError với dữ liệu không hỗ trợ.

3. So sánh trực tiếp
Tiêu chí

JSON Method

structuredClone

Object thông thường

Có

Có

Nested Array

Có

Có

Nested Object

Có

Có

Date

Mất kiểu Date

Giữ Date

Map / Set

Không bảo toàn

Có

Circular Reference

Lỗi

Có

Function

Không hỗ trợ

Không hỗ trợ

Cách sử dụng

Hai bước

Một bước

4. Áp dụng vào ShopBug
Hai phương pháp đều có thể thay thế dòng Shallow Copy hiện tại:

const temp = { ...cart };

Về mặt ý tưởng:

Hướng 1

const temp = JSON.parse(JSON.stringify(cart));

Hướng 2

const temp = structuredClone(cart);

Với bài ShopBug, tôi nghiêng về structuredClone() vì nó xử lý được nhiều kiểu dữ liệu hơn và không cần chuyển đổi qua JSON.

5. Mentor challenge
Trước khi triển khai, tôi muốn bạn trả lời một câu hỏi:

Giả sử giỏ hàng có thuộc tính:

const cart = {
    totalPrice: 1500,
    createdAt: new Date(),
    items: ["Laptop"],
    metadata: {
        isLocked: false
    }
};

Nếu sử dụng JSON.parse(JSON.stringify(cart)), tại sao createdAt không còn là kiểu Date?

Bạn thử giải thích bằng cơ chế stringify() và parse(). Sau đó chúng ta sẽ triển khai Deep Copy vào hàm previewCheckout() của bạn.

Ai biết :))
Haha :))) Không sao, câu này tôi giải thích luôn.

Tại sao Date biến thành String?
Khi bạn chạy:

const cart = {
    createdAt: new Date()
};

const json = JSON.stringify(cart);
console.log(json);

JavaScript sẽ gọi phương thức toJSON() của đối tượng Date, chuyển ngày tháng thành chuỗi ISO 8601.

Ví dụ kết quả:

{"createdAt":"2026-12-17T08:00:00.000Z"}

Tiếp theo:

const copy = JSON.parse(json);

JSON.parse() chỉ nhìn thấy một chuỗi String. Nó không biết dữ liệu ban đầu là Date nên không thể tự khôi phục kiểu Date.

Kiểm tra:

console.log(typeof copy.createdAt); // "string"
console.log(copy.createdAt instanceof Date); // false

Điểm cần nhớ: JSON chỉ bảo toàn cấu trúc và các kiểu dữ liệu mà JSON hỗ trợ, chứ không bảo toàn toàn bộ kiểu dữ liệu JavaScript.

Quay lại ShopBug – Bài tập triển khai
Tôi đề xuất dùng structuredClone().

Bây giờ bạn hãy tự sửa dòng:

const temp = { ...cart };

Thành phương pháp Deep Copy mà chúng ta vừa học.

Sau đó hoàn thiện hàm previewCheckout() sao cho:

Giảm giá 200.

Thêm quà "Bàn di chuột".

Đặt metadata.isLocked = true trên bản xem trước.

Không thay đổi bất kỳ thuộc tính nào của globalCart gốc.

Bạn gửi code, tôi sẽ đóng vai Tech Lead nghiệm thu. 😎

function previewCheckout(cart, discount, extraGift) {
    const temp = structuredClone(cart);
    applyDiscount(temp, discount);
    applyExtraGift(temp, extraGift);
    checkMetaData(temp);
    return temp;
}

function applyDiscount(cart, discount) {
    return cart.totalPrice = cart.totalPrice - discount;
}

function applyExtraGift(cart, extraGift) {
    return cart.items = [...cart.items, extraGift];
}

function checkMetaData(cart) {
    return cart.metadata.isLocked = true;
}
Code Review: Đạt yêu cầu MVP
Rất tốt! Lần này bạn đã giải quyết đúng vấn đề cốt lõi: sử dụng structuredClone() để tách biệt hoàn toàn dữ liệu xem trước khỏi giỏ hàng gốc.

Tôi review từng phần nhé.

1. Đánh giá code
Thành phần

Kết quả

Nhận xét

structuredClone(cart)

Đạt

Deep Copy toàn bộ dữ liệu hỗ trợ

applyDiscount()

Đạt

Chỉ thay đổi giá trên bản copy

applyExtraGift()

Đạt

Tạo Array mới

checkMetaData()

Đạt

Thay đổi metadata trên bản copy

return temp

Đạt

Trả về kết quả Preview

2. Kiểm tra bằng dữ liệu ShopBug
Bạn chạy thử đoạn này:

let globalCart = {
    userId: "U123",
    totalPrice: 1500,
    items: ["Laptop", "Chuột không dây"],
    metadata: { isLocked: false }
};

console.log("BEFORE:", JSON.stringify(globalCart));

const previewResult = previewCheckout(
    globalCart,
    200,
    "Bàn di chuột"
);

console.log("PREVIEW:", JSON.stringify(previewResult));
console.log("AFTER:", JSON.stringify(globalCart));

Kết quả mong đợi:

Global Cart

Không thay đổi
{
  "totalPrice": 1500,
  "items": ["Laptop", "Chuột không dây"],
  "metadata": {"isLocked": false}
}

Preview Result

Đã cập nhật
{
  "totalPrice": 1300,
  "items": ["Laptop", "Chuột không dây", "Bàn di chuột"],
  "metadata": {"isLocked": true}
}

3. Một điểm tôi muốn bạn cải thiện
Hiện tại bạn đang viết:

function checkMetaData(cart) {
    return cart.metadata.isLocked = true;
}

Code chạy đúng, nhưng tên checkMetaData() chưa thực sự mô tả hành động.

Trong Clean Code, tên hàm nên thể hiện rõ mục đích. check thường mang ý nghĩa kiểm tra, trong khi hàm của bạn đang thay đổi dữ liệu.

Đây là vấn đề nhỏ về naming, không ảnh hưởng kết quả.

4. Tester challenge – Kiểm tra sâu hơn
Tôi muốn bạn kiểm tra 3 trường hợp sau:

// Test 1: Kiểm tra Object độc lập
console.log(previewResult !== globalCart);

// Test 2: Kiểm tra Array độc lập
console.log(previewResult.items !== globalCart.items);

// Test 3: Kiểm tra Nested Object độc lập
console.log(previewResult.metadata !== globalCart.metadata);

Cả ba đều phải trả về true.

5. Chuẩn bị bảo vệ với Tech Lead
Có 3 câu hỏi bạn cần chuẩn bị:

Tại sao structuredClone() giải quyết được lỗi mà Spread Operator không giải quyết triệt để?

Nếu Object có kích thước 100MB, Deep Copy có thể gây ảnh hưởng hiệu năng như thế nào?

Tại sao không nên Deep Copy tất cả dữ liệu trong mọi tình huống?

Nhiệm vụ tiếp theo: Chạy 3 test trên, gửi kết quả và giải thích câu hỏi số 1 bằng lời của bạn. Tôi sẽ nghiệm thu trước khi chuyển sang phần Nhật ký Test Cases.