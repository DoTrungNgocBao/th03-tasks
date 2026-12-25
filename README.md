# BAO TASK – PREMIUM

> Ứng dụng quản lý công việc cá nhân – React Native TH03

![React Native](https://img.shields.io/badge/React_Native-Mobile-61DAFB)
![Expo](https://img.shields.io/badge/Expo-SDK_58-000020)
![SQLite](https://img.shields.io/badge/Database-SQLite-003B57)
![Android](https://img.shields.io/badge/Android-Supported-3DDC84)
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

### Trải nghiệm ứng dụng trực tuyến

[![Run on Android](https://img.shields.io/badge/CHẠY_ỨNG_DỤNG-ANDROID-3DDC84?style=for-the-badge&logo=android)](https://snack.expo.dev/@dotrungngocbao/bao-task-th03?platform=android)

- Expo Snack Android: https://snack.expo.dev/@dotrungngocbao/bao-task-th03?platform=android
- GitHub: https://github.com/DoTrungNgocBao/th03-tasks
- Nền tảng học tập PLAI: https://troly.ngocminhtran.com

> [!IMPORTANT]
> Ứng dụng sử dụng cơ sở dữ liệu SQLite.
> Khi mở Expo Snack, vui lòng chọn tab Android ở góc trên bên phải và chờ máy ảo khởi động.
> Không sử dụng chế độ Web để đánh giá chức năng lưu trữ SQLite vì có thể xảy ra tình trạng tải dữ liệu liên tục.

## 3. Giới thiệu ứng dụng

BAO TASK – PREMIUM là ứng dụng quản lý công việc cá nhân được xây dựng bằng React Native, Expo và SQLite.

Ứng dụng hỗ trợ người dùng lập kế hoạch, quản lý công việc, phân loại nhiệm vụ, theo dõi tiến độ và thống kê kết quả hoàn thành.

Giao diện được thiết kế theo phong cách Dark Premium với màu tím chủ đạo, các thẻ thông tin hiện đại và thanh điều hướng trực quan.

Dữ liệu được lưu trữ cục bộ bằng SQLite trên thiết bị.

## 4. Mục tiêu bài thực hành

- Vận dụng kiến thức React Native vào thực tế.
- Xây dựng giao diện ứng dụng di động.
- Tổ chức mã nguồn thành các component.
- Quản lý trạng thái bằng React Hooks.
- Thực hiện các thao tác CRUD.
- Sử dụng cơ sở dữ liệu SQLite.
- Xử lý sự kiện người dùng.
- Kiểm tra dữ liệu đầu vào.
- Tìm kiếm và thống kê công việc.
- Kiểm thử ứng dụng trên thiết bị di động.
- Chia sẻ sản phẩm bằng GitHub và Expo Snack.

## 5. Các chức năng chính

### 5.1. Trang chủ

- Hiển thị tổng số công việc.
- Hiển thị số công việc đang thực hiện.
- Hiển thị số công việc đã hoàn thành.
- Hiển thị tỷ lệ hoàn thành.
- Hiển thị danh sách công việc.
- Tìm kiếm theo tiêu đề hoặc danh mục.
- Lọc công việc theo trạng thái.

### 5.2. Quản lý công việc

- Thêm công việc mới.
- Chỉnh sửa công việc.
- Xóa công việc.
- Đánh dấu công việc hoàn thành.
- Thay đổi trạng thái công việc.
- Kiểm tra tiêu đề trước khi lưu.

### 5.3. Phân loại công việc

Các danh mục:

- Học tập.
- Lập trình.
- Thiết kế.
- Cá nhân.

Các mức độ ưu tiên:

- Cao.
- Vừa.
- Thấp.

### 5.4. Thống kê

- Tổng số công việc.
- Số công việc đã hoàn thành.
- Số công việc chưa hoàn thành.
- Tỷ lệ hoàn thành.
- Thống kê theo từng danh mục.

### 5.5. Thông tin cá nhân

- Hiển thị tên sinh viên.
- Hiển thị thông tin bài thực hành.
- Hiển thị công nghệ sử dụng.

### 5.6. Lưu trữ dữ liệu

- Khởi tạo cơ sở dữ liệu SQLite.
- Tạo dữ liệu mẫu khi chạy lần đầu.
- Lưu công việc trên thiết bị.
- Đọc dữ liệu khi khởi động.
- Duy trì dữ liệu sau khi đóng và mở lại ứng dụng.

## 6. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| React Native | Xây dựng ứng dụng di động |
| Expo SDK 58 | Môi trường phát triển |
| JavaScript | Ngôn ngữ lập trình |
| SQLite | Cơ sở dữ liệu cục bộ |
| expo-sqlite | Thao tác cơ sở dữ liệu |
| expo-linear-gradient | Hiệu ứng màu chuyển sắc |
| @expo/vector-icons | Hiển thị biểu tượng |
| React Hooks | Quản lý trạng thái |
| StyleSheet | Thiết kế giao diện |
| FlatList | Hiển thị danh sách |
| Visual Studio Code | Soạn thảo mã nguồn |
| GitHub | Lưu trữ mã nguồn |
| Expo Snack | Chia sẻ và chạy ứng dụng trực tuyến |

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

## 8. Vai trò của các component

| Tập tin | Chức năng |
|---|---|
| App.js | Quản lý trạng thái và điều hướng |
| database.js | Khởi tạo SQLite và xử lý CRUD |
| TaskCard.js | Hiển thị từng công việc |
| ProgressCard.js | Hiển thị tiến độ hoàn thành |
| StatCard.js | Hiển thị số liệu thống kê |
| HomeScreen.js | Trang chủ và danh sách công việc |
| TaskFormScreen.js | Biểu mẫu thêm và sửa |
| StatisticsScreen.js | Thống kê công việc |
| ProfileScreen.js | Thông tin cá nhân |

## 9. Thiết kế cơ sở dữ liệu

Tên cơ sở dữ liệu: `baotask.db`

### Bảng tasks

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| id | INTEGER | Mã công việc |
| title | TEXT | Tiêu đề |
| description | TEXT | Nội dung |
| category | TEXT | Danh mục |
| priority | TEXT | Mức độ ưu tiên |
| completed | INTEGER | Trạng thái hoàn thành |
| createdAt | TEXT | Thời gian tạo |

Quy ước trạng thái:

- 0: Chưa hoàn thành.
- 1: Đã hoàn thành.

Bảng settings được sử dụng để quản lý trạng thái khởi tạo dữ liệu mẫu.

### Dữ liệu mẫu ban đầu

| STT | Công việc | Danh mục | Ưu tiên |
|---|---|---|---|
| 1 | Hoàn thành bài TH03 | Học tập | Cao |
| 2 | Ôn tập React Native | Lập trình | Vừa |
| 3 | Kiểm thử cơ sở dữ liệu | Lập trình | Cao |
| 4 | Thiết kế giao diện | Thiết kế | Vừa |
| 5 | Chuẩn bị tài liệu | Cá nhân | Thấp |

Thống kê ban đầu:

- Tổng số công việc: 5.
- Đang thực hiện: 2.
- Đã hoàn thành: 3.
- Tỷ lệ hoàn thành: 60%.

## 10. Các đoạn mã minh họa

### 10.1. Khởi tạo SQLite

```javascript
import * as SQLite from 'expo-sqlite';

const db = await SQLite.openDatabaseAsync('baotask.db');
```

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

### 10.7. Cập nhật trạng thái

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

Các đoạn mã trên minh họa nguyên lý xử lý dữ liệu. Mã nguồn triển khai đầy đủ được lưu trong thư mục src.

## 11. Hình ảnh minh chứng

### Ảnh 01 – Giao diện trang chủ

Hiển thị tổng quan và tiến độ công việc.

<img src="screenshots/01-trang-chu.png" width="300" alt="Trang chủ">

### Ảnh 02 – Danh sách công việc

Hiển thị các công việc cùng danh mục và mức độ ưu tiên.

<img src="screenshots/02-danh-sach.png" width="300" alt="Danh sách công việc">

### Ảnh 03 – Thêm công việc

Giao diện nhập thông tin công việc mới.

<img src="screenshots/03-them-cong-viec.png" width="300" alt="Thêm công việc">

### Ảnh 04 – Thêm công việc thành công

Hiển thị công việc mới trong danh sách.

<img src="screenshots/04-them-thanh-cong.png" width="300" alt="Thêm thành công">

### Ảnh 05 – Chỉnh sửa công việc

Cập nhật thông tin công việc đã tạo.

<img src="screenshots/05-chinh-sua.png" width="300" alt="Chỉnh sửa công việc">

### Ảnh 06 – Hoàn thành công việc

Cập nhật trạng thái và tiến độ hoàn thành.

<img src="screenshots/06-hoan-thanh.png" width="300" alt="Hoàn thành công việc">

### Ảnh 07 – Tìm kiếm công việc

Hiển thị kết quả tìm kiếm theo từ khóa.

<img src="screenshots/07-tim-kiem.png" width="300" alt="Tìm kiếm công việc">

### Ảnh 08 – Xóa công việc

Thực hiện chức năng xóa công việc.

<img src="screenshots/08-xoa-cong-viec.png" width="300" alt="Xóa công việc">

### Ảnh 09 – Thống kê công việc

Hiển thị số lượng và tiến độ theo danh mục.

<img src="screenshots/09-thong-ke.png" width="300" alt="Thống kê công việc">

### Ảnh 10 – Kiểm tra lưu trữ dữ liệu

Kiểm tra dữ liệu sau khi đóng và mở lại ứng dụng.

<img src="screenshots/10-khoi-phuc-du-lieu.png" width="300" alt="Kiểm tra lưu trữ">

## 12. Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 01 | Khởi động ứng dụng | Hiển thị trang chủ |
| 02 | Hiển thị danh sách | Hiển thị công việc |
| 03 | Thêm công việc | Lưu công việc mới |
| 04 | Chỉnh sửa | Cập nhật thông tin |
| 05 | Xóa công việc | Xóa khỏi danh sách |
| 06 | Tìm kiếm | Hiển thị kết quả phù hợp |
| 07 | Đánh dấu hoàn thành | Cập nhật trạng thái |
| 08 | Thống kê | Hiển thị số liệu tương ứng |
| 09 | Bỏ trống tiêu đề | Hiển thị thông báo |
| 10 | Mở lại ứng dụng | Dữ liệu được giữ nguyên |

Ứng dụng đã hiển thị thành công trên máy ảo Android của Expo Snack với 5 công việc mẫu và tỷ lệ hoàn thành 60%.

Hình ảnh minh chứng được lưu trong thư mục screenshots.

## 13. Hướng dẫn chạy trên Expo Snack

### Bước 1: Mở liên kết

https://snack.expo.dev/@dotrungngocbao/bao-task-th03?platform=android

### Bước 2: Chọn nền tảng Android

Tại góc trên bên phải của Expo Snack có các tùy chọn:

- My Device
- Android
- iOS
- Web

Vui lòng chọn Android.

### Bước 3: Chờ ứng dụng khởi động

Chờ máy ảo Android tải và khởi tạo cơ sở dữ liệu SQLite.

Thời gian tải phụ thuộc vào kết nối mạng và trạng thái máy ảo Expo Snack.

### Bước 4: Kiểm tra ứng dụng

Khi khởi động thành công, giao diện BAO TASK sẽ hiển thị:

- Tên sinh viên Đỗ Trung Ngọc Bảo.
- Tổng số 5 công việc mẫu.
- 2 công việc đang thực hiện.
- 3 công việc đã hoàn thành.
- Tiến độ hoàn thành 60%.
- Ô tìm kiếm.
- Nút thêm công việc.
- Thanh điều hướng.

### Lưu ý về nền tảng

| Nền tảng | Trạng thái |
|---|---|
| Android trên Expo Snack | Đã hiển thị thành công |
| Điện thoại qua Expo Go | Có thể sử dụng để kiểm thử |
| iOS trên Expo Snack | Chưa xác nhận kiểm thử |
| Web | Có thể bị treo khi khởi tạo SQLite |

> [!WARNING]
> Nếu ứng dụng hiển thị thông báo "Đang tải dữ liệu BAO TASK..." liên tục trên Web, hãy chuyển sang Android.
> Đây là giới hạn tương thích có thể gặp khi sử dụng SQLite trong môi trường Web của Expo Snack.

## 14. Hướng dẫn chạy bằng Visual Studio Code

### Bước 1: Tải mã nguồn

```bash
git clone https://github.com/DoTrungNgocBao/th03-tasks.git
```

### Bước 2: Mở thư mục dự án

```bash
cd th03-tasks
```

### Bước 3: Cài đặt thư viện

```bash
npm install
```

### Bước 4: Cài đặt thư viện Expo

```bash
npx expo install expo-sqlite expo-linear-gradient @expo/vector-icons
```

### Bước 5: Khởi động ứng dụng

```bash
npx expo start --tunnel --clear
```

Nếu sử dụng PowerShell và gặp lỗi thực thi script, sử dụng:

```powershell
npx.cmd expo start --tunnel --clear
```

### Bước 6: Chạy trên điện thoại

- Cài đặt Expo Go.
- Quét mã QR của dự án.
- Chờ ứng dụng khởi động.
- Kiểm tra các chức năng quản lý công việc.

## 15. Sử dụng AI và PLAI

Công cụ AI được sử dụng để hỗ trợ quá trình học tập và phát triển sản phẩm:

- Phân tích yêu cầu bài thực hành.
- Xây dựng cấu trúc dự án.
- Tham khảo mã nguồn React Native.
- Tìm hiểu cơ sở dữ liệu SQLite.
- Thiết kế giao diện.
- Hỗ trợ xử lý lỗi.
- Hướng dẫn kiểm thử.
- Xây dựng tài liệu README.
- Hướng dẫn triển khai Expo Snack và GitHub.

Các nội dung PC1–PC5 được ghi nhận trên hệ thống PLAI theo tiến độ thực tế.

## 16. Kiến thức đạt được

- Xây dựng ứng dụng di động bằng React Native.
- Tổ chức và tái sử dụng component.
- Quản lý trạng thái ứng dụng.
- Xử lý sự kiện người dùng.
- Thực hiện CRUD với SQLite.
- Tìm kiếm và lọc dữ liệu.
- Thống kê tiến độ.
- Lưu trữ dữ liệu cục bộ.
- Kiểm thử ứng dụng.
- Quản lý mã nguồn bằng GitHub.
- Chia sẻ ứng dụng bằng Expo Snack.

## 17. Hướng phát triển

- Bổ sung thời hạn công việc.
- Thông báo nhắc nhở.
- Đồng bộ dữ liệu trực tuyến.
- Sao lưu và phục hồi dữ liệu từ tệp.
- Bổ sung biểu đồ thống kê.
- Chuyển đổi giao diện sáng và tối.
- Cải thiện khả năng tương thích Web.

## 18. Kết luận

BAO TASK – PREMIUM là ứng dụng quản lý công việc cá nhân được xây dựng bằng React Native, Expo và SQLite.

Ứng dụng kết hợp giao diện hiện đại với các chức năng quản lý công việc, tìm kiếm, phân loại, thống kê và lưu trữ dữ liệu.

Sản phẩm đã được chạy trên máy ảo Android của Expo Snack và có thể tiếp tục được kiểm thử trên thiết bị di động.

---

## Tác giả

**ĐỖ TRUNG NGỌC BẢO**

- Lớp: CDCNTT18A
- Mã sinh viên: CDCNT18A05
- Bài thực hành: TH03
- GitHub: https://github.com/DoTrungNgocBao

[![EXPO SNACK](https://img.shields.io/badge/MỞ_BAO_TASK-ANDROID-8B5CF6?style=for-the-badge&logo=expo)](https://snack.expo.dev/@dotrungngocbao/bao-task-th03?platform=android)

**BAO TASK – PREMIUM © 2026**

**DESIGN & DEVELOPMENT BY ĐỖ TRUNG NGỌC BẢO**
