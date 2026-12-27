/* Đánh giá phát âm: các nhóm âm người Việt hay nhầm.
   k: ký hiệu, t: tên, how: cách đặt miệng, s: [câu, nghĩa] với từ cần chú ý đặt trong dấu *, p: cặp từ dễ lẫn [từ, nghĩa, từ kia, nghĩa].
   Câu đọc ở audio/pr.json (khóa g<nhóm>s<câu>, p là đoạn đọc), từ lẻ ở audio/w*.json. */
const SOUNDS=[
{k:"th",t:"Âm th",how:"Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi ra. Với <b lang=\"en\">think</b> thì chỉ có hơi, với <b lang=\"en\">this</b> thì cổ họng rung. Đừng đọc thành t, đ hay x.",
 s:[["I *think* *this* is the *third* *month*.","Tôi nghĩ đây là tháng thứ ba."],["*Thanks*, but I have *three* *things* to do.","Cảm ơn, nhưng tôi có ba việc phải làm."]],
 p:[["three","ba","tree","cái cây"],["thank","cảm ơn","tank","xe tăng, bể chứa"],["path","lối đi","pass","đi qua"]]},
{k:"t d k",t:"Âm cuối t, d, k, p",how:"Đọc hết từ rồi mới dừng. Lưỡi hoặc môi phải chạm lại ở cuối, bật nhẹ một chút hơi. Bỏ âm cuối là lỗi khiến người nghe khó hiểu nhất.",
 s:[["I *need* to *book* a *seat* for *tonight*.","Tôi cần đặt một chỗ cho tối nay."],["*Good* *food*, but I *asked* for no *milk*.","Đồ ăn ngon, nhưng tôi đã dặn không lấy sữa."]],
 p:[["seat","chỗ ngồi","see","nhìn thấy"],["road","con đường","row","hàng ghế"],["week","tuần","we","chúng tôi"]]},
{k:"s z",t:"Âm cuối s, z",how:"Giữ hơi xì ở cuối từ, răng gần chạm nhau. Âm này cho biết số nhiều, thì hiện tại và sở hữu, nên thiếu là đổi nghĩa.",
 s:[["She *works* *six* *days* a week.","Cô ấy làm sáu ngày một tuần."],["The *prices* here are *always* *nice*.","Giá ở đây lúc nào cũng dễ chịu."]],
 p:[["rice","cơm, gạo","rye","lúa mạch đen"],["place","nơi chốn","play","chơi"],["cars","nhiều xe hơi","car","một xe hơi"]]},
{k:"sh ch j",t:"Âm sh, ch, j",how:"Với <b lang=\"en\">shop</b>, chu môi và thổi hơi dài. Với <b lang=\"en\">chop</b>, lưỡi chạm rồi bật ra. Với <b lang=\"en\">job</b>, giống ch nhưng cổ họng rung.",
 s:[["*She* *chose* a *cheap* *watch* at the *shop*.","Cô ấy chọn một chiếc đồng hồ rẻ ở tiệm."],["My new *job* starts in *January*, and I *should* get a *jacket*.","Công việc mới của tôi bắt đầu tháng Một, và tôi nên mua áo khoác."]],
 p:[["shop","cửa hàng","chop","chặt, thái"],["wash","rửa, giặt","watch","xem, đồng hồ"],["cheap","rẻ","jeep","xe jeep"]]},
{k:"i · ee",t:"i ngắn và i dài",how:"Với <b lang=\"en\">sit</b>, miệng thả lỏng, đọc nhanh, gần giữa i và ê. Với <b lang=\"en\">seat</b>, kéo môi sang hai bên như đang cười và giữ dài.",
 s:[["*Please* *sit* here and *eat* the *fish*.","Mời bạn ngồi đây và ăn món cá."],["I *live* near the *beach*, but I *leave* at *six*.","Tôi sống gần biển, nhưng tôi đi lúc sáu giờ."]],
 p:[["ship","con tàu","sheep","con cừu"],["live","sống","leave","rời đi"],["fill","làm đầy","feel","cảm thấy"]]},
{k:"a · e",t:"a bẹt và e",how:"Với <b lang=\"en\">bad</b>, mở miệng rộng, hạ hàm xuống, đọc giữa a và e. Với <b lang=\"en\">bed</b>, miệng mở ít hơn, giống e tiếng Việt.",
 s:[["The *man* *left* his *black* *bag* on the *bed*.","Người đàn ông để quên chiếc túi đen trên giường."],["I *had* a *bad* *head* cold *last* week.","Tuần trước tôi bị cảm nặng."]],
 p:[["bad","tệ","bed","cái giường"],["man","một người đàn ông","men","nhiều người đàn ông"],["pan","cái chảo","pen","cây bút"]]},
{k:"l r n",t:"Âm l, r, n",how:"Với <b lang=\"en\">light</b>, đầu lưỡi chạm sau răng trên. Với <b lang=\"en\">right</b>, cong lưỡi lại, không chạm vào đâu, môi hơi tròn. Với <b lang=\"en\">night</b>, hơi đi ra mũi.",
 s:[["Turn *right* at the *red* *light*.","Rẽ phải ở chỗ đèn đỏ."],["It *rained* *really* *late* *last* *night*.","Tối qua mưa rất muộn."]],
 p:[["light","ánh sáng, đèn","right","đúng, bên phải"],["long","dài","wrong","sai"],["low","thấp","no","không"]]},
{k:"str pl",t:"Hai, ba phụ âm liền nhau",how:"Đọc liền các phụ âm, đừng bỏ bớt và đừng chèn âm ơ vào giữa. Tập chậm từng âm, <b lang=\"en\">s, t, r</b>, rồi nối nhanh dần thành <b lang=\"en\">street</b>.",
 s:[["My *friend* lives across the *street*.","Bạn tôi sống bên kia đường."],["The *train* to the *airport* *stops* at *platform* *twelve*.","Tàu ra sân bay dừng ở sân ga mười hai."]],
 p:[["plan","kế hoạch","pan","cái chảo"],["sport","thể thao","support","hỗ trợ"],["stay","ở lại","say","nói"]]},
{k:"v w",t:"Âm v và w",how:"Với <b lang=\"en\">very</b>, răng trên chạm môi dưới và rung. Với <b lang=\"en\">well</b>, chu tròn môi như đọc u rồi mở ra, răng không chạm môi.",
 s:[["*We* had a *very* *warm* *welcome*.","Chúng tôi được đón tiếp rất nồng hậu."],["*When* will the *visitors* *arrive* for the *video* call?","Khi nào khách tới để gọi video?"]],
 p:[["vest","áo ghi lê","west","phía tây"],["vine","dây leo","wine","rượu vang"],["van","xe tải nhỏ","one","số một"]]}];
/* đoạn đọc để đo tốc độ và chỗ ngắt */
const PASSAGE=["Hi, my name is Linh. I live in a small house with my family. Every morning, I drink coffee and walk to work. My job is busy, but I like the people there. On Saturdays, I cook, watch films, and meet my friends.","Chào bạn, mình là Linh. Mình sống trong một ngôi nhà nhỏ cùng gia đình. Mỗi sáng, mình uống cà phê rồi đi bộ đi làm. Công việc bận nhưng mình quý mọi người ở đó. Thứ Bảy, mình nấu ăn, xem phim và gặp bạn bè."];
