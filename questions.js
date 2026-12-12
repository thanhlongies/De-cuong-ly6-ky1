// ============================================================================
// NGÂN HÀNG CÂU HỎI — 70 câu từ "1. De cuong Ly ky I - lop 6.pdf"
// Mỗi câu có: refs[] = chú dẫn (tài liệu → chương → bài → mục → trang in) + ghi chú
// Trang trong chú dẫn là SỐ TRANG IN trên file PDF (sách: trang in = số trang PDF - 1)
// fig: hình gốc cắt từ đề cương, hiển thị cạnh câu hỏi
// ============================================================================
window.ALL_QUESTIONS = [
  {
    id: 1, group: "Bài mẫu 1", num: 1, type: "mc",
    question: "Hình bên biểu diễn lực kéo F tác dụng lên hộp gỗ tại điểm A theo tỉ xích cho trước. Lực kéo có",
    options: ["phương nằm ngang, chiều từ phải sang trái, độ lớn 20 N", "phương nằm ngang, chiều từ trái sang phải, độ lớn 20 N", "phương thẳng đứng, chiều từ dưới lên, độ lớn 20 N", "phương nằm ngang, chiều từ trái sang phải, độ lớn 4 N"],
    answer: 1,
    answerText: "B. phương nằm ngang, chiều từ trái sang phải, độ lớn 20 N",
    solution: "Mũi tên nằm ngang, hướng sang phải; mũi tên dài gấp 4 lần đoạn tỉ xích (mỗi đoạn 5 N) nên F = 4 × 5 = 20 N. Đáp án B.",
    fig: "figures/c01_box_arrow.png",
    figCaption: "Hình 1 – hộp gỗ và lực kéo F (đề cương, trang 1)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Bài mẫu 1 – Phần I – Trắc nghiệm nhiều lựa chọn", section: "Lời giải có sẵn trong đề cương", page: "trang 1", note: ""},
    ]
  },
  {
    id: 2, group: "Bài mẫu 2", num: 2, type: "ds",
    question: "Một vật được móc vào lực kế như hình bên. Đánh giá các phát biểu:",
    options: ["a) GHĐ của lực kế là 5 N.", "b) ĐCNN của lực kế là 0,5 N.", "c) Lực kế đang chỉ 3,5 N.", "d) Muốn đo đúng trọng lượng của vật, phải cầm lực kế nghiêng một góc nhỏ."],
    answer: [true, true, true, false],
    answerText: "Đ – Đ – Đ – S",
    solution: "a) Đúng – số lớn nhất trên thang đo là 5 N.  b) Đúng – giữa hai số liên tiếp (1 N) có 2 khoảng chia: 1 N : 2 = 0,5 N.  c) Đúng – kim ở vạch giữa 3 và 4.  d) Sai – trọng lượng có phương thẳng đứng, phải cầm lực kế thẳng đứng. Trên hình: Đ – Đ – Đ – S.",
    fig: "figures/c02_luc_ke.png",
    figCaption: "Hình 2 – lực kế (đề cương, trang 2)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Bài mẫu 2 – Phần II – Trắc nghiệm đúng/sai", section: "Lời giải có sẵn trong đề cương", page: "trang 1", note: ""},
    ]
  },
  {
    id: 3, group: "Bài mẫu 3", num: 3, type: "mc",
    question: "Vạch số 0 của một chiếc thước bị mòn. Đặt thước như hình bên thì một đầu vật ngang vạch 2 cm, đầu kia ngang vạch 7,3 cm. Chiều dài của vật bằng bao nhiêu cm?",
    options: ["5,3 cm", "5,2 cm", "5,4 cm", "7,3 cm"],
    answer: 0,
    answerText: "5,3 cm",
    solution: "Chiều dài vật = 7,3 − 2 = 5,3 (cm). Đáp án: 5,3 cm. Ghi nhớ: khi đầu vật không trùng vạch 0, lấy số chỉ ở đầu này trừ số chỉ ở đầu kia.",
    fig: "figures/c03_thuoc_do.png",
    figCaption: "Hình 3 – thước có vạch 0 bị mòn (đề cương, trang 2)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Bài mẫu 3 – Phần III – Trắc nghiệm trả lời ngắn", section: "Lời giải có sẵn trong đề cương", page: "trang 2", note: ""},
    ]
  },
  {
    id: 4, group: "Bài mẫu 4", num: 4, type: "mc",
    question: "Sắp xếp các bước đo lực bằng lực kế theo đúng thứ tự: (1) Điều chỉnh để kim chỉ đúng vạch 0; (2) Ước lượng độ lớn lực để chọn lực kế phù hợp; (3) Đọc và ghi kết quả đo; (4) Móc vật vào lực kế, giữ lực kế theo phương của lực cần đo.",
    options: ["1234", "2134", "3421", "2143"],
    answer: 3,
    answerText: "2143",
    solution: "Ước lượng (2) → chỉnh kim về 0 (1) → móc vật, giữ đúng phương (4) → đọc kết quả (3). Đáp án: 2143. Ghi nhớ: bước “điều chỉnh về 0” luôn làm trước khi đặt vật hoặc tác dụng lực.",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Bài mẫu 4 – Phần III – Trắc nghiệm trả lời ngắn", section: "Lời giải có sẵn trong đề cương", page: "trang 2", note: ""},
    ]
  },
  {
    id: 5, group: "Đề 4 – Phần I", num: 1, type: "mc",
    question: "Đơn vị đo lực trong Hệ đơn vị đo lường hợp pháp của nước ta là",
    options: ["kilôgam (kg)", "mét (m)", "niutơn (N)", "jun (J)"],
    answer: 2,
    answerText: "C. niutơn (N)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 1", section: "Câu 1", page: "trang 3 (đề 4: trang 1)", note: "'Đơn vị đo lực là niutơn (N)'."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 2 – Đơn vị lực và dụng cụ đo lực", page: "trang 148", note: "Sách: “Trong Hệ đơn vị đo lường hợp pháp của nước ta, đơn vị lực là niutơn, kí hiệu là N.” Chú thích (1) ở cùng trang cho biết đơn vị lực lấy theo tên nhà bác học Isaac Newton (1642–1727)."},
    ]
  },
  {
    id: 6, group: "Đề 4 – Phần I", num: 2, type: "mc",
    question: "Dụng cụ dùng để đo lực là",
    options: ["lực kế", "nhiệt kế", "cân đồng hồ", "thước dây"],
    answer: 0,
    answerText: "A. lực kế",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 2", section: "Câu 2", page: "trang 3 (đề 4: trang 1)", note: "'Đơn vị đo lực là niutơn (N); dụng cụ đo lực là lực kế.'."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 2 – Đơn vị lực và dụng cụ đo lực", page: "trang 148", note: "Sách: “Dụng cụ đo lực là lực kế.”"},
    ]
  },
  {
    id: 7, group: "Đề 4 – Phần I", num: 3, type: "mc",
    question: "Mỗi lực có các đặc trưng là",
    options: ["chiều dài, chiều rộng", "khối lượng, thể tích", "tốc độ, thời gian", "điểm đặt, phương, chiều, độ lớn"],
    answer: 3,
    answerText: "D. điểm đặt, phương, chiều, độ lớn",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 3", section: "Câu 3", page: "trang 3 (đề 4: trang 1)", note: "'Mỗi lực có 4 đặc trưng: điểm đặt, phương, chiều, độ lớn.'."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 1 – Các đặc trưng của lực", page: "trang 147", note: "Sách nêu 4 đặc trưng của lực: độ lớn, điểm đặt, phương, chiều; phần “4 yếu tố của lực” lặp lại ở trang 150."},
    ]
  },
  {
    id: 8, group: "Đề 4 – Phần I", num: 4, type: "mc",
    question: "Khi biểu diễn lực bằng mũi tên, gốc của mũi tên chỉ",
    options: ["độ lớn của lực", "điểm đặt của lực", "phương của lực", "chiều của lực"],
    answer: 1,
    answerText: "B. điểm đặt của lực",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 4", section: "Câu 4", page: "trang 3 (đề 4: trang 1)", note: "'Gốc mũi tên là điểm đặt; phương và chiều mũi tên là phương và chiều của lực; độ dài mũi tên biểu diễn độ lớn.'."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 4 – Biểu diễn lực bằng mũi tên (Hình 41.6)", page: "trang 149–150", note: "Sách: “Gốc của mũi tên là điểm đặt của lực, chiều của mũi tên là chiều của lực, độ dài của mũi tên biểu diễn độ lớn của lực theo một tỉ xích cho trước.”"},
    ]
  },
  {
    id: 9, group: "Đề 4 – Phần I", num: 5, type: "mc",
    question: "Lực kéo của hai đội trong trò chơi kéo co (dây nằm ngang) có",
    options: ["cùng phương, cùng chiều", "cùng phương, ngược chiều", "khác phương, cùng chiều", "phương thẳng đứng"],
    answer: 1,
    answerText: "B. cùng phương, ngược chiều",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 5", section: "Câu 5", page: "trang 3 (đề 4: trang 1)", note: ""},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 3 – Phương và chiều của lực", page: "trang 148", note: "Sách: “Tuy hai đội kéo co theo phương nằm ngang, nhưng đội vàng kéo về bên trái, đội xanh kéo về bên phải… Vì vậy hai lực kéo của hai đội tuy cùng phương nhưng chiều ngược nhau.”"},
    ]
  },
  {
    id: 10, group: "Đề 4 – Phần I", num: 6, type: "mc",
    question: "Lực nào sau đây là lực tiếp xúc?",
    options: ["Lực hút của Trái Đất lên quả táo đang rơi", "Lực của nam châm hút chiếc ghim ở gần", "Lực hút giữa Trái Đất và Mặt Trăng", "Lực của tay người kéo dây cung"],
    answer: 3,
    answerText: "D. Lực của tay người kéo dây cung",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 6", section: "Câu 6", page: "trang 3 (đề 4: trang 1)", note: "'Lực tiếp xúc xuất hiện khi hai vật chạm nhau; lực không tiếp xúc: lực hút của Trái Đất, lực của nam châm.' Tay chạm dây nên là lực tiếp xúc."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 40: Lực là gì?", section: "mục – Lực tiếp xúc và lực không tiếp xúc", page: "trang 146", note: "Sách: lực tiếp xúc xuất hiện khi hai vật tiếp xúc; lực không tiếp xúc xuất hiện khi hai vật không chạm vào nhau (lực hút của Trái Đất, lực của nam châm)."},
    ]
  },
  {
    id: 11, group: "Đề 4 – Phần I", num: 7, type: "mc",
    question: "Đơn vị cơ bản đo khối lượng trong Hệ đơn vị đo lường hợp pháp của nước ta là",
    options: ["tấn", "gam (g)", "kilôgam (kg)", "lạng"],
    answer: 2,
    answerText: "C. kilôgam (kg)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 7", section: "Câu 7", page: "trang 3 (đề 4: trang 1)", note: "'Khối lượng: đơn vị kg; 1 tấn = 1000 kg; 1 kg = 1000 g; 1 lạng = 100 g.'."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 6: Đo khối lượng", section: "mục – Đơn vị đo khối lượng", page: "trang 20–21", note: "Sách: “Đơn vị đo khối lượng là kilôgam, kí hiệu là kg”; 1 tấn = 1 000 kg, 1 kg = 1 000 g, 1 lạng = 100 g."},
    ]
  },
  {
    id: 12, group: "Đề 4 – Phần I", num: 8, type: "mc",
    question: "2,5 m bằng",
    options: ["250 cm", "2500 cm", "250 mm", "25 cm"],
    answer: 0,
    answerText: "A. 250 cm",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 8", section: "Câu 8", page: "trang 3 (đề 4: trang 1)", note: "1 m = 100 cm nên 2,5 m = 2,5 × 100 = 250 cm."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 5: Đo chiều dài", section: "mục – Một số đơn vị đo độ dài", page: "trang 17", note: "Sách: 1 m = 100 cm = 1 000 mm; 1 cm = 0,01 m."},
    ]
  },
  {
    id: 13, group: "Đề 4 – Phần I", num: 9, type: "mc",
    question: "Để đo chiều dài lớp học (khoảng 8 m) chính xác và thuận tiện, nên dùng",
    options: ["thước cuộn GHĐ 10 m", "thước kẻ GHĐ 30 cm", "thước kẹp GHĐ 15 cm", "thước thẳng GHĐ 50 cm"],
    answer: 0,
    answerText: "A. thước cuộn GHĐ 10 m",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 9", section: "Câu 9", page: "trang 3 (đề 4: trang 1)", note: "Cần ước lượng rồi chọn dụng cụ có GHĐ đủ lớn; 8 m chỉ đo được một lần bằng thước cuộn GHĐ 10 m."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 5: Đo chiều dài", section: "mục – Dụng cụ đo chiều dài (Hình 5.1) và các bước đo", page: "trang 17–18", note: "Sách: “Bước 1: Ước lượng chiều dài cần đo để chọn thước đo thích hợp”; Hình 5.1 giới thiệu thước thẳng, thước dây, thước cuộn, thước kẹp."},
    ]
  },
  {
    id: 14, group: "Đề 4 – Phần I", num: 10, type: "mc",
    question: "1 giờ 15 phút bằng",
    options: ["115 phút", "65 phút", "75 phút", "4500 phút"],
    answer: 2,
    answerText: "C. 75 phút",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 10", section: "Câu 10", page: "trang 3 (đề 4: trang 1)", note: "1 giờ = 60 phút nên 1 giờ 15 phút = 60 + 15 = 75 phút."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 7: Đo thời gian", section: "mục – Đơn vị đo thời gian", page: "trang 22", note: "Sách: 1 giờ = 60 phút = 3 600 s."},
    ]
  },
  {
    id: 15, group: "Đề 4 – Phần I", num: 11, type: "mc",
    question: "Nhiệt kế y tế ở hình bên đang chỉ (đọc từ hình trong đề cương tr.3)",
    options: ["37,5 °C", "38,0 °C", "39,5 °C", "38,5 °C"],
    answer: 3,
    answerText: "D. 38,5 °C",
    fig: "figures/c15_nhiet_ke.png",
    figCaption: "Hình 15 – nhiệt kế y tế (đề cương, trang 3)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 11", section: "Câu 11", page: "trang 3 (đề 4: trang 1)", note: "Đọc trực tiếp hình trong PDF: cột thuỷ ngân dừng ở vạch giữa 38 và 39 → 38,5 °C. Đề cương tr.1: thang Celsius, nhiệt kế y tế có thang đo 35–42 °C."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 8: Đo nhiệt độ", section: "mục – Thang nhiệt độ Xenxi (Celsius)", page: "trang 24", note: "Sách: nhiệt độ cơ thể người bình thường khoảng 37 °C, nhiệt kế y tế có thang đo 35–42 °C; nước đang sôi 100 °C, nước đá đang tan 0 °C."},
    ]
  },
  {
    id: 16, group: "Đề 4 – Phần I", num: 12, type: "mc",
    question: "Khi dùng cân điện tử, việc làm nào sau đây là đúng?",
    options: ["Đặt vật có khối lượng vượt GHĐ lên cân", "Đặt cân trên mặt phẳng nằm ngang, nhấn nút bật và chờ cân hiện số 0", "Đặt cân trên mặt bàn nghiêng", "Đổ trực tiếp hoá chất lên đĩa cân"],
    answer: 1,
    answerText: "B. Đặt cân trên mặt phẳng nằm ngang, nhấn nút bật và chờ cân hiện số 0",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 12", section: "Câu 12", page: "trang 3 (đề 4: trang 1)", note: ""},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 6: Đo khối lượng", section: "mục – Dùng cân điện tử", page: "trang 21", note: "Sách: đặt cân trên mặt ngang, chọn đơn vị đo phù hợp, đọc số chỉ khi cân đã ổn định; cân điện tử có nút TARE để trừ khối lượng của cốc."},
    ]
  },
  {
    id: 17, group: "Đề 4 – Phần II", num: 1, type: "ds",
    question: "Hình bên biểu diễn lực T của sợi dây tác dụng lên quả cầu treo, theo tỉ xích cho trên hình (đọc từ hình trong đề cương tr.4).",
    options: ["a) Điểm đặt của lực là điểm C trên quả cầu.", "b) Lực có phương thẳng đứng, chiều từ trên xuống dưới.", "c) Độ lớn của lực là 6 N.", "d) Lực của sợi dây là lực không tiếp xúc."],
    answer: [true, false, true, false],
    answerText: "Đ – S – Đ – S",
    fig: "figures/c17_luc_day.png",
    figCaption: "Hình 17 – lực T của sợi dây (đề cương, trang 4)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần II – Trắc nghiệm đúng/sai – Câu 1", section: "Câu 1", page: "trang 3 (đề 4: trang 1); hình ở trang 4 (đề 4: trang 2)", note: "Đọc hình: gốc mũi tên ở C nên a) Đúng; mũi tên hướng LÊN nên b) Sai; mũi tên dài 3 đoạn tỉ xích × 2 N = 6 N nên c) Đúng; dây chạm quả cầu nên d) Sai."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 1 – Các đặc trưng của lực", page: "trang 147", note: "Sách: mỗi lực có điểm đặt, phương, chiều và độ lớn – dùng để đọc đúng hình vẽ (gốc mũi tên, hướng mũi tên, độ dài mũi tên theo tỉ xích)."},
    ]
  },
  {
    id: 18, group: "Đề 4 – Phần II", num: 2, type: "ds",
    question: "Bạn Nga dùng lực kế để đo lực kéo một hộp bút trên mặt bàn nằm ngang.",
    options: ["a) Trước khi đo phải điều chỉnh để kim lực kế chỉ đúng vạch 0.", "b) Khi kéo, giữ lực kế theo phương nằm ngang, trùng với phương của lực kéo.", "c) Có thể dùng lực kế để đo khối lượng của hộp bút theo đơn vị niutơn.", "d) Lực kế chỉ 1,5 N thì độ lớn lực kéo là 1,5 N."],
    answer: [true, true, false, true],
    answerText: "Đ – Đ – S – Đ",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần II – Trắc nghiệm đúng/sai – Câu 2", section: "Câu 2", page: "trang 4 (đề 4: trang 2)", note: "a), b) đúng theo quy trình dùng lực kế: chỉnh kim về 0, giữ lực kế dọc phương lực. c) Sai: lực kế đo lực (N), không đo khối lượng (kg) — sách tr.154 phân biệt rõ. d) Đúng: số chỉ chính là độ lớn lực."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 2 + Hình 41.4 – Cách dùng lực kế", page: "trang 148–149", note: "Sách (Hình 41.4): “Móc vật vào lực kế, kéo lực kế theo phương của lực cần đo… Đọc và ghi kết quả đo”. Lực kế đo lực (N), không đo khối lượng (kg)."},
    ]
  },
  {
    id: 19, group: "Đề 4 – Phần II", num: 3, type: "ds",
    question: "Bạn Hưng đo chiều dài chiếc bàn học bằng thước dây có ĐCNN 1 cm.",
    options: ["a) Phải đặt vạch 0 của thước ngang với một đầu của mặt bàn.", "b) Kết quả có thể ghi là 120,5 cm.", "c) Đặt mắt nhìn vuông góc với cạnh thước ở đầu kia của mặt bàn.", "d) Đo nhiều lần rồi lấy giá trị trung bình giúp kết quả tin cậy hơn."],
    answer: [true, false, true, true],
    answerText: "Đ – S – Đ – Đ",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần II – Trắc nghiệm đúng/sai – Câu 3", section: "Câu 3", page: "trang 4 (đề 4: trang 2)", note: "'Kết quả đo được ghi theo ĐCNN của dụng cụ' → với ĐCNN 1 cm không ghi được 120,5 cm (b sai). a), c) là các bước đo đúng; d) đo nhiều lần lấy trung bình tăng độ tin cậy."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 5: Đo chiều dài", section: "mục – Các bước đo chiều dài", page: "trang 18", note: "Sách: “Bước 2: Đặt thước dọc theo chiều dài cần đo, vạch số 0 của thước ngang với một đầu của vật… Bước 5: Ghi kết quả đo theo ĐCNN của thước.”"},
    ]
  },
  {
    id: 20, group: "Đề 4 – Phần II", num: 4, type: "ds",
    question: "Một cầu thủ đá vào quả bóng đang nằm yên trên sân; quả bóng bay lên rồi rơi xuống đất.",
    options: ["a) Lực của chân tác dụng lên quả bóng là lực tiếp xúc.", "b) Lực đá làm quả bóng bị biến dạng và bắt đầu chuyển động.", "c) Quả bóng rơi xuống đất là do lực hút của Trái Đất.", "d) Lực hút của Trái Đất lên quả bóng là lực tiếp xúc."],
    answer: [true, true, true, false],
    answerText: "Đ – Đ – Đ – S",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần II – Trắc nghiệm đúng/sai – Câu 4", section: "Câu 4", page: "trang 4 (đề 4: trang 2)", note: "Chân chạm bóng → tiếp xúc (a đúng); lực làm biến dạng và đổi tốc độ (b đúng); bóng rơi do lực hút Trái Đất (c đúng, sách tr.155); lực hút Trái Đất là lực KHÔNG tiếp xúc (d sai)."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 40: Lực là gì?", section: "mục – Tác dụng của lực", page: "trang 145–146", note: "Sách: lực có thể làm thay đổi tốc độ, hướng chuyển động và biến dạng vật."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 43: Trọng lượng, lực hấp dẫn", section: "mục – Trọng lượng và lực hút của Trái Đất", page: "trang 155", note: "Sách: trọng lượng là độ lớn lực hút của Trái Đất tác dụng lên vật, nên quả bóng rơi xuống do lực hút của Trái Đất – đây là lực không tiếp xúc."},
    ]
  },
  {
    id: 21, group: "Đề 4 – Phần III", num: 1, type: "mc",
    question: "Một mũi tên dài 4 cm biểu diễn một lực theo tỉ xích 1 cm ứng với 5 N. Độ lớn của lực bằng bao nhiêu niutơn?",
    options: ["4 N", "20 N", "9 N", "10 N"],
    answer: 1,
    answerText: "20 N",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần III – Trắc nghiệm trả lời ngắn – Câu 1", section: "Câu 1", page: "trang 4 (đề 4: trang 2)", note: "Độ lớn lực = (độ dài mũi tên ÷ độ dài đoạn tỉ xích) × giá trị đoạn tỉ xích = 4 × 5 = 20 N."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 4 – Biểu diễn lực bằng mũi tên (Hình 41.6)", page: "trang 149–150", note: "Sách: độ lớn lực = (độ dài mũi tên ÷ độ dài đoạn tỉ xích) × giá trị đoạn tỉ xích; Hình 41.6 cho tỉ xích 1 cm ứng với 10 N."},
    ]
  },
  {
    id: 22, group: "Đề 4 – Phần III", num: 2, type: "mc",
    question: "Đổi 350 g ra kilôgam (kg).",
    options: ["35 kg", "0,35 kg", "3,5 kg", "0,035 kg"],
    answer: 1,
    answerText: "0,35 kg",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần III – Trắc nghiệm trả lời ngắn – Câu 2", section: "Câu 2", page: "trang 4 (đề 4: trang 2)", note: "1 kg = 1000 g nên 350 g = 350 : 1000 = 0,35 kg."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 6: Đo khối lượng", section: "mục – Đơn vị đo khối lượng", page: "trang 20–21", note: "Sách: 1 kg = 1 000 g."},
    ]
  },
  {
    id: 23, group: "Đề 4 – Phần III", num: 3, type: "mc",
    question: "Đổi 2 phút 30 giây ra giây.",
    options: ["150 s", "15 s", "90 s", "30 s"],
    answer: 0,
    answerText: "150 s",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần III – Trắc nghiệm trả lời ngắn – Câu 3", section: "Câu 3", page: "trang 4 (đề 4: trang 2)", note: "1 phút = 60 s nên 2 phút 30 giây = 2 × 60 + 30 = 150 s."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 7: Đo thời gian", section: "mục – Đơn vị đo thời gian", page: "trang 22", note: "Sách: 1 phút = 60 giây."},
    ]
  },
  {
    id: 24, group: "Đề 4 – Phần III", num: 4, type: "mc",
    question: "Nhiệt độ 30 °C tương ứng với bao nhiêu °F?",
    options: ["86 °F", "62 °F", "104 °F", "30 °F"],
    answer: 0,
    answerText: "86 °F",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần III – Trắc nghiệm trả lời ngắn – Câu 4", section: "Câu 4", page: "trang 4 (đề 4: trang 2)", note: "t(°F) = t(°C) × 1,8 + 32 = 30 × 1,8 + 32 = 54 + 32 = 86 °F."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 8: Đo nhiệt độ", section: "mục – Cách chuyển đổi nhiệt độ", page: "trang 25", note: "Sách: t(°F) = t(°C) × 1,8 + 32; 32 °C = 0 °F và 212 °F = 100 °C."},
    ]
  },
  {
    id: 25, group: "Đề 4 – Phần III", num: 5, type: "mc",
    question: "Một lực có độ lớn 30 N được biểu diễn theo tỉ xích 1 cm ứng với 10 N. Mũi tên biểu diễn lực dài bao nhiêu cm?",
    options: ["10 cm", "3 cm", "30 cm", "300 cm"],
    answer: 1,
    answerText: "3 cm",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần III – Trắc nghiệm trả lời ngắn – Câu 5", section: "Câu 5", page: "trang 4 (đề 4: trang 2)", note: "Độ dài mũi tên = độ lớn lực ÷ giá trị một đoạn tỉ xích = 30 : 10 = 3 cm."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục – Công thức tính độ lớn lực theo tỉ xích", page: "trang 149–150", note: "Sách: chiều dài mũi tên = độ lớn lực ÷ giá trị của một đoạn tỉ xích."},
    ]
  },
  {
    id: 26, group: "Đề 4 – Phần III", num: 6, type: "mc",
    question: "Sắp xếp các bước biểu diễn một lực bằng mũi tên theo đúng thứ tự: (1) Vẽ mũi tên có gốc tại điểm đặt, đúng phương, chiều và độ dài vừa tính; (2) Tính độ dài mũi tên từ độ lớn của lực và tỉ xích; (3) Chọn tỉ xích thích hợp; (4) Ghi kí hiệu của lực bên cạnh mũi tên.",
    options: ["1234", "3214", "2341", "4321"],
    answer: 1,
    answerText: "3214",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 4 – Phần III – Trắc nghiệm trả lời ngắn – Câu 6", section: "Câu 6", page: "trang 4 (đề 4: trang 2)", note: "Phải chọn tỉ xích (3) trước khi tính độ dài (2), rồi vẽ mũi tên (1), cuối cùng ghi kí hiệu (4). Cùng trình tự với Bài mẫu 4 (chỉnh về 0 trước khi đặt vật)."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 4 – Biểu diễn lực bằng mũi tên (Hình 41.6)", page: "trang 149–150", note: "Sách: chọn tỉ xích trước, vẽ mũi tên theo phương và chiều của lực, rồi ghi kí hiệu lực; độ dài mũi tên biểu diễn độ lớn của lực."},
    ]
  },
  {
    id: 27, group: "Đề 5 – Phần I", num: 1, type: "mc",
    question: "Trong hình bên (đề cương tr.5), lực F1 có độ lớn là",
    options: ["10 N", "20 N", "3 N", "30 N"],
    answer: 3,
    answerText: "D. 30 N",
    fig: "figures/c27_f1_f2.png",
    figCaption: "Hình 27 – hai lực F1, F2 trên hộp gỗ (đề cương, trang 5)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 1", section: "Câu 1", page: "trang 5 (đề 5: trang 1)", note: "Đọc hình: mũi tên đỏ F1 dài gấp 3 lần đoạn tỉ xích 10 N → 3 × 10 = 30 N (đã đo lại từ ảnh PDF]."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 4 – Biểu diễn lực bằng mũi tên (Hình 41.6)", page: "trang 149–150", note: "Sách (Hình 41.6): quy ước vẽ mũi tên và cách đọc độ lớn lực theo tỉ xích cho trước."},
    ]
  },
  {
    id: 28, group: "Đề 5 – Phần I", num: 2, type: "mc",
    question: "Cũng trong hình trên, lực F2 có",
    options: ["nằm ngang, hướng sang phải, 20 N", "thẳng đứng, hướng lên, độ lớn 20 N", "thẳng đứng, hướng xuống, độ lớn 20 N", "thẳng đứng, hướng lên, độ lớn 2 N"],
    answer: 1,
    answerText: "B. thẳng đứng, hướng lên, độ lớn 20 N",
    fig: "figures/c27_f1_f2.png",
    figCaption: "Hình 28 – hai lực F1, F2 trên hộp gỗ (đề cương, trang 5)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 2", section: "Câu 2", page: "trang 5 (đề 5: trang 1)", note: "Đọc hình: mũi tên xanh F2 thẳng đứng hướng LÊN, dài gấp 2 lần tỉ xích 10 N → 20 N."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 3 – Phương và chiều của lực (Hình 41.6)", page: "trang 148–149", note: "Sách: phương và chiều của mũi tên là phương và chiều của lực; độ dài mũi tên biểu diễn độ lớn của lực theo tỉ xích."},
    ]
  },
  {
    id: 29, group: "Đề 5 – Phần I", num: 3, type: "mc",
    question: "Trường hợp nào sau đây lực tác dụng làm vật thay đổi tốc độ?",
    options: ["Dùng tay kéo dãn lò xo", "Bóp méo vỏ lon nước rỗng", "Hãm phanh làm xe đạp chạy chậm lại", "Ép quả bóng bay giữa hai bàn tay"],
    answer: 2,
    answerText: "C. Hãm phanh làm xe đạp chạy chậm lại",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 3", section: "Câu 3", page: "trang 5 (đề 5: trang 1)", note: "'Lực tác dụng lên vật có thể làm thay đổi tốc độ, hướng chuyển động, biến dạng vật.' Các phương án A, B, D chỉ làm biến dạng; phanh làm đổi tốc độ."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 40: Lực là gì?", section: "mục – Tác dụng của lực", page: "trang 145–146", note: "Sách: lực tác dụng lên vật có thể làm thay đổi tốc độ, hướng chuyển động và biến dạng vật."},
    ]
  },
  {
    id: 30, group: "Đề 5 – Phần I", num: 4, type: "mc",
    question: "Khi quả bóng đập vào tường rồi bật ngược lại, lực của tường làm quả bóng",
    options: ["vừa bị biến dạng vừa thay đổi hướng chuyển động", "chỉ thay đổi hướng chuyển động", "không thay đổi gì", "chỉ bị biến dạng"],
    answer: 0,
    answerText: "A. vừa bị biến dạng vừa thay đổi hướng chuyển động",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 4", section: "Câu 4", page: "trang 5 (đề 5: trang 1)", note: "Lực của tường vừa làm bóng biến dạng lúc va chạm, vừa đổi hướng chuyển động (bật ngược lại)."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 40: Lực là gì?", section: "mục – Tác dụng của lực", page: "trang 145–146", note: "Sách: lực của tường vừa làm quả bóng biến dạng lúc va chạm, vừa làm thay đổi hướng chuyển động của bóng."},
    ]
  },
  {
    id: 31, group: "Đề 5 – Phần I", num: 5, type: "mc",
    question: "Độ chia nhỏ nhất của lực kế ở hình bên (đề cương tr.5) là",
    options: ["0,5 N", "1 N", "0,1 N", "5 N"],
    answer: 0,
    answerText: "A. 0,5 N",
    fig: "figures/c31_luc_ke.png",
    figCaption: "Hình 31 – lực kế (đề cương, trang 5)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 5", section: "Câu 5", page: "trang 5 (đề 5: trang 1)", note: "Đọc hình: thang 0–5 N, giữa hai số liên tiếp (1 N) có 2 khoảng chia → ĐCNN = 1 : 2 = 0,5 N. Cùng cách tính với Bài mẫu 2."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "Hình 41.3 – Một số loại lực kế", page: "trang 148", note: "Sách (Hình 41.3): thang đo lực kế từ 0 đến 5 N, giữa hai số liên tiếp có 2 khoảng chia nhỏ → ĐCNN = 1 N : 2 = 0,5 N."},
    ]
  },
  {
    id: 32, group: "Đề 5 – Phần I", num: 6, type: "mc",
    question: "Số chỉ của lực kế ở hình trên là",
    options: ["2 N", "3 N", "2,5 N", "3,5 N"],
    answer: 2,
    answerText: "C. 2,5 N",
    fig: "figures/c31_luc_ke.png",
    figCaption: "Hình 32 – lực kế (đề cương, trang 5)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 6", section: "Câu 6", page: "trang 5 (đề 5: trang 1)", note: "Đọc hình: vạch chỉ nằm giữa 2 N và 3 N; với ĐCNN 0,5 N → 2,5 N."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "Hình 41.3 – Một số loại lực kế", page: "trang 148", note: "Sách (Hình 41.3 – bảng ghi số chỉ của lực kế): đọc số chỉ theo vạch chia trên thang đo."},
    ]
  },
  {
    id: 33, group: "Đề 5 – Phần I", num: 7, type: "mc",
    question: "Mẹ mua 1,5 kg thịt. Khối lượng đó bằng",
    options: ["1,5 lạng", "150 g", "15 g", "15 lạng"],
    answer: 3,
    answerText: "D. 15 lạng",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 7", section: "Câu 7", page: "trang 5 (đề 5: trang 1)", note: "1 kg = 1000 g, 1 lạng = 100 g → 1,5 kg = 1500 g = 15 lạng."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 6: Đo khối lượng", section: "mục – Đơn vị đo khối lượng", page: "trang 20–21", note: "Sách: 1 kg = 1 000 g, 1 lạng = 100 g."},
    ]
  },
  {
    id: 34, group: "Đề 5 – Phần I", num: 8, type: "mc",
    question: "Kết quả đo chiều dài bằng thước có ĐCNN 0,5 cm được ghi đúng là",
    options: ["12,3 cm", "12,5 cm", "12,4 cm", "12,25 cm"],
    answer: 1,
    answerText: "B. 12,5 cm",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 8", section: "Câu 8", page: "trang 5 (đề 5: trang 1)", note: "'Kết quả đo được ghi theo ĐCNN của dụng cụ' → với ĐCNN 0,5 cm chỉ ghi được bội của 0,5: 12,5 cm."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 5: Đo chiều dài", section: "mục – Các bước đo chiều dài", page: "trang 18", note: "Sách: “Bước 5: Ghi kết quả đo theo ĐCNN của thước” – với ĐCNN 0,5 cm chỉ ghi được bội của 0,5 cm."},
    ]
  },
  {
    id: 35, group: "Đề 5 – Phần I", num: 9, type: "mc",
    question: "Trường hợp nào sau đây nên dùng đồng hồ bấm giây?",
    options: ["Đo thời gian một tiết học", "Đo thời gian bạn bơi 50 m", "Đo thời gian của một ngày", "Đo thời gian một năm học"],
    answer: 1,
    answerText: "B. Đo thời gian bạn bơi 50 m",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 9", section: "Câu 9", page: "trang 5 (đề 5: trang 1)", note: "Sách nêu dùng đồng hồ bấm giây để đo thời gian thực hiện các thí nghiệm và sự kiện thể thao; bơi 50 m là sự kiện ngắn cần bấm giây."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 7: Đo thời gian", section: "Hình 7.1 – Các loại đồng hồ", page: "trang 22–23", note: "Sách: “Dùng đồng hồ bấm giây để đo thời gian thực hiện các thí nghiệm và sự kiện thể thao.”"},
    ]
  },
  {
    id: 36, group: "Đề 5 – Phần I", num: 10, type: "mc",
    question: "Nhiệt kế y tế thường có GHĐ khoảng 42 °C vì",
    options: ["thân nhiệt hầu như không quá 42 °C", "thuỷ ngân sôi ở 42 °C", "để nhiệt kế nhẹ hơn", "để đo được nước sôi"],
    answer: 0,
    answerText: "A. thân nhiệt hầu như không quá 42 °C",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 10", section: "Câu 10", page: "trang 5 (đề 5: trang 1)", note: "'Nhiệt kế y tế thường có thang đo từ 35 °C đến 42 °C' vì thân nhiệt người nằm trong khoảng đó; nước sôi 100 °C vượt GHĐ."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 8: Đo nhiệt độ", section: "mục – Thang nhiệt độ Xenxi (Celsius)", page: "trang 24", note: "Sách: nhiệt kế y tế có thang đo 35–42 °C vì nhiệt độ cơ thể người khoảng 37 °C."},
    ]
  },
  {
    id: 37, group: "Đề 5 – Phần I", num: 11, type: "mc",
    question: "Theo thang Celsius, nhiệt độ của nước đang sôi (ở điều kiện thường) là",
    options: ["0 °C", "37 °C", "212 °C", "100 °C"],
    answer: 3,
    answerText: "D. 100 °C",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 11", section: "Câu 11", page: "trang 6 (đề 5: trang 2)", note: "'Nước đá đang tan 0 °C, nước đang sôi 100 °C.'."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 8: Đo nhiệt độ", section: "mục – Thang nhiệt độ Xenxi (Celsius)", page: "trang 24", note: "Sách: nước đang sôi 100 °C, nước đá đang tan 0 °C; 1 °C = 1,8 °F và 0 °C = 32 °F."},
    ]
  },
  {
    id: 38, group: "Đề 5 – Phần I", num: 12, type: "mc",
    question: "Vật nào sau đây không chịu tác dụng của lực tiếp xúc?",
    options: ["Quyển sách nằm trên mặt bàn", "Quả bóng đang được tay ném đi", "Chiếc lá đang rơi trong chân không (bỏ qua không khí)", "Chiếc xe đang được người đẩy"],
    answer: 2,
    answerText: "C. Chiếc lá đang rơi trong chân không (bỏ qua không khí)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 12", section: "Câu 12", page: "trang 6 (đề 5: trang 2)", note: "Trong chân không bỏ qua không khí, lá chỉ chịu lực hút Trái Đất (không tiếp xúc). Các phương án A, B, D đều có vật chạm nhau."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 40: Lực là gì?", section: "mục – Lực tiếp xúc và lực không tiếp xúc", page: "trang 146", note: "Sách: lực tiếp xúc xuất hiện khi hai vật chạm vào nhau; lực hút của Trái Đất là lực không tiếp xúc."},
    ]
  },
  {
    id: 39, group: "Đề 5 – Phần II", num: 1, type: "ds",
    question: "Biểu diễn lực đẩy 30 N của người mẹ tác dụng lên xe nôi theo phương nằm ngang, chiều từ trái sang phải, với tỉ xích 1 cm ứng với 10 N.",
    options: ["a) Gốc mũi tên đặt tại chỗ tay người mẹ tác dụng lên xe.", "b) Mũi tên có phương nằm ngang, hướng từ trái sang phải.", "c) Mũi tên dài 30 cm.", "d) Nếu chọn tỉ xích 1 cm ứng với 5 N thì mũi tên dài 6 cm."],
    answer: [true, true, false, true],
    answerText: "Đ – Đ – S – Đ",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần II – Trắc nghiệm đúng/sai – Câu 1", section: "Câu 1", page: "trang 6 (đề 5: trang 2)", note: "Gốc mũi tên là điểm đặt (a đúng); phương chiều theo đề bài (b đúng); với 1 cm = 10 N thì 30 N → 3 cm, không phải 30 cm (c sai); với 1 cm = 5 N → 30 : 5 = 6 cm (d đúng)."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 4 – Biểu diễn lực bằng mũi tên (Hình 41.6)", page: "trang 149–150", note: "Sách (Hình 41.6): tỉ xích 1 cm ứng với 10 N và cách tính độ dài mũi tên theo tỉ xích."},
    ]
  },
  {
    id: 40, group: "Đề 5 – Phần II", num: 2, type: "ds",
    question: "Bạn Lâm đo khối lượng một quả dưa bằng cân đồng hồ có GHĐ 5 kg, ĐCNN 20 g.",
    options: ["a) Trước khi cân phải chỉnh kim cân về đúng vạch 0.", "b) Cân này có thể cân được quả dưa khoảng 3 kg.", "c) Kết quả đo có thể ghi là 2,45 kg.", "d) Khi đọc, mắt nhìn vuông góc với mặt cân ở đầu kim."],
    answer: [true, true, false, true],
    answerText: "Đ – Đ – S – Đ",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần II – Trắc nghiệm đúng/sai – Câu 2", section: "Câu 2", page: "trang 6 (đề 5: trang 2)", note: "a), b), d) đúng theo quy trình và GHĐ 5 kg. c) Sai: ĐCNN 20 g = 0,02 kg nên kết quả phải là bội của 0,02 kg; 2,45 : 0,02 = 122,5 không nguyên."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 6: Đo khối lượng", section: "mục – Dùng cân đồng hồ", page: "trang 20–21", note: "Sách: kết quả cân được ghi theo ĐCNN của cân (ĐCNN 20 g = 0,02 kg nên kết quả phải là bội của 0,02 kg)."},
    ]
  },
  {
    id: 41, group: "Đề 5 – Phần II", num: 3, type: "ds",
    question: "Đo thân nhiệt một bạn học sinh lúc sáng được 36,8 °C, lúc chiều được 38,6 °C.",
    options: ["a) Nhiệt độ cơ thể buổi chiều cao hơn buổi sáng 1,8 °C.", "b) Nhiệt độ 38,6 °C cho thấy bạn có dấu hiệu sốt.", "c) 36,8 °C tương ứng với khoảng 98,2 °F.", "d) Khi bị sốt cao, tự ý dùng thuốc liều cao là cách an toàn nhất."],
    answer: [true, true, true, false],
    answerText: "Đ – Đ – Đ – S",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần II – Trắc nghiệm đúng/sai – Câu 3", section: "Câu 3", page: "trang 6 (đề 5: trang 2)", note: "a) 38,6 − 36,8 = 1,8 °C; b) 38,6 °C vượt 37 °C là sốt (sách: thân nhiệt ~37 °C); c) 36,8 × 1,8 + 32 = 98,24 ≈ 98,2 °F; d) Sai – không tự ý dùng thuốc liều cao."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 8: Đo nhiệt độ", section: "mục – Thang nhiệt độ Xenxi và cách chuyển đổi nhiệt độ", page: "trang 24–25", note: "Sách: nhiệt độ cơ thể người khoảng 37 °C; t(°F) = t(°C) × 1,8 + 32."},
    ]
  },
  {
    id: 42, group: "Đề 5 – Phần II", num: 4, type: "ds",
    question: "Bạn Trang treo một túi cam vào lực kế lò xo; lò xo dãn ra và lực kế chỉ 12 N.",
    options: ["a) Lực hút của Trái Đất làm túi cam kéo lò xo dãn ra.", "b) Lực của túi cam làm lò xo bị biến dạng.", "c) Số chỉ 12 N là khối lượng của túi cam.", "d) Trọng lượng của túi cam có phương thẳng đứng, chiều từ trên xuống dưới."],
    answer: [true, true, false, true],
    answerText: "Đ – Đ – S – Đ",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần II – Trắc nghiệm đúng/sai – Câu 4", section: "Câu 4", page: "trang 6 (đề 5: trang 2)", note: "a), b) đúng: lực hút Trái Đất (trọng lượng) kéo túi làm lò xo dãn (sách tr.151, 154). c) Sai: 12 N là TRỌNG LƯỢNG, không phải khối lượng (kg). d) Đúng: lực hút Trái Đất thẳng đứng từ trên xuống (sách tr.156)."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 42: Biến dạng của lò xo", section: "mục – Biến dạng của lò xo", page: "trang 151", note: "Sách: kéo hai đầu lò xo thì lò xo dãn ra; khi thôi tác dụng lực, lò xo tự co lại về hình dạng ban đầu."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 43: Trọng lượng, lực hấp dẫn", section: "mục – Trọng lượng và lực hút của Trái Đất", page: "trang 154–156", note: "Sách: trọng lượng P (niutơn) gần bằng 10 lần số đo khối lượng m (kilôgam); lực hút của Trái Đất có phương thẳng đứng, chiều từ trên xuống."},
    ]
  },
  {
    id: 43, group: "Đề 5 – Phần III", num: 1, type: "mc",
    question: "Lực F được biểu diễn bằng mũi tên dài 2,5 cm, tỉ xích 1 cm ứng với 4 N. Độ lớn của lực F bằng bao nhiêu niutơn?",
    options: ["2,5 N", "10 N", "4 N", "16 N"],
    answer: 1,
    answerText: "10 N",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần III – Trắc nghiệm trả lời ngắn – Câu 1", section: "Câu 1", page: "trang 6 (đề 5: trang 2)", note: "F = 2,5 × 4 = 10 N."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục – Công thức tính độ lớn lực theo tỉ xích", page: "trang 149–150", note: "Sách: độ lớn lực = (độ dài mũi tên ÷ độ dài đoạn tỉ xích) × giá trị đoạn tỉ xích."},
    ]
  },
  {
    id: 44, group: "Đề 5 – Phần III", num: 2, type: "mc",
    question: "Đổi 0,8 m ra milimét (mm).",
    options: ["8 mm", "80 mm", "800 mm", "8000 mm"],
    answer: 2,
    answerText: "800 mm",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần III – Trắc nghiệm trả lời ngắn – Câu 2", section: "Câu 2", page: "trang 6 (đề 5: trang 2)", note: "1 m = 1000 mm nên 0,8 m = 0,8 × 1000 = 800 mm."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 5: Đo chiều dài", section: "mục – Một số đơn vị đo độ dài", page: "trang 17", note: "Sách: 1 m = 1 000 mm."},
    ]
  },
  {
    id: 45, group: "Đề 5 – Phần III", num: 3, type: "mc",
    question: "Một bạn chạy 100 m hết 16,5 s; một bạn khác chạy hết 15,8 s. Hai bạn về đích cách nhau bao nhiêu giây?",
    options: ["0,7 s", "0,8 s", "32,3 s", "1 s"],
    answer: 0,
    answerText: "0,7 s",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần III – Trắc nghiệm trả lời ngắn – Câu 3", section: "Câu 3", page: "trang 6 (đề 5: trang 2)", note: "16,5 − 15,8 = 0,7 s."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 7: Đo thời gian", section: "mục – Đo thời gian", page: "trang 22–23", note: "Sách: đo thời gian bằng đồng hồ và đồng hồ bấm giây theo quy trình đã nêu."},
    ]
  },
  {
    id: 46, group: "Đề 5 – Phần III", num: 4, type: "mc",
    question: "Nhiệt độ 104 °F tương ứng với bao nhiêu °C?",
    options: ["40 °C", "72 °C", "136 °C", "20 °C"],
    answer: 0,
    answerText: "40 °C",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần III – Trắc nghiệm trả lời ngắn – Câu 4", section: "Câu 4", page: "trang 6 (đề 5: trang 2)", note: "t(°F) = t(°C) × 1,8 + 32 → t(°C) = (104 − 32) : 1,8 = 72 : 1,8 = 40 °C."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 8: Đo nhiệt độ", section: "mục – Cách chuyển đổi nhiệt độ", page: "trang 25", note: "Sách: t(°F) = t(°C) × 1,8 + 32 → ngược lại t(°C) = (t(°F) − 32) : 1,8."},
    ]
  },
  {
    id: 47, group: "Đề 5 – Phần III", num: 5, type: "mc",
    question: "Một túi gạo 5 kg được chia đều thành 4 túi nhỏ. Mỗi túi nhỏ có khối lượng bao nhiêu gam?",
    options: ["500 g", "1250 g", "125 g", "2500 g"],
    answer: 1,
    answerText: "1250 g",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần III – Trắc nghiệm trả lời ngắn – Câu 5", section: "Câu 5", page: "trang 6 (đề 5: trang 2)", note: "5 kg : 4 = 1,25 kg; 1 kg = 1000 g → 1,25 kg = 1250 g."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 6: Đo khối lượng", section: "mục – Đơn vị đo khối lượng", page: "trang 20–21", note: "Sách: 1 kg = 1 000 g."},
    ]
  },
  {
    id: 48, group: "Đề 5 – Phần III", num: 6, type: "mc",
    question: "Sắp xếp các bước đo nhiệt độ cơ thể bằng nhiệt kế y tế thuỷ ngân theo đúng thứ tự: (1) Kẹp nhiệt kế vào nách khoảng 2 – 3 phút; (2) Vẩy cho thuỷ ngân tụt xuống dưới vạch thấp nhất (chú ý an toàn); (3) Lấy nhiệt kế ra, đọc kết quả; (4) Lau sạch nhiệt kế bằng bông y tế rồi cất vào hộp.",
    options: ["1234", "2134", "2341", "3412"],
    answer: 1,
    answerText: "2134",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 5 – Phần III – Trắc nghiệm trả lời ngắn – Câu 6", section: "Câu 6", page: "trang 6 (đề 5: trang 2)", note: "Sách nêu thứ tự: lau sạch → vẩy thuỷ ngân tụt xuống → đặt vào nách 2–3 phút → lấy ra đọc → lau và cất. Với 4 bước đã cho: vẩy (2) → kẹp (1) → đọc (3) → lau cất (4)."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 8: Đo nhiệt độ", section: "mục – Sử dụng nhiệt kế y tế", page: "trang 26–27", note: "Sách: lau sạch đầu kim loại → nhấn nút khởi động → đặt vào nách 2–3 phút → lấy ra đọc → lau và cất."},
    ]
  },
  {
    id: 49, group: "Đề 6 – Phần I", num: 1, type: "mc",
    question: "Một lực 15 N được biểu diễn bằng mũi tên dài 3 cm. Tỉ xích đã chọn là",
    options: ["1 cm ứng với 5 N", "1 cm ứng với 15 N", "1 cm ứng với 3 N", "1 cm ứng với 45 N"],
    answer: 0,
    answerText: "A. 1 cm ứng với 5 N",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 1", section: "Câu 1", page: "trang 7 (đề 6: trang 1)", note: "Giá trị một đoạn tỉ xích = 15 N : 3 cm = 5 N/cm."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục – Công thức tính độ lớn lực theo tỉ xích", page: "trang 149–150", note: "Sách: giá trị một đoạn tỉ xích = độ lớn lực : độ dài mũi tên."},
    ]
  },
  {
    id: 50, group: "Đề 6 – Phần I", num: 2, type: "mc",
    question: "Cùng tỉ xích 1 cm ứng với 20 N, lực 50 N được biểu diễn bằng mũi tên dài",
    options: ["2 cm", "10 cm", "5 cm", "2,5 cm"],
    answer: 3,
    answerText: "D. 2,5 cm",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 2", section: "Câu 2", page: "trang 7 (đề 6: trang 1)", note: "Chiều dài mũi tên = 50 : 20 = 2,5 cm."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục – Công thức tính độ lớn lực theo tỉ xích", page: "trang 149–150", note: "Sách: chiều dài mũi tên = độ lớn lực : giá trị một đoạn tỉ xích."},
    ]
  },
  {
    id: 51, group: "Đề 6 – Phần I", num: 3, type: "mc",
    question: "Lực của vận động viên cử tạ nâng quả tạ lên cao có",
    options: ["phương nằm ngang", "phương thẳng đứng, chiều từ dưới lên", "phương thẳng đứng, chiều từ trên xuống", "phương xiên"],
    answer: 1,
    answerText: "B. phương thẳng đứng, chiều từ dưới lên",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 3", section: "Câu 3", page: "trang 7 (đề 6: trang 1)", note: "Nâng tạ lên cao theo phương thẳng đứng, chiều từ dưới lên."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 40: Lực là gì?", section: "mục – Tác dụng của lực", page: "trang 145–146", note: "Sách: lực làm vật chuyển động, thay đổi tốc độ và hướng chuyển động; nâng quả tạ lên cao là lực có phương thẳng đứng, chiều từ dưới lên."},
    ]
  },
  {
    id: 52, group: "Đề 6 – Phần I", num: 4, type: "mc",
    question: "Để đo lực khoảng 8 N, nên chọn lực kế có",
    options: ["GHĐ 5 N, ĐCNN 0,1 N", "GHĐ 2 N, ĐCNN 0,05 N", "GHĐ 10 N, ĐCNN 0,2 N", "GHĐ 100 N, ĐCNN 5 N"],
    answer: 2,
    answerText: "C. GHĐ 10 N, ĐCNN 0,2 N",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 4", section: "Câu 4", page: "trang 7 (đề 6: trang 1)", note: "GHĐ phải lớn hơn lực cần đo (8 N) nên loại 5 N và 2 N; trong các loại đủ GHĐ, chọn 10 N có ĐCNN nhỏ hơn (0,2 N so với 5 N) để chính xác hơn."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "Hình 41.3 – Một số loại lực kế", page: "trang 148", note: "Sách (Hình 41.3): các loại lực kế có GHĐ 2 N, 5 N, 10 N; cần chọn lực kế có GHĐ lớn hơn lực cần đo và ĐCNN nhỏ hơn để đo chính xác hơn."},
    ]
  },
  {
    id: 53, group: "Đề 6 – Phần I", num: 5, type: "mc",
    question: "Khi treo vật vào lực kế, kim chỉ ở vạch thứ 7 tính từ vạch 0; lực kế có ĐCNN 0,2 N. Số chỉ của lực kế là",
    options: ["0,7 N", "7 N", "1,4 N", "3,5 N"],
    answer: 2,
    answerText: "C. 1,4 N",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 5", section: "Câu 5", page: "trang 7 (đề 6: trang 1)", note: "Số chỉ = số vạch × ĐCNN = 7 × 0,2 = 1,4 N."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "Hình 41.3 – Một số loại lực kế", page: "trang 148", note: "Sách (Hình 41.3): số chỉ của lực kế tính theo vạch chia trên thang đo."},
    ]
  },
  {
    id: 54, group: "Đề 6 – Phần I", num: 6, type: "mc",
    question: "Đo độ dày một quyển sách 200 tờ được 1,6 cm (không kể bìa). Độ dày một tờ giấy là",
    options: ["0,8 mm", "0,08 mm", "0,16 mm", "0,008 mm"],
    answer: 1,
    answerText: "B. 0,08 mm",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 6", section: "Câu 6", page: "trang 7 (đề 6: trang 1)", note: "1,6 cm = 16 mm; 16 mm : 200 = 0,08 mm."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 5: Đo chiều dài", section: "mục – Một số đơn vị đo độ dài", page: "trang 17", note: "Sách: 1 cm = 10 mm."},
    ]
  },
  {
    id: 55, group: "Đề 6 – Phần I", num: 7, type: "mc",
    question: "Một thang máy có ghi 'Tải trọng tối đa 630 kg'. Với khối lượng trung bình mỗi người 60 kg, thang máy chở an toàn được nhiều nhất",
    options: ["10 người", "11 người", "9 người", "12 người"],
    answer: 0,
    answerText: "A. 10 người",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 7", section: "Câu 7", page: "trang 7 (đề 6: trang 1)", note: "630 : 60 = 10,5 → số nguyên lớn nhất không vượt tải trọng là 10 người."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 6: Đo khối lượng", section: "mục – Đơn vị đo khối lượng", page: "trang 20–21", note: "Sách: 1 kg = 1 000 g."},
    ]
  },
  {
    id: 56, group: "Đề 6 – Phần I", num: 8, type: "mc",
    question: "Trong bài thi chạy, bạn An xuất phát lúc đồng hồ chỉ 0 min 0,0 s và về đích lúc 1 min 12,4 s. Thời gian chạy của An là",
    options: ["112,4 s", "1,124 s", "60,0 s", "72,4 s"],
    answer: 3,
    answerText: "D. 72,4 s",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 8", section: "Câu 8", page: "trang 7 (đề 6: trang 1)", note: "1 min = 60 s nên 1 min 12,4 s = 60 + 12,4 = 72,4 s."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 7: Đo thời gian", section: "mục – Đơn vị đo thời gian", page: "trang 22", note: "Sách: 1 phút = 60 giây."},
    ]
  },
  {
    id: 57, group: "Đề 6 – Phần I", num: 9, type: "mc",
    question: "Nhiệt độ ngoài trời một ngày mùa đông ở vùng núi là −2 °C. Nhiệt độ đó tương ứng với",
    options: ["−3,6 °F", "30 °F", "35,6 °F", "28,4 °F"],
    answer: 3,
    answerText: "D. 28,4 °F",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 9", section: "Câu 9", page: "trang 7 (đề 6: trang 1)", note: "t(°F) = (−2) × 1,8 + 32 = −3,6 + 32 = 28,4 °F. (−3,6 chỉ là tích −2 × 1,8, chưa cộng 32.)."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 8: Đo nhiệt độ", section: "mục – Cách chuyển đổi nhiệt độ", page: "trang 25", note: "Sách: t(°F) = t(°C) × 1,8 + 32."},
    ]
  },
  {
    id: 58, group: "Đề 6 – Phần I", num: 10, type: "mc",
    question: "Một lò xo treo thẳng đứng, đầu dưới móc quả nặng. Phát biểu nào sau đây sai?",
    options: ["Lò xo tác dụng lên quả nặng một lực kéo hướng lên.", "Quả nặng kéo lò xo làm lò xo dãn ra.", "Lực của lò xo lên quả nặng là lực không tiếp xúc.", "Trái Đất hút quả nặng bằng một lực hướng xuống."],
    answer: 2,
    answerText: "C. Lực của lò xo lên quả nặng là lực không tiếp xúc (là phát biểu SAI)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 10", section: "Câu 10", page: "trang 7 (đề 6: trang 1)", note: "Lò xo chạm quả nặng nên lực của lò xo là lực TIẾP XÚC → phát biểu C sai. A, B đúng theo Bài 42; D đúng theo Bài 43."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 40: Lực là gì?", section: "mục – Lực tiếp xúc và lực không tiếp xúc", page: "trang 146", note: "Sách: lò xo chạm vào quả nặng nên lực của lò xo là lực tiếp xúc."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 42: Biến dạng của lò xo", section: "mục – Biến dạng của lò xo", page: "trang 151–153", note: "Sách: lò xo bị kéo dãn ra, chiều dài thay đổi theo lực tác dụng."},
    ]
  },
  {
    id: 59, group: "Đề 6 – Phần I", num: 11, type: "mc",
    question: "Hai bạn cùng đẩy một thùng hàng theo phương nằm ngang, cùng chiều từ trái sang phải với các lực 40 N và 60 N. Nếu biểu diễn hai lực theo tỉ xích 1 cm ứng với 20 N thì hai mũi tên dài lần lượt là",
    options: ["2 cm và 3 cm", "4 cm và 6 cm", "20 cm và 30 cm", "1 cm và 1,5 cm"],
    answer: 0,
    answerText: "A. 2 cm và 3 cm",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 11", section: "Câu 11", page: "trang 7 (đề 6: trang 1)", note: "40 : 20 = 2 cm; 60 : 20 = 3 cm."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục – Công thức tính độ lớn lực theo tỉ xích", page: "trang 149–150", note: "Sách: chiều dài mũi tên = độ lớn lực : giá trị một đoạn tỉ xích."},
    ]
  },
  {
    id: 60, group: "Đề 6 – Phần I", num: 12, type: "mc",
    question: "Khi đo nhiệt độ của nước nóng (khoảng 70 °C) trong cốc, nên dùng",
    options: ["nhiệt kế y tế", "nhiệt kế phòng thí nghiệm có GHĐ 110 °C", "nhiệt kế dầu có GHĐ 30 °C", "nhiệt kế rượu có GHĐ 50 °C"],
    answer: 1,
    answerText: "B. nhiệt kế phòng thí nghiệm có GHĐ 110 °C",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần I – Trắc nghiệm nhiều lựa chọn – Câu 12", section: "Câu 12", page: "trang 7 (đề 6: trang 1)", note: "Cần GHĐ lớn hơn 70 °C. Nhiệt kế y tế chỉ đến 42 °C, loại 30 °C và 50 °C cũng không đủ; chỉ còn GHĐ 110 °C."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 8: Đo nhiệt độ", section: "mục – Các loại nhiệt kế", page: "trang 26–27", note: "Sách: nhiệt kế y tế có thang đo 35–42 °C, không đo được nước nóng khoảng 70 °C."},
    ]
  },
  {
    id: 61, group: "Đề 6 – Phần II", num: 1, type: "ds",
    question: "Trên hình bên (đề cương tr.8), hai lực F1 và F2 cùng tác dụng vào hộp tại điểm O, theo tỉ xích cho trên hình.",
    options: ["a) Hai lực có cùng điểm đặt O.", "b) F1 có phương nằm ngang, chiều từ trái sang phải, độ lớn 30 N.", "c) F2 có độ lớn lớn hơn F1.", "d) Hai lực có cùng phương."],
    answer: [true, true, false, false],
    answerText: "Đ – Đ – S – S",
    fig: "figures/c61_f1_f2.png",
    figCaption: "Hình 61 – hai lực F1, F2 trên hộp gỗ (đề cương, trang 8)",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần II – Trắc nghiệm đúng/sai – Câu 1", section: "Câu 1", page: "trang 7 (đề 6: trang 1); hình ở trang 8 (đề 6: trang 2)", note: "Đọc hình: cả hai mũi tên đều gốc tại O (a đúng); F1 đỏ ngang sang phải, dài 3 tỉ xích × 10 N = 30 N (b đúng); F2 xanh dài 2 tỉ xích = 20 N < 30 N (c sai); một lực ngang, một lực dọc nên khác phương (d sai)."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục 4 – Biểu diễn lực bằng mũi tên (Hình 41.6) (Hình 41.6)", page: "trang 149–150", note: "Sách: đọc độ lớn và phương chiều của từng lực theo tỉ xích vẽ trong hình."},
    ]
  },
  {
    id: 62, group: "Đề 6 – Phần II", num: 2, type: "ds",
    question: "Bạn Phúc đo thể tích một viên bi sắt bằng bình chia độ có ĐCNN 1 mL: mực nước ban đầu 40 mL; thả 10 viên bi giống nhau chìm hẳn trong nước thì mực nước dâng đến 55 mL.",
    options: ["a) Thể tích của 10 viên bi là 15 cm³.", "b) Thể tích mỗi viên bi là 1,5 cm³.", "c) Thả 10 viên bi thay vì 1 viên giúp kết quả chính xác hơn với bình có ĐCNN 1 mL.", "d) Có thể dùng cách này để đo thể tích của một miếng xốp nổi trên mặt nước."],
    answer: [true, true, true, false],
    answerText: "Đ – Đ – Đ – S",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần II – Trắc nghiệm đúng/sai – Câu 2", section: "Câu 2", page: "trang 8 (đề 6: trang 2)", note: "1 mL = 1 cm³ → 55 − 40 = 15 cm³ (a đúng); 15 : 10 = 1,5 cm³ (b đúng); dùng 10 viên làm mức dâng lớn hơn, giảm sai số tương đối với ĐCNN 1 mL (c đúng); xốp nổi không chìm hẳn nên không đo được cách này (d sai)."},
    ]
  },
  {
    id: 63, group: "Đề 6 – Phần II", num: 3, type: "ds",
    question: "Trên đường có biển báo cấm xe có tổng khối lượng (cả xe và hàng) trên 10 t đi qua. Một xe tải có khối lượng 6,5 tấn đang chở 70 bao gạo, mỗi bao 50 kg.",
    options: ["a) Kí hiệu 't' trên biển báo là tấn.", "b) Khối lượng gạo trên xe là 3,5 tấn.", "c) Tổng khối lượng xe và gạo là 10 tấn nên xe được phép đi qua.", "d) Nếu xe chở thêm 2 bao gạo như trên thì vẫn được phép đi qua."],
    answer: [true, true, true, false],
    answerText: "Đ – Đ – Đ – S",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần II – Trắc nghiệm đúng/sai – Câu 3", section: "Câu 3", page: "trang 8 (đề 6: trang 2)", note: "1 tấn = 1000 kg. a) đúng; b) 70 × 50 kg = 3500 kg = 3,5 tấn; c) 6,5 + 3,5 = 10 tấn, biển cấm 'trên 10 t' (nghiêm ngặt lớn hơn 10) nên 10 tấn được đi; d) thêm 2 bao = 100 kg → 10,1 tấn > 10 tấn nên KHÔNG được đi."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 6: Đo khối lượng", section: "mục – Đơn vị đo khối lượng", page: "trang 20", note: "Sách: 1 tấn = 1 000 kg."},
    ]
  },
  {
    id: 64, group: "Đề 6 – Phần II", num: 4, type: "ds",
    question: "Một lực kế lò xo có GHĐ 5 N, ĐCNN 0,1 N.",
    options: ["a) Có thể dùng lực kế này để đo trọng lượng của một vật khoảng 8 N.", "b) Treo vật quá nặng có thể làm lò xo của lực kế bị hỏng (không trở lại hình dạng ban đầu).", "c) Kết quả đo có thể ghi là 2,35 N.", "d) Khi đo lực kéo theo phương nằm ngang, phải giữ lực kế nằm ngang."],
    answer: [false, true, false, true],
    answerText: "S – Đ – S – Đ",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần II – Trắc nghiệm đúng/sai – Câu 4", section: "Câu 4", page: "trang 8 (đề 6: trang 2)", note: "a) Sai: 8 N > GHĐ 5 N. b) Đúng: quá tải làm lò xo biến dạng không hồi phục (Bài 42). c) Sai: ĐCNN 0,1 N nên không ghi 2,35 N. d) Đúng: cầm lực kế dọc theo phương lực cần đo."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "Hình 41.3 – Một số loại lực kế", page: "trang 148", note: "Sách (Hình 41.3): GHĐ và ĐCNN của lực kế; số chỉ phải là bội của ĐCNN. Lực kế quá tải sẽ làm lò xo biến dạng không hồi phục (Bài 42, trang 151–153)."},
    ]
  },
  {
    id: 65, group: "Đề 6 – Phần III", num: 1, type: "mc",
    question: "Một lực 45 N được biểu diễn theo tỉ xích 1 cm ứng với 15 N. Mũi tên dài bao nhiêu cm?",
    options: ["15 cm", "3 cm", "45 cm", "675 cm"],
    answer: 1,
    answerText: "3 cm",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần III – Trắc nghiệm trả lời ngắn – Câu 1", section: "Câu 1", page: "trang 8 (đề 6: trang 2)", note: "45 : 15 = 3 cm."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục – Công thức tính độ lớn lực theo tỉ xích", page: "trang 149–150", note: "Sách: chiều dài mũi tên = độ lớn lực : giá trị một đoạn tỉ xích."},
    ]
  },
  {
    id: 66, group: "Đề 6 – Phần III", num: 2, type: "mc",
    question: "Mũi tên biểu diễn lực kéo dài 3,5 cm, tỉ xích 1 cm ứng với 20 N. Lực kéo bằng bao nhiêu niutơn?",
    options: ["3,5 N", "70 N", "20 N", "140 N"],
    answer: 1,
    answerText: "70 N",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần III – Trắc nghiệm trả lời ngắn – Câu 2", section: "Câu 2", page: "trang 8 (đề 6: trang 2)", note: "F = 3,5 × 20 = 70 N."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương VIII: Lực trong đời sống – Bài 41: Biểu diễn lực", section: "mục – Công thức tính độ lớn lực theo tỉ xích", page: "trang 149–150", note: "Sách: độ lớn lực = (độ dài mũi tên ÷ độ dài đoạn tỉ xích) × giá trị đoạn tỉ xích."},
    ]
  },
  {
    id: 67, group: "Đề 6 – Phần III", num: 3, type: "mc",
    question: "Một xấp 100 tờ giấy dày 9 mm. Độ dày mỗi tờ giấy bằng bao nhiêu mm?",
    options: ["0,09 mm", "0,9 mm", "9 mm", "0,009 mm"],
    answer: 0,
    answerText: "0,09 mm",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần III – Trắc nghiệm trả lời ngắn – Câu 3", section: "Câu 3", page: "trang 8 (đề 6: trang 2)", note: "9 mm : 100 = 0,09 mm."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 5: Đo chiều dài", section: "mục – Một số đơn vị đo độ dài", page: "trang 17", note: "Sách: 1 mm = 0,001 m; độ dày được đo bằng thước có ĐCNN nhỏ."},
    ]
  },
  {
    id: 68, group: "Đề 6 – Phần III", num: 4, type: "mc",
    question: "Một chiếc đồng hồ cát chảy hết cát trong 3 phút. Muốn đo khoảng thời gian 15 phút thì cần lật đồng hồ đó bao nhiêu lần (tính cả lần đặt đầu tiên)?",
    options: ["15 lần", "3 lần", "5 lần", "12 lần"],
    answer: 2,
    answerText: "5 lần",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần III – Trắc nghiệm trả lời ngắn – Câu 4", section: "Câu 4", page: "trang 8 (đề 6: trang 2)", note: "15 : 3 = 5 lần (mỗi lần chảy hết 3 phút, tính cả lần đặt đầu)."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 7: Đo thời gian", section: "mục – Đo thời gian", page: "trang 22–23", note: "Sách: đo thời gian bằng đồng hồ, đồng hồ bấm giây, đồng hồ cát."},
    ]
  },
  {
    id: 69, group: "Đề 6 – Phần III", num: 5, type: "mc",
    question: "Nhiệt độ cơ thể một người tăng từ 36,5 °C lên 39,2 °C. Nhiệt độ đã tăng thêm bao nhiêu °C?",
    options: ["2,7 °C", "2,8 °C", "75,7 °C", "3 °C"],
    answer: 0,
    answerText: "2,7 °C",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần III – Trắc nghiệm trả lời ngắn – Câu 5", section: "Câu 5", page: "trang 8 (đề 6: trang 2)", note: "39,2 − 36,5 = 2,7 °C."},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 8: Đo nhiệt độ", section: "mục – Thang nhiệt độ Xenxi (Celsius)", page: "trang 24", note: "Sách: nhiệt độ cơ thể người bình thường khoảng 37 °C."},
    ]
  },
  {
    id: 70, group: "Đề 6 – Phần III", num: 6, type: "mc",
    question: "Sắp xếp các bước đo khối lượng nước trong cốc bằng cân điện tử theo đúng thứ tự: (1) Rót nước vào cốc đang đặt trên cân; (2) Đặt cốc rỗng lên đĩa cân; (3) Nhấn nút TARE để cân trở về 0; (4) Đọc số chỉ trên màn hình.",
    options: ["1234", "3124", "2314", "2341"],
    answer: 2,
    answerText: "2314",
    refs: [
      {doc: "Đề cương Lý kỳ I lớp 6 (Ôn tập Khoa học tự nhiên 6 – Phần Vật lí)", part: "Đề Ôn tập số 6 – Phần III – Trắc nghiệm trả lời ngắn – Câu 6", section: "Câu 6", page: "trang 8 (đề 6: trang 2)", note: ""},
      {doc: "Khoa học tự nhiên 6 (NXB Giáo dục và Đào tạo)", part: "Chương I: Mở đầu về khoa học tự nhiên – Bài 6: Đo khối lượng", section: "mục – Dùng cân điện tử", page: "trang 21", note: "Sách: đặt cốc rỗng lên đĩa cân → nhấn nút TARE để cân trừ về 0 → rót nước vào → đọc số chỉ trên màn hình."},
    ]
  },
];
