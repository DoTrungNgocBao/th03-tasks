# BAO TASK – PREMIUM

> Ứng dụng quản lý công việc cá nhân – React Native TH03

![React Native](https://img.shields.io/badge/React_Native-Mobile-61DAFB)
![Expo](https://img.shields.io/badge/Expo-Application-000020)
![SQLite](https://img.shields.io/badge/Database-SQLite-003B57)
![TH03](https://img.shields.io/badge/TH03-BAO_TASK-8B5CF6)

## 1. Thông tin sinh viên

| Thông tin | Nội dung |
|---|---|
| Họ và tên | Đỗ Trung Ngọc Bảo |
| Lớp | CDCNTT18A |
| Mã sinh viên | CDCNT18A05 |
| Môn học | React Native |
| Bài thực hành | TH03 |
| Tên ứng dụng | BAO TASK – PREMIUM |
| Năm thực hiện | 2026 |

## 2. Liên kết sản phẩm

- Expo Snack: [BAO TASK TH03](https://snack.expo.dev/@dotrungngocbao/bao-task-th03)
- GitHub: [th03-tasks](https://github.com/DoTrungNgocBao/th03-tasks)
- Nền tảng học tập: [PLAI](https://troly.ngocminhtran.com)

## 3. Giới thiệu ứng dụng

BAO TASK – PREMIUM là ứng dụng quản lý công việc cá nhân được xây dựng bằng React Native, Expo và SQLite.

Ứng dụng hỗ trợ người dùng lập kế hoạch, quản lý công việc, phân loại nhiệm vụ, theo dõi tiến độ và thống kê kết quả hoàn thành.

Giao diện được thiết kế theo phong cách Dark Premium, sử dụng màu tím chủ đạo, các thẻ thông tin hiện đại và thanh điều hướng trực quan.

Dữ liệu được lưu trữ bằng SQLite trên thiết bị, giúp người dùng tiếp tục sử dụng ứng dụng mà không bị mất dữ liệu khi đóng và mở lại.

## 4. Mục tiêu bài thực hành

- Vận dụng kiến thức React Native vào thực tế.
- Xây dựng giao diện ứng dụng di động.
- Tổ chức mã nguồn thành các component riêng biệt.
- Quản lý trạng thái bằng React Hooks.
- Thực hiện các thao tác CRUD với SQLite.
- Xử lý sự kiện và kiểm tra dữ liệu đầu vào.
- Tìm kiếm, phân loại và thống kê công việc.
- Kiểm thử ứng dụng trên thiết bị di động.
- Sử dụng GitHub và Expo để chia sẻ sản phẩm.

## 5. Các chức năng chính

### 5.1. Trang chủ

- Hiển thị tổng số công việc.
- Hiển thị số công việc đang thực hiện.
- Hiển thị số công việc đã hoàn thành.
- Hiển thị tỷ lệ hoàn thành.
- Hiển thị danh sách công việc.
- Tìm kiếm công việc theo tiêu đề hoặc danh mục.

### 5.2. Quản lý công việc

- Thêm công việc mới.
- Chỉnh sửa thông tin công việc.
- Xóa công việc.
- Đánh dấu công việc hoàn thành.
- Thay đổi trạng thái công việc.
- Kiểm tra tiêu đề trước khi lưu.

### 5.3. Phân loại công việc

Các danh mục được hỗ trợ:

- Học tập.
- Lập trình.
- Thiết kế.
- Cá nhân.

Các mức độ ưu tiên:

- Cao.
- Vừa.
- Thấp.

### 5.4. Thống kê

- Thống kê tổng số công việc.
- Thống kê công việc đã hoàn thành.
- Thống kê công việc chưa hoàn thành.
- Tính tỷ lệ hoàn thành.
- Thống kê theo từng danh mục.

### 5.5. Thông tin cá nhân

- Hiển thị tên sinh viên.
- Hiển thị thông tin bài thực hành.
- Hiển thị thông tin công nghệ sử dụng.

### 5.6. Lưu trữ dữ liệu

- Tạo cơ sở dữ liệu SQLite.
- Thêm dữ liệu mẫu khi khởi tạo lần đầu.
- Lưu thông tin công việc trên thiết bị.
- Đọc lại dữ liệu khi khởi động ứng dụng.
- Duy trì dữ liệu sau khi đóng và mở lại ứng dụng.

## 6. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| React Native | Xây dựng ứng dụng di động |
| Expo | Phát triển và chạy ứng dụng |
| JavaScript | Ngôn ngữ lập trình |
| SQLite | Lưu trữ dữ liệu cục bộ |
| expo-sqlite | Kết nối và thao tác SQLite |
| expo-linear-gradient | Tạo hiệu ứng màu chuyển sắc |
| @expo/vector-icons | Hiển thị biểu tượng |
| React Hooks | Quản lý trạng thái và vòng đời |
| StyleSheet | Thiết kế giao diện |
| FlatList | Hiển thị danh sách công việc |
| Visual Studio Code | Soạn thảo mã nguồn |
| GitHub | Quản lý và lưu trữ mã nguồn |
| Expo Snack | Chia sẻ ứng dụng trực tuyến |

## 7. Cấu trúc thư mục

```text
th03-tasks/
├── assets/
├── screenshots/
│   ├── 01-trang-chu.png
│   ├── 02-danh-sach.png
│   ├── 03-them-cong-viec.png
│   ├── 04-them-thanh-cong.png
│   ├── 05-chinh-sua.png
│   ├── 06-hoan-thanh.png
│   ├── 07-tim-kiem.png
│   ├── 08-xoa-cong-viec.png
│   ├── 09-thong-ke.png
│   └── 10-khoi-phuc-du-lieu.png
├── src/
│   ├── components/
│   │   ├── TaskCard.js
│   │   ├── ProgressCard.js
│   │   └── StatCard.js
│   ├── database/
│   │   └── database.js
│   └── screens/
│       ├── HomeScreen.js
│       ├── TaskFormScreen.js
│       ├── StatisticsScreen.js
│       └── ProfileScreen.js
├── App.js
├── app.json
├── package.json
└── README.md
```

## 8. Vai trò của các thành phần

| Tập tin | Chức năng |
|---|---|
| App.js | Quản lý trạng thái và điều hướng ứng dụng |
| database.js | Khởi tạo SQLite và xử lý CRUD |
| TaskCard.js | Hiển thị thông tin từng công việc |
| ProgressCard.js | Hiển thị tiến độ hoàn thành |
| StatCard.js | Hiển thị số liệu thống kê |
| HomeScreen.js | Giao diện trang chủ và danh sách |
| TaskFormScreen.js | Biểu mẫu thêm và sửa công việc |
| StatisticsScreen.js | Giao diện thống kê |
| ProfileScreen.js | Giao diện thông tin cá nhân |

## 9. Thiết kế cơ sở dữ liệu

Tên cơ sở dữ liệu: `baotask.db`

### Bảng tasks

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| id | INTEGER | Mã công việc |
| title | TEXT | Tiêu đề công việc |
| description | TEXT | Nội dung công việc |
| category | TEXT | Danh mục |
| priority | TEXT | Mức độ ưu tiên |
| completed | INTEGER | Trạng thái hoàn thành |
| createdAt | TEXT | Thời gian tạo |

Quy ước trạng thái:

- 0: Chưa hoàn thành.
- 1: Đã hoàn thành.

Ứng dụng sử dụng thêm bảng settings để quản lý trạng thái khởi tạo dữ liệu mẫu.

## 10. Các đoạn mã minh họa

### 10.1. Khởi tạo cơ sở dữ liệu

```javascript
import * as SQLite from 'expo-sqlite';

const db = await SQLite.openDatabaseAsync('baotask.db');
```

Đoạn mã thực hiện mở hoặc tạo cơ sở dữ liệu SQLite trên thiết bị.

### 10.2. Tạo bảng công việc

```sql
CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT,
    priority TEXT,
    completed INTEGER DEFAULT 0,
    createdAt TEXT
);
```

### 10.3. Thêm công việc

```javascript
await db.runAsync(
    `INSERT INTO tasks
    (title, description, category, priority, completed, createdAt)
    VALUES (?, ?, ?, ?, ?, ?)`,
    title,
    description,
    category,
    priority,
    0,
    new Date().toISOString()
);
```

### 10.4. Đọc danh sách công việc

```javascript
const tasks = await db.getAllAsync(
    'SELECT * FROM tasks ORDER BY id DESC'
);
```

### 10.5. Chỉnh sửa công việc

```javascript
await db.runAsync(
    `UPDATE tasks
     SET title = ?, description = ?, category = ?, priority = ?
     WHERE id = ?`,
    title,
    description,
    category,
    priority,
    id
);
```

### 10.6. Xóa công việc

```javascript
await db.runAsync(
    'DELETE FROM tasks WHERE id = ?',
    id
);
```

### 10.7. Cập nhật trạng thái hoàn thành

```javascript
await db.runAsync(
    'UPDATE tasks SET completed = ? WHERE id = ?',
    completed,
    id
);
```

### 10.8. Tính tỷ lệ hoàn thành

```javascript
const total = tasks.length;

const completed = tasks.filter(
    task => Number(task.completed) === 1
).length;

const progress = total > 0
    ? Math.round((completed / total) * 100)
    : 0;
```

Các đoạn mã trên minh họa nguyên lý xử lý dữ liệu của ứng dụng. Mã nguồn triển khai đầy đủ nằm trong thư mục src.

## 11. Hình ảnh minh chứng

### Ảnh 01 – Giao diện trang chủ

Hiển thị tổng quan công việc, tiến độ hoàn thành và các chức năng chính.

<img src="screenshots/01-trang-chu.png" width="300" alt="Trang chủ">

### Ảnh 02 – Danh sách công việc

Hiển thị danh sách công việc cùng danh mục, mức độ ưu tiên và trạng thái.

<img src="screenshots/02-danh-sach.png" width="300" alt="Danh sách công việc">

### Ảnh 03 – Thêm công việc mới

Giao diện nhập thông tin công việc mới.

<img src="screenshots/03-them-cong-viec.png" width="300" alt="Thêm công việc">

### Ảnh 04 – Thêm công việc thành công

Công việc mới được lưu vào cơ sở dữ liệu và hiển thị trong danh sách.

<img src="screenshots/04-them-thanh-cong.png" width="300" alt="Thêm thành công">

### Ảnh 05 – Chỉnh sửa công việc

Cho phép thay đổi thông tin của công việc đã tạo.

<img src="screenshots/05-chinh-sua.png" width="300" alt="Chỉnh sửa công việc">

### Ảnh 06 – Hoàn thành công việc

Cập nhật trạng thái công việc và tỷ lệ hoàn thành.

<img src="screenshots/06-hoan-thanh.png" width="300" alt="Hoàn thành công việc">

### Ảnh 07 – Tìm kiếm công việc

Tìm kiếm công việc theo từ khóa.

<img src="screenshots/07-tim-kiem.png" width="300" alt="Tìm kiếm công việc">

### Ảnh 08 – Xóa công việc

Thực hiện chức năng xóa công việc không còn cần thiết.

<img src="screenshots/08-xoa-cong-viec.png" width="300" alt="Xóa công việc">

### Ảnh 09 – Thống kê công việc

Hiển thị số lượng công việc và tiến độ theo từng danh mục.

<img src="screenshots/09-thong-ke.png" width="300" alt="Thống kê công việc">

### Ảnh 10 – Kiểm tra lưu trữ dữ liệu

Kiểm tra dữ liệu sau khi đóng và mở lại ứng dụng.

<img src="screenshots/10-khoi-phuc-du-lieu.png" width="300" alt="Kiểm tra lưu trữ dữ liệu">

## 12. Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 01 | Khởi động ứng dụng | Hiển thị trang chủ |
| 02 | Hiển thị danh sách | Hiển thị dữ liệu công việc |
| 03 | Thêm công việc | Công việc được lưu |
| 04 | Chỉnh sửa công việc | Thông tin được cập nhật |
| 05 | Xóa công việc | Công việc bị xóa khỏi danh sách |
| 06 | Tìm kiếm công việc | Hiển thị kết quả phù hợp |
| 07 | Đánh dấu hoàn thành | Cập nhật trạng thái |
| 08 | Thống kê | Hiển thị số liệu tương ứng |
| 09 | Bỏ trống tiêu đề | Hiển thị thông báo kiểm tra |
| 10 | Đóng và mở lại ứng dụng | Dữ liệu được giữ nguyên |

Hình ảnh minh chứng quá trình thực hiện được lưu trong thư mục screenshots.

## 13. Hướng dẫn cài đặt và chạy ứng dụng

### Bước 1: Tải mã nguồn

```bash
git clone https://github.com/DoTrungNgocBao/th03-tasks.git
```

### Bước 2: Di chuyển vào thư mục dự án

```bash
cd th03-tasks
```

### Bước 3: Cài đặt thư viện

```bash
npm install
```

### Bước 4: Cài đặt các thư viện Expo cần thiết

```bash
npx expo install expo-sqlite expo-linear-gradient @expo/vector-icons
```

### Bước 5: Khởi động ứng dụng

```bash
npx expo start --tunnel --clear
```

### Bước 6: Chạy trên điện thoại

- Cài đặt ứng dụng Expo Go.
- Mở Expo Go hoặc camera trên thiết bị phù hợp.
- Quét mã QR được hiển thị.
- Chờ ứng dụng tải và kiểm tra các chức năng.

## 14. Trải nghiệm trên Expo Snack

Truy cập đường dẫn:

https://snack.expo.dev/@dotrungngocbao/bao-task-th03

Ưu tiên chạy trên Android hoặc iOS vì ứng dụng sử dụng SQLite. Chế độ Web có thể gặp giới hạn tương thích.

## 15. Sử dụng công cụ AI và PLAI

Trong quá trình thực hiện bài thực hành, công cụ AI được sử dụng để hỗ trợ:

- Phân tích chức năng ứng dụng.
- Xây dựng cấu trúc thư mục.
- Tham khảo mã nguồn React Native.
- Tìm hiểu cách sử dụng SQLite.
- Thiết kế giao diện.
- Hỗ trợ xử lý lỗi.
- Xây dựng tài liệu README.
- Hướng dẫn kiểm thử và nộp sản phẩm.

Sinh viên cần đối chiếu mã nguồn, trực tiếp chạy ứng dụng và kiểm tra các chức năng trước khi nộp bài.

Các nội dung PC1–PC5 được thực hiện và ghi nhận trên hệ thống PLAI theo tiến độ thực tế.

## 16. Kiến thức đạt được

Thông qua bài thực hành TH03, sinh viên được rèn luyện:

- Kỹ năng xây dựng ứng dụng React Native.
- Kỹ năng thiết kế giao diện di động.
- Kỹ năng tổ chức component.
- Kỹ năng quản lý trạng thái.
- Kỹ năng sử dụng cơ sở dữ liệu SQLite.
- Kỹ năng thực hiện CRUD.
- Kỹ năng kiểm thử và xử lý lỗi.
- Kỹ năng quản lý mã nguồn bằng GitHub.
- Kỹ năng sử dụng Expo và công cụ AI hỗ trợ học tập.

## 17. Hướng phát triển

- Bổ sung thời hạn hoàn thành công việc.
- Thông báo nhắc nhở công việc.
- Đồng bộ dữ liệu trực tuyến.
- Sao lưu và phục hồi dữ liệu từ tệp.
- Bổ sung biểu đồ thống kê.
- Hỗ trợ chuyển đổi giao diện sáng và tối.

## 18. Kết luận

BAO TASK – PREMIUM là ứng dụng thực hành quản lý công việc cá nhân sử dụng React Native, Expo và SQLite.

Sản phẩm kết hợp giao diện hiện đại với các chức năng quản lý công việc, tìm kiếm, thống kê và lưu trữ dữ liệu cục bộ.

Bài thực hành giúp sinh viên vận dụng kiến thức lập trình di động vào một sản phẩm có tính ứng dụng thực tế.

---

## Tác giả

**ĐỖ TRUNG NGỌC BẢO**

- Lớp: CDCNTT18A
- Mã sinh viên: CDCNT18A05
- Bài thực hành: TH03
- GitHub: https://github.com/DoTrungNgocBao

**BAO TASK – PREMIUM © 2026**

**DESIGN & DEVELOPMENT BY ĐỖ TRUNG NGỌC BẢO**
