# Nói được ngay · Tiếng Anh giao tiếp

App web luyện nói tiếng Anh dùng trong đời sống, cho sinh viên và người đi làm từ 16 tuổi, trình độ A2 đến B2. Có 16 chặng, 64 bài, 16 thử thách nói 60 giây, 320 mẫu câu, 24 câu cứu nguy và 16 cuộc trò chuyện thật, cùng bài kiểm tra đầu vào khoảng 3 phút, tất cả có giọng đọc.

## Bật trang

1. Thư mục này chạy sẵn trên GitHub Pages của repo `toeic500-online`.
2. Trang giáo viên: `quan-ly.html` trong cùng thư mục.
3. Link học: `https://phamthingochuyen891997-jpg.github.io/toeic500-online/giao-tiep/`
4. Mở `quan-ly.html`, làm phần **Cài đặt một lần** để tiến độ lưu theo Gmail.

## Cách lưu tiến độ

Học viên phải đăng nhập bằng Gmail bất kỳ mới vào học, không cần kích hoạt. Tiến độ lưu ở Firestore `gt_progress/{email}` và trong máy. Bảng tuần lưu ở `gt_board/{uid}`, chỉ gồm biệt danh và điểm của người tự chọn tham gia. Bản ghi âm chỉ nằm trong máy người học, trừ khi học viên bấm "Gửi cô nghe và góp ý" và đồng ý gửi: khi đó tên bài và lời góp ý nằm ở `gt_voice/{uid}_{0..2}`, âm thanh ở `gt_sound` cùng mã (mỗi người tối đa 3 bài). Nút gửi tự ẩn khi Rules chưa có hai đoạn này.

## Các tệp

- `index.html`, `app.css`, `app.js`: app học
- `cloud.js`: đăng nhập và lưu Firebase
- `data.js`: nội dung bài học
- `calls.js`: 16 cuộc trò chuyện thật (giọng đọc: `audio/c1.json` đến `c16.json`)
- `samples.js`: câu trả lời mẫu cho trò chuyện, thử thách và nhiệm vụ (giọng đọc: `audio/s1.json` đến `s16.json`)
- `my.js`: 12 câu hỏi của Sổ của tôi (`audio/my.json`) và câu hỏi khác cho lần nói lại (`audio/v1.json` đến `v16.json`)
- `dict.js`: nghĩa từng từ khi bấm vào chữ (giọng đọc từ lẻ: `audio/w0.json` đến `w47.json`). Thêm bài có từ mới thì thêm nghĩa ở đây.
- `cards.js`: thẻ từ vựng, 16 chủ đề, mỗi chủ đề 20 từ (giọng đọc: `audio/f1.json` đến `f16.json`, `w` là từ, `e` là câu ví dụ). Tiến độ nằm trong lịch ôn chung `srs`, khóa `f:<chủ đề>-<thứ tự>`, nên chỉ thêm từ vào cuối bộ, đừng đổi thứ tự.
- `people.js`: thẻ vai theo cặp, bài hỏi lại, tình huống bất ngờ (giọng đọc: `audio/p1.json` đến `p16.json`) và câu nghe nhiều giọng (`audio/n1.json` đến `n16.json`: `n` sạch, `nn` có tiếng quán, `u` giọng Mỹ)
- `videos.js`, `quiz.js`: 64 video YouTube và bài tập kèm theo (câu mẫu: `audio/b1.json` đến `b16.json`)
- `deep.js`: nói sâu hơn. Hội thoại thứ hai của từng bài, hai mức câu cho cùng một ý, tình huống ở Việt Nam (giọng đọc: `audio/d<chủ đề>-<bài>.json`, `audio/c201.json` đến `c216.json`). Màn hình: `#sau`, `#sau-1`, `#sau-1-1`, `#viec-201`
- `story.js`: truyện nhiều tập Cánh cửa xanh (`STORY`, giọng đọc `audio/s1.json` đến `s4.json`) và chuyện hài vì nói nhầm (`MIXUP`, `audio/mix.json`). Màn hình: `#truyen`, `#truyen-1`, `#noinham`, `#noinham-1`. Tập sau mở khi học xong một bài; các kết đã gặp lưu ở `S.st`
- `jobs.js`: gói tình huống theo nghề (giọng đọc: `audio/c111.json` đến `c133.json`)
- `sounds.js`: 9 nhóm âm để đánh giá phát âm (giọng đọc: `audio/pr.json`). Điểm là tỉ lệ từ mà máy nhận giọng nói nghe ra, không phải điểm từng âm vị.
- `clips.js`: mốc giờ các đoạn để nhại theo trong video. Video chưa có mốc thì người học tự chọn câu.
- `stress.js`, `pitch.js`: bài trọng âm, ngữ điệu và phần đo cao độ giọng, đếm âm tiết cho mức nói theo tháng, đều tính trong máy (giọng đọc: `audio/st.json`, `audio/nd.json`)
- `fix.js`: luật sửa lỗi hay gặp và lời nhận xét sau khi nói. Thêm luật mới thì thử lại trên toàn bộ câu mẫu, không được báo nhầm câu nào. Câu gợi ý luôn là câu của chính người học (đã sửa lỗi), không thay bằng câu mẫu; trả lời khác mẫu không phải là sai.
- Câu đã sửa được giữ trong tiến độ (`er`, tối đa 40 câu) để luyện lại ở `#loi`; `quan-ly.html` gộp cả lớp thành mục Lớp cần gì
- `asr.js`, `asr/`: bộ nghe chạy trong máy cho iPhone (tải một lần 61 MB khi người học bấm), giọng nói không rời khỏi máy
- `art.js`: hình nhân vật và bối cảnh
- `img/`: hình 3D, tên tệp là mã Unicode
- `audio/`: giọng đọc, mỗi bài một tệp; `t.json` là bài kiểm tra đầu vào
- `nhac/`: tệp lịch nhắc học cho iPhone và máy Mac, mỗi giờ một tệp
- `#ngaydau`: cùng một câu hỏi ở ngày đầu, ngày 7, ngày 30 (câu hỏi: `audio/tn.json`). Bản ghi nằm trong máy, số đo nằm trong tiến độ (`tn`). `#giay`: xong 4 chặng bất kỳ được một giấy chứng nhận, ghi trong `ct`, tên trên giấy ở `nm`
- `quan-ly.html`: giáo viên theo dõi học viên
- `firestore.rules.txt`: Rules cần dán vào Firebase
- `sw.js`: mở app khi không có mạng

