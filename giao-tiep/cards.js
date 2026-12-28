/* Thẻ từ vựng, 20 từ mỗi chủ đề. Mỗi dòng: từ|phiên âm Mỹ|nghĩa|câu ví dụ|nghĩa câu|mã tranh trong img/. Giọng đọc: audio/f<chủ đề>.json, w = từ, e = câu ví dụ */
const CARDS=[`stranger|ˈstreɪndʒər|người lạ|I'm shy with strangers.|Mình hay ngại với người lạ.|1f464
nickname|ˈnɪkneɪm|biệt danh, tên thân mật|My nickname is Bi.|Tên ở nhà của mình là Bi.|1f3f7
hometown|ˈhoʊmtaʊn|quê, nơi lớn lên|What's your hometown like?|Quê bạn thế nào?|1f3e1
neighbor|ˈneɪbər|hàng xóm|She's my next-door neighbor.|Cô ấy là hàng xóm sát nhà mình.|1f3d8
colleague|ˈkɑːliːɡ|đồng nghiệp|He's a colleague from work.|Anh ấy là đồng nghiệp của mình.|1f9d1-200d-1f4bc
classmate|ˈklæsmeɪt|bạn cùng lớp|We were classmates in high school.|Bọn mình là bạn cùng lớp cấp ba.|1f392
introduce|ˌɪntrəˈduːs|giới thiệu|Let me introduce my friend Nam.|Để mình giới thiệu bạn mình, Nam.|1f44b
job|dʒɑːb|công việc, nghề|Do you like your job?|Bạn có thích công việc của mình không?|1f4bc
company|ˈkʌmpəni|công ty|I work for a small company.|Mình làm cho một công ty nhỏ.|1f3e2
major|ˈmeɪdʒər|chuyên ngành ở đại học|My major is accounting.|Chuyên ngành của mình là kế toán.|1f4da
graduate|ˈɡrædʒueɪt|tốt nghiệp|I graduate next summer.|Mùa hè tới mình tốt nghiệp.|1f393
hobby|ˈhɑːbi|sở thích|My favorite hobby is cooking.|Sở thích mình mê nhất là nấu ăn.|1f3a8
free time|ˌfriː ˈtaɪm|thời gian rảnh|I read a lot in my free time.|Lúc rảnh mình đọc sách nhiều.|1f6cb
weekend|ˈwiːkend|cuối tuần|How was your weekend?|Cuối tuần của bạn thế nào?|1f4c5
friendly|ˈfrendli|thân thiện|Everyone here is so friendly.|Mọi người ở đây rất thân thiện.|1f60a
shy|ʃaɪ|nhút nhát, ngại|I was really shy as a kid.|Hồi nhỏ mình rất nhút nhát.|1fae3
outgoing|aʊtˈɡoʊɪŋ|cởi mở, thích giao tiếp|My sister is more outgoing than me.|Chị mình cởi mở hơn mình.|1f973
in common|ɪn ˈkɑːmən|điểm chung|We have a lot in common.|Bọn mình có nhiều điểm chung.|1f91d
keep in touch|ˌkiːp ɪn ˈtʌtʃ|giữ liên lạc|Let's keep in touch!|Giữ liên lạc nhé!|1f4f1
grow up|ˌɡroʊ ˈʌp|lớn lên|I grew up in Hue.|Mình lớn lên ở Huế.|1f331`,`menu|ˈmenjuː|thực đơn|Could we see the menu, please?|Cho chúng tôi xem thực đơn nhé?|1f4d6
order|ˈɔːrdər|gọi món|Are you ready to order?|Anh chị gọi món chưa ạ?|1f6ce
appetizer|ˈæpɪtaɪzər|món khai vị|Let's share an appetizer.|Mình gọi chung một món khai vị đi.|1f95f
main course|ˌmeɪn ˈkɔːrs|món chính|What would you like for your main course?|Anh chị dùng món chính gì ạ?|1f37d
dessert|dɪˈzɜːrt|món tráng miệng|I always have room for dessert.|Mình lúc nào cũng còn bụng cho món tráng miệng.|1f370
beverage|ˈbevərɪdʒ|đồ uống|Beverages are on the last page.|Đồ uống ở trang cuối.|1f964
spicy|ˈspaɪsi|cay|Is this soup very spicy?|Món canh này có cay lắm không?|1f336
salty|ˈsɔːlti|mặn|The soup is a bit salty.|Canh hơi mặn.|1f9c2
sour|saʊər|chua|This mango is really sour.|Quả xoài này chua lắm.|1f34b
crispy|ˈkrɪspi|giòn|I love crispy spring rolls.|Mình mê nem rán giòn.|1f364
tender|ˈtendər|mềm, không dai|The beef is so tender.|Thịt bò mềm quá.|1f969
grilled|ɡrɪld|nướng trên lửa|I'll have the grilled fish.|Cho tôi món cá nướng.|1f356
steamed|stiːmd|hấp|I'd like some steamed rice.|Cho tôi cơm trắng.|1f35a
vegetarian|ˌvedʒɪˈteriən|ăn chay, người ăn chay|Do you have any vegetarian dishes?|Quán có món chay nào không?|1f957
seafood|ˈsiːfuːd|hải sản|I can't eat seafood.|Tôi không ăn được hải sản.|1f990
allergy|ˈælərdʒi|chứng dị ứng|I have a nut allergy.|Tôi bị dị ứng các loại hạt.|1f95c
reservation|ˌrezərˈveɪʃən|việc đặt chỗ trước|I made a reservation for seven.|Tôi đã đặt bàn lúc bảy giờ.|1f4c5
bill|bɪl|hóa đơn tính tiền|Could we have the bill, please?|Cho chúng tôi tính tiền nhé.|1f9fe
tip|tɪp|tiền boa|Is the tip included?|Đã gồm tiền boa chưa ạ?|1fa99
leftovers|ˈleftoʊvərz|đồ ăn còn thừa|Can I take the leftovers home?|Tôi mang phần còn lại về được không?|1f961`,`price|praɪs|giá|The price is on the label.|Giá ghi trên nhãn.|1f3f7
discount|ˈdɪskaʊnt|sự giảm giá|Is there a discount for students?|Có giảm giá cho sinh viên không?|1f4b8
on sale|ˌɔːn ˈseɪl|đang giảm giá|These shoes are on sale.|Đôi giày này đang giảm giá.|1f4e2
bargain|ˈbɑːrɡɪn|món hời|Fifty thousand? What a bargain!|Năm mươi nghìn á? Hời quá!|1f911
receipt|rɪˈsiːt|biên lai, hóa đơn mua hàng|Would you like your receipt?|Anh chị lấy hóa đơn không ạ?|1f9fe
refund|ˈriːfʌnd|tiền hoàn lại|Can I get a full refund?|Tôi được hoàn lại toàn bộ tiền chứ?|1f4b5
exchange|ɪksˈtʃeɪndʒ|đổi hàng|I'd like to exchange this shirt.|Tôi muốn đổi chiếc áo này.|1f501
size|saɪz|cỡ|What size do you wear?|Bạn mặc cỡ nào?|1f4cf
fitting room|ˈfɪtɪŋ ruːm|phòng thử đồ|The fitting room is over there.|Phòng thử đồ ở đằng kia.|1f6aa
try on|ˌtraɪ ˈɔːn|mặc thử|Can I try on these jeans?|Tôi thử chiếc quần bò này được không?|1f455
tight|taɪt|chật|These shoes are too tight.|Đôi giày này chật quá.|1f623
loose|luːs|rộng|It's a little loose around the waist.|Phần eo hơi rộng.|1f456
comfortable|ˈkʌmftəbəl|thoải mái, dễ chịu|These sneakers are really comfortable.|Đôi giày thể thao này rất êm.|1f45f
cheap|tʃiːp|rẻ|Is there anything cheaper?|Có cái nào rẻ hơn không?|1fa99
brand|brænd|thương hiệu|Which brand do you prefer?|Bạn thích thương hiệu nào hơn?|2b50
quality|ˈkwɑːləti|chất lượng|The quality is really good.|Chất lượng rất tốt.|1f48e
cash|kæʃ|tiền mặt|Can I pay in cash?|Tôi trả tiền mặt được không?|1f4b0
cashier|kæˈʃɪr|nhân viên thu ngân|Please pay the cashier.|Anh chị vui lòng trả tiền ở quầy thu ngân.|1f6d2
out of stock|ˌaʊt əv ˈstɑːk|hết hàng|Sorry, it's out of stock.|Xin lỗi, mẫu này hết hàng rồi.|1f4ed
warranty|ˈwɔːrənti|bảo hành|Does it come with a warranty?|Cái này có bảo hành không?|1f6e1`,`address|əˈdres|địa chỉ|Here's the address.|Địa chỉ đây ạ.|1f4cd
direction|dɪˈrekʃən|hướng, phương hướng|Am I going in the right direction?|Tôi đang đi đúng hướng chứ?|1f9ed
corner|ˈkɔːrnər|góc đường|The bank is on the corner.|Ngân hàng ở góc đường.|1f3ea
intersection|ˌɪntərˈsekʃən|ngã tư, giao lộ|Turn right at the intersection.|Tới ngã tư thì rẽ phải.|1f5fa
crosswalk|ˈkrɔːswɔːk|vạch sang đường|Use the crosswalk, please.|Bạn đi ở vạch sang đường nhé.|1f6b8
traffic light|ˈtræfɪk laɪt|đèn giao thông|Stop at the traffic light.|Dừng ở chỗ đèn giao thông.|1f6a6
sidewalk|ˈsaɪdwɔːk|vỉa hè|The sidewalk is really narrow.|Vỉa hè hẹp lắm.|1f6b6
bus stop|ˈbʌs stɑːp|trạm xe buýt|Where's the nearest bus stop?|Trạm xe buýt gần nhất ở đâu?|1f68f
platform|ˈplætfɔːrm|sân ga|The train leaves from platform four.|Tàu chạy từ sân ga số bốn.|1f689
fare|fer|tiền vé xe, tiền cước|How much is the bus fare?|Vé xe buýt bao nhiêu tiền?|1f3ab
passenger|ˈpæsɪndʒər|hành khách|The bus was full of passengers.|Xe buýt chật kín hành khách.|1f4ba
transfer|trænsˈfɜːr|chuyển tuyến|You need to transfer at Central Station.|Bạn cần chuyển tuyến ở ga Trung tâm.|1f687
get off|ɡet ˈɔːf|xuống xe|I get off at the next stop.|Tôi xuống ở trạm tới.|1f68c
pick up|ˌpɪk ˈʌp|đón|Can you pick me up at six?|Sáu giờ bạn đón mình được không?|1f697
drop off|ˌdrɑːp ˈɔːf|thả xuống, cho xuống|Please drop me off at the gate.|Cho tôi xuống ở cổng nhé.|1f695
rush hour|ˈrʌʃ aʊər|giờ cao điểm|Avoid the center during rush hour.|Tránh khu trung tâm vào giờ cao điểm.|23f0
traffic jam|ˈtræfɪk dʒæm|tắc đường|We were in a traffic jam for an hour.|Bọn mình bị tắc đường cả tiếng.|1f6a5
shortcut|ˈʃɔːrtkʌt|đường tắt|I know a shortcut.|Mình biết một đường tắt.|26a1
nearby|nɪrˈbaɪ|gần đây|Is there an ATM nearby?|Gần đây có cây ATM không?|1f4cc
helmet|ˈhelmɪt|mũ bảo hiểm|Don't forget your helmet.|Đừng quên mũ bảo hiểm.|1f3cd`,`rent|rent|tiền thuê nhà|The rent is due on the first.|Tiền nhà phải trả vào ngày mùng một.|1f4b5
deposit|dɪˈpɑːzɪt|tiền cọc|How much is the deposit?|Tiền cọc bao nhiêu?|1f510
landlord|ˈlændlɔːrd|chủ nhà cho thuê|My landlord is very kind.|Chủ nhà của mình rất tốt.|1f511
tenant|ˈtenənt|người thuê nhà|The last tenant left in May.|Người thuê trước dọn đi hồi tháng Năm.|1f9cd
contract|ˈkɑːntrækt|hợp đồng|Please read the contract carefully.|Bạn đọc kỹ hợp đồng nhé.|1f4dd
utilities|juːˈtɪlɪtiz|điện, nước và các phí tương tự|Are utilities included?|Đã gồm điện nước chưa?|1f4a1
furnished|ˈfɜːrnɪʃt|có sẵn nội thất|Is the room furnished?|Phòng có sẵn nội thất không?|1f6cb
roommate|ˈruːmeɪt|bạn cùng phòng|My roommate is really tidy.|Bạn cùng phòng của mình rất gọn gàng.|1f6cf
move in|ˌmuːv ˈɪn|dọn vào ở|When can I move in?|Khi nào tôi dọn vào được?|1f4e6
upstairs|ʌpˈsterz|tầng trên|My room is upstairs.|Phòng mình ở tầng trên.|1fa9c
balcony|ˈbælkəni|ban công|I grow herbs on the balcony.|Mình trồng rau thơm ở ban công.|1fab4
sink|sɪŋk|bồn rửa|The sink is blocked.|Bồn rửa bị tắc.|1f6b0
leak|liːk|chỗ rò nước|There's a leak in the bathroom.|Phòng tắm có chỗ rò nước.|1f4a7
broken|ˈbroʊkən|bị hỏng|The washing machine is broken.|Máy giặt bị hỏng.|1f494
fix|fɪks|sửa|Can you fix the light?|Bạn sửa cái đèn được không?|1f527
plumber|ˈplʌmər|thợ sửa ống nước|We need to call a plumber.|Mình phải gọi thợ sửa ống nước.|1faa0
noisy|ˈnɔɪzi|ồn ào|The street is noisy at night.|Buổi tối đường rất ồn.|1f4e2
chores|tʃɔːrz|việc nhà|We share the chores.|Bọn mình chia nhau việc nhà.|1f9f9
laundry|ˈlɔːndri|đồ giặt|I do my laundry on Sundays.|Chủ nhật mình giặt đồ.|1f9fa
trash|træʃ|rác|Could you take out the trash?|Bạn đi đổ rác giúp mình nhé?|1f5d1`,`headache|ˈhedeɪk|đau đầu|I have a terrible headache.|Mình đau đầu kinh khủng.|1f915
fever|ˈfiːvər|sốt|He has a high fever.|Bé sốt cao.|1f321
cough|kɔːf|ho, cơn ho|I've had a cough all week.|Mình ho cả tuần nay.|1f637
runny nose|ˌrʌni ˈnoʊz|sổ mũi|I have a runny nose.|Mình bị sổ mũi.|1f927
stomachache|ˈstʌməkeɪk|đau bụng|She has a stomachache.|Cô ấy bị đau bụng.|1f616
toothache|ˈtuːθeɪk|đau răng|This toothache is killing me.|Cơn đau răng này khổ quá.|1f9b7
dizzy|ˈdɪzi|chóng mặt|I feel dizzy when I stand up.|Mình đứng lên là chóng mặt.|1f635-200d-1f4ab
swollen|ˈswoʊlən|bị sưng|My ankle is swollen.|Mắt cá chân mình bị sưng.|1f9b5
injury|ˈɪndʒəri|chấn thương|It's not a serious injury.|Chấn thương không nặng đâu.|1fa7c
symptom|ˈsɪmptəm|triệu chứng|What are your symptoms?|Bạn có những triệu chứng gì?|1fa7a
medicine|ˈmedɪsən|thuốc|Take this medicine after meals.|Uống thuốc này sau bữa ăn.|1f48a
prescription|prɪˈskrɪpʃən|đơn thuốc|You need a prescription for this.|Thuốc này cần có đơn.|1f4dd
pharmacy|ˈfɑːrməsi|nhà thuốc|Is there a pharmacy near here?|Gần đây có nhà thuốc không?|1f3e5
painkiller|ˈpeɪŋkɪlər|thuốc giảm đau|I took a painkiller an hour ago.|Mình uống thuốc giảm đau một tiếng trước.|1f489
appointment|əˈpɔɪntmənt|cuộc hẹn|I have an appointment at ten.|Tôi có hẹn lúc mười giờ.|1f4c5
emergency|ɪˈmɜːrdʒənsi|trường hợp khẩn cấp|Call me in an emergency.|Có việc khẩn cấp thì gọi mình.|1f691
bandage|ˈbændɪdʒ|băng gạc|I need a bandage for my finger.|Tôi cần băng ngón tay.|1fa79
rest|rest|nghỉ ngơi|You should rest for a few days.|Bạn nên nghỉ ngơi vài ngày.|1f6cf
recover|rɪˈkʌvər|hồi phục|It took me a week to recover.|Mình mất một tuần mới khỏe lại.|1f4aa
healthy|ˈhelθi|khỏe mạnh|I'm trying to eat healthy food.|Mình đang cố ăn đồ lành mạnh.|1f34e`,`message|ˈmesɪdʒ|tin nhắn, lời nhắn|Did you get my message?|Bạn nhận được tin nhắn của mình chưa?|1f4ac
voicemail|ˈvɔɪsmeɪl|hộp thư thoại|Please leave a voicemail.|Bạn để lại lời nhắn thoại nhé.|1f4fc
hold on|ˌhoʊld ˈɔːn|giữ máy, chờ chút|Hold on a second, please.|Chờ một chút nhé.|270b
hang up|ˌhæŋ ˈʌp|cúp máy|Please don't hang up.|Xin đừng cúp máy.|1f4f4
call back|ˌkɔːl ˈbæk|gọi lại|Can you call back after lunch?|Sau giờ trưa bạn gọi lại được không?|1f4de
signal|ˈsɪɡnəl|sóng điện thoại|The signal is weak in here.|Trong này sóng yếu.|1f4f6
battery|ˈbætəri|pin|My battery is almost dead.|Điện thoại mình sắp hết pin.|1f50b
available|əˈveɪləbəl|rảnh; còn trống|Are you available on Friday?|Thứ Sáu bạn rảnh không?|1f7e2
schedule|ˈskedʒuːl|lịch, lịch trình|Let me check my schedule.|Để tôi xem lại lịch.|1f4c5
reschedule|rɪˈskedʒuːl|dời lịch|Can we reschedule the meeting?|Mình dời lịch họp được không?|1f504
cancel|ˈkænsəl|hủy|I need to cancel my booking.|Tôi cần hủy đặt chỗ.|274c
confirm|kənˈfɜːrm|xác nhận|I'm calling to confirm my appointment.|Tôi gọi để xác nhận lịch hẹn.|2705
form|fɔːrm|mẫu đơn, tờ khai|Please fill out this form.|Vui lòng điền vào mẫu này.|1f4cb
signature|ˈsɪɡnɪtʃər|chữ ký|We need your signature here.|Chúng tôi cần chữ ký của bạn ở đây.|270d
ID card|ˌaɪ ˈdiː kɑːrd|thẻ căn cước|Can I see your ID card?|Cho tôi xem thẻ căn cước nhé?|1faaa
bank account|ˈbæŋk əkaʊnt|tài khoản ngân hàng|I opened a bank account online.|Mình mở tài khoản ngân hàng trên mạng.|1f3e6
fee|fiː|khoản phí|Is there a transfer fee?|Có phí chuyển khoản không?|1f4b8
package|ˈpækɪdʒ|bưu kiện, gói hàng|I'm waiting for a package.|Mình đang đợi một gói hàng.|1f4e6
delivery|dɪˈlɪvəri|việc giao hàng|Delivery takes two days.|Giao hàng mất hai ngày.|1f69a
customer service|ˌkʌstəmər ˈsɜːrvɪs|chăm sóc khách hàng|I called customer service twice.|Tôi đã gọi chăm sóc khách hàng hai lần.|1f3a7`,`passport|ˈpæspɔːrt|hộ chiếu|May I see your passport?|Cho tôi xem hộ chiếu nhé?|1f6c2
luggage|ˈlʌɡɪdʒ|hành lý|My luggage is over the limit.|Hành lý của tôi quá cân.|1f9f3
carry-on|ˈkæri ɑːn|hành lý xách tay|Is this small enough for a carry-on?|Cái này đủ nhỏ để xách tay không?|1f392
boarding pass|ˈbɔːrdɪŋ pæs|thẻ lên máy bay|Here's your boarding pass.|Thẻ lên máy bay của bạn đây.|1f3ab
departure|dɪˈpɑːrtʃər|giờ đi, sự khởi hành|Departure is at nine fifteen.|Giờ khởi hành là chín giờ mười lăm.|1f6eb
arrival|əˈraɪvəl|sự đến nơi|Please call me on arrival.|Tới nơi thì gọi cho mình nhé.|1f6ec
delayed|dɪˈleɪd|bị hoãn, bị trễ|Our flight is delayed by two hours.|Chuyến bay bị trễ hai tiếng.|23f3
customs|ˈkʌstəmz|hải quan|It took an hour to get through customs.|Mất một tiếng mới qua được hải quan.|1f6c3
aisle seat|ˈaɪl siːt|ghế cạnh lối đi|I'd prefer an aisle seat.|Tôi thích ghế cạnh lối đi hơn.|1f4ba
currency|ˈkɜːrənsi|tiền tệ|Where can I exchange currency?|Đổi tiền ở đâu nhỉ?|1f4b1
double room|ˌdʌbəl ˈruːm|phòng đôi|I booked a double room.|Tôi đã đặt phòng đôi.|1f6cf
check out|ˌtʃek ˈaʊt|trả phòng|We check out at noon.|Mười hai giờ trưa bọn mình trả phòng.|1f6aa
front desk|ˌfrʌnt ˈdesk|quầy lễ tân|Ask at the front desk.|Bạn hỏi ở quầy lễ tân nhé.|1f6ce
tourist|ˈtʊrɪst|khách du lịch|This place is full of tourists.|Chỗ này đông khách du lịch.|1f4f8
sightseeing|ˈsaɪtsiːɪŋ|việc đi tham quan|Let's go sightseeing tomorrow.|Mai mình đi tham quan đi.|1f3db
guided tour|ˌɡaɪdɪd ˈtʊr|chuyến tham quan có hướng dẫn|Is there a guided tour?|Có chuyến tham quan có hướng dẫn không?|1f6a9
souvenir|ˌsuːvəˈnɪr|quà lưu niệm|I bought some souvenirs for my family.|Mình mua ít quà lưu niệm cho gia đình.|1f381
view|vjuː|cảnh nhìn ra|The view from here is amazing.|Cảnh nhìn từ đây đẹp tuyệt.|1f3de
local food|ˌloʊkəl ˈfuːd|món ăn địa phương|I want to try the local food.|Mình muốn thử món địa phương.|1f35c
lost and found|ˌlɔːst ən ˈfaʊnd|quầy đồ thất lạc|Where's the lost and found?|Quầy đồ thất lạc ở đâu ạ?|1f50d`,`interview|ˈɪntərvjuː|buổi phỏng vấn|I have a job interview tomorrow.|Mai mình có buổi phỏng vấn xin việc.|1f3a4
resume|ˈrezəmeɪ|sơ yếu lý lịch, CV|Please send us your resume.|Bạn gửi CV cho chúng tôi nhé.|1f4c4
experience|ɪkˈspɪriəns|kinh nghiệm|I have two years of experience.|Tôi có hai năm kinh nghiệm.|1f3c6
skill|skɪl|kỹ năng|Teamwork is an important skill.|Làm việc nhóm là một kỹ năng quan trọng.|1f6e0
strength|streŋθ|điểm mạnh|What's your biggest strength?|Điểm mạnh lớn nhất của bạn là gì?|1f4aa
salary|ˈsæləri|lương|The salary is better than I expected.|Lương tốt hơn mình nghĩ.|1f4b0
full-time|ˌfʊl ˈtaɪm|toàn thời gian|She's looking for a full-time job.|Cô ấy đang tìm việc toàn thời gian.|1f570
intern|ˈɪntɜːrn|thực tập sinh|I started here as an intern.|Tôi vào đây từ vị trí thực tập sinh.|1f9d1-200d-1f393
manager|ˈmænɪdʒər|quản lý|I'll ask my manager.|Tôi sẽ hỏi quản lý.|1f9d1-200d-1f4bc
department|dɪˈpɑːrtmənt|phòng ban|Which department do you work in?|Bạn làm ở phòng ban nào?|1f3e2
training|ˈtreɪnɪŋ|khóa đào tạo|New staff get two weeks of training.|Nhân viên mới được đào tạo hai tuần.|1f9d1-200d-1f3eb
task|tæsk|nhiệm vụ, đầu việc|I have three tasks to finish today.|Hôm nay tôi có ba việc phải xong.|1f4cc
deadline|ˈdedlaɪn|hạn chót|The deadline is this Friday.|Hạn chót là thứ Sáu này.|23f0
report|rɪˈpɔːrt|báo cáo|I'll finish the report tonight.|Tối nay tôi sẽ làm xong báo cáo.|1f4ca
overtime|ˈoʊvərtaɪm|làm thêm giờ|I worked overtime last week.|Tuần trước tôi làm thêm giờ.|1f319
day off|ˌdeɪ ˈɔːf|ngày nghỉ|Can I take a day off on Monday?|Thứ Hai tôi xin nghỉ một ngày được không?|1f3d6
promotion|prəˈmoʊʃən|sự thăng chức|She got a promotion in June.|Cô ấy được thăng chức hồi tháng Sáu.|1f4c8
quit|kwɪt|nghỉ việc, bỏ|He quit his job last month.|Tháng trước anh ấy nghỉ việc.|1f44b
feedback|ˈfiːdbæk|lời góp ý|Thanks for your feedback.|Cảm ơn góp ý của bạn.|1f4ac
in charge of|ɪn ˈtʃɑːrdʒ əv|phụ trách|I'm in charge of the website.|Tôi phụ trách trang web.|1f4cb`,`hang out|ˌhæŋ ˈaʊt|đi chơi, tụ tập|We hang out every Friday.|Thứ Sáu nào bọn mình cũng tụ tập.|1f9cb
invite|ɪnˈvaɪt|mời|Thanks for inviting me.|Cảm ơn bạn đã mời mình.|1f48c
make it|ˈmeɪk ɪt|đến được, tham gia được|Sorry, I can't make it tonight.|Xin lỗi, tối nay mình không đến được.|1f3c3
excited|ɪkˈsaɪtɪd|háo hức|I'm so excited about the trip.|Mình háo hức về chuyến đi quá.|1f929
nervous|ˈnɜːrvəs|hồi hộp, lo|I get nervous before exams.|Trước kỳ thi mình hay hồi hộp.|1f62c
upset|ʌpˈset|buồn bực|Are you upset with me?|Bạn đang giận mình à?|1f622
stressed|strest|căng thẳng|I'm really stressed this week.|Tuần này mình căng thẳng lắm.|1f62b
embarrassed|ɪmˈbærəst|xấu hổ, ngượng|I was so embarrassed!|Lúc đó mình ngượng chín người!|1f633
disappointed|ˌdɪsəˈpɔɪntɪd|thất vọng|I'm a little disappointed.|Mình hơi thất vọng.|1f61e
proud|praʊd|tự hào|I'm so proud of you.|Mình rất tự hào về bạn.|1f60c
lonely|ˈloʊnli|cô đơn|I felt lonely when I first moved here.|Hồi mới chuyển tới đây mình thấy cô đơn.|1f97a
apologize|əˈpɑːlədʒaɪz|xin lỗi|I want to apologize for yesterday.|Mình muốn xin lỗi về chuyện hôm qua.|1f64f
forgive|fərˈɡɪv|tha thứ|Please forgive me.|Tha lỗi cho mình nhé.|1f54a
argue|ˈɑːrɡjuː|cãi nhau|We never argue about money.|Bọn mình không bao giờ cãi nhau chuyện tiền bạc.|1f620
trust|trʌst|tin tưởng|You can trust me.|Bạn tin mình được mà.|1f512
cheer up|ˌtʃɪr ˈʌp|vui lên|Cheer up! It's not that bad.|Vui lên đi! Không tệ thế đâu.|1f308
get along|ɡet əˈlɔːŋ|hòa hợp|I get along with my roommates.|Mình hợp với các bạn cùng phòng.|1faf6
compliment|ˈkɑːmplɪmənt|lời khen|Thanks for the compliment!|Cảm ơn lời khen nhé!|1f339
supportive|səˈpɔːrtɪv|luôn ủng hộ, hay giúp đỡ|My parents are very supportive.|Bố mẹ luôn ủng hộ mình.|1fac2
grateful|ˈɡreɪtfəl|biết ơn|I'm so grateful for your help.|Mình rất biết ơn sự giúp đỡ của bạn.|1f496`,`opinion|əˈpɪniən|ý kiến|In my opinion, it's too expensive.|Theo mình thì nó đắt quá.|1f4ad
reason|ˈriːzən|lý do|What's the main reason?|Lý do chính là gì?|2753
advantage|ədˈvæntɪdʒ|lợi thế, điểm lợi|One big advantage is the location.|Một điểm lợi lớn là vị trí.|1f44d
disadvantage|ˌdɪsədˈvæntɪdʒ|điểm bất lợi|The only disadvantage is the price.|Điểm bất lợi duy nhất là giá.|1f44e
disagree|ˌdɪsəˈɡriː|không đồng ý|I'm sorry, but I disagree.|Xin lỗi, nhưng mình không đồng ý.|274c
exactly|ɪɡˈzæktli|chính xác, đúng vậy|Exactly! That's what I think too.|Đúng vậy! Mình cũng nghĩ thế.|1f4af
fair|fer|công bằng, hợp lý|I don't think that's fair.|Mình thấy vậy không công bằng.|2696
prefer|prɪˈfɜːr|thích hơn|I prefer working at home.|Mình thích làm ở nhà hơn.|2764
convince|kənˈvɪns|thuyết phục|You've convinced me.|Bạn thuyết phục được mình rồi.|1f5e3
realistic|ˌriːəˈlɪstɪk|thực tế|We need a more realistic plan.|Mình cần một kế hoạch thực tế hơn.|1f9f1
complaint|kəmˈpleɪnt|lời phàn nàn|I'd like to make a complaint.|Tôi muốn phàn nàn một việc.|1f624
solution|səˈluːʃən|giải pháp|We'll find a solution together.|Mình sẽ cùng tìm giải pháp.|1f4a1
solve|sɑːlv|giải quyết|That doesn't solve the problem.|Cái đó không giải quyết được vấn đề.|1f9e9
advice|ədˈvaɪs|lời khuyên|Can I ask you for some advice?|Mình xin bạn lời khuyên được không?|1f989
suggest|səˈdʒest|gợi ý, đề nghị|What do you suggest?|Bạn gợi ý thế nào?|1f449
decision|dɪˈsɪʒən|quyết định|It was a hard decision.|Đó là một quyết định khó.|1f528
choice|tʃɔɪs|sự lựa chọn|You made the right choice.|Bạn đã chọn đúng.|1f500
situation|ˌsɪtʃuːˈeɪʃən|tình huống|It's a difficult situation.|Tình huống này khó thật.|1f326
avoid|əˈvɔɪd|tránh|I try to avoid spicy food at night.|Buổi tối mình cố tránh đồ cay.|1f6ab
worth it|ˈwɜːrθ ɪt|đáng công, đáng tiền|It was expensive, but worth it.|Đắt đấy, nhưng đáng.|1f48e`,`suddenly|ˈsʌdənli|đột nhiên|Suddenly, the lights went out.|Đột nhiên đèn tắt phụt.|26a1
eventually|ɪˈventʃuəli|cuối cùng, rốt cuộc|Eventually, we found the hotel.|Rốt cuộc bọn mình cũng tìm ra khách sạn.|1f3c1
luckily|ˈlʌkili|may mà|Luckily, nobody was hurt.|May mà không ai bị thương.|1f340
realize|ˈriːəlaɪz|nhận ra|I didn't realize it was so late.|Mình không nhận ra là đã muộn vậy.|1f4a1
remind|rɪˈmaɪnd|gợi nhớ, nhắc|This song reminds me of school.|Bài này làm mình nhớ thời đi học.|1f514
memory|ˈmeməri|kỷ niệm, trí nhớ|It's one of my best memories.|Đó là một trong những kỷ niệm đẹp nhất của mình.|1f5bc
childhood|ˈtʃaɪldhʊd|tuổi thơ|I had a happy childhood.|Mình có một tuổi thơ hạnh phúc.|1f9f8
dream|driːm|ước mơ|My dream is to open a café.|Ước mơ của mình là mở một quán cà phê.|1f4ad
goal|ɡoʊl|mục tiêu|I set a small goal every week.|Tuần nào mình cũng đặt một mục tiêu nhỏ.|1f3af
achieve|əˈtʃiːv|đạt được|She worked hard to achieve that.|Cô ấy đã cố gắng nhiều để đạt được điều đó.|1f3c5
save up|ˌseɪv ˈʌp|để dành tiền|I'm saving up for a laptop.|Mình đang để dành tiền mua máy tính.|1f437
abroad|əˈbrɔːd|ở nước ngoài|My brother lives abroad.|Anh mình sống ở nước ngoài.|1f30d
plot|plɑːt|cốt truyện|The plot was hard to follow.|Cốt truyện khó theo dõi quá.|1f4d6
character|ˈkærɪktər|nhân vật|Who's your favorite character?|Bạn thích nhân vật nào nhất?|1f3ad
ending|ˈendɪŋ|cái kết|I didn't expect that ending.|Mình không ngờ cái kết đó.|1f3ac
hilarious|hɪˈleriəs|cực kỳ buồn cười|That video was hilarious.|Video đó buồn cười kinh khủng.|1f602
boring|ˈbɔːrɪŋ|chán, tẻ nhạt|The first part is a bit boring.|Phần đầu hơi chán.|1f971
recommend|ˌrekəˈmend|giới thiệu, khuyên dùng|Can you recommend a good book?|Bạn giới thiệu cuốn sách hay nào đi?|1f44d
describe|dɪˈskraɪb|miêu tả|It's hard to describe.|Khó tả lắm.|1f58c
by the way|ˌbaɪ ðə ˈweɪ|nhân tiện, à này|By the way, how was your trip?|À này, chuyến đi của bạn thế nào?|1f449`,`apology|əˈpɑːlədʒi|lời xin lỗi|Please accept our apology.|Mong anh chị nhận lời xin lỗi của chúng tôi.|1f64f
frustrated|frʌˈstreɪtɪd|bực bội vì không như ý|I understand why you're frustrated.|Tôi hiểu vì sao anh chị bực bội.|1f624
patient|ˈpeɪʃənt|kiên nhẫn|Thank you for being so patient.|Cảm ơn anh chị đã rất kiên nhẫn.|1f9d8
inconvenience|ˌɪnkənˈviːniəns|sự bất tiện|We're sorry for the inconvenience.|Chúng tôi xin lỗi vì sự bất tiện này.|1f6a7
mix-up|ˈmɪks ʌp|sự nhầm lẫn|There was a mix-up with the names.|Đã có nhầm lẫn về tên.|1f500
damaged|ˈdæmɪdʒd|bị hư hại|The box arrived damaged.|Hộp hàng tới nơi thì bị hỏng.|1f4e6
missing|ˈmɪsɪŋ|bị thiếu, bị mất|One item is missing.|Thiếu mất một món.|1f50d
look into|lʊk ˈɪntuː|xem xét, tìm hiểu|I'll look into it right away.|Tôi sẽ xem xét ngay.|1f575
replacement|rɪˈpleɪsmənt|hàng thay thế|We'll send a replacement today.|Hôm nay chúng tôi sẽ gửi hàng thay thế.|1f504
compensation|ˌkɑːmpənˈseɪʃən|khoản đền bù|Are you offering any compensation?|Bên bạn có đền bù gì không?|1f4b5
store credit|ˈstɔːr kredɪt|tiền tích ở cửa hàng để mua lần sau|You can have store credit instead.|Anh chị có thể nhận tiền mua hàng lần sau thay thế.|1f39f
policy|ˈpɑːləsi|quy định, chính sách|Our return policy is thirty days.|Quy định đổi trả của chúng tôi là ba mươi ngày.|1f4dc
charge|tʃɑːrdʒ|tính phí|You charged me twice.|Bên bạn tính tiền tôi hai lần.|1f4b3
urgent|ˈɜːrdʒənt|gấp|Is this urgent?|Việc này có gấp không ạ?|1f6a8
resolve|rɪˈzɑːlv|giải quyết ổn thỏa|We want to resolve this quickly.|Chúng tôi muốn giải quyết việc này nhanh.|2705
responsible|rɪˈspɑːnsɪbəl|có trách nhiệm, chịu trách nhiệm|Who is responsible for this?|Ai chịu trách nhiệm việc này?|1fae1
misunderstanding|ˌmɪsʌndərˈstændɪŋ|sự hiểu lầm|I think there's a misunderstanding.|Tôi nghĩ có sự hiểu lầm.|1f615
satisfied|ˈsætɪsfaɪd|hài lòng|Are you satisfied with the service?|Anh chị có hài lòng với dịch vụ không?|1f60a
follow up|ˌfɑːloʊ ˈʌp|liên hệ lại để theo dõi|I'll follow up with you tomorrow.|Ngày mai tôi sẽ liên hệ lại với anh chị.|1f4de
calm down|ˌkɑːm ˈdaʊn|bình tĩnh lại|Give him a minute to calm down.|Cho anh ấy một phút để bình tĩnh lại.|1f60c`,`audience|ˈɔːdiəns|khán giả, người nghe|Look at your audience when you speak.|Hãy nhìn người nghe khi bạn nói.|1f465
topic|ˈtɑːpɪk|chủ đề|Today's topic is customer service.|Chủ đề hôm nay là chăm sóc khách hàng.|1f3f7
slide|slaɪd|trang trình chiếu|Next slide, please.|Chuyển trang tiếp theo giúp tôi.|1f5a5
outline|ˈaʊtlaɪn|dàn ý|Here's a quick outline of my talk.|Đây là dàn ý ngắn của bài nói.|1f4dd
chart|tʃɑːrt|biểu đồ|This chart shows our sales.|Biểu đồ này cho thấy doanh số của chúng tôi.|1f4ca
figure|ˈfɪɡjər|con số, số liệu|These figures are from last year.|Các số liệu này là của năm ngoái.|1f522
increase|ˈɪŋkriːs|sự tăng, tăng|There was a big increase in May.|Tháng Năm có mức tăng lớn.|1f4c8
decrease|ˈdiːkriːs|sự giảm, giảm|We saw a small decrease in costs.|Chi phí giảm nhẹ.|1f4c9
steady|ˈstedi|đều đặn, ổn định|Growth has been steady.|Mức tăng trưởng khá ổn định.|27a1
trend|trend|xu hướng|This trend started two years ago.|Xu hướng này bắt đầu từ hai năm trước.|1f30a
average|ˈævrɪdʒ|trung bình|The average order is ten dollars.|Đơn hàng trung bình là mười đô la.|1f9ee
highlight|ˈhaɪlaɪt|nhấn mạnh, làm nổi bật|I'd like to highlight two points.|Tôi muốn nhấn mạnh hai điểm.|1f58d
key point|ˌkiː ˈpɔɪnt|ý chính|The key point is quality.|Ý chính là chất lượng.|1f511
for instance|fər ˈɪnstəns|chẳng hạn|For instance, we could open earlier.|Chẳng hạn, mình có thể mở cửa sớm hơn.|1f449
compare|kəmˈper|so sánh|Let's compare the two options.|Hãy so sánh hai lựa chọn.|2696
benefit|ˈbenɪfɪt|lợi ích|The main benefit is speed.|Lợi ích chính là tốc độ.|1f381
summary|ˈsʌməri|phần tóm tắt|Let me end with a short summary.|Tôi xin kết thúc bằng phần tóm tắt ngắn.|1f4cb
handout|ˈhændaʊt|tài liệu phát tay|There's a handout on your desk.|Trên bàn bạn có tài liệu phát tay.|1f4c4
clarify|ˈklærɪfaɪ|làm rõ|Could you clarify that point?|Bạn làm rõ ý đó được không?|1f50d
run out of time|ˌrʌn aʊt əv ˈtaɪm|hết giờ|We're running out of time.|Chúng ta sắp hết giờ rồi.|231b`,`agenda|əˈdʒendə|nội dung cuộc họp|What's on the agenda today?|Hôm nay họp những nội dung gì?|1f4cb
budget|ˈbʌdʒɪt|ngân sách|It's over our budget.|Nó vượt ngân sách của chúng tôi.|1f4b0
offer|ˈɔːfər|lời đề nghị, mức chào giá|That's our final offer.|Đó là mức chào cuối cùng của chúng tôi.|1f932
negotiate|nɪˈɡoʊʃieɪt|thương lượng|Is the price open to negotiate?|Giá này có thương lượng được không?|1f4ac
agreement|əˈɡriːmənt|thỏa thuận|We reached an agreement.|Chúng tôi đã đạt được thỏa thuận.|1f91d
compromise|ˈkɑːmprəmaɪz|sự nhượng bộ của cả hai bên|Let's find a compromise.|Hãy tìm một phương án hai bên cùng chấp nhận.|2696
proposal|prəˈpoʊzəl|bản đề xuất|I'll send you the proposal tonight.|Tối nay tôi sẽ gửi bản đề xuất.|1f4c4
supplier|səˈplaɪər|nhà cung cấp|We're looking for a new supplier.|Chúng tôi đang tìm nhà cung cấp mới.|1f3ed
quantity|ˈkwɑːntəti|số lượng|What quantity do you need?|Bạn cần số lượng bao nhiêu?|1f522
bulk order|ˈbʌlk ɔːrdər|đơn hàng số lượng lớn|Do you give discounts on bulk orders?|Đặt số lượng lớn có được giảm giá không?|1f4e6
payment terms|ˈpeɪmənt tɜːrmz|điều khoản thanh toán|Let's discuss the payment terms.|Mình bàn về điều khoản thanh toán nhé.|1f4b3
flexible|ˈfleksɪbəl|linh hoạt|We can be flexible on dates.|Chúng tôi có thể linh hoạt về ngày.|1f938
concern|kənˈsɜːrn|điều lo ngại|I have one small concern.|Tôi có một điều hơi lo ngại.|1f61f
priority|praɪˈɔːrɪti|việc ưu tiên|Safety is our top priority.|An toàn là ưu tiên hàng đầu của chúng tôi.|1f947
approve|əˈpruːv|phê duyệt|My boss has to approve it.|Sếp tôi phải duyệt việc này.|2705
postpone|poʊstˈpoʊn|hoãn lại|Can we postpone the meeting?|Mình hoãn cuộc họp được không?|23f8
minutes|ˈmɪnɪts|biên bản cuộc họp|Who's taking the minutes?|Ai ghi biên bản cuộc họp?|1f4dd
vote|voʊt|bỏ phiếu, biểu quyết|Let's vote on it.|Mình biểu quyết đi.|1f5f3
deal|diːl|thỏa thuận, giao kèo|It's a deal!|Chốt vậy nhé!|1f91d
on the same page|ɑːn ðə ˌseɪm ˈpeɪdʒ|cùng hiểu như nhau|I want us all on the same page.|Tôi muốn mọi người cùng hiểu như nhau.|1f4d6`,`small talk|ˈsmɔːl tɔːk|chuyện xã giao|I'm not good at small talk.|Mình không giỏi nói chuyện xã giao.|2615
curious|ˈkjʊriəs|tò mò|I'm curious about your work.|Mình tò mò về công việc của bạn.|1f914
challenging|ˈtʃæləndʒɪŋ|khó nhưng thú vị|It's challenging, but I love it.|Việc này khó, nhưng mình rất thích.|1f9d7
point of view|ˌpɔɪnt əv ˈvjuː|góc nhìn|I like your point of view.|Mình thích góc nhìn của bạn.|1f440
hesitate|ˈhezɪteɪt|do dự|Don't hesitate to ask me.|Cứ hỏi mình, đừng ngại.|1f62c
assume|əˈsuːm|cho là, mặc định nghĩ|I assumed you knew.|Mình cứ nghĩ là bạn biết rồi.|1f4ad
regret|rɪˈɡret|hối tiếc|I don't regret my decision.|Mình không hối tiếc quyết định của mình.|1f614
opportunity|ˌɑːpərˈtuːnəti|cơ hội|It was a great opportunity.|Đó là một cơ hội tuyệt vời.|1f6aa
influence|ˈɪnfluːəns|ảnh hưởng|My teacher had a big influence on me.|Thầy cô ảnh hưởng nhiều tới mình.|1f9f2
awkward|ˈɔːkwərd|gượng gạo, khó xử|There was an awkward silence.|Có một khoảng im lặng gượng gạo.|1f605
sarcastic|sɑːrˈkæstɪk|mỉa mai|Sorry, I was being sarcastic.|Xin lỗi, lúc nãy mình nói mỉa thôi.|1f60f
sensitive|ˈsensətɪv|nhạy cảm|It's a sensitive topic.|Đó là một chủ đề nhạy cảm.|1f940
honest|ˈɑːnɪst|thành thật|To be honest, I'm not sure.|Thành thật mà nói, mình không chắc.|1f497
offend|əˈfend|làm mếch lòng|I didn't mean to offend you.|Mình không có ý làm bạn mếch lòng.|1f620
clear up|ˌklɪr ˈʌp|làm sáng tỏ, giải tỏa hiểu lầm|Let's clear up the confusion.|Mình làm rõ chỗ dễ nhầm này nhé.|1f324
overthink|ˌoʊvərˈθɪŋk|nghĩ quá nhiều|You're overthinking it.|Bạn nghĩ nhiều quá rồi.|1f300
work-life balance|ˌwɜːrk laɪf ˈbæləns|cân bằng công việc và cuộc sống|Work-life balance matters to me.|Cân bằng công việc và cuộc sống rất quan trọng với mình.|2696
values|ˈvæljuːz|giá trị sống|We share the same values.|Bọn mình có cùng giá trị sống.|1f9ed
eye-opening|ˈaɪ oʊpənɪŋ|mở mang tầm mắt|Living alone was eye-opening.|Sống một mình giúp mình mở mang nhiều điều.|1f92f
in the long run|ɪn ðə ˈlɔːŋ rʌn|về lâu dài|It'll save money in the long run.|Về lâu dài nó sẽ tiết kiệm tiền.|23f3`].map(t=>t.split("\n").map(l=>l.split("|")));
