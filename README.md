# AWS CloudJourney WorkLog

Một static single-page website cho nhật ký học AWS CloudJourney 55 ngày / 11 tuần.

## Chạy website

- Mở trực tiếp `index.html` trong trình duyệt hiện đại.
- Nếu trình duyệt chặn ES modules khi mở file trực tiếp, chạy static server đơn giản:

```bash
cd /path/to/AWS_Worklog
python3 -m http.server 8000
```

Sau đó mở <http://localhost:8000>.

## Cấu trúc

- `index.html` — shell semantic và navigation.
- `styles.css` — design system, layout responsive và component styles.
- `data.js` — dữ liệu tiếng Việt được chuyển từ báo cáo nguồn: 60 ngày, 12 tuần, checklist, capstone và links.
- `proposal.js` — nội dung Proposal GHN Logistics Analytics Platform.
- `workshop.js` — tổng quan và 11 chương hướng dẫn thực hành Workshop.
- `app.js` — render single-page, search/filter, các trang sự kiện/blog/proposal/workshop, detail view và responsive menu.
- `i18n.js` — nội dung giao diện theo ngôn ngữ, lưu lựa chọn VI/EN và trạng thái hoàn thiện bản dịch.
- `worklog.en.js` — bản tiếng Anh cho tiêu đề tuần và toàn bộ nội dung 60 ngày DailyWorklog.
- `assets/` — logo First Cloud Journey, ảnh đại diện Overview, minh họa AWS Emulator và sơ đồ kiến trúc cho Proposal.

## Ghi chú dữ liệu

Giao diện DailyWorklog ưu tiên đọc nội dung theo tuần: dùng một bộ chọn tuần duy nhất, đọc phần tóm tắt rồi đọc các dòng công việc. Bộ lọc được thu gọn trong Filter notes; View notes chỉ dùng khi cần xem đầy đủ Knowledge, Practice và Takeaways. Typography và contrast được đặt lớn hơn, với spacing và đường phân cấp cố định thay vì lạm dụng card bo tròn.

Mọi ngày học mặc định là `planned`, không suy diễn tiến độ. Checklist bắt đầu rỗng và được lưu bằng `localStorage` nếu trình duyệt cho phép; nếu không, trang vẫn hoạt động trong phiên hiện tại. Ngày tháng được giữ theo ghi chú nguồn: `01/10–16/12/2026 (giả định năm 2026)`.

Để bổ sung Blog, Feedback, Sharing hoặc Event, thêm navigation item và một template tương ứng trong `app.js`; dữ liệu nhật ký hằng ngày tiếp tục nằm trong `data.js`.
