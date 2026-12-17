Câu 1. Tại sao structuredClone() giải quyết được lỗi mà Spread Operator không giải quyết triệt để?
Trả lời:

Spread Operator chỉ tạo bản sao ở tầng đầu tiên (Shallow Copy). Các thuộc tính dạng Object hoặc Array lồng bên trong vẫn dùng chung reference với dữ liệu gốc, nên khi thay đổi dữ liệu nested vẫn có thể gây Data Mutation.

Trong bài này, em sử dụng structuredClone(cart) để tạo Deep Copy, giúp Object, Array và các tầng dữ liệu lồng nhau được sao chép độc lập. Vì vậy, khi em thay đổi totalPrice, items hoặc metadata.isLocked trong temp, globalCart gốc không bị ảnh hưởng.
Câu 2. Nếu Object có kích thước 100MB, Deep Copy có thể gây ảnh hưởng hiệu năng như thế nào?
Trả lời:

Deep Copy phải duyệt và sao chép toàn bộ dữ liệu, nên sẽ tiêu tốn thêm thời gian xử lý và bộ nhớ RAM.

Nếu Object có kích thước 100MB, việc tạo thêm một bản sao có thể làm tăng đáng kể bộ nhớ sử dụng và gây chậm ứng dụng, đặc biệt nếu thực hiện nhiều lần.

Vì vậy, em chỉ nên Deep Copy khi thực sự cần một bản dữ liệu độc lập.
Câu 3. Tại sao không nên Deep Copy tất cả dữ liệu trong mọi tình huống?
Trả lời:

Vì Deep Copy không phải lúc nào cũng cần thiết và có thể gây lãng phí tài nguyên.

Nếu chỉ cần thay đổi một thuộc tính ở tầng đầu tiên như totalPrice, em có thể sử dụng Shallow Copy vì thuộc tính này là kiểu Primitive, không dùng chung reference với Object gốc.

Chỉ nên sử dụng Deep Copy khi cần bảo vệ dữ liệu có nhiều tầng Object hoặc Array lồng nhau và cần đảm bảo tính độc lập giữa dữ liệu gốc với dữ liệu mới.