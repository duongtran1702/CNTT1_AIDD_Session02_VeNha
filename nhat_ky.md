# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `943e372` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` ở `src/filters.js` (kiểm tra `done === true`, chuẩn hóa `status`, trả mảng mới); 3 test phần A qua; thử `filterByStatus(tasks, ' Done ')` ra `['T3']` |
| 2 | B | `65571af` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm thân hàm `countOverdueByAssignee` ở `src/report.js` (kiểm tra `now` hợp lệ, dùng `todayLocal(now)`, chuẩn hóa `assignee` thành `'Chưa giao'` khi trống); 2 test phần B qua; thử `07/12 09:00` ra `{ Nam: 2, 'Chưa giao': 1 }` và `08/12 00:30` thêm `Linh: 1` |
| 3 | C | `07ad254` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm `renameTask` ở `src/tasks.js` (kiểm tra chuỗi khác rỗng, tối đa 60 ký tự, tồn tại `id`, trả danh sách mới không đổi bản gốc); 3 test phần C qua; thử `'   '` và mã `T9` ném đúng `Error` |
| - | D | `bac4b9c` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự cài đặt `renderTabs(tasks, current)` trong `src/tabs.js` (kiểm tra `done === true`, chuẩn hóa `current`, phân cách `' · '`); cả 14 test qua; thử `'ACTIVE'` ra `'Tất cả (6) · [Đang làm (5)] · Đã xong (1)'` |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa tệp `src/filters.js`, không sửa tệp khác. Cài đặt hàm `filterByStatus(tasks, status)` trả mảng mới gồm các việc theo `status`: `'all'` lấy mọi việc, `'active'` lấy việc chưa xong (`done !== true`), `'done'` lấy việc đã xong (`done === true`). Chuẩn hóa `status` bằng cách bỏ khoảng trắng hai đầu và không phân biệt hoa thường; giá trị khác (kể cả không truyền, `null`, số) thì trả mọi việc, giữ nguyên thứ tự và không làm thay đổi mảng `tasks` gốc.

### Lượt 2

Chỉ sửa tệp `src/report.js`, không sửa tệp khác. Cài đặt hàm `countOverdueByAssignee(tasks, now)` trả đối tượng đếm số việc quá hạn theo người phụ trách tại thời điểm `now` (chỉ giữ người có ít nhất 1 việc quá hạn; không ai thì `{}`). Việc quá hạn là việc có `done !== true` và hạn `due` (`YYYY-MM-DD`) nhỏ hơn ngày của `now` theo giờ máy (hạn trống hoặc đúng hôm nay không tính). Tên người bỏ khoảng trắng hai đầu, trống hoặc không có thì ghi `'Chưa giao'`. Nếu `now` không phải `Date` hợp lệ thì ném `Error('Thời điểm không hợp lệ')`. Không làm thay đổi dữ liệu gốc.

### Lượt 3

Chỉ sửa tệp `src/tasks.js`, không sửa tệp khác. Cài đặt hàm `renameTask(list, id, newTitle)` trả danh sách mới với việc có mã `id` mang tiêu đề mới đã bỏ khoảng trắng hai đầu, các việc và trường khác giữ nguyên, không đổi `list` gốc. Ném `Error` với thông báo `'Tiêu đề phải là chuỗi khác rỗng'` nếu `newTitle` không phải chuỗi hoặc rỗng sau khi trim; `'Tiêu đề tối đa 60 ký tự'` nếu dài hơn 60 ký tự sau khi trim; và `'Không có việc ' + id` nếu không tìm thấy mã `id`.
