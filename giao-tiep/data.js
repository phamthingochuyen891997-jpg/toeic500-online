/* Nội dung bài học. p: mẫu câu, s: khung câu, o: gợi ý điền, d: hội thoại (dòng lẻ là người kia, dòng chẵn là người học), m: nhiệm vụ, ch: thử thách nói */
const DATA=[
{
"t": "Làm quen",
"lv": "A2",
"sub": "Gặp người mới mà không bị im lặng gượng gạo",
"l": [
{
"t": "Chào và giới thiệu",
"can": "tự giới thiệu và hỏi tên người mới gặp",
"p": [
[
"Hi, I don't think we've met.",
"Chào bạn, hình như mình chưa gặp nhau."
],
[
"I'm Linh, by the way.",
"À, mình tên là Linh."
],
[
"Sorry, I didn't catch your name.",
"Xin lỗi, mình chưa nghe rõ tên bạn."
],
[
"How do you know Minh?",
"Sao bạn quen Minh vậy?"
],
[
"It's really nice to meet you.",
"Rất vui được gặp bạn."
]
],
"d": [
[
"Hi! Are you here for the party too?",
"Chào bạn! Bạn cũng đến dự tiệc à?"
],
[
"Yes, I am. I don't think we've met. I'm Linh, by the way.",
"Đúng rồi. Hình như mình chưa gặp nhau. Mình tên là Linh."
],
[
"I'm Daniel. How do you know Minh?",
"Mình là Daniel. Sao bạn quen Minh vậy?"
],
[
"We work together. Sorry, I didn't catch your name.",
"Bọn mình làm chung. Xin lỗi, mình chưa nghe rõ tên bạn."
],
[
"It's Daniel. No worries, it's loud in here.",
"Mình là Daniel. Không sao, ở đây ồn quá mà."
],
[
"It is! Well, it's really nice to meet you, Daniel.",
"Ồn thật! Rất vui được gặp bạn, Daniel."
]
],
"s": "Hi, I'm ___. I'm a friend of ___.",
"o": [
"Linh, Minh",
"Nam, Trang",
"An, the host"
],
"tip": "Lặp lại tên người kia ngay khi chào (\"Nice to meet you, Daniel\"). Bạn vừa nhớ tên lâu hơn, vừa nghe thân thiện hơn.",
"m": "Đứng trước gương, giới thiệu tên và một điều về bạn trong 15 giây. Làm lại 3 lần, mỗi lần bớt nhìn mẫu."
},
{
"t": "Nói về việc học, việc làm",
"can": "nói mình làm gì và hỏi lại người kia",
"p": [
[
"What do you do?",
"Bạn làm nghề gì?"
],
[
"I work in marketing for a small company.",
"Mình làm marketing cho một công ty nhỏ."
],
[
"I'm in my final year at university.",
"Mình đang học năm cuối đại học."
],
[
"How long have you been doing that?",
"Bạn làm việc đó bao lâu rồi?"
],
[
"It keeps me busy, but I like it.",
"Việc cũng bận, nhưng mình thích."
]
],
"d": [
[
"So, what do you do?",
"Vậy bạn làm nghề gì?"
],
[
"I work in marketing for a small company. How about you?",
"Mình làm marketing cho một công ty nhỏ. Còn bạn?"
],
[
"I'm a teacher. I teach high school science.",
"Mình là giáo viên. Mình dạy môn khoa học cấp ba."
],
[
"Oh, nice! How long have you been doing that?",
"Ồ, hay quá! Bạn dạy bao lâu rồi?"
],
[
"About five years. Do you enjoy your job?",
"Khoảng năm năm. Bạn có thích công việc của mình không?"
],
[
"Yes, it keeps me busy, but I like it.",
"Có, việc cũng bận, nhưng mình thích."
]
],
"s": "I'm ___, and I've been doing it for ___.",
"o": [
"an accountant, two years",
"a student, three years",
"a nurse, six months"
],
"tip": "\"What do you do?\" là hỏi nghề nghiệp, không phải hỏi bạn đang làm gì. Hỏi việc đang làm thì dùng \"What are you doing?\".",
"m": "Viết rồi nói 3 câu về việc học hoặc việc làm của bạn: làm gì, bao lâu, thích điều gì nhất."
},
{
"t": "Sở thích và cuối tuần",
"can": "nói về lúc rảnh và nối tiếp câu chuyện",
"p": [
[
"What do you like to do in your free time?",
"Lúc rảnh bạn thích làm gì?"
],
[
"I'm really into cooking these days.",
"Dạo này mình rất mê nấu ăn."
],
[
"I'm not a big fan of horror movies.",
"Mình không thích phim kinh dị lắm."
],
[
"Did you do anything fun last weekend?",
"Cuối tuần rồi bạn có làm gì vui không?"
],
[
"Same here!",
"Mình cũng vậy!"
]
],
"d": [
[
"What do you like to do in your free time?",
"Lúc rảnh bạn thích làm gì?"
],
[
"I'm really into cooking these days. What about you?",
"Dạo này mình rất mê nấu ăn. Còn bạn?"
],
[
"I watch a lot of movies, mostly horror.",
"Mình xem nhiều phim, chủ yếu là phim kinh dị."
],
[
"Oh, I'm not a big fan of horror movies. I can't sleep after!",
"Ồ, mình không thích phim kinh dị lắm. Xem xong là mất ngủ!"
],
[
"Ha, fair enough. I like comedies too.",
"Ha, cũng đúng. Mình cũng thích phim hài nữa."
],
[
"Same here! Did you watch anything good last weekend?",
"Mình cũng vậy! Cuối tuần rồi bạn có xem phim nào hay không?"
]
],
"s": "I'm really into ___ these days. I'm not a big fan of ___.",
"o": [
"hiking, crowds",
"Korean dramas, sports",
"photography, karaoke"
],
"tip": "Trả lời xong hãy thêm một câu hỏi. Công thức dễ nhớ: trả lời, thêm một chi tiết, rồi hỏi lại.",
"m": "Hỏi một người bạn \"Did you do anything fun last weekend?\" bằng tin nhắn hoặc nói trực tiếp."
},
{
"t": "Kết thúc cuộc nói chuyện",
"can": "chào về lịch sự và giữ liên lạc",
"p": [
[
"I should get going.",
"Mình phải đi rồi."
],
[
"It was great talking to you.",
"Nói chuyện với bạn vui lắm."
],
[
"Can I add you on Instagram?",
"Mình kết bạn Instagram với bạn được không?"
],
[
"Let's grab a coffee sometime.",
"Hôm nào mình đi cà phê nhé."
],
[
"Have a good one!",
"Chúc bạn một ngày vui nhé!"
]
],
"d": [
[
"Wow, it's almost ten already.",
"Ôi, gần mười giờ rồi."
],
[
"Oh, I should get going. I have to get up early tomorrow.",
"Ồ, mình phải đi rồi. Mai mình phải dậy sớm."
],
[
"Sure. It was great talking to you.",
"Ừ. Nói chuyện với bạn vui lắm."
],
[
"You too! Can I add you on Instagram?",
"Mình cũng vậy! Mình kết bạn Instagram với bạn được không?"
],
[
"Of course. Here's my username.",
"Được chứ. Tên tài khoản của mình đây."
],
[
"Got it. Let's grab a coffee sometime. Have a good one!",
"Mình thấy rồi. Hôm nào đi cà phê nhé. Chúc bạn vui!"
]
],
"s": "I should get going. I have to ___.",
"o": [
"catch the bus",
"get up early tomorrow",
"pick up my sister"
],
"tip": "\"Let's grab a coffee sometime\" thường là câu xã giao. Muốn hẹn thật thì nói rõ ngày: \"Are you free this Saturday?\".",
"m": "Tập nói lời chào về trong 10 giây: lý do phải đi, một câu khen, một câu hẹn gặp lại."
}
],
"ch": {
"s": "Bạn đến buổi gặp mặt câu lạc bộ và ngồi cạnh một người chưa quen.",
"c": [
"Chào và nói tên",
"Nói bạn học hoặc làm gì",
"Nói một sở thích",
"Hỏi người kia ít nhất một câu",
"Chào về lịch sự"
],
"a": "Hi, I don't think we've met. I'm Linh. I'm in my final year at university, and I also work part-time at a bookstore. In my free time, I'm really into cooking. How about you? What do you like to do? Oh, same here! Well, I should get going, but it was great talking to you. Let's grab a coffee sometime."
}
},
{
"t": "Ăn uống",
"lv": "A2",
"sub": "Gọi đúng món, đúng ý, không cần chỉ tay vào menu",
"l": [
{
"t": "Gọi đồ ở quán cà phê",
"can": "gọi đồ uống và nói rõ mình muốn thế nào",
"p": [
[
"Could I get a large iced coffee, please?",
"Cho tôi một ly cà phê đá lớn nhé."
],
[
"Not too sweet, please.",
"Ít ngọt thôi nhé."
],
[
"Can I get that with oat milk?",
"Đổi sang sữa yến mạch được không?"
],
[
"For here, please.",
"Tôi uống tại đây."
],
[
"That's all, thanks.",
"Vậy thôi, cảm ơn."
]
],
"d": [
[
"Hi there! What can I get for you?",
"Xin chào! Bạn dùng gì ạ?"
],
[
"Hi! Could I get a large iced coffee, please? Not too sweet.",
"Chào bạn! Cho tôi một ly cà phê đá lớn nhé. Ít ngọt thôi."
],
[
"Sure. Any milk?",
"Vâng. Bạn có thêm sữa không?"
],
[
"Can I get that with oat milk?",
"Cho tôi sữa yến mạch được không?"
],
[
"No problem. For here or to go?",
"Được ạ. Bạn uống tại đây hay mang đi?"
],
[
"For here, please. That's all, thanks.",
"Tôi uống tại đây. Vậy thôi, cảm ơn."
]
],
"s": "Could I get ___, please? With ___.",
"o": [
"a hot latte, no sugar",
"an iced tea, less ice",
"a hot chocolate, extra cream"
],
"tip": "\"I want a coffee\" đúng ngữ pháp nhưng nghe hơi cộc. \"Could I get…\" hoặc \"Can I have…\" tự nhiên và lịch sự hơn.",
"m": "Lần tới đi cà phê, hãy nói thầm cả câu gọi đồ bằng tiếng Anh trước khi gọi."
},
{
"t": "Đặt bàn và gọi món",
"can": "đặt bàn, hỏi món và gọi món",
"p": [
[
"A table for two, please.",
"Cho tôi bàn hai người."
],
[
"What do you recommend?",
"Bạn gợi ý món nào?"
],
[
"What's in this dish?",
"Món này có những gì?"
],
[
"I'll have the grilled chicken.",
"Cho tôi món gà nướng."
],
[
"Could we have some water, please?",
"Cho chúng tôi xin nước nhé."
]
],
"d": [
[
"Good evening. Do you have a reservation?",
"Chào buổi tối. Anh chị có đặt bàn trước không ạ?"
],
[
"No, we don't. A table for two, please.",
"Không ạ. Cho tôi bàn hai người."
],
[
"Right this way. Are you ready to order?",
"Mời đi lối này. Anh chị gọi món chưa ạ?"
],
[
"Almost. What do you recommend?",
"Sắp xong rồi. Bạn gợi ý món nào?"
],
[
"The grilled chicken is very popular.",
"Món gà nướng được nhiều người gọi lắm ạ."
],
[
"Great, I'll have the grilled chicken. Could we have some water, please?",
"Hay quá, cho tôi món gà nướng. Cho chúng tôi xin nước nhé."
]
],
"s": "I'll have ___, and could we have ___, please?",
"o": [
"the noodle soup, some water",
"the fish, two plates",
"the salad, the menu again"
],
"tip": "Gọi món dùng \"I'll have…\", không dùng \"I will eat…\".",
"m": "Mở menu một quán quen, gọi 3 món bằng \"I'll have…\" và hỏi một món bằng \"What's in this dish?\"."
},
{
"t": "Dị ứng và món có vấn đề",
"can": "nói điều mình không ăn được và báo món sai",
"p": [
[
"I'm allergic to peanuts.",
"Tôi bị dị ứng đậu phộng."
],
[
"Does this have any seafood in it?",
"Món này có hải sản không?"
],
[
"Excuse me, this isn't what I ordered.",
"Xin lỗi, đây không phải món tôi gọi."
],
[
"Could you make it less spicy?",
"Làm bớt cay giúp tôi được không?"
],
[
"It's a little cold. Could you heat it up?",
"Món hơi nguội. Bạn hâm nóng giúp được không?"
]
],
"d": [
[
"Here you go. One seafood pasta.",
"Món của mình đây ạ. Một mì Ý hải sản."
],
[
"Excuse me, this isn't what I ordered. I ordered the chicken pasta.",
"Xin lỗi, đây không phải món tôi gọi. Tôi gọi mì gà."
],
[
"Oh, I'm so sorry. Let me fix that.",
"Ôi, em xin lỗi. Để em đổi lại ạ."
],
[
"Thank you. I'm allergic to seafood, so I have to be careful.",
"Cảm ơn bạn. Tôi bị dị ứng hải sản nên phải cẩn thận."
],
[
"I understand. I'll tell the kitchen right away.",
"Em hiểu rồi. Em báo bếp ngay ạ."
],
[
"I appreciate it. Could you make it less spicy, too?",
"Cảm ơn bạn nhiều. Làm bớt cay giúp tôi luôn nhé?"
]
],
"s": "I'm allergic to ___. Does this have any ___ in it?",
"o": [
"peanuts, peanuts",
"shrimp, seafood",
"milk, dairy"
],
"tip": "Mở đầu bằng \"Excuse me\" và giữ giọng nhẹ. Nói rõ món mình đã gọi thì nhân viên sửa nhanh hơn.",
"m": "Học thuộc một câu về thứ bạn không ăn được. Câu này cần nói trôi chảy vì nó liên quan đến sức khỏe."
},
{
"t": "Tính tiền và chia tiền",
"can": "xin hóa đơn, chia tiền và hỏi khoản lạ",
"p": [
[
"Could we get the check, please?",
"Cho chúng tôi tính tiền nhé."
],
[
"Can we split the bill?",
"Chúng tôi chia hóa đơn được không?"
],
[
"Do you take cards?",
"Ở đây có nhận thẻ không?"
],
[
"I think there's a mistake on the bill.",
"Hình như hóa đơn bị nhầm."
],
[
"It's on me.",
"Bữa này mình mời."
]
],
"d": [
[
"How was everything?",
"Các món ổn không ạ?"
],
[
"Delicious, thanks. Could we get the check, please?",
"Ngon lắm, cảm ơn. Cho chúng tôi tính tiền nhé."
],
[
"Here you are.",
"Dạ đây ạ."
],
[
"Hmm, I think there's a mistake on the bill. We only had two coffees.",
"Hình như hóa đơn bị nhầm. Chúng tôi chỉ gọi hai ly cà phê."
],
[
"You're right. I'll take one off.",
"Đúng rồi ạ. Để em bỏ bớt một ly."
],
[
"No problem. Can we split the bill? And do you take cards?",
"Không sao. Chúng tôi chia hóa đơn được không? Ở đây có nhận thẻ không?"
]
],
"s": "I think there's a mistake. We only had ___.",
"o": [
"two coffees",
"one dessert",
"three beers"
],
"tip": "Người Mỹ nói \"check\", người Anh nói \"bill\". Cả hai nơi đều hiểu cả hai từ.",
"m": "Sau bữa ăn tới, nói thử một câu: xin tính tiền, chia tiền hoặc mời bạn."
}
],
"ch": {
"s": "Bạn đi ăn tối ở nhà hàng với một người bạn. Bạn dị ứng tôm.",
"c": [
"Xin bàn",
"Hỏi món gợi ý",
"Nói bạn dị ứng tôm",
"Gọi một món và một đồ uống",
"Xin tính tiền"
],
"a": "Hi, a table for two, please. What do you recommend? That sounds good, but I'm allergic to shrimp. Does this have any seafood in it? Great. Then I'll have the grilled chicken and an iced tea, not too sweet. Everything was delicious, thank you. Could we get the check, please? And do you take cards?"
}
},
{
"t": "Mua sắm",
"lv": "A2",
"sub": "Hỏi giá, thử đồ, đổi trả mà vẫn thoải mái",
"l": [
{
"t": "Tìm món đồ",
"can": "nhờ nhân viên tìm đồ và hỏi giá",
"p": [
[
"I'm just looking, thanks.",
"Tôi xem thôi, cảm ơn."
],
[
"Excuse me, where can I find the chargers?",
"Cho tôi hỏi, đồ sạc để ở đâu?"
],
[
"How much is this?",
"Cái này bao nhiêu tiền?"
],
[
"Do you have this in black?",
"Cái này có màu đen không?"
],
[
"Is this on sale?",
"Món này có đang giảm giá không?"
]
],
"d": [
[
"Hi, can I help you find anything?",
"Chào bạn, bạn cần tìm gì không ạ?"
],
[
"Yes, please. Where can I find the phone chargers?",
"Có ạ. Cho tôi hỏi sạc điện thoại để ở đâu?"
],
[
"They're over there, next to the headphones.",
"Ở đằng kia, cạnh tai nghe ạ."
],
[
"Thanks. Do you have this in black?",
"Cảm ơn. Cái này có màu đen không?"
],
[
"Yes, we do. It's the last one.",
"Dạ có. Đây là cái cuối cùng."
],
[
"Great. Is this on sale?",
"Hay quá. Món này có đang giảm giá không?"
]
],
"s": "Do you have this in ___?",
"o": [
"black",
"a smaller size",
"a different color"
],
"tip": "Không muốn được tư vấn thì nói \"I'm just looking, thanks\" và mỉm cười. Chỉ nói \"No\" dễ bị hiểu là khó chịu.",
"m": "Chọn 5 món quanh bạn, hỏi \"Do you have this in…?\" với màu hoặc cỡ khác nhau."
},
{
"t": "Thử quần áo",
"can": "xin thử đồ và nói về cỡ",
"p": [
[
"Can I try this on?",
"Tôi thử cái này được không?"
],
[
"Where's the fitting room?",
"Phòng thử đồ ở đâu?"
],
[
"It's a bit tight around the waist.",
"Phần eo hơi chật."
],
[
"Do you have a bigger size?",
"Có cỡ lớn hơn không?"
],
[
"It fits perfectly. I'll take it.",
"Vừa lắm. Tôi lấy cái này."
]
],
"d": [
[
"Do you need any help?",
"Bạn cần giúp gì không ạ?"
],
[
"Yes, can I try this on?",
"Có, tôi thử cái này được không?"
],
[
"Of course. The fitting room is on your left.",
"Được ạ. Phòng thử đồ ở bên trái."
],
[
"Thanks. Hmm, it's a bit tight around the waist. Do you have a bigger size?",
"Cảm ơn. Phần eo hơi chật. Có cỡ lớn hơn không?"
],
[
"Here's a medium. How does it feel?",
"Cỡ M đây ạ. Bạn mặc thấy sao?"
],
[
"Much better. It fits perfectly. I'll take it.",
"Đỡ hơn nhiều. Vừa lắm. Tôi lấy cái này."
]
],
"s": "It's a bit ___. Do you have ___?",
"o": [
"tight, a bigger size",
"long, a shorter one",
"loose, a medium"
],
"tip": "\"Fit\" là vừa cỡ, \"suit\" là hợp với người mặc: \"It fits, but it doesn't suit me\".",
"m": "Mở tủ đồ, chọn 3 món và nói mỗi món vừa, chật hay rộng."
},
{
"t": "Hỏi giảm giá, so sánh",
"can": "so sánh hai món và hỏi giá tốt hơn",
"p": [
[
"What's the difference between these two?",
"Hai cái này khác nhau thế nào?"
],
[
"This one is lighter, but it's more expensive.",
"Cái này nhẹ hơn nhưng đắt hơn."
],
[
"That's a little over my budget.",
"Giá hơi quá khả năng của tôi."
],
[
"Could you give me a better price?",
"Bớt cho tôi một chút được không?"
],
[
"Let me think about it.",
"Để tôi suy nghĩ thêm."
]
],
"d": [
[
"These are our two best backpacks.",
"Đây là hai mẫu ba lô bán chạy nhất ạ."
],
[
"What's the difference between these two?",
"Hai cái này khác nhau thế nào?"
],
[
"This one is lighter and waterproof.",
"Cái này nhẹ hơn và chống nước."
],
[
"I like it, but that's a little over my budget.",
"Tôi thích, nhưng giá hơi quá khả năng của tôi."
],
[
"If you buy it today, you get ten percent off.",
"Mua hôm nay thì được giảm mười phần trăm ạ."
],
[
"That helps. Could you give me a better price if I buy two?",
"Vậy cũng đỡ. Nếu tôi mua hai cái thì bớt thêm được không?"
]
],
"s": "This one is ___, but it's ___.",
"o": [
"cheaper, heavier",
"prettier, more expensive",
"smaller, faster"
],
"tip": "Mặc cả hợp ở chợ, quầy lưu niệm. Ở siêu thị và cửa hàng có niêm yết giá, hãy hỏi \"Is there any discount?\".",
"m": "So sánh hai chiếc điện thoại bạn biết trong 30 giây: giá, cỡ, pin, máy ảnh."
},
{
"t": "Đổi trả hàng",
"can": "đổi hoặc trả món bị lỗi",
"p": [
[
"I'd like to return this, please.",
"Tôi muốn trả lại món này."
],
[
"It stopped working after two days.",
"Dùng hai ngày thì nó hỏng."
],
[
"I have the receipt right here.",
"Tôi có hóa đơn đây."
],
[
"Can I get a refund?",
"Tôi được hoàn tiền không?"
],
[
"Can I exchange it for another one?",
"Tôi đổi cái khác được không?"
]
],
"d": [
[
"Hi, how can I help?",
"Chào bạn, tôi giúp gì được ạ?"
],
[
"Hi, I'd like to return this, please. It stopped working after two days.",
"Chào bạn, tôi muốn trả lại món này. Dùng hai ngày thì nó hỏng."
],
[
"I'm sorry about that. Do you have the receipt?",
"Rất tiếc về việc đó. Bạn có hóa đơn không?"
],
[
"Yes, I have the receipt right here. Can I get a refund?",
"Có, tôi có hóa đơn đây. Tôi được hoàn tiền không?"
],
[
"Yes, or you can exchange it for a new one.",
"Được ạ, hoặc bạn đổi cái mới cũng được."
],
[
"I'd prefer a refund, please. Thank you for your help.",
"Tôi muốn hoàn tiền hơn. Cảm ơn bạn đã giúp."
]
],
"s": "I'd like to return this. It ___.",
"o": [
"doesn't fit",
"stopped working",
"has a scratch on it"
],
"tip": "\"Refund\" là lấy lại tiền, \"exchange\" là đổi món khác, \"store credit\" là nhận phiếu mua hàng.",
"m": "Nói 3 câu trả một món đồ: món gì, hỏng thế nào, bạn muốn gì."
}
],
"ch": {
"s": "Bạn mua áo khoác hôm qua, về nhà mới thấy khóa kéo bị hỏng.",
"c": [
"Nói bạn muốn trả hoặc đổi",
"Tả lỗi",
"Nói có hóa đơn",
"Hỏi cỡ hoặc màu khác",
"Cảm ơn"
],
"a": "Hi, I bought this jacket yesterday, and I'd like to exchange it, please. The zipper is broken. I have the receipt right here. Do you have the same one in a medium? Actually, do you have this in black? Great. Can I try it on? It fits perfectly. I'll take this one. Thank you for your help."
}
},
{
"t": "Đi lại",
"lv": "A2",
"sub": "Hỏi đường, đi xe và xoay xở khi lạc",
"l": [
{
"t": "Hỏi và chỉ đường",
"can": "hỏi đường và hiểu lời chỉ đường",
"p": [
[
"Excuse me, how do I get to the station?",
"Cho tôi hỏi, đi đến nhà ga thế nào?"
],
[
"Is it within walking distance?",
"Đi bộ tới được không?"
],
[
"Go straight and turn left at the light.",
"Đi thẳng rồi rẽ trái ở đèn giao thông."
],
[
"So I turn left at the bank, right?",
"Vậy là rẽ trái ở ngân hàng đúng không?"
],
[
"I think I'm lost.",
"Hình như tôi bị lạc."
]
],
"d": [
[
"You look a bit lost. Need any help?",
"Trông bạn như đang bị lạc. Cần giúp không?"
],
[
"Yes, please. How do I get to the train station?",
"Có ạ. Đi đến ga tàu thế nào ạ?"
],
[
"Go straight and turn left at the bank.",
"Đi thẳng rồi rẽ trái ở ngân hàng."
],
[
"So I turn left at the bank, right? Is it within walking distance?",
"Vậy là rẽ trái ở ngân hàng đúng không? Đi bộ tới được không?"
],
[
"Yes, it's about ten minutes.",
"Được, khoảng mười phút thôi."
],
[
"Perfect. Thank you so much!",
"Tốt quá. Cảm ơn bạn nhiều!"
]
],
"s": "Excuse me, how do I get to ___?",
"o": [
"the bus station",
"this address",
"the night market"
],
"tip": "Luôn nhắc lại lời chỉ đường bằng \"So I…, right?\". Nghe nhầm thì người kia sửa ngay cho bạn.",
"m": "Nói đường từ nhà bạn đến quán cà phê gần nhất bằng 3 câu."
},
{
"t": "Taxi và xe công nghệ",
"can": "nói điểm đến và dặn tài xế",
"p": [
[
"Could you take me to this address, please?",
"Cho tôi đến địa chỉ này."
],
[
"How long will it take?",
"Đi mất bao lâu?"
],
[
"I'm in a bit of a hurry.",
"Tôi đang hơi vội."
],
[
"You can drop me off here.",
"Cho tôi xuống đây được rồi."
],
[
"Keep the change.",
"Khỏi thối lại nhé."
]
],
"d": [
[
"Hello, where are you going?",
"Xin chào, bạn đi đâu ạ?"
],
[
"Hi, could you take me to this address, please?",
"Chào anh, cho tôi đến địa chỉ này nhé."
],
[
"Sure. There's some traffic right now.",
"Được. Giờ này hơi kẹt xe."
],
[
"How long will it take? I'm in a bit of a hurry.",
"Đi mất bao lâu ạ? Tôi đang hơi vội."
],
[
"Maybe twenty minutes. I'll take a shortcut.",
"Chắc hai mươi phút. Tôi sẽ đi đường tắt."
],
[
"Great, thanks. You can drop me off at the corner.",
"Hay quá, cảm ơn. Cho tôi xuống ở góc đường là được."
]
],
"s": "I'm standing ___. I'm wearing ___.",
"o": [
"in front of the bank, a red shirt",
"near the main gate, a white jacket",
"at the corner, a blue cap"
],
"tip": "Khi tài xế gọi hỏi bạn ở đâu, tả một mốc dễ thấy và màu áo của bạn.",
"m": "Tưởng tượng tài xế gọi đến. Tả chỗ bạn đứng và quần áo bạn mặc trong 15 giây."
},
{
"t": "Xe buýt, tàu điện",
"can": "mua vé và hỏi đúng tuyến",
"p": [
[
"Does this bus go downtown?",
"Xe này có đi trung tâm không?"
],
[
"Which stop should I get off at?",
"Tôi nên xuống trạm nào?"
],
[
"A round-trip ticket to Oxford, please.",
"Cho tôi một vé khứ hồi đi Oxford."
],
[
"Do I need to change trains?",
"Tôi có phải đổi tàu không?"
],
[
"Is this seat taken?",
"Ghế này có ai ngồi chưa?"
]
],
"d": [
[
"Next, please.",
"Mời người tiếp theo."
],
[
"Hi, a round-trip ticket to Oxford, please.",
"Chào chị, cho tôi một vé khứ hồi đi Oxford."
],
[
"That's thirty pounds. The next train leaves at ten fifteen.",
"Ba mươi bảng ạ. Chuyến kế tiếp chạy lúc mười giờ mười lăm."
],
[
"Thanks. Do I need to change trains?",
"Cảm ơn. Tôi có phải đổi tàu không?"
],
[
"No, it's direct. Platform four.",
"Không, tàu chạy thẳng. Sân ga số bốn."
],
[
"Great. Which stop should I get off at for the university?",
"Hay quá. Muốn đến trường đại học thì tôi xuống trạm nào?"
]
],
"s": "A ___ ticket to ___, please.",
"o": [
"one-way, London",
"round-trip, the airport",
"student, the city center"
],
"tip": "\"Get on/off\" dùng cho xe buýt, tàu, máy bay. \"Get in/out of\" dùng cho ô tô, taxi.",
"m": "Tả một chuyến đi bạn hay đi: đi xe gì, lên ở đâu, xuống ở đâu, mất bao lâu."
},
{
"t": "Trễ giờ, gặp sự cố",
"can": "báo trễ và giải thích lý do",
"p": [
[
"I'm running about ten minutes late.",
"Mình trễ khoảng mười phút."
],
[
"I'm stuck in traffic.",
"Mình đang bị kẹt xe."
],
[
"I missed my bus.",
"Mình lỡ chuyến xe buýt."
],
[
"Go ahead and start without me.",
"Mọi người cứ bắt đầu trước đi."
],
[
"I'll be there as soon as I can.",
"Mình sẽ tới nhanh nhất có thể."
]
],
"d": [
[
"Hey, where are you? The movie starts soon.",
"Này, bạn đang ở đâu? Phim sắp chiếu rồi."
],
[
"I'm so sorry. I'm stuck in traffic.",
"Mình xin lỗi nhiều nha. Mình đang bị kẹt xe."
],
[
"How long do you think you'll be?",
"Bạn nghĩ còn bao lâu nữa?"
],
[
"I'm running about ten minutes late. Go ahead and start without me.",
"Mình trễ khoảng mười phút. Bạn cứ vào xem trước đi."
],
[
"It's okay. I'll get the popcorn.",
"Không sao. Mình đi mua bắp rang."
],
[
"You're the best. I'll be there as soon as I can.",
"Bạn tốt quá. Mình sẽ tới nhanh nhất có thể."
]
],
"s": "Sorry, I'm running ___ late. I ___.",
"o": [
"ten minutes, missed my bus",
"a bit, got a flat tire",
"half an hour, overslept"
],
"tip": "\"I'm running late\" là đang bị trễ, không liên quan đến chạy bộ.",
"m": "Ghi âm một tin nhắn thoại 15 giây báo trễ: xin lỗi, lý do, bao lâu nữa đến."
}
],
"ch": {
"s": "Bạn đang ở thành phố lạ, cần đến bảo tàng và đang trễ hẹn với bạn.",
"c": [
"Hỏi đường một người lạ",
"Nhắc lại lời chỉ đường",
"Hỏi mất bao lâu",
"Gọi cho bạn báo trễ",
"Nói khi nào tới"
],
"a": "Excuse me, I think I'm lost. How do I get to the museum? So I go straight and turn left at the bank, right? Is it within walking distance? Great, thank you so much. Hi, it's me. I'm so sorry, I'm running about fifteen minutes late. I got lost. Go ahead and get the tickets. I'll be there as soon as I can."
}
},
{
"t": "Nhà ở",
"lv": "A2+",
"sub": "Thuê phòng, báo hỏng, sống chung cho dễ chịu",
"l": [
{
"t": "Hỏi thuê phòng",
"can": "gọi hỏi phòng và chi phí",
"p": [
[
"I'm calling about the room for rent.",
"Tôi gọi để hỏi về phòng cho thuê."
],
[
"Is it still available?",
"Phòng còn trống không?"
],
[
"How much is the rent per month?",
"Tiền thuê mỗi tháng bao nhiêu?"
],
[
"Does that include utilities?",
"Đã gồm điện nước chưa?"
],
[
"When can I come and see it?",
"Khi nào tôi đến xem phòng được?"
]
],
"d": [
[
"Hello, this is Karen speaking.",
"Xin chào, Karen nghe đây."
],
[
"Hi, I'm calling about the room for rent. Is it still available?",
"Chào chị, tôi gọi để hỏi về phòng cho thuê. Phòng còn trống không ạ?"
],
[
"Yes, it is. It's four hundred a month.",
"Còn. Bốn trăm một tháng."
],
[
"Does that include utilities?",
"Đã gồm điện nước chưa ạ?"
],
[
"Water and Wi-Fi, but not electricity.",
"Có nước và Wi-Fi, chưa có tiền điện."
],
[
"That sounds good. When can I come and see it?",
"Nghe ổn ạ. Khi nào tôi đến xem phòng được?"
]
],
"s": "I'm looking for a place ___. My budget is around ___.",
"o": [
"near the university, 200 dollars",
"with a kitchen, 300 dollars",
"close to work, 400 dollars"
],
"tip": "\"Utilities\" là điện, nước, gas, internet. Luôn hỏi câu này trước khi so giá phòng.",
"m": "Viết 5 câu hỏi bạn sẽ hỏi chủ nhà, rồi nói to từng câu."
},
{
"t": "Báo hỏng đồ trong nhà",
"can": "báo sự cố và hẹn người sửa",
"p": [
[
"The air conditioner isn't working.",
"Máy lạnh không chạy."
],
[
"There's a leak under the sink.",
"Dưới bồn rửa bị rò nước."
],
[
"It started last night.",
"Nó bị từ tối qua."
],
[
"Could you send someone to fix it?",
"Nhờ anh chị cho người đến sửa được không?"
],
[
"I'm home after six.",
"Sau sáu giờ tôi có ở nhà."
]
],
"d": [
[
"Hi, is everything all right with the apartment?",
"Chào bạn, căn hộ có ổn không?"
],
[
"Not really. There's a leak under the sink.",
"Không ổn lắm ạ. Dưới bồn rửa bị rò nước."
],
[
"Oh no. When did it start?",
"Ôi không. Bị từ khi nào vậy?"
],
[
"It started last night. Could you send someone to fix it?",
"Nó bị từ tối qua. Nhờ chị cho người đến sửa được không ạ?"
],
[
"I'll call a plumber. Are you home tomorrow?",
"Để tôi gọi thợ ống nước. Mai bạn có nhà không?"
],
[
"I'm home after six. Thanks for your help.",
"Sau sáu giờ tôi có ở nhà. Cảm ơn chị đã giúp."
]
],
"s": "___ isn't working. It started ___.",
"o": [
"The shower, this morning",
"The Wi-Fi, two days ago",
"The washing machine, last night"
],
"tip": "Báo sự cố theo ba ý: cái gì hỏng, từ khi nào, bạn cần gì. Ngắn mà đủ.",
"m": "Chọn 3 món trong nhà, tưởng tượng chúng hỏng và báo cho chủ nhà."
},
{
"t": "Sống chung với bạn cùng phòng",
"can": "góp ý và nhờ vả nhẹ nhàng",
"p": [
[
"Do you mind if I open the window?",
"Mình mở cửa sổ được không?"
],
[
"Would you mind turning the music down?",
"Bạn vặn nhỏ nhạc giúp mình được không?"
],
[
"Whose turn is it to clean?",
"Tới lượt ai dọn vậy?"
],
[
"I'll do the dishes if you cook.",
"Bạn nấu thì mình rửa chén."
],
[
"Thanks for understanding.",
"Cảm ơn bạn đã thông cảm."
]
],
"d": [
[
"Hey, what's up?",
"Ê, có gì không?"
],
[
"Hey, would you mind turning the music down? I have an exam tomorrow.",
"Này, bạn vặn nhỏ nhạc giúp mình được không? Mai mình thi rồi."
],
[
"Oh, sorry! I didn't realize it was so loud.",
"Ồ, xin lỗi! Mình không để ý là nó to vậy."
],
[
"No worries. Thanks for understanding.",
"Không sao đâu. Cảm ơn bạn đã thông cảm."
],
[
"By the way, whose turn is it to clean?",
"À mà tới lượt ai dọn vậy?"
],
[
"I think it's yours. But I'll do the dishes if you cook.",
"Hình như tới lượt bạn. Nhưng bạn nấu thì mình rửa chén."
]
],
"s": "Would you mind ___? I ___.",
"o": [
"turning the music down, have an exam tomorrow",
"closing the door, am on a call",
"turning off the light, need to sleep"
],
"tip": "\"Would you mind…?\" hỏi có phiền không, nên muốn đồng ý thì đáp \"No, not at all\" hoặc \"Sure, no problem\".",
"m": "Nghĩ một điều bạn muốn góp ý với người ở chung. Nói bằng \"Would you mind…?\" kèm lý do."
},
{
"t": "Mời khách đến nhà",
"can": "đón khách, mời nước và giới thiệu nhà",
"p": [
[
"Come on in!",
"Vào nhà đi!"
],
[
"Make yourself at home.",
"Cứ tự nhiên như ở nhà nhé."
],
[
"Can I get you something to drink?",
"Bạn uống gì không?"
],
[
"You have a lovely place.",
"Nhà bạn đẹp quá."
],
[
"Thanks for having me.",
"Cảm ơn bạn đã mời mình."
]
],
"d": [
[
"Hi! I hope I'm not too early.",
"Chào bạn! Mong là mình không đến sớm quá."
],
[
"Not at all. Come on in! Make yourself at home.",
"Không đâu. Vào nhà đi! Cứ tự nhiên như ở nhà nhé."
],
[
"Wow, you have a lovely place.",
"Ôi, nhà bạn đẹp quá."
],
[
"Thank you! Can I get you something to drink?",
"Cảm ơn bạn! Bạn uống gì không?"
],
[
"Just water, please. I brought some fruit.",
"Cho mình nước lọc thôi. Mình có mang ít trái cây."
],
[
"Oh, you didn't have to! That's so kind of you.",
"Ôi, bạn bày vẽ quá! Bạn chu đáo ghê."
]
],
"s": "Can I get you ___? We have ___.",
"o": [
"something to drink, tea and juice",
"a snack, some fruit",
"some water, ice too"
],
"tip": "Nhận quà, người bản ngữ hay nói \"You didn't have to!\". Đây là lời cảm ơn, không phải từ chối.",
"m": "Đóng vai chủ nhà: đón khách, mời nước, giới thiệu hai góc trong nhà bạn."
}
],
"ch": {
"s": "Bạn mới chuyển vào phòng trọ. Vòi sen hỏng và bạn cần gọi cho chủ nhà.",
"c": [
"Chào và nói tên",
"Nói cái gì hỏng",
"Nói bị từ khi nào",
"Nhờ cho người sửa",
"Nói giờ bạn có nhà"
],
"a": "Hi, this is Nam from room five. I'm calling because the shower isn't working. It started this morning. There's also a small leak under the sink. Could you send someone to fix it, please? I'm at work during the day, but I'm home after six. Would you mind calling me before they come? Thanks for your help."
}
},
{
"t": "Sức khỏe",
"lv": "A2+",
"sub": "Nói rõ mình đau ở đâu khi cần nhất",
"l": [
{
"t": "Nói mình không khỏe",
"can": "nói triệu chứng và xin nghỉ",
"p": [
[
"I'm not feeling well.",
"Tôi thấy không khỏe."
],
[
"I have a sore throat and a fever.",
"Tôi bị đau họng và sốt."
],
[
"I think I'm coming down with something.",
"Hình như tôi sắp ốm."
],
[
"I need to take the day off.",
"Tôi cần xin nghỉ hôm nay."
],
[
"Get well soon!",
"Mau khỏe nhé!"
]
],
"d": [
[
"Are you okay? You look tired.",
"Bạn ổn không? Trông bạn mệt quá."
],
[
"Not really. I'm not feeling well. I have a sore throat and a fever.",
"Không ổn lắm. Tôi thấy không khỏe. Tôi bị đau họng và sốt."
],
[
"Oh no. You should go home and rest.",
"Ôi. Bạn nên về nhà nghỉ đi."
],
[
"I think so too. Can I take the day off?",
"Tôi cũng nghĩ vậy. Tôi xin nghỉ hôm nay được không?"
],
[
"Of course. Get well soon!",
"Được chứ. Mau khỏe nhé!"
],
[
"Thank you. I'll text you tomorrow.",
"Cảm ơn. Mai tôi nhắn tin cho bạn."
]
],
"s": "I'm not feeling well. I have ___.",
"o": [
"a headache",
"a stomachache",
"a bad cough"
],
"tip": "Nói bệnh dùng \"have\": \"I have a fever\". Đừng nói \"I am fever\".",
"m": "Ghi âm tin nhắn thoại xin nghỉ ốm 15 giây."
},
{
"t": "Đi khám bác sĩ",
"can": "trả lời câu hỏi của bác sĩ",
"p": [
[
"It hurts right here.",
"Đau ngay chỗ này."
],
[
"It started three days ago.",
"Bị từ ba ngày trước."
],
[
"It gets worse at night.",
"Về đêm thì nặng hơn."
],
[
"I'm not taking any medication.",
"Tôi không dùng thuốc gì cả."
],
[
"Is it serious?",
"Có nghiêm trọng không ạ?"
]
],
"d": [
[
"What seems to be the problem?",
"Bạn thấy trong người thế nào?"
],
[
"My stomach hurts. It hurts right here.",
"Tôi bị đau bụng. Đau ngay chỗ này."
],
[
"How long have you had this pain?",
"Bạn đau bao lâu rồi?"
],
[
"It started three days ago, and it gets worse at night.",
"Bị từ ba ngày trước, về đêm thì nặng hơn."
],
[
"Are you taking any medication?",
"Bạn có đang dùng thuốc gì không?"
],
[
"No, I'm not. Is it serious?",
"Không ạ. Có nghiêm trọng không bác sĩ?"
]
],
"s": "My ___ hurts. It gets worse when I ___.",
"o": [
"back, sit for a long time",
"knee, walk",
"stomach, eat"
],
"tip": "\"It hurts\" là động từ, \"a pain in my back\" là danh từ. Cả hai đều dùng được khi đi khám.",
"m": "Chỉ vào 5 chỗ trên người và nói \"My … hurts\"."
},
{
"t": "Mua thuốc ở nhà thuốc",
"can": "mua thuốc và hỏi cách uống",
"p": [
[
"Do you have anything for a headache?",
"Có thuốc gì trị đau đầu không?"
],
[
"How often should I take this?",
"Tôi uống thuốc này ngày mấy lần?"
],
[
"Should I take it before or after meals?",
"Uống trước hay sau bữa ăn?"
],
[
"Are there any side effects?",
"Có tác dụng phụ gì không?"
],
[
"I'm allergic to penicillin.",
"Tôi bị dị ứng penicillin."
]
],
"d": [
[
"Hello, can I help you?",
"Xin chào, tôi giúp gì được ạ?"
],
[
"Hi, do you have anything for a headache?",
"Chào chị, có thuốc gì trị đau đầu không ạ?"
],
[
"Yes. Are you allergic to any medicine?",
"Có. Bạn có dị ứng thuốc nào không?"
],
[
"I'm allergic to penicillin. How often should I take this?",
"Tôi bị dị ứng penicillin. Thuốc này uống ngày mấy lần ạ?"
],
[
"One tablet, twice a day.",
"Mỗi lần một viên, ngày hai lần."
],
[
"Should I take it before or after meals?",
"Uống trước hay sau bữa ăn ạ?"
]
],
"s": "Do you have anything for ___?",
"o": [
"a cough",
"an upset stomach",
"allergies"
],
"tip": "Nghe liều thuốc xong, nhắc lại: \"So, one tablet, twice a day, right?\" để chắc chắn không nhầm.",
"m": "Lấy một hộp thuốc ở nhà, nói cách dùng: uống mấy viên, ngày mấy lần, trước hay sau ăn."
},
{
"t": "Trường hợp khẩn cấp",
"can": "gọi giúp đỡ và báo nơi xảy ra chuyện",
"p": [
[
"Please call an ambulance!",
"Làm ơn gọi xe cấp cứu!"
],
[
"There's been an accident.",
"Có một vụ tai nạn."
],
[
"He's hurt, but he's awake.",
"Anh ấy bị thương nhưng còn tỉnh."
],
[
"We're at 25 Main Street, near the park.",
"Chúng tôi ở số 25 đường Main, gần công viên."
],
[
"Please hurry!",
"Xin đến nhanh lên!"
]
],
"d": [
[
"Emergency services. What's happening?",
"Tổng đài khẩn cấp. Có chuyện gì vậy?"
],
[
"There's been an accident. Please send an ambulance!",
"Có một vụ tai nạn. Xin cho xe cấp cứu đến!"
],
[
"Where are you?",
"Bạn đang ở đâu?"
],
[
"We're at 25 Main Street, near the park.",
"Chúng tôi ở số 25 đường Main, gần công viên."
],
[
"Is anyone hurt?",
"Có ai bị thương không?"
],
[
"Yes, one man. He's hurt, but he's awake. Please hurry!",
"Có, một người đàn ông. Anh ấy bị thương nhưng còn tỉnh. Xin đến nhanh lên!"
]
],
"s": "We're ___, near ___.",
"o": [
"on Main Street, the park",
"at the bus stop, the school",
"on the second floor, the elevator"
],
"tip": "Nói địa điểm sớm nhất có thể. Lỡ mất sóng, người ta vẫn biết tìm bạn ở đâu. Ở Việt Nam, số cấp cứu là 115.",
"m": "Học thuộc địa chỉ nhà hoặc trường bạn bằng tiếng Anh, nói trong 5 giây."
}
],
"ch": {
"s": "Bạn đi du lịch và bị đau bụng từ tối qua. Bạn vào nhà thuốc.",
"c": [
"Nói triệu chứng",
"Nói bị từ khi nào",
"Nói bạn dị ứng gì",
"Hỏi cách uống thuốc",
"Nhắc lại liều thuốc"
],
"a": "Hi, I'm not feeling well. My stomach hurts, and it started last night. It gets worse when I eat. Do you have anything for that? Oh, and I'm allergic to penicillin. Thank you. How often should I take this? So, one tablet, twice a day, after meals, right? Are there any side effects? Okay, thank you for your help."
}
},
{
"t": "Điện thoại và dịch vụ",
"lv": "A2+",
"sub": "Gọi điện, hẹn lịch, xử lý giấy tờ không hồi hộp",
"l": [
{
"t": "Nói chuyện điện thoại",
"can": "bắt đầu cuộc gọi và để lại lời nhắn",
"p": [
[
"Hi, this is Mai calling.",
"Xin chào, Mai gọi đây ạ."
],
[
"Could I speak to Mr. Brown, please?",
"Cho tôi gặp ông Brown được không?"
],
[
"Can I leave a message?",
"Tôi để lại lời nhắn được không?"
],
[
"You're breaking up.",
"Tiếng của bạn bị ngắt quãng."
],
[
"I'll call you back in five minutes.",
"Năm phút nữa tôi gọi lại."
]
],
"d": [
[
"Good morning, Green Company.",
"Chào buổi sáng, công ty Green xin nghe."
],
[
"Good morning. This is Mai calling. Could I speak to Mr. Brown, please?",
"Chào chị. Mai gọi đây ạ. Cho tôi gặp ông Brown được không?"
],
[
"I'm afraid he's in a meeting.",
"Rất tiếc, ông ấy đang họp."
],
[
"I see. Can I leave a message?",
"Vâng. Tôi để lại lời nhắn được không?"
],
[
"Of course. Go ahead.",
"Được chứ. Mời bạn nói."
],
[
"Please ask him to call me back this afternoon. Thank you.",
"Nhờ chị nhắn ông ấy gọi lại cho tôi chiều nay. Cảm ơn chị."
]
],
"s": "Hi, this is ___. I'm calling about ___.",
"o": [
"Mai, the job ad",
"Nam, my order",
"Lan, the English class"
],
"tip": "Giới thiệu qua điện thoại dùng \"This is Mai\", không dùng \"I am Mai\".",
"m": "Gọi cho chính mình và để lại một lời nhắn 20 giây bằng tiếng Anh."
},
{
"t": "Đặt và đổi lịch hẹn",
"can": "đặt, dời và hủy lịch",
"p": [
[
"I'd like to make an appointment.",
"Tôi muốn đặt lịch hẹn."
],
[
"Do you have anything on Friday?",
"Thứ Sáu còn chỗ không?"
],
[
"Friday at three works for me.",
"Ba giờ thứ Sáu thì tôi được."
],
[
"Can we move it to next week?",
"Mình dời sang tuần sau được không?"
],
[
"I'm sorry, something came up.",
"Xin lỗi, tôi có việc đột xuất."
]
],
"d": [
[
"Hello, Smile Dental Clinic.",
"Xin chào, nha khoa Smile xin nghe."
],
[
"Hi, I'd like to make an appointment. Do you have anything on Friday?",
"Chào bạn, tôi muốn đặt lịch hẹn. Thứ Sáu còn chỗ không?"
],
[
"We have nine in the morning or three in the afternoon.",
"Còn chín giờ sáng hoặc ba giờ chiều ạ."
],
[
"Friday at three works for me.",
"Ba giờ thứ Sáu thì tôi được."
],
[
"Great. If you need to change it, just call us.",
"Vâng ạ. Cần đổi lịch thì bạn cứ gọi nhé."
],
[
"Thank you. See you on Friday.",
"Cảm ơn bạn. Hẹn gặp thứ Sáu."
]
],
"s": "I'm sorry, something came up. Can we move it to ___?",
"o": [
"tomorrow morning",
"next Tuesday",
"four o'clock"
],
"tip": "\"Appointment\" là hẹn với bác sĩ, thợ tóc, văn phòng. Hẹn bạn bè thì nói \"I'm meeting a friend\" hoặc \"I have plans\".",
"m": "Đặt một lịch cắt tóc tưởng tượng, rồi gọi lại để dời lịch."
},
{
"t": "Ngân hàng, bưu điện",
"can": "nêu việc cần làm và hỏi giấy tờ",
"p": [
[
"I'd like to open a bank account.",
"Tôi muốn mở tài khoản ngân hàng."
],
[
"What documents do I need?",
"Tôi cần giấy tờ gì?"
],
[
"I'd like to send this to Vietnam.",
"Tôi muốn gửi cái này về Việt Nam."
],
[
"How long does it take to arrive?",
"Bao lâu thì tới nơi?"
],
[
"Where do I sign?",
"Tôi ký ở đâu?"
]
],
"d": [
[
"Hi, how can I help you today?",
"Xin chào, hôm nay tôi giúp gì được cho bạn?"
],
[
"Hi, I'd like to open a bank account. What documents do I need?",
"Chào chị, tôi muốn mở tài khoản ngân hàng. Tôi cần giấy tờ gì ạ?"
],
[
"Your passport and proof of address.",
"Hộ chiếu và giấy xác nhận địa chỉ."
],
[
"Here you are. How long does it take?",
"Đây ạ. Mất bao lâu ạ?"
],
[
"About fifteen minutes. Please fill in this form.",
"Khoảng mười lăm phút. Mời bạn điền mẫu này."
],
[
"Sure. Where do I sign?",
"Vâng. Tôi ký ở đâu ạ?"
]
],
"s": "I'd like to ___. What do I need?",
"o": [
"open an account",
"send a package",
"get a new card"
],
"tip": "\"Proof of address\" là giấy chứng minh nơi ở, ví dụ hóa đơn điện hoặc hợp đồng thuê nhà.",
"m": "Nói 3 việc bạn hay làm ở ngân hàng hoặc bưu điện bằng \"I'd like to…\"."
},
{
"t": "Gọi tổng đài hỗ trợ",
"can": "báo lỗi đơn hàng và yêu cầu xử lý",
"p": [
[
"I have a problem with my order.",
"Đơn hàng của tôi có vấn đề."
],
[
"It was supposed to arrive on Monday.",
"Đáng lẽ thứ Hai là phải tới."
],
[
"My order number is A105.",
"Mã đơn hàng của tôi là A105."
],
[
"Could you check that for me?",
"Bạn kiểm tra giúp tôi được không?"
],
[
"What happens next?",
"Tiếp theo thì sao ạ?"
]
],
"d": [
[
"Customer service. How can I help?",
"Chăm sóc khách hàng xin nghe. Tôi giúp gì được ạ?"
],
[
"Hi, I have a problem with my order. It was supposed to arrive on Monday.",
"Chào bạn, đơn hàng của tôi có vấn đề. Đáng lẽ thứ Hai là phải tới."
],
[
"I'm sorry to hear that. What's your order number?",
"Rất tiếc về việc này. Mã đơn hàng của bạn là gì?"
],
[
"My order number is A105. Could you check that for me?",
"Mã đơn hàng của tôi là A105. Bạn kiểm tra giúp tôi được không?"
],
[
"It looks like the package was lost. We'll send a new one today.",
"Có vẻ gói hàng bị thất lạc. Hôm nay chúng tôi sẽ gửi gói mới."
],
[
"Thank you. Will I get an email with the details?",
"Cảm ơn bạn. Tôi có nhận được email thông tin chi tiết không?"
]
],
"s": "I have a problem with my order. ___.",
"o": [
"It hasn't arrived yet",
"I got the wrong size",
"One item is missing"
],
"tip": "\"Was supposed to\" nói việc đáng lẽ phải xảy ra. Câu này giúp bạn phàn nàn mà không gay gắt.",
"m": "Nghĩ một lần mua hàng gặp lỗi. Kể lại bằng 3 câu, có \"It was supposed to…\"."
}
],
"ch": {
"s": "Bạn đặt giày trên mạng nhưng nhận sai cỡ. Bạn gọi tổng đài.",
"c": [
"Chào và nói tên",
"Nêu vấn đề",
"Đọc mã đơn hàng",
"Nói bạn muốn đổi hay hoàn tiền",
"Hỏi bao lâu thì xong"
],
"a": "Hi, this is Mai calling. I have a problem with my order. I ordered size thirty-seven, but I got size thirty-nine. My order number is A105. Could you check that for me? I'd like to exchange them for the right size, please. How long does it take to arrive? Great. Thank you for your help. Have a good one!"
}
},
{
"t": "Du lịch",
"lv": "A2+",
"sub": "Từ quầy làm thủ tục đến lúc trả phòng",
"l": [
{
"t": "Ở sân bay",
"can": "làm thủ tục và trả lời hải quan",
"p": [
[
"I'd like to check in for my flight.",
"Tôi muốn làm thủ tục cho chuyến bay."
],
[
"Could I have a window seat?",
"Cho tôi ghế cạnh cửa sổ được không?"
],
[
"I'm here on vacation.",
"Tôi đến đây du lịch."
],
[
"I'm staying for one week.",
"Tôi ở lại một tuần."
],
[
"Where is the boarding gate?",
"Cửa lên máy bay ở đâu?"
]
],
"d": [
[
"Passport, please. What's the purpose of your trip?",
"Cho xem hộ chiếu. Mục đích chuyến đi của bạn là gì?"
],
[
"I'm here on vacation.",
"Tôi đến đây du lịch."
],
[
"How long are you staying?",
"Bạn ở lại bao lâu?"
],
[
"I'm staying for one week.",
"Tôi ở lại một tuần."
],
[
"Where will you be staying?",
"Bạn sẽ ở đâu?"
],
[
"At a hotel downtown. Here's my booking.",
"Ở một khách sạn trong trung tâm. Thông tin đặt phòng của tôi đây."
]
],
"s": "I'm here ___. I'm staying for ___.",
"o": [
"on vacation, one week",
"on business, three days",
"to study, six months"
],
"tip": "Với hải quan, trả lời ngắn và đúng câu hỏi. Để sẵn địa chỉ khách sạn trong điện thoại.",
"m": "Tập trả lời liền 3 câu: đến làm gì, ở bao lâu, ở đâu. Mỗi câu dưới 5 giây."
},
{
"t": "Nhận phòng khách sạn",
"can": "nhận phòng và hỏi dịch vụ",
"p": [
[
"I have a reservation under Nguyen.",
"Tôi có đặt phòng tên Nguyen."
],
[
"What time is breakfast?",
"Bữa sáng lúc mấy giờ?"
],
[
"What's the Wi-Fi password?",
"Mật khẩu Wi-Fi là gì?"
],
[
"Could I have an extra towel?",
"Cho tôi xin thêm một cái khăn được không?"
],
[
"Can I leave my bags here?",
"Tôi gửi hành lý ở đây được không?"
]
],
"d": [
[
"Welcome to City Hotel. Checking in?",
"Chào mừng đến khách sạn City. Quý khách nhận phòng ạ?"
],
[
"Yes, I have a reservation under Nguyen.",
"Vâng, tôi có đặt phòng tên Nguyen."
],
[
"Here's your key. You're in room 204.",
"Chìa khóa đây ạ. Phòng 204."
],
[
"Thanks. What time is breakfast?",
"Cảm ơn. Bữa sáng lúc mấy giờ ạ?"
],
[
"From seven to ten, on the first floor.",
"Từ bảy giờ đến mười giờ, ở tầng một ạ."
],
[
"Great. And could I have an extra towel, please?",
"Hay quá. Cho tôi xin thêm một cái khăn nhé?"
]
],
"s": "Could I have ___? I'm in room ___.",
"o": [
"an extra towel, 204",
"another pillow, 310",
"a late checkout, 506"
],
"tip": "Ở Mỹ, \"first floor\" là tầng trệt. Ở Anh, tầng trệt là \"ground floor\", còn \"first floor\" là tầng ngay trên đó.",
"m": "Đánh vần họ của bạn bằng tiếng Anh, thật chậm và rõ, như đang đứng ở quầy lễ tân."
},
{
"t": "Tham quan, nhờ chụp ảnh",
"can": "hỏi gợi ý và nhờ người lạ",
"p": [
[
"What's a must-see around here?",
"Quanh đây có gì nhất định phải xem?"
],
[
"Could you take a picture of us?",
"Bạn chụp giúp chúng tôi một tấm được không?"
],
[
"What time does it close?",
"Mấy giờ thì đóng cửa?"
],
[
"Is there a student discount?",
"Có giảm giá cho sinh viên không?"
],
[
"It was totally worth it.",
"Rất đáng đi."
]
],
"d": [
[
"Are you enjoying the city?",
"Bạn thấy thành phố thế nào?"
],
[
"I love it! What's a must-see around here?",
"Tôi thích lắm! Quanh đây có gì nhất định phải xem?"
],
[
"The old market. It's beautiful at sunset.",
"Khu chợ cũ. Lúc hoàng hôn đẹp lắm."
],
[
"Sounds great. What time does it close?",
"Nghe hay quá. Mấy giờ thì đóng cửa ạ?"
],
[
"Around nine. Would you like a photo here?",
"Khoảng chín giờ. Bạn muốn chụp ảnh ở đây không?"
],
[
"Yes, please! Could you take a picture of us?",
"Có ạ! Bạn chụp giúp chúng tôi một tấm được không?"
]
],
"s": "What's a good place to ___ around here?",
"o": [
"eat local food",
"watch the sunset",
"buy souvenirs"
],
"tip": "\"Must-see\" là nơi nhất định phải xem. Tương tự có \"must-try\" cho món ăn.",
"m": "Giới thiệu 2 chỗ \"must-see\" ở quê bạn cho một du khách, mỗi chỗ 2 câu."
},
{
"t": "Sự cố khi đi chơi",
"can": "báo mất hành lý, mất đồ, phòng lỗi",
"p": [
[
"My suitcase didn't arrive.",
"Va li của tôi chưa tới."
],
[
"I left my phone in the taxi.",
"Tôi để quên điện thoại trên taxi."
],
[
"It's a small black bag.",
"Đó là một cái túi nhỏ màu đen."
],
[
"The key card isn't working.",
"Thẻ phòng không mở được."
],
[
"How can I contact you?",
"Tôi liên hệ với bạn bằng cách nào?"
]
],
"d": [
[
"Baggage services. How can I help?",
"Quầy hành lý xin nghe. Tôi giúp gì được ạ?"
],
[
"My suitcase didn't arrive. I was on the flight from Hanoi.",
"Va li của tôi chưa tới. Tôi đi chuyến bay từ Hà Nội."
],
[
"What does it look like?",
"Va li trông thế nào ạ?"
],
[
"It's a small black suitcase with a red tag.",
"Va li nhỏ màu đen, có gắn thẻ đỏ."
],
[
"We'll find it and call you tonight.",
"Chúng tôi sẽ tìm và gọi cho bạn tối nay."
],
[
"Thank you. How can I contact you if I don't hear anything?",
"Cảm ơn. Nếu không thấy gọi thì tôi liên hệ bằng cách nào?"
]
],
"s": "I lost my ___. It's ___.",
"o": [
"bag, small and black",
"wallet, brown leather",
"phone, in a blue case"
],
"tip": "Tả đồ theo thứ tự: cỡ, màu, loại, dấu hiệu riêng. \"A small black suitcase with a red tag\".",
"m": "Tả chiếc ba lô bạn đang dùng để một người lạ tìm được nó."
}
],
"ch": {
"s": "Bạn vừa đến khách sạn sau chuyến bay dài, va li thì thất lạc.",
"c": [
"Nói tên đặt phòng",
"Kể chuyện va li",
"Tả va li",
"Hỏi giờ ăn sáng và Wi-Fi",
"Hỏi một chỗ nên đi gần đó"
],
"a": "Hi, I have a reservation under Nguyen. I'm staying for three nights. Unfortunately, my suitcase didn't arrive. It's a small black suitcase with a red tag. If the airport calls, could you let me know, please? Also, what time is breakfast, and what's the Wi-Fi password? Thank you. One last thing. What's a must-see around here?"
}
},
{
"t": "Công việc",
"lv": "B1",
"sub": "Phỏng vấn, họp hành và làm việc với người nước ngoài",
"l": [
{
"t": "Phỏng vấn: nói về bản thân",
"can": "trả lời \"Tell me about yourself\" gọn gàng",
"p": [
[
"I have two years of experience in sales.",
"Tôi có hai năm kinh nghiệm bán hàng."
],
[
"In my last job, I was in charge of social media.",
"Ở công việc trước, tôi phụ trách mạng xã hội."
],
[
"I'm good at working under pressure.",
"Tôi làm việc tốt khi có áp lực."
],
[
"I'm looking for a chance to grow.",
"Tôi đang tìm cơ hội để phát triển."
],
[
"That's a good question. Let me think for a second.",
"Câu hỏi hay quá. Cho tôi nghĩ một chút."
]
],
"d": [
[
"Thanks for coming in. Tell me about yourself.",
"Cảm ơn bạn đã đến. Hãy giới thiệu về bản thân."
],
[
"Sure. I have two years of experience in sales, mostly with online stores.",
"Vâng. Tôi có hai năm kinh nghiệm bán hàng, chủ yếu với các cửa hàng trực tuyến."
],
[
"What would you say is your biggest strength?",
"Theo bạn, điểm mạnh nhất của bạn là gì?"
],
[
"I'm good at working under pressure. In my last job, I was in charge of three projects at once.",
"Tôi làm việc tốt khi có áp lực. Ở công việc trước, tôi phụ trách ba dự án cùng lúc."
],
[
"And why do you want to leave your current job?",
"Vì sao bạn muốn nghỉ công việc hiện tại?"
],
[
"I've learned a lot there, but I'm looking for a chance to grow.",
"Tôi học được nhiều ở đó, nhưng tôi đang tìm cơ hội để phát triển."
]
],
"s": "I'm good at ___. For example, I ___.",
"o": [
"solving problems, fixed our booking system",
"teamwork, led a club of twenty people",
"planning, organized a charity event"
],
"tip": "Trả lời theo ba bước: hiện tại, trước đây, sắp tới. Giữ dưới 60 giây và kèm một ví dụ thật.",
"m": "Ghi âm câu trả lời \"Tell me about yourself\" của chính bạn trong 45 giây."
},
{
"t": "Ngày đầu đi làm",
"can": "làm quen đồng nghiệp và hỏi cách làm",
"p": [
[
"Today is my first day.",
"Hôm nay là ngày đầu tôi đi làm."
],
[
"Who should I talk to about this?",
"Việc này tôi nên hỏi ai?"
],
[
"Could you show me how this works?",
"Bạn chỉ tôi cách dùng cái này được không?"
],
[
"Just to make sure I got it right, …",
"Để chắc là tôi hiểu đúng, …"
],
[
"I'm still getting used to everything.",
"Tôi vẫn đang làm quen với mọi thứ."
]
],
"d": [
[
"You must be new here. I'm Paul, from design.",
"Chắc bạn là người mới. Tôi là Paul, bên thiết kế."
],
[
"Hi, Paul. I'm Huy. Today is my first day.",
"Chào Paul. Tôi là Huy. Hôm nay là ngày đầu tôi đi làm."
],
[
"Welcome! How's it going so far?",
"Chào mừng bạn! Tới giờ mọi việc thế nào?"
],
[
"Good, but I'm still getting used to everything. Could you show me how to book a meeting room?",
"Ổn, nhưng tôi vẫn đang làm quen với mọi thứ. Bạn chỉ tôi cách đặt phòng họp được không?"
],
[
"Sure. You pick a room here, then choose a time.",
"Được chứ. Bạn chọn phòng ở đây rồi chọn giờ."
],
[
"Just to make sure I got it right, I pick the room first, then the time?",
"Để chắc là tôi hiểu đúng, chọn phòng trước rồi mới chọn giờ phải không?"
]
],
"s": "Could you show me how to ___?",
"o": [
"use the printer",
"log in to the system",
"book a meeting room"
],
"tip": "Hỏi lại \"Just to make sure I got it right…\" cho thấy bạn cẩn thận. Người ta đánh giá cao điều này hơn là im lặng rồi làm sai.",
"m": "Giải thích cho một \"đồng nghiệp mới\" cách làm một việc bạn quen, trong 3 bước."
},
{
"t": "Trong cuộc họp",
"can": "nêu ý kiến, xin nhắc lại và chen lời lịch sự",
"p": [
[
"Can I add something here?",
"Tôi bổ sung một ý được không?"
],
[
"Sorry, could you go over that again?",
"Xin lỗi, bạn nói lại phần đó được không?"
],
[
"From my point of view, we need more time.",
"Theo tôi, chúng ta cần thêm thời gian."
],
[
"I see your point, but it might cost too much.",
"Tôi hiểu ý bạn, nhưng có thể sẽ tốn nhiều chi phí."
],
[
"So what's the next step?",
"Vậy bước tiếp theo là gì?"
]
],
"d": [
[
"I think we should launch the app next month.",
"Tôi nghĩ tháng sau mình nên ra mắt ứng dụng."
],
[
"Can I add something here? From my point of view, we need more time to test it.",
"Tôi bổ sung một ý được không? Theo tôi, chúng ta cần thêm thời gian để thử nghiệm."
],
[
"But our competitors are moving fast.",
"Nhưng đối thủ đang đi rất nhanh."
],
[
"I see your point, but if it has bugs, we could lose customers.",
"Tôi hiểu ý bạn, nhưng nếu ứng dụng bị lỗi, mình có thể mất khách."
],
[
"All right. How about two more weeks?",
"Thôi được. Thêm hai tuần nữa thì sao?"
],
[
"That sounds reasonable. So what's the next step?",
"Vậy là hợp lý. Bước tiếp theo là gì?"
]
],
"s": "I see your point, but ___.",
"o": [
"we don't have enough people",
"the deadline is too close",
"customers may not like it"
],
"tip": "Muốn phản đối, công nhận trước rồi mới nêu lý do: \"I see your point, but…\". Câu này nhẹ hơn \"I disagree\" rất nhiều.",
"m": "Chọn một ý kiến bạn không đồng tình, phản biện bằng \"I see your point, but…\" và một lý do."
},
{
"t": "Nhờ giúp, báo tiến độ, xin gia hạn",
"can": "nói việc đang tới đâu và xin thêm thời gian",
"p": [
[
"I'm almost done with the report.",
"Tôi sắp xong báo cáo rồi."
],
[
"I'm stuck on this part.",
"Tôi đang bị kẹt ở phần này."
],
[
"Could you give me a hand?",
"Bạn giúp tôi một tay được không?"
],
[
"Would it be possible to have one more day?",
"Cho tôi thêm một ngày được không ạ?"
],
[
"I'll get it to you by Friday.",
"Chậm nhất thứ Sáu tôi sẽ gửi cho anh chị."
]
],
"d": [
[
"Hi, how's the report coming along?",
"Chào bạn, báo cáo tới đâu rồi?"
],
[
"I'm almost done, but I'm stuck on the last part.",
"Tôi sắp xong rồi, nhưng đang bị kẹt ở phần cuối."
],
[
"What's the problem?",
"Vướng chỗ nào vậy?"
],
[
"I'm still waiting for some numbers. Would it be possible to have one more day?",
"Tôi vẫn đang chờ vài số liệu. Cho tôi thêm một ngày được không ạ?"
],
[
"One more day is fine. Do you need any help?",
"Thêm một ngày thì được. Bạn có cần giúp gì không?"
],
[
"I think I'm okay now, thanks. I'll get it to you by Friday.",
"Giờ thì tôi ổn rồi, cảm ơn chị. Chậm nhất thứ Sáu tôi sẽ gửi."
]
],
"s": "Would it be possible to ___? I ___.",
"o": [
"have one more day, am waiting for some numbers",
"move the deadline, was sick this week",
"meet tomorrow, have a client call today"
],
"tip": "\"By Friday\" là chậm nhất thứ Sáu. \"Until Friday\" là kéo dài đến thứ Sáu. Nhầm hai từ này dễ trễ hạn.",
"m": "Báo tiến độ một việc bạn đang làm: xong gì, kẹt gì, khi nào xong."
}
],
"ch": {
"s": "Bạn phỏng vấn cho công việc bạn thích.",
"c": [
"Giới thiệu ngắn",
"Nói một điểm mạnh kèm ví dụ",
"Nói vì sao bạn muốn việc này",
"Xin nhắc lại một câu hỏi",
"Hỏi nhà tuyển dụng một câu"
],
"a": "Thank you for having me. I'm Huy, and I have two years of experience in sales. In my last job, I was in charge of three projects at once, so I'm good at working under pressure. I'm looking for a chance to grow, and your company works with customers all over the world. Sorry, could you say that again? That's a good question. Let me think for a second. I'd also like to ask, what does a normal day look like here?"
}
},
{
"t": "Bạn bè và cảm xúc",
"lv": "B1",
"sub": "Rủ rê, từ chối, xin lỗi, an ủi cho tự nhiên",
"l": [
{
"t": "Rủ đi chơi và từ chối khéo",
"can": "mời, nhận lời và từ chối mà không mất lòng",
"p": [
[
"Do you want to hang out this weekend?",
"Cuối tuần này đi chơi không?"
],
[
"I'd love to, but I already have plans.",
"Mình thích lắm, nhưng mình có hẹn rồi."
],
[
"Can I take a rain check?",
"Cho mình hẹn dịp khác nhé?"
],
[
"What time should we meet?",
"Mấy giờ mình gặp nhau?"
],
[
"Count me in!",
"Cho mình tham gia với!"
]
],
"d": [
[
"Hey, do you want to hang out on Saturday?",
"Này, thứ Bảy đi chơi không?"
],
[
"I'd love to, but I already have plans. Can I take a rain check?",
"Mình thích lắm, nhưng mình có hẹn rồi. Cho mình hẹn dịp khác nhé?"
],
[
"Sure. We're also having a barbecue next Sunday.",
"Được chứ. Chủ nhật tuần sau tụi mình cũng nướng đồ ăn đó."
],
[
"Oh, count me in! What time should we meet?",
"Ồ, cho mình tham gia với! Mấy giờ mình gặp nhau?"
],
[
"Around five, at my place.",
"Khoảng năm giờ, ở nhà mình."
],
[
"Perfect. What can I bring?",
"Tuyệt. Mình mang gì theo được?"
]
],
"s": "I'd love to, but I ___. How about ___?",
"o": [
"have to work, next Sunday",
"have a family dinner, Friday night",
"am out of town, the week after"
],
"tip": "Từ chối khéo theo ba bước: tỏ ý thích, nêu lý do ngắn, đề nghị ngày khác. Chỉ nói \"I'm busy\" nghe khá lạnh.",
"m": "Từ chối một lời rủ tưởng tượng, nhớ có đủ ba bước."
},
{
"t": "Chia sẻ tin vui, tin buồn",
"can": "phản ứng đúng lúc khi nghe chuyện của người khác",
"p": [
[
"Congratulations! You deserve it.",
"Chúc mừng nhé! Bạn xứng đáng mà."
],
[
"I'm so sorry to hear that.",
"Mình rất tiếc khi nghe chuyện đó."
],
[
"That must be really hard.",
"Chắc là khó khăn lắm."
],
[
"I'm here if you need to talk.",
"Cần tâm sự thì có mình đây."
],
[
"Everything will work out.",
"Rồi mọi chuyện sẽ ổn thôi."
]
],
"d": [
[
"I didn't get the job.",
"Mình không được nhận vào làm rồi."
],
[
"Oh no, I'm so sorry to hear that. How are you feeling?",
"Ôi, mình rất tiếc. Bạn thấy sao rồi?"
],
[
"Pretty down. I really wanted it.",
"Khá buồn. Mình rất muốn công việc đó."
],
[
"That must be really hard. You worked so hard for it.",
"Chắc là khó khăn lắm. Bạn đã cố gắng nhiều vậy mà."
],
[
"Thanks. I just need some time.",
"Cảm ơn. Mình chỉ cần chút thời gian."
],
[
"Of course. I'm here if you need to talk.",
"Ừ. Cần tâm sự thì có mình đây."
]
],
"s": "That must be ___. I'm ___.",
"o": [
"so exciting, really happy for you",
"really hard, here if you need me",
"stressful, sure you'll be fine"
],
"tip": "Khi ai đó buồn, công nhận cảm xúc trước (\"That must be hard\") rồi mới khuyên. Nhiều khi họ chỉ cần được nghe.",
"m": "Phản ứng với 3 tin: bạn đậu kỳ thi, bạn mất ví, bạn sắp cưới."
},
{
"t": "Xin lỗi và làm hòa",
"can": "xin lỗi thật lòng và nhận lỗi",
"p": [
[
"I owe you an apology.",
"Mình nợ bạn một lời xin lỗi."
],
[
"I didn't mean to hurt you.",
"Mình không cố ý làm bạn buồn."
],
[
"It was my fault.",
"Đó là lỗi của mình."
],
[
"I should have called you.",
"Đáng lẽ mình phải gọi cho bạn."
],
[
"Let me make it up to you.",
"Để mình bù cho bạn nhé."
]
],
"d": [
[
"You forgot my birthday.",
"Bạn quên sinh nhật mình rồi."
],
[
"I know, and I owe you an apology. It was my fault.",
"Mình biết, và mình nợ bạn một lời xin lỗi. Đó là lỗi của mình."
],
[
"I waited for your message all day.",
"Mình đợi tin nhắn của bạn cả ngày."
],
[
"I should have called you. I didn't mean to hurt you.",
"Đáng lẽ mình phải gọi cho bạn. Mình không cố ý làm bạn buồn."
],
[
"It's okay. I know you've been busy.",
"Không sao. Mình biết dạo này bạn bận."
],
[
"Still, let me make it up to you. Dinner tomorrow?",
"Dù vậy, để mình bù cho bạn nhé. Mai đi ăn tối không?"
]
],
"s": "I should have ___. I'm sorry I ___.",
"o": [
"called you, forgot",
"asked first, didn't",
"listened, got angry"
],
"tip": "\"I should have + V3\" là đáng lẽ đã phải làm. Khi nói nhanh, \"should have\" nghe như \"should've\".",
"m": "Kể một lần bạn làm ai đó buồn, nói lại lời xin lỗi bằng \"I should have…\"."
},
{
"t": "Khen và cảm ơn",
"can": "khen cụ thể và nhận lời khen tự nhiên",
"p": [
[
"I love your jacket. Where did you get it?",
"Mình thích áo khoác của bạn quá. Bạn mua ở đâu vậy?"
],
[
"You did a great job today.",
"Hôm nay bạn làm tốt lắm."
],
[
"Thank you, that means a lot.",
"Cảm ơn bạn, mình vui lắm."
],
[
"I couldn't have done it without you.",
"Không có bạn thì mình không làm được."
],
[
"I really appreciate your help.",
"Mình rất biết ơn bạn đã giúp."
]
],
"d": [
[
"Your presentation was amazing!",
"Bài thuyết trình của bạn hay quá!"
],
[
"Thank you, that means a lot. I was so nervous.",
"Cảm ơn bạn, mình vui lắm. Mình hồi hộp ghê."
],
[
"Really? I couldn't tell at all.",
"Thật hả? Mình không nhận ra luôn."
],
[
"I practiced with Lan all week. I couldn't have done it without her.",
"Cả tuần mình tập với Lan. Không có bạn ấy thì mình không làm được."
],
[
"Well, you both did a great job.",
"Vậy thì cả hai bạn đều làm tốt lắm."
],
[
"Thanks! By the way, I love your jacket. Where did you get it?",
"Cảm ơn! À, mình thích áo khoác của bạn quá. Bạn mua ở đâu vậy?"
]
],
"s": "I love your ___. ___?",
"o": [
"haircut, When did you get it",
"bag, Where did you get it",
"photos, What camera do you use"
],
"tip": "Được khen, chỉ cần \"Thank you, that means a lot\". Đáp \"No, no, it's not good\" dễ làm người khen bối rối.",
"m": "Hôm nay khen một người bằng tiếng Anh, khen điều cụ thể và hỏi thêm một câu."
}
],
"ch": {
"s": "Bạn quên buổi hẹn đi ăn với người bạn thân tối qua.",
"c": [
"Xin lỗi và nhận lỗi",
"Nói đáng lẽ bạn phải làm gì",
"Hỏi thăm bạn ấy",
"Mời bù một buổi khác",
"Hẹn giờ và chỗ gặp"
],
"a": "Hey, I owe you an apology. I completely forgot about dinner last night, and it was my fault. I should have called you. I didn't mean to hurt you. How are you feeling? I know you had a hard week. Let me make it up to you. Do you want to hang out this Saturday? Dinner is on me. What time should we meet? How about seven, at the noodle place near your office?"
}
},
{
"t": "Ý kiến và vấn đề",
"lv": "B1",
"sub": "Nói điều mình nghĩ mà vẫn dễ nghe",
"l": [
{
"t": "Nêu ý kiến và lý do",
"can": "nói mình nghĩ gì và giải thích vì sao",
"p": [
[
"If you ask me, it's not worth the money.",
"Theo mình thì không đáng tiền."
],
[
"The main reason is that it saves time.",
"Lý do chính là nó tiết kiệm thời gian."
],
[
"It depends on the situation.",
"Còn tùy tình huống."
],
[
"I've never thought about it that way.",
"Mình chưa bao giờ nghĩ theo hướng đó."
],
[
"What's your take on this?",
"Bạn nghĩ sao về chuyện này?"
]
],
"d": [
[
"Do you think it's better to live alone or with friends?",
"Bạn nghĩ sống một mình hay sống với bạn bè tốt hơn?"
],
[
"It depends on the situation. But if you ask me, living with friends is better.",
"Còn tùy tình huống. Nhưng theo mình thì sống với bạn bè tốt hơn."
],
[
"Why is that?",
"Vì sao vậy?"
],
[
"The main reason is that you can share the cost. And it's less lonely.",
"Lý do chính là được chia chi phí. Với lại đỡ cô đơn hơn."
],
[
"True, but I need my own space.",
"Đúng, nhưng mình cần không gian riêng."
],
[
"Fair enough. I've never thought about it that way.",
"Cũng phải. Mình chưa bao giờ nghĩ theo hướng đó."
]
],
"s": "If you ask me, ___. The main reason is that ___.",
"o": [
"living alone is better, you have more freedom",
"online classes are great, you save time",
"big cities are tiring, everything is far"
],
"tip": "Nói ý kiến theo khung: ý kiến, lý do, ví dụ. Có khung thì không bị bí giữa chừng.",
"m": "Trả lời trong 30 giây: \"Is it better to study online or in class?\""
},
{
"t": "Đồng ý và phản đối",
"can": "đồng ý một phần và phản đối lịch sự",
"p": [
[
"I couldn't agree more.",
"Mình hoàn toàn đồng ý."
],
[
"I see it a bit differently.",
"Mình nhìn chuyện này hơi khác."
],
[
"That's true, but there's another side to it.",
"Đúng vậy, nhưng vẫn còn mặt khác."
],
[
"You've got a point.",
"Bạn nói có lý."
],
[
"Let's agree to disagree.",
"Thôi mỗi người một ý vậy."
]
],
"d": [
[
"I think everyone should work from home.",
"Mình nghĩ ai cũng nên làm việc ở nhà."
],
[
"I see it a bit differently. Some people focus better at the office.",
"Mình nhìn chuyện này hơi khác. Có người ở văn phòng mới tập trung được."
],
[
"But we waste two hours a day in traffic!",
"Nhưng mỗi ngày mình mất hai tiếng kẹt xe!"
],
[
"You've got a point. Maybe three days at home is a good balance.",
"Bạn nói có lý. Có lẽ ba ngày ở nhà là cân bằng."
],
[
"Now that's an idea I like.",
"Ý này thì mình thích."
],
[
"See? We don't disagree that much after all!",
"Thấy chưa? Cuối cùng mình cũng đâu có khác ý nhiều!"
]
],
"s": "You've got a point, but ___.",
"o": [
"not everyone can afford it",
"it takes a lot of time",
"things are different now"
],
"tip": "\"I couldn't agree more\" là đồng ý hết mức, dù có chữ \"couldn't\". Đừng nhầm thành không đồng ý.",
"m": "Tìm một bình luận trên mạng, nói một câu đồng ý một phần và một câu phản đối nhẹ."
},
{
"t": "Phàn nàn đúng mực",
"can": "nêu vấn đề, hậu quả và điều mình muốn",
"p": [
[
"I'm afraid I have a complaint.",
"Tôi e là tôi có một điều cần phàn nàn."
],
[
"This isn't what I expected.",
"Tôi không nghĩ là sẽ như thế này."
],
[
"I've been waiting for almost an hour.",
"Tôi đợi gần một tiếng rồi."
],
[
"What can you do about it?",
"Bạn giải quyết việc này thế nào được?"
],
[
"I'd like to speak to the manager.",
"Tôi muốn nói chuyện với quản lý."
]
],
"d": [
[
"Good evening. Is everything okay with your room?",
"Chào buổi tối. Phòng của quý khách ổn không ạ?"
],
[
"I'm afraid I have a complaint. The room next to mine is very loud.",
"Tôi e là tôi có một điều cần phàn nàn. Phòng bên cạnh ồn quá."
],
[
"I'm sorry about that. When did it start?",
"Rất xin lỗi quý khách. Ồn từ lúc nào ạ?"
],
[
"Two hours ago. I called the front desk, but nothing changed. What can you do about it?",
"Hai tiếng trước. Tôi đã gọi lễ tân nhưng không có gì thay đổi. Bạn giải quyết việc này thế nào được?"
],
[
"We can move you to a quieter room right away.",
"Chúng tôi có thể đổi ngay cho quý khách sang phòng yên tĩnh hơn."
],
[
"That would be great. Thank you for taking care of it.",
"Vậy thì tốt quá. Cảm ơn bạn đã xử lý."
]
],
"s": "I've been ___ for ___. What can you do about it?",
"o": [
"waiting, almost an hour",
"calling, three days",
"asking, two weeks"
],
"tip": "Phàn nàn theo thứ tự: chuyện gì, từ bao giờ, bạn muốn gì. Nói về vấn đề, đừng công kích người trước mặt.",
"m": "Phàn nàn về một dịch vụ từng làm bạn khó chịu, trong 30 giây, giữ giọng bình tĩnh."
},
{
"t": "Xin và cho lời khuyên",
"can": "khuyên nhẹ nhàng và xin ý kiến",
"p": [
[
"What would you do if you were me?",
"Nếu là mình thì bạn làm gì?"
],
[
"Have you tried talking to her?",
"Bạn đã thử nói chuyện với cô ấy chưa?"
],
[
"If I were you, I'd wait a little longer.",
"Nếu mình là bạn, mình sẽ đợi thêm chút nữa."
],
[
"It might be a good idea to save some money first.",
"Có lẽ nên để dành ít tiền trước."
],
[
"Whatever you decide, I'll support you.",
"Bạn quyết định thế nào mình cũng ủng hộ."
]
],
"d": [
[
"I'm thinking about quitting my job.",
"Mình đang tính nghỉ việc."
],
[
"Really? What's wrong?",
"Thật hả? Có chuyện gì vậy?"
],
[
"I'm tired all the time. What would you do if you were me?",
"Lúc nào mình cũng mệt. Nếu là mình thì bạn làm gì?"
],
[
"If I were you, I'd take a short break first. Have you tried talking to your boss?",
"Nếu mình là bạn, mình sẽ nghỉ ngắn ngày trước. Bạn đã thử nói với sếp chưa?"
],
[
"Not yet. I'm a little scared.",
"Chưa. Mình hơi sợ."
],
[
"I get it. Whatever you decide, I'll support you.",
"Mình hiểu mà. Bạn quyết định thế nào mình cũng ủng hộ."
]
],
"s": "If I were you, I'd ___.",
"o": [
"talk to my boss first",
"take a short break",
"look for something new"
],
"tip": "\"You should…\" nói nhiều nghe như ra lệnh. \"Have you tried…?\" và \"If I were you, I'd…\" nhẹ hơn.",
"m": "Khuyên một người bạn hay thức khuya, dùng ít nhất hai mẫu câu trong bài."
}
],
"ch": {
"s": "Bạn và một người bạn bàn chuyện nên đi làm thêm hay tập trung học.",
"c": [
"Nêu ý kiến",
"Cho lý do và ví dụ",
"Đồng ý một phần với ý kiến ngược lại",
"Cho một lời khuyên",
"Hỏi lại ý bạn mình"
],
"a": "If you ask me, having a part-time job is a good idea. The main reason is that you learn how to work with people. For example, I worked at a café last year, and now I'm much more confident. I know some people say it hurts your grades. You've got a point, but it depends on how many hours you work. If I were you, I'd start with two evenings a week. What's your take on this?"
}
},
{
"t": "Kể chuyện và nói sâu",
"lv": "B1+",
"sub": "Kể chuyện cuốn, nói về ước mơ, giữ mạch trò chuyện",
"l": [
{
"t": "Kể một chuyện đã xảy ra",
"can": "kể chuyện có mở đầu, cao trào, kết thúc",
"p": [
[
"You won't believe what happened to me.",
"Bạn không tin nổi chuyện mình vừa gặp đâu."
],
[
"I was walking home when it started to rain.",
"Mình đang đi bộ về nhà thì trời đổ mưa."
],
[
"All of a sudden, my phone died.",
"Tự nhiên điện thoại mình hết pin."
],
[
"It turned out that I had the wrong address.",
"Hóa ra mình cầm nhầm địa chỉ."
],
[
"Looking back, it was pretty funny.",
"Giờ nghĩ lại thì cũng khá vui."
]
],
"d": [
[
"Why are you so late?",
"Sao bạn trễ dữ vậy?"
],
[
"You won't believe what happened to me. I was walking here when it started to rain.",
"Bạn không tin nổi chuyện mình vừa gặp đâu. Mình đang đi bộ tới đây thì trời đổ mưa."
],
[
"Oh no! Did you have an umbrella?",
"Ôi trời! Bạn có mang dù không?"
],
[
"No! And all of a sudden, my phone died, so I couldn't check the map.",
"Không! Rồi tự nhiên điện thoại hết pin, nên mình không xem bản đồ được."
],
[
"So what did you do?",
"Vậy rồi bạn làm sao?"
],
[
"I asked a lady for help, and it turned out that she lives next door to you!",
"Mình nhờ một cô chỉ đường, hóa ra cô ấy ở ngay cạnh nhà bạn!"
]
],
"s": "I was ___ when ___.",
"o": [
"cooking dinner, the lights went out",
"waiting for the bus, I saw my old teacher",
"sleeping, someone knocked on the door"
],
"tip": "Khung kể chuyện: bối cảnh (\"I was …ing\"), biến cố (\"All of a sudden\"), kết quả (\"It turned out that\").",
"m": "Kể một chuyện vui của bạn trong 45 giây, có đủ ba phần trên."
},
{
"t": "Nói về kế hoạch và ước mơ",
"can": "nói dự định và điều mình mong muốn",
"p": [
[
"I'm planning to study abroad next year.",
"Mình định sang năm đi du học."
],
[
"I've always wanted to learn the guitar.",
"Mình luôn muốn học đàn ghi-ta."
],
[
"I'm saving up for a motorbike.",
"Mình đang để dành tiền mua xe máy."
],
[
"If everything goes well, I'll move in June.",
"Nếu mọi việc suôn sẻ thì tháng Sáu mình chuyển đi."
],
[
"What about you? Where do you see yourself in five years?",
"Còn bạn? Năm năm nữa bạn hình dung mình đang làm gì, ở đâu?"
]
],
"d": [
[
"So, what's next for you after graduation?",
"Vậy tốt nghiệp xong bạn định làm gì?"
],
[
"I'm planning to work for a year first. I'm saving up to study abroad.",
"Mình định đi làm một năm trước. Mình đang để dành tiền đi du học."
],
[
"Wow, where would you like to go?",
"Ồ, bạn muốn đi đâu?"
],
[
"I've always wanted to live in Canada. If everything goes well, I'll apply next fall.",
"Mình luôn muốn sống ở Canada. Nếu mọi việc suôn sẻ thì mùa thu sang năm mình nộp hồ sơ."
],
[
"That's exciting. You'll do great.",
"Thích quá. Bạn sẽ làm được thôi."
],
[
"Thanks! What about you? Where do you see yourself in five years?",
"Cảm ơn bạn! Còn bạn? Năm năm nữa bạn hình dung mình đang làm gì, ở đâu?"
]
],
"s": "I've always wanted to ___, so I'm ___.",
"o": [
"live by the sea, saving money",
"open a café, taking a course",
"speak English well, practicing every day"
],
"tip": "\"I'm going to\" và \"I'm planning to\" cho việc đã định. \"I'll\" cho việc vừa quyết định hoặc lời hứa.",
"m": "Nói về một mục tiêu của bạn trong 45 giây: muốn gì, vì sao, đang làm gì để tới đó."
},
{
"t": "Nói về phim, sách, trải nghiệm",
"can": "giới thiệu một thứ mình thích và lôi cuốn người nghe",
"p": [
[
"Have you seen anything good lately?",
"Dạo này bạn có xem gì hay không?"
],
[
"It's about a man who loses his memory.",
"Phim kể về một người đàn ông bị mất trí nhớ."
],
[
"I couldn't stop watching.",
"Mình xem mà không dừng lại được."
],
[
"I won't spoil it for you.",
"Mình sẽ không tiết lộ nội dung đâu."
],
[
"You should definitely check it out.",
"Bạn nhất định nên xem thử."
]
],
"d": [
[
"Have you seen anything good lately?",
"Dạo này bạn có xem gì hay không?"
],
[
"Yes! I just finished a great series. It's about two sisters who open a restaurant.",
"Có! Mình vừa xem xong một bộ phim rất hay. Phim kể về hai chị em mở nhà hàng."
],
[
"Sounds nice. What did you like about it?",
"Nghe hay đó. Bạn thích điểm gì?"
],
[
"The characters feel so real. I couldn't stop watching.",
"Các nhân vật rất thật. Mình xem mà không dừng lại được."
],
[
"How does it end?",
"Kết thúc thế nào?"
],
[
"I won't spoil it for you! You should definitely check it out.",
"Mình không tiết lộ đâu! Bạn nhất định nên xem thử."
]
],
"s": "It's about ___ who ___.",
"o": [
"a girl, moves to a new city",
"two friends, open a restaurant",
"a doctor, travels back in time"
],
"tip": "Giới thiệu phim bằng thì hiện tại: \"It's about a man who loses…\". Nói cảm nhận của bạn sẽ cuốn hơn kể hết nội dung.",
"m": "Giới thiệu một bộ phim, cuốn sách hoặc bài hát bạn thích trong 45 giây."
},
{
"t": "Giữ mạch nói khi bí từ",
"can": "diễn đạt vòng khi quên từ và kéo dài cuộc trò chuyện",
"p": [
[
"What's the word for it?",
"Từ đó gọi là gì nhỉ?"
],
[
"It's a kind of tool you use in the kitchen.",
"Đó là một loại dụng cụ dùng trong bếp."
],
[
"What I mean is, I need more practice.",
"Ý mình là, mình cần luyện thêm."
],
[
"Speaking of food, have you had lunch?",
"Nhắc tới đồ ăn, bạn ăn trưa chưa?"
],
[
"Anyway, where was I?",
"Mà thôi, mình đang nói tới đâu rồi nhỉ?"
]
],
"d": [
[
"What are you looking for?",
"Bạn đang tìm gì vậy?"
],
[
"It's, um, what's the word for it? It's a kind of tool you use to open bottles.",
"Là, ừm, từ đó gọi là gì nhỉ? Đó là một loại dụng cụ dùng để mở nắp chai."
],
[
"Oh, a bottle opener! It's in the drawer.",
"À, đồ khui nắp chai! Nó ở trong ngăn kéo đó."
],
[
"That's it! Thanks. My English disappears when I'm tired.",
"Đúng rồi! Cảm ơn. Cứ mệt là tiếng Anh của mình biến mất."
],
[
"Your English is great. I understood you right away.",
"Tiếng Anh của bạn tốt mà. Mình hiểu ngay luôn."
],
[
"What I mean is, I need more practice. Speaking of practice, shall we talk again tomorrow?",
"Ý mình là, mình cần luyện thêm. Nhắc tới luyện tập, mai mình nói chuyện tiếp nhé?"
]
],
"s": "It's a kind of ___ you use to ___.",
"o": [
"thing, open bottles",
"machine, dry your clothes",
"small box, keep food cold"
],
"tip": "Quên từ thì tả nó: \"It's a kind of… you use to…\". Người nói giỏi cũng làm vậy, và cuộc nói chuyện không bị đứt.",
"m": "Chọn 5 đồ vật, tả bằng tiếng Anh để người khác đoán mà không nói tên."
}
],
"ch": {
"s": "Bạn gặp lại một người bạn nước ngoài sau một năm và kể về cuộc sống của mình.",
"c": [
"Kể một chuyện đáng nhớ",
"Dùng \"It turned out that…\"",
"Nói một kế hoạch sắp tới",
"Giới thiệu một phim hoặc cuốn sách",
"Hỏi lại bạn mình"
],
"a": "It's so good to see you again! You won't believe what happened to me last summer. I was traveling alone when, all of a sudden, I lost my wallet. It turned out that a little boy had found it, and his family invited me to dinner. Looking back, it was the best day of my trip. Now I'm planning to study abroad, and if everything goes well, I'll leave next fall. I've also been watching a great series about two sisters who open a restaurant. You should definitely check it out. Anyway, that's enough about me. What have you been up to?"
}
},
{
"t": "Khách hàng khó tính",
"lv": "B1+",
"sub": "Bình tĩnh xử lý khi khách không vui",
"l": [
{
"t": "Lắng nghe và xin lỗi",
"can": "xoa dịu khách đang bực và hỏi rõ chuyện gì đã xảy ra",
"p": [
[
"I'm really sorry about that.",
"Tôi thật sự xin lỗi về chuyện đó."
],
[
"I completely understand your frustration.",
"Tôi hoàn toàn hiểu sự bực bội của anh chị."
],
[
"Could you walk me through what happened?",
"Anh chị kể lại từng bước chuyện đã xảy ra giúp tôi được không?"
],
[
"Let me make sure I've got this right.",
"Để tôi xác nhận lại xem mình hiểu đúng chưa."
],
[
"Thank you for bringing this to our attention.",
"Cảm ơn anh chị đã báo cho chúng tôi."
]
],
"d": [
[
"I ordered this last week, and it arrived broken!",
"Tôi đặt món này tuần trước, vậy mà nhận về thì nó bị vỡ!"
],
[
"I'm really sorry about that. Could you walk me through what happened?",
"Tôi thật sự xin lỗi về chuyện đó. Anh kể lại từng bước giúp tôi được không?"
],
[
"I opened the box, and the screen was cracked. I need it for work tomorrow.",
"Tôi mở hộp ra thì màn hình đã nứt. Mai tôi cần nó để làm việc."
],
[
"I completely understand your frustration. So the box was fine, but the screen was cracked?",
"Tôi hoàn toàn hiểu sự bực bội của anh. Vậy là hộp còn nguyên, nhưng màn hình bị nứt đúng không ạ?"
],
[
"Yes, exactly. The box looked perfect.",
"Đúng vậy. Cái hộp nhìn vẫn nguyên vẹn."
],
[
"Got it. Thank you for bringing this to our attention. I'll take care of it right away.",
"Tôi hiểu rồi. Cảm ơn anh đã báo cho chúng tôi. Tôi xử lý ngay đây."
]
],
"s": "I'm really sorry about ___. Could you tell me more about ___?",
"o": [
"the delay, your order",
"the mistake, the bill",
"the damage, the package"
],
"tip": "Xin lỗi trước, hỏi sau. Nhắc lại vấn đề bằng lời của mình cho khách thấy bạn đang nghe, rồi mới nói tới cách giải quyết.",
"m": "Nhớ lại một lần bạn hoặc người khác phàn nàn. Tập đáp lại bằng 3 câu: xin lỗi, hỏi rõ, nhắc lại vấn đề."
},
{
"t": "Giải thích lý do",
"can": "giải thích sự cố rõ ràng mà không đổ lỗi",
"p": [
[
"It looks like there was a mix-up with your order.",
"Có vẻ đơn hàng của anh chị đã bị nhầm."
],
[
"We're a bit behind schedule because of the storm.",
"Chúng tôi bị trễ một chút vì cơn bão."
],
[
"That shouldn't have happened.",
"Đáng lẽ chuyện đó không nên xảy ra."
],
[
"I'll look into it and get back to you by noon.",
"Tôi sẽ kiểm tra và báo lại anh chị trước buổi trưa."
],
[
"I should have let you know sooner.",
"Đáng lẽ tôi phải báo anh chị sớm hơn."
]
],
"d": [
[
"Hello. My delivery was supposed to come on Monday. What's going on?",
"Xin chào. Hàng của tôi đáng lẽ tới hôm thứ Hai. Có chuyện gì vậy?"
],
[
"I'm sorry. We're a bit behind schedule because of the storm.",
"Tôi xin lỗi. Chúng tôi bị trễ một chút vì cơn bão."
],
[
"Then why did nobody call me?",
"Vậy sao không ai gọi cho tôi?"
],
[
"You're right. That shouldn't have happened. I should have let you know sooner.",
"Anh nói đúng. Đáng lẽ chuyện đó không nên xảy ra. Tôi phải báo anh sớm hơn mới đúng."
],
[
"OK. So when will it actually get here?",
"Được rồi. Vậy thật sự thì khi nào hàng tới?"
],
[
"Let me check with the driver. I'll look into it and get back to you by noon.",
"Để tôi hỏi tài xế. Tôi sẽ kiểm tra và báo lại anh trước buổi trưa."
]
],
"s": "We're running late because of ___. I'll get back to you by ___.",
"o": [
"heavy traffic, five o'clock",
"a system problem, noon",
"a staff shortage, tomorrow morning"
],
"tip": "\"Should have\" cộng động từ dạng ba dùng để nhận lỗi về việc đã qua: \"I should have called.\" Khi nói nhanh, nghe giống \"should've\".",
"m": "Nghĩ tới một lần bạn trễ hẹn hoặc trễ việc. Nói 3 câu: lý do, nhận lỗi, và mốc thời gian cụ thể."
},
{
"t": "Đưa ra cách giải quyết",
"can": "đề nghị vài lựa chọn và chốt cách làm với khách",
"p": [
[
"Here's what I can do for you.",
"Đây là điều tôi có thể làm cho anh chị."
],
[
"Would you rather have a refund or a replacement?",
"Anh chị muốn được hoàn tiền hay đổi cái khác?"
],
[
"We'll cover the shipping, of course.",
"Tất nhiên phí vận chuyển chúng tôi chịu."
],
[
"Would that work for you?",
"Như vậy có ổn với anh chị không?"
],
[
"As a small apology, here's ten percent off your next order.",
"Thay lời xin lỗi, xin tặng anh chị giảm mười phần trăm cho đơn sau."
]
],
"d": [
[
"So, what are you going to do about it?",
"Vậy anh chị định giải quyết thế nào?"
],
[
"Here's what I can do for you. Would you rather have a refund or a replacement?",
"Đây là điều tôi có thể làm cho chị. Chị muốn được hoàn tiền hay đổi cái khác?"
],
[
"A replacement, I guess. But I'm not paying for shipping again.",
"Chắc là đổi cái khác. Nhưng tôi không trả phí vận chuyển lần nữa đâu."
],
[
"We'll cover the shipping, of course. It'll be there by Thursday. Would that work for you?",
"Tất nhiên phí vận chuyển chúng tôi chịu. Thứ Năm hàng sẽ tới. Như vậy có ổn với chị không?"
],
[
"Thursday is fine. Thank you.",
"Thứ Năm được. Cảm ơn."
],
[
"Thank you for your patience. As a small apology, here's ten percent off your next order.",
"Cảm ơn chị đã kiên nhẫn. Thay lời xin lỗi, xin tặng chị giảm mười phần trăm cho đơn sau."
]
],
"s": "Would you rather ___ or ___?",
"o": [
"get a refund, get a new one",
"come back later, wait here",
"pay by card, pay in cash"
],
"tip": "Đưa hai lựa chọn thay vì hỏi \"What do you want?\". Khách thấy mình được quyết định, còn bạn vẫn giữ được phạm vi mình làm được.",
"m": "Tập đưa hai lựa chọn bằng \"Would you rather... or...?\" cho 3 tình huống: đổi hàng, đổi giờ hẹn, đổi món."
},
{
"t": "Từ chối mà vẫn lịch sự",
"can": "nói không với yêu cầu quá mức mà không làm khách phật lòng",
"p": [
[
"I'm afraid that's not something I can do.",
"E là việc đó tôi không làm được."
],
[
"I wish I could, but it's against our policy.",
"Tôi cũng muốn lắm, nhưng quy định không cho phép."
],
[
"What I can do is offer you store credit.",
"Điều tôi làm được là gửi anh chị phiếu mua hàng."
],
[
"Let me check with my manager.",
"Để tôi hỏi lại quản lý."
],
[
"I appreciate your understanding.",
"Cảm ơn anh chị đã thông cảm."
]
],
"d": [
[
"I bought this three months ago, and I'd like all my money back.",
"Tôi mua cái này ba tháng trước, và tôi muốn lấy lại toàn bộ tiền."
],
[
"I wish I could, but it's against our policy. We only give refunds within thirty days.",
"Tôi cũng muốn lắm, nhưng quy định không cho phép. Chúng tôi chỉ hoàn tiền trong vòng ba mươi ngày."
],
[
"That's ridiculous. I'm a regular customer here!",
"Thật vô lý. Tôi là khách quen ở đây mà!"
],
[
"I know, and we really value that. What I can do is offer you store credit.",
"Tôi biết, và chúng tôi rất quý điều đó. Điều tôi làm được là gửi anh chị phiếu mua hàng."
],
[
"Hmm. For the full price?",
"Hừm. Đúng bằng giá gốc chứ?"
],
[
"Let me check with my manager. I'll be right back. I appreciate your understanding.",
"Để tôi hỏi lại quản lý. Tôi quay lại ngay. Cảm ơn anh đã thông cảm."
]
],
"s": "I'm afraid I can't ___, but what I can do is ___.",
"o": [
"change the price, throw in a free bag",
"open early, save you a table",
"cancel it, change the date"
],
"tip": "Công thức nói không: \"I'm afraid I can't..., but what I can do is...\". Luôn kèm một điều bạn làm được, câu từ chối sẽ nhẹ hẳn.",
"m": "Hôm nay, khi phải từ chối ai một việc, thử kèm ngay một lựa chọn khác. Nói thầm câu đó bằng tiếng Anh."
}
],
"ch": {
"s": "Khách gọi tới vì nhận nhầm hàng và đang rất bực. Bạn là người trực điện thoại.",
"c": [
"Xin lỗi và cho thấy bạn hiểu",
"Hỏi hoặc nhắc lại vấn đề",
"Giải thích ngắn gọn",
"Đưa ra hai lựa chọn",
"Cảm ơn khách"
],
"a": "I'm really sorry about that, and I completely understand your frustration. Let me make sure I've got this right. You ordered a blue jacket, but you got a red one, right? It looks like there was a mix-up with your order. Here's what I can do for you. Would you rather have a refund or a replacement? We'll cover the shipping, of course. Thank you for your patience."
}
},
{
"t": "Thuyết trình",
"lv": "B2",
"sub": "Mở đầu tự tin, nói mạch lạc, trả lời được câu hỏi khó",
"l": [
{
"t": "Mở đầu cuốn hút",
"can": "mở đầu bài nói và cho người nghe biết sẽ nghe gì",
"p": [
[
"Thanks for making the time today.",
"Cảm ơn mọi người đã dành thời gian hôm nay."
],
[
"Let me start with a quick question.",
"Tôi xin bắt đầu bằng một câu hỏi nhanh."
],
[
"I'll keep this short, about ten minutes.",
"Tôi sẽ nói ngắn thôi, khoảng mười phút."
],
[
"I'll walk you through three main points.",
"Tôi sẽ đi qua ba ý chính với mọi người."
],
[
"Feel free to jump in with questions.",
"Mọi người cứ thoải mái ngắt lời để hỏi."
]
],
"d": [
[
"OK, everyone's here. The floor is yours.",
"Rồi, mọi người đủ cả. Mời bạn bắt đầu."
],
[
"Thanks for making the time today. Let me start with a quick question. How many emails did you get this morning?",
"Cảm ơn mọi người đã dành thời gian hôm nay. Tôi xin bắt đầu bằng một câu hỏi nhanh. Sáng nay bạn nhận bao nhiêu email?"
],
[
"Ha! At least forty, and I haven't opened half of them.",
"Ha! Ít nhất bốn mươi, mà tôi còn chưa mở một nửa."
],
[
"Exactly. That's the problem I want to talk about. I'll walk you through three main points.",
"Chính xác. Đó là vấn đề tôi muốn nói tới. Tôi sẽ đi qua ba ý chính với mọi người."
],
[
"Sounds good. How long will it take?",
"Nghe hay đó. Mất bao lâu vậy?"
],
[
"I'll keep this short, about ten minutes. Feel free to jump in with questions.",
"Tôi sẽ nói ngắn thôi, khoảng mười phút. Mọi người cứ thoải mái ngắt lời để hỏi."
]
],
"s": "Today I'd like to talk about ___. It matters because ___.",
"o": [
"our new app, it saves everyone time",
"food waste, it costs us money",
"online safety, it affects all of us"
],
"tip": "Đừng mở đầu bằng \"My English is not good\". Một câu hỏi hoặc một con số bất ngờ kéo sự chú ý về phía bạn nhanh hơn nhiều.",
"m": "Chọn một chủ đề bạn biết rõ. Ghi âm 30 giây mở đầu: cảm ơn, một câu hỏi, và ba ý sẽ nói."
},
{
"t": "Nói về số liệu",
"can": "mô tả con số tăng giảm và nói nó có nghĩa gì",
"p": [
[
"As you can see, sales went up by twenty percent.",
"Như mọi người thấy, doanh số tăng hai mươi phần trăm."
],
[
"The number has more than doubled since March.",
"Con số đã tăng hơn gấp đôi kể từ tháng Ba."
],
[
"There was a slight drop in June.",
"Tháng Sáu có giảm nhẹ."
],
[
"What this tells us is that people want faster service.",
"Điều này cho thấy mọi người muốn được phục vụ nhanh hơn."
],
[
"Roughly one in three customers came back.",
"Khoảng một phần ba khách hàng đã quay lại."
]
],
"d": [
[
"So, how did we do this year?",
"Vậy năm nay chúng ta làm ăn thế nào?"
],
[
"Really well. As you can see, sales went up by twenty percent.",
"Rất tốt. Như mọi người thấy, doanh số tăng hai mươi phần trăm."
],
[
"Nice! But what happened here, in the summer?",
"Hay quá! Nhưng chuyện gì xảy ra ở đây, vào mùa hè?"
],
[
"Good eye. There was a slight drop in June, when we changed our website.",
"Bạn tinh thật. Tháng Sáu có giảm nhẹ, lúc chúng ta đổi trang web."
],
[
"I see. And are people coming back to buy again?",
"Tôi hiểu rồi. Thế khách có quay lại mua nữa không?"
],
[
"Yes. Roughly one in three customers came back. What this tells us is that people like the new site.",
"Có. Khoảng một phần ba khách hàng đã quay lại. Điều này cho thấy mọi người thích trang mới."
]
],
"s": "___ went up by ___ this year.",
"o": [
"Our sales, ten percent",
"My rent, half a million dong",
"The number of students, a third"
],
"tip": "\"Go up by 20%\" là tăng thêm 20%, còn \"go up to 20%\" là tăng tới mức 20%. Nói xong con số, thêm \"What this tells us is...\" để giải thích ý nghĩa.",
"m": "Mở điện thoại xem thời gian dùng màn hình tuần này. Nói 3 câu tiếng Anh về con số đó: tăng hay giảm, bao nhiêu, vì sao."
},
{
"t": "Chuyển ý và nhấn mạnh",
"can": "dẫn người nghe từ ý này sang ý khác mà không bị lạc",
"p": [
[
"That brings me to my next point.",
"Điều đó dẫn tôi tới ý tiếp theo."
],
[
"Let's take a closer look at the cost.",
"Chúng ta hãy nhìn kỹ hơn vào chi phí."
],
[
"Here's the key thing to remember.",
"Đây là điều quan trọng cần nhớ."
],
[
"To give you an example, we saved two hours a day.",
"Ví dụ cụ thể, chúng tôi tiết kiệm được hai giờ mỗi ngày."
],
[
"In other words, small changes add up.",
"Nói cách khác, nhiều thay đổi nhỏ cộng lại thành lớn."
]
],
"d": [
[
"I like the idea, but does it really save time?",
"Tôi thích ý tưởng này, nhưng nó có thật sự tiết kiệm thời gian không?"
],
[
"It does. To give you an example, we saved two hours a day.",
"Có. Ví dụ cụ thể, chúng tôi tiết kiệm được hai giờ mỗi ngày."
],
[
"Two hours? That's a lot. But it must be expensive.",
"Hai giờ? Nhiều đó. Nhưng chắc là tốn kém lắm."
],
[
"That brings me to my next point. Let's take a closer look at the cost.",
"Điều đó dẫn tôi tới ý tiếp theo. Chúng ta hãy nhìn kỹ hơn vào chi phí."
],
[
"OK. So what's the bottom line?",
"Được. Vậy tóm lại là sao?"
],
[
"Here's the key thing to remember. It pays for itself in six months.",
"Đây là điều quan trọng cần nhớ. Sau sáu tháng là hòa vốn."
]
],
"s": "Here's the key thing to remember: ___. To give you an example, ___.",
"o": [
"practice beats talent, I spoke ten minutes a day",
"small habits matter, I stopped using my phone at night",
"planning saves money, we booked two months early"
],
"tip": "Trước ý quan trọng, dừng hẳn một nhịp rồi mới nói. Người nghe sẽ tự ngẩng lên. Im lặng hai giây không hề dài như bạn tưởng.",
"m": "Nói một phút về một thói quen tốt. Phải dùng được ít nhất hai câu chuyển ý trong bài."
},
{
"t": "Trả lời câu hỏi khó",
"can": "giữ bình tĩnh khi bị hỏi bất ngờ và kết thúc gọn gàng",
"p": [
[
"That's a fair question.",
"Câu hỏi đó rất hợp lý."
],
[
"I don't have the exact figure on me.",
"Tôi không có con số chính xác ngay lúc này."
],
[
"Can I get back to you on that?",
"Tôi trả lời bạn sau về việc này được không?"
],
[
"If I understood you correctly, you're asking about safety.",
"Nếu tôi hiểu đúng thì bạn đang hỏi về độ an toàn."
],
[
"To sum up, it's faster, cheaper and easier.",
"Tóm lại, nó nhanh hơn, rẻ hơn và dễ hơn."
]
],
"d": [
[
"What if something goes wrong with the system?",
"Nếu hệ thống gặp trục trặc thì sao?"
],
[
"That's a fair question. If I understood you correctly, you're asking about safety.",
"Câu hỏi đó rất hợp lý. Nếu tôi hiểu đúng thì bạn đang hỏi về độ an toàn."
],
[
"Yes. How often has it failed so far?",
"Đúng vậy. Tới giờ nó bị lỗi bao nhiêu lần rồi?"
],
[
"I don't have the exact figure on me. Can I get back to you on that?",
"Tôi không có con số chính xác ngay lúc này. Tôi trả lời bạn sau được không?"
],
[
"Sure, an email is fine. Anything else to add?",
"Được, gửi email là được. Bạn còn gì muốn nói thêm không?"
],
[
"Just this. To sum up, it's faster, cheaper and easier. Thank you all for listening.",
"Chỉ một điều thôi. Tóm lại, nó nhanh hơn, rẻ hơn và dễ hơn. Cảm ơn mọi người đã lắng nghe."
]
],
"s": "If I understood you correctly, you're asking ___.",
"o": [
"how much it costs",
"who will be in charge",
"when we can start"
],
"tip": "Nhắc lại câu hỏi trước khi trả lời. Bạn có thêm vài giây để nghĩ, cả phòng nghe rõ câu hỏi, và bạn chắc là mình hiểu đúng.",
"m": "Nhờ một người hỏi bạn 3 câu bất kỳ về công việc hoặc việc học. Câu nào cũng nhắc lại rồi mới trả lời."
}
],
"ch": {
"s": "Bạn có 60 giây thuyết trình với cả nhóm về một ý tưởng giúp tiết kiệm thời gian.",
"c": [
"Mở đầu bằng một câu hỏi",
"Nói rõ ý tưởng của bạn",
"Đưa một con số hoặc ví dụ",
"Nhấn mạnh điều cần nhớ",
"Tóm lại và mời đặt câu hỏi"
],
"a": "Thanks for making the time today. Let me start with a quick question. How many hours do you spend in meetings every week? For our team, it's about ten. My idea is simple. Let's stand up during short meetings. To give you an example, another team tried it, and their meetings went down from an hour to twenty minutes. Here's the key thing to remember: small changes add up. To sum up, it's free, it's easy, and we can start tomorrow. Any questions?"
}
},
{
"t": "Họp và thương lượng",
"lv": "B2",
"sub": "Bảo vệ ý mình, nhường đúng chỗ, chốt cho rõ",
"l": [
{
"t": "Chen vào và giữ lượt nói",
"can": "góp ý trong cuộc họp mà không bị lấn lời",
"p": [
[
"Can I jump in here for a second?",
"Cho tôi chen vào một chút được không?"
],
[
"Sorry, just let me finish my point.",
"Xin lỗi, cho tôi nói hết ý đã."
],
[
"Going back to what Linh said earlier...",
"Quay lại điều Linh nói lúc nãy..."
],
[
"I'd like to hear what you think, Omar.",
"Tôi muốn nghe ý kiến của bạn, Omar."
],
[
"Let's not get sidetracked.",
"Chúng ta đừng đi lạc đề."
]
],
"d": [
[
"So we all agree. We launch in May, and then we can talk about the office party.",
"Vậy là mọi người đồng ý. Tháng Năm mình ra mắt, rồi bàn chuyện tiệc công ty."
],
[
"Can I jump in here for a second? I think May is too early.",
"Cho tôi chen vào một chút được không? Tôi nghĩ tháng Năm sớm quá."
],
[
"But we already told the client that...",
"Nhưng mình đã nói với khách là..."
],
[
"Sorry, just let me finish my point. We still have two weeks of testing left.",
"Xin lỗi, cho tôi nói hết ý đã. Chúng ta còn hai tuần kiểm thử nữa."
],
[
"Hmm, fair enough. And about the party, I was thinking of a boat trip...",
"Ừm, cũng đúng. Còn về bữa tiệc, tôi đang nghĩ tới chuyến đi thuyền..."
],
[
"That sounds fun, but let's not get sidetracked. I'd like to hear what you think about June.",
"Nghe vui đó, nhưng chúng ta đừng đi lạc đề. Tôi muốn nghe bạn nghĩ gì về tháng Sáu."
]
],
"s": "Can I jump in here? I think ___ because ___.",
"o": [
"we need more time, testing isn't finished",
"we should wait, the price may drop",
"it's a good plan, it's simple"
],
"tip": "Muốn chen vào, hãy nói \"Can I jump in here?\" ngay khi người kia lấy hơi. Đợi có khoảng lặng thật sự thì thường không bao giờ tới lượt.",
"m": "Xem một đoạn phỏng vấn hoặc tranh luận 5 phút. Đếm xem người ta chen vào bằng câu nào, rồi nhại lại 3 câu."
},
{
"t": "Phản đối khéo léo",
"can": "nêu lo ngại và không đồng ý mà vẫn giữ hòa khí",
"p": [
[
"I see where you're coming from.",
"Tôi hiểu vì sao bạn nghĩ vậy."
],
[
"I'm not entirely convinced it would work.",
"Tôi chưa hoàn toàn tin là nó sẽ hiệu quả."
],
[
"My main concern is the budget.",
"Điều tôi lo nhất là ngân sách."
],
[
"Have you considered starting small?",
"Bạn đã nghĩ tới việc làm thử quy mô nhỏ trước chưa?"
],
[
"That could work, as long as we stay on budget.",
"Vậy cũng được, miễn là không vượt ngân sách."
]
],
"d": [
[
"I think we should move everything online next month. All of it.",
"Tôi nghĩ tháng tới mình nên chuyển hết lên mạng. Tất cả luôn."
],
[
"I see where you're coming from, but I'm not entirely convinced it would work.",
"Tôi hiểu vì sao bạn nghĩ vậy, nhưng tôi chưa hoàn toàn tin là nó sẽ hiệu quả."
],
[
"Why not? Everybody else is doing it.",
"Sao lại không? Ai cũng đang làm vậy mà."
],
[
"My main concern is the budget. Have you considered starting small?",
"Điều tôi lo nhất là ngân sách. Bạn đã nghĩ tới việc làm thử quy mô nhỏ trước chưa?"
],
[
"You mean, try it with just one team first?",
"Ý bạn là thử với một nhóm trước thôi hả?"
],
[
"Exactly. That could work, as long as we stay on budget.",
"Đúng vậy. Vậy cũng được, miễn là không vượt ngân sách."
]
],
"s": "I see your point, but my main concern is ___.",
"o": [
"the cost",
"how long it will take",
"what our customers will think"
],
"tip": "Người bản xứ hay làm nhẹ lời phản đối: \"not entirely convinced\" thay cho \"I don't believe it\". Ý vẫn rõ mà người nghe không mất mặt.",
"m": "Nghĩ tới một ý kiến bạn không đồng ý gần đây. Nói lại sự phản đối bằng 3 bước: ghi nhận, lo ngại, đề nghị khác."
},
{
"t": "Thương lượng giá và điều kiện",
"can": "trả giá, nhường một chút và đổi lại được điều mình cần",
"p": [
[
"Is there any room to move on the price?",
"Giá này còn thương lượng được không?"
],
[
"That's a little more than we had in mind.",
"Mức đó hơi cao hơn chúng tôi dự tính."
],
[
"What if we ordered a larger quantity?",
"Nếu chúng tôi đặt số lượng lớn hơn thì sao?"
],
[
"Could you meet us halfway?",
"Mỗi bên nhường một nửa được không?"
],
[
"I think we can live with that.",
"Tôi nghĩ mức đó chúng tôi chấp nhận được."
]
],
"d": [
[
"So, for a hundred chairs, the price is five thousand dollars.",
"Vậy một trăm cái ghế, giá là năm nghìn đô."
],
[
"Hmm. That's a little more than we had in mind. Is there any room to move on the price?",
"Hừm. Mức đó hơi cao hơn chúng tôi dự tính. Giá này còn thương lượng được không?"
],
[
"Not much, I'm afraid. These are our best chairs.",
"E là không nhiều. Đây là loại ghế tốt nhất của chúng tôi."
],
[
"I understand. What if we ordered a larger quantity? Say, a hundred and fifty?",
"Tôi hiểu. Nếu chúng tôi đặt số lượng lớn hơn thì sao? Chẳng hạn một trăm năm mươi cái?"
],
[
"In that case, I could give you ten percent off.",
"Nếu vậy thì tôi giảm cho anh chị mười phần trăm."
],
[
"Ten percent, with free delivery? Then I think we can live with that.",
"Mười phần trăm, kèm giao hàng miễn phí? Vậy thì tôi nghĩ chúng tôi chấp nhận được."
]
],
"s": "If we ___, could you ___?",
"o": [
"pay today, lower the price",
"sign for a year, include the internet",
"order two, throw in free delivery"
],
"tip": "Đừng nhường mà không đổi lại gì. Mẫu câu \"If we..., could you...?\" luôn gắn điều bạn cho với điều bạn muốn nhận.",
"m": "Lần tới đi chợ hoặc thuê đồ, thử trả giá theo kiểu \"Nếu tôi lấy hai cái thì...\". Về nhà nói lại bằng tiếng Anh."
},
{
"t": "Chốt việc và người làm",
"can": "tóm tắt thỏa thuận và giao việc rõ ràng",
"p": [
[
"Let's go over what we've agreed on.",
"Chúng ta điểm lại những gì đã thống nhất nhé."
],
[
"Who's going to take the lead on this?",
"Ai sẽ phụ trách chính việc này?"
],
[
"I'll follow up with an email this afternoon.",
"Chiều nay tôi sẽ gửi email tóm tắt lại."
],
[
"Can we set a deadline for the first draft?",
"Mình đặt hạn cho bản nháp đầu tiên được không?"
],
[
"Are we all on the same page?",
"Mọi người đều hiểu giống nhau rồi chứ?"
]
],
"d": [
[
"Great meeting. I think we're almost done here.",
"Họp tốt lắm. Tôi nghĩ mình gần xong rồi."
],
[
"Before we go, let's go over what we've agreed on. Who's going to take the lead on this?",
"Trước khi về, chúng ta điểm lại những gì đã thống nhất nhé. Ai sẽ phụ trách chính việc này?"
],
[
"I can do that. I'll need some help with the design, though.",
"Tôi làm được. Nhưng tôi cần người giúp phần thiết kế."
],
[
"I'll help you with that. Can we set a deadline for the first draft?",
"Tôi sẽ giúp phần đó. Mình đặt hạn cho bản nháp đầu tiên được không?"
],
[
"How about next Friday?",
"Thứ Sáu tuần sau thì sao?"
],
[
"Perfect. I'll follow up with an email this afternoon, so we're all on the same page.",
"Tuyệt. Chiều nay tôi sẽ gửi email tóm tắt lại để mọi người hiểu giống nhau."
]
],
"s": "I'll take care of ___, and I'll have it ready by ___.",
"o": [
"the slides, Monday morning",
"the budget, the end of the week",
"the invitations, tomorrow night"
],
"tip": "Việc không có tên người và ngày thì thường không ai làm. Trước khi rời cuộc họp, hỏi đủ ba thứ: ai, việc gì, khi nào.",
"m": "Sau lần làm việc nhóm hoặc họp gần nhất, viết 3 câu tiếng Anh tóm tắt: đã thống nhất gì, ai làm, hạn khi nào."
}
],
"ch": {
"s": "Nhóm bạn muốn làm một việc quá gấp. Bạn phải thuyết phục họ dời hạn lại hai tuần.",
"c": [
"Xin chen vào lịch sự",
"Ghi nhận ý của họ",
"Nêu lo ngại chính",
"Đề nghị một cách đổi lại",
"Chốt ai làm gì, khi nào"
],
"a": "Can I jump in here for a second? I see where you're coming from, and I know the client is waiting. But my main concern is quality. We still have a lot of testing to do. What if we showed them a short demo this Friday, and moved the launch back two weeks? That way, they see progress, and we get it right. If that works for everyone, I'll take care of the demo, and I'll follow up with an email this afternoon. Are we all on the same page?"
}
},
{
"t": "Trò chuyện sâu, tự nhiên",
"lv": "B2",
"sub": "Vượt qua câu xã giao để nói chuyện thật sự",
"l": [
{
"t": "Làm quen trong hội thảo",
"can": "bắt chuyện chuyên nghiệp và để lại ấn tượng",
"p": [
[
"What brings you here today?",
"Điều gì đưa bạn tới đây hôm nay?"
],
[
"I've been in this field for about five years.",
"Tôi làm trong ngành này khoảng năm năm rồi."
],
[
"I'd love to pick your brain about that.",
"Tôi rất muốn hỏi thêm kinh nghiệm của bạn về chuyện đó."
],
[
"What's the most challenging part of your job?",
"Phần khó nhất trong công việc của bạn là gì?"
],
[
"We should definitely keep in touch.",
"Mình nhất định phải giữ liên lạc nhé."
]
],
"d": [
[
"Hi there. Great talk, wasn't it?",
"Chào bạn. Bài nói hay quá nhỉ?"
],
[
"It really was. I'm Linh. So, what brings you here today?",
"Hay thật. Mình là Linh. Điều gì đưa bạn tới đây hôm nay?"
],
[
"I run a small travel company, and I'm looking for new ideas.",
"Mình điều hành một công ty du lịch nhỏ, và đang tìm ý tưởng mới."
],
[
"Oh, interesting! What's the most challenging part of your job?",
"Ồ, thú vị quá! Phần khó nhất trong công việc của bạn là gì?"
],
[
"Honestly? Finding good guides who speak English well.",
"Nói thật hả? Là tìm hướng dẫn viên giỏi, nói tiếng Anh tốt."
],
[
"I might know someone. We should definitely keep in touch. Do you have a card?",
"Có thể mình biết một người. Mình nhất định phải giữ liên lạc nhé. Bạn có danh thiếp không?"
]
],
"s": "I've been in ___ for ___, and I'm here to ___.",
"o": [
"marketing, three years, meet new people",
"education, ten years, learn about technology",
"sales, six months, get some advice"
],
"tip": "Hỏi \"What's the most challenging part of your job?\" hay hơn \"What do you do?\" vì người ta phải kể chuyện, không chỉ đọc chức danh.",
"m": "Soạn và tập nói lời giới thiệu 20 giây: bạn làm gì, bao lâu, và đang quan tâm điều gì."
},
{
"t": "Nói ý kiến nhiều chiều",
"can": "nói một ý kiến có cả mặt được và chưa được",
"p": [
[
"I'm in two minds about it.",
"Chuyện này tôi đang phân vân hai đường."
],
[
"On the one hand, it saves a lot of time.",
"Một mặt, nó tiết kiệm rất nhiều thời gian."
],
[
"It really depends on how you use it.",
"Còn tùy bạn dùng nó thế nào."
],
[
"I used to think so, but I've changed my mind.",
"Hồi trước tôi cũng nghĩ vậy, nhưng giờ tôi đổi ý rồi."
],
[
"That's one way of looking at it.",
"Đó cũng là một cách nhìn."
]
],
"d": [
[
"Do you think working from home is a good thing?",
"Bạn có nghĩ làm việc ở nhà là điều tốt không?"
],
[
"I'm in two minds about it. On the one hand, it saves a lot of time.",
"Chuyện này mình đang phân vân hai đường. Một mặt, nó tiết kiệm rất nhiều thời gian."
],
[
"But people get lonely, don't they?",
"Nhưng người ta sẽ thấy cô đơn, đúng không?"
],
[
"Some do. It really depends on how you use it. I meet friends for lunch on those days.",
"Có người như vậy. Còn tùy bạn dùng nó thế nào. Những ngày đó mình hẹn bạn bè ăn trưa."
],
[
"Personally, I think everyone works harder in the office.",
"Riêng mình thì nghĩ ai ở văn phòng cũng làm chăm hơn."
],
[
"That's one way of looking at it. I used to think so, but I've changed my mind.",
"Đó cũng là một cách nhìn. Hồi trước mình cũng nghĩ vậy, nhưng giờ mình đổi ý rồi."
]
],
"s": "On the one hand, ___. On the other hand, ___.",
"o": [
"city life is exciting, it's expensive",
"social media keeps us close, it takes up our time",
"living alone is quiet, it can get lonely"
],
"tip": "\"That's one way of looking at it\" là cách rất lịch sự để nói bạn không đồng ý. Nếu nghe câu này, đừng vội nghĩ họ khen ý của bạn.",
"m": "Chọn một chuyện nhiều người tranh cãi, như học thêm hay nuôi thú cưng. Nói một phút, có đủ hai mặt rồi chốt ý bạn."
},
{
"t": "Giả định và tiếc nuối",
"can": "nói về điều đã có thể khác đi",
"p": [
[
"If I had known, I would have come earlier.",
"Nếu biết trước thì tôi đã tới sớm hơn."
],
[
"I wish I had started sooner.",
"Ước gì tôi bắt đầu sớm hơn."
],
[
"Looking back, it was the right decision.",
"Nhìn lại thì đó là quyết định đúng."
],
[
"What would you have done in my place?",
"Nếu là tôi thì bạn đã làm gì?"
],
[
"It turned out to be a blessing in disguise.",
"Hóa ra trong cái rủi lại có cái may."
]
],
"d": [
[
"Do you have any regrets about leaving your old job?",
"Bạn có tiếc gì khi nghỉ công việc cũ không?"
],
[
"Not really. Looking back, it was the right decision. I just wish I had started sooner.",
"Không hẳn. Nhìn lại thì đó là quyết định đúng. Mình chỉ ước đã bắt đầu sớm hơn."
],
[
"Was it hard at the beginning?",
"Lúc đầu có khó không?"
],
[
"Very. I lost my first big client. But it turned out to be a blessing in disguise.",
"Khó lắm. Mình mất khách lớn đầu tiên. Nhưng hóa ra trong cái rủi lại có cái may."
],
[
"Really? How come?",
"Thật hả? Sao vậy?"
],
[
"It pushed me to learn new skills. What would you have done in my place?",
"Chuyện đó buộc mình học kỹ năng mới. Nếu là mình thì bạn đã làm gì?"
]
],
"s": "If I had ___, I would have ___.",
"o": [
"studied harder, passed the test",
"left earlier, caught the train",
"known about it, told you"
],
"tip": "Khi nói nhanh, \"would have\" nghe như \"would've\" hoặc \"woulda\". Tập nói liền một hơi: \"I would've come earlier.\"",
"m": "Nghĩ tới một quyết định cũ của bạn. Nói 3 câu: đã làm gì, nếu làm khác thì sao, và bây giờ bạn thấy thế nào."
},
{
"t": "Gỡ hiểu lầm",
"can": "nói lại cho đúng ý khi bị hiểu sai",
"p": [
[
"That's not quite what I meant.",
"Ý tôi không hẳn là vậy."
],
[
"Let me put it another way.",
"Để tôi nói theo cách khác."
],
[
"I didn't mean to sound rude.",
"Tôi không cố ý nói nghe khó chịu như vậy."
],
[
"No offense taken.",
"Tôi không để bụng đâu."
],
[
"I'm glad we cleared that up.",
"May là mình đã nói rõ được với nhau."
]
],
"d": [
[
"So you think my cooking is terrible?",
"Vậy là bạn thấy mình nấu ăn dở lắm hả?"
],
[
"No, that's not quite what I meant! Let me put it another way. It was just a little spicy for me.",
"Không, ý mình không hẳn là vậy! Để mình nói theo cách khác. Chỉ là món đó hơi cay với mình."
],
[
"Oh! When you said \"interesting\", I thought you hated it.",
"Ồ! Lúc bạn nói \"thú vị\", mình tưởng bạn ghét món đó."
],
[
"I'm so sorry. I didn't mean to sound rude. I actually had two bowls!",
"Mình xin lỗi. Mình không cố ý nói nghe khó chịu như vậy. Thật ra mình ăn tới hai bát mà!"
],
[
"Ha! That's true. No offense taken.",
"Ha! Đúng thật. Mình không để bụng đâu."
],
[
"I'm glad we cleared that up. Can you teach me how to make it?",
"May là mình đã nói rõ được với nhau. Bạn dạy mình nấu món đó được không?"
]
],
"s": "I didn't mean ___. What I meant was ___.",
"o": [
"it was bad, it was different",
"you were wrong, I wasn't sure",
"right now, sometime this week"
],
"tip": "Khi người bản xứ nói món ăn hay ý tưởng của bạn \"interesting\" với giọng ngập ngừng, có thể họ đang chê khéo. Khen thật thì họ thường nói cụ thể hơn.",
"m": "Nhớ lại một lần bạn bị hiểu lầm. Tập giải thích lại trong 20 giây, bắt đầu bằng \"That's not quite what I meant.\""
}
],
"ch": {
"s": "Ở một buổi hội thảo, có người hỏi bạn: \"Is there a decision that changed your life?\"",
"c": [
"Nói quyết định đó là gì",
"Kể vì sao lúc đó bạn phân vân",
"Nói nếu không làm vậy thì sao",
"Nói bạn học được gì",
"Hỏi lại người kia"
],
"a": "That's a great question. For me, it was moving to a new city for work. At the time, I was in two minds about it. On the one hand, it was a great job. On the other hand, I didn't know anyone there. The first few months were really hard. But looking back, it was the right decision. If I had stayed at home, I would never have met my best friends. It taught me that being uncomfortable is part of growing. How about you? What would you have done in my place?"
}
}
];
const RESCUE=[
{
"t": "Khi nghe không kịp",
"p": [
[
"Sorry, could you say that again?",
"Xin lỗi, bạn nói lại được không?"
],
[
"Could you speak a little more slowly, please?",
"Bạn nói chậm lại một chút được không?"
],
[
"What does that mean?",
"Cái đó nghĩa là gì?"
],
[
"Could you write it down for me?",
"Bạn viết ra giúp mình được không?"
],
[
"Do you mean the red one?",
"Ý bạn là cái màu đỏ hả?"
],
[
"I didn't quite get that.",
"Mình chưa hiểu lắm."
]
]
},
{
"t": "Khi cần thời gian nghĩ",
"p": [
[
"Let me think for a second.",
"Để mình nghĩ một chút."
],
[
"That's a good question.",
"Câu hỏi hay đó."
],
[
"How should I put it?",
"Nói sao nhỉ?"
],
[
"Well, it's hard to explain, but let me try.",
"Hơi khó giải thích, để mình thử nhé."
]
]
},
{
"t": "Khi quên từ",
"p": [
[
"I forgot the word, but it's like a small bag.",
"Mình quên từ đó rồi, nó giống một cái túi nhỏ."
],
[
"How do you say this in English?",
"Cái này tiếng Anh nói thế nào?"
],
[
"You know, the thing you use to cut paper.",
"Cái đồ dùng để cắt giấy ấy."
],
[
"Did I say that right?",
"Mình nói vậy đúng chưa?"
]
]
},
{
"t": "Khi cần giúp gấp",
"p": [
[
"Excuse me, can you help me?",
"Xin lỗi, bạn giúp tôi được không?"
],
[
"I'm lost. Can you show me on the map?",
"Tôi bị lạc. Bạn chỉ trên bản đồ giúp tôi được không?"
],
[
"I need a doctor.",
"Tôi cần gặp bác sĩ."
],
[
"Please call the police.",
"Làm ơn gọi cảnh sát."
],
[
"Someone stole my bag.",
"Có người lấy trộm túi của tôi."
],
[
"Is there anyone who speaks Vietnamese?",
"Ở đây có ai nói tiếng Việt không?"
]
]
},
{
"t": "Khi muốn nối tiếp câu chuyện",
"p": [
[
"Really? Tell me more.",
"Thật hả? Kể thêm đi."
],
[
"What was that like?",
"Lúc đó thế nào?"
],
[
"How did you get into that?",
"Sao bạn bắt đầu thích việc đó?"
],
[
"That reminds me of something.",
"Chuyện đó làm mình nhớ ra một chuyện."
]
]
}
];
