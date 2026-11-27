const RADICAL_CORE_MEANINGS = {
  // Bộ thông dụng nhất
  "Nhân": "con người",
  "Nhân đứng": "con người",
  "Nhi": "trẻ nhỏ, đôi chân người",
  "Nữ": "người phụ nữ, con gái",
  "Tử": "đứa con, trẻ con",
  "Khẩu": "cái miệng, lời nói, ăn uống",
  "Vi": "vây quanh, bao bọc bốn phía",
  "Mộc": "cây cối, gỗ",
  "Thủy": "dòng nước, chất lỏng",
  "Hỏa": "ngọn lửa, nhiệt độ, nóng",
  "Thổ": "đất đai, thổ nhưỡng",
  "Nhật": "mặt trời, ban ngày, thời gian",
  "Nguyệt": "mặt trăng, tháng, thịt/cơ thể",
  "Nhục": "thịt, bộ phận cơ thể",
  "Tâm": "trái tim, tâm trí, cảm xúc",
  "Tâm đứng": "trái tim, tâm lý, suy nghĩ",
  "Thủ": "bàn tay, động tác của tay",
  "Túc": "bàn chân, đi lại",
  "Ngôn": "lời nói, ngôn ngữ, giao tiếp",
  "Miên": "mái nhà, tổ ấm gia đình",
  "Mịch": "khăn trùm, che phủ (冖) hoặc sợi tơ (纟)",
  "Sước": "bước đi xa, di chuyển, đường sá",
  "Xước": "bước đi xa, di chuyển, đường sá",
  "Xa": "xe cộ, phương tiện giao thông",
  "Điền": "ruộng đồng, đất canh tác",
  "Môn": "cánh cửa, cổng ngõ",
  "Đại": "to lớn, vĩ đại",
  "Tiểu": "nhỏ bé, ít ỏi",
  "Nhất": "số một, khởi đầu vạn vật",
  "Nhị": "số hai, đối xứng âm dương",
  "Bát": "số tám, phân chia rẽ nhánh",
  "Thập": "số mười, hoàn chỉnh, trọn vẹn",
  "Bạch": "màu trắng, sáng sủa, thanh khiết",
  "Ấp": "vùng đất, thành quách, làng xóm (nằm bên phải)",
  "Phụ": "người cha (父) hoặc gò đất, đồi núi (阝 bên trái)",
  "Bối": "vỏ sò, tiền của, quý giá",
  "Thảo": "cỏ cây, hoa lá, thực vật",
  "Trúc": "tre trúc, đồ đan lát, bút sách",
  "Thực": "ăn uống, lương thực, thức ăn",
  "Nạch": "bệnh tật, ốm đau, nằm giường bệnh",
  "Bệnh": "ốm đau, bệnh tật",
  "Vũ": "cơn mưa, mây mưa, thời tiết",
  "Điểu": "loài chim có lông vũ",
  "Trùng": "sâu bọ, côn trùng, bò sát",
  "Khuyển": "con chó, loài thú bốn chân",
  "Mã": "con ngựa, phi nhanh",
  "Dương": "con dê, tốt lành, cát tường",
  "Ngưu": "con trâu, con bò",
  "Ngư": "con cá, thủy sản",
  "Trảo": "móng vuốt, cầm nắm, quặp lấy",
  "Phi": "bay lượn trên bầu trời (飞) hoặc sai trái (非)",
  "Kỷ": "cái bàn nhỏ, ghế nhỏ (几) hoặc bản thân (己)",
  "Cân": "cái rìu, cân đo khối lượng (斤) hoặc khăn vải (巾)",
  "Đao": "con dao, vũ khí, cắt gọt",
  "Lực": "sức lực, sức mạnh cơ bắp",
  "Phương": "phương hướng, vuông vức (方) hoặc cái hộp (匚)",
  "Bao": "bao bọc, ôm lấy",
  "Băng": "băng giá, lạnh lẽo, đông cứng",
  "Cổn": "nét sổ dọc, thông suốt trên dưới",
  "Quyết": "nét móc nhọn",
  "Ất": "mầm cây uốn éo vươn lên",
  "Quynh": "vùng biên cương, xa xôi ngoài thành",
  "Khuyết": "há miệng, ngáp, thiếu thốn",
  "Khiếm": "há miệng, thiếu thốn",
  "Chỉ": "dừng lại, bàn chân đặt trên đất",
  "Sinh": "sinh sôi, sự sống, sinh ra, học trò",
  "Can": "khiên chắn, can thiệp, khô ráo",
  "Thị": "thần linh, tế lễ, phước lành tổ tiên",
  "Thi": "thân người ngồi, mái che",
  "Củng": "hai tay chắp nâng vật quý",
  "Tịch": "buổi chiều tối, đêm muộn",
  "Vương": "vua chúa, bậc quân vương",
  "Ngọc": "viên ngọc quý, đá ngọc",
  "Phong": "ngọn gió, phong thái",
  "Mạch": "lúa mạch, ngũ cốc",
  "Mễ": "hạt gạo, hoa màu",
  "Hòa": "cây lúa trĩu bông",
  "Á": "che đậy, phương Tây",
  "Lập": "đứng thẳng, thiết lập vững vàng",
  "Quảng": "mái nhà rộng bên sườn núi",
  "Hộ": "một cánh cửa, hộ gia đình",
  "Hiệt": "cái đầu, trang giấy",
  "Hiệp": "trang sách, mang theo",
  "Mục": "con mắt, nhìn ngắm",
  "Nhĩ": "cái tai, lắng nghe",
  "Tự": "cái mũi, tự bản thân mình",
  "Kim": "kim loại, sắt thép, vàng bạc, tiền của",
  "Thủ (đầu)": "cái đầu, đứng đầu, thủ đô",
  "Âm": "âm thanh, tiếng nhạc",
  "Tẩu": "chạy, đi bộ nhanh",
  "Xích": "bước chân ngắn bên trái, bước đi",
  "Thỉ": "mũi tên, ngay thẳng",
  "Qua": "binh khí, vũ khí cổ",
  "Cung": "cây cung bắn tên",
  "Thiệt": "cái lưỡi, nếm mùi vị",
  "Bì": "da thú, vỏ ngoài",
  "Thạch": "hòn đá, đá tảng",
  "Thốn": "tấc, gang tay, đơn vị đo",
  "Khí": "không khí, hơi thở, khí trời",
  "Sĩ": "kẻ sĩ, học giả trí thức",
  "Tập": "chim non tập bay, luyện tập",
  "Nha": "răng nanh, răng",
  "Y": "áo quần, trang phục",
  "Cao": "cao lớn, bề thế",
  "Cữu": "cái cối giã gạo",
  "Chủ": "làm chủ, ngọn lửa đèn dầu",
  "Miễn": "tránh khỏi, miễn trừ, sinh nở",
  "Chủy": "cái thìa, dao găm nhỏ",
  "Yêu": "nhỏ bé, sợi tơ mỏng manh",
  "Đầu": "nét chấm đầu trên nóc chữ",
  "Kệ": "đầu con nhím, móng vuốt",
  "Sam": "lông tóc dài, hoa văn trang trí",
  "Lão": "người già, cao tuổi kính trọng",
  "Kiến": "nhìn thấy, gặp gỡ",
  "Lý": "làng xóm, dặm đường (500m)",
  "Huyệt": "hang hốc, hang đá nơi ở thời xưa"
};
function getRadicalLiteralMeaning(radicalRaw) {
  if (!radicalRaw) return "";
  const regex = /Bộ\s+([^)&,\s]+)/g;
  const matches = [];
  let match;
  while ((match = regex.exec(radicalRaw)) !== null) {
    const rawName = match[1].trim();
    matches.push(rawName);
  }
  if (matches.length === 0) {
    for (const [key, meaning] of Object.entries(RADICAL_CORE_MEANINGS)) {
      if (radicalRaw.includes(key)) {
        return `Bộ ${key}: ${meaning}`;
      }
    }
    return radicalRaw;
  }
  const results = matches.map((name) => {
    let cleanName = name;
    if (RADICAL_CORE_MEANINGS[cleanName]) {
      return `Bộ ${cleanName}: ${RADICAL_CORE_MEANINGS[cleanName]}`;
    }
    const baseName = cleanName.replace(/đứng|dưới|trên|phải|trái/g, "").trim();
    if (RADICAL_CORE_MEANINGS[baseName]) {
      return `Bộ ${cleanName}: ${RADICAL_CORE_MEANINGS[baseName]}`;
    }
    return `Bộ ${cleanName}`;
  });
  const uniqueResults = Array.from(new Set(results));
  return uniqueResults.join(" • ");
}
const HSK1_RADICALS_LIST = [
  {
    symbol: "人 / 亻",
    name: "Bộ Nhân (đứng)",
    meaning: "con người",
    pinyin: "rén",
    strokes: 2,
    explanation: "Hình tượng con người đang đứng nghiêng hoặc thẳng. Chữ có bộ Nhân thường liên quan đến con người, xưng hô, tính cách, hành vi hoặc mối quan hệ xã hội.",
    hsk1Examples: [
      { hanzi: "你", pinyin: "nǐ", meaningVi: "bạn, anh, chị (ngôi thứ 2)" },
      { hanzi: "他", pinyin: "tā", meaningVi: "anh ấy, ông ấy" },
      { hanzi: "们", pinyin: "men", meaningVi: "hậu tố số nhiều chỉ người" },
      { hanzi: "什", pinyin: "shén", meaningVi: "cái gì (trong 什么)" },
      { hanzi: "住", pinyin: "zhù", meaningVi: "ở, sinh sống" },
      { hanzi: "做", pinyin: "zuò", meaningVi: "làm việc, nấu nướng" }
    ]
  },
  {
    symbol: "口",
    name: "Bộ Khẩu",
    meaning: "cái miệng, lời nói, ăn uống",
    pinyin: "kǒu",
    strokes: 3,
    explanation: "Hình dáng khuôn miệng mở ra. Chữ có bộ Khẩu thường liên quan đến việc ăn, uống, nói năng, gọi tên hoặc lượng từ chỉ nhân khẩu trong gia đình.",
    hsk1Examples: [
      { hanzi: "吃", pinyin: "chī", meaningVi: "ăn" },
      { hanzi: "喝", pinyin: "hē", meaningVi: "uống" },
      { hanzi: "叫", pinyin: "jiào", meaningVi: "gọi, tên là" },
      { hanzi: "听", pinyin: "tīng", meaningVi: "nghe" },
      { hanzi: "呢", pinyin: "ne", meaningVi: "trợ từ ngữ khí nghi vấn" },
      { hanzi: "哪", pinyin: "nǎ", meaningVi: "đâu, nào" }
    ]
  },
  {
    symbol: "女",
    name: "Bộ Nữ",
    meaning: "người phụ nữ, con gái",
    pinyin: "nǚ",
    strokes: 3,
    explanation: "Hình dáng người phụ nữ dịu dàng. Chữ có bộ Nữ thường biểu thị phái đẹp, người mẹ, chị em gái hoặc những nét đẹp tốt lành.",
    hsk1Examples: [
      { hanzi: "好", pinyin: "hǎo", meaningVi: "tốt, đẹp (ghép Nữ + Tử)" },
      { hanzi: "妈", pinyin: "mā", meaningVi: "mẹ (trong 妈妈)" },
      { hanzi: "她", pinyin: "tā", meaningVi: "cô ấy, bà ấy" },
      { hanzi: "妹", pinyin: "mèi", meaningVi: "em gái (trong 妹妹)" },
      { hanzi: "姐", pinyin: "jiě", meaningVi: "chị gái (trong 姐姐)" }
    ]
  },
  {
    symbol: "子",
    name: "Bộ Tử",
    meaning: "đứa con, trẻ con",
    pinyin: "zǐ",
    strokes: 3,
    explanation: "Hình hài em bé sơ sinh đang vẫy hai tay. Liên quan đến con cái, học tập hoặc làm hậu tố danh từ trong tiếng Hán.",
    hsk1Examples: [
      { hanzi: "字", pinyin: "zì", meaningVi: "chữ, văn tự" },
      { hanzi: "学", pinyin: "xué", meaningVi: "học tập" },
      { hanzi: "孩", pinyin: "hái", meaningVi: "con cái (trong 孩子)" },
      { hanzi: "桌子", pinyin: "zhuōzi", meaningVi: "cái bàn" },
      { hanzi: "椅子", pinyin: "yǐzi", meaningVi: "cái ghế" }
    ]
  },
  {
    symbol: "木",
    name: "Bộ Mộc",
    meaning: "cây cối, gỗ",
    pinyin: "mù",
    strokes: 4,
    explanation: "Hình thân cây có cành lá vươn lên và rễ đâm sâu vào lòng đất. Chữ có bộ Mộc thường chỉ cây cối, hoa quả hoặc đồ vật làm từ gỗ.",
    hsk1Examples: [
      { hanzi: "本", pinyin: "běn", meaningVi: "quyển, cuốn (gốc cây có vạch)" },
      { hanzi: "杯", pinyin: "bēi", meaningVi: "cái cốc, chén (ngày xưa làm bằng gỗ)" },
      { hanzi: "桌", pinyin: "zhuō", meaningVi: "cái bàn gỗ" },
      { hanzi: "机", pinyin: "jī", meaningVi: "máy móc (trong 飞机, 手机)" }
    ]
  },
  {
    symbol: "水 / 氵",
    name: "Bộ Thủy (ba chấm thủy)",
    meaning: "dòng nước, sông ngòi, chất lỏng",
    pinyin: "shuǐ",
    strokes: 4,
    explanation: "Dạng 氵 là 3 giọt nước bắn tung tóe. Chữ có bộ Thủy liên quan đến nước uống, thời tiết mưa ẩm, sông suối hồ biển hoặc dung dịch.",
    hsk1Examples: [
      { hanzi: "水", pinyin: "shuǐ", meaningVi: "nước" },
      { hanzi: "没", pinyin: "méi", meaningVi: "chìm vào nước, không có" },
      { hanzi: "汉", pinyin: "hàn", meaningVi: "sông Hán, tiếng Hán (汉语)" }
    ]
  },
  {
    symbol: "火 / 灬",
    name: "Bộ Hỏa (bốn chấm hỏa)",
    meaning: "ngọn lửa, nhiệt độ, nấu nướng",
    pinyin: "huǒ",
    strokes: 4,
    explanation: "Hình ngọn lửa bùng cháy hoặc 4 đốm lửa than hồng cháy rực dưới đáy nồi. Liên quan đến lửa, nhiệt độ, ánh sáng hoặc nấu nướng.",
    hsk1Examples: [
      { hanzi: "火", pinyin: "huǒ", meaningVi: "lửa (trong 火车: tàu hỏa)" },
      { hanzi: "热", pinyin: "rè", meaningVi: "nóng (có bộ 灬 ở dưới)" },
      { hanzi: "点", pinyin: "diǎn", meaningVi: "chấm, điểm, giờ (bộ 灬 ở dưới)" }
    ]
  },
  {
    symbol: "土",
    name: "Bộ Thổ",
    meaning: "đất đai, thổ nhưỡng",
    pinyin: "tǔ",
    strokes: 3,
    explanation: "Hình mầm cây nhú lên từ mặt đất. Chữ có bộ Thổ thường liên quan đến đất, địa điểm, công trình kiến trúc hoặc ngồi trên đất.",
    hsk1Examples: [
      { hanzi: "在", pinyin: "zài", meaningVi: "ở, tại một địa điểm" },
      { hanzi: "坐", pinyin: "zuò", meaningVi: "ngồi (hai người ngồi tựa trên đất 土)" },
      { hanzi: "块", pinyin: "kuài", meaningVi: "hòn đất, đồng tệ" }
    ]
  },
  {
    symbol: "日",
    name: "Bộ Nhật",
    meaning: "mặt trời, ban ngày, thời gian",
    pinyin: "rì",
    strokes: 4,
    explanation: "Hình tròn mặt trời có điểm đen ở tâm. Chữ có bộ Nhật liên quan đến mặt trời, ánh sáng ban ngày, thời gian, lịch trình.",
    hsk1Examples: [
      { hanzi: "日", pinyin: "rì", meaningVi: "ngày, mặt trời (trong 星期日)" },
      { hanzi: "明", pinyin: "míng", meaningVi: "sáng sủa, ngày mai (ghép Nhật + Nguyệt)" },
      { hanzi: "时", pinyin: "shí", meaningVi: "thời gian, giờ (trong 时候, 小时)" },
      { hanzi: "早", pinyin: "zǎo", meaningVi: "sáng sớm (mặt trời nhú trên cây)" },
      { hanzi: "昨", pinyin: "zuó", meaningVi: "ngày hôm qua" }
    ]
  },
  {
    symbol: "月",
    name: "Bộ Nguyệt (hoặc bộ Nhục)",
    meaning: "mặt trăng, tháng, thịt/cơ thể",
    pinyin: "yuè",
    strokes: 4,
    explanation: "Hình vầng trăng khuyết; hoặc là biến thể của bộ Nhục (thịt). Chữ có bộ Nguyệt chỉ tháng trong năm, hoặc các bộ phận cơ thể con người.",
    hsk1Examples: [
      { hanzi: "月", pinyin: "yuè", meaningVi: "mặt trăng, tháng (几月几号)" },
      { hanzi: "朋", pinyin: "péng", meaningVi: "bạn bè (trong 朋友)" },
      { hanzi: "期", pinyin: "qī", meaningVi: "chu kỳ, tuần lễ (trong 星期)" },
      { hanzi: "有", pinyin: "yǒu", meaningVi: "có" }
    ]
  },
  {
    symbol: "心 / 忄",
    name: "Bộ Tâm (tâm đứng)",
    meaning: "trái tim, tâm tư, tình cảm, cảm xúc",
    pinyin: "xīn",
    strokes: 4,
    explanation: "Hình quả tim với các cuống tim. Chữ có bộ Tâm liên quan đến cảm xúc vui buồn, suy nghĩ, tình yêu thương, đạo đức.",
    hsk1Examples: [
      { hanzi: "您", pinyin: "nín", meaningVi: "ngài, ông (chữ 你 đặt trên bộ Tâm)" },
      { hanzi: "想", pinyin: "xiǎng", meaningVi: "muốn, nhớ, suy nghĩ" },
      { hanzi: "爱", pinyin: "ài", meaningVi: "yêu, thích (có bộ Tâm ở giữa)" },
      { hanzi: "快", pinyin: "kuài", meaningVi: "nhanh, vui vẻ (trong 快乐)" }
    ]
  },
  {
    symbol: "手 / 扌",
    name: "Bộ Thủ (tay)",
    meaning: "bàn tay, động tác của tay",
    pinyin: "shǒu",
    strokes: 4,
    explanation: "Hình bàn tay 5 ngón. Dạng 扌 đứng bên trái biểu thị các hành động dùng tay như cầm, nắm, đánh, gọi, tìm kiếm, đón nhận.",
    hsk1Examples: [
      { hanzi: "手", pinyin: "shǒu", meaningVi: "bàn tay (trong 手机)" },
      { hanzi: "打", pinyin: "dǎ", meaningVi: "đánh, gọi (trong 打电话)" },
      { hanzi: "找", pinyin: "zhǎo", meaningVi: "tìm kiếm" },
      { hanzi: "接", pinyin: "jiē", meaningVi: "đón người, tiếp nhận" }
    ]
  },
  {
    symbol: "言 / 讠",
    name: "Bộ Ngôn",
    meaning: "lời nói, ngôn ngữ, đàm thoại",
    pinyin: "yán",
    strokes: 2,
    explanation: "Hình chiếc lưỡi phát ra lời nói từ miệng. Chữ có bộ Ngôn liên quan đến lời ăn tiếng nói, hỏi han, trò chuyện, cảm ơn.",
    hsk1Examples: [
      { hanzi: "请", pinyin: "qǐng", meaningVi: "mời, xin (trong 请问)" },
      { hanzi: "说", pinyin: "shuō", meaningVi: "nói (trong 说话)" },
      { hanzi: "话", pinyin: "huà", meaningVi: "lời nói (trong 电话)" },
      { hanzi: "谢", pinyin: "xiè", meaningVi: "cảm ơn (trong 谢谢)" },
      { hanzi: "谁", pinyin: "shéi", meaningVi: "ai" },
      { hanzi: "认", pinyin: "rèn", meaningVi: "nhận biết, làm quen (trong 认识)" }
    ]
  },
  {
    symbol: "宀",
    name: "Bộ Miên",
    meaning: "mái nhà, tổ ấm",
    pinyin: "mián",
    strokes: 3,
    explanation: "Hình ảnh mái nhà che chở với nóc nhà và hai vách tường. Chữ có bộ Miên chỉ ngôi nhà, phòng ốc, tổ ấm an cư.",
    hsk1Examples: [
      { hanzi: "家", pinyin: "jiā", meaningVi: "nhà, gia đình (dưới mái nhà có lợn 豕)" },
      { hanzi: "字", pinyin: "zì", meaningVi: "chữ viết (học chữ dưới mái nhà)" },
      { hanzi: "客", pinyin: "kè", meaningVi: "khách (trong 不客气)" },
      { hanzi: "室", pinyin: "shì", meaningVi: "căn phòng (trong 教室)" }
    ]
  },
  {
    symbol: "辶",
    name: "Bộ Sước (xước)",
    meaning: "bước đi xa, di chuyển, đường sá",
    pinyin: "chuò",
    strokes: 3,
    explanation: "Hình bàn chân bước đi trên con đường dài. Chữ có bộ Sước thường chỉ sự di chuyển, hành động đi lại, khoảng cách, đón tiễn.",
    hsk1Examples: [
      { hanzi: "这", pinyin: "zhè", meaningVi: "đây, này" },
      { hanzi: "近", pinyin: "jìn", meaningVi: "gần gũi" },
      { hanzi: "还", pinyin: "hái", meaningVi: "còn, vẫn còn" },
      { hanzi: "送", pinyin: "sòng", meaningVi: "tiễn đưa, tặng" }
    ]
  },
  {
    symbol: "车",
    name: "Bộ Xa",
    meaning: "xe cộ, phương tiện giao thông",
    pinyin: "chē",
    strokes: 4,
    explanation: "Hình chiếc xe ngựa cổ có trục và hai bánh xe. Chỉ các loại phương tiện chuyên chở trên đường bộ hoặc đường ray.",
    hsk1Examples: [
      { hanzi: "车", pinyin: "chē", meaningVi: "xe (trong 开车)" },
      { hanzi: "火车", pinyin: "huǒchē", meaningVi: "tàu hỏa" },
      { hanzi: "出租车", pinyin: "chūzūchē", meaningVi: "xe taxi" }
    ]
  },
  {
    symbol: "田",
    name: "Bộ Điền",
    meaning: "ruộng đồng, đất đai canh tác",
    pinyin: "tián",
    strokes: 5,
    explanation: "Hình ô ruộng đất màu mỡ được chia thành 4 khoảnh bờ bao vuông vắn. Liên quan đến trồng trọt, đất đai, sức lực đồng áng.",
    hsk1Examples: [
      { hanzi: "男", pinyin: "nán", meaningVi: "người đàn ông (dùng sức 力 trên đồng 田)" },
      { hanzi: "里", pinyin: "lǐ", meaningVi: "bên trong, làng xóm (ghép Điền + Thổ)" }
    ]
  },
  {
    symbol: "门",
    name: "Bộ Môn",
    meaning: "cánh cửa, cổng ngõ",
    pinyin: "mén",
    strokes: 3,
    explanation: "Hình hai cánh cổng khép mở. Chữ có bộ Môn chỉ cánh cửa, ngõ ngách, hoặc hành động đóng mở, hỏi han trước cửa.",
    hsk1Examples: [
      { hanzi: "问", pinyin: "wèn", meaningVi: "hỏi (mở miệng 口 hỏi trước cửa 门)" },
      { hanzi: "间", pinyin: "jiān", meaningVi: "gian phòng, khoảng giữa (trong 房间)" }
    ]
  },
  {
    symbol: "大",
    name: "Bộ Đại",
    meaning: "to lớn, vĩ đại",
    pinyin: "dà",
    strokes: 3,
    explanation: "Hình một người dang rộng cả hai cánh tay và hai chân, biểu thị vóc dáng to lớn hùng dũng.",
    hsk1Examples: [
      { hanzi: "大", pinyin: "dà", meaningVi: "to lớn" },
      { hanzi: "太", pinyin: "tài", meaningVi: "quá, lắm (trong 不太忙)" },
      { hanzi: "天", pinyin: "tiān", meaningVi: "bầu trời (ở trên đầu người to lớn)" }
    ]
  },
  {
    symbol: "小",
    name: "Bộ Tiểu",
    meaning: "nhỏ bé, ít ỏi",
    pinyin: "xiǎo",
    strokes: 3,
    explanation: "Hình chia tách một vật to ra thành các phần nhỏ bé. Biểu thị kích thước nhỏ hoặc số lượng ít ỏi.",
    hsk1Examples: [
      { hanzi: "小", pinyin: "xiǎo", meaningVi: "nhỏ, bé (trong 小丽, 小学)" },
      { hanzi: "少", pinyin: "shǎo", meaningVi: "ít (trong 多少)" }
    ]
  },
  {
    symbol: "一",
    name: "Bộ Nhất",
    meaning: "số một, khởi đầu vạn vật",
    pinyin: "yī",
    strokes: 1,
    explanation: "Một nét ngang đơn giản biểu thị sự thống nhất, khởi nguyên của vũ trụ và con số 1.",
    hsk1Examples: [
      { hanzi: "一", pinyin: "yī", meaningVi: "số 1 (trong 一杯, 一半)" },
      { hanzi: "不", pinyin: "bù", meaningVi: "không (phủ định)" },
      { hanzi: "下", pinyin: "xià", meaningVi: "dưới, xuống (dưới nét ngang)" }
    ]
  },
  {
    symbol: "八",
    name: "Bộ Bát",
    meaning: "số tám, phân chia rẽ nhánh",
    pinyin: "bā",
    strokes: 2,
    explanation: "Hai nét rẽ ra hai phía, tượng trưng cho sự phân chia tách rời, mang âm vang phát tài cát tường.",
    hsk1Examples: [
      { hanzi: "八", pinyin: "bā", meaningVi: "số 8" },
      { hanzi: "六", pinyin: "liù", meaningVi: "số 6" }
    ]
  },
  {
    symbol: "十",
    name: "Bộ Thập",
    meaning: "số mười, trọn vẹn đầy đủ",
    pinyin: "shí",
    strokes: 2,
    explanation: "Nét ngang đại diện đông tây, nét dọc nam bắc, bốn phương tám hướng tụ hội viên mãn con số 10.",
    hsk1Examples: [
      { hanzi: "十", pinyin: "shí", meaningVi: "số 10" },
      { hanzi: "午", pinyin: "wǔ", meaningVi: "buổi trưa 12h (trong 中午, 下午)" }
    ]
  },
  {
    symbol: "阝",
    name: "Bộ Phụ (trái) / Bộ Ấp (phải)",
    meaning: "gò đất đồi núi (trái) / vùng đất, thành quách (phải)",
    pinyin: "fù / yà",
    strokes: 2,
    explanation: "Nếu nằm bên trái là bộ Phụ (gò đồi, địa thế hiểm trở); nếu nằm bên phải là bộ Ấp (đất phong, thành lũy, đô thị).",
    hsk1Examples: [
      { hanzi: "院", pinyin: "yuàn", meaningVi: "viện, sân (trong 医院: bệnh viện)" },
      { hanzi: "都", pinyin: "dōu", meaningVi: "đều, tất cả; thủ đô (首都)" },
      { hanzi: "那", pinyin: "nà", meaningVi: "kia, đó" }
    ]
  },
  {
    symbol: "纟 / 糸",
    name: "Bộ Mịch",
    meaning: "sợi tơ, dệt vải, liên kết",
    pinyin: "mì",
    strokes: 3,
    explanation: "Hình bó sợi tơ tằm mềm mại. Chữ có bộ Mịch liên quan đến tơ lụa, vải vóc, màu sắc dệt nhuộm hoặc sự dây dưa kết nối.",
    hsk1Examples: [
      { hanzi: "红", pinyin: "hóng", meaningVi: "màu đỏ (nhuộm vải)" },
      { hanzi: "给", pinyin: "gěi", meaningVi: "cho, đưa cho (kết nối trao tặng)" }
    ]
  },
  {
    symbol: "饣 / 食",
    name: "Bộ Thực",
    meaning: "ăn uống, lương thực, thức ăn",
    pinyin: "shí",
    strokes: 3,
    explanation: "Hình chiếc vung đậy thố cơm thơm phức. Chữ có bộ Thực liên quan đến thức ăn, đồ ăn, cơm bánh, bữa sáng, nhà hàng.",
    hsk1Examples: [
      { hanzi: "饭", pinyin: "fàn", meaningVi: "cơm, bữa ăn (trong 米饭, 早饭)" },
      { hanzi: "馆", pinyin: "guǎn", meaningVi: "quán ăn, nhà hàng (trong 饭馆)" }
    ]
  },
  {
    symbol: "疒",
    name: "Bộ Nạch (bộ Bệnh)",
    meaning: "bệnh tật, ốm đau, giường bệnh",
    pinyin: "nè",
    strokes: 5,
    explanation: "Hình người bệnh đang nằm nghiêng trên chiếc giường sốt toát mồ hôi. Liên quan đến ốm đau, vết thương, dịch bệnh.",
    hsk1Examples: [
      { hanzi: "病", pinyin: "bìng", meaningVi: "bệnh, ốm đau (trong 病人: bệnh nhân)" }
    ]
  },
  {
    symbol: "雨",
    name: "Bộ Vũ",
    meaning: "cơn mưa, mây mưa, thời tiết",
    pinyin: "yǔ",
    strokes: 8,
    explanation: "Hình đám mây trên trời che phủ và 4 giọt nước mưa rơi xuống. Liên quan đến mưa, tuyết, sương mù, sấm sét.",
    hsk1Examples: [
      { hanzi: "雨", pinyin: "yǔ", meaningVi: "mưa (trong 下雨: trời mưa)" },
      { hanzi: "雪", pinyin: "xuě", meaningVi: "tuyết (trong 下雪: tuyết rơi)" },
      { hanzi: "电", pinyin: "diàn", meaningVi: "điện, sấm chớp (trong 电话, 电影)" }
    ]
  },
  {
    symbol: "鸟",
    name: "Bộ Điểu",
    meaning: "loài chim có lông vũ",
    pinyin: "niǎo",
    strokes: 5,
    explanation: "Hình vẽ con chim có mỏ nhọn, mắt tròn, cánh lông vũ và chiếc đuôi dài.",
    hsk1Examples: [
      { hanzi: "鸡蛋", pinyin: "jīdàn", meaningVi: "trứng gà (chữ 鸡 có bộ Điểu)" }
    ]
  },
  {
    symbol: "虫",
    name: "Bộ Trùng",
    meaning: "sâu bọ, côn trùng, bò sát",
    pinyin: "chóng",
    strokes: 6,
    explanation: "Hình con sâu bọ hoặc rắn uốn mình trườn trên mặt đất.",
    hsk1Examples: [
      { hanzi: "蛋", pinyin: "dàn", meaningVi: "trứng (có bộ Trùng 虫 ở dưới)" }
    ]
  },
  {
    symbol: "艹",
    name: "Bộ Thảo",
    meaning: "cỏ cây, hoa lá, thảo mộc",
    pinyin: "cǎo",
    strokes: 3,
    explanation: "Hình hai nhánh mầm cỏ non đâm chồi vươn lên đón nắng. Liên quan đến thảo mộc, rau củ, chè trà, thuốc nam.",
    hsk1Examples: [
      { hanzi: "茶", pinyin: "chá", meaningVi: "trà, lá chè (có bộ Thảo 艹 trên đầu)" },
      { hanzi: "药", pinyin: "yào", meaningVi: "thuốc chữa bệnh" }
    ]
  },
  {
    symbol: "飞",
    name: "Bộ Phi",
    meaning: "bay lượn trên bầu trời",
    pinyin: "fēi",
    strokes: 3,
    explanation: "Hình dáng cánh chim giang rộng liệng bay trong không gian.",
    hsk1Examples: [
      { hanzi: "飞机", pinyin: "fēijī", meaningVi: "máy bay" }
    ]
  },
  {
    symbol: "麦",
    name: "Bộ Mạch",
    meaning: "lúa mạch, bột mì, ngũ cốc",
    pinyin: "mài",
    strokes: 7,
    explanation: "Hình bông lúa mạch có râu dài trổ hạt trĩu cành. Liên quan đến bột mì, bánh mì.",
    hsk1Examples: [
      { hanzi: "面包", pinyin: "miànbāo", meaningVi: "bánh mì" }
    ]
  },
  {
    symbol: "首",
    name: "Bộ Thủ (đầu)",
    meaning: "cái đầu, người đứng đầu, thủ đô",
    pinyin: "shǒu",
    strokes: 9,
    explanation: "Hình cái đầu người có tóc phía trên và mắt mũi. Liên quan đến vị trí dẫn đầu hoặc thủ đô đất nước.",
    hsk1Examples: [
      { hanzi: "首都", pinyin: "shǒudū", meaningVi: "thủ đô" }
    ]
  }
];
export {
  HSK1_RADICALS_LIST,
  RADICAL_CORE_MEANINGS,
  getRadicalLiteralMeaning
};
