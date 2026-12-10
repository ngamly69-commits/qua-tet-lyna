// WEB QUÀ TẾT. Sinh bằng cong-cu/dung-web.py từ du-lieu/. Dữ liệu Shopee xem 25/11–05/12/2026.
const SHOP={"ten": "Quà Tết Lyna", "bieuTuong": "🧧", "moTa": "Hàng Tết bán chạy chọn lọc trên Shopee: hộp quà, hạt, mứt, trà, yến, trang trí, bàn thờ, lì xì, áo dài.", "congTy": "Quà Tết chọn lọc trên Shopee", "zalo": "", "facebook": ""};
// Link tiếp thị Shopee Affiliate (Sub_id quatetlyna). Món chưa có link hoa hồng dùng link Shopee gốc.
const LINK_SHOPEE={
  GC11: 'https://shopee.vn/product/485892885/23807581573', // Set quà Tết saffron, mật ong, táo đỏ Kingdom Herb
  GC12: 'https://shopee.vn/product/485892885/23207532921', // Bộ quà Tết saffron mật ong Kingdom Herb
  GC14: 'https://shopee.vn/product/1006013227/48959554010', // Bộ ấm trà cao cấp biếu sếp, bố kèm hộp
  GC22: 'https://shopee.vn/product/615760073/25854757803', // Set quà hạt Nam Quốc Hưng Khởi TANU NUTS
  GC13: 'https://shopee.vn/product/1123109641/20095503511', // Bộ quà trà Shan Tuyết và trầm Hoàng Đan Tea hộp gỗ
  GC30: 'https://shopee.vn/product/1390980447/29416320968', // Hộp quà Tết 25 hũ yến Ngự Cung Yến 70ml
  GC17: 'https://shopee.vn/product/1444684522/46353955027', // Hộp quà Đại Đoàn Kết trà Shan Tuyết, mật ong rừng
  GC01: 'https://shopee.vn/product/822841106/44853047262', // Giỏ quà Tết 2027 mây tre đan cao cấp
  GC29: 'https://shopee.vn/product/1390980447/29966651282', // Hộp quà Tết 15 hũ yến Ngự Cung Yến 70ml
  GC24: 'https://shopee.vn/product/104828612/29163342470', // Sét quà Tết hộp cao cấp 1,25kg hạt
  GC31: 'https://shopee.vn/product/1101483246/25540328121', // Tổ yến tinh chế Yến Việt Tinh Hoa hộp quà 50–100g
  GC26: 'https://shopee.vn/product/627332328/56100579235', // 4 hộp quà Tết Phúc Phồn Vinh Phạm Nguyên
  GC15: 'https://shopee.vn/product/1060391691/24639610086', // Set trà đinh nõn Hoà Tâm Hương 630g
  GC16: 'https://shopee.vn/product/1060391691/29271121811', // Set trà nõn tôm Bảo Nguyên Hương 630g
  GC25: 'https://shopee.vn/product/1077035895/54352206802', // Hộp quà Tết hạt Ngọc Châu Cát Tường
  GC23: 'https://shopee.vn/product/615760073/25938896756', // Set quà hạt Hưng Khởi đỏ TANU NUTS
  GC21: 'https://shopee.vn/product/479359889/45950396851', // Set hạt điều KAZ Khởi Sắc
  GC20: 'https://shopee.vn/product/479359889/23112613390', // Set hạt điều KAZ Thịnh Vượng
  GC02: 'https://shopee.vn/product/22333619/7309923518', // Giỏ quà Tết mây tre hạt dinh dưỡng La'zen
  GC27: 'https://shopee.vn/product/1801214924/29946185557', // Thùng 4 hộp quà Tết Kinh Đô Lộc Phú Quý đỏ
  GC18: 'https://shopee.vn/product/1917346067/42984523311', // Hộp quà trà sen Tây Hồ 6 bông
  GC19: 'https://shopee.vn/product/1084201058/42380587119', // Hộp trà Shan Tuyết cổ thụ biếu sếp
  GC32: 'https://shopee.vn/product/361630689/25454445173', // Hộp quà hồng sâm KGC Jung Kwan Jang
  GC28: 'https://shopee.vn/product/76617217/53453977805', // Hộp quà Tết Diên Vị Ruufarm 6 món
  GC04: 'https://shopee.vn/product/333471827/46854831768', // Giỏ quà Tết cao cấp V091 kèm yến sào
  GC05: 'https://shopee.vn/product/333471827/49053815130', // Giỏ quà Tết cao cấp V031 kèm yến sào
  GC06: 'https://shopee.vn/product/333471827/50053973249', // Giỏ quà Tết cao cấp V041 kèm yến sào
  GC07: 'https://shopee.vn/product/333471827/45703993237', // Giỏ quà Tết cao cấp V001 kèm yến sào
  GC09: 'https://shopee.vn/product/212635002/8203513047', // Giỏ quà Tết bánh kẹo cao cấp
  HQ05: 'https://shopee.vn/product/627332328/11990137128', // Combo 3 hộp kẹo socola sữa Popit Phạm Nguyên
  HQ20: 'https://shopee.vn/product/644024496/22181143537', // Hộp quà saffron nhụy hoa nghệ tây Jahan 0,5g
  HQ15: 'https://shopee.vn/product/430972539/10665244303', // Kẹo Alpenliebe, Golia, Mentos nhiều vị
  HQ13: 'https://shopee.vn/product/1327045059/28520879334', // Bánh quy bơ Danisa hộp thiếc kèm túi xách
  HQ08: 'https://shopee.vn/product/554186436/49662211413', // Bánh ChocoPie Orion, Nabati, Phạm Nguyên hộp 12 cái
  HQ14: 'https://shopee.vn/product/651453702/53102634683', // Bánh quy bơ Cosy Kinh Đô hộp quà Tết 2027
  HQ18: 'https://shopee.vn/product/1376857320/24688355673', // Hộp socola đồng tiền Chotico
  HQ07: 'https://shopee.vn/product/627332328/26919981658', // 6 hộp kẹo socola sữa Popit Tết Phạm Nguyên
  HQ16: 'https://shopee.vn/product/1005237419/49361339443', // Kẹo dừa lá dứa Bến Tre hộp 48 viên
  HQ17: 'https://shopee.vn/product/1006621219/57711666090', // Kẹo mút Chupa Chups trái cây gói lớn
  HQ19: 'https://shopee.vn/product/623535897/25860289837', // Hộp quà trà sữa Phê La 6 ly
  HQ21: 'https://shopee.vn/product/651453702/23359515672', // Kẹo mút Alpenliebe hương sữa
  HQ06: 'https://shopee.vn/product/627332328/29919978326', // 6 hộp kẹo dẻo thiên thạch Popit Phạm Nguyên
  HQ22: 'https://shopee.vn/product/451298366/10796877188', // Kẹo dẻo trái cây Top Fruit
  HQ23: 'https://shopee.vn/product/1826299926/52510459374', // Kẹo dẻo mix vị trái cây
  HD13: 'https://shopee.vn/product/140094218/2110837443', // Hạt macca sấy chín nứt vỏ
  HD14: 'https://shopee.vn/product/140094218/16996607869', // Combo 1kg macca sấy Mẹ Rô
  HD10: 'https://shopee.vn/product/140094218/2110156771', // Hạt điều rang muối xếp hộp 500g
  HD15: 'https://shopee.vn/product/284814607/15870602695', // Granola siêu hạt macca TPNut 500g
  HD16: 'https://shopee.vn/product/91968336/16595100009', // Hạt macca Đắk Lắk Hoàng Nguyên còn vỏ
  HD20: 'https://shopee.vn/product/1697586500/46808751976', // Hướng dương nguyên vị, vị dừa 30 gói
  HD25: 'https://shopee.vn/product/598985432/23941724195', // Hạt dinh dưỡng mix 5 loại macca, óc chó, điều
  HD26: 'https://shopee.vn/product/641463903/17567707417', // Ngũ cốc đậu đen, hạnh nhân, óc chó Damtuh 50 gói
  HD21: 'https://shopee.vn/product/879667709/17187299402', // Hạt hướng dương tẩm vị dừa 1kg
  HD17: 'https://shopee.vn/product/307491301/26006166205', // Hạt macca Đắk Lắk size A Giọt Nắng
  HD18: 'https://shopee.vn/product/104828612/9560890266', // Hạt macca nứt vỏ size VIP 500g
  HD01: 'https://shopee.vn/product/104828612/25205415613', // Sét quà Tết hạt dinh dưỡng
  HD19: 'https://shopee.vn/product/22333619/1815200773', // Mix 3 loại hạt dinh dưỡng loại A
  HD22: 'https://shopee.vn/product/369600420/25151321109', // Hướng dương vị dừa túi zip 450g
  HD27: 'https://shopee.vn/product/187090571/27263163552', // Granola mix hạt siêu macca 500g
  HD02: 'https://shopee.vn/product/615760073/50903933181', // Set quà hạt Mùa Vàng TANU NUTS
  HD03: 'https://shopee.vn/product/615760073/29193922900', // Set quà hạt Lạc Hồng TANU NUTS
  HD04: 'https://shopee.vn/product/405447091/23815988201', // Hộp quà Tết các loại hạt Meganuts
  HD05: 'https://shopee.vn/product/36317145/16391614907', // Hộp quà tặng hạt dinh dưỡng Nuts Gift
  HD23: 'https://shopee.vn/product/314080327/28722215069', // Hạt hướng dương rang củi 1kg
  HD24: 'https://shopee.vn/product/285299855/5054096963', // Hướng dương vị dừa Thái Sơn 500g
  MU01: 'https://shopee.vn/product/152948616/18969870884', // Kẹo mứt dâu tây, dâu tằm, me Đà Lạt
  MU09: 'https://shopee.vn/product/25905348/23405604957', // Hồng treo gió, hồng sấy dẻo 500g
  MU11: 'https://shopee.vn/product/45522052/3778332475', // Chà là khô Iran 1kg túi zip
  MU15: 'https://shopee.vn/product/391695483/27257174865', // Khô 3 vị mix: khô gà, khô heo, bò sợi 300g
  MU16: 'https://shopee.vn/product/43978717/17195717954', // Khô gà lá chanh, bơ tỏi 2kg
  MU14: 'https://shopee.vn/product/19105591/6146374168', // Mứt bí dài 1kg
  MU12: 'https://shopee.vn/product/67707736/8202832906', // Nho khô trộn ba màu 500g – 1kg
  MU13: 'https://shopee.vn/product/267542289/47018458630', // Nho xanh sấy khô 1kg
  MU02: 'https://shopee.vn/product/67707736/15979405631', // Mứt đu đủ sợi 3 màu 500g – 1kg
  MU03: 'https://shopee.vn/product/1104935935/23860129854', // Ô mai, xí muội mix nhiều vị
  MU17: 'https://shopee.vn/product/206612047/44950355776', // Combo khô gà lá chanh, heo tỏi, bơ tỏi
  MU04: 'https://shopee.vn/product/1103540324/24212165969', // Ô mai đào nâu bổ Đà Lạt 500g
  MU10: 'https://shopee.vn/product/30756966/25436532402', // Hồng dẻo, khoai dẻo, rau củ sấy tự chọn
  MU18: 'https://shopee.vn/product/1100723261/21294516725', // Combo 10 gói khô bò, gà, heo sợi Fansipan
  MU19: 'https://shopee.vn/product/278100765/3645968502', // Khô gà bơ tỏi Bếp Của Mẹ Onici 500g
  TY01: 'https://shopee.vn/product/424658622/28157060643', // Chè móc câu Tân Cương Thái Nguyên hộp quà
  TY02: 'https://shopee.vn/product/424658622/28907061008', // Bộ trà Tân Cương & Shan Tuyết hộp gỗ
  TY13: 'https://shopee.vn/product/171639161/22103966267', // Set yến viên baby tự chưng 10 gói Yến An
  TY20: 'https://shopee.vn/product/1316152246/27456541048', // Trà nõn tôm Thái Nguyên
  TY23: 'https://shopee.vn/product/1226558669/25122502365', // Trà tấm Thái Nguyên 1kg
  TY24: 'https://shopee.vn/product/199102728/26854739368', // Bộ ấm chén uống trà phòng khách
  TY07: 'https://shopee.vn/product/86016528/20029500282', // Hộp quà yến chưng sẵn Thành Tâm Yến set 10 hũ
  TY25: 'https://shopee.vn/product/199102728/25436371187', // Bộ ấm chén pha trà sứ cao cấp
  TY08: 'https://shopee.vn/product/1388448863/26670292198', // Set hộp yến 18 hũ KhaDi Nest 70ml
  TY21: 'https://shopee.vn/product/1060391691/23152621206', // Trà đinh nõn Thái Nguyên
  TY14: 'https://shopee.vn/product/446614824/14540031925', // Lọ yến chưng đường phèn Khánh Hòa Nutrition 70ml
  TY03: 'https://shopee.vn/product/842909847/25600209219', // Set quà trà thảo mộc kèm túi và thiệp
  TY09: 'https://shopee.vn/product/464391665/19162998728', // Hộp quà 6 hũ yến chưng CiCi Thượng Đỉnh
  TY18: 'https://shopee.vn/product/946577358/22037000592', // Hộp quà trà hoa thảo mộc
  TY15: 'https://shopee.vn/product/446614824/27650222953', // Hộp quà yến Khánh Hòa Nutrition 6 lọ
  TY04: 'https://shopee.vn/product/453249233/18369894972', // Hộp quà 6 loại trà Shan Tuyết Thiện Tài
  TY10: 'https://shopee.vn/product/1390980447/29366352456', // Combo 10 hũ yến Ngự Cung Yến Khánh Hòa
  TY11: 'https://shopee.vn/product/1125601911/22564032534', // Hộp quà 12 hũ yến mix vị Song Phát 70ml
  TY16: 'https://shopee.vn/product/981106296/22137351335', // Set quà yến sào Nam Dược 6 lọ 70ml
  TY17: 'https://shopee.vn/product/121060982/25260254261', // Set 6 hũ yến chưng sẵn Khánh Hòa
  TY19: 'https://shopee.vn/product/946577358/29002687489', // Hộp quà trà thảo mộc tặng thầy cô, đối tác
  TY22: 'https://shopee.vn/product/157273296/23264985877', // Trà móc câu Tân Cương Thái Nguyên
  TY26: 'https://shopee.vn/product/1557286360/51359667761', // Bộ ấm trà Hege men rạn 6 chén hộp quà
  TY27: 'https://shopee.vn/product/464391665/23405938847', // Hộp quà 18 hũ yến CiCi Thượng Đỉnh 65g
  TT03: 'https://shopee.vn/product/163054978/27064366900', // Hoa trạng nguyên trang trí (giá 1 bông)
  TT22: 'https://shopee.vn/product/1473015228/58101604407', // Dây LED bi bọt 10m 36 bóng
  TT27: 'https://shopee.vn/product/338847490/19893523809', // Lọ hoa gốm Bát Tràng men mát cao 22cm
  TT01: 'https://shopee.vn/product/66896439/50303462862', // Combo 20 quả cầu đèn lồng giấy đỏ
  TT02: 'https://shopee.vn/product/1291784303/44552830197', // Set 10 đèn lồng giấy tổ ong đỏ
  TT04: 'https://shopee.vn/product/163054978/24301089059', // Nhánh đào đông trang trí 12 quả
  TT13: 'https://shopee.vn/product/866913266/20572046124', // Cành hoa hồng lụa 65cm
  TT28: 'https://shopee.vn/product/410140008/23723910752', // Bình hoa gốm Bát Tràng men lì Mộc
  TT05: 'https://shopee.vn/product/1416793697/49117171093', // Combo 100 đèn lồng nilong, cầu tổ ong
  TT23: 'https://shopee.vn/product/235510437/56550912936', // Đèn LED hạt gạo dây đồng kèm remote
  TT33: 'https://shopee.vn/product/1236222170/45800678547', // Set phụ kiện tráp Tết 2027 A02
  TT14: 'https://shopee.vn/product/163054978/26716662690', // Đầu bông mẫu đơn 9cm gắn giỏ quà
  TT12: 'https://shopee.vn/product/880888213/53104300390', // Set phụ kiện tháp Tết hoa lan hải đường
  TT15: 'https://shopee.vn/product/10072974/42125974362', // Set đầu bông hoa lụa trang trí Tết
  TT24: 'https://shopee.vn/product/479823498/18985747410', // Đèn LED dây 7m 36 bóng không chớp
  TT30: 'https://shopee.vn/product/394663411/29105709362', // Bình cắm hoa gốm men Atlantic
  TT32: 'https://shopee.vn/product/39528795/40077399100', // Set phụ kiện tháp bánh trang trí Tết
  TT16: 'https://shopee.vn/product/513192363/47419709963', // Bông lan đồng trang trí giỏ quà
  TT17: 'https://shopee.vn/product/645108283/24172618736', // Hoa trà gạo cổ 60cm
  TT25: 'https://shopee.vn/product/575133036/23760727011', // Dây đèn LED pháo hoa bồ công anh
  TT26: 'https://shopee.vn/product/1526215865/57400577091', // Dây đèn LED đom đóm 3m
  TT29: 'https://shopee.vn/product/338847490/23855349086', // Lọ hoa gốm men mát dáng vò chum
  TT18: 'https://shopee.vn/product/767267874/23583186658', // Hoa sen lụa trang trí
  TT19: 'https://shopee.vn/product/1249450634/25429984100', // 10 bông tulip giả trang trí
  TT20: 'https://shopee.vn/product/163054978/20868034456', // Cành đào đông đỏ cherry
  TT31: 'https://shopee.vn/product/405448190/26073996820', // Bình hoa mini xanh thiên thanh Bát Tràng
  KB01: 'https://shopee.vn/product/22192371/25205868965', // Khay mứt 2 tầng hình con hươu
  KB02: 'https://shopee.vn/product/188141640/24938965962', // Khay mứt Tết chia ngăn có nắp
  KB03: 'https://shopee.vn/product/1087406493/46402134035', // Đĩa bánh kẹo 2–3 tầng vân kim cương
  TH01: 'https://shopee.vn/product/32526963/23858060934', // Bó nhang thơm trầm hương 3–4 tấc
  TH06: 'https://shopee.vn/product/1496273337/27879838207', // Nước lau bàn thờ trầm hương Mầm Natural
  TH09: 'https://shopee.vn/product/217168290/47152968754', // Tháp gỗ 3 tầng bày bia, nước ngọt
  TH20: 'https://shopee.vn/product/58726188/22282100251', // Nước lau bàn thờ ngũ vị Thần Tài
  TH02: 'https://shopee.vn/product/887926612/27086662461', // Nhang cây trầm hương Sơn Mộc Hương
  TH17: 'https://shopee.vn/product/295592336/6657425691', // Nến tealight combo 10 viên
  TH18: 'https://shopee.vn/product/295592336/3356938655', // Nến tealight viên tròn gói lớn
  TH10: 'https://shopee.vn/product/1248738815/25378199498', // Bộ đồ thờ gốm sứ Rồng Việt
  TH13: 'https://shopee.vn/product/812226162/24117739411', // Bộ thờ cúng gốm sứ MS 1518V
  TH21: 'https://shopee.vn/product/17245902/3272030848', // Nước ngũ vị hương lau ban thờ
  TH14: 'https://shopee.vn/product/784488370/17583113277', // Bộ thờ cúng Bạch Ngọc sen trắng
  TH24: 'https://shopee.vn/product/141700609/28022280186', // Nhang sạch quế, hương bài SOPMEDIA
  TH03: 'https://shopee.vn/product/887926612/48004746246', // Nhang nụ trầm mix bách xanh xông nhà
  TH07: 'https://shopee.vn/product/1438019354/25441133132', // Nước bao sái bàn thờ trầm hương, mùi già
  TH25: 'https://shopee.vn/product/243654015/46959782768', // Nhang trầm Thu Hiền cuốn tàn túi 10 thẻ
  TH04: 'https://shopee.vn/product/67672954/7112253156', // Nhang xanh trầm hương Chân Mộc 100g
  TH11: 'https://shopee.vn/product/738983720/21426585375', // Bộ đồ thờ men rạn đắp nổi Bát Tràng
  TH15: 'https://shopee.vn/product/793406906/20583756183', // Bộ đồ thờ lư hương, bình hoa, đĩa trái cây
  TH16: 'https://shopee.vn/product/442191931/21517867751', // Đồ thờ men rạn đắp nổi Bát Tràng
  TH22: 'https://shopee.vn/product/333766607/26989308440', // Nước lau bàn thờ hương trầm 300ml
  TH23: 'https://shopee.vn/product/1248738815/25779743631', // Nước ngũ vị Rồng Việt lau ban thờ
  TH26: 'https://shopee.vn/product/102658708/10652745506', // Nhang nụ trầm bắc Thông Lạc Hương 60 viên
  LX01: 'https://shopee.vn/product/9762338/11863264790', // Combo 100 bao lì xì truyền thống Đinh Mùi 2027
  LX02: 'https://shopee.vn/product/9762338/47519255819', // Combo 60 bao lì xì vuông mini 2027
  LX03: 'https://shopee.vn/product/9762338/46067696334', // Sét 60 bao lì xì Đinh Mùi thiết kế
  LX04: 'https://shopee.vn/product/284175510/27665832551', // Bao lì xì gieo quẻ 12 con giáp 2027
  LX07: 'https://shopee.vn/product/6074305/3904128979', // Set 100 bao lì xì Xuân Đinh Mùi tổng hợp
  LX08: 'https://shopee.vn/product/25104965/29213990300', // Hộp lì xì gieo quẻ may mắn 12 con giáp
  LX05: 'https://shopee.vn/product/284175510/46050225374', // Combo 50 bao lì xì Đinh Mùi nhiều mẫu
  LX06: 'https://shopee.vn/product/284175510/56000784045', // Bao lì xì 2027 bộ sưu tập Chibi, Cô Ba, Hoa Xuân
  LX09: 'https://shopee.vn/product/335109112/26412113384', // Lì xì quạt gấp gọn 10 ngăn
  BE11: 'https://shopee.vn/product/529384519/40014135776', // Áo dài nữ cách tân Tường Xuân hai tà
  BE09: 'https://shopee.vn/product/1107567451/57703998498', // Set áo dài lụa cách tân bé gái 6–30kg
  BE10: 'https://shopee.vn/product/715438101/46453462544', // Áo dài bé gái 9–42kg gấm phối voan tơ
  BE12: 'https://shopee.vn/product/529384519/29643780327', // Áo dài nữ Như Ý dáng suông đính hoa
  BE13: 'https://shopee.vn/product/85648300/42128715970', // Áo dài nữ cách tân gấm dệt vân hoa
  BE14: 'https://shopee.vn/product/496552804/43570282881', // Áo dài nữ Tú Diệp 4 tà Tết 2027
  BE01: 'https://shopee.vn/product/411064394/49418637500', // Áo dài cách tân bé gái gấm phối ren
  BE05: 'https://shopee.vn/product/1861918690/51620064418', // Áo dài bé gái cổ tròn tay hoa chất lụa
  BE02: 'https://shopee.vn/product/411064394/11576734922', // Áo dài cách tân bé gái set 2 món gấm lụa
  BE03: 'https://shopee.vn/product/1410665425/53469985237', // Áo dài cách tân bé trai, bé gái họa tiết con dê
  BE04: 'https://shopee.vn/product/1623150918/54570042675', // Áo dài đôi mẹ và bé 2027 chất lụa
  VH19: 'https://shopee.vn/product/261069788/23207139818', // Túi giấy cứng trắng viền đen quai vải
  VH15: 'https://shopee.vn/product/419548302/56550811444', // Vỏ hộp giấy mica 27x27x10 đựng trái cây
  VH14: 'https://shopee.vn/product/87661084/27628674887', // Vỏ hộp quà LaDy kiểu châu Âu
  VH21: 'https://shopee.vn/product/171566210/25037864721', // Giỏ tre đựng quà size 20x12
  VH11: 'https://shopee.vn/product/42169272/48953336040', // Set 10 vỏ hộp trà, kẹo, nho đóng giỏ quà
  VH24: 'https://shopee.vn/product/321196969/27484783104', // Túi giấy mặt kính đựng quà, hoa trà
  VH16: 'https://shopee.vn/product/42485562/28969906529', // Vỏ hộp giấy đỏ đựng quà (giao từ 5 hộp)
  VH02: 'https://shopee.vn/product/44036741/20559546791', // Vỏ hộp quà 2027 size to đựng hũ, yến, hạt
  VH12: 'https://shopee.vn/product/48447166/27116285303', // Vỏ hộp trà đóng lẵng quà (giá lẻ)
  VH01: 'https://shopee.vn/product/44036741/26567628203', // Vỏ hộp quà Linh Dương Thưởng Cát kèm túi giấy
  VH03: 'https://shopee.vn/product/437285466/12532419181', // Vỏ hộp quà lớn 2027 có khay định hình
  VH07: 'https://shopee.vn/product/1473563408/40827122125', // Giỏ mây tre đựng quà quai trúc
  VH08: 'https://shopee.vn/product/779900081/58051153792', // Giỏ tre đựng quà Tết 2027
  VH17: 'https://shopee.vn/product/166817512/25209806379', // Combo vỏ hộp đựng bánh kẹo Tết
  VH20: 'https://shopee.vn/product/180654397/42385439143', // Túi kraft quai xách họa tiết vintage
  VH22: 'https://shopee.vn/product/171566210/51659881093', // Giỏ tre đựng quà cao cấp size 33x20
  VH23: 'https://shopee.vn/product/654264725/23477742166', // Giỏ mây tre đựng trái cây
  DL01: 'https://shopee.vn/product/1613675798/56403149834', // Combo 10 lồng đèn giấy đỏ treo Tết 2027
  DL02: 'https://shopee.vn/product/42388204/2035624856', // Đèn lồng vải tua rua chống nước
  DL03: 'https://shopee.vn/product/66663791/40875806090', // Set đèn lồng đỏ, quả cầu giấy nhiều mẫu
  DL04: 'https://shopee.vn/product/550927052/19886631637', // Set 10 đèn lồng đỏ tổ ong chống nước
  DL05: 'https://shopee.vn/product/1603255149/42611728141', // Đèn lồng cờ Tổ quốc, Hội An, hoa đào
  DL06: 'https://shopee.vn/product/292860949/18763569263', // Đèn lồng Hội An vải gấm lụa đỏ may mắn
  DL07: 'https://shopee.vn/product/252624902/22006699440', // Đèn lồng đỏ may mắn treo ngày Tết
  DL08: 'https://shopee.vn/product/495370150/19094980747', // Đèn lồng tròn giấy lụa kiểu Nhật
  DL09: 'https://shopee.vn/product/1416793697/54466937500', // Đèn lồng điện tự xoay 3D 360 độ
  DL10: 'https://shopee.vn/product/150633213/15508334754', // Đèn lồng Hội An phi 3D đủ cỡ
  DL11: 'https://shopee.vn/product/265810139/14003616289', // Đèn lồng vải nhung khung thép ngoài trời
  DL12: 'https://shopee.vn/product/594123758/26814343123', // Đèn lồng hoa đào, Hội An vải lụa
  DL13: 'https://shopee.vn/product/292860949/5356252500', // Đèn lồng Hội An màu vàng phát tài
  DL14: 'https://shopee.vn/product/8384793/12150861723', // 10 đèn lồng nilon chữ Phúc chống nước
  DL17: 'https://shopee.vn/product/171482846/46000168066', // Đèn lồng cầu vải trơn 30cm
  DL18: 'https://shopee.vn/product/419602606/49120085307', // Set 2 lồng đèn trái thơm nilon dày
  DT01: 'https://shopee.vn/product/594123758/41427021334', // Set 50 thẻ treo 2 mặt kèm dây mẫu 2027
  DT02: 'https://shopee.vn/product/977655218/49450721020', // Combo 100 tag treo cây Tết 2 mặt kèm dây
  DT03: 'https://shopee.vn/product/79359602/24205395719', // Set 6 quạt giấy đỏ tròn sẵn keo
  DT04: 'https://shopee.vn/product/32324147/12749217671', // Decal tĩnh điện Tết 2027 Đinh Mùi dán kính
  DT05: 'https://shopee.vn/product/79359602/5473796683', // Đôi câu đối đỏ, cặp liễn chất nhung
  DT06: 'https://shopee.vn/product/44504088/13761616735', // Decal Tết dán cửa kính nhìn 2 mặt
  DT07: 'https://shopee.vn/product/824837728/22175343675', // Chữ 3D Tết, Xuân nhũ lấp lánh
  DT08: 'https://shopee.vn/product/1016824956/27067891970', // Combo 12 món treo tường trang trí Tết 2027
  DT09: 'https://shopee.vn/product/1016824956/24438391041', // Bộ đôi dây treo dán cửa hình dê Phúc Lộc Tài
  DT12: 'https://shopee.vn/product/902823960/49769434840', // Cặp liễn treo dê Đinh Mùi 3D nỉ nhung
  DT13: 'https://shopee.vn/product/1525548044/42412597675', // Cặp liễn câu đối vải canvas 2027
  DT14: 'https://shopee.vn/product/306523028/55252492968', // Decal tĩnh điện chậu tiền Tết 2027
  DT15: 'https://shopee.vn/product/438346243/18161955755', // Decal tĩnh điện cành mai đỏ túi tiền
  DT17: 'https://shopee.vn/product/540694100/19561570381', // Mô hình dây pháo trang trí Tết
  DT18: 'https://shopee.vn/product/114553999/9905830896', // Mô hình dây pháo thủ công
  DT19: 'https://shopee.vn/product/530447250/25853051077', // Set 3 khánh quạt Phúc Lộc Thọ nhung đỏ
  DT20: 'https://shopee.vn/product/75004324/1249467024', // Set 12 món treo bánh chưng, dưa hấu, đầu lân
  DT21: 'https://shopee.vn/product/77868021/28666528598', // Set 36–47 liễn treo đào, mai 2027
  DT22: 'https://shopee.vn/product/530447250/29211340522', // Set treo tường Thần Tài có LED
  DT23: 'https://shopee.vn/product/55345125/54701867217', // Sét quạt trang trí Tết 2027 kèm keo nến
  DT24: 'https://shopee.vn/product/1770211888/57719549379', // Bộ đôi dây treo hình dê chúc mừng năm mới
  DT25: 'https://shopee.vn/product/17346659/52020712874', // Cặp liễn đỏ treo cửa hình dê
  DT26: 'https://shopee.vn/product/1605060764/52103967183', // Dây pháo giấy treo nhà 1,2m
  TT41: 'https://shopee.vn/product/24909781/4513241525', // 5 cành đào, mai trang trí dài 1m
  TT42: 'https://shopee.vn/product/326229705/7065123702', // Combo 10 cành hoa đào, mai lụa
  TT43: 'https://shopee.vn/product/912742782/55453316084', // Combo 5–10 cành đào, mai giả 2027
  TT44: 'https://shopee.vn/product/824837728/28572906698', // Cành đào đồng, cành mai đồng
  TT45: 'https://shopee.vn/product/1545379564/57852538919', // Set hoa kẽm nhung trưng Tết
  GD01: 'https://shopee.vn/product/336872332/42379138136', // Nồi lẩu điện 2L đa năng 2 tầng kèm vỉ hấp
  GD02: 'https://shopee.vn/product/1599897551/42161335379', // Nồi lẩu điện mini 2 tầng kèm giá hấp
  GD03: 'https://shopee.vn/product/28836380/25904735639', // Nồi lẩu điện Misulouis 4L kèm xửng hấp
  GD04: 'https://shopee.vn/product/336872332/41676665042', // Nồi lẩu điện 28cm vân đá chống dính
  GD05: 'https://shopee.vn/product/878640469/22749464693', // Bếp nướng điện không khói
  GD06: 'https://shopee.vn/product/556587954/23718505700', // Bếp nướng điện không khói Sunhouse SHD4607
  GD07: 'https://shopee.vn/product/107367027/4436257635', // Nồi chiên không dầu Sunhouse 10,5L SHD4038
  GD08: 'https://shopee.vn/product/519482232/13652358550', // Nồi chiên không dầu Nineshield 12L
  GD09: 'https://shopee.vn/product/528571633/22772380818', // Nồi chiên không dầu mini Gaabor 2L
  GD10: 'https://shopee.vn/product/1053541518/26377998301', // Bộ 5 nồi inox Klins 16–24cm
  GD11: 'https://shopee.vn/product/556587954/29553637922', // Bộ nồi chảo inox 5 đáy Sunhouse SHG789
  GD13: 'https://shopee.vn/product/205948917/13490076292', // Cây lau nhà tự vắt 360 độ Parroti
  GD14: 'https://shopee.vn/product/581254417/29111770329', // Cây lau nhà tự vắt Samono Bonbox
  GD15: 'https://shopee.vn/product/1599897551/57409817949', // Cây lau nhà san hô xoay 360 độ
  GD16: 'https://shopee.vn/product/1079744721/40201493263', // Cây lau nhà mâm inox xoay 360 độ
  GD17: 'https://shopee.vn/product/13406575/1465731597', // Thảm nỉ trải sàn phòng khách
  GD18: 'https://shopee.vn/product/201815241/24575267732', // Thảm nỉ trải sàn combo 5m²
  GD19: 'https://shopee.vn/product/1546207031/41601570263', // Thảm simili vân gỗ chống nước
  GD20: 'https://shopee.vn/product/1251482363/25286271544', // Khuôn gói bánh chưng gỗ thông
  GD21: 'https://shopee.vn/product/1226877465/50453018951', // Khuôn gói bánh chưng 2 trong 1
  BD01: 'https://shopee.vn/product/1220287154/18987545392', // Bộ bát đĩa gốm sứ trắng viền đen
  BD02: 'https://shopee.vn/product/534462409/23885259251', // Bộ chén dĩa sứ trắng 16 món
  BD03: 'https://shopee.vn/product/949852544/29267307687', // Đĩa sứ tròn trắng viền đen 18cm
  BD04: 'https://shopee.vn/product/148365585/3955685555', // Đĩa sứ trắng tròn đủ cỡ
  BD05: 'https://shopee.vn/product/142160115/23569838991', // Hũ thủy tinh tròn nắp thiếc 500ml–1L
  BD06: 'https://shopee.vn/product/241961702/25520070348', // Hũ thủy tinh nắp gỗ tre chịu nhiệt
  BD07: 'https://shopee.vn/product/65890984/1088537543', // Hũ thủy tinh lục giác nắp thiếc
  BD08: 'https://shopee.vn/product/12985081/16793212284', // Hũ thủy tinh hoa in nổi nắp ren
  BD09: 'https://shopee.vn/product/1234517291/25075961764', // Hũ thủy tinh vuông nắp gài kín
  BD10: 'https://shopee.vn/product/1009027554/23485367234', // Hũ thủy tinh nắp xoắn gỗ keo
  BD11: 'https://shopee.vn/product/262349252/6534775854', // Khăn trải bàn ô vuông caro
  BD12: 'https://shopee.vn/product/334004501/13406849426', // Khăn trải bàn nhựa PVC trang trí Tết
  BD13: 'https://shopee.vn/product/5701388/24759562385', // Khăn trải bàn phối ren vintage
  BD14: 'https://shopee.vn/product/111077844/11986461761', // Khăn trải bàn ren rỗng
  BE15: 'https://shopee.vn/product/483682163/43907444970', // Áo dài nữ Tiểu Vũ truyền thống tay loe
  BE16: 'https://shopee.vn/product/1014564969/27564296242', // Áo dài nữ Vỹ Bình dáng suông tơ crep
  BE17: 'https://shopee.vn/product/1659025405/55106961267', // Áo dài nữ Thu Vân lụa óng ánh kim
  BE18: 'https://shopee.vn/product/1014564969/46450970346', // Áo dài nữ Thanh Anh tơ gấm hoa chìm
  BE19: 'https://shopee.vn/product/1100069683/46450365096', // Áo dài tơ loang thêu hoa 4 tà Tết 2027
  BE20: 'https://shopee.vn/product/1929135433/42884747088', // Áo dài trung niên Ngọc Hoa cho mẹ
  BE21: 'https://shopee.vn/product/27681309/24704795880', // Áo dài nam cách tân gắn ngọc bội
  BE22: 'https://shopee.vn/product/529384519/41222815449', // Áo dài nam Thiên Lâm gấm tafta
  BE23: 'https://shopee.vn/product/1187942782/28590559857', // Áo dài nam cách tân tafta ánh kim
  BE24: 'https://shopee.vn/product/946988381/29863144264', // Áo dài nam cách tân lụa Tây Thi
  BE25: 'https://shopee.vn/product/754457032/28318375464', // Áo dài cách tân Xuân Sắc dáng suông phối cổ
  BE26: 'https://shopee.vn/product/980526887/40522554954', // Áo dài Tết Tâm Giao cách tân lụa gấm thanh trúc
  BE27: 'https://shopee.vn/product/884994318/29171727084', // Áo dài cách tân gấm long phụng màu đỏ
  BE28: 'https://shopee.vn/product/483682163/43335151368', // Áo dài Tết cách tân Yên Nhi dáng xòe phối choàng
  BE29: 'https://shopee.vn/product/264970931/24988134432', // Áo dài mẹ và bé Phượng Vũ voan lông
  BE30: 'https://shopee.vn/product/1856207990/44186502310', // Áo dài đôi mẹ và bé lụa mềm cách tân Tết 2027
  BE31: 'https://shopee.vn/product/1937751493/48871103533', // Set áo dài đôi mẹ và bé gái gấm vân Tamia
  BE32: 'https://shopee.vn/product/800145602/20423137683', // Áo dài đôi mẹ bé H&H organza 4 tà
  BE33: 'https://shopee.vn/product/1092470186/27207867911', // Áo dài bố và con trai cách tân thêu phượng
  BE34: 'https://shopee.vn/product/1197011454/46721189117', // Áo dài gia đình Tết Đoàn Viên tằm Linh Lan
  BE35: 'https://shopee.vn/product/1164535047/26107118118', // Áo dài gia đình cách tân đỏ phối tay trắng
  BE36: 'https://shopee.vn/product/391238970/24089572989', // Áo dài Rolan cách tân unisex trẻ trung
  BE37: 'https://shopee.vn/product/1092470186/23983020238', // Áo dài nam cách tân thêu phượng tuyết mưa
  BE39: 'https://shopee.vn/product/944157181/22243649336', // Áo dài cách tân bé gái Mộc Trà tơ ánh lót lụa
  BE40: 'https://shopee.vn/product/51980974/52014237595', // Set áo dài cách tân bé gái quần lụa Tết 2027
  BE41: 'https://shopee.vn/product/85648300/54115662004', // Áo dài cách tân bé gái tơ dệt hoa Econice
  BE42: 'https://shopee.vn/product/451217467/29768236988', // Set áo dài Tết bé trai cách tân tặng mấn
  BE43: 'https://shopee.vn/product/1104272793/18385833251', // Áo dài Tết bé trai in 3D họa tiết rồng
  BE44: 'https://shopee.vn/product/18625178/28620927120', // Áo dài Tết bé trai Bernie mềm mát kèm quần
  BE45: 'https://shopee.vn/product/1164535047/27210287148', // Áo dài đôi anh em cách tân kèm quần
  GC33: 'https://shopee.vn/product/1801214924/46421082408', // Hộp quà Tết Kinh Đô Lộc Vinh Hoa 1,16kg
  GC34: 'https://shopee.vn/product/466707352/23158688974', // Set quà Tết saffron kèm trà hoa, đông trùng hạ thảo
  GC35: 'https://shopee.vn/product/466707352/23655847061', // Hộp quà Tết saffron Jahan, đông trùng, táo đỏ
  GC36: 'https://shopee.vn/product/1390980447/27275626491', // Hộp quà Tết 10 hũ yến chưng sẵn Ngự Cung Yến
  GC37: 'https://shopee.vn/product/317428602/26678770506', // Set quà Tết sức khỏe cốt gừng ngâm chân, trà đông trùng
  HQ24: 'https://shopee.vn/product/1103540324/25362156888', // Bánh kẹo Tết cân mix kẹo trái cây, kẹo cà phê
  HQ25: 'https://shopee.vn/product/438905996/44433941504', // Bánh Karo bơ trứng phủ socola Richy 400g
  HQ26: 'https://shopee.vn/product/187742593/6858833482', // Bánh pía kim sa Tân Huê Viên 10 vị
  HQ27: 'https://shopee.vn/product/173513432/27321714473', // Bánh quy Richy hộp thiếc Tết 2027 Hoa Mai, Lộc Kim Dương
  HQ28: 'https://shopee.vn/product/173513432/3100378015', // Bánh quy bơ Richy Majestic hộp thiếc Đồng Tiền Vàng
  HQ29: 'https://shopee.vn/product/1546895026/42653996839', // Hộp kẹo socola Snickers 240g
  HQ30: 'https://shopee.vn/product/1533538156/27293796544', // Hộp quà socola KitKat Nhật nhiều vị kèm thiệp
  MU20: 'https://shopee.vn/product/216400473/18693124318', // Ô mai xí muội mix vị Colorful Plum 408g
  MU21: 'https://shopee.vn/product/1377744596/29664436722', // Mứt Boduo 1kg nhiều vị đào, chanh leo, bưởi
  MU22: 'https://shopee.vn/product/397909811/24672785286', // Mứt Gấu Lermao túi 1kg đào, dâu, xoài
  MU23: 'https://shopee.vn/product/135471907/24774558455', // Mứt chùm ruột rim dẻo ít ngọt Kim Anh
  MU24: 'https://shopee.vn/product/549372824/12663451813', // Mứt hạt sen ít đường Senfarm 3 vị
  MU25: 'https://shopee.vn/product/67707736/3750804473', // Mứt đào chẻ đôi sấy dẻo chua ngọt 500g – 1kg
  MU26: 'https://shopee.vn/product/371595499/7975207969', // Mứt bí loại 1 thơm ngon
  MU27: 'https://shopee.vn/product/1109732783/25651227319', // Mứt dừa mix 5 vị Bến Tre 500g
  MU28: 'https://shopee.vn/product/19105591/3158603697', // Mứt sen trần 1kg
  HD28: 'https://shopee.vn/product/104828612/1917481546', // Hạt điều rang củi vị muối Mẹ Rô
  HD29: 'https://shopee.vn/product/615760073/14617481947', // Hạt óc chó vàng tách vỏ TANU NUTS 400g
  HD30: 'https://shopee.vn/product/1452487897/53458278226', // Hạt dinh dưỡng mix sấy ăn liền Annuts
  HD31: 'https://shopee.vn/product/598985432/16705126469', // Hộp hạt mix 5 loại macca, điều, óc chó 500g
  HD32: 'https://shopee.vn/product/296778982/18539339843', // Hạt mix macca, óc chó, hạnh nhân, điều sấy chín
  HD33: 'https://shopee.vn/product/89274253/23804945198', // Hạt điều rang muối giống sẻ cổ Việt Nam
  HD34: 'https://shopee.vn/product/104828612/1817029533', // Hạt điều rang muối xếp hoa hạt lớn 500g Mẹ Rô
  HD35: 'https://shopee.vn/product/242323215/4834774187', // Hạt điều rang muối nguyên hạt TANU NUTS
  HD36: 'https://shopee.vn/product/615760073/15117548775', // Hạnh nhân Úc rang nguyên vị TANU NUTS
  HD37: 'https://shopee.vn/product/615760073/15817848134', // Hạt mix 6 loại TANU NUTS
  HD38: 'https://shopee.vn/product/445399670/13756112153', // Hạt điều vàng Bình Phước Langfarm
  HD39: 'https://shopee.vn/product/21494670/5248157727', // Hạt điều rang muối hũ vuông Quân Đạt 500g
  TY28: 'https://shopee.vn/product/1321105702/26926116366', // Set trà quà Tết trà chanh dây, trà dưỡng nhan 40 gói
  TY29: 'https://shopee.vn/product/929337398/20570161137', // Hộp quà yến sào 20% có đường, không đường
  TY30: 'https://shopee.vn/product/446614824/23284782048', // Hộp quà Tết nước yến Khánh Hòa Nutrifoods 8 lon
  TY31: 'https://shopee.vn/product/1390980447/29816346856', // Hộp quà 6 hũ yến chưng sẵn Ngự Cung Yến
  TY32: 'https://shopee.vn/product/1388448863/26470278961', // Set quà 10 hũ yến KHADI NEST 70ml
  TY33: 'https://shopee.vn/product/259060059/44206735678', // Trà Shan Tuyết cổ thụ túi lọc Quy Nguyên
  TY34: 'https://shopee.vn/product/1115563686/23588340462', // Lục trà Shan Tuyết cổ thụ Hà Giang thượng hạng
  TY35: 'https://shopee.vn/product/1444684522/44804709901', // Hồng trà Shan Tuyết cổ thụ Phình Hồ 100g
  TY36: 'https://shopee.vn/product/453249233/18368345707', // Lục trà Shan Tuyết Hà Giang Thiện Tài Trà
  GD22: 'https://shopee.vn/product/804311531/22279192250', // Nồi lẩu điện mini Gaabor 1,5L chống dính
  GD23: 'https://shopee.vn/product/18100089/23158041691', // Nồi lẩu điện MISU LOUIS 4L kèm xửng hấp
  GD24: 'https://shopee.vn/product/785292027/18114533406', // Nồi điện đa năng LocknLock 0,8L kèm khay hấp
  GD25: 'https://shopee.vn/product/53621981/28134601339', // Nồi lẩu điện 2 tầng COMET 3,5L kèm xửng hấp
  GD26: 'https://shopee.vn/product/122238677/46901947635', // Bộ nồi xửng hấp inox, chõ xôi, luộc gà 3–4kg
  GD27: 'https://shopee.vn/product/264948737/48957162569', // Nồi luộc gà inox 3 đáy Fivestar
  GD28: 'https://shopee.vn/product/254666730/3580169908', // Nồi luộc gà inox 3 lớp Elmich Trimax 28cm
  GD29: 'https://shopee.vn/product/18183995/2537220864', // Nồi luộc gà inox 3 đáy Sunhouse 32cm
  GD30: 'https://shopee.vn/product/67017773/16724089763', // Nồi inox Vietkim 20L luộc bánh chưng, hầm xương
  GD31: 'https://shopee.vn/product/18183995/11296445502', // Chảo chống dính Sunhouse CT Plus 18–30cm
  GD32: 'https://shopee.vn/product/254666730/29439723607', // Chảo chống dính ceramic Elmich Olive
  GD33: 'https://shopee.vn/product/287471942/25500080888', // Chảo 4 ngăn chống dính có nắp Super Chef
  GD34: 'https://shopee.vn/product/254657873/17205488186', // Chảo chiên inox chống dính đáy từ Tefal 26cm
  GD35: 'https://shopee.vn/product/205948917/29108854428', // Cây lau nhà tự vắt xoay 360 độ Parroti Mag
  GD36: 'https://shopee.vn/product/76219330/43670888876', // Cây lau nhà tự vắt KITIMOP Coral 2 bông
  GD37: 'https://shopee.vn/product/240713286/27413441018', // Cây lau nhà kẹp khăn UNIQ LazyMop M1
  GD38: 'https://shopee.vn/product/55771655/3838768332', // Bộ cây lau nhà xoay tay LocknLock Compact
  GD39: 'https://shopee.vn/product/769810758/20901955677', // Máy hút bụi cầm tay không dây SHANEN
  GD40: 'https://shopee.vn/product/1059744737/21394252895', // Máy hút bụi cầm tay PerySmith X10Lite 1kg
  GD41: 'https://shopee.vn/product/1333934414/53707328389', // Máy hút bụi cầm tay Gaabor 650W
  KB04: 'https://shopee.vn/product/859686/29469371839', // Khay đựng mứt Tết có nắp nhiều ngăn
  KB05: 'https://shopee.vn/product/219276474/20994239151', // Khay đựng bánh kẹo, mứt Tết 2027 sang trọng
  KB06: 'https://shopee.vn/product/110769970/40327717362', // Khay mứt 5 cánh xoay 360 độ
  BD15: 'https://shopee.vn/product/1510057453/44473348710', // Bộ bát đĩa Vân Mây 19 món kèm thìa sứ
  BD16: 'https://shopee.vn/product/1161804023/25461443735', // Bộ bát đĩa gốm sứ Bát Tràng ăn cơm gia đình
  VH25: 'https://shopee.vn/product/781061776/25700577129', // Túi giấy quà Tết hoa văn đỏ lễ hội
  VH26: 'https://shopee.vn/product/236592413/28917117044', // Combo 10 túi giấy kraft đựng quà có quai
  VH27: 'https://shopee.vn/product/417835872/22065000446', // Combo 3 giỏ thuyền gói quà Tết
  TH27: 'https://shopee.vn/product/23726907/19084354123', // Bộ thờ cúng Kim Sa bình hoa, lư hương, đĩa
  TH28: 'https://shopee.vn/product/784488370/18238364568', // Bộ thờ cúng sứ trắng lưu ly
  TH29: 'https://shopee.vn/product/925538223/25733962771', // Bộ thờ cúng vàng lưu ly bình, lư, đĩa, chung
  TH30: 'https://shopee.vn/product/193305185/13829121095', // Bộ đồ thờ gốm sứ Kim Sa bát hương, ống nhang
  TH31: 'https://shopee.vn/product/49178350/25234826380', // Bộ thờ cúng sứ hoa văn sen hồng
  TH32: 'https://shopee.vn/product/424658622/44917815005', // Hương đen mùi Tết cổ truyền làng nghề
  TH33: 'https://shopee.vn/product/462297961/13001363187', // Nhang trầm cuộn tàn đẹp
  TH34: 'https://shopee.vn/product/1505365257/43069041440', // 400 nén nhang trầm hương thanh 200g
  TH35: 'https://shopee.vn/product/541091594/12519130289', // Nhang trầm hương sạch ít khói
  DL19: 'https://shopee.vn/product/172986093/56503330396', // Combo 100 đèn lồng đỏ chữ Phúc chống nước
  DL20: 'https://shopee.vn/product/167183234/45654764117', // Combo 10 đèn lồng đỏ chữ Phúc treo Tết
  DL21: 'https://shopee.vn/product/10452363/57202226000', // Đèn lồng nhung đỏ treo Tết
  DL22: 'https://shopee.vn/product/1478104917/50553045818', // Đèn lồng vải nhung treo Tết 40–100cm
  DT27: 'https://shopee.vn/product/1372108158/57253691650', // Liễn treo Tết Khánh nhung trang trí cửa
  DT28: 'https://shopee.vn/product/391756/48102389253', // Set trang trí Tết Bách Lộc – Xuân Phát Tài
  DT29: 'https://shopee.vn/product/799128953/52851860985', // Cặp liễn nhung câu đối đỏ Tết
  DT30: 'https://shopee.vn/product/481962385/47369724112', // Cặp câu đối đỏ vàng Tết Đinh Mùi 2027
  TT46: 'https://shopee.vn/product/60198359/14121178671', // Cành đào đông dài 100cm 12 nhánh
  TT47: 'https://shopee.vn/product/10072974/43075432423', // Combo 10 cành hoa đào cổ trang trí Tết
  TT48: 'https://shopee.vn/product/60198359/24407661260', // Cành đào đông 12 nhánh cao cấp
  LX10: 'https://shopee.vn/product/299400775/23886271860', // Combo 100 bao lì xì Đinh Mùi truyền thống nhiều mẫu
  LX11: 'https://shopee.vn/product/6074305/29717048630', // Bao lì xì nhiều ngăn 2, 6, 10 ngăn Đinh Mùi
  LX12: 'https://shopee.vn/product/1522609505/40573120259', // Bao lì xì Tết 2027 Tết Đến Xuân Về LADICARE
  LX13: 'https://shopee.vn/product/284175510/57119962288', // Combo 60 bao lì xì mini vuông Đinh Mùi
  LX14: 'https://shopee.vn/product/42620675/17796013921', // Bao lì xì xếp tầng nhiều ngăn mẫu 2027
  LX15: 'https://shopee.vn/product/1522609505/47950974558', // Set bao lì xì Tết Hoa Nhí LADICARE
  LX16: 'https://shopee.vn/product/9762338/22583713114', // Hộp bao lì xì gieo quẻ dạ quang 12 quẻ
  BE46: 'https://shopee.vn/product/496552804/27630839209', // Áo dài Trúc Xuân cách tân 2 tà gấm lụa
  BE47: 'https://shopee.vn/product/529384519/45604647926', // Áo dài Kim Ánh truyền thống chiết eo
  BE48: 'https://shopee.vn/product/1472806756/51053038350', // Áo dài Tết bé gái 9–42kg gấm phối voan tơ
  BE49: 'https://shopee.vn/product/85648300/11574667234', // Áo dài Tết cách tân bé trai, bé gái Econice
  BE50: 'https://shopee.vn/product/1915596579/51671301024', // Áo dài gấm cách tân bé gái kèm quần 10–35kg
  BE51: 'https://shopee.vn/product/1472806756/46021156906', // Set áo dài Tết cách tân bé gái A3 kèm quà
};
const ANH_SHOPEE={
  GC11: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lracjn5jarice7@resize_w640_nl.webp',
  GC12: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lracjn5jgds4ec@resize_w640_nl.webp',
  GC14: 'https://down-vn.img.susercontent.com/file/sg-11134201-820ma-mnjkh15fml8h69@resize_w640_nl.webp',
  GC22: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mj5csivjgzrbcb@resize_w640_nl.webp',
  GC13: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mq77wxdcbdakc4@resize_w640_nl.webp',
  GC30: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvnan5hdi4g632@resize_w640_nl.webp',
  GC17: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mji7c2vi3tvo85@resize_w640_nl.webp',
  GC01: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvpxgaqf1szr25@resize_w640_nl.webp',
  GC29: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvna0zn4yi2w60@resize_w640_nl.webp',
  GC24: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m1cmf69c98ig74@resize_w640_nl.webp',
  GC31: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mq3iarez5fcwd5@resize_w640_nl.webp',
  GC26: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvcocw3gtkaq10@resize_w640_nl.webp',
  GC15: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m8lct3n6weiva2@resize_w640_nl.webp',
  GC16: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m3ypjdoouvlc40@resize_w640_nl.webp',
  GC25: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-muqgeuctkow645@resize_w640_nl.webp',
  GC23: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mivg44qol43q1f@resize_w640_nl.webp',
  GC21: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtt1ma62cbnl30@resize_w640_nl.webp',
  GC20: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtt7r0qj0wlk31@resize_w640_nl.webp',
  GC02: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtgk9fohoxdu21@resize_w640_nl.webp',
  GC27: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvd290oa9ybp93@resize_w640_nl.webp',
  GC18: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mt9eyzgpr5zc20@resize_w640_nl.webp',
  GC19: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mrwsocznd729c0@resize_w640_nl.webp',
  GC32: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtx8426qxb0j57@resize_w640_nl.webp',
  GC28: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mjjd8l0m41s4d3@resize_w640_nl.webp',
  GC04: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-mv8f1p5ue7m1c2@resize_w640_nl.webp',
  GC05: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mkizyko019tu1d@resize_w640_nl.webp',
  GC06: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-miwm4ruqoyrm8b@resize_w640_nl.webp',
  GC07: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mkdq97rl2l1gb0@resize_w640_nl.webp',
  GC09: 'https://down-vn.img.susercontent.com/file/vn-11134207-23010-wivaffueyhmv26@resize_w640_nl.webp',
  HQ05: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvcom8mx1nut9b@resize_w640_nl.webp',
  HQ20: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m4log80ne44wab@resize_w640_nl.webp',
  HQ15: 'https://down-vn.img.susercontent.com/file/sg-11134201-8258u-mvv9eixo1loh5e@resize_w640_nl.webp',
  HQ13: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-miojdorkekncac@resize_w640_nl.webp',
  HQ08: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mu7z3q0bq9z9bc@resize_w640_nl.webp',
  HQ14: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mupu0jcvkjr9c5@resize_w640_nl.webp',
  HQ18: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mplqbkaem80c73@resize_w640_nl.webp',
  HQ07: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvcp9yktsxz7b7@resize_w640_nl.webp',
  HQ16: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mot1bsqgp0r017@resize_w640_nl.webp',
  HQ17: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mpx2siarkcnjfa@resize_w640_nl.webp',
  HQ19: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mu2zy8ztacque9@resize_w640_nl.webp',
  HQ21: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-m0b8urtw2zdb0b@resize_w640_nl.webp',
  HQ06: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvcqipq5igaxfc@resize_w640_nl.webp',
  HQ22: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0hn6d0xjlan91@resize_w640_nl.webp',
  HQ23: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mohmxse2rthr78@resize_w640_nl.webp',
  HD13: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvqrzu2nc4cle3@resize_w640_nl.webp',
  HD14: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvqrzubaibd637@resize_w640_nl.webp',
  HD10: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvoe0erk37cy79@resize_w640_nl.webp',
  HD15: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mqk7r5gdreocab@resize_w640_nl.webp',
  HD16: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mueoiyaogohx82@resize_w640_nl.webp',
  HD20: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mmzy2r5g4zcx0f@resize_w640_nl.webp',
  HD25: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mjr6s4azwtfm55@resize_w640_nl.webp',
  HD26: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mra15i80yghz98@resize_w640_nl.webp',
  HD21: 'https://down-vn.img.susercontent.com/file/bf53a3423385a501d52dd1f203b26765@resize_w640_nl.webp',
  HD17: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mjfbpezm7xmtaf@resize_w640_nl.webp',
  HD18: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvqrzu2nncw059@resize_w640_nl.webp',
  HD01: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lqaeiic8j6qad8@resize_w640_nl.webp',
  HD19: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-ly3kbum8y2tfe8@resize_w640_nl.webp',
  HD22: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lryelnm0frfdbd@resize_w640_nl.webp',
  HD27: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0wr0u2zf86n6e@resize_w640_nl.webp',
  HD02: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mivd3v3qicxv0f@resize_w640_nl.webp',
  HD03: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mivcr2eeir5y1b@resize_w640_nl.webp',
  HD04: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mj270uswcq9u7e@resize_w640_nl.webp',
  HD05: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-mu3y62b839qec1@resize_w640_nl.webp',
  HD23: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi5qovdywsubec@resize_w640_nl.webp',
  HD24: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lpa5hkj3sqby0e@resize_w640_nl.webp',
  MU01: 'https://down-vn.img.susercontent.com/file/sg-11134201-22120-ddlqo6mm3klvb3@resize_w640_nl.webp',
  MU09: 'https://down-vn.img.susercontent.com/file/sg-11134201-22110-bu64fh5zmxjvfe@resize_w640_nl.webp',
  MU11: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m2ua2bnhsoog0a@resize_w640_nl.webp',
  MU15: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m50bsh0dyugof8@resize_w640_nl.webp',
  MU16: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mucwafqqg9vk32@resize_w640_nl.webp',
  MU14: 'https://down-vn.img.susercontent.com/file/871c3892b5fef4ce6e7b50f7da676727@resize_w640_nl.webp',
  MU12: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-muvr6i8ocwle58@resize_w640_nl.webp',
  MU13: 'https://down-vn.img.susercontent.com/file/sg-11134201-82591-mtkj7mfz4m4i3d@resize_w640_nl.webp',
  MU02: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m56j9s2pz5s314@resize_w640_nl.webp',
  MU03: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-londhqtugf9s09@resize_w640_nl.webp',
  MU17: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mgf2pbdf7g2464@resize_w640_nl.webp',
  MU04: 'https://down-vn.img.susercontent.com/file/sg-11134201-7rfi8-m3biegnw0yljb7@resize_w640_nl.webp',
  MU10: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0obozu2iqr1a6@resize_w640_nl.webp',
  MU18: 'https://down-vn.img.susercontent.com/file/sg-11134201-824j8-mpu4ja9t2bkdd0@resize_w640_nl.webp',
  MU19: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m947mn0db3if91@resize_w640_nl.webp',
  TY01: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mva8xfk2598p75@resize_w640_nl.webp',
  TY02: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mq7jh78nf3sy21@resize_w640_nl.webp',
  TY13: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-ml7cnetes2yp5c@resize_w640_nl.webp',
  TY20: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lyazv71fvy3155@resize_w640_nl.webp',
  TY23: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-moklf6uboyks20@resize_w640_nl.webp',
  TY24: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lxfp85juq7kp03@resize_w640_nl.webp',
  TY07: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0vj9xgc2nzh1a@resize_w640_nl.webp',
  TY25: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0imrkof5wbxc4@resize_w640_nl.webp',
  TY08: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m3mcjq2anz5o0e@resize_w640_nl.webp',
  TY21: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-msmln9zqp5vs8e@resize_w640_nl.webp',
  TY14: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi2ucd76gr9j5a@resize_w640_nl.webp',
  TY03: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mfavsv48vlsd12@resize_w640_nl.webp',
  TY09: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mqfmjxk5immj68@resize_w640_nl.webp',
  TY18: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mumz245xoc1u99@resize_w640_nl.webp',
  TY15: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-ms5gq5potngkb4@resize_w640_nl.webp',
  TY04: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lm5z34ixauoveb@resize_w640_nl.webp',
  TY10: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvna5v9srci1a5@resize_w640_nl.webp',
  TY11: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mu9100gps6bs26@resize_w640_nl.webp',
  TY16: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-muy951soyoeh67@resize_w640_nl.webp',
  TY17: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lqzqrg2ac715b6@resize_w640_nl.webp',
  TY19: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mulxw4l8sgsi15@resize_w640_nl.webp',
  TY22: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m26tbamsmd9u19@resize_w640_nl.webp',
  TY26: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mntmg900datk3e@resize_w640_nl.webp',
  TY27: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mqfwmt32dcsg3c@resize_w640_nl.webp',
  TT03: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-muz3zumq5ipz92@resize_w640_nl.webp',
  TT22: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mh78ulif5z4ed3@resize_w640_nl.webp',
  TT27: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lm4aybp4fuu70c@resize_w640_nl.webp',
  TT01: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mikk7t5eg3k24d@resize_w640_nl.webp',
  TT02: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi13uhal5eyra1@resize_w640_nl.webp',
  TT04: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mgyto3ibzmks3b@resize_w640_nl.webp',
  TT13: 'https://down-vn.img.susercontent.com/file/vn-11134201-23020-j3rmh5a581nvd2@resize_w640_nl.webp',
  TT28: 'https://down-vn.img.susercontent.com/file/vn-11134201-7qukw-lk91f6fo5va46e@resize_w640_nl.webp',
  TT05: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-msl85td2ptl653@resize_w640_nl.webp',
  TT23: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mubkwtim2lmo00@resize_w640_nl.webp',
  TT33: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mj26iokhiygwa3@resize_w640_nl.webp',
  TT14: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m28snjftbjjo35@resize_w640_nl.webp',
  TT12: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvrm6mjpk16w9f@resize_w640_nl.webp',
  TT15: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mgg77r5p0xsd85@resize_w640_nl.webp',
  TT24: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lnl61zlblcrx1e@resize_w640_nl.webp',
  TT30: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mlzwolez3sw0f0@resize_w640_nl.webp',
  TT32: 'https://down-vn.img.susercontent.com/file/sg-11134201-81zuu-mihctorvkb2877@resize_w640_nl.webp',
  TT16: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mv5kbshmxfr7e5@resize_w640_nl.webp',
  TT17: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvpq843enwu891@resize_w640_nl.webp',
  TT25: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lynyjnfkc4el38@resize_w640_nl.webp',
  TT26: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mghly0sipo2297@resize_w640_nl.webp',
  TT29: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lmpuyzhxas4f86@resize_w640_nl.webp',
  TT18: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lxrsw9nnv93t46@resize_w640_nl.webp',
  TT19: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m2h01fiaguk435@resize_w640_nl.webp',
  TT20: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m2wcfhh8h8naae@resize_w640_nl.webp',
  TT31: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mjsleu6226mc4b@resize_w640_nl.webp',
  KB01: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lpw4c47kdmbb84@resize_w640_nl.webp',
  KB02: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m385y7paqcrl07@resize_w640_nl.webp',
  KB03: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvpu9qz4trewa2@resize_w640_nl.webp',
  TH01: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mmyt7egaw4ck5b@resize_w640_nl.webp',
  TH06: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m7fiwre9xa7w8b@resize_w640_nl.webp',
  TH09: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mimgq1moy3ur67@resize_w640_nl.webp',
  TH20: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mt9p1tugq8zmf3@resize_w640_nl.webp',
  TH02: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtf79lhdbrb688@resize_w640_nl.webp',
  TH17: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mo9l61l9abyf00@resize_w640_nl.webp',
  TH18: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mqxnl0i6hhc598@resize_w640_nl.webp',
  TH10: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-muefb8nmbhmqbc@resize_w640_nl.webp',
  TH13: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m6xsdburjh2wdc@resize_w640_nl.webp',
  TH21: 'https://down-vn.img.susercontent.com/file/14f2954f1afc597bfa5d1328d55aff47@resize_w640_nl.webp',
  TH14: 'https://down-vn.img.susercontent.com/file/e174c16e35faa5c0e7fa88c21428ed7b@resize_w640_nl.webp',
  TH24: 'https://down-vn.img.susercontent.com/file/sg-11134201-7ra31-m4g80aoa2gma75@resize_w640_nl.webp',
  TH03: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtf5vm8lzvns9a@resize_w640_nl.webp',
  TH07: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m5xywnnuqp4oc5@resize_w640_nl.webp',
  TH25: 'https://down-vn.img.susercontent.com/file/sg-11134201-820mo-mnoe4za7711k21@resize_w640_nl.webp',
  TH04: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lv08proz3s0qac@resize_w640_nl.webp',
  TH11: 'https://down-vn.img.susercontent.com/file/4b6423e5d1a23bdbb084d40b29f5922f@resize_w640_nl.webp',
  TH15: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lzg9n1jsd7wt7c@resize_w640_nl.webp',
  TH16: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lz0oectiduox4f@resize_w640_nl.webp',
  TH22: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mcsv9hb7y3rwc4@resize_w640_nl.webp',
  TH23: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-ltkeemukskct1f@resize_w640_nl.webp',
  TH26: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m8youwix7dqcf4@resize_w640_nl.webp',
  LX01: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-muix87s1e32812@resize_w640_nl.webp',
  LX02: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mv9ripbn67szbe@resize_w640_nl.webp',
  LX03: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-muq8aiikfv9jca@resize_w640_nl.webp',
  LX04: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mu62q0zbzcaq25@resize_w640_nl.webp',
  LX07: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-muwxfjnlfnyf78@resize_w640_nl.webp',
  LX08: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-mv3ioe90fyf8b6@resize_w640_nl.webp',
  LX05: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mt99gp3bc4cqf7@resize_w640_nl.webp',
  LX06: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mun8bmee4ef4c1@resize_w640_nl.webp',
  LX09: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mgpa9b1tmryi3e@resize_w640_nl.webp',
  BE11: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtapbypcevpm23@resize_w640_nl.webp',
  BE09: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mixbbp3108hue5@resize_w640_nl.webp',
  BE10: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mt2mwxg95p8hd1@resize_w640_nl.webp',
  BE12: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtap6b57mrk20a@resize_w640_nl.webp',
  BE13: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mkkm40c04p3a9c@resize_w640_nl.webp',
  BE14: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-moh68j6ikkqz66@resize_w640_nl.webp',
  BE01: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtqmj3r85af6c9@resize_w640_nl.webp',
  BE05: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mv1ofsaxacqy8b@resize_w640_nl.webp',
  BE02: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-mu3bd4nz2i9v83@resize_w640_nl.webp',
  BE03: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-muvsl8mbwop30a@resize_w640_nl.webp',
  BE04: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-muua2iffbqwxe4@resize_w640_nl.webp',
  VH19: 'https://down-vn.img.susercontent.com/file/sg-11134201-22110-epoi0cmih9jv86@resize_w640_nl.webp',
  VH15: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mgnxfnko6xoq51@resize_w640_nl.webp',
  VH14: 'https://down-vn.img.susercontent.com/file/sg-11134201-7rd6k-m7146pf9uhak62@resize_w640_nl.webp',
  VH21: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m2gtrmpryy7o57@resize_w640_nl.webp',
  VH11: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mgivgx3vkftb86@resize_w640_nl.webp',
  VH24: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m9odk06msll056@resize_w640_nl.webp',
  VH16: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m3g3nssf79ns74@resize_w640_nl.webp',
  VH02: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvhmnyzmxkhzdb@resize_w640_nl.webp',
  VH12: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvd54nndou8266@resize_w640_nl.webp',
  VH01: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvd3y9cbk6bpea@resize_w640_nl.webp',
  VH03: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvda2e1gxloh08@resize_w640_nl.webp',
  VH07: 'https://down-vn.img.susercontent.com/file/sg-11134201-822xc-mi5h4wcaqrk35c@resize_w640_nl.webp',
  VH08: 'https://down-vn.img.susercontent.com/file/sg-11134201-8225b-mhm9ophk9tz403@resize_w640_nl.webp',
  VH17: 'https://down-vn.img.susercontent.com/file/vn-11134201-7r98o-lqsx5xvb438f43@resize_w640_nl.webp',
  VH20: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-muopnb6xcmwx26@resize_w640_nl.webp',
  VH22: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mnsn1b0ww7wkd3@resize_w640_nl.webp',
  VH23: 'https://down-vn.img.susercontent.com/file/sg-11134201-7rdyv-m1jx6chji5bq85@resize_w640_nl.webp',
  DL01: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mibd6kj9zqwx3c@resize_w640_nl.webp',
  DL02: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtjommg3xp1dee@resize_w640_nl.webp',
  DL03: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-msz3dc85kqh2d6@resize_w640_nl.webp',
  DL04: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtqgc2nefx8ie9@resize_w640_nl.webp',
  DL05: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mr90gpp4gq2p89@resize_w640_nl.webp',
  DL06: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-m08enreweprhf5@resize_w640_nl.webp',
  DL07: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mulhd3ohombk82@resize_w640_nl.webp',
  DL08: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lytnw4c6wq7577@resize_w640_nl.webp',
  DL09: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-murfeb4sotmoff@resize_w640_nl.webp',
  DL10: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0y82vl1aib146@resize_w640_nl.webp',
  DL11: 'https://down-vn.img.susercontent.com/file/bd3aabe7595b2265ed9cda56a5d9b0be@resize_w640_nl.webp',
  DL12: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m1h9c6l1suvnbd@resize_w640_nl.webp',
  DL13: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0ykqbc6hcml9c@resize_w640_nl.webp',
  DL14: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m3ooyf8d0fjcad@resize_w640_nl.webp',
  DL17: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-muavib87insxe0@resize_w640_nl.webp',
  DL18: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mutbzq4xr5z750@resize_w640_nl.webp',
  DT01: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mv3ejvsroh6s85@resize_w640_nl.webp',
  DT02: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvhhw9zfho92b6@resize_w640_nl.webp',
  DT03: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-m04luo9c3slr77@resize_w640_nl.webp',
  DT04: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvm00lhvhbm06f@resize_w640_nl.webp',
  DT05: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-m07jsgkdl3hp3c@resize_w640_nl.webp',
  DT06: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mhujopouqyo6c0@resize_w640_nl.webp',
  DT07: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lzrwq2ev9py935@resize_w640_nl.webp',
  DT08: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mu3qdsr39ma234@resize_w640_nl.webp',
  DT09: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mufsyt6upamf03@resize_w640_nl.webp',
  DT12: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mv9rcrt7pr0qef@resize_w640_nl.webp',
  DT13: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mdd3a92ywp0tac@resize_w640_nl.webp',
  DT14: 'https://down-vn.img.susercontent.com/file/sg-11134201-8227o-mhsgfjc0d7nobf@resize_w640_nl.webp',
  DT15: 'https://down-vn.img.susercontent.com/file/sg-11134201-22110-h04zca5glsjv93@resize_w640_nl.webp',
  DT17: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m35182lcrx9542@resize_w640_nl.webp',
  DT18: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi2ojqb2hclda0@resize_w640_nl.webp',
  DT19: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-miiy79c29gxy41@resize_w640_nl.webp',
  DT20: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mufq2ejl8ruo32@resize_w640_nl.webp',
  DT21: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mujeti4fgc1v55@resize_w640_nl.webp',
  DT22: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m1v00f9ofqkz38@resize_w640_nl.webp',
  DT23: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mjh9mgwa2g3na5@resize_w640_nl.webp',
  DT24: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mu3s6vy7so3la2@resize_w640_nl.webp',
  DT25: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-mux6m103ubd11c@resize_w640_nl.webp',
  DT26: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-miwgjk2bjdvr74@resize_w640_nl.webp',
  TT41: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mjcs78gqxypv31@resize_w640_nl.webp',
  TT42: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m32whw4soqnkb0@resize_w640_nl.webp',
  TT43: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mifd2gj415365f@resize_w640_nl.webp',
  TT44: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m4qbbeb1kp0g17@resize_w640_nl.webp',
  TT45: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mht9ioq49mv407@resize_w640_nl.webp',
  GD01: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mlltpuuwn9j7be@resize_w640_nl.webp',
  GD02: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mcy69s0hbot865@resize_w640_nl.webp',
  GD03: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lpqgiodb6ok2fe@resize_w640_nl.webp',
  GD04: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mhbowptkinm242@resize_w640_nl.webp',
  GD05: 'https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-ljnnwo61uy9ub0@resize_w640_nl.webp',
  GD06: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lykbc958o66l74@resize_w640_nl.webp',
  GD07: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lyi870fu2hxpb0@resize_w640_nl.webp',
  GD08: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvv5r25fvl6o1f@resize_w640_nl.webp',
  GD09: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mw5o1e5tbw258c@resize_w640_nl.webp',
  GD10: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mu1r0ltojqbr2e@resize_w640_nl.webp',
  GD11: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lymk9avoh40x0f@resize_w640_nl.webp',
  GD13: 'https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-lf7nz52qtxfu66@resize_w640_nl.webp',
  GD14: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvfr0y91ai9y24@resize_w640_nl.webp',
  GD15: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mnqhonvx5lacec@resize_w640_nl.webp',
  GD16: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m9zcijzu9xfm4c@resize_w640_nl.webp',
  GD17: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-m06s9aqzlqbz07@resize_w640_nl.webp',
  GD18: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lz39kx8ka6314b@resize_w640_nl.webp',
  GD19: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-mv118pd70zr5c9@resize_w640_nl.webp',
  GD20: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0dz4hw2xzf3fa@resize_w640_nl.webp',
  GD21: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi6qq9mn3dvqc2@resize_w640_nl.webp',
  BD01: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mv1r6twrpkp212@resize_w640_nl.webp',
  BD02: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lnipsqjwjsh90c@resize_w640_nl.webp',
  BD03: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m2gux41coble91@resize_w640_nl.webp',
  BD04: 'https://down-vn.img.susercontent.com/file/a20bb5a9c65873cfa2ade948c6ab682c@resize_w640_nl.webp',
  BD05: 'https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-lhj70iwzacn964@resize_w640_nl.webp',
  BD06: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvicq87gkaveaf@resize_w640_nl.webp',
  BD07: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-m07icchwzgfhcd@resize_w640_nl.webp',
  BD08: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mie17g7x5mv4f0@resize_w640_nl.webp',
  BD09: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-luf3s0s81grj98@resize_w640_nl.webp',
  BD10: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-metqjdh8onba82@resize_w640_nl.webp',
  BD11: 'https://down-vn.img.susercontent.com/file/4c744029ef792bbbe61574170c48de66@resize_w640_nl.webp',
  BD12: 'https://down-vn.img.susercontent.com/file/vn-11134211-7r98o-ls1mvr9iai6x22@resize_w640_nl.webp',
  BD13: 'https://down-vn.img.susercontent.com/file/sg-11134201-7rbne-lqq0nmw7i8ci8e@resize_w640_nl.webp',
  BD14: 'https://down-vn.img.susercontent.com/file/vn-11134211-7qukw-lf82656q5m539e@resize_w640_nl.webp',
  BE15: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mcq2qu2y47tode@resize_w640_nl.webp',
  BE16: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mw5g3l8ovyfk83@resize_w640_nl.webp',
  BE17: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-mulmplnd7t3a90@resize_w640_nl.webp',
  BE18: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mmsgeu6uus5g05@resize_w640_nl.webp',
  BE19: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mulzcagmvcp3d8@resize_w640_nl.webp',
  BE20: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mu7wxm3aebk141@resize_w640_nl.webp',
  BE21: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m3c4zbbno0iw9c@resize_w640_nl.webp',
  BE22: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtap12ckd5aeec@resize_w640_nl.webp',
  BE23: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mfs2stjwqj9m5f@resize_w640_nl.webp',
  BE24: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0xwd6sukh7z7e@resize_w640_nl.webp',
  BE25: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m2vwbkvqw0je64@resize_w640_nl.webp',
  BE26: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mfbam7nrbrprd8@resize_w640_nl.webp',
  BE27: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m47akw0yrkog78@resize_w640_nl.webp',
  BE28: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mv5v19ttzmyr22@resize_w640_nl.webp',
  BE29: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m31lks7dhp1if5@resize_w640_nl.webp',
  BE30: 'https://down-vn.img.susercontent.com/file/sg-11134201-825aj-mv2pr0lpl7ux6e@resize_w640_nl.webp',
  BE31: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvfxf438bax277@resize_w640_nl.webp',
  BE32: 'https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-lkj25s292wf024@resize_w640_nl.webp',
  BE33: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mgql6rhlc8p73d@resize_w640_nl.webp',
  BE34: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mv4sqjybgcuc04@resize_w640_nl.webp',
  BE35: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lylr8v2z9iu913@resize_w640_nl.webp',
  BE36: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-miebc4wiz2806e@resize_w640_nl.webp',
  BE37: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mgqqt5vlbrbe1f@resize_w640_nl.webp',
  BE39: 'https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-livuixgr8qmqd8@resize_w640_nl.webp',
  BE40: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mqsyk1k3sgzz99@resize_w640_nl.webp',
  BE41: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvh7iv2kj8xu9b@resize_w640_nl.webp',
  BE42: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mjywy8l7moee13@resize_w640_nl.webp',
  BE43: 'https://down-vn.img.susercontent.com/file/sg-11134253-824jg-mf75l6j19a15b9@resize_w640_nl.webp',
  BE44: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mifkyxke15hf9f@resize_w640_nl.webp',
  BE45: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lzssmx39qhql4f@resize_w640_nl.webp',
  GC33: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvpi3as9mih4c8@resize_w640_nl.webp',
  GC34: 'https://down-vn.img.susercontent.com/file/vn-11134201-7r98o-ln4edd97oyqg76@resize_w640_nl.webp',
  GC35: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m4k6nd16e3jk95@resize_w640_nl.webp',
  GC36: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvnalgoga9s795@resize_w640_nl.webp',
  GC37: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mlxa15e66lfn1b@resize_w640_nl.webp',
  HQ24: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m3k0i65dqe9466@resize_w640_nl.webp',
  HQ25: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mw8a3k5w7ytt37@resize_w640_nl.webp',
  HQ26: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-m07kgh5se8dpbe@resize_w640_nl.webp',
  HQ27: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvr4i57316v69b@resize_w640_nl.webp',
  HQ28: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvpvv95s5fyc95@resize_w640_nl.webp',
  HQ29: 'https://down-vn.img.susercontent.com/file/sg-11134201-8258n-mvvoony8gjrc47@resize_w640_nl.webp',
  HQ30: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi3z3wk68002b2@resize_w640_nl.webp',
  MU20: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mi2pydac2fpfc8@resize_w640_nl.webp',
  MU21: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m1i54ti6goybf9@resize_w640_nl.webp',
  MU22: 'https://down-vn.img.susercontent.com/file/sg-11134201-7rcc3-lttkdunm38zq01@resize_w640_nl.webp',
  MU23: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mux8pvyrqrcx4a@resize_w640_nl.webp',
  MU24: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m3qgj5iywejs6d@resize_w640_nl.webp',
  MU25: 'https://down-vn.img.susercontent.com/file/805f6b75a5184b5e196d0426730c5b4e@resize_w640_nl.webp',
  MU26: 'https://down-vn.img.susercontent.com/file/d0c77c7d5144ca1d664bd3bf03300676@resize_w640_nl.webp',
  MU27: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mqjwnvxz1o97dc@resize_w640_nl.webp',
  MU28: 'https://down-vn.img.susercontent.com/file/414db4430bcb0c3438341e55a27b8406@resize_w640_nl.webp',
  HD28: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvpis1gl6akoe5@resize_w640_nl.webp',
  HD29: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m95opgt9stxj5a@resize_w640_nl.webp',
  HD30: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mrx1egbfpb7le1@resize_w640_nl.webp',
  HD31: 'https://down-vn.img.susercontent.com/file/sg-11134253-7rdxs-mboehwxd20mf5b@resize_w640_nl.webp',
  HD32: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mdmqxbbyvt0xab@resize_w640_nl.webp',
  HD33: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lzfpslfkls2566@resize_w640_nl.webp',
  HD34: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvoe0erk37cy79@resize_w640_nl.webp',
  HD35: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m1wgo9bgr5g372@resize_w640_nl.webp',
  HD36: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m8vpo98j1z7m1a@resize_w640_nl.webp',
  HD37: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m8plfvh78io290@resize_w640_nl.webp',
  HD38: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lrsgmjp6zutgce@resize_w640_nl.webp',
  HD39: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mmeizxd9cyrlf2@resize_w640_nl.webp',
  TY28: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mj6ugg1gmxoi8b@resize_w640_nl.webp',
  TY29: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m421tws7emmfde@resize_w640_nl.webp',
  TY30: 'https://down-vn.img.susercontent.com/file/vn-11134201-7r98o-lncavj8bl3zu10@resize_w640_nl.webp',
  TY31: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvnar3ana58i75@resize_w640_nl.webp',
  TY32: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m3mc7qb0gbs8b5@resize_w640_nl.webp',
  TY33: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mbmlex2dxoxzed@resize_w640_nl.webp',
  TY34: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-me741c0j1h507f@resize_w640_nl.webp',
  TY35: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mukhp40nl5vr79@resize_w640_nl.webp',
  TY36: 'https://down-vn.img.susercontent.com/file/sg-11134201-824h8-mptwiv0fmp6p4e@resize_w640_nl.webp',
  GD22: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mw5hvfk5vg224c@resize_w640_nl.webp',
  GD23: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0n82wmx7y7h1b@resize_w640_nl.webp',
  GD24: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mcu9d90cezpb0a@resize_w640_nl.webp',
  GD25: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mw0wx7hhvz0l58@resize_w640_nl.webp',
  GD26: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtguk4pzm4na60@resize_w640_nl.webp',
  GD27: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mlr9k251qqyq94@resize_w640_nl.webp',
  GD28: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mspbtxkt6k1y0a@resize_w640_nl.webp',
  GD29: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mjgf7edgp9fna2@resize_w640_nl.webp',
  GD30: 'https://down-vn.img.susercontent.com/file/sg-11134201-82586-mw2bp7kne51cf8@resize_w640_nl.webp',
  GD31: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mw57tkjqpame5a@resize_w640_nl.webp',
  GD32: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mrl2i5d41xjb3a@resize_w640_nl.webp',
  GD33: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mqzjz5t9ngg2d4@resize_w640_nl.webp',
  GD34: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvbfnlq2z5e281@resize_w640_nl.webp',
  GD35: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lza0yi47yaml08@resize_w640_nl.webp',
  GD36: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mt0gsr1dj020df@resize_w640_nl.webp',
  GD37: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m8om4h30pd1g81@resize_w640_nl.webp',
  GD38: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mw6qsrfh9w5h2b@resize_w640_nl.webp',
  GD39: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-ml5yufrnnll49a@resize_w640_nl.webp',
  GD40: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mscl0udclgqxa1@resize_w640_nl.webp',
  GD41: 'https://down-vn.img.susercontent.com/file/sg-11134201-8262m-mlxqv3qcxk3oa2@resize_w640_nl.webp',
  KB04: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m3913gam1gq488@resize_w640_nl.webp',
  KB05: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mw3seskqdibv84@resize_w640_nl.webp',
  KB06: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mj0y97v3x3phdf@resize_w640_nl.webp',
  BD15: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mu0gquk09khz6d@resize_w640_nl.webp',
  BD16: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mntqcpx1j75t8b@resize_w640_nl.webp',
  VH25: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lnve31fu2f3h1c@resize_w640_nl.webp',
  VH26: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mfdtk0ma3pxla0@resize_w640_nl.webp',
  VH27: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-mu9ezsm5y4g42d@resize_w640_nl.webp',
  TH27: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lmk458zvhc6707@resize_w640_nl.webp',
  TH28: 'https://down-vn.img.susercontent.com/file/sg-11134201-22100-ghe6lvenr2iv07@resize_w640_nl.webp',
  TH29: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-moanr7gafvnz8a@resize_w640_nl.webp',
  TH30: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-mt59z0fbjbiic7@resize_w640_nl.webp',
  TH31: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lyzzrp0h70wd40@resize_w640_nl.webp',
  TH32: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mt2lsdgml7nk8e@resize_w640_nl.webp',
  TH33: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvmmaj1flekk80@resize_w640_nl.webp',
  TH34: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-meo41aa5ewavec@resize_w640_nl.webp',
  TH35: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtf1asepv11e53@resize_w640_nl.webp',
  DL19: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mhc4exrdp8ge6d@resize_w640_nl.webp',
  DL20: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mjj1k46e1jpe4f@resize_w640_nl.webp',
  DL21: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mhkey5uubf9ka1@resize_w640_nl.webp',
  DL22: 'https://down-vn.img.susercontent.com/file/sg-11134201-822yd-mi7g6s7lwe105c@resize_w640_nl.webp',
  DT27: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-miocrpso6l1k65@resize_w640_nl.webp',
  DT28: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mw6sr0vziu4xf2@resize_w640_nl.webp',
  DT29: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvbj8d90agw447@resize_w640_nl.webp',
  DT30: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mulxvjf6x9fr5a@resize_w640_nl.webp',
  TT46: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m7xt9jpjnbzi87@resize_w640_nl.webp',
  TT47: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mg4mx712emml6f@resize_w640_nl.webp',
  TT48: 'https://down-vn.img.susercontent.com/file/vn-11134201-7r98o-lqbva54sqq0n6c@resize_w640_nl.webp',
  LX10: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mu4thwxyv9j62b@resize_w640_nl.webp',
  LX11: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mgn77mlhgh738a@resize_w640_nl.webp',
  LX12: 'https://down-vn.img.susercontent.com/file/sg-11134201-82592-mvmxpuy5e0p239@resize_w640_nl.webp',
  LX13: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-musnmvf9y61536@resize_w640_nl.webp',
  LX14: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-muysft7lgjk365@resize_w640_nl.webp',
  LX15: 'https://down-vn.img.susercontent.com/file/sg-11134201-8257v-muemsykdb4e902@resize_w640_nl.webp',
  LX16: 'https://down-vn.img.susercontent.com/file/vn-11134201-81ztc-muitwssehkhw2d@resize_w640_nl.webp',
  BE46: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mn64tlii51c005@resize_w640_nl.webp',
  BE47: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mtaoghm70mblb8@resize_w640_nl.webp',
  BE48: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mv334wlordah46@resize_w640_nl.webp',
  BE49: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mrmsx0xsba4h19@resize_w640_nl.webp',
  BE50: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mhjvtqdodo9271@resize_w640_nl.webp',
  BE51: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvlz4fbnri825a@resize_w640_nl.webp',
};
const NHOM=[{"id": "gc", "icon": "👑", "ten": "Giỏ & Hộp Quà Cao Cấp"}, {"id": "dl", "icon": "🏮", "ten": "Đèn Lồng Tết"}, {"id": "dt", "icon": "🎊", "ten": "Dây Treo, Câu Đối, Decal"}, {"id": "hq", "icon": "🎁", "ten": "Bánh Kẹo & Hộp Quà"}, {"id": "hd", "icon": "🥜", "ten": "Hạt Dinh Dưỡng"}, {"id": "mu", "icon": "🍬", "ten": "Mứt, Trái Cây Sấy & Đồ Khô"}, {"id": "ty", "icon": "🍵", "ten": "Trà, Ấm Chén & Yến"}, {"id": "tt", "icon": "🌸", "ten": "Hoa, Đèn LED & Bình Gốm"}, {"id": "kb", "icon": "🍽️", "ten": "Khay & Đĩa Mời Khách"}, {"id": "gd", "icon": "🍲", "ten": "Gia Dụng Đón Tết"}, {"id": "bd", "icon": "🍽️", "ten": "Bát Đĩa, Hũ & Khăn Bàn"}, {"id": "th", "icon": "🕯️", "ten": "Bàn Thờ & Đồ Lễ"}, {"id": "lx", "icon": "🧧", "ten": "Bao Lì Xì"}, {"id": "be", "icon": "👘", "ten": "Áo Dài Cả Nhà"}, {"id": "vh", "icon": "🧺", "ten": "Vỏ Hộp, Túi & Giỏ"}];
const MO_TA_NHOM={"gc": "Giỏ, hộp quà từ 500K biếu sếp, đối tác, bố mẹ.", "dl": "Đèn lồng treo nhà, treo cây, treo cửa hàng.", "dt": "Liễn, câu đối, decal, quạt, dây pháo giả trang trí Tết 2027.", "hq": "Bánh, kẹo, hộp quà bán chạy để biếu và mời khách.", "hd": "Hạt và set hạt cho khay Tết hoặc làm quà.", "mu": "Mứt, ô mai, trái cây sấy, đồ khô bày khay.", "ty": "Trà, ấm chén, yến biếu bố mẹ, sếp, đối tác.", "tt": "Hoa, cành đào mai, đèn LED, bình gốm cho nhà có Tết.", "kb": "Khay mứt, đĩa tầng bày bánh kẹo.", "gd": "Nồi lẩu, bếp nướng, nồi chiên, cây lau nhà, thảm, khuôn bánh chưng.", "bd": "Bộ bát đĩa, hũ thủy tinh đựng mứt, khăn trải bàn đón khách.", "th": "Nhang, nước bao sái, đồ thờ dọn bàn thờ cuối năm.", "lx": "Bao lì xì Đinh Mùi 2027.", "be": "Áo dài Tết cho nữ, nam, mẹ, bé. Chọn cỡ trên Shopee.", "vh": "Vỏ hộp, túi, giỏ để tự gói quà, không gồm quà bên trong. Xem kỹ phân loại trước khi đặt."};
const SAN_PHAM=[
  {"ma": "GC11", "nhom": "gc", "ten": "Set quà Tết saffron, mật ong, táo đỏ Kingdom Herb", "gia": 804000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "GC12", "nhom": "gc", "ten": "Bộ quà Tết saffron mật ong Kingdom Herb", "gia": 734000, "sao": "5.0", "ban": "2k+", "anh": ""},
  {"ma": "GC14", "nhom": "gc", "ten": "Bộ ấm trà cao cấp biếu sếp, bố kèm hộp", "gia": 989000, "sao": "4.7", "ban": "1k+", "anh": ""},
  {"ma": "GC22", "nhom": "gc", "ten": "Set quà hạt Nam Quốc Hưng Khởi TANU NUTS", "gia": 679000, "sao": "4.9", "ban": "795", "anh": ""},
  {"ma": "GC13", "nhom": "gc", "ten": "Bộ quà trà Shan Tuyết và trầm Hoàng Đan Tea hộp gỗ", "gia": 1028000, "sao": "4.8", "ban": "529", "anh": ""},
  {"ma": "GC30", "nhom": "gc", "ten": "Hộp quà Tết 25 hũ yến Ngự Cung Yến 70ml", "gia": 1601100, "sao": "5.0", "ban": "320", "anh": ""},
  {"ma": "GC17", "nhom": "gc", "ten": "Hộp quà Đại Đoàn Kết trà Shan Tuyết, mật ong rừng", "gia": 1350000, "sao": "5.0", "ban": "282", "anh": ""},
  {"ma": "GC01", "nhom": "gc", "ten": "Giỏ quà Tết 2027 mây tre đan cao cấp", "gia": 556250, "sao": "5.0", "ban": "247", "anh": ""},
  {"ma": "GC29", "nhom": "gc", "ten": "Hộp quà Tết 15 hũ yến Ngự Cung Yến 70ml", "gia": 1020220, "sao": "5.0", "ban": "246", "anh": ""},
  {"ma": "GC24", "nhom": "gc", "ten": "Sét quà Tết hộp cao cấp 1,25kg hạt", "gia": 855000, "sao": "4.9", "ban": "173", "anh": ""},
  {"ma": "GC31", "nhom": "gc", "ten": "Tổ yến tinh chế Yến Việt Tinh Hoa hộp quà 50–100g", "gia": 2100000, "sao": "5.0", "ban": "110", "anh": ""},
  {"ma": "GC26", "nhom": "gc", "ten": "4 hộp quà Tết Phúc Phồn Vinh Phạm Nguyên", "gia": 696150, "sao": "5.0", "ban": "89", "anh": ""},
  {"ma": "GC15", "nhom": "gc", "ten": "Set trà đinh nõn Hoà Tâm Hương 630g", "gia": 958000, "sao": "5.0", "ban": "86", "anh": ""},
  {"ma": "GC16", "nhom": "gc", "ten": "Set trà nõn tôm Bảo Nguyên Hương 630g", "gia": 758000, "sao": "5.0", "ban": "84", "anh": ""},
  {"ma": "GC25", "nhom": "gc", "ten": "Hộp quà Tết hạt Ngọc Châu Cát Tường", "gia": 1099000, "sao": "5.0", "ban": "77", "anh": ""},
  {"ma": "GC23", "nhom": "gc", "ten": "Set quà hạt Hưng Khởi đỏ TANU NUTS", "gia": 686000, "sao": "4.9", "ban": "74", "anh": ""},
  {"ma": "GC21", "nhom": "gc", "ten": "Set hạt điều KAZ Khởi Sắc", "gia": 517440, "sao": "5.0", "ban": "70", "anh": ""},
  {"ma": "GC20", "nhom": "gc", "ten": "Set hạt điều KAZ Thịnh Vượng", "gia": 899000, "sao": "4.9", "ban": "50", "anh": ""},
  {"ma": "GC02", "nhom": "gc", "ten": "Giỏ quà Tết mây tre hạt dinh dưỡng La'zen", "gia": 512500, "sao": "4.8", "ban": "20", "anh": ""},
  {"ma": "GC27", "nhom": "gc", "ten": "Thùng 4 hộp quà Tết Kinh Đô Lộc Phú Quý đỏ", "gia": 888300, "sao": "5.0", "ban": "18", "anh": ""},
  {"ma": "GC18", "nhom": "gc", "ten": "Hộp quà trà sen Tây Hồ 6 bông", "gia": 740000, "sao": "5.0", "ban": "15", "anh": ""},
  {"ma": "GC19", "nhom": "gc", "ten": "Hộp trà Shan Tuyết cổ thụ biếu sếp", "gia": 1476000, "sao": "4.9", "ban": "15", "anh": ""},
  {"ma": "GC32", "nhom": "gc", "ten": "Hộp quà hồng sâm KGC Jung Kwan Jang", "gia": 1820000, "sao": "4.8", "ban": "13", "anh": ""},
  {"ma": "GC28", "nhom": "gc", "ten": "Hộp quà Tết Diên Vị Ruufarm 6 món", "gia": 674000, "sao": "5.0", "ban": "10", "anh": ""},
  {"ma": "GC04", "nhom": "gc", "ten": "Giỏ quà Tết cao cấp V091 kèm yến sào", "gia": 899000, "sao": "5.0", "ban": "1", "anh": ""},
  {"ma": "GC05", "nhom": "gc", "ten": "Giỏ quà Tết cao cấp V031 kèm yến sào", "gia": 1119000, "sao": "5.0", "ban": "1", "anh": ""},
  {"ma": "GC06", "nhom": "gc", "ten": "Giỏ quà Tết cao cấp V041 kèm yến sào", "gia": 1199000, "sao": "5.0", "ban": "1", "anh": ""},
  {"ma": "GC07", "nhom": "gc", "ten": "Giỏ quà Tết cao cấp V001 kèm yến sào", "gia": 1200000, "sao": "5.0", "ban": "1", "anh": ""},
  {"ma": "GC09", "nhom": "gc", "ten": "Giỏ quà Tết bánh kẹo cao cấp", "gia": 1950000, "sao": "5.0", "ban": "1", "anh": ""},
  {"ma": "HQ05", "nhom": "hq", "ten": "Combo 3 hộp kẹo socola sữa Popit Phạm Nguyên", "gia": 92310, "sao": "5.0", "ban": "9k+", "anh": ""},
  {"ma": "HQ20", "nhom": "hq", "ten": "Hộp quà saffron nhụy hoa nghệ tây Jahan 0,5g", "gia": 230000, "sao": "4.9", "ban": "8k+", "anh": ""},
  {"ma": "HQ15", "nhom": "hq", "ten": "Kẹo Alpenliebe, Golia, Mentos nhiều vị", "gia": 23000, "sao": "4.9", "ban": "7k+", "anh": ""},
  {"ma": "HQ13", "nhom": "hq", "ten": "Bánh quy bơ Danisa hộp thiếc kèm túi xách", "gia": 88200, "sao": "5.0", "ban": "6k+", "anh": ""},
  {"ma": "HQ08", "nhom": "hq", "ten": "Bánh ChocoPie Orion, Nabati, Phạm Nguyên hộp 12 cái", "gia": 92000, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "HQ14", "nhom": "hq", "ten": "Bánh quy bơ Cosy Kinh Đô hộp quà Tết 2027", "gia": 73900, "sao": "5.0", "ban": "3k+", "anh": ""},
  {"ma": "HQ18", "nhom": "hq", "ten": "Hộp socola đồng tiền Chotico", "gia": 35000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "HQ07", "nhom": "hq", "ten": "6 hộp kẹo socola sữa Popit Tết Phạm Nguyên", "gia": 166158, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "HQ16", "nhom": "hq", "ten": "Kẹo dừa lá dứa Bến Tre hộp 48 viên", "gia": 30500, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "HQ17", "nhom": "hq", "ten": "Kẹo mút Chupa Chups trái cây gói lớn", "gia": 35000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "HQ19", "nhom": "hq", "ten": "Hộp quà trà sữa Phê La 6 ly", "gia": 173460, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "HQ21", "nhom": "hq", "ten": "Kẹo mút Alpenliebe hương sữa", "gia": 27350, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "HQ06", "nhom": "hq", "ten": "6 hộp kẹo dẻo thiên thạch Popit Phạm Nguyên", "gia": 170289, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "HQ22", "nhom": "hq", "ten": "Kẹo dẻo trái cây Top Fruit", "gia": 37000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "HQ23", "nhom": "hq", "ten": "Kẹo dẻo mix vị trái cây", "gia": 57920, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "HD13", "nhom": "hd", "ten": "Hạt macca sấy chín nứt vỏ", "gia": 85000, "sao": "4.9", "ban": "200k+", "anh": ""},
  {"ma": "HD14", "nhom": "hd", "ten": "Combo 1kg macca sấy Mẹ Rô", "gia": 310000, "sao": "4.9", "ban": "50k+", "anh": ""},
  {"ma": "HD10", "nhom": "hd", "ten": "Hạt điều rang muối xếp hộp 500g", "gia": 210000, "sao": "4.9", "ban": "40k+", "anh": ""},
  {"ma": "HD15", "nhom": "hd", "ten": "Granola siêu hạt macca TPNut 500g", "gia": 175000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "HD16", "nhom": "hd", "ten": "Hạt macca Đắk Lắk Hoàng Nguyên còn vỏ", "gia": 105000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "HD20", "nhom": "hd", "ten": "Hướng dương nguyên vị, vị dừa 30 gói", "gia": 156000, "sao": "4.9", "ban": "9k+", "anh": ""},
  {"ma": "HD25", "nhom": "hd", "ten": "Hạt dinh dưỡng mix 5 loại macca, óc chó, điều", "gia": 181350, "sao": "4.8", "ban": "7k+", "anh": ""},
  {"ma": "HD26", "nhom": "hd", "ten": "Ngũ cốc đậu đen, hạnh nhân, óc chó Damtuh 50 gói", "gia": 339000, "sao": "4.9", "ban": "7k+", "anh": ""},
  {"ma": "HD21", "nhom": "hd", "ten": "Hạt hướng dương tẩm vị dừa 1kg", "gia": 183900, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "HD17", "nhom": "hd", "ten": "Hạt macca Đắk Lắk size A Giọt Nắng", "gia": 149000, "sao": "4.9", "ban": "4k+", "anh": ""},
  {"ma": "HD18", "nhom": "hd", "ten": "Hạt macca nứt vỏ size VIP 500g", "gia": 175000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "HD01", "nhom": "hd", "ten": "Sét quà Tết hạt dinh dưỡng", "gia": 540000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "HD19", "nhom": "hd", "ten": "Mix 3 loại hạt dinh dưỡng loại A", "gia": 160000, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "HD22", "nhom": "hd", "ten": "Hướng dương vị dừa túi zip 450g", "gia": 59000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "HD27", "nhom": "hd", "ten": "Granola mix hạt siêu macca 500g", "gia": 139000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "HD02", "nhom": "hd", "ten": "Set quà hạt Mùa Vàng TANU NUTS", "gia": 679000, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "HD03", "nhom": "hd", "ten": "Set quà hạt Lạc Hồng TANU NUTS", "gia": 395000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "HD04", "nhom": "hd", "ten": "Hộp quà Tết các loại hạt Meganuts", "gia": 409000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "HD05", "nhom": "hd", "ten": "Hộp quà tặng hạt dinh dưỡng Nuts Gift", "gia": 340000, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "HD23", "nhom": "hd", "ten": "Hạt hướng dương rang củi 1kg", "gia": 75000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "HD24", "nhom": "hd", "ten": "Hướng dương vị dừa Thái Sơn 500g", "gia": 76000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "MU01", "nhom": "mu", "ten": "Kẹo mứt dâu tây, dâu tằm, me Đà Lạt", "gia": 20000, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "MU09", "nhom": "mu", "ten": "Hồng treo gió, hồng sấy dẻo 500g", "gia": 67620, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "MU11", "nhom": "mu", "ten": "Chà là khô Iran 1kg túi zip", "gia": 90000, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "MU15", "nhom": "mu", "ten": "Khô 3 vị mix: khô gà, khô heo, bò sợi 300g", "gia": 30000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "MU16", "nhom": "mu", "ten": "Khô gà lá chanh, bơ tỏi 2kg", "gia": 649250, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "MU14", "nhom": "mu", "ten": "Mứt bí dài 1kg", "gia": 48000, "sao": "4.7", "ban": "8k+", "anh": ""},
  {"ma": "MU12", "nhom": "mu", "ten": "Nho khô trộn ba màu 500g – 1kg", "gia": 69000, "sao": "4.9", "ban": "7k+", "anh": ""},
  {"ma": "MU13", "nhom": "mu", "ten": "Nho xanh sấy khô 1kg", "gia": 72800, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "MU02", "nhom": "mu", "ten": "Mứt đu đủ sợi 3 màu 500g – 1kg", "gia": 31000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "MU03", "nhom": "mu", "ten": "Ô mai, xí muội mix nhiều vị", "gia": 40000, "sao": "4.8", "ban": "3k+", "anh": ""},
  {"ma": "MU17", "nhom": "mu", "ten": "Combo khô gà lá chanh, heo tỏi, bơ tỏi", "gia": 175999, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "MU04", "nhom": "mu", "ten": "Ô mai đào nâu bổ Đà Lạt 500g", "gia": 45000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "MU10", "nhom": "mu", "ten": "Hồng dẻo, khoai dẻo, rau củ sấy tự chọn", "gia": 65000, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "MU18", "nhom": "mu", "ten": "Combo 10 gói khô bò, gà, heo sợi Fansipan", "gia": 120000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "MU19", "nhom": "mu", "ten": "Khô gà bơ tỏi Bếp Của Mẹ Onici 500g", "gia": 215260, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "TY01", "nhom": "ty", "ten": "Chè móc câu Tân Cương Thái Nguyên hộp quà", "gia": 160000, "sao": "5.0", "ban": "40k+", "anh": ""},
  {"ma": "TY02", "nhom": "ty", "ten": "Bộ trà Tân Cương & Shan Tuyết hộp gỗ", "gia": 484000, "sao": "5.0", "ban": "40k+", "anh": ""},
  {"ma": "TY13", "nhom": "ty", "ten": "Set yến viên baby tự chưng 10 gói Yến An", "gia": 455625, "sao": "5.0", "ban": "40k+", "anh": ""},
  {"ma": "TY20", "nhom": "ty", "ten": "Trà nõn tôm Thái Nguyên", "gia": 335327, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "TY23", "nhom": "ty", "ten": "Trà tấm Thái Nguyên 1kg", "gia": 129000, "sao": "4.7", "ban": "20k+", "anh": ""},
  {"ma": "TY24", "nhom": "ty", "ten": "Bộ ấm chén uống trà phòng khách", "gia": 319000, "sao": "4.8", "ban": "20k+", "anh": ""},
  {"ma": "TY07", "nhom": "ty", "ten": "Hộp quà yến chưng sẵn Thành Tâm Yến set 10 hũ", "gia": 909000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "TY25", "nhom": "ty", "ten": "Bộ ấm chén pha trà sứ cao cấp", "gia": 309000, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "TY08", "nhom": "ty", "ten": "Set hộp yến 18 hũ KhaDi Nest 70ml", "gia": 490400, "sao": "5.0", "ban": "6k+", "anh": ""},
  {"ma": "TY21", "nhom": "ty", "ten": "Trà đinh nõn Thái Nguyên", "gia": 635000, "sao": "4.9", "ban": "6k+", "anh": ""},
  {"ma": "TY14", "nhom": "ty", "ten": "Lọ yến chưng đường phèn Khánh Hòa Nutrition 70ml", "gia": 36000, "sao": "5.0", "ban": "5k+", "anh": ""},
  {"ma": "TY03", "nhom": "ty", "ten": "Set quà trà thảo mộc kèm túi và thiệp", "gia": 212000, "sao": "5.0", "ban": "4k+", "anh": ""},
  {"ma": "TY09", "nhom": "ty", "ten": "Hộp quà 6 hũ yến chưng CiCi Thượng Đỉnh", "gia": 920000, "sao": "4.9", "ban": "4k+", "anh": ""},
  {"ma": "TY18", "nhom": "ty", "ten": "Hộp quà trà hoa thảo mộc", "gia": 128000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "TY15", "nhom": "ty", "ten": "Hộp quà yến Khánh Hòa Nutrition 6 lọ", "gia": 319000, "sao": "5.0", "ban": "2k+", "anh": ""},
  {"ma": "TY04", "nhom": "ty", "ten": "Hộp quà 6 loại trà Shan Tuyết Thiện Tài", "gia": 837600, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TY10", "nhom": "ty", "ten": "Combo 10 hũ yến Ngự Cung Yến Khánh Hòa", "gia": 598610, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "TY11", "nhom": "ty", "ten": "Hộp quà 12 hũ yến mix vị Song Phát 70ml", "gia": 430000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TY16", "nhom": "ty", "ten": "Set quà yến sào Nam Dược 6 lọ 70ml", "gia": 306000, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "TY17", "nhom": "ty", "ten": "Set 6 hũ yến chưng sẵn Khánh Hòa", "gia": 321000, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "TY19", "nhom": "ty", "ten": "Hộp quà trà thảo mộc tặng thầy cô, đối tác", "gia": 128000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TY22", "nhom": "ty", "ten": "Trà móc câu Tân Cương Thái Nguyên", "gia": 120000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TY26", "nhom": "ty", "ten": "Bộ ấm trà Hege men rạn 6 chén hộp quà", "gia": 141983, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TY27", "nhom": "ty", "ten": "Hộp quà 18 hũ yến CiCi Thượng Đỉnh 65g", "gia": 2304700, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "TT03", "nhom": "tt", "ten": "Hoa trạng nguyên trang trí (giá 1 bông)", "gia": 2190, "sao": "4.8", "ban": "40k+", "anh": ""},
  {"ma": "TT22", "nhom": "tt", "ten": "Dây LED bi bọt 10m 36 bóng", "gia": 24406, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "TT27", "nhom": "tt", "ten": "Lọ hoa gốm Bát Tràng men mát cao 22cm", "gia": 97760, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "TT01", "nhom": "tt", "ten": "Combo 20 quả cầu đèn lồng giấy đỏ", "gia": 69000, "sao": "5.0", "ban": "10k+", "anh": ""},
  {"ma": "TT02", "nhom": "tt", "ten": "Set 10 đèn lồng giấy tổ ong đỏ", "gia": 47000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "TT04", "nhom": "tt", "ten": "Nhánh đào đông trang trí 12 quả", "gia": 1790, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "TT13", "nhom": "tt", "ten": "Cành hoa hồng lụa 65cm", "gia": 9450, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "TT28", "nhom": "tt", "ten": "Bình hoa gốm Bát Tràng men lì Mộc", "gia": 110000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "TT05", "nhom": "tt", "ten": "Combo 100 đèn lồng nilong, cầu tổ ong", "gia": 162000, "sao": "4.9", "ban": "6k+", "anh": ""},
  {"ma": "TT23", "nhom": "tt", "ten": "Đèn LED hạt gạo dây đồng kèm remote", "gia": 110000, "sao": "4.9", "ban": "6k+", "anh": ""},
  {"ma": "TT33", "nhom": "tt", "ten": "Set phụ kiện tráp Tết 2027 A02", "gia": 99900, "sao": "4.8", "ban": "6k+", "anh": ""},
  {"ma": "TT14", "nhom": "tt", "ten": "Đầu bông mẫu đơn 9cm gắn giỏ quà", "gia": 3890, "sao": "4.8", "ban": "4k+", "anh": ""},
  {"ma": "TT12", "nhom": "tt", "ten": "Set phụ kiện tháp Tết hoa lan hải đường", "gia": 80000, "sao": "4.8", "ban": "3k+", "anh": ""},
  {"ma": "TT15", "nhom": "tt", "ten": "Set đầu bông hoa lụa trang trí Tết", "gia": 49000, "sao": "4.7", "ban": "3k+", "anh": ""},
  {"ma": "TT24", "nhom": "tt", "ten": "Đèn LED dây 7m 36 bóng không chớp", "gia": 15435, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "TT30", "nhom": "tt", "ten": "Bình cắm hoa gốm men Atlantic", "gia": 380000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "TT32", "nhom": "tt", "ten": "Set phụ kiện tháp bánh trang trí Tết", "gia": 55000, "sao": "5.0", "ban": "3k+", "anh": ""},
  {"ma": "TT16", "nhom": "tt", "ten": "Bông lan đồng trang trí giỏ quà", "gia": 3499, "sao": "5.0", "ban": "2k+", "anh": ""},
  {"ma": "TT17", "nhom": "tt", "ten": "Hoa trà gạo cổ 60cm", "gia": 19900, "sao": "4.7", "ban": "2k+", "anh": ""},
  {"ma": "TT25", "nhom": "tt", "ten": "Dây đèn LED pháo hoa bồ công anh", "gia": 107000, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "TT26", "nhom": "tt", "ten": "Dây đèn LED đom đóm 3m", "gia": 4900, "sao": "4.7", "ban": "2k+", "anh": ""},
  {"ma": "TT29", "nhom": "tt", "ten": "Lọ hoa gốm men mát dáng vò chum", "gia": 54510, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "TT18", "nhom": "tt", "ten": "Hoa sen lụa trang trí", "gia": 199000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TT19", "nhom": "tt", "ten": "10 bông tulip giả trang trí", "gia": 39000, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "TT20", "nhom": "tt", "ten": "Cành đào đông đỏ cherry", "gia": 24702, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "TT31", "nhom": "tt", "ten": "Bình hoa mini xanh thiên thanh Bát Tràng", "gia": 45000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "KB01", "nhom": "kb", "ten": "Khay mứt 2 tầng hình con hươu", "gia": 55000, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "KB02", "nhom": "kb", "ten": "Khay mứt Tết chia ngăn có nắp", "gia": 48000, "sao": "4.9", "ban": "9k+", "anh": ""},
  {"ma": "KB03", "nhom": "kb", "ten": "Đĩa bánh kẹo 2–3 tầng vân kim cương", "gia": 118000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TH01", "nhom": "th", "ten": "Bó nhang thơm trầm hương 3–4 tấc", "gia": 32500, "sao": "4.8", "ban": "40k+", "anh": ""},
  {"ma": "TH06", "nhom": "th", "ten": "Nước lau bàn thờ trầm hương Mầm Natural", "gia": 150000, "sao": "4.8", "ban": "20k+", "anh": ""},
  {"ma": "TH09", "nhom": "th", "ten": "Tháp gỗ 3 tầng bày bia, nước ngọt", "gia": 29000, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "TH20", "nhom": "th", "ten": "Nước lau bàn thờ ngũ vị Thần Tài", "gia": 138000, "sao": "5.0", "ban": "10k+", "anh": ""},
  {"ma": "TH02", "nhom": "th", "ten": "Nhang cây trầm hương Sơn Mộc Hương", "gia": 113000, "sao": "4.9", "ban": "9k+", "anh": ""},
  {"ma": "TH17", "nhom": "th", "ten": "Nến tealight combo 10 viên", "gia": 29800, "sao": "4.9", "ban": "7k+", "anh": ""},
  {"ma": "TH18", "nhom": "th", "ten": "Nến tealight viên tròn gói lớn", "gia": 109800, "sao": "4.9", "ban": "6k+", "anh": ""},
  {"ma": "TH10", "nhom": "th", "ten": "Bộ đồ thờ gốm sứ Rồng Việt", "gia": 195000, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "TH13", "nhom": "th", "ten": "Bộ thờ cúng gốm sứ MS 1518V", "gia": 621240, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "TH21", "nhom": "th", "ten": "Nước ngũ vị hương lau ban thờ", "gia": 9999, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "TH14", "nhom": "th", "ten": "Bộ thờ cúng Bạch Ngọc sen trắng", "gia": 99000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "TH24", "nhom": "th", "ten": "Nhang sạch quế, hương bài SOPMEDIA", "gia": 64259, "sao": "4.7", "ban": "3k+", "anh": ""},
  {"ma": "TH03", "nhom": "th", "ten": "Nhang nụ trầm mix bách xanh xông nhà", "gia": 79000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "TH07", "nhom": "th", "ten": "Nước bao sái bàn thờ trầm hương, mùi già", "gia": 79000, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "TH25", "nhom": "th", "ten": "Nhang trầm Thu Hiền cuốn tàn túi 10 thẻ", "gia": 39500, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "TH04", "nhom": "th", "ten": "Nhang xanh trầm hương Chân Mộc 100g", "gia": 125000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TH11", "nhom": "th", "ten": "Bộ đồ thờ men rạn đắp nổi Bát Tràng", "gia": 460000, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "TH15", "nhom": "th", "ten": "Bộ đồ thờ lư hương, bình hoa, đĩa trái cây", "gia": 130000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TH16", "nhom": "th", "ten": "Đồ thờ men rạn đắp nổi Bát Tràng", "gia": 255600, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "TH22", "nhom": "th", "ten": "Nước lau bàn thờ hương trầm 300ml", "gia": 48000, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "TH23", "nhom": "th", "ten": "Nước ngũ vị Rồng Việt lau ban thờ", "gia": 15000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TH26", "nhom": "th", "ten": "Nhang nụ trầm bắc Thông Lạc Hương 60 viên", "gia": 85000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "LX01", "nhom": "lx", "ten": "Combo 100 bao lì xì truyền thống Đinh Mùi 2027", "gia": 43850, "sao": "4.9", "ban": "100k+", "anh": ""},
  {"ma": "LX02", "nhom": "lx", "ten": "Combo 60 bao lì xì vuông mini 2027", "gia": 31500, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "LX03", "nhom": "lx", "ten": "Sét 60 bao lì xì Đinh Mùi thiết kế", "gia": 32500, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "LX04", "nhom": "lx", "ten": "Bao lì xì gieo quẻ 12 con giáp 2027", "gia": 16469, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "LX07", "nhom": "lx", "ten": "Set 100 bao lì xì Xuân Đinh Mùi tổng hợp", "gia": 29000, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "LX08", "nhom": "lx", "ten": "Hộp lì xì gieo quẻ may mắn 12 con giáp", "gia": 8900, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "LX05", "nhom": "lx", "ten": "Combo 50 bao lì xì Đinh Mùi nhiều mẫu", "gia": 27930, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "LX06", "nhom": "lx", "ten": "Bao lì xì 2027 bộ sưu tập Chibi, Cô Ba, Hoa Xuân", "gia": 17500, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "LX09", "nhom": "lx", "ten": "Lì xì quạt gấp gọn 10 ngăn", "gia": 50000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "BE11", "nhom": "be", "ten": "Áo dài nữ cách tân Tường Xuân hai tà", "gia": 328000, "sao": "4.9", "ban": "80k+", "anh": ""},
  {"ma": "BE09", "nhom": "be", "ten": "Set áo dài lụa cách tân bé gái 6–30kg", "gia": 169868, "sao": "4.7", "ban": "30k+", "anh": ""},
  {"ma": "BE10", "nhom": "be", "ten": "Áo dài bé gái 9–42kg gấm phối voan tơ", "gia": 169000, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "BE12", "nhom": "be", "ten": "Áo dài nữ Như Ý dáng suông đính hoa", "gia": 318000, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "BE13", "nhom": "be", "ten": "Áo dài nữ cách tân gấm dệt vân hoa", "gia": 517752, "sao": "5.0", "ban": "8k+", "anh": ""},
  {"ma": "BE14", "nhom": "be", "ten": "Áo dài nữ Tú Diệp 4 tà Tết 2027", "gia": 424059, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "BE01", "nhom": "be", "ten": "Áo dài cách tân bé gái gấm phối ren", "gia": 156000, "sao": "5.0", "ban": "460", "anh": ""},
  {"ma": "BE05", "nhom": "be", "ten": "Áo dài bé gái cổ tròn tay hoa chất lụa", "gia": 306876, "sao": "5.0", "ban": "348", "anh": ""},
  {"ma": "BE02", "nhom": "be", "ten": "Áo dài cách tân bé gái set 2 món gấm lụa", "gia": 136000, "sao": "4.8", "ban": "319", "anh": ""},
  {"ma": "BE03", "nhom": "be", "ten": "Áo dài cách tân bé trai, bé gái họa tiết con dê", "gia": 199000, "sao": "5.0", "ban": "257", "anh": ""},
  {"ma": "BE04", "nhom": "be", "ten": "Áo dài đôi mẹ và bé 2027 chất lụa", "gia": 350460, "sao": "5.0", "ban": "247", "anh": ""},
  {"ma": "VH19", "nhom": "vh", "ten": "Túi giấy cứng trắng viền đen quai vải", "gia": 15000, "sao": "4.9", "ban": "40k+", "anh": ""},
  {"ma": "VH15", "nhom": "vh", "ten": "Vỏ hộp giấy mica 27x27x10 đựng trái cây", "gia": 34000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "VH14", "nhom": "vh", "ten": "Vỏ hộp quà LaDy kiểu châu Âu", "gia": 11900, "sao": "4.9", "ban": "9k+", "anh": ""},
  {"ma": "VH21", "nhom": "vh", "ten": "Giỏ tre đựng quà size 20x12", "gia": 9000, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "VH11", "nhom": "vh", "ten": "Set 10 vỏ hộp trà, kẹo, nho đóng giỏ quà", "gia": 39000, "sao": "5.0", "ban": "4k+", "anh": ""},
  {"ma": "VH24", "nhom": "vh", "ten": "Túi giấy mặt kính đựng quà, hoa trà", "gia": 11302, "sao": "4.8", "ban": "4k+", "anh": ""},
  {"ma": "VH16", "nhom": "vh", "ten": "Vỏ hộp giấy đỏ đựng quà (giao từ 5 hộp)", "gia": 7000, "sao": "5.0", "ban": "3k+", "anh": ""},
  {"ma": "VH02", "nhom": "vh", "ten": "Vỏ hộp quà 2027 size to đựng hũ, yến, hạt", "gia": 69000, "sao": "5.0", "ban": "2k+", "anh": ""},
  {"ma": "VH12", "nhom": "vh", "ten": "Vỏ hộp trà đóng lẵng quà (giá lẻ)", "gia": 5000, "sao": "4.7", "ban": "2k+", "anh": ""},
  {"ma": "VH01", "nhom": "vh", "ten": "Vỏ hộp quà Linh Dương Thưởng Cát kèm túi giấy", "gia": 50000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "VH03", "nhom": "vh", "ten": "Vỏ hộp quà lớn 2027 có khay định hình", "gia": 67600, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "VH07", "nhom": "vh", "ten": "Giỏ mây tre đựng quà quai trúc", "gia": 52853, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "VH08", "nhom": "vh", "ten": "Giỏ tre đựng quà Tết 2027", "gia": 45554, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "VH17", "nhom": "vh", "ten": "Combo vỏ hộp đựng bánh kẹo Tết", "gia": 10500, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "VH20", "nhom": "vh", "ten": "Túi kraft quai xách họa tiết vintage", "gia": 13000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "VH22", "nhom": "vh", "ten": "Giỏ tre đựng quà cao cấp size 33x20", "gia": 22000, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "VH23", "nhom": "vh", "ten": "Giỏ mây tre đựng trái cây", "gia": 21900, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "DL01", "nhom": "dl", "ten": "Combo 10 lồng đèn giấy đỏ treo Tết 2027", "gia": 55000, "sao": "4.9", "ban": "40k+", "anh": ""},
  {"ma": "DL02", "nhom": "dl", "ten": "Đèn lồng vải tua rua chống nước", "gia": 15000, "sao": "4.8", "ban": "7k+", "anh": ""},
  {"ma": "DL03", "nhom": "dl", "ten": "Set đèn lồng đỏ, quả cầu giấy nhiều mẫu", "gia": 32401, "sao": "5.0", "ban": "5k+", "anh": ""},
  {"ma": "DL04", "nhom": "dl", "ten": "Set 10 đèn lồng đỏ tổ ong chống nước", "gia": 9000, "sao": "4.8", "ban": "3k+", "anh": ""},
  {"ma": "DL05", "nhom": "dl", "ten": "Đèn lồng cờ Tổ quốc, Hội An, hoa đào", "gia": 25000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "DL06", "nhom": "dl", "ten": "Đèn lồng Hội An vải gấm lụa đỏ may mắn", "gia": 39999, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "DL07", "nhom": "dl", "ten": "Đèn lồng đỏ may mắn treo ngày Tết", "gia": 48020, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "DL08", "nhom": "dl", "ten": "Đèn lồng tròn giấy lụa kiểu Nhật", "gia": 11000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "DL09", "nhom": "dl", "ten": "Đèn lồng điện tự xoay 3D 360 độ", "gia": 170000, "sao": "5.0", "ban": "815", "anh": ""},
  {"ma": "DL10", "nhom": "dl", "ten": "Đèn lồng Hội An phi 3D đủ cỡ", "gia": 69000, "sao": "4.8", "ban": "807", "anh": ""},
  {"ma": "DL11", "nhom": "dl", "ten": "Đèn lồng vải nhung khung thép ngoài trời", "gia": 65000, "sao": "4.9", "ban": "708", "anh": ""},
  {"ma": "DL12", "nhom": "dl", "ten": "Đèn lồng hoa đào, Hội An vải lụa", "gia": 12000, "sao": "4.8", "ban": "685", "anh": ""},
  {"ma": "DL13", "nhom": "dl", "ten": "Đèn lồng Hội An màu vàng phát tài", "gia": 19999, "sao": "4.9", "ban": "495", "anh": ""},
  {"ma": "DL14", "nhom": "dl", "ten": "10 đèn lồng nilon chữ Phúc chống nước", "gia": 20000, "sao": "4.9", "ban": "476", "anh": ""},
  {"ma": "DL17", "nhom": "dl", "ten": "Đèn lồng cầu vải trơn 30cm", "gia": 25000, "sao": "4.8", "ban": "185", "anh": ""},
  {"ma": "DL18", "nhom": "dl", "ten": "Set 2 lồng đèn trái thơm nilon dày", "gia": 45000, "sao": "4.9", "ban": "183", "anh": ""},
  {"ma": "DT01", "nhom": "dt", "ten": "Set 50 thẻ treo 2 mặt kèm dây mẫu 2027", "gia": 74000, "sao": "5.0", "ban": "7k+", "anh": ""},
  {"ma": "DT02", "nhom": "dt", "ten": "Combo 100 tag treo cây Tết 2 mặt kèm dây", "gia": 23900, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "DT03", "nhom": "dt", "ten": "Set 6 quạt giấy đỏ tròn sẵn keo", "gia": 16005, "sao": "4.9", "ban": "30k+", "anh": ""},
  {"ma": "DT04", "nhom": "dt", "ten": "Decal tĩnh điện Tết 2027 Đinh Mùi dán kính", "gia": 276000, "sao": "4.9", "ban": "30k+", "anh": ""},
  {"ma": "DT05", "nhom": "dt", "ten": "Đôi câu đối đỏ, cặp liễn chất nhung", "gia": 65960, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "DT06", "nhom": "dt", "ten": "Decal Tết dán cửa kính nhìn 2 mặt", "gia": 165000, "sao": "4.9", "ban": "9k+", "anh": ""},
  {"ma": "DT07", "nhom": "dt", "ten": "Chữ 3D Tết, Xuân nhũ lấp lánh", "gia": 4802, "sao": "4.9", "ban": "6k+", "anh": ""},
  {"ma": "DT08", "nhom": "dt", "ten": "Combo 12 món treo tường trang trí Tết 2027", "gia": 94050, "sao": "4.8", "ban": "3k+", "anh": ""},
  {"ma": "DT09", "nhom": "dt", "ten": "Bộ đôi dây treo dán cửa hình dê Phúc Lộc Tài", "gia": 49899, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "DT12", "nhom": "dt", "ten": "Cặp liễn treo dê Đinh Mùi 3D nỉ nhung", "gia": 39999, "sao": "4.7", "ban": "703", "anh": ""},
  {"ma": "DT13", "nhom": "dt", "ten": "Cặp liễn câu đối vải canvas 2027", "gia": 78400, "sao": "4.8", "ban": "613", "anh": ""},
  {"ma": "DT14", "nhom": "dt", "ten": "Decal tĩnh điện chậu tiền Tết 2027", "gia": 90000, "sao": "4.9", "ban": "513", "anh": ""},
  {"ma": "DT15", "nhom": "dt", "ten": "Decal tĩnh điện cành mai đỏ túi tiền", "gia": 58000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "DT17", "nhom": "dt", "ten": "Mô hình dây pháo trang trí Tết", "gia": 60000, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "DT18", "nhom": "dt", "ten": "Mô hình dây pháo thủ công", "gia": 82000, "sao": "4.7", "ban": "892", "anh": ""},
  {"ma": "DT19", "nhom": "dt", "ten": "Set 3 khánh quạt Phúc Lộc Thọ nhung đỏ", "gia": 35000, "sao": "4.9", "ban": "369", "anh": ""},
  {"ma": "DT20", "nhom": "dt", "ten": "Set 12 món treo bánh chưng, dưa hấu, đầu lân", "gia": 36200, "sao": "4.9", "ban": "350", "anh": ""},
  {"ma": "DT21", "nhom": "dt", "ten": "Set 36–47 liễn treo đào, mai 2027", "gia": 24200, "sao": "4.9", "ban": "341", "anh": ""},
  {"ma": "DT22", "nhom": "dt", "ten": "Set treo tường Thần Tài có LED", "gia": 85000, "sao": "4.8", "ban": "348", "anh": ""},
  {"ma": "DT23", "nhom": "dt", "ten": "Sét quạt trang trí Tết 2027 kèm keo nến", "gia": 460000, "sao": "4.9", "ban": "479", "anh": ""},
  {"ma": "DT24", "nhom": "dt", "ten": "Bộ đôi dây treo hình dê chúc mừng năm mới", "gia": 37971, "sao": "5.0", "ban": "226", "anh": ""},
  {"ma": "DT25", "nhom": "dt", "ten": "Cặp liễn đỏ treo cửa hình dê", "gia": 55000, "sao": "4.9", "ban": "181", "anh": ""},
  {"ma": "DT26", "nhom": "dt", "ten": "Dây pháo giấy treo nhà 1,2m", "gia": 89000, "sao": "4.9", "ban": "257", "anh": ""},
  {"ma": "TT41", "nhom": "tt", "ten": "5 cành đào, mai trang trí dài 1m", "gia": 79900, "sao": "4.8", "ban": "7k+", "anh": ""},
  {"ma": "TT42", "nhom": "tt", "ten": "Combo 10 cành hoa đào, mai lụa", "gia": 105000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "TT43", "nhom": "tt", "ten": "Combo 5–10 cành đào, mai giả 2027", "gia": 85000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TT44", "nhom": "tt", "ten": "Cành đào đồng, cành mai đồng", "gia": 12500, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TT45", "nhom": "tt", "ten": "Set hoa kẽm nhung trưng Tết", "gia": 69000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "GD01", "nhom": "gd", "ten": "Nồi lẩu điện 2L đa năng 2 tầng kèm vỉ hấp", "gia": 135000, "sao": "4.8", "ban": "60k+", "anh": ""},
  {"ma": "GD02", "nhom": "gd", "ten": "Nồi lẩu điện mini 2 tầng kèm giá hấp", "gia": 85759, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "GD03", "nhom": "gd", "ten": "Nồi lẩu điện Misulouis 4L kèm xửng hấp", "gia": 209000, "sao": "4.8", "ban": "4k+", "anh": ""},
  {"ma": "GD04", "nhom": "gd", "ten": "Nồi lẩu điện 28cm vân đá chống dính", "gia": 169000, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "GD05", "nhom": "gd", "ten": "Bếp nướng điện không khói", "gia": 201480, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "GD06", "nhom": "gd", "ten": "Bếp nướng điện không khói Sunhouse SHD4607", "gia": 389202, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "GD07", "nhom": "gd", "ten": "Nồi chiên không dầu Sunhouse 10,5L SHD4038", "gia": 1650000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "GD08", "nhom": "gd", "ten": "Nồi chiên không dầu Nineshield 12L", "gia": 658000, "sao": "4.8", "ban": "4k+", "anh": ""},
  {"ma": "GD09", "nhom": "gd", "ten": "Nồi chiên không dầu mini Gaabor 2L", "gia": 531000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "GD10", "nhom": "gd", "ten": "Bộ 5 nồi inox Klins 16–24cm", "gia": 519000, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "GD11", "nhom": "gd", "ten": "Bộ nồi chảo inox 5 đáy Sunhouse SHG789", "gia": 768585, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "GD13", "nhom": "gd", "ten": "Cây lau nhà tự vắt 360 độ Parroti", "gia": 458160, "sao": "4.9", "ban": "80k+", "anh": ""},
  {"ma": "GD14", "nhom": "gd", "ten": "Cây lau nhà tự vắt Samono Bonbox", "gia": 100280, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "GD15", "nhom": "gd", "ten": "Cây lau nhà san hô xoay 360 độ", "gia": 75000, "sao": "4.7", "ban": "8k+", "anh": ""},
  {"ma": "GD16", "nhom": "gd", "ten": "Cây lau nhà mâm inox xoay 360 độ", "gia": 48510, "sao": "4.7", "ban": "4k+", "anh": ""},
  {"ma": "GD17", "nhom": "gd", "ten": "Thảm nỉ trải sàn phòng khách", "gia": 29900, "sao": "4.8", "ban": "80k+", "anh": ""},
  {"ma": "GD18", "nhom": "gd", "ten": "Thảm nỉ trải sàn combo 5m²", "gia": 146020, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "GD19", "nhom": "gd", "ten": "Thảm simili vân gỗ chống nước", "gia": 29750, "sao": "4.8", "ban": "6k+", "anh": ""},
  {"ma": "GD20", "nhom": "gd", "ten": "Khuôn gói bánh chưng gỗ thông", "gia": 40000, "sao": "4.8", "ban": "7k+", "anh": ""},
  {"ma": "GD21", "nhom": "gd", "ten": "Khuôn gói bánh chưng 2 trong 1", "gia": 32000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "BD01", "nhom": "bd", "ten": "Bộ bát đĩa gốm sứ trắng viền đen", "gia": 321007, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "BD02", "nhom": "bd", "ten": "Bộ chén dĩa sứ trắng 16 món", "gia": 209000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "BD03", "nhom": "bd", "ten": "Đĩa sứ tròn trắng viền đen 18cm", "gia": 17920, "sao": "4.9", "ban": "9k+", "anh": ""},
  {"ma": "BD04", "nhom": "bd", "ten": "Đĩa sứ trắng tròn đủ cỡ", "gia": 13720, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "BD05", "nhom": "bd", "ten": "Hũ thủy tinh tròn nắp thiếc 500ml–1L", "gia": 21000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "BD06", "nhom": "bd", "ten": "Hũ thủy tinh nắp gỗ tre chịu nhiệt", "gia": 28000, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "BD07", "nhom": "bd", "ten": "Hũ thủy tinh lục giác nắp thiếc", "gia": 20682, "sao": "5.0", "ban": "4k+", "anh": ""},
  {"ma": "BD08", "nhom": "bd", "ten": "Hũ thủy tinh hoa in nổi nắp ren", "gia": 16602, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "BD09", "nhom": "bd", "ten": "Hũ thủy tinh vuông nắp gài kín", "gia": 47840, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "BD10", "nhom": "bd", "ten": "Hũ thủy tinh nắp xoắn gỗ keo", "gia": 142600, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "BD11", "nhom": "bd", "ten": "Khăn trải bàn ô vuông caro", "gia": 21876, "sao": "4.9", "ban": "30k+", "anh": ""},
  {"ma": "BD12", "nhom": "bd", "ten": "Khăn trải bàn nhựa PVC trang trí Tết", "gia": 23750, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "BD13", "nhom": "bd", "ten": "Khăn trải bàn phối ren vintage", "gia": 123279, "sao": "5.0", "ban": "5k+", "anh": ""},
  {"ma": "BD14", "nhom": "bd", "ten": "Khăn trải bàn ren rỗng", "gia": 26976, "sao": "5.0", "ban": "2k+", "anh": ""},
  {"ma": "BE15", "nhom": "be", "ten": "Áo dài nữ Tiểu Vũ truyền thống tay loe", "gia": 357880, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "BE16", "nhom": "be", "ten": "Áo dài nữ Vỹ Bình dáng suông tơ crep", "gia": 438000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "BE17", "nhom": "be", "ten": "Áo dài nữ Thu Vân lụa óng ánh kim", "gia": 569250, "sao": "5.0", "ban": "2k+", "anh": ""},
  {"ma": "BE18", "nhom": "be", "ten": "Áo dài nữ Thanh Anh tơ gấm hoa chìm", "gia": 475640, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "BE19", "nhom": "be", "ten": "Áo dài tơ loang thêu hoa 4 tà Tết 2027", "gia": 413250, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "BE20", "nhom": "be", "ten": "Áo dài trung niên Ngọc Hoa cho mẹ", "gia": 481792, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "BE21", "nhom": "be", "ten": "Áo dài nam cách tân gắn ngọc bội", "gia": 221241, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "BE22", "nhom": "be", "ten": "Áo dài nam Thiên Lâm gấm tafta", "gia": 321080, "sao": "4.9", "ban": "6k+", "anh": ""},
  {"ma": "BE23", "nhom": "be", "ten": "Áo dài nam cách tân tafta ánh kim", "gia": 326600, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "BE24", "nhom": "be", "ten": "Áo dài nam cách tân lụa Tây Thi", "gia": 161920, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "BE25", "nhom": "be", "ten": "Áo dài cách tân Xuân Sắc dáng suông phối cổ", "gia": 339000, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "BE26", "nhom": "be", "ten": "Áo dài Tết Tâm Giao cách tân lụa gấm thanh trúc", "gia": 200000, "sao": "4.9", "ban": "760", "anh": ""},
  {"ma": "BE27", "nhom": "be", "ten": "Áo dài cách tân gấm long phụng màu đỏ", "gia": 253500, "sao": "4.8", "ban": "361", "anh": ""},
  {"ma": "BE28", "nhom": "be", "ten": "Áo dài Tết cách tân Yên Nhi dáng xòe phối choàng", "gia": 489000, "sao": "5.0", "ban": "123", "anh": ""},
  {"ma": "BE29", "nhom": "be", "ten": "Áo dài mẹ và bé Phượng Vũ voan lông", "gia": 285000, "sao": "4.9", "ban": "7k+", "anh": ""},
  {"ma": "BE30", "nhom": "be", "ten": "Áo dài đôi mẹ và bé lụa mềm cách tân Tết 2027", "gia": 91853, "sao": "4.9", "ban": "4k+", "anh": ""},
  {"ma": "BE31", "nhom": "be", "ten": "Set áo dài đôi mẹ và bé gái gấm vân Tamia", "gia": 159000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "BE32", "nhom": "be", "ten": "Áo dài đôi mẹ bé H&H organza 4 tà", "gia": 178271, "sao": "4.9", "ban": "896", "anh": ""},
  {"ma": "BE33", "nhom": "be", "ten": "Áo dài bố và con trai cách tân thêu phượng", "gia": 139000, "sao": "4.9", "ban": "296", "anh": ""},
  {"ma": "BE34", "nhom": "be", "ten": "Áo dài gia đình Tết Đoàn Viên tằm Linh Lan", "gia": 345000, "sao": "5.0", "ban": "113", "anh": ""},
  {"ma": "BE35", "nhom": "be", "ten": "Áo dài gia đình cách tân đỏ phối tay trắng", "gia": 151000, "sao": "4.8", "ban": "421", "anh": ""},
  {"ma": "BE36", "nhom": "be", "ten": "Áo dài Rolan cách tân unisex trẻ trung", "gia": 269000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "BE37", "nhom": "be", "ten": "Áo dài nam cách tân thêu phượng tuyết mưa", "gia": 429000, "sao": "4.8", "ban": "151", "anh": ""},
  {"ma": "BE39", "nhom": "be", "ten": "Áo dài cách tân bé gái Mộc Trà tơ ánh lót lụa", "gia": 329000, "sao": "4.8", "ban": "904", "anh": ""},
  {"ma": "BE40", "nhom": "be", "ten": "Set áo dài cách tân bé gái quần lụa Tết 2027", "gia": 97000, "sao": "4.8", "ban": "618", "anh": ""},
  {"ma": "BE41", "nhom": "be", "ten": "Áo dài cách tân bé gái tơ dệt hoa Econice", "gia": 335988, "sao": "5.0", "ban": "461", "anh": ""},
  {"ma": "BE42", "nhom": "be", "ten": "Set áo dài Tết bé trai cách tân tặng mấn", "gia": 159900, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "BE43", "nhom": "be", "ten": "Áo dài Tết bé trai in 3D họa tiết rồng", "gia": 141000, "sao": "4.9", "ban": "614", "anh": ""},
  {"ma": "BE44", "nhom": "be", "ten": "Áo dài Tết bé trai Bernie mềm mát kèm quần", "gia": 324000, "sao": "4.9", "ban": "266", "anh": ""},
  {"ma": "BE45", "nhom": "be", "ten": "Áo dài đôi anh em cách tân kèm quần", "gia": 155820, "sao": "4.9", "ban": "371", "anh": ""},
  {"ma": "GC33", "nhom": "gc", "ten": "Hộp quà Tết Kinh Đô Lộc Vinh Hoa 1,16kg", "gia": 207000, "sao": "4.8", "ban": "3k+", "anh": ""},
  {"ma": "GC34", "nhom": "gc", "ten": "Set quà Tết saffron kèm trà hoa, đông trùng hạ thảo", "gia": 353540, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "GC35", "nhom": "gc", "ten": "Hộp quà Tết saffron Jahan, đông trùng, táo đỏ", "gia": 220000, "sao": "4.9", "ban": "8k+", "anh": ""},
  {"ma": "GC36", "nhom": "gc", "ten": "Hộp quà Tết 10 hũ yến chưng sẵn Ngự Cung Yến", "gia": 594610, "sao": "5.0", "ban": "3k+", "anh": ""},
  {"ma": "GC37", "nhom": "gc", "ten": "Set quà Tết sức khỏe cốt gừng ngâm chân, trà đông trùng", "gia": 165300, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "HQ24", "nhom": "hq", "ten": "Bánh kẹo Tết cân mix kẹo trái cây, kẹo cà phê", "gia": 48000, "sao": "4.9", "ban": "30k+", "anh": ""},
  {"ma": "HQ25", "nhom": "hq", "ten": "Bánh Karo bơ trứng phủ socola Richy 400g", "gia": 119000, "sao": "4.8", "ban": "7k+", "anh": ""},
  {"ma": "HQ26", "nhom": "hq", "ten": "Bánh pía kim sa Tân Huê Viên 10 vị", "gia": 86000, "sao": "5.0", "ban": "4k+", "anh": ""},
  {"ma": "HQ27", "nhom": "hq", "ten": "Bánh quy Richy hộp thiếc Tết 2027 Hoa Mai, Lộc Kim Dương", "gia": 62000, "sao": "4.9", "ban": "4k+", "anh": ""},
  {"ma": "HQ28", "nhom": "hq", "ten": "Bánh quy bơ Richy Majestic hộp thiếc Đồng Tiền Vàng", "gia": 109000, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "HQ29", "nhom": "hq", "ten": "Hộp kẹo socola Snickers 240g", "gia": 106000, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "HQ30", "nhom": "hq", "ten": "Hộp quà socola KitKat Nhật nhiều vị kèm thiệp", "gia": 99000, "sao": "4.8", "ban": "2k+", "anh": ""},
  {"ma": "MU20", "nhom": "mu", "ten": "Ô mai xí muội mix vị Colorful Plum 408g", "gia": 60000, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "MU21", "nhom": "mu", "ten": "Mứt Boduo 1kg nhiều vị đào, chanh leo, bưởi", "gia": 145000, "sao": "5.0", "ban": "7k+", "anh": ""},
  {"ma": "MU22", "nhom": "mu", "ten": "Mứt Gấu Lermao túi 1kg đào, dâu, xoài", "gia": 137500, "sao": "5.0", "ban": "9k+", "anh": ""},
  {"ma": "MU23", "nhom": "mu", "ten": "Mứt chùm ruột rim dẻo ít ngọt Kim Anh", "gia": 43120, "sao": "4.9", "ban": "6k+", "anh": ""},
  {"ma": "MU24", "nhom": "mu", "ten": "Mứt hạt sen ít đường Senfarm 3 vị", "gia": 132000, "sao": "4.8", "ban": "5k+", "anh": ""},
  {"ma": "MU25", "nhom": "mu", "ten": "Mứt đào chẻ đôi sấy dẻo chua ngọt 500g – 1kg", "gia": 65000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "MU26", "nhom": "mu", "ten": "Mứt bí loại 1 thơm ngon", "gia": 21000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "MU27", "nhom": "mu", "ten": "Mứt dừa mix 5 vị Bến Tre 500g", "gia": 85900, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "MU28", "nhom": "mu", "ten": "Mứt sen trần 1kg", "gia": 105000, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "HD28", "nhom": "hd", "ten": "Hạt điều rang củi vị muối Mẹ Rô", "gia": 230000, "sao": "4.9", "ban": "200k+", "anh": ""},
  {"ma": "HD29", "nhom": "hd", "ten": "Hạt óc chó vàng tách vỏ TANU NUTS 400g", "gia": 209000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "HD30", "nhom": "hd", "ten": "Hạt dinh dưỡng mix sấy ăn liền Annuts", "gia": 52000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "HD31", "nhom": "hd", "ten": "Hộp hạt mix 5 loại macca, điều, óc chó 500g", "gia": 99000, "sao": "4.8", "ban": "7k+", "anh": ""},
  {"ma": "HD32", "nhom": "hd", "ten": "Hạt mix macca, óc chó, hạnh nhân, điều sấy chín", "gia": 165000, "sao": "4.8", "ban": "5k+", "anh": ""},
  {"ma": "HD33", "nhom": "hd", "ten": "Hạt điều rang muối giống sẻ cổ Việt Nam", "gia": 239000, "sao": "4.9", "ban": "30k+", "anh": ""},
  {"ma": "HD34", "nhom": "hd", "ten": "Hạt điều rang muối xếp hoa hạt lớn 500g Mẹ Rô", "gia": 210000, "sao": "4.9", "ban": "40k+", "anh": ""},
  {"ma": "HD35", "nhom": "hd", "ten": "Hạt điều rang muối nguyên hạt TANU NUTS", "gia": 285000, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "HD36", "nhom": "hd", "ten": "Hạnh nhân Úc rang nguyên vị TANU NUTS", "gia": 260000, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "HD37", "nhom": "hd", "ten": "Hạt mix 6 loại TANU NUTS", "gia": 159000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "HD38", "nhom": "hd", "ten": "Hạt điều vàng Bình Phước Langfarm", "gia": 139000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "HD39", "nhom": "hd", "ten": "Hạt điều rang muối hũ vuông Quân Đạt 500g", "gia": 159000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TY28", "nhom": "ty", "ten": "Set trà quà Tết trà chanh dây, trà dưỡng nhan 40 gói", "gia": 187850, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "TY29", "nhom": "ty", "ten": "Hộp quà yến sào 20% có đường, không đường", "gia": 122000, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "TY30", "nhom": "ty", "ten": "Hộp quà Tết nước yến Khánh Hòa Nutrifoods 8 lon", "gia": 115000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TY31", "nhom": "ty", "ten": "Hộp quà 6 hũ yến chưng sẵn Ngự Cung Yến", "gia": 333310, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "TY32", "nhom": "ty", "ten": "Set quà 10 hũ yến KHADI NEST 70ml", "gia": 435500, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "TY33", "nhom": "ty", "ten": "Trà Shan Tuyết cổ thụ túi lọc Quy Nguyên", "gia": 81000, "sao": "5.0", "ban": "5k+", "anh": ""},
  {"ma": "TY34", "nhom": "ty", "ten": "Lục trà Shan Tuyết cổ thụ Hà Giang thượng hạng", "gia": 166725, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "TY35", "nhom": "ty", "ten": "Hồng trà Shan Tuyết cổ thụ Phình Hồ 100g", "gia": 185000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TY36", "nhom": "ty", "ten": "Lục trà Shan Tuyết Hà Giang Thiện Tài Trà", "gia": 125600, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "GD22", "nhom": "gd", "ten": "Nồi lẩu điện mini Gaabor 1,5L chống dính", "gia": 233000, "sao": "4.9", "ban": "40k+", "anh": ""},
  {"ma": "GD23", "nhom": "gd", "ten": "Nồi lẩu điện MISU LOUIS 4L kèm xửng hấp", "gia": 229000, "sao": "4.8", "ban": "10k+", "anh": ""},
  {"ma": "GD24", "nhom": "gd", "ten": "Nồi điện đa năng LocknLock 0,8L kèm khay hấp", "gia": 590520, "sao": "5.0", "ban": "9k+", "anh": ""},
  {"ma": "GD25", "nhom": "gd", "ten": "Nồi lẩu điện 2 tầng COMET 3,5L kèm xửng hấp", "gia": 589000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "GD26", "nhom": "gd", "ten": "Bộ nồi xửng hấp inox, chõ xôi, luộc gà 3–4kg", "gia": 299000, "sao": "4.9", "ban": "6k+", "anh": ""},
  {"ma": "GD27", "nhom": "gd", "ten": "Nồi luộc gà inox 3 đáy Fivestar", "gia": 670650, "sao": "5.0", "ban": "4k+", "anh": ""},
  {"ma": "GD28", "nhom": "gd", "ten": "Nồi luộc gà inox 3 lớp Elmich Trimax 28cm", "gia": 1168000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "GD29", "nhom": "gd", "ten": "Nồi luộc gà inox 3 đáy Sunhouse 32cm", "gia": 831000, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "GD30", "nhom": "gd", "ten": "Nồi inox Vietkim 20L luộc bánh chưng, hầm xương", "gia": 528000, "sao": "4.9", "ban": "4k+", "anh": ""},
  {"ma": "GD31", "nhom": "gd", "ten": "Chảo chống dính Sunhouse CT Plus 18–30cm", "gia": 130000, "sao": "4.8", "ban": "30k+", "anh": ""},
  {"ma": "GD32", "nhom": "gd", "ten": "Chảo chống dính ceramic Elmich Olive", "gia": 242900, "sao": "4.9", "ban": "30k+", "anh": ""},
  {"ma": "GD33", "nhom": "gd", "ten": "Chảo 4 ngăn chống dính có nắp Super Chef", "gia": 283000, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "GD34", "nhom": "gd", "ten": "Chảo chiên inox chống dính đáy từ Tefal 26cm", "gia": 407000, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "GD35", "nhom": "gd", "ten": "Cây lau nhà tự vắt xoay 360 độ Parroti Mag", "gia": 284420, "sao": "4.9", "ban": "90k+", "anh": ""},
  {"ma": "GD36", "nhom": "gd", "ten": "Cây lau nhà tự vắt KITIMOP Coral 2 bông", "gia": 179000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "GD37", "nhom": "gd", "ten": "Cây lau nhà kẹp khăn UNIQ LazyMop M1", "gia": 167000, "sao": "4.9", "ban": "9k+", "anh": ""},
  {"ma": "GD38", "nhom": "gd", "ten": "Bộ cây lau nhà xoay tay LocknLock Compact", "gia": 628000, "sao": "4.9", "ban": "4k+", "anh": ""},
  {"ma": "GD39", "nhom": "gd", "ten": "Máy hút bụi cầm tay không dây SHANEN", "gia": 479000, "sao": "4.8", "ban": "20k+", "anh": ""},
  {"ma": "GD40", "nhom": "gd", "ten": "Máy hút bụi cầm tay PerySmith X10Lite 1kg", "gia": 662192, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "GD41", "nhom": "gd", "ten": "Máy hút bụi cầm tay Gaabor 650W", "gia": 449000, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "KB04", "nhom": "kb", "ten": "Khay đựng mứt Tết có nắp nhiều ngăn", "gia": 50000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "KB05", "nhom": "kb", "ten": "Khay đựng bánh kẹo, mứt Tết 2027 sang trọng", "gia": 156877, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "KB06", "nhom": "kb", "ten": "Khay mứt 5 cánh xoay 360 độ", "gia": 116620, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "BD15", "nhom": "bd", "ten": "Bộ bát đĩa Vân Mây 19 món kèm thìa sứ", "gia": 509000, "sao": "4.9", "ban": "4k+", "anh": ""},
  {"ma": "BD16", "nhom": "bd", "ten": "Bộ bát đĩa gốm sứ Bát Tràng ăn cơm gia đình", "gia": 369000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "VH25", "nhom": "vh", "ten": "Túi giấy quà Tết hoa văn đỏ lễ hội", "gia": 11000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "VH26", "nhom": "vh", "ten": "Combo 10 túi giấy kraft đựng quà có quai", "gia": 47000, "sao": "4.9", "ban": "2k+", "anh": ""},
  {"ma": "VH27", "nhom": "vh", "ten": "Combo 3 giỏ thuyền gói quà Tết", "gia": 72330, "sao": "4.8", "ban": "5k+", "anh": ""},
  {"ma": "TH27", "nhom": "th", "ten": "Bộ thờ cúng Kim Sa bình hoa, lư hương, đĩa", "gia": 70000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "TH28", "nhom": "th", "ten": "Bộ thờ cúng sứ trắng lưu ly", "gia": 109000, "sao": "5.0", "ban": "6k+", "anh": ""},
  {"ma": "TH29", "nhom": "th", "ten": "Bộ thờ cúng vàng lưu ly bình, lư, đĩa, chung", "gia": 474000, "sao": "4.8", "ban": "4k+", "anh": ""},
  {"ma": "TH30", "nhom": "th", "ten": "Bộ đồ thờ gốm sứ Kim Sa bát hương, ống nhang", "gia": 173850, "sao": "4.9", "ban": "4k+", "anh": ""},
  {"ma": "TH31", "nhom": "th", "ten": "Bộ thờ cúng sứ hoa văn sen hồng", "gia": 81000, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "TH32", "nhom": "th", "ten": "Hương đen mùi Tết cổ truyền làng nghề", "gia": 33000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "TH33", "nhom": "th", "ten": "Nhang trầm cuộn tàn đẹp", "gia": 198500, "sao": "4.8", "ban": "8k+", "anh": ""},
  {"ma": "TH34", "nhom": "th", "ten": "400 nén nhang trầm hương thanh 200g", "gia": 42580, "sao": "4.9", "ban": "6k+", "anh": ""},
  {"ma": "TH35", "nhom": "th", "ten": "Nhang trầm hương sạch ít khói", "gia": 190000, "sao": "5.0", "ban": "5k+", "anh": ""},
  {"ma": "DL19", "nhom": "dl", "ten": "Combo 100 đèn lồng đỏ chữ Phúc chống nước", "gia": 40662, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "DL20", "nhom": "dl", "ten": "Combo 10 đèn lồng đỏ chữ Phúc treo Tết", "gia": 8900, "sao": "4.9", "ban": "20k+", "anh": ""},
  {"ma": "DL21", "nhom": "dl", "ten": "Đèn lồng nhung đỏ treo Tết", "gia": 19500, "sao": "4.8", "ban": "6k+", "anh": ""},
  {"ma": "DL22", "nhom": "dl", "ten": "Đèn lồng vải nhung treo Tết 40–100cm", "gia": 62000, "sao": "4.9", "ban": "4k+", "anh": ""},
  {"ma": "DT27", "nhom": "dt", "ten": "Liễn treo Tết Khánh nhung trang trí cửa", "gia": 17000, "sao": "4.9", "ban": "7k+", "anh": ""},
  {"ma": "DT28", "nhom": "dt", "ten": "Set trang trí Tết Bách Lộc – Xuân Phát Tài", "gia": 65000, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "DT29", "nhom": "dt", "ten": "Cặp liễn nhung câu đối đỏ Tết", "gia": 24500, "sao": "4.8", "ban": "1k+", "anh": ""},
  {"ma": "DT30", "nhom": "dt", "ten": "Cặp câu đối đỏ vàng Tết Đinh Mùi 2027", "gia": 160000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "TT46", "nhom": "tt", "ten": "Cành đào đông dài 100cm 12 nhánh", "gia": 12600, "sao": "4.9", "ban": "7k+", "anh": ""},
  {"ma": "TT47", "nhom": "tt", "ten": "Combo 10 cành hoa đào cổ trang trí Tết", "gia": 50000, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "TT48", "nhom": "tt", "ten": "Cành đào đông 12 nhánh cao cấp", "gia": 57750, "sao": "5.0", "ban": "3k+", "anh": ""},
  {"ma": "LX10", "nhom": "lx", "ten": "Combo 100 bao lì xì Đinh Mùi truyền thống nhiều mẫu", "gia": 29000, "sao": "4.9", "ban": "200k+", "anh": ""},
  {"ma": "LX11", "nhom": "lx", "ten": "Bao lì xì nhiều ngăn 2, 6, 10 ngăn Đinh Mùi", "gia": 15000, "sao": "4.9", "ban": "100k+", "anh": ""},
  {"ma": "LX12", "nhom": "lx", "ten": "Bao lì xì Tết 2027 Tết Đến Xuân Về LADICARE", "gia": 16110, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "LX13", "nhom": "lx", "ten": "Combo 60 bao lì xì mini vuông Đinh Mùi", "gia": 28500, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "LX14", "nhom": "lx", "ten": "Bao lì xì xếp tầng nhiều ngăn mẫu 2027", "gia": 15490, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "LX15", "nhom": "lx", "ten": "Set bao lì xì Tết Hoa Nhí LADICARE", "gia": 80010, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "LX16", "nhom": "lx", "ten": "Hộp bao lì xì gieo quẻ dạ quang 12 quẻ", "gia": 7530, "sao": "5.0", "ban": "5k+", "anh": ""},
  {"ma": "BE46", "nhom": "be", "ten": "Áo dài Trúc Xuân cách tân 2 tà gấm lụa", "gia": 244719, "sao": "4.9", "ban": "5k+", "anh": ""},
  {"ma": "BE47", "nhom": "be", "ten": "Áo dài Kim Ánh truyền thống chiết eo", "gia": 319000, "sao": "4.9", "ban": "1k+", "anh": ""},
  {"ma": "BE48", "nhom": "be", "ten": "Áo dài Tết bé gái 9–42kg gấm phối voan tơ", "gia": 175000, "sao": "4.9", "ban": "10k+", "anh": ""},
  {"ma": "BE49", "nhom": "be", "ten": "Áo dài Tết cách tân bé trai, bé gái Econice", "gia": 265734, "sao": "4.9", "ban": "3k+", "anh": ""},
  {"ma": "BE50", "nhom": "be", "ten": "Áo dài gấm cách tân bé gái kèm quần 10–35kg", "gia": 245197, "sao": "5.0", "ban": "1k+", "anh": ""},
  {"ma": "BE51", "nhom": "be", "ten": "Set áo dài Tết cách tân bé gái A3 kèm quà", "gia": 189000, "sao": "4.9", "ban": "1k+", "anh": ""},
];
const DANH_MUC=[{"ten": "Trang Trí Tết & Lì Xì", "sp": "DL09", "ma": "DL01 DL02 DL03 DL04 DL05 DL06 DL07 DL08 DL09 DL10 DL11 DL12 DL13 DL14 DL17 DL18 DL19 DL20 DL21 DL22 DT01 DT02 DT03 DT04 DT05 DT06 DT07 DT08 DT09 DT12 DT13 DT14 DT15 DT17 DT18 DT19 DT20 DT21 DT22 DT23 DT24 DT25 DT26 DT27 DT28 DT29 DT30 TT03 TT22 TT27 TT01 TT02 TT04 TT13 TT28 TT05 TT23 TT33 TT14 TT12 TT15 TT24 TT30 TT32 TT16 TT17 TT25 TT26 TT29 TT18 TT19 TT20 TT31 TT41 TT42 TT43 TT44 TT45 TT46 TT47 TT48 LX01 LX02 LX03 LX04 LX07 LX08 LX05 LX06 LX09 LX10 LX11 LX12 LX13 LX14 LX15 LX16", "nl": 1, "bia": "anh/danh-muc/0.jpg"}, {"ten": "Giỏ & Hộp Quà Biếu", "sp": "GC01", "ma": "GC11 GC12 GC14 GC22 GC13 GC30 GC17 GC01 GC29 GC24 GC31 GC26 GC15 GC16 GC25 GC23 GC21 GC20 GC02 GC27 GC18 GC19 GC32 GC28 GC04 GC05 GC06 GC07 GC09 GC33 GC34 GC35 GC36 GC37 HD01 HD02 HD03 HD04 HD05 HQ13 HQ14 HQ19 HQ20", "nl": 1, "bia": "anh/danh-muc/1.jpg"}, {"ten": "Bánh, Kẹo, Mứt, Hạt", "sp": "HQ05", "ma": "HQ05 HQ20 HQ15 HQ13 HQ08 HQ14 HQ18 HQ07 HQ16 HQ17 HQ19 HQ21 HQ06 HQ22 HQ23 HQ24 HQ25 HQ26 HQ27 HQ28 HQ29 HQ30 MU01 MU09 MU11 MU15 MU16 MU14 MU12 MU13 MU02 MU03 MU17 MU04 MU10 MU18 MU19 MU20 MU21 MU22 MU23 MU24 MU25 MU26 MU27 MU28 HD13 HD14 HD10 HD15 HD16 HD20 HD25 HD26 HD21 HD17 HD18 HD01 HD19 HD22 HD27 HD02 HD03 HD04 HD05 HD23 HD24 HD28 HD29 HD30 HD31 HD32 HD33 HD34 HD35 HD36 HD37 HD38 HD39", "nl": 1, "bia": "anh/danh-muc/2.jpg"}, {"ten": "Trà & Yến", "sp": "TY02", "ma": "TY01 TY02 TY13 TY20 TY23 TY24 TY07 TY25 TY08 TY21 TY14 TY03 TY09 TY18 TY15 TY04 TY10 TY11 TY16 TY17 TY19 TY22 TY26 TY27 TY28 TY29 TY30 TY31 TY32 TY33 TY34 TY35 TY36", "nl": 1, "bia": "anh/danh-muc/3.jpg"}, {"ten": "Gia Dụng Tết", "sp": "GD01", "ma": "GD01 GD02 GD03 GD04 GD05 GD06 GD07 GD08 GD09 GD10 GD11 GD13 GD14 GD15 GD16 GD17 GD18 GD19 GD20 GD21 GD22 GD23 GD24 GD25 GD26 GD27 GD28 GD29 GD30 GD31 GD32 GD33 GD34 GD35 GD36 GD37 GD38 GD39 GD40 GD41", "nl": 1, "bia": "anh/danh-muc/4.jpg"}, {"ten": "Bát Đĩa, Khay, Hộp Quà", "sp": "BD01", "ma": "BD01 BD02 BD03 BD04 BD05 BD06 BD07 BD08 BD09 BD10 BD11 BD12 BD13 BD14 BD15 BD16 KB01 KB02 KB03 KB04 KB05 KB06 VH19 VH15 VH14 VH21 VH11 VH24 VH16 VH02 VH12 VH01 VH03 VH07 VH08 VH17 VH20 VH22 VH23 VH25 VH26 VH27", "nl": 1, "bia": "anh/danh-muc/5.jpg"}, {"ten": "Bàn Thờ & Đồ Lễ", "sp": "TH13", "ma": "TH01 TH06 TH09 TH20 TH02 TH17 TH18 TH10 TH13 TH21 TH14 TH24 TH03 TH07 TH25 TH04 TH11 TH15 TH16 TH22 TH23 TH26 TH27 TH28 TH29 TH30 TH31 TH32 TH33 TH34 TH35", "nl": 1, "bia": "anh/danh-muc/6.jpg"}, {"ten": "Áo Dài Tết Cả Nhà", "sp": "BE15", "ma": "BE11 BE09 BE10 BE12 BE13 BE14 BE01 BE05 BE02 BE03 BE04 BE15 BE16 BE17 BE18 BE19 BE20 BE21 BE22 BE23 BE24 BE25 BE26 BE27 BE28 BE29 BE30 BE31 BE32 BE33 BE34 BE35 BE36 BE37 BE39 BE40 BE41 BE42 BE43 BE44 BE45 BE46 BE47 BE48 BE49 BE50 BE51", "nl": 1, "bia": "anh/danh-muc/7.jpg"}, {"ten": "Quà dưới 200K", "sp": "HQ05", "ma": "HQ05 HQ15 HQ13 HQ08 HQ14 HQ18 HQ07 HQ16 HQ17 HQ19 HQ21 HQ06 HQ22 HQ23 HD13 HD15 HD16 HD20 HD25 HD21 HD17 HD18 HD19 HD22 HD27 HD23 HD24 TY01 TY23 TY14 TY18 TY19 TY22 TY26 GC37 HQ24 HQ25 HQ26 HQ27 HQ28 HQ29 HQ30 HD30 HD31 HD32 HD37 HD38 HD39 TY28 TY29 TY30 TY33 TY34 TY35 TY36"}, {"ten": "Quà 200–500K", "sp": "HD04", "ma": "HQ20 HD14 HD10 HD26 HD03 HD04 HD05 TY02 TY13 TY20 TY24 TY25 TY08 TY03 TY15 TY11 TY16 TY17 GC33 GC34 GC35 HD28 HD29 HD33 HD34 HD35 HD36 TY31 TY32"}, {"ten": "Quà 500K–1 triệu", "sp": "GC22", "ma": "GC11 GC12 GC14 GC22 GC01 GC24 GC26 GC15 GC16 GC23 GC21 GC20 GC02 GC27 GC18 GC28 GC04 HD01 HD02 TY07 TY21 TY09 TY04 TY10 GC36"}, {"ten": "Quà 1–1,5 triệu", "sp": "GC25", "ma": "GC13 GC17 GC29 GC25 GC19 GC05 GC06 GC07"}, {"ten": "Quà trên 1,5 triệu", "sp": "GC30", "ma": "GC30 GC31 GC32 GC09 TY27"}, {"ten": "Được 5 sao", "sp": "TY13", "ma": "GC12 GC30 GC17 GC01 GC29 GC31 GC26 GC15 GC16 GC25 GC21 GC27 GC18 GC28 GC04 GC05 GC06 GC07 GC09 HQ05 HQ13 HQ14 HD02 TY01 TY02 TY13 TY08 TY14 TY03 TY15 TY10 TY16 TY17 TT01 TT32 TT16 TH20 TH16 TH22 LX05 LX06 BE13 BE01 BE05 BE03 BE04 VH11 VH16 VH02 VH22 DL03 DL09 DT01 DT24 BD07 BD13 BD14 BE17 BE24 BE28 BE34 BE41 GC36 HQ26 MU21 MU22 HD35 HD36 TY29 TY31 TY32 TY33 TY36 GD24 GD27 TH28 TH31 TH35 TT48 LX16 BE50"}, {"ten": "Bán trên 10 nghìn", "sp": "LX01", "ma": "HD13 HD14 HD10 HD15 HD16 MU01 MU09 MU11 MU15 MU16 TY01 TY02 TY13 TY20 TY23 TY24 TY07 TY25 TT03 TT22 TT27 TT01 TT02 TT04 TT13 TT28 KB01 TH01 TH06 TH09 TH20 LX01 LX02 BE11 BE09 BE10 BE12 VH19 VH15 DL01 DT03 DT04 DT05 GD01 GD02 GD07 GD10 GD13 GD14 GD17 GD18 BD01 BD05 BD11 BD12 BE15 BE16 BE21 BE25 BE36 GC34 HQ24 HQ29 MU20 HD28 HD29 HD30 HD33 HD34 TY28 GD22 GD23 GD31 GD32 GD33 GD35 GD36 GD39 GD40 KB04 KB05 TH27 TH32 DL19 DL20 LX10 LX11 LX12 LX13 LX14 LX15 BE48"}];
const NAU_MON=[{"ten": "Biếu bố mẹ", "ma": "TY10 TY01 HD03 MU09"}, {"ten": "Biếu nhà nội, ngoại", "ma": "HQ13 HD10 TY11 MU02"}, {"ten": "Tặng sếp", "ma": "GC13 GC17 GC22 GC30"}, {"ten": "Tặng đối tác", "ma": "GC15 GC20 GC24 GC11 TY04"}, {"ten": "Giỏ quà sang", "ma": "GC01 GC04 GC06 GC07 GC09"}, {"ten": "Biếu bố mẹ vợ, chồng", "ma": "GC29 GC12 GC16 GC25"}, {"ten": "Quà nhân viên", "ma": "HQ06 HQ19 HD17 LX03"}, {"ten": "Tặng thầy cô", "ma": "TY19 HD05 HQ19 HD17"}, {"ten": "Quà cho bé", "ma": "HQ18 HQ08 LX05 BE09"}, {"ten": "Khay mời khách", "ma": "KB02 HD10 HD13 MU04 HQ14"}, {"ten": "Tự gói giỏ quà", "ma": "VH07 VH11 HQ14 HD13 TT03"}, {"ten": "Dọn bàn thờ", "ma": "TH20 TH07 TH02 TH22"}, {"ten": "Bàn thờ ngày Tết", "ma": "TH13 TH01 TH09 TH18"}, {"ten": "Trang trí phòng khách", "ma": "DT08 DL01 DT09 TT41 DT03"}, {"ten": "Trang trí dưới 100K", "ma": "DL03 DT03 DT09 DT02"}, {"ten": "Trang trí cửa, kính", "ma": "DT04 DT05 DT12 DL06"}, {"ten": "Cửa hàng, quán", "ma": "DL01 DL09 DT06 DT23 DL11"}, {"ten": "Cây đào, cây quất", "ma": "DT01 DT20 DT21 DL04 TT24"}, {"ten": "Lì xì đầu năm", "ma": "LX01 LX04 LX02 LX09"}, {"ten": "Mẹ và bé diện Tết", "ma": "BE11 BE09 BE10 BE13"}, {"ten": "Áo dài cả nhà", "ma": "BE15 BE21 BE20 BE10"}, {"ten": "Nấu cỗ, ăn lẩu Tết", "ma": "GD01 GD05 GD07 GD10"}, {"ten": "Dọn nhà đón Tết", "ma": "GD13 GD17 TH20 BD12"}, {"ten": "Bày bàn tiếp khách", "ma": "BD01 BD05 BD13 KB02 TY24"}, {"ten": "Gói bánh chưng", "ma": "GD20 GD21 VH21 TH01"}, {"ten": "Pha trà đãi khách", "ma": "TY24 TY20 HD13 KB03"}];
const CHU={"linkTren": "📖 Cẩm nang sắm Tết", "nutTren": "📖 Cẩm nang Tết", "menuQua": "📖 CẨM NANG SẮM TẾT", "oTim": "Tìm hộp quà, mứt, lì xì, đèn lồng...", "daiNho": "MIỄN PHÍ", "daiLon": "Cẩm nang sắm Tết: chọn quà, gói quà, dọn nhà (18 bài có ảnh)", "danhMucChinh": "Sắm gì cho Tết?", "danhMucPhu": "Chọn theo ngân sách", "goiY": "Biếu ai, sắm gì?", "goiYNho": "Chọn người nhận, có sẵn món gợi ý", "comboTruoc": "Gợi ý:", "trangQua": "📖 Cẩm nang sắm Tết", "muaCho": "Sản phẩm gợi ý", "ghiChuQua": "Nội dung tham khảo, anh chị điều chỉnh theo nếp nhà mình.", "nguonAnh": "Ảnh minh hoạ cẩm nang đã thu nhỏ, có thể được cắt khi hiển thị, giữ giấy phép gốc."};
const MAU={"g": "#b3131b", "gd": "#8a0d14", "gl": "#fdecec", "or": "#c88a12", "bg": "#fdf6ec", "ln": "#f0ddc8", "card": "#fffdf8"};
const BIEU_TUONG_BAI={kh:'📅',qua:'🎁',chon:'🔎',lam:'🧺',nha:'🏮',le:'🕯️'};
const GAN_SAN_PHAM=[["yen", "TY10"], ["tra", "TY01"], ["hat", "HD03"], ["mut", "MU04"], ["hop qua", "VH02"], ["gio", "VH07"], ["keo", "HQ05"], ["banh", "HQ13"], ["li xi", "LX01"], ["den long", "DL01"], ["canh dao", "TT20"], ["nhang", "TH02"], ["nuoc bao sai", "TH06"], ["thap bay", "TH09"], ["ao dai", "BE15"], ["noi", "GD01"], ["khuon", "GD20"], ["hu", "BD05"], ["khan", "BD11"]];