Khi sửa `app.js`, `app.css`, `cloud.js`, `calls.js`, `samples.js`, `my.js`, `dict.js`, `cards.js`, `people.js`, `quiz.js`, `jobs.js`, `deep.js`, `story.js`, `sounds.js`, `videos.js`, `clips.js`, `stress.js`, `pitch.js`, `art.js` hoặc `data.js`, đổi số sau `?v=` và `VER` trong `index.html` để máy học viên tải bản mới.

## Nguồn

Giọng đọc tạo bằng [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). Giọng Anh, Úc, Ấn Độ, Scotland, Ireland, Nam Phi, New Zealand tạo bằng [Chatterbox Turbo](https://huggingface.co/ResembleAI/chatterbox-turbo-ONNX) (MIT), theo bản thu mẫu của người nói từng vùng trong bộ [VCTK](https://datashare.ed.ac.uk/handle/10283/3443) của Đại học Edinburgh (CC BY 4.0); tiếng quán ghép từ giọng [Piper en_GB-vctk-medium](https://huggingface.co/rhasspy/piper-voices). Cờ nước `img/co-*.svg` lấy từ [flag-icons](https://github.com/lipis/flag-icons) (MIT). Phông Be Vietnam Pro, Source Serif 4 và Caveat (SIL OFL). Tranh `img/tranh-*.webp` tự vẽ bằng mã, không lấy từ tác phẩm nào. Bộ nghe: [NVIDIA Conformer-CTC Small](https://huggingface.co/nvidia/stt_en_conformer_ctc_small) (CC BY 4.0), bản ONNX int8 của [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx), chạy bằng [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (MIT; đã hạ mức bộ nhớ tối đa để hợp với iPhone). Hình 3D trong `img/` từ [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) của Microsoft (MIT). Ảnh chào và bìa chia sẻ (`img/chao.webp`, `img/bia.jpg`): tạo bằng Canva, bản gốc nằm trong tài khoản Canva của giáo viên. Nội dung bài học biên soạn riêng cho app.

© Ms. Ngọc Huyền

Video YouTube luyện thêm nằm ở `videos.js`, mỗi bài một video. Khi một video bị gỡ, thay mã video ở đó rồi tăng số `?v=`.
