/**
 * HSK 1 Translation Practice Curriculum — 13 Structured Lessons
 * - Bài 1-2-3 (11 câu: 6 Trung -> Việt + 5 Việt -> Trung theo đúng đề bài)
 * - Bài 4 đến Bài 15 (12 bài riêng biệt, tổng cộng 13 bài)
 * Mỗi câu gồm câu gốc, đáp án gợi ý đầy đủ (Chữ Hán, Pinyin, Tiếng Việt),
 * bộ từ khóa chấm linh hoạt và bảng từ vựng từng từ trong câu để tự học sau khi kiểm tra.
 */

export const TRANSLATION_LESSONS = [
  {
    id: 'b123',
    shortLabel: 'Bài 1-2-3',
    titleCn: '你好 · 名字 · 国籍',
    titleVi: 'Bài 1-2-3: Chào hỏi, Tên tuổi & Quốc tịch',
    descriptionVi:
      'Tổng hợp 11 câu luyện dịch căn bản (6 câu Trung ➔ Việt & 5 câu Việt ➔ Trung kèm Pinyin) giúp nắm chắc cách chào hỏi, hỏi tên, quốc tịch và hỏi thăm.',
    items: [
      {
        id: 't123-1',
        direction: 'cn2vi',
        chinese: '老师，您好！很高兴认识您。',
        pinyin: 'Lǎoshī, nín hǎo! Hěn gāoxìng rènshi nín.',
        vietnamese: 'Thưa thầy/cô, em chào thầy/cô ạ! Rất vui được quen biết thầy/cô.',
        acceptedAnswers: [
          'Thưa thầy, chào thầy! Rất vui được quen biết thầy.',
          'Thưa cô, chào cô! Rất vui được quen biết cô.',
          'Chào thầy! Rất vui được làm quen với thầy.',
          'Chào cô! Rất vui được làm quen với cô.',
          'Thầy ơi, chào thầy! Rất vui được gặp thầy.'
        ],
        keywordGroups: [
          ['thay', 'co', 'giao vien'],
          ['chao', 'xin chao'],
          ['vui', 'han hanh'],
          ['quen', 'biet', 'gap']
        ],
        vocab: [
          { hanzi: '老师', pinyin: 'lǎoshī', meaning: 'thầy giáo, cô giáo' },
          { hanzi: '您', pinyin: 'nín', meaning: 'ngài, thầy/cô (cách xưng hô kính trọng)' },
          { hanzi: '好', pinyin: 'hǎo', meaning: 'tốt, khỏe (您好: chào ngài/thầy/cô)' },
          { hanzi: '很', pinyin: 'hěn', meaning: 'rất' },
          { hanzi: '高兴', pinyin: 'gāoxìng', meaning: 'vui vẻ, vui mừng' },
          { hanzi: '认识', pinyin: 'rènshi', meaning: 'quen biết, làm quen' }
        ]
      },
      {
        id: 't123-2',
        direction: 'cn2vi',
        chinese: '请问，你的中文老师叫什么名字？',
        pinyin: 'Qǐngwèn, nǐ de Zhōngwén lǎoshī jiào shénme míngzi?',
        vietnamese: 'Xin hỏi, giáo viên tiếng Trung của bạn tên là gì?',
        acceptedAnswers: [
          'Xin hỏi, thầy giáo tiếng Trung của bạn tên là gì?',
          'Xin hỏi, cô giáo tiếng Trung của bạn tên là gì?',
          'Cho hỏi giáo viên tiếng Trung của bạn tên gì?'
        ],
        keywordGroups: [
          ['xin hoi', 'cho hoi'],
          ['tieng trung', 'trung van', 'hoa ngu', 'tieng hoa'],
          ['giao vien', 'thay', 'co'],
          ['ten', 'ten gi', 'ten la gi']
        ],
        vocab: [
          { hanzi: '请问', pinyin: 'qǐngwèn', meaning: 'xin hỏi, cho hỏi' },
          { hanzi: '你的', pinyin: 'nǐ de', meaning: 'của bạn' },
          { hanzi: '中文', pinyin: 'Zhōngwén', meaning: 'tiếng Trung, Trung văn' },
          { hanzi: '老师', pinyin: 'lǎoshī', meaning: 'giáo viên, thầy/cô giáo' },
          { hanzi: '叫', pinyin: 'jiào', meaning: 'tên là, gọi là' },
          { hanzi: '什么', pinyin: 'shénme', meaning: 'cái gì' },
          { hanzi: '名字', pinyin: 'míngzi', meaning: 'tên' }
        ]
      },
      {
        id: 't123-3',
        direction: 'cn2vi',
        chinese: '他不是中国人，他是法国人。',
        pinyin: 'Tā bú shì Zhōngguórén, tā shì Fǎguórén.',
        vietnamese: 'Anh ấy không phải là người Trung Quốc, anh ấy là người Pháp.',
        acceptedAnswers: [
          'Cậu ấy không phải người Trung Quốc, cậu ấy là người Pháp.',
          'Ông ấy không phải là người Trung Quốc, ông ấy là người Pháp.',
          'Anh ấy không phải người Trung Quốc mà là người Pháp.'
        ],
        keywordGroups: [
          ['anh ay', 'cau ay', 'ong ay', 'ban ay'],
          ['khong phai'],
          ['trung quoc'],
          ['phap']
        ],
        vocab: [
          { hanzi: '他', pinyin: 'tā', meaning: 'anh ấy, ông ấy, cậu ấy' },
          { hanzi: '不是', pinyin: 'bú shì', meaning: 'không phải là' },
          { hanzi: '中国人', pinyin: 'Zhōngguórén', meaning: 'người Trung Quốc' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '法国人', pinyin: 'Fǎguórén', meaning: 'người Pháp' }
        ]
      },
      {
        id: 't123-4',
        direction: 'cn2vi',
        chinese: '这是谁的女朋友？—— 这是陈天中的女朋友。',
        pinyin: 'Zhè shì shéi de nǚpéngyou? —— Zhè shì Chén Tiānzhōng de nǚpéngyou.',
        vietnamese: 'Đây là bạn gái của ai? — Đây là bạn gái của Trần Thiên Trung.',
        acceptedAnswers: [
          'Đây là bạn gái của ai vậy? Đây là bạn gái của Trần Thiên Trung.',
          'Đây là người yêu của ai? Đây là bạn gái của Trần Thiên Trung.'
        ],
        keywordGroups: [
          ['day la'],
          ['ban gai', 'nguoi yeu'],
          ['cua ai', 'ai'],
          ['tran thien trung', 'chen tianzhong']
        ],
        vocab: [
          { hanzi: '这', pinyin: 'zhè', meaning: 'đây, này' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '谁', pinyin: 'shéi', meaning: 'ai' },
          { hanzi: '的', pinyin: 'de', meaning: 'của (trợ từ kết cấu)' },
          { hanzi: '女朋友', pinyin: 'nǚpéngyou', meaning: 'bạn gái' },
          { hanzi: '陈天中', pinyin: 'Chén Tiānzhōng', meaning: 'Trần Thiên Trung (tên riêng)' }
        ]
      },
      {
        id: 't123-5',
        direction: 'cn2vi',
        chinese: '你工作还忙吗？—— 我不太忙。',
        pinyin: 'Nǐ gōngzuò hái máng ma? —— Wǒ bú tài máng.',
        vietnamese: 'Công việc của bạn có còn bận không? — Tôi không bận lắm.',
        acceptedAnswers: [
          'Công việc của bạn còn bận không? Tôi không bận lắm.',
          'Bạn làm việc có bận không? Tôi không quá bận.',
          'Công việc của bạn có bận không? Tôi không bận lắm.'
        ],
        keywordGroups: [
          ['cong viec', 'lam viec'],
          ['ban'],
          ['khong', 'khong ban lam', 'khong qua ban']
        ],
        vocab: [
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '工作', pinyin: 'gōngzuò', meaning: 'công việc, làm việc' },
          { hanzi: '还', pinyin: 'hái', meaning: 'vẫn, còn' },
          { hanzi: '忙', pinyin: 'máng', meaning: 'bận, bận rộn' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không (trợ từ nghi vấn cuối câu)' },
          { hanzi: '不太', pinyin: 'bú tài', meaning: 'không ... lắm, không quá ...' }
        ]
      },
      {
        id: 't123-6',
        direction: 'cn2vi',
        chinese: '我们很想你们！—— 我也想你们，再见！',
        pinyin: 'Wǒmen hěn xiǎng nǐmen! —— Wǒ yě xiǎng nǐmen, zàijiàn!',
        vietnamese: 'Chúng tôi rất nhớ các bạn! — Tôi cũng nhớ các bạn, tạm biệt!',
        acceptedAnswers: [
          'Chúng mình rất nhớ các bạn! Mình cũng nhớ các bạn, tạm biệt!',
          'Chúng tôi rất nhớ mọi người! Tôi cũng nhớ các bạn, hẹn gặp lại!'
        ],
        keywordGroups: [
          ['chung toi', 'chung minh', 'bon minh'],
          ['nho'],
          ['cac ban', 'moi nguoi'],
          ['tam biet', 'hen gap lai']
        ],
        vocab: [
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng tôi, chúng mình' },
          { hanzi: '很', pinyin: 'hěn', meaning: 'rất' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'nhớ, nhớ nhung' },
          { hanzi: '你们', pinyin: 'nǐmen', meaning: 'các bạn' },
          { hanzi: '也', pinyin: 'yě', meaning: 'cũng' },
          { hanzi: '再见', pinyin: 'zàijiàn', meaning: 'tạm biệt' }
        ]
      },
      {
        id: 't123-7',
        direction: 'vi2cn',
        chinese: '大家好，我叫小丽。',
        pinyin: 'Dàjiā hǎo, wǒ jiào Xiǎolì.',
        vietnamese: 'Chào mọi người, tôi tên là Tiểu Lệ.',
        acceptedAnswers: [
          '大家好，我叫小丽。',
          '大家好！我叫小丽。',
          '你们好，我叫小丽。',
          'Dàjiā hǎo, wǒ jiào Xiǎolì.',
          'da jia hao wo jiao xiao li'
        ],
        vocab: [
          { hanzi: '大家', pinyin: 'dàjiā', meaning: 'mọi người' },
          { hanzi: '大家好', pinyin: 'dàjiā hǎo', meaning: 'chào mọi người' },
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi, mình' },
          { hanzi: '叫', pinyin: 'jiào', meaning: 'tên là, gọi là' },
          { hanzi: '小丽', pinyin: 'Xiǎolì', meaning: 'Tiểu Lệ (tên riêng)' }
        ]
      },
      {
        id: 't123-8',
        direction: 'vi2cn',
        chinese: '请问，你是哪国人？',
        pinyin: 'Qǐngwèn, nǐ shì nǎ guó rén?',
        vietnamese: 'Xin hỏi, bạn là người nước nào?',
        acceptedAnswers: [
          '请问，你是哪国人？',
          '请问你是哪国人',
          'Qǐngwèn, nǐ shì nǎ guó rén?',
          'qing wen ni shi na guo ren'
        ],
        vocab: [
          { hanzi: '请问', pinyin: 'qǐngwèn', meaning: 'xin hỏi' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '哪', pinyin: 'nǎ', meaning: 'nào' },
          { hanzi: '国', pinyin: 'guó', meaning: 'nước, quốc gia' },
          { hanzi: '人', pinyin: 'rén', meaning: 'người' }
        ]
      },
      {
        id: 't123-9',
        direction: 'vi2cn',
        chinese: '认识你我也很高兴。',
        pinyin: 'Rènshi nǐ wǒ yě hěn gāoxìng.',
        vietnamese: 'Quen biết bạn tôi cũng rất vui.',
        acceptedAnswers: [
          '认识你我也很高兴。',
          '认识你，我也很高兴。',
          '我也很高兴认识你。',
          'Rènshi nǐ wǒ yě hěn gāoxìng.',
          'ren shi ni wo ye hen gao xing'
        ],
        vocab: [
          { hanzi: '认识', pinyin: 'rènshi', meaning: 'quen biết' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '也', pinyin: 'yě', meaning: 'cũng' },
          { hanzi: '很', pinyin: 'hěn', meaning: 'rất' },
          { hanzi: '高兴', pinyin: 'gāoxìng', meaning: 'vui, vui mừng' }
        ]
      },
      {
        id: 't123-10',
        direction: 'vi2cn',
        chinese: '我的中文老师是越南人。',
        pinyin: 'Wǒ de Zhōngwén lǎoshī shì Yuènánrén.',
        vietnamese: 'Giáo viên tiếng Trung của tôi là người Việt Nam.',
        acceptedAnswers: [
          '我的中文老师是越南人。',
          '我的汉语老师是越南人。',
          'Wǒ de Zhōngwén lǎoshī shì Yuènánrén.',
          'Wǒ de Hànyǔ lǎoshī shì Yuènánrén.',
          'wo de zhong wen lao shi shi yue nan ren',
          'wo de han yu lao shi shi yue nan ren'
        ],
        vocab: [
          { hanzi: '我的', pinyin: 'wǒ de', meaning: 'của tôi' },
          { hanzi: '中文', pinyin: 'Zhōngwén', meaning: 'tiếng Trung (hoặc 汉语 Hànyǔ)' },
          { hanzi: '老师', pinyin: 'lǎoshī', meaning: 'giáo viên' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '越南人', pinyin: 'Yuènánrén', meaning: 'người Việt Nam' }
        ]
      },
      {
        id: 't123-11',
        direction: 'vi2cn',
        chinese: '你姐姐忙吗？',
        pinyin: 'Nǐ jiějie máng ma?',
        vietnamese: 'Chị gái của bạn có bận không?',
        acceptedAnswers: [
          '你姐姐忙吗？',
          '你的姐姐忙吗？',
          '你姐姐工作忙吗？',
          'Nǐ jiějie máng ma?',
          'Nǐ de jiějie máng ma?',
          'ni jie jie mang ma',
          'ni de jie jie mang ma'
        ],
        vocab: [
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '姐姐', pinyin: 'jiějie', meaning: 'chị gái' },
          { hanzi: '忙', pinyin: 'máng', meaning: 'bận, bận rộn' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không (từ hỏi cuối câu)' }
        ]
      }
    ]
  },
  {
    id: 'b4',
    shortLabel: 'Bài 4',
    titleCn: '我有两个孩子',
    titleVi: 'Bài 4: Gia đình, Tuổi tác & Số lượng',
    descriptionVi:
      'Tổng hợp 10 câu luyện dịch Bài 4 (5 câu Trung ➔ Việt & 5 câu Việt ➔ Trung kèm chữ Hán và Pinyin) giúp thành thạo cách hỏi số người trong nhà, tuổi tác và số lượng học sinh.',
    items: [
      {
        id: 't4-1',
        direction: 'cn2vi',
        chinese: '他有二十个学生，你呢？',
        pinyin: 'Tā yǒu èrshí gè xuésheng, nǐ ne?',
        vietnamese: 'Anh ấy có hai mươi học sinh, còn bạn thì sao?',
        acceptedAnswers: [
          'Anh ấy có 20 học sinh, còn bạn thì sao?',
          'Thầy ấy có hai mươi học sinh, còn bạn?',
          'Ông ấy có 20 học sinh, còn bạn thì sao?',
          'Anh ấy có hai mươi sinh viên, còn bạn thì sao?'
        ],
        keywordGroups: [
          ['anh ay', 'thay ay', 'ong ay', 'cau ay'],
          ['co'],
          ['hai muoi', '20'],
          ['hoc sinh', 'sinh vien'],
          ['con ban', 'ban thi sao']
        ],
        vocab: [
          { hanzi: '他', pinyin: 'tā', meaning: 'anh ấy, ông ấy, thầy ấy' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '二十', pinyin: 'èrshí', meaning: 'hai mươi (20)' },
          { hanzi: '个', pinyin: 'gè', meaning: 'cái, người (lượng từ thông dụng)' },
          { hanzi: '学生', pinyin: 'xuésheng', meaning: 'học sinh, sinh viên' },
          { hanzi: '你呢', pinyin: 'nǐ ne', meaning: 'còn bạn thì sao?' }
        ]
      },
      {
        id: 't4-2',
        direction: 'cn2vi',
        chinese: '你家有几口人？—— 我家有四口人。',
        pinyin: 'Nǐ jiā yǒu jǐ kǒu rén? —— Wǒ jiā yǒu sì kǒu rén.',
        vietnamese: 'Nhà bạn có mấy người? — Nhà tôi có bốn người.',
        acceptedAnswers: [
          'Nhà bạn có mấy người? Nhà tôi có 4 người.',
          'Gia đình bạn có mấy người? Gia đình tôi có bốn người.',
          'Nhà bạn có bao nhiêu người? Nhà tôi có bốn người.'
        ],
        keywordGroups: [
          ['nha ban', 'gia dinh ban'],
          ['may', 'bao nhieu'],
          ['nha toi', 'gia dinh toi'],
          ['bon', '4']
        ],
        vocab: [
          { hanzi: '你家', pinyin: 'nǐ jiā', meaning: 'nhà bạn, gia đình bạn' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '几', pinyin: 'jǐ', meaning: 'mấy (hỏi số lượng dưới 10)' },
          { hanzi: '口', pinyin: 'kǒu', meaning: 'nhân khẩu (lượng từ chỉ người trong gia đình)' },
          { hanzi: '人', pinyin: 'rén', meaning: 'người' },
          { hanzi: '我家', pinyin: 'wǒ jiā', meaning: 'nhà tôi, gia đình tôi' },
          { hanzi: '四', pinyin: 'sì', meaning: 'bốn (4)' }
        ]
      },
      {
        id: 't4-3',
        direction: 'cn2vi',
        chinese: '我有两个哥哥，没有妹妹。',
        pinyin: 'Wǒ yǒu liǎng gè gēge, méiyǒu mèimei.',
        vietnamese: 'Tôi có hai anh trai, không có em gái.',
        acceptedAnswers: [
          'Tôi có 2 anh trai, không có em gái.',
          'Tôi có hai người anh trai, không có em gái.',
          'Mình có hai anh trai, không có em gái.'
        ],
        keywordGroups: [
          ['toi', 'minh', 'em'],
          ['hai', '2'],
          ['anh trai'],
          ['khong co'],
          ['em gai']
        ],
        vocab: [
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi, mình' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '两', pinyin: 'liǎng', meaning: 'hai (dùng trước lượng từ)' },
          { hanzi: '个', pinyin: 'gè', meaning: 'người, cái (lượng từ)' },
          { hanzi: '哥哥', pinyin: 'gēge', meaning: 'anh trai' },
          { hanzi: '没有', pinyin: 'méiyǒu', meaning: 'không có' },
          { hanzi: '妹妹', pinyin: 'mèimei', meaning: 'em gái' }
        ]
      },
      {
        id: 't4-4',
        direction: 'cn2vi',
        chinese: '这是您儿子吗？他今年几岁？',
        pinyin: 'Zhè shì nín érzi ma? Tā jīnnián jǐ suì?',
        vietnamese: 'Đây là con trai của ngài/ông/bà phải không? Cháu năm nay mấy tuổi?',
        acceptedAnswers: [
          'Đây là con trai của bạn phải không? Cậu ấy năm nay mấy tuổi?',
          'Đây là con trai của anh/chị à? Bé năm nay mấy tuổi?',
          'Đây là con trai của ngài ạ? Nó năm nay mấy tuổi?',
          'Đây có phải con trai của thầy/cô không? Cháu năm nay mấy tuổi?'
        ],
        keywordGroups: [
          ['day la', 'day co phai'],
          ['con trai'],
          ['nam nay'],
          ['may tuoi', 'bao nhieu tuoi']
        ],
        vocab: [
          { hanzi: '这', pinyin: 'zhè', meaning: 'đây, này' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '您', pinyin: 'nín', meaning: 'ngài, ông/bà, anh/chị (kính trọng)' },
          { hanzi: '儿子', pinyin: 'érzi', meaning: 'con trai' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'phải không, à (trợ từ nghi vấn)' },
          { hanzi: '今年', pinyin: 'jīnnián', meaning: 'năm nay' },
          { hanzi: '几岁', pinyin: 'jǐ suì', meaning: 'mấy tuổi (thường hỏi trẻ dưới 10 tuổi)' }
        ]
      },
      {
        id: 't4-5',
        direction: 'cn2vi',
        chinese: '王老师的女儿今年多大？',
        pinyin: 'Wáng lǎoshī de nǚ’ér jīnnián duō dà?',
        vietnamese: 'Con gái của thầy/cô Vương năm nay bao nhiêu tuổi?',
        acceptedAnswers: [
          'Con gái của thầy Vương năm nay bao nhiêu tuổi?',
          'Con gái của cô Vương năm nay bao nhiêu tuổi?',
          'Con gái thầy Vương năm nay mấy tuổi?'
        ],
        keywordGroups: [
          ['thay vuong', 'co vuong', 'giao vien vuong'],
          ['con gai'],
          ['nam nay'],
          ['bao nhieu tuoi', 'may tuoi']
        ],
        vocab: [
          { hanzi: '王老师', pinyin: 'Wáng lǎoshī', meaning: 'thầy Vương / cô Vương' },
          { hanzi: '的', pinyin: 'de', meaning: 'của' },
          { hanzi: '女儿', pinyin: 'nǚ’ér', meaning: 'con gái' },
          { hanzi: '今年', pinyin: 'jīnnián', meaning: 'năm nay' },
          { hanzi: '多大', pinyin: 'duō dà', meaning: 'bao nhiêu tuổi' }
        ]
      },
      {
        id: 't4-6',
        direction: 'vi2cn',
        chinese: '你家有几口人？',
        pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?',
        vietnamese: 'Nhà bạn có mấy người?',
        acceptedAnswers: [
          '你家有几口人？',
          '你的家有几口人？',
          '你家有几个人？',
          'Nǐ jiā yǒu jǐ kǒu rén?',
          'ni jia you ji kou ren',
          'ni jia you ji ge ren'
        ],
        vocab: [
          { hanzi: '你家', pinyin: 'nǐ jiā', meaning: 'nhà bạn' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '几', pinyin: 'jǐ', meaning: 'mấy' },
          { hanzi: '口', pinyin: 'kǒu', meaning: 'nhân khẩu (lượng từ chỉ người trong nhà)' },
          { hanzi: '人', pinyin: 'rén', meaning: 'người' }
        ]
      },
      {
        id: 't4-7',
        direction: 'vi2cn',
        chinese: '我有两个孩子：一个儿子和一个女儿。',
        pinyin: 'Wǒ yǒu liǎng gè háizi: yí gè érzi hé yí gè nǚ’ér.',
        vietnamese: 'Tôi có hai đứa con: một đứa con trai và một đứa con gái.',
        acceptedAnswers: [
          '我有两个孩子：一个儿子和一个女儿。',
          '我有两个孩子，一个儿子和一个女儿。',
          '我有两个孩子：一个儿子，一个女儿。',
          '我有两个孩子，一个儿子，一个女儿。',
          'Wǒ yǒu liǎng gè háizi: yí gè érzi hé yí gè nǚ’ér.',
          'wo you liang ge hai zi yi ge er zi he yi ge nu er',
          'wo you liang ge hai zi yi ge er zi yi ge nu er'
        ],
        vocab: [
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '两个', pinyin: 'liǎng gè', meaning: 'hai (đứa/người)' },
          { hanzi: '孩子', pinyin: 'háizi', meaning: 'con, đứa trẻ' },
          { hanzi: '一个', pinyin: 'yí gè', meaning: 'một (đứa/người)' },
          { hanzi: '儿子', pinyin: 'érzi', meaning: 'con trai' },
          { hanzi: '和', pinyin: 'hé', meaning: 'và' },
          { hanzi: '女儿', pinyin: 'nǚ’ér', meaning: 'con gái' }
        ]
      },
      {
        id: 't4-8',
        direction: 'vi2cn',
        chinese: '你的女儿今年多大？',
        pinyin: 'Nǐ de nǚ’ér jīnnián duō dà?',
        vietnamese: 'Con gái của bạn năm nay bao nhiêu tuổi?',
        acceptedAnswers: [
          '你的女儿今年多大？',
          '你女儿今年多大？',
          '你的女儿今年多大了？',
          '你女儿今年多大了？',
          '你的女儿今年几岁？',
          '你女儿今年几岁？',
          'Nǐ de nǚ’ér jīnnián duō dà?',
          'Nǐ nǚ’ér jīnnián duō dà?',
          'ni de nu er jin nian duo da',
          'ni nu er jin nian duo da',
          'ni de nu er jin nian duo da le',
          'ni nu er jin nian duo da le'
        ],
        vocab: [
          { hanzi: '你的', pinyin: 'nǐ de', meaning: 'của bạn' },
          { hanzi: '女儿', pinyin: 'nǚ’ér', meaning: 'con gái' },
          { hanzi: '今年', pinyin: 'jīnnián', meaning: 'năm nay' },
          { hanzi: '多大', pinyin: 'duō dà', meaning: 'bao nhiêu tuổi' }
        ]
      },
      {
        id: 't4-9',
        direction: 'vi2cn',
        chinese: '我没有哥哥，我妹妹今年五岁。',
        pinyin: 'Wǒ méiyǒu gēge, wǒ mèimei jīnnián wǔ suì.',
        vietnamese: 'Tôi không có anh trai, em gái tôi năm nay 5 tuổi.',
        acceptedAnswers: [
          '我没有哥哥，我妹妹今年五岁。',
          '我没有哥哥，我的妹妹今年五岁。',
          '我没有哥哥，我妹妹今年5岁。',
          '我没有哥哥，我的妹妹今年5岁。',
          '我没有哥哥，我妹妹今年五岁了。',
          'Wǒ méiyǒu gēge, wǒ mèimei jīnnián wǔ suì.',
          'Wǒ méiyǒu gēge, wǒ de mèimei jīnnián wǔ suì.',
          'wo mei you ge ge wo mei mei jin nian wu sui',
          'wo mei you ge ge wo de mei mei jin nian wu sui',
          'wo mei you ge ge wo mei mei jin nian 5 sui'
        ],
        vocab: [
          { hanzi: '没有', pinyin: 'méiyǒu', meaning: 'không có' },
          { hanzi: '哥哥', pinyin: 'gēge', meaning: 'anh trai' },
          { hanzi: '我妹妹', pinyin: 'wǒ mèimei', meaning: 'em gái tôi' },
          { hanzi: '今年', pinyin: 'jīnnián', meaning: 'năm nay' },
          { hanzi: '五', pinyin: 'wǔ', meaning: 'năm (5)' },
          { hanzi: '岁', pinyin: 'suì', meaning: 'tuổi' }
        ]
      },
      {
        id: 't4-10',
        direction: 'vi2cn',
        chinese: '王老师有多少个学生？',
        pinyin: 'Wáng lǎoshī yǒu duōshao gè xuésheng?',
        vietnamese: 'Thầy Vương có bao nhiêu học sinh?',
        acceptedAnswers: [
          '王老师有多少个学生？',
          '王老师有多少学生？',
          '王老师有几个学生？',
          'Wáng lǎoshī yǒu duōshao gè xuésheng?',
          'Wáng lǎoshī yǒu duōshao xuésheng?',
          'wang lao shi you duo shao ge xue sheng',
          'wang lao shi you duo shao xue sheng',
          'wang lao shi you ji ge xue sheng'
        ],
        vocab: [
          { hanzi: '王老师', pinyin: 'Wáng lǎoshī', meaning: 'thầy Vương' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '多少', pinyin: 'duōshao', meaning: 'bao nhiêu (thường hỏi số lượng trên 10)' },
          { hanzi: '个', pinyin: 'gè', meaning: 'người, cái (lượng từ, có thể lược bỏ sau 多少)' },
          { hanzi: '学生', pinyin: 'xuésheng', meaning: 'học sinh' }
        ]
      }
    ]
  },
  {
    id: 'b5',
    shortLabel: 'Bài 5',
    titleCn: '今天几月几号？',
    titleVi: 'Bài 5: Ngày tháng, Thứ, Nấu ăn & Sở thích',
    descriptionVi:
      'Tổng hợp 10 câu luyện dịch Bài 5 (5 câu Trung ➔ Việt & 5 câu Việt ➔ Trung kèm chữ Hán và Pinyin) giúp thành thạo cách hỏi ngày tháng, thứ, làm việc/nghỉ ngơi và kỹ năng 会做.',
    items: [
      {
        id: 't5-1',
        direction: 'cn2vi',
        chinese: '请问，今天几月几号？—— 今天九月十八号。',
        pinyin: 'Qǐngwèn, jīntiān jǐ yuè jǐ hào? —— Jīntiān jiǔ yuè shíbā hào.',
        vietnamese: 'Xin hỏi, hôm nay là ngày mấy tháng mấy? — Hôm nay là ngày 18 tháng 9.',
        acceptedAnswers: [
          'Xin hỏi, hôm nay ngày mấy tháng mấy? Hôm nay ngày 18 tháng 9.',
          'Cho hỏi hôm nay là ngày mấy tháng mấy? Hôm nay là ngày mười tám tháng chín.',
          'Xin hỏi hôm nay tháng mấy ngày mấy? Hôm nay ngày 18 tháng 9.'
        ],
        keywordGroups: [
          ['xin hoi', 'cho hoi'],
          ['hom nay'],
          ['ngay may', 'thang may', 'bao nhieu'],
          ['18', 'muoi tam'],
          ['thang 9', 'thang chin']
        ],
        vocab: [
          { hanzi: '请问', pinyin: 'qǐngwèn', meaning: 'xin hỏi, cho hỏi' },
          { hanzi: '今天', pinyin: 'jīntiān', meaning: 'hôm nay' },
          { hanzi: '几月', pinyin: 'jǐ yuè', meaning: 'tháng mấy' },
          { hanzi: '几号', pinyin: 'jǐ hào', meaning: 'ngày mấy (khẩu ngữ)' },
          { hanzi: '九月', pinyin: 'jiǔ yuè', meaning: 'tháng 9' },
          { hanzi: '十八号', pinyin: 'shíbā hào', meaning: 'ngày 18' }
        ]
      },
      {
        id: 't5-2',
        direction: 'cn2vi',
        chinese: '明天星期天，你工作吗？—— 明天我休息。',
        pinyin: 'Míngtiān xīngqītiān, nǐ gōngzuò ma? —— Míngtiān wǒ xiūxi.',
        vietnamese: 'Ngày mai là Chủ nhật, bạn có làm việc không? — Ngày mai tôi nghỉ ngơi.',
        acceptedAnswers: [
          'Ngày mai Chủ nhật, bạn có đi làm không? Ngày mai tôi nghỉ.',
          'Mai là Chủ nhật, bạn có làm việc không? Mai tôi nghỉ ngơi.',
          'Ngày mai là chủ nhật, bạn làm việc không? Ngày mai tôi được nghỉ.'
        ],
        keywordGroups: [
          ['ngay mai', 'mai'],
          ['chu nhat'],
          ['lam viec', 'di lam'],
          ['nghi ngoi', 'nghi']
        ],
        vocab: [
          { hanzi: '明天', pinyin: 'míngtiān', meaning: 'ngày mai' },
          { hanzi: '星期天', pinyin: 'xīngqītiān', meaning: 'Chủ nhật (hoặc 星期日)' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '工作', pinyin: 'gōngzuò', meaning: 'làm việc, công việc' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không (từ hỏi cuối câu)' },
          { hanzi: '休息', pinyin: 'xiūxi', meaning: 'nghỉ ngơi' }
        ]
      },
      {
        id: 't5-3',
        direction: 'cn2vi',
        chinese: '你会不会做中国菜？—— 我会做面条儿。',
        pinyin: 'Nǐ huì bú huì zuò Zhōngguó cài? —— Wǒ huì zuò miàntiáor.',
        vietnamese: 'Bạn có biết nấu món Trung Quốc không? — Tôi biết làm mì sợi.',
        acceptedAnswers: [
          'Bạn biết làm món ăn Trung Quốc không? Tôi biết làm mì.',
          'Bạn có biết nấu đồ ăn Trung Quốc không? Tôi biết nấu mì sợi.',
          'Cậu có biết làm món Trung Quốc không? Mình biết làm mì sợi.'
        ],
        keywordGroups: [
          ['biet'],
          ['nau', 'lam'],
          ['mon trung quoc', 'do an trung quoc', 'trung quoc'],
          ['mi soi', 'mi']
        ],
        vocab: [
          { hanzi: '会不会', pinyin: 'huì bú huì', meaning: 'có biết ... không (câu hỏi chính phản)' },
          { hanzi: '会', pinyin: 'huì', meaning: 'biết (kỹ năng học được)' },
          { hanzi: '做', pinyin: 'zuò', meaning: 'làm, nấu' },
          { hanzi: '中国菜', pinyin: 'Zhōngguó cài', meaning: 'món ăn Trung Quốc' },
          { hanzi: '面条儿', pinyin: 'miàntiáor', meaning: 'mì sợi (âm cuốn lưỡi Bắc Kinh)' }
        ]
      },
      {
        id: 't5-4',
        direction: 'cn2vi',
        chinese: '这个新电脑真好看，我也很喜欢它。',
        pinyin: 'Zhège xīn diànnǎo zhēn hǎokàn, wǒ yě hěn xǐhuan tā.',
        vietnamese: 'Chiếc máy tính mới này thật đẹp, tôi cũng rất thích nó.',
        acceptedAnswers: [
          'Cái máy tính mới này đẹp thật, tôi cũng rất thích nó.',
          'Máy tính mới này thật đẹp, mình cũng rất thích nó.',
          'Chiếc máy tính mới này trông thật đẹp, tôi cũng rất thích nó.'
        ],
        keywordGroups: [
          ['may tinh'],
          ['moi'],
          ['dep', 'that dep', 'dep that'],
          ['cung', 'rat thich', 'thich']
        ],
        vocab: [
          { hanzi: '这个', pinyin: 'zhège', meaning: 'cái này, chiếc này' },
          { hanzi: '新', pinyin: 'xīn', meaning: 'mới' },
          { hanzi: '电脑', pinyin: 'diànnǎo', meaning: 'máy tính' },
          { hanzi: '真', pinyin: 'zhēn', meaning: 'thật, quả thật' },
          { hanzi: '好看', pinyin: 'hǎokàn', meaning: 'đẹp, ưa nhìn' },
          { hanzi: '也', pinyin: 'yě', meaning: 'cũng' },
          { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'thích' },
          { hanzi: '它', pinyin: 'tā', meaning: 'nó (chỉ đồ vật, con vật)' }
        ]
      },
      {
        id: 't5-5',
        direction: 'cn2vi',
        chinese: '我哥哥有一个新电脑。',
        pinyin: 'Wǒ gēge yǒu yí gè xīn diànnǎo.',
        vietnamese: 'Anh trai tôi có một chiếc máy tính mới.',
        acceptedAnswers: [
          'Anh trai của tôi có một cái máy tính mới.',
          'Anh trai tôi có 1 chiếc máy tính mới.',
          'Anh trai mình có một máy tính mới.'
        ],
        keywordGroups: [
          ['anh trai'],
          ['co'],
          ['mot', '1'],
          ['may tinh'],
          ['moi']
        ],
        vocab: [
          { hanzi: '我哥哥', pinyin: 'wǒ gēge', meaning: 'anh trai tôi' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '一个', pinyin: 'yí gè', meaning: 'một chiếc, một cái' },
          { hanzi: '新', pinyin: 'xīn', meaning: 'mới' },
          { hanzi: '电脑', pinyin: 'diànnǎo', meaning: 'máy tính' }
        ]
      },
      {
        id: 't5-6',
        direction: 'vi2cn',
        chinese: '明天星期几？明天你工作吗？',
        pinyin: 'Míngtiān xīngqījǐ? Míngtiān nǐ gōngzuò ma?',
        vietnamese: 'Ngày mai là thứ mấy? Ngày mai bạn có làm việc không?',
        acceptedAnswers: [
          '明天星期几？明天你工作吗？',
          '明天是星期几？明天你工作吗？',
          '明天星期几？你明天工作吗？',
          '明天是星期几？你明天工作吗？',
          'Míngtiān xīngqījǐ? Míngtiān nǐ gōngzuò ma?',
          'Míngtiān shì xīngqījǐ? Míngtiān nǐ gōngzuò ma?',
          'ming tian xing qi ji ming tian ni gong zuo ma',
          'ming tian shi xing qi ji ming tian ni gong zuo ma',
          'ming tian xing qi ji ni ming tian gong zuo ma',
          'ming tian shi xing qi ji ni ming tian gong zuo ma'
        ],
        vocab: [
          { hanzi: '明天', pinyin: 'míngtiān', meaning: 'ngày mai' },
          { hanzi: '星期几', pinyin: 'xīngqījǐ', meaning: 'thứ mấy' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '工作', pinyin: 'gōngzuò', meaning: 'làm việc' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không (từ hỏi cuối câu)' }
        ]
      },
      {
        id: 't5-7',
        direction: 'vi2cn',
        chinese: '今天八月九号，我休息。',
        pinyin: 'Jīntiān bā yuè jiǔ hào, wǒ xiūxi.',
        vietnamese: 'Hôm nay là ngày 9 tháng 8, tôi nghỉ ngơi.',
        acceptedAnswers: [
          '今天八月九号，我休息。',
          '今天是八月九号，我休息。',
          '今天8月9号，我休息。',
          '今天是8月9号，我休息。',
          '今天八月九日，我休息。',
          '今天是八月九日，我休息。',
          'Jīntiān bā yuè jiǔ hào, wǒ xiūxi.',
          'Jīntiān shì bā yuè jiǔ hào, wǒ xiūxi.',
          'jin tian ba yue jiu hao wo xiu xi',
          'jin tian shi ba yue jiu hao wo xiu xi',
          'jin tian ba yue jiu ri wo xiu xi',
          'jin tian shi ba yue jiu ri wo xiu xi'
        ],
        vocab: [
          { hanzi: '今天', pinyin: 'jīntiān', meaning: 'hôm nay' },
          { hanzi: '八月', pinyin: 'bā yuè', meaning: 'tháng 8' },
          { hanzi: '九号', pinyin: 'jiǔ hào', meaning: 'ngày mùng 9' },
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '休息', pinyin: 'xiūxi', meaning: 'nghỉ ngơi' }
        ]
      },
      {
        id: 't5-8',
        direction: 'vi2cn',
        chinese: '你会做中国菜吗？我会做一点儿。',
        pinyin: 'Nǐ huì zuò Zhōngguó cài ma? Wǒ huì zuò yìdiǎnr.',
        vietnamese: 'Bạn biết nấu món Trung Quốc không? Tôi biết làm một ít.',
        acceptedAnswers: [
          '你会做中国菜吗？我会做一点儿。',
          '你会不会做中国菜？我会做一点儿。',
          '你会做中国菜吗？我会做一点。',
          '你会不会做中国菜？我会做一点。',
          'Nǐ huì zuò Zhōngguó cài ma? Wǒ huì zuò yìdiǎnr.',
          'Nǐ huì bú huì zuò Zhōngguó cài? Wǒ huì zuò yìdiǎnr.',
          'ni hui zuo zhong guo cai ma wo hui zuo yi dianr',
          'ni hui zuo zhong guo cai ma wo hui zuo yi dian',
          'ni hui bu hui zuo zhong guo cai wo hui zuo yi dianr',
          'ni hui bu hui zuo zhong guo cai wo hui zuo yi dian'
        ],
        vocab: [
          { hanzi: '会', pinyin: 'huì', meaning: 'biết (kỹ năng)' },
          { hanzi: '做', pinyin: 'zuò', meaning: 'làm, nấu' },
          { hanzi: '中国菜', pinyin: 'Zhōngguó cài', meaning: 'món ăn Trung Quốc' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không (từ hỏi cuối câu)' },
          { hanzi: '一点儿', pinyin: 'yìdiǎnr', meaning: 'một chút, một ít' }
        ]
      },
      {
        id: 't5-9',
        direction: 'vi2cn',
        chinese: '这个新电脑真好看，你喜欢它吗？',
        pinyin: 'Zhège xīn diànnǎo zhēn hǎokàn, nǐ xǐhuan tā ma?',
        vietnamese: 'Chiếc máy tính mới này thật đẹp, bạn có thích nó không?',
        acceptedAnswers: [
          '这个新电脑真好看，你喜欢它吗？',
          '这个新电脑真好看，你喜不喜欢它？',
          '这台新电脑真好看，你喜欢它吗？',
          '这个新电脑很好看，你喜欢它吗？',
          'Zhège xīn diànnǎo zhēn hǎokàn, nǐ xǐhuan tā ma?',
          'zhe ge xin dian nao zhen hao kan ni xi huan ta ma',
          'zhe ge xin dian nao zhen hao kan ni xi bu xi huan ta',
          'zhe tai xin dian nao zhen hao kan ni xi huan ta ma'
        ],
        vocab: [
          { hanzi: '这个', pinyin: 'zhège', meaning: 'chiếc này, cái này' },
          { hanzi: '新', pinyin: 'xīn', meaning: 'mới' },
          { hanzi: '电脑', pinyin: 'diànnǎo', meaning: 'máy tính' },
          { hanzi: '真', pinyin: 'zhēn', meaning: 'thật, quả thật' },
          { hanzi: '好看', pinyin: 'hǎokàn', meaning: 'đẹp' },
          { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'thích' },
          { hanzi: '它', pinyin: 'tā', meaning: 'nó (chỉ đồ vật)' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không (từ hỏi)' }
        ]
      },
      {
        id: 't5-10',
        direction: 'vi2cn',
        chinese: '我哥哥的女朋友会做饺子和面条儿。',
        pinyin: 'Wǒ gēge de nǚpéngyou huì zuò jiǎozi hé miàntiáor.',
        vietnamese: 'Bạn gái của anh trai tôi biết làm sủi cảo và mì sợi.',
        acceptedAnswers: [
          '我哥哥的女朋友会做饺子和面条儿。',
          '我哥哥的女朋友会做饺子和面条。',
          '我的哥哥的女朋友会做饺子和面条儿。',
          '我的哥哥的女朋友会做饺子和面条。',
          'Wǒ gēge de nǚpéngyou huì zuò jiǎozi hé miàntiáor.',
          'Wǒ gēge de nǚpéngyou huì zuò jiǎozi hé miàntiáo.',
          'wo ge ge de nu peng you hui zuo jiao zi he mian tiaor',
          'wo ge ge de nu peng you hui zuo jiao zi he mian tiao',
          'wo de ge ge de nu peng you hui zuo jiao zi he mian tiaor',
          'wo de ge ge de nu peng you hui zuo jiao zi he mian tiao'
        ],
        vocab: [
          { hanzi: '我哥哥', pinyin: 'wǒ gēge', meaning: 'anh trai tôi' },
          { hanzi: '的', pinyin: 'de', meaning: 'của' },
          { hanzi: '女朋友', pinyin: 'nǚpéngyou', meaning: 'bạn gái' },
          { hanzi: '会', pinyin: 'huì', meaning: 'biết' },
          { hanzi: '做', pinyin: 'zuò', meaning: 'làm, nấu' },
          { hanzi: '饺子', pinyin: 'jiǎozi', meaning: 'sủi cảo, bánh chẻo' },
          { hanzi: '和', pinyin: 'hé', meaning: 'và' },
          { hanzi: '面条儿', pinyin: 'miàntiáor', meaning: 'mì sợi' }
        ]
      }
    ]
  },
  {
    id: 'b6',
    shortLabel: 'Bài 6',
    titleCn: '你的手机号是多少？',
    titleVi: 'Bài 6: Số điện thoại, Mua sắm & Phương tiện đi lại',
    descriptionVi:
      'Tổng hợp 10 câu luyện dịch Bài 6 (5 câu Trung ➔ Việt & 5 câu Việt ➔ Trung kèm chữ Hán và Pinyin) giúp thành thạo cách hỏi số điện thoại, đi siêu thị mua sắm, ăn uống và hỏi phương tiện đi lại.',
    items: [
      {
        id: 't6-1',
        direction: 'cn2vi',
        chinese: '请问，你的手机号是多少？—— 我的手机号是 0932463321。',
        pinyin: 'Qǐngwèn, nǐ de shǒujī hào shì duōshao? —— Wǒ de shǒujī hào shì 0932463321.',
        vietnamese: 'Xin hỏi, số điện thoại của bạn là bao nhiêu? — Số điện thoại của tôi là 0932463321.',
        acceptedAnswers: [
          'Cho hỏi số điện thoại của bạn là bao nhiêu? Số điện thoại của tôi là 0932463321.',
          'Xin hỏi số di động của bạn là gì? Số di động của tôi là 0932463321.',
          'Xin hỏi, số điện thoại của bạn là gì? Số điện thoại của mình là 0932463321.'
        ],
        keywordGroups: [
          ['xin hoi', 'cho hoi'],
          ['so dien thoai', 'dien thoai', 'di dong'],
          ['bao nhieu', 'la gi'],
          ['0932463321']
        ],
        vocab: [
          { hanzi: '请问', pinyin: 'qǐngwèn', meaning: 'xin hỏi, cho hỏi' },
          { hanzi: '你的', pinyin: 'nǐ de', meaning: 'của bạn' },
          { hanzi: '手机号', pinyin: 'shǒujī hào', meaning: 'số điện thoại di động' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '多少', pinyin: 'duōshao', meaning: 'bao nhiêu' },
          { hanzi: '我的', pinyin: 'wǒ de', meaning: 'của tôi' }
        ]
      },
      {
        id: 't6-2',
        direction: 'cn2vi',
        chinese: '明天你想去哪儿？—— 我想去超市买东西。',
        pinyin: 'Míngtiān nǐ xiǎng qù nǎr? —— Wǒ xiǎng qù chāoshì mǎi dōngxi.',
        vietnamese: 'Ngày mai bạn muốn đi đâu? — Tôi muốn đi siêu thị mua đồ.',
        acceptedAnswers: [
          'Ngày mai cậu muốn đi đâu? Mình muốn đi siêu thị mua đồ.',
          'Mai bạn muốn đi đâu? Tôi muốn đến siêu thị mua đồ.',
          'Ngày mai bạn muốn đi đâu? Tôi muốn đi siêu thị mua sắm.'
        ],
        keywordGroups: [
          ['ngay mai', 'mai'],
          ['muon di dau', 'di dau'],
          ['sieu thi'],
          ['mua do', 'mua sam']
        ],
        vocab: [
          { hanzi: '明天', pinyin: 'míngtiān', meaning: 'ngày mai' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn, dự định' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '哪儿', pinyin: 'nǎr', meaning: 'ở đâu, đâu' },
          { hanzi: '超市', pinyin: 'chāoshì', meaning: 'siêu thị' },
          { hanzi: '买', pinyin: 'mǎi', meaning: 'mua' },
          { hanzi: '东西', pinyin: 'dōngxi', meaning: 'đồ đạc, thứ, đồ' }
        ]
      },
      {
        id: 't6-3',
        direction: 'cn2vi',
        chinese: '你去超市买什么？—— 我想买一些牛奶。',
        pinyin: 'Nǐ qù chāoshì mǎi shénme? —— Wǒ xiǎng mǎi yìxiē niúnǎi.',
        vietnamese: 'Bạn đi siêu thị mua gì? — Tôi muốn mua một ít sữa bò.',
        acceptedAnswers: [
          'Bạn đi siêu thị mua cái gì? Tôi muốn mua một ít sữa.',
          'Cậu đi siêu thị mua gì thế? Mình muốn mua vài hộp sữa.',
          'Bạn đến siêu thị mua gì? Tôi muốn mua một chút sữa bò.'
        ],
        keywordGroups: [
          ['sieu thi'],
          ['mua gi', 'mua cai gi'],
          ['muon mua'],
          ['sua', 'sua bo']
        ],
        vocab: [
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '超市', pinyin: 'chāoshì', meaning: 'siêu thị' },
          { hanzi: '买', pinyin: 'mǎi', meaning: 'mua' },
          { hanzi: '什么', pinyin: 'shénme', meaning: 'cái gì' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn' },
          { hanzi: '一些', pinyin: 'yìxiē', meaning: 'một ít, một vài' },
          { hanzi: '牛奶', pinyin: 'niúnǎi', meaning: 'sữa bò, sữa tươi' }
        ]
      },
      {
        id: 't6-4',
        direction: 'cn2vi',
        chinese: '星期天我们去哪儿吃晚饭？—— 那边的包子非常好吃。',
        pinyin: 'Xīngqītiān wǒmen qù nǎr chī wǎnfàn? —— Nàbiān de bāozi fēicháng hǎochī.',
        vietnamese: 'Chủ nhật chúng ta đi đâu ăn tối? — Bánh bao ở bên kia cực kỳ ngon.',
        acceptedAnswers: [
          'Chủ nhật chúng ta đi đâu ăn cơm tối? Bánh bao bên kia rất ngon.',
          'Chủ nhật chúng mình đi đâu ăn tối? Bánh bao ở đằng kia vô cùng ngon.',
          'Chủ nhật chúng ta đi đâu ăn tối? Bánh bao ở đó rất ngon.'
        ],
        keywordGroups: [
          ['chu nhat'],
          ['di dau'],
          ['an toi', 'an com toi'],
          ['banh bao'],
          ['ngon']
        ],
        vocab: [
          { hanzi: '星期天', pinyin: 'xīngqītiān', meaning: 'Chủ nhật' },
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng ta, chúng tôi' },
          { hanzi: '哪儿', pinyin: 'nǎr', meaning: 'đâu, ở đâu' },
          { hanzi: '吃晚饭', pinyin: 'chī wǎnfàn', meaning: 'ăn cơm tối, ăn tối' },
          { hanzi: '那边', pinyin: 'nàbiān', meaning: 'bên kia, đằng kia' },
          { hanzi: '包子', pinyin: 'bāozi', meaning: 'bánh bao' },
          { hanzi: '非常', pinyin: 'fēicháng', meaning: 'vô cùng, cực kỳ, rất' },
          { hanzi: '好吃', pinyin: 'hǎochī', meaning: 'ngon (đồ ăn)' }
        ]
      },
      {
        id: 't6-5',
        direction: 'cn2vi',
        chinese: '我们怎么去？—— 我们坐出租车去。',
        pinyin: 'Wǒmen zěnme qù? —— Wǒmen zuò chūzūchē qù.',
        vietnamese: 'Chúng ta đi như thế nào? — Chúng ta đi bằng taxi.',
        acceptedAnswers: [
          'Chúng ta đi bằng cách nào? Chúng ta ngồi taxi đi.',
          'Chúng ta đi bằng gì? Chúng ta đi xe taxi.',
          'Chúng mình đi thế nào? Chúng mình đi taxi.'
        ],
        keywordGroups: [
          ['chung ta', 'chung minh'],
          ['nhu the nao', 'the nao', 'bang cach nao', 'bang gi'],
          ['taxi', 'tac xi']
        ],
        vocab: [
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng ta' },
          { hanzi: '怎么', pinyin: 'zěnme', meaning: 'như thế nào, bằng cách nào' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '坐', pinyin: 'zuò', meaning: 'ngồi, đi (bằng phương tiện công cộng/ô tô)' },
          { hanzi: '出租车', pinyin: 'chūzūchē', meaning: 'xe taxi' }
        ]
      },
      {
        id: 't6-6',
        direction: 'vi2cn',
        chinese: '她的手机号是多少？',
        pinyin: 'Tā de shǒujī hào shì duōshao?',
        vietnamese: 'Số điện thoại của cô ấy là bao nhiêu?',
        acceptedAnswers: [
          '她的手机号是多少？',
          '她的手机号码是多少？',
          '她的电话号码是多少？',
          '她的电话是多少？',
          'Tā de shǒujī hào shì duōshao?',
          'Tā de shǒujī hàomǎ shì duōshao?',
          'Tā de diànhuà hàomǎ shì duōshao?',
          'ta de shou ji hao shi duo shao',
          'ta de shou ji hao ma shi duo shao',
          'ta de dian hua hao ma shi duo shao'
        ],
        vocab: [
          { hanzi: '她的', pinyin: 'tā de', meaning: 'của cô ấy' },
          { hanzi: '手机号', pinyin: 'shǒujī hào', meaning: 'số điện thoại di động' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '多少', pinyin: 'duōshao', meaning: 'bao nhiêu' }
        ]
      },
      {
        id: 't6-7',
        direction: 'vi2cn',
        chinese: '今天我不想吃米饭，我想吃包子。',
        pinyin: 'Jīntiān wǒ bù xiǎng chī mǐfàn, wǒ xiǎng chī bāozi.',
        vietnamese: 'Hôm nay tôi không muốn ăn cơm, tôi muốn ăn bánh bao.',
        acceptedAnswers: [
          '今天我不想吃米饭，我想吃包子。',
          '今天我不想吃饭，我想吃包子。',
          '我今天不想吃米饭，我想吃包子。',
          '我今天不想吃饭，我想吃包子。',
          'Jīntiān wǒ bù xiǎng chī mǐfàn, wǒ xiǎng chī bāozi.',
          'Jīntiān wǒ bù xiǎng chīfàn, wǒ xiǎng chī bāozi.',
          'jin tian wo bu xiang chi mi fan wo xiang chi bao zi',
          'jin tian wo bu xiang chi fan wo xiang chi bao zi',
          'wo jin tian bu xiang chi mi fan wo xiang chi bao zi',
          'wo jin tian bu xiang chi fan wo xiang chi bao zi'
        ],
        vocab: [
          { hanzi: '今天', pinyin: 'jīntiān', meaning: 'hôm nay' },
          { hanzi: '不想', pinyin: 'bù xiǎng', meaning: 'không muốn' },
          { hanzi: '吃', pinyin: 'chī', meaning: 'ăn' },
          { hanzi: '米饭', pinyin: 'mǐfàn', meaning: 'cơm (hoặc 吃饭 ăn cơm)' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn' },
          { hanzi: '包子', pinyin: 'bāozi', meaning: 'bánh bao' }
        ]
      },
      {
        id: 't6-8',
        direction: 'vi2cn',
        chinese: '明天你怎么去超市？',
        pinyin: 'Míngtiān nǐ zěnme qù chāoshì?',
        vietnamese: 'Ngày mai bạn đi siêu thị bằng phương tiện gì (đi như thế nào)?',
        acceptedAnswers: [
          '明天你怎么去超市？',
          '你明天怎么去超市？',
          'Míngtiān nǐ zěnme qù chāoshì?',
          'Nǐ míngtiān zěnme qù chāoshì?',
          'ming tian ni zen me qu chao shi',
          'ni ming tian zen me qu chao shi'
        ],
        vocab: [
          { hanzi: '明天', pinyin: 'míngtiān', meaning: 'ngày mai' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '怎么', pinyin: 'zěnme', meaning: 'như thế nào, bằng phương tiện gì' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '超市', pinyin: 'chāoshì', meaning: 'siêu thị' }
        ]
      },
      {
        id: 't6-9',
        direction: 'vi2cn',
        chinese: '我爸爸想去超市买一些牛奶。',
        pinyin: 'Wǒ bàba xiǎng qù chāoshì mǎi yìxiē niúnǎi.',
        vietnamese: 'Bố tôi muốn đi siêu thị mua một ít sữa.',
        acceptedAnswers: [
          '我爸爸想去超市买一些牛奶。',
          '我的爸爸想去超市买一些牛奶。',
          '我爸爸想去超市买一点儿牛奶。',
          '我爸爸想去超市买一点牛奶。',
          'Wǒ bàba xiǎng qù chāoshì mǎi yìxiē niúnǎi.',
          'Wǒ de bàba xiǎng qù chāoshì mǎi yìxiē niúnǎi.',
          'wo ba ba xiang qu chao shi mai yi xie niu nai',
          'wo de ba ba xiang qu chao shi mai yi xie niu nai',
          'wo ba ba xiang qu chao shi mai yi dianr niu nai',
          'wo ba ba xiang qu chao shi mai yi dian niu nai'
        ],
        vocab: [
          { hanzi: '我爸爸', pinyin: 'wǒ bàba', meaning: 'bố tôi' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '超市', pinyin: 'chāoshì', meaning: 'siêu thị' },
          { hanzi: '买', pinyin: 'mǎi', meaning: 'mua' },
          { hanzi: '一些', pinyin: 'yìxiē', meaning: 'một ít, một vài' },
          { hanzi: '牛奶', pinyin: 'niúnǎi', meaning: 'sữa bò, sữa' }
        ]
      },
      {
        id: 't6-10',
        direction: 'vi2cn',
        chinese: '这个手机真好看，我女朋友很喜欢它。',
        pinyin: 'Zhège shǒujī zhēn hǎokàn, wǒ nǚpéngyou hěn xǐhuan tā.',
        vietnamese: 'Chiếc điện thoại này thật đẹp, bạn gái tôi rất thích nó.',
        acceptedAnswers: [
          '这个手机真好看，我女朋友很喜欢它。',
          '这个手机真好看，我的女朋友很喜欢它。',
          '这部手机真好看，我女朋友很喜欢它。',
          '这个手机很好看，我女朋友很喜欢它。',
          'Zhège shǒujī zhēn hǎokàn, wǒ nǚpéngyou hěn xǐhuan tā.',
          'Zhège shǒujī zhēn hǎokàn, wǒ de nǚpéngyou hěn xǐhuan tā.',
          'zhe ge shou ji zhen hao kan wo nu peng you hen xi huan ta',
          'zhe ge shou ji zhen hao kan wo de nu peng you hen xi huan ta',
          'zhe bu shou ji zhen hao kan wo nu peng you hen xi huan ta'
        ],
        vocab: [
          { hanzi: '这个', pinyin: 'zhège', meaning: 'chiếc này, cái này' },
          { hanzi: '手机', pinyin: 'shǒujī', meaning: 'điện thoại di động' },
          { hanzi: '真', pinyin: 'zhēn', meaning: 'thật, quả thật' },
          { hanzi: '好看', pinyin: 'hǎokàn', meaning: 'đẹp' },
          { hanzi: '我女朋友', pinyin: 'wǒ nǚpéngyou', meaning: 'bạn gái tôi' },
          { hanzi: '很', pinyin: 'hěn', meaning: 'rất' },
          { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'thích' },
          { hanzi: '它', pinyin: 'tā', meaning: 'nó (chỉ đồ vật)' }
        ]
      }
    ]
  },
  {
    id: 'b7',
    shortLabel: 'Bài 7',
    titleCn: '现在几点？',
    titleVi: 'Bài 7: Giờ giấc, Lịch hẹn & Hoạt động trong ngày',
    descriptionVi:
      'Tổng hợp 10 câu luyện dịch Bài 7 (5 câu Trung ➔ Việt & 5 câu Việt ➔ Trung kèm chữ Hán và Pinyin) giúp thành thạo cách hỏi giờ, hẹn gặp, lên lớp, đi làm/tan làm và hỏi đang ở đâu.',
    items: [
      {
        id: 't7-1',
        direction: 'cn2vi',
        chinese: '请问，现在几点？',
        pinyin: 'Qǐngwèn, xiànzài jǐ diǎn?',
        vietnamese: 'Xin hỏi, bây giờ là mấy giờ?',
        acceptedAnswers: [
          'Xin hỏi bây giờ mấy giờ?',
          'Xin hỏi, bây giờ mấy giờ rồi?',
          'Cho hỏi bây giờ là mấy giờ?'
        ],
        keywordGroups: [
          ['xin hoi', 'cho hoi'],
          ['bay gio'],
          ['may gio']
        ],
        vocab: [
          { hanzi: '请问', pinyin: 'qǐngwèn', meaning: 'xin hỏi, cho hỏi' },
          { hanzi: '现在', pinyin: 'xiànzài', meaning: 'bây giờ, hiện tại' },
          { hanzi: '几点', pinyin: 'jǐ diǎn', meaning: 'mấy giờ' }
        ]
      },
      {
        id: 't7-2',
        direction: 'cn2vi',
        chinese: '我上午十点十分有课，下午两点见吧。',
        pinyin: 'Wǒ shàngwǔ shí diǎn shí fēn yǒu kè, xiàwǔ liǎng diǎn jiàn ba.',
        vietnamese: 'Buổi sáng 10 giờ 10 phút tôi có tiết học, chiều 2 giờ gặp nhau nhé.',
        acceptedAnswers: [
          '10 giờ 10 phút sáng tôi có tiết, 2 giờ chiều gặp nhé.',
          'Buổi sáng lúc 10 giờ 10 phút tôi có giờ học, buổi chiều 2 giờ gặp nhau nha.',
          'Sáng 10 giờ 10 tôi có lớp, chiều 2 giờ gặp nhé.'
        ],
        keywordGroups: [
          ['sang', 'buoi sang'],
          ['10', 'muoi'],
          ['co tiet', 'co lop', 'co gio hoc', 'hoc'],
          ['chieu', 'buoi chieu'],
          ['2', 'hai'],
          ['gap']
        ],
        vocab: [
          { hanzi: '上午', pinyin: 'shàngwǔ', meaning: 'buổi sáng' },
          { hanzi: '十点', pinyin: 'shí diǎn', meaning: '10 giờ' },
          { hanzi: '十分', pinyin: 'shí fēn', meaning: '10 phút' },
          { hanzi: '有课', pinyin: 'yǒu kè', meaning: 'có tiết học, có lớp' },
          { hanzi: '下午', pinyin: 'xiàwǔ', meaning: 'buổi chiều' },
          { hanzi: '两点', pinyin: 'liǎng diǎn', meaning: '2 giờ' },
          { hanzi: '见', pinyin: 'jiàn', meaning: 'gặp, gặp mặt' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, nha (trợ từ ngữ khí gợi ý)' }
        ]
      },
      {
        id: 't7-3',
        direction: 'cn2vi',
        chinese: '下午我想去电影院看电影，你呢？',
        pinyin: 'Xiàwǔ wǒ xiǎng qù diànyǐngyuàn kàn diànyǐng, nǐ ne?',
        vietnamese: 'Buổi chiều tôi muốn đi rạp chiếu phim xem phim, còn bạn thì sao?',
        acceptedAnswers: [
          'Chiều nay tôi muốn đến rạp chiếu phim xem phim, còn bạn?',
          'Buổi chiều mình muốn đi rạp xem phim, còn cậu thì sao?',
          'Chiều tôi muốn đi rạp chiếu phim xem phim, bạn thì sao?'
        ],
        keywordGroups: [
          ['chieu', 'buoi chieu'],
          ['muon'],
          ['rap', 'rap chieu phim'],
          ['xem phim'],
          ['con ban', 'ban thi sao', 'con cau']
        ],
        vocab: [
          { hanzi: '下午', pinyin: 'xiàwǔ', meaning: 'buổi chiều' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '电影院', pinyin: 'diànyǐngyuàn', meaning: 'rạp chiếu phim' },
          { hanzi: '看电影', pinyin: 'kàn diànyǐng', meaning: 'xem phim' },
          { hanzi: '你呢', pinyin: 'nǐ ne', meaning: 'còn bạn thì sao?' }
        ]
      },
      {
        id: 't7-4',
        direction: 'cn2vi',
        chinese: '喂，你在哪儿呢？',
        pinyin: 'Wéi, nǐ zài nǎr ne?',
        vietnamese: 'Alo, bạn đang ở đâu thế?',
        acceptedAnswers: [
          'A lô, bạn đang ở đâu vậy?',
          'Alo, cậu đang ở đâu đấy?',
          'A lô, anh/chị đang ở đâu thế?'
        ],
        keywordGroups: [
          ['alo', 'a lo'],
          ['o dau', 'dang o dau']
        ],
        vocab: [
          { hanzi: '喂', pinyin: 'wéi', meaning: 'alo (khi nghe/gọi điện thoại)' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, đang ở' },
          { hanzi: '哪儿', pinyin: 'nǎr', meaning: 'đâu, ở đâu' },
          { hanzi: '呢', pinyin: 'ne', meaning: 'thế, vậy, đang... (trợ từ ngữ khí)' }
        ]
      },
      {
        id: 't7-5',
        direction: 'cn2vi',
        chinese: '我晚上六点半下班，你去店里买些菜吧。',
        pinyin: 'Wǒ wǎnshang liù diǎn bàn xiàbān, nǐ qù diànlǐ mǎi xiē cài ba.',
        vietnamese: 'Buổi tối 6 giờ rưỡi tôi tan làm, bạn ra cửa hàng mua ít đồ ăn/rau nhé.',
        acceptedAnswers: [
          'Tối 6 giờ 30 tôi tan làm, bạn đi cửa hàng mua ít rau nhé.',
          '6 giờ rưỡi tối tôi tan ca, bạn vào tiệm mua chút thức ăn nhé.',
          'Buổi tối 6 giờ rưỡi mình tan làm, cậu đi ra tiệm mua ít đồ ăn nha.'
        ],
        keywordGroups: [
          ['toi', 'buoi toi'],
          ['6', 'sau'],
          ['ruoi', '30'],
          ['tan lam', 'tan ca'],
          ['cua hang', 'tiem', 'quan'],
          ['mua'],
          ['rau', 'thuc an', 'do an', 'mon an']
        ],
        vocab: [
          { hanzi: '晚上', pinyin: 'wǎnshang', meaning: 'buổi tối' },
          { hanzi: '六点半', pinyin: 'liù diǎn bàn', meaning: '6 giờ rưỡi (6:30)' },
          { hanzi: '下班', pinyin: 'xiàbān', meaning: 'tan làm, tan ca' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '店里', pinyin: 'diànlǐ', meaning: 'trong cửa hàng, ra tiệm' },
          { hanzi: '买', pinyin: 'mǎi', meaning: 'mua' },
          { hanzi: '些', pinyin: 'xiē', meaning: 'một ít, một chút (rút gọn của 一些)' },
          { hanzi: '菜', pinyin: 'cài', meaning: 'rau, thức ăn, món ăn' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, nha' }
        ]
      },
      {
        id: 't7-6',
        direction: 'vi2cn',
        chinese: '现在是上午十点十分。',
        pinyin: 'Xiànzài shì shàngwǔ shí diǎn shí fēn.',
        vietnamese: 'Bây giờ là 10 giờ 10 phút sáng.',
        acceptedAnswers: [
          '现在是上午十点十分。',
          '现在上午十点十分。',
          '现在是上午10点10分。',
          '现在上午10点10分。',
          '现在是早上十点十分。',
          '现在早上十点十分。',
          'Xiànzài shì shàngwǔ shí diǎn shí fēn.',
          'Xiànzài shàngwǔ shí diǎn shí fēn.',
          'xian zai shi shang wu shi dian shi fen',
          'xian zai shang wu shi dian shi fen'
        ],
        vocab: [
          { hanzi: '现在', pinyin: 'xiànzài', meaning: 'bây giờ' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '上午', pinyin: 'shàngwǔ', meaning: 'buổi sáng' },
          { hanzi: '十点', pinyin: 'shí diǎn', meaning: '10 giờ' },
          { hanzi: '十分', pinyin: 'shí fēn', meaning: '10 phút' }
        ]
      },
      {
        id: 't7-7',
        direction: 'vi2cn',
        chinese: '明天你几点上班？',
        pinyin: 'Míngtiān nǐ jǐ diǎn shàngbān?',
        vietnamese: 'Ngày mai bạn mấy giờ đi làm?',
        acceptedAnswers: [
          '明天你几点上班？',
          '你明天几点上班？',
          '明天你几点去上班？',
          '你明天几点去上班？',
          '明天你几点工作？',
          '你明天几点工作？',
          'Míngtiān nǐ jǐ diǎn shàngbān?',
          'Nǐ míngtiān jǐ diǎn shàngbān?',
          'ming tian ni ji dian shang ban',
          'ni ming tian ji dian shang ban',
          'ming tian ni ji dian qu shang ban',
          'ni ming tian ji dian qu shang ban'
        ],
        vocab: [
          { hanzi: '明天', pinyin: 'míngtiān', meaning: 'ngày mai' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '几点', pinyin: 'jǐ diǎn', meaning: 'mấy giờ' },
          { hanzi: '上班', pinyin: 'shàngbān', meaning: 'đi làm, vào ca' }
        ]
      },
      {
        id: 't7-8',
        direction: 'vi2cn',
        chinese: '明天下午两点我还要上课呢。',
        pinyin: 'Míngtiān xiàwǔ liǎng diǎn wǒ hái yào shàngkè ne.',
        vietnamese: 'Chiều mai lúc 2 giờ tôi còn phải đi học đấy nhé.',
        acceptedAnswers: [
          '明天下午两点我还要上课呢。',
          '明天下午两点我还有课呢。',
          '明天下午两点我还要去上课呢。',
          '明天下午两点我还要上学呢。',
          '明天下午两点我还得上课呢。',
          '明天下午2点我还要上课呢。',
          '明天下午2点我还有课呢。',
          '我明天下午两点还要上课呢。',
          'Míngtiān xiàwǔ liǎng diǎn wǒ hái yào shàngkè ne.',
          'Míngtiān xiàwǔ liǎng diǎn wǒ hái yǒu kè ne.',
          'ming tian xia wu liang dian wo hai yao shang ke ne',
          'ming tian xia wu liang dian wo hai you ke ne',
          'ming tian xia wu liang dian wo hai yao qu shang ke ne',
          'ming tian xia wu liang dian wo hai yao shang xue ne'
        ],
        vocab: [
          { hanzi: '明天', pinyin: 'míngtiān', meaning: 'ngày mai' },
          { hanzi: '下午', pinyin: 'xiàwǔ', meaning: 'buổi chiều' },
          { hanzi: '两点', pinyin: 'liǎng diǎn', meaning: '2 giờ' },
          { hanzi: '还', pinyin: 'hái', meaning: 'vẫn còn, còn' },
          { hanzi: '要', pinyin: 'yào', meaning: 'phải, cần' },
          { hanzi: '上课', pinyin: 'shàngkè', meaning: 'lên lớp, đi học' },
          { hanzi: '呢', pinyin: 'ne', meaning: 'đấy nhé, cơ đấy (trợ từ ngữ khí nhấn mạnh)' }
        ]
      },
      {
        id: 't7-9',
        direction: 'vi2cn',
        chinese: '明天下午两点见吧。',
        pinyin: 'Míngtiān xiàwǔ liǎng diǎn jiàn ba.',
        vietnamese: '2 giờ chiều mai gặp nhau nhé.',
        acceptedAnswers: [
          '明天下午两点见吧。',
          '明天下午两点见。',
          '明天下午2点见吧。',
          '明天下午2点见。',
          '我们明天下午两点见吧。',
          'Míngtiān xiàwǔ liǎng diǎn jiàn ba.',
          'Míngtiān xiàwǔ liǎng diǎn jiàn.',
          'ming tian xia wu liang dian jian ba',
          'ming tian xia wu liang dian jian'
        ],
        vocab: [
          { hanzi: '明天', pinyin: 'míngtiān', meaning: 'ngày mai' },
          { hanzi: '下午', pinyin: 'xiàwǔ', meaning: 'buổi chiều' },
          { hanzi: '两点', pinyin: 'liǎng diǎn', meaning: '2 giờ' },
          { hanzi: '见', pinyin: 'jiàn', meaning: 'gặp nhau' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, nha' }
        ]
      },
      {
        id: 't7-10',
        direction: 'vi2cn',
        chinese: '现在我在家呢。',
        pinyin: 'Xiànzài wǒ zài jiā ne.',
        vietnamese: 'Bây giờ tôi đang ở nhà.',
        acceptedAnswers: [
          '现在我在家呢。',
          '我现在在家呢。',
          '现在我在家。',
          '我现在在家。',
          '现在我正在家。',
          '我现在正在家。',
          'Xiànzài wǒ zài jiā ne.',
          'Wǒ xiànzài zài jiā ne.',
          'Xiànzài wǒ zài jiā.',
          'Wǒ xiànzài zài jiā.',
          'xian zai wo zai jia ne',
          'wo xian zai zai jia ne',
          'xian zai wo zai jia',
          'wo xian zai zai jia'
        ],
        vocab: [
          { hanzi: '现在', pinyin: 'xiànzài', meaning: 'bây giờ' },
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, đang ở' },
          { hanzi: '家', pinyin: 'jiā', meaning: 'nhà' },
          { hanzi: '呢', pinyin: 'ne', meaning: 'đây, đấy (biểu thị trạng thái đang diễn ra)' }
        ]
      }
    ]
  },
  {
    id: 'b8',
    shortLabel: 'Bài 8',
    titleCn: '我爸爸在医院工作',
    titleVi: 'Bài 8: Phương vị từ, Nghề nghiệp & Nơi làm việc',
    descriptionVi:
      'Tổng hợp 10 câu luyện dịch Bài 8 (5 câu Trung ➔ Việt & 5 câu Việt ➔ Trung kèm chữ Hán và Pinyin) giúp thành thạo phương vị từ (外, 前, 下) và mẫu câu giới từ 在 + Địa điểm + Động từ.',
    items: [
      {
        id: 't8-1',
        direction: 'cn2vi',
        chinese: '房间外有一只小猫，真漂亮！',
        pinyin: 'Fángjiān wài yǒu yì zhī xiǎo māo, zhēn piàoliang!',
        vietnamese: 'Bên ngoài phòng có một chú mèo nhỏ, thật xinh đẹp!',
        acceptedAnswers: [
          'Ngoài phòng có một con mèo nhỏ, đẹp thật!',
          'Bên ngoài căn phòng có một con mèo con, thật đẹp!',
          'Ngoài phòng có 1 con mèo nhỏ, xinh quá!'
        ],
        keywordGroups: [
          ['ngoai phong', 'ben ngoai phong', 'ngoai can phong'],
          ['co'],
          ['meo'],
          ['dep', 'xinh']
        ],
        vocab: [
          { hanzi: '房间', pinyin: 'fángjiān', meaning: 'phòng, căn phòng' },
          { hanzi: '外', pinyin: 'wài', meaning: 'bên ngoài, ngoài' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '一只', pinyin: 'yì zhī', meaning: 'một con (lượng từ cho động vật nhỏ)' },
          { hanzi: '小猫', pinyin: 'xiǎo māo', meaning: 'mèo con, chú mèo nhỏ' },
          { hanzi: '真', pinyin: 'zhēn', meaning: 'thật, quả thật' },
          { hanzi: '漂亮', pinyin: 'piàoliang', meaning: 'đẹp, xinh đẹp' }
        ]
      },
      {
        id: 't8-2',
        direction: 'cn2vi',
        chinese: '下午两点你能到学校书店前吗？',
        pinyin: 'Xiàwǔ liǎng diǎn nǐ néng dào xuéxiào shūdiàn qián ma?',
        vietnamese: 'Chiều 2 giờ bạn có thể đến trước hiệu sách của trường không?',
        acceptedAnswers: [
          '2 giờ chiều bạn có thể đến trước hiệu sách trường học không?',
          'Buổi chiều 2 giờ bạn có thể tới trước tiệm sách của trường không?',
          'Chiều 2 giờ cậu có thể đến phía trước nhà sách trường không?'
        ],
        keywordGroups: [
          ['chieu', 'buoi chieu'],
          ['2', 'hai'],
          ['co the'],
          ['truong'],
          ['hieu sach', 'nha sach', 'tiem sach'],
          ['truoc']
        ],
        vocab: [
          { hanzi: '下午', pinyin: 'xiàwǔ', meaning: 'buổi chiều' },
          { hanzi: '两点', pinyin: 'liǎng diǎn', meaning: '2 giờ' },
          { hanzi: '能', pinyin: 'néng', meaning: 'có thể' },
          { hanzi: '到', pinyin: 'dào', meaning: 'đến, tới' },
          { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'trường học' },
          { hanzi: '书店', pinyin: 'shūdiàn', meaning: 'hiệu sách, nhà sách' },
          { hanzi: '前', pinyin: 'qián', meaning: 'phía trước, trước' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không (từ hỏi cuối câu)' }
        ]
      },
      {
        id: 't8-3',
        direction: 'cn2vi',
        chinese: '我在学校吃午饭，我爸爸在医院工作。',
        pinyin: 'Wǒ zài xuéxiào chī wǔfàn, wǒ bàba zài yīyuàn gōngzuò.',
        vietnamese: 'Tôi ăn cơm trưa ở trường, bố tôi làm việc ở bệnh viện.',
        acceptedAnswers: [
          'Tôi ăn trưa ở trường học, ba tôi làm việc tại bệnh viện.',
          'Mình ăn cơm trưa tại trường, bố mình làm việc ở bệnh viện.',
          'Tôi ở trường ăn trưa, bố tôi làm việc ở bệnh viện.'
        ],
        keywordGroups: [
          ['truong'],
          ['an trua', 'an com trua'],
          ['bo', 'ba', 'cha'],
          ['benh vien'],
          ['lam viec']
        ],
        vocab: [
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, tại' },
          { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'trường học' },
          { hanzi: '吃午饭', pinyin: 'chī wǔfàn', meaning: 'ăn cơm trưa' },
          { hanzi: '我爸爸', pinyin: 'wǒ bàba', meaning: 'bố tôi' },
          { hanzi: '医院', pinyin: 'yīyuàn', meaning: 'bệnh viện' },
          { hanzi: '工作', pinyin: 'gōngzuò', meaning: 'làm việc' }
        ]
      },
      {
        id: 't8-4',
        direction: 'cn2vi',
        chinese: '这家大医院病人很多，医生们都非常忙。',
        pinyin: 'Zhè jiā dà yīyuàn bìngrén hěn duō, yīshēngmen dōu fēicháng máng.',
        vietnamese: 'Bệnh viện lớn này có rất nhiều bệnh nhân, các bác sĩ đều vô cùng bận rộn.',
        acceptedAnswers: [
          'Bệnh viện lớn này bệnh nhân rất đông, các bác sĩ đều rất bận.',
          'Bệnh viện to này rất nhiều bệnh nhân, bác sĩ ai cũng cực kỳ bận.',
          'Bệnh viện lớn này có nhiều bệnh nhân lắm, các bác sĩ đều vô cùng bận.'
        ],
        keywordGroups: [
          ['benh vien'],
          ['lon', 'to'],
          ['benh nhan'],
          ['nhieu', 'dong'],
          ['bac si'],
          ['ban']
        ],
        vocab: [
          { hanzi: '这家', pinyin: 'zhè jiā', meaning: 'nhà này, nơi này (lượng từ cho bệnh viện/cửa hàng/công ty)' },
          { hanzi: '大', pinyin: 'dà', meaning: 'lớn, to' },
          { hanzi: '医院', pinyin: 'yīyuàn', meaning: 'bệnh viện' },
          { hanzi: '病人', pinyin: 'bìngrén', meaning: 'bệnh nhân' },
          { hanzi: '很多', pinyin: 'hěn duō', meaning: 'rất nhiều' },
          { hanzi: '医生们', pinyin: 'yīshēngmen', meaning: 'các bác sĩ' },
          { hanzi: '都', pinyin: 'dōu', meaning: 'đều' },
          { hanzi: '非常', pinyin: 'fēicháng', meaning: 'vô cùng, cực kỳ, rất' },
          { hanzi: '忙', pinyin: 'máng', meaning: 'bận, bận rộn' }
        ]
      },
      {
        id: 't8-5',
        direction: 'cn2vi',
        chinese: '小猫在哪儿呢？',
        pinyin: 'Xiǎo māo zài nǎr ne?',
        vietnamese: 'Chú mèo nhỏ đang ở đâu thế?',
        acceptedAnswers: [
          'Con mèo nhỏ ở đâu rồi?',
          'Mèo con đang ở đâu vậy?',
          'Con mèo con ở đâu thế?'
        ],
        keywordGroups: [
          ['meo'],
          ['o dau', 'dau']
        ],
        vocab: [
          { hanzi: '小猫', pinyin: 'xiǎo māo', meaning: 'mèo con, chú mèo nhỏ' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, đang ở' },
          { hanzi: '哪儿', pinyin: 'nǎr', meaning: 'đâu, ở đâu' },
          { hanzi: '呢', pinyin: 'ne', meaning: 'thế, vậy (trợ từ ngữ khí)' }
        ]
      },
      {
        id: 't8-6',
        direction: 'vi2cn',
        chinese: '你爸爸在哪儿工作？',
        pinyin: 'Nǐ bàba zài nǎr gōngzuò?',
        vietnamese: 'Bố bạn làm việc ở đâu?',
        acceptedAnswers: [
          '你爸爸在哪儿工作？',
          '你的爸爸在哪儿工作？',
          '你爸爸在哪里工作？',
          '你的爸爸在哪里工作？',
          'Nǐ bàba zài nǎr gōngzuò?',
          'Nǐ de bàba zài nǎr gōngzuò?',
          'Nǐ bàba zài nǎlǐ gōngzuò?',
          'ni ba ba zai nar gong zuo',
          'ni de ba ba zai nar gong zuo',
          'ni ba ba zai na li gong zuo',
          'ni de ba ba zai na li gong zuo'
        ],
        vocab: [
          { hanzi: '你爸爸', pinyin: 'nǐ bàba', meaning: 'bố bạn' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, tại' },
          { hanzi: '哪儿', pinyin: 'nǎr', meaning: 'đâu, ở đâu (hoặc 哪里 nǎlǐ)' },
          { hanzi: '工作', pinyin: 'gōngzuò', meaning: 'làm việc' }
        ]
      },
      {
        id: 't8-7',
        direction: 'vi2cn',
        chinese: '明天下午你能到学校吃午饭吗？',
        pinyin: 'Míngtiān xiàwǔ nǐ néng dào xuéxiào chī wǔfàn ma?',
        vietnamese: 'Chiều mai bạn có thể đến trường ăn cơm trưa không?',
        acceptedAnswers: [
          '明天下午你能到学校吃午饭吗？',
          '明天下午你能来学校吃午饭吗？',
          '明天下午你能去学校吃午饭吗？',
          '明天下午你可以到学校吃午饭吗？',
          '明天下午你可以来学校吃午饭吗？',
          '你明天下午能到学校吃午饭吗？',
          '你明天下午能来学校吃午饭吗？',
          'Míngtiān xiàwǔ nǐ néng dào xuéxiào chī wǔfàn ma?',
          'Míngtiān xiàwǔ nǐ néng lái xuéxiào chī wǔfàn ma?',
          'ming tian xia wu ni neng dao xue xiao chi wu fan ma',
          'ming tian xia wu ni neng lai xue xiao chi wu fan ma',
          'ming tian xia wu ni neng qu xue xiao chi wu fan ma',
          'ni ming tian xia wu neng dao xue xiao chi wu fan ma',
          'ni ming tian xia wu neng lai xue xiao chi wu fan ma'
        ],
        vocab: [
          { hanzi: '明天下午', pinyin: 'míngtiān xiàwǔ', meaning: 'chiều mai' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '能', pinyin: 'néng', meaning: 'có thể' },
          { hanzi: '到', pinyin: 'dào', meaning: 'đến, tới (hoặc 来 lái)' },
          { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'trường học' },
          { hanzi: '吃午饭', pinyin: 'chī wǔfàn', meaning: 'ăn cơm trưa' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không (từ hỏi cuối câu)' }
        ]
      },
      {
        id: 't8-8',
        direction: 'vi2cn',
        chinese: '我们在书店前见吧。',
        pinyin: 'Wǒmen zài shūdiàn qián jiàn ba.',
        vietnamese: 'Chúng ta gặp nhau ở trước hiệu sách nhé.',
        acceptedAnswers: [
          '我们在书店前见吧。',
          '我们在书店前面见吧。',
          '我们在书店前见面吧。',
          '我们在书店前面见面吧。',
          '我们在书店前见。',
          'Wǒmen zài shūdiàn qián jiàn ba.',
          'Wǒmen zài shūdiàn qiánmiàn jiàn ba.',
          'Wǒmen zài shūdiàn qián jiànmiàn ba.',
          'wo men zai shu dian qian jian ba',
          'wo men zai shu dian qian mian jian ba',
          'wo men zai shu dian qian jian mian ba'
        ],
        vocab: [
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng ta' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, tại' },
          { hanzi: '书店', pinyin: 'shūdiàn', meaning: 'hiệu sách' },
          { hanzi: '前', pinyin: 'qián', meaning: 'trước, phía trước (hoặc 前面 qiánmiàn)' },
          { hanzi: '见', pinyin: 'jiàn', meaning: 'gặp, gặp nhau' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, nha' }
        ]
      },
      {
        id: 't8-9',
        direction: 'vi2cn',
        chinese: '我爸爸和他爸爸都是医生。',
        pinyin: 'Wǒ bàba hé tā bàba dōu shì yīshēng.',
        vietnamese: 'Bố tôi và bố của anh ấy đều là bác sĩ.',
        acceptedAnswers: [
          '我爸爸和他爸爸都是医生。',
          '我爸爸和他的爸爸都是医生。',
          '我的爸爸和他的爸爸都是医生。',
          '我爸爸跟他爸爸都是医生。',
          '我爸爸跟他的爸爸都是医生。',
          'Wǒ bàba hé tā bàba dōu shì yīshēng.',
          'Wǒ bàba hé tā de bàba dōu shì yīshēng.',
          'wo ba ba he ta ba ba dou shi yi sheng',
          'wo ba ba he ta de ba ba dou shi yi sheng',
          'wo de ba ba he ta de ba ba dou shi yi sheng'
        ],
        vocab: [
          { hanzi: '我爸爸', pinyin: 'wǒ bàba', meaning: 'bố tôi' },
          { hanzi: '和', pinyin: 'hé', meaning: 'và' },
          { hanzi: '他爸爸', pinyin: 'tā bàba', meaning: 'bố của anh ấy (hoặc 他的爸爸)' },
          { hanzi: '都', pinyin: 'dōu', meaning: 'đều' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '医生', pinyin: 'yīshēng', meaning: 'bác sĩ' }
        ]
      },
      {
        id: 't8-10',
        direction: 'vi2cn',
        chinese: '小猫在桌子下呢。',
        pinyin: 'Xiǎo māo zài zhuōzi xià ne.',
        vietnamese: 'Con mèo ở dưới gầm bàn đây này.',
        acceptedAnswers: [
          '小猫在桌子下呢。',
          '小猫在桌子下面呢。',
          '猫在桌子下呢。',
          '猫在桌子下面呢。',
          '小猫在桌子底下呢。',
          '猫在桌子底下呢。',
          '小猫在桌子下。',
          '小猫在桌子下面。',
          'Xiǎo māo zài zhuōzi xià ne.',
          'Xiǎo māo zài zhuōzi xiàmian ne.',
          'Māo zài zhuōzi xià ne.',
          'Māo zài zhuōzi xiàmian ne.',
          'xiao mao zai zhuo zi xia ne',
          'xiao mao zai zhuo zi xia mian ne',
          'mao zai zhuo zi xia ne',
          'mao zai zhuo zi xia mian ne'
        ],
        vocab: [
          { hanzi: '小猫', pinyin: 'xiǎo māo', meaning: 'con mèo, mèo con' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở' },
          { hanzi: '桌子', pinyin: 'zhuōzi', meaning: 'cái bàn' },
          { hanzi: '下', pinyin: 'xià', meaning: 'bên dưới, dưới gầm (hoặc 下面 xiàmian)' },
          { hanzi: '呢', pinyin: 'ne', meaning: 'đây này, đấy (trợ từ ngữ khí)' }
        ]
      }
    ]
  },
  {
    id: 'b9',
    shortLabel: 'Bài 9',
    titleCn: '我明天上午在学校学习',
    titleVi: 'Bài 9: Kế hoạch học tập, Phương vị & Giải trí',
    descriptionVi:
      'Tổng hợp 10 câu luyện dịch Bài 9 (5 câu Trung ➔ Việt & 5 câu Việt ➔ Trung kèm chữ Hán và Pinyin) giúp nắm vững câu tồn tại với 有, phương vị từ (前边, 外边, 上) và trật tự Thời gian – Địa điểm – Hành động.',
    items: [
      {
        id: 't9-1',
        direction: 'cn2vi',
        chinese: '学校前边有一家电影院，我们晚上去那儿看电影吧。',
        pinyin: 'Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn, wǒmen wǎnshang qù nàr kàn diànyǐng ba.',
        vietnamese: 'Phía trước trường học có một rạp chiếu phim, buổi tối chúng ta đến đó xem phim nhé.',
        acceptedAnswers: [
          'Trước trường học có một rạp chiếu phim, tối nay chúng ta đi đến đó xem phim nhé.',
          'Phía trước trường có một rạp chiếu phim, buổi tối chúng mình qua đó xem phim nha.',
          'Trước trường có 1 rạp chiếu phim, tối chúng ta đến đó xem phim nhé.'
        ],
        keywordGroups: [
          ['truoc truong', 'phia truoc truong'],
          ['rap chieu phim', 'rap phim'],
          ['toi', 'buoi toi'],
          ['xem phim']
        ],
        vocab: [
          { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'trường học' },
          { hanzi: '前边', pinyin: 'qiánbian', meaning: 'phía trước, đằng trước' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '一家', pinyin: 'yì jiā', meaning: 'một (lượng từ cho rạp phim, cửa hàng, bệnh viện)' },
          { hanzi: '电影院', pinyin: 'diànyǐngyuàn', meaning: 'rạp chiếu phim' },
          { hanzi: '晚上', pinyin: 'wǎnshang', meaning: 'buổi tối' },
          { hanzi: '那儿', pinyin: 'nàr', meaning: 'ở đó, chỗ đó' },
          { hanzi: '看电影', pinyin: 'kàn diànyǐng', meaning: 'xem phim' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, nha' }
        ]
      },
      {
        id: 't9-2',
        direction: 'cn2vi',
        chinese: '椅子上有一本中文书，那是谁的书？',
        pinyin: 'Yǐzi shàng yǒu yì běn Zhōngwén shū, nà shì shéi de shū?',
        vietnamese: 'Trên ghế có một quyển sách tiếng Trung, đó là sách của ai?',
        acceptedAnswers: [
          'Trên cái ghế có một cuốn sách tiếng Trung, kia là sách của ai?',
          'Trên ghế có 1 quyển sách Trung văn, đó là sách của ai thế?',
          'Ở trên ghế có một quyển sách tiếng Trung, đó là sách của ai vậy?'
        ],
        keywordGroups: [
          ['tren ghe'],
          ['sach tieng trung', 'sach trung van', 'sach tieng hoa'],
          ['cua ai']
        ],
        vocab: [
          { hanzi: '椅子', pinyin: 'yǐzi', meaning: 'cái ghế' },
          { hanzi: '上', pinyin: 'shàng', meaning: 'trên, bên trên' },
          { hanzi: '一本', pinyin: 'yì běn', meaning: 'một quyển, một cuốn' },
          { hanzi: '中文书', pinyin: 'Zhōngwén shū', meaning: 'sách tiếng Trung' },
          { hanzi: '那', pinyin: 'nà', meaning: 'đó, kia' },
          { hanzi: '谁的', pinyin: 'shéi de', meaning: 'của ai' },
          { hanzi: '书', pinyin: 'shū', meaning: 'sách' }
        ]
      },
      {
        id: 't9-3',
        direction: 'cn2vi',
        chinese: '我明天上午在学校学习，下午去医院工作。',
        pinyin: 'Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí, xiàwǔ qù yīyuàn gōngzuò.',
        vietnamese: 'Sáng mai tôi học ở trường, buổi chiều đi bệnh viện làm việc.',
        acceptedAnswers: [
          'Sáng ngày mai tôi học tập ở trường, buổi chiều đến bệnh viện làm việc.',
          'Ngày mai buổi sáng tôi ở trường học, buổi chiều đi tới bệnh viện làm việc.',
          'Sáng mai mình học ở trường học, chiều đi bệnh viện làm việc.'
        ],
        keywordGroups: [
          ['sang mai', 'ngay mai'],
          ['truong'],
          ['hoc'],
          ['chieu'],
          ['benh vien'],
          ['lam viec']
        ],
        vocab: [
          { hanzi: '明天上午', pinyin: 'míngtiān shàngwǔ', meaning: 'sáng ngày mai' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, tại' },
          { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'trường học' },
          { hanzi: '学习', pinyin: 'xuéxí', meaning: 'học tập, học' },
          { hanzi: '下午', pinyin: 'xiàwǔ', meaning: 'buổi chiều' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '医院', pinyin: 'yīyuàn', meaning: 'bệnh viện' },
          { hanzi: '工作', pinyin: 'gōngzuò', meaning: 'làm việc' }
        ]
      },
      {
        id: 't9-4',
        direction: 'cn2vi',
        chinese: '他白天在家里读书，晚上和朋友去外边唱歌。',
        pinyin: 'Tā báitiān zài jiālǐ dúshū, wǎnshang hé péngyou qù wàibian chànggē.',
        vietnamese: 'Ban ngày anh ấy ở nhà đọc sách, buổi tối cùng bạn bè ra ngoài hát.',
        acceptedAnswers: [
          'Ban ngày anh ấy đọc sách ở nhà, buổi tối đi ra ngoài hát với bạn bè.',
          'Anh ấy ban ngày học bài ở nhà, tối cùng bạn ra ngoài ca hát.',
          'Ban ngày cậu ấy ở nhà đọc sách, buổi tối cùng bạn đi ra ngoài hát hò.'
        ],
        keywordGroups: [
          ['ban ngay'],
          ['o nha', 'nha'],
          ['doc sach', 'hoc'],
          ['toi', 'buoi toi'],
          ['ban', 'ban be'],
          ['ra ngoai', 'ben ngoai'],
          ['hat']
        ],
        vocab: [
          { hanzi: '白天', pinyin: 'báitiān', meaning: 'ban ngày' },
          { hanzi: '在家里', pinyin: 'zài jiālǐ', meaning: 'ở trong nhà, ở nhà' },
          { hanzi: '读书', pinyin: 'dúshū', meaning: 'đọc sách, học hành' },
          { hanzi: '晚上', pinyin: 'wǎnshang', meaning: 'buổi tối' },
          { hanzi: '和', pinyin: 'hé', meaning: 'và, cùng với' },
          { hanzi: '朋友', pinyin: 'péngyou', meaning: 'bạn bè' },
          { hanzi: '外边', pinyin: 'wàibian', meaning: 'bên ngoài, ngoài' },
          { hanzi: '唱歌', pinyin: 'chànggē', meaning: 'hát, ca hát' }
        ]
      },
      {
        id: 't9-5',
        direction: 'cn2vi',
        chinese: '房间外边有一只小狗，它真漂亮，也很喜欢玩。',
        pinyin: 'Fángjiān wàibian yǒu yì zhī xiǎo gǒu, tā zhēn piàoliang, yě hěn xǐhuan wán.',
        vietnamese: 'Bên ngoài phòng có một chú chó nhỏ, nó thật xinh đẹp và cũng rất thích chơi đùa.',
        acceptedAnswers: [
          'Ngoài phòng có một con chó nhỏ, nó rất đẹp, cũng rất thích chơi.',
          'Bên ngoài căn phòng có một chú cún con, nó thật dễ thương/đẹp và cũng rất thích chơi.',
          'Ngoài phòng có 1 con chó con, nó đẹp thật, cũng rất thích chơi đùa.'
        ],
        keywordGroups: [
          ['ngoai phong', 'ben ngoai phong', 'ngoai can phong'],
          ['cho', 'cun'],
          ['dep', 'xinh'],
          ['thich choi', 'choi']
        ],
        vocab: [
          { hanzi: '房间', pinyin: 'fángjiān', meaning: 'phòng, căn phòng' },
          { hanzi: '外边', pinyin: 'wàibian', meaning: 'bên ngoài' },
          { hanzi: '一只', pinyin: 'yì zhī', meaning: 'một con' },
          { hanzi: '小狗', pinyin: 'xiǎo gǒu', meaning: 'chó con, chú chó nhỏ' },
          { hanzi: '它', pinyin: 'tā', meaning: 'nó (chỉ con vật, đồ vật)' },
          { hanzi: '真', pinyin: 'zhēn', meaning: 'thật, quả thật' },
          { hanzi: '漂亮', pinyin: 'piàoliang', meaning: 'đẹp, xinh đẹp' },
          { hanzi: '也', pinyin: 'yě', meaning: 'cũng' },
          { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'thích' },
          { hanzi: '玩', pinyin: 'wán', meaning: 'chơi, chơi đùa' }
        ]
      },
      {
        id: 't9-6',
        direction: 'vi2cn',
        chinese: '明天上午你在学校学习吗？',
        pinyin: 'Míngtiān shàngwǔ nǐ zài xuéxiào xuéxí ma?',
        vietnamese: 'Sáng mai bạn học ở trường phải không?',
        acceptedAnswers: [
          '明天上午你在学校学习吗？',
          '你明天上午在学校学习吗？',
          '明天早上你在学校学习吗？',
          '你明天早上在学校学习吗？',
          '明天上午你在学校学习，是吗？',
          'Míngtiān shàngwǔ nǐ zài xuéxiào xuéxí ma?',
          'Nǐ míngtiān shàngwǔ zài xuéxiào xuéxí ma?',
          'ming tian shang wu ni zai xue xiao xue xi ma',
          'ni ming tian shang wu zai xue xiao xue xi ma',
          'ming tian zao shang ni zai xue xiao xue xi ma'
        ],
        vocab: [
          { hanzi: '明天上午', pinyin: 'míngtiān shàngwǔ', meaning: 'sáng mai' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, tại' },
          { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'trường học' },
          { hanzi: '学习', pinyin: 'xuéxí', meaning: 'học tập, học' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'phải không (trợ từ nghi vấn)' }
        ]
      },
      {
        id: 't9-7',
        direction: 'vi2cn',
        chinese: '学校前边有一家书店和一家电影院。',
        pinyin: 'Xuéxiào qiánbian yǒu yì jiā shūdiàn hé yì jiā diànyǐngyuàn.',
        vietnamese: 'Phía trước trường học có một hiệu sách và một rạp chiếu phim.',
        acceptedAnswers: [
          '学校前边有一家书店和一家电影院。',
          '学校前面有一家书店和一家电影院。',
          '学校前边有一个书店和一个电影院。',
          '学校前面有一个书店和一个电影院。',
          '学校前有一家书店和一家电影院。',
          'Xuéxiào qiánbian yǒu yì jiā shūdiàn hé yì jiā diànyǐngyuàn.',
          'Xuéxiào qiánmiàn yǒu yì jiā shūdiàn hé yì jiā diànyǐngyuàn.',
          'xue xiao qian bian you yi jia shu dian he yi jia dian ying yuan',
          'xue xiao qian mian you yi jia shu dian he yi jia dian ying yuan',
          'xue xiao qian bian you yi ge shu dian he yi ge dian ying yuan'
        ],
        vocab: [
          { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'trường học' },
          { hanzi: '前边', pinyin: 'qiánbian', meaning: 'phía trước (hoặc 前面 qiánmiàn)' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '一家', pinyin: 'yì jiā', meaning: 'một (lượng từ cho cửa hàng, rạp phim)' },
          { hanzi: '书店', pinyin: 'shūdiàn', meaning: 'hiệu sách' },
          { hanzi: '和', pinyin: 'hé', meaning: 'và' },
          { hanzi: '电影院', pinyin: 'diànyǐngyuàn', meaning: 'rạp chiếu phim' }
        ]
      },
      {
        id: 't9-8',
        direction: 'vi2cn',
        chinese: '桌子上没有书，椅子上有一只小猫。',
        pinyin: 'Zhuōzi shàng méiyǒu shū, yǐzi shàng yǒu yì zhī xiǎo māo.',
        vietnamese: 'Trên bàn không có sách, trên ghế có một con mèo nhỏ.',
        acceptedAnswers: [
          '桌子上没有书，椅子上有一只小猫。',
          '桌子上面没有书，椅子上面有一只小猫。',
          '桌子上没有书，椅子上有一只猫。',
          'Zhuōzi shàng méiyǒu shū, yǐzi shàng yǒu yì zhī xiǎo māo.',
          'zhuo zi shang mei you shu yi zi shang you yi zhi xiao mao',
          'zhuo zi shang mian mei you shu yi zi shang mian you yi zhi xiao mao'
        ],
        vocab: [
          { hanzi: '桌子上', pinyin: 'zhuōzi shàng', meaning: 'trên bàn' },
          { hanzi: '没有', pinyin: 'méiyǒu', meaning: 'không có' },
          { hanzi: '书', pinyin: 'shū', meaning: 'sách' },
          { hanzi: '椅子上', pinyin: 'yǐzi shàng', meaning: 'trên ghế' },
          { hanzi: '有', pinyin: 'yǒu', meaning: 'có' },
          { hanzi: '一只', pinyin: 'yì zhī', meaning: 'một con' },
          { hanzi: '小猫', pinyin: 'xiǎo māo', meaning: 'con mèo nhỏ' }
        ]
      },
      {
        id: 't9-9',
        direction: 'vi2cn',
        chinese: '今天晚上七点我们在电影院外边见吧。',
        pinyin: 'Jīntiān wǎnshang qī diǎn wǒmen zài diànyǐngyuàn wàibian jiàn ba.',
        vietnamese: 'Tối nay chúng ta gặp nhau ở bên ngoài rạp chiếu phim lúc 7 giờ nhé.',
        acceptedAnswers: [
          '今天晚上七点我们在电影院外边见吧。',
          '我们今天晚上七点在电影院外边见吧。',
          '今晚七点我们在电影院外边见吧。',
          '我们今晚七点在电影院外边见吧。',
          '今天晚上七点我们在电影院外面见吧。',
          '我们今天晚上七点在电影院外面见吧。',
          '今天晚上7点我们在电影院外边见吧。',
          '我们今天晚上7点在电影院外边见吧。',
          'Jīntiān wǎnshang qī diǎn wǒmen zài diànyǐngyuàn wàibian jiàn ba.',
          'Wǒmen jīntiān wǎnshang qī diǎn zài diànyǐngyuàn wàibian jiàn ba.',
          'jin tian wan shang qi dian wo men zai dian ying yuan wai bian jian ba',
          'wo men jin tian wan shang qi dian zai dian ying yuan wai bian jian ba',
          'jin tian wan shang qi dian wo men zai dian ying yuan wai mian jian ba',
          'wo men jin tian wan shang qi dian zai dian ying yuan wai mian jian ba'
        ],
        vocab: [
          { hanzi: '今天晚上', pinyin: 'jīntiān wǎnshang', meaning: 'tối nay (hoặc 今晚 jīnwǎn)' },
          { hanzi: '七点', pinyin: 'qī diǎn', meaning: '7 giờ' },
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng ta' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, tại' },
          { hanzi: '电影院', pinyin: 'diànyǐngyuàn', meaning: 'rạp chiếu phim' },
          { hanzi: '外边', pinyin: 'wàibian', meaning: 'bên ngoài (hoặc 外面 wàimian)' },
          { hanzi: '见', pinyin: 'jiàn', meaning: 'gặp nhau' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, nha' }
        ]
      },
      {
        id: 't9-10',
        direction: 'vi2cn',
        chinese: '我的朋友唱歌很好听，晚上她喜欢在家看电视。',
        pinyin: 'Wǒ de péngyou chànggē hěn hǎotīng, wǎnshang tā xǐhuan zài jiā kàn diànshì.',
        vietnamese: 'Bạn của tôi hát rất hay, buổi tối cô ấy thích ở nhà xem tivi.',
        acceptedAnswers: [
          '我的朋友唱歌很好听，晚上她喜欢在家看电视。',
          '我的朋友唱歌唱得很好听，晚上她喜欢在家看电视。',
          '我的朋友唱得很好听，晚上她喜欢在家看电视。',
          '我朋友唱歌很好听，晚上她喜欢在家看电视。',
          '我的朋友唱歌很好听，她晚上喜欢在家看电视。',
          '我的朋友唱歌很好听，晚上她喜欢在家里看电视。',
          '我的朋友唱歌很好，晚上她喜欢在家看电视。',
          'Wǒ de péngyou chànggē hěn hǎotīng, wǎnshang tā xǐhuan zài jiā kàn diànshì.',
          'Wǒ de péngyou chànggē chàng de hěn hǎotīng, wǎnshang tā xǐhuan zài jiā kàn diànshì.',
          'wo de peng you chang ge hen hao ting wan shang ta xi huan zai jia kan dian shi',
          'wo de peng you chang ge chang de hen hao ting wan shang ta xi huan zai jia kan dian shi',
          'wo de peng you chang ge hen hao ting ta wan shang xi huan zai jia kan dian shi',
          'wo peng you chang ge hen hao ting wan shang ta xi huan zai jia kan dian shi'
        ],
        vocab: [
          { hanzi: '我的朋友', pinyin: 'wǒ de péngyou', meaning: 'bạn của tôi' },
          { hanzi: '唱歌', pinyin: 'chànggē', meaning: 'hát, ca hát' },
          { hanzi: '好听', pinyin: 'hǎotīng', meaning: 'hay, êm tai (âm thanh, giọng hát)' },
          { hanzi: '晚上', pinyin: 'wǎnshang', meaning: 'buổi tối' },
          { hanzi: '她', pinyin: 'tā', meaning: 'cô ấy' },
          { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'thích' },
          { hanzi: '在家', pinyin: 'zài jiā', meaning: 'ở nhà' },
          { hanzi: '看电视', pinyin: 'kàn diànshì', meaning: 'xem tivi' }
        ]
      }
    ]
  },
  {
    id: 'b10',
    shortLabel: 'Bài 10',
    titleCn: '这儿的苹果真便宜！',
    titleVi: 'Bài 10: Mua sắm, Hoa quả, Quần áo & Hỏi giá tiền',
    descriptionVi:
      'Tổng hợp 10 câu luyện dịch Bài 10 (5 câu Trung ➔ Việt & 5 câu Việt ➔ Trung kèm chữ Hán và Pinyin) giúp thành thạo cách hỏi giá tiền (多少钱), lượng từ 件/斤/家 và giao tiếp mua sắm.',
    items: [
      {
        id: 't10-1',
        direction: 'cn2vi',
        chinese: '请问，这个杯子多少钱？',
        pinyin: 'Qǐngwèn, zhège bēizi duōshao qián?',
        vietnamese: 'Xin hỏi, cái cốc này bao nhiêu tiền?',
        acceptedAnswers: [
          'Cho hỏi cái cốc này bao nhiêu tiền?',
          'Xin hỏi chiếc ly này bao nhiêu tiền?',
          'Xin hỏi cái ly này giá bao nhiêu tiền?'
        ],
        keywordGroups: [
          ['xin hoi', 'cho hoi'],
          ['coc', 'ly'],
          ['nay'],
          ['bao nhieu tien', 'bao nhieu']
        ],
        vocab: [
          { hanzi: '请问', pinyin: 'qǐngwèn', meaning: 'xin hỏi, cho hỏi' },
          { hanzi: '这个', pinyin: 'zhège', meaning: 'cái này' },
          { hanzi: '杯子', pinyin: 'bēizi', meaning: 'cái cốc, cái ly' },
          { hanzi: '多少钱', pinyin: 'duōshao qián', meaning: 'bao nhiêu tiền' }
        ]
      },
      {
        id: 't10-2',
        direction: 'cn2vi',
        chinese: '这儿的水果真不少，我想买两斤苹果。',
        pinyin: 'Zhèr de shuǐguǒ zhēn bù shǎo, wǒ xiǎng mǎi liǎng jīn píngguǒ.',
        vietnamese: 'Hoa quả ở đây thật nhiều (không ít chút nào), tôi muốn mua hai cân táo.',
        acceptedAnswers: [
          'Trái cây ở đây thật không ít, tôi muốn mua 2 cân táo.',
          'Hoa quả ở đây nhiều thật, tôi muốn mua hai cân táo.',
          'Trái cây ở đây rất nhiều, mình muốn mua hai cân táo.'
        ],
        keywordGroups: [
          ['hoa qua', 'trai cay'],
          ['o day', 'day'],
          ['nhieu', 'khong it'],
          ['muon mua', 'mua'],
          ['2', 'hai'],
          ['tao']
        ],
        vocab: [
          { hanzi: '这儿', pinyin: 'zhèr', meaning: 'ở đây' },
          { hanzi: '水果', pinyin: 'shuǐguǒ', meaning: 'hoa quả, trái cây' },
          { hanzi: '真', pinyin: 'zhēn', meaning: 'thật, quả thật' },
          { hanzi: '不少', pinyin: 'bù shǎo', meaning: 'không ít, rất nhiều' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn' },
          { hanzi: '买', pinyin: 'mǎi', meaning: 'mua' },
          { hanzi: '两斤', pinyin: 'liǎng jīn', meaning: 'hai cân Trung Quốc (1 kg)' },
          { hanzi: '苹果', pinyin: 'píngguǒ', meaning: 'quả táo' }
        ]
      },
      {
        id: 't10-3',
        direction: 'cn2vi',
        chinese: '这件衣服一百元，好看，也不贵。',
        pinyin: 'Zhè jiàn yīfu yìbǎi yuán, hǎokàn, yě bú guì.',
        vietnamese: 'Chiếc áo này 100 tệ, đẹp và cũng không đắt.',
        acceptedAnswers: [
          'Bộ quần áo này một trăm tệ, đẹp, cũng không đắt.',
          'Cái áo này 100 đồng, trông đẹp mà cũng không đắt.',
          'Bộ đồ này một trăm tệ, đẹp, lại không mắc.'
        ],
        keywordGroups: [
          ['ao', 'quan ao', 'bo do'],
          ['100', 'mot tram'],
          ['dep'],
          ['khong dat', 'khong mac']
        ],
        vocab: [
          { hanzi: '这件', pinyin: 'zhè jiàn', meaning: 'chiếc này, bộ này (lượng từ cho quần áo)' },
          { hanzi: '衣服', pinyin: 'yīfu', meaning: 'quần áo, áo' },
          { hanzi: '一百', pinyin: 'yìbǎi', meaning: 'một trăm (100)' },
          { hanzi: '元', pinyin: 'yuán', meaning: 'tệ, đồng (Nhân dân tệ, khẩu ngữ hay dùng 块)' },
          { hanzi: '好看', pinyin: 'hǎokàn', meaning: 'đẹp' },
          { hanzi: '也', pinyin: 'yě', meaning: 'cũng' },
          { hanzi: '不贵', pinyin: 'bú guì', meaning: 'không đắt' }
        ]
      },
      {
        id: 't10-4',
        direction: 'cn2vi',
        chinese: '这家商店衣服真多！这件衣服怎么样？',
        pinyin: 'Zhè jiā shāngdiàn yīfu zhēn duō! Zhè jiàn yīfu zěnmeyàng?',
        vietnamese: 'Cửa hàng này có thật nhiều quần áo! Chiếc áo này thế nào?',
        acceptedAnswers: [
          'Cửa hàng này quần áo nhiều thật! Bộ quần áo này thế nào?',
          'Tiệm này nhiều quần áo quá! Cái áo này như thế nào?',
          'Shop này quần áo thật nhiều! Chiếc áo này sao?'
        ],
        keywordGroups: [
          ['cua hang', 'tiem', 'shop'],
          ['quan ao'],
          ['nhieu'],
          ['the nao', 'nhu the nao', 'sao']
        ],
        vocab: [
          { hanzi: '这家', pinyin: 'zhè jiā', meaning: 'cửa hàng này, tiệm này' },
          { hanzi: '商店', pinyin: 'shāngdiàn', meaning: 'cửa hàng' },
          { hanzi: '衣服', pinyin: 'yīfu', meaning: 'quần áo' },
          { hanzi: '真多', pinyin: 'zhēn duō', meaning: 'thật nhiều' },
          { hanzi: '这件', pinyin: 'zhè jiàn', meaning: 'chiếc này, bộ này' },
          { hanzi: '怎么样', pinyin: 'zěnmeyàng', meaning: 'thế nào, như thế nào' }
        ]
      },
      {
        id: 't10-5',
        direction: 'cn2vi',
        chinese: '这些是女孩子穿的衣服，小雪能穿，买一件吧。',
        pinyin: 'Zhèxiē shì nǚháizi chuān de yīfu, Xiǎoxuě néng chuān, mǎi yí jiàn ba.',
        vietnamese: 'Những bộ này là quần áo con gái mặc, Tiểu Tuyết có thể mặc được, mua một chiếc nhé.',
        acceptedAnswers: [
          'Đây là quần áo của con gái mặc, Tiểu Tuyết mặc được, mua một bộ nhé.',
          'Những cái này là đồ con gái mặc, Tiểu Tuyết có thể mặc, mua 1 chiếc đi.',
          'Mấy bộ này là quần áo nữ mặc, Tiểu Tuyết mặc được đấy, mua một chiếc nha.'
        ],
        keywordGroups: [
          ['con gai', 'nu', 'be gai'],
          ['quan ao', 'ao', 'do'],
          ['tieu tuyet', 'xiaoxue'],
          ['mac'],
          ['mua']
        ],
        vocab: [
          { hanzi: '这些', pinyin: 'zhèxiē', meaning: 'những cái này, những thứ này' },
          { hanzi: '女孩子', pinyin: 'nǚháizi', meaning: 'con gái, bé gái' },
          { hanzi: '穿', pinyin: 'chuān', meaning: 'mặc' },
          { hanzi: '衣服', pinyin: 'yīfu', meaning: 'quần áo' },
          { hanzi: '小雪', pinyin: 'Xiǎoxuě', meaning: 'Tiểu Tuyết (tên riêng)' },
          { hanzi: '能', pinyin: 'néng', meaning: 'có thể' },
          { hanzi: '买', pinyin: 'mǎi', meaning: 'mua' },
          { hanzi: '一件', pinyin: 'yí jiàn', meaning: 'một chiếc, một bộ' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, đi (trợ từ gợi ý)' }
        ]
      },
      {
        id: 't10-6',
        direction: 'vi2cn',
        chinese: '请问，杯子多少钱一个？',
        pinyin: 'Qǐngwèn, bēizi duōshao qián yí gè?',
        vietnamese: 'Xin hỏi, cốc bao nhiêu tiền một cái?',
        acceptedAnswers: [
          '请问，杯子多少钱一个？',
          '请问，杯子一个多少钱？',
          '请问，一个杯子多少钱？',
          'Qǐngwèn, bēizi duōshao qián yí gè?',
          'Qǐngwèn, bēizi yí gè duōshao qián?',
          'Qǐngwèn, yí gè bēizi duōshao qián?',
          'qing wen bei zi duo shao qian yi ge',
          'qing wen bei zi yi ge duo shao qian',
          'qing wen yi ge bei zi duo shao qian'
        ],
        vocab: [
          { hanzi: '请问', pinyin: 'qǐngwèn', meaning: 'xin hỏi' },
          { hanzi: '杯子', pinyin: 'bēizi', meaning: 'cái cốc, cái ly' },
          { hanzi: '多少钱', pinyin: 'duōshao qián', meaning: 'bao nhiêu tiền' },
          { hanzi: '一个', pinyin: 'yí gè', meaning: 'một cái' }
        ]
      },
      {
        id: 't10-7',
        direction: 'vi2cn',
        chinese: '这儿的苹果真便宜，你想买吗？',
        pinyin: 'Zhèr de píngguǒ zhēn piányi, nǐ xiǎng mǎi ma?',
        vietnamese: 'Táo ở đây thật là rẻ, bạn có muốn mua không?',
        acceptedAnswers: [
          '这儿的苹果真便宜，你想买吗？',
          '这里的苹果真便宜，你想买吗？',
          '这儿的苹果真便宜，你想不想买？',
          '这里的苹果真便宜，你想不想买？',
          'Zhèr de píngguǒ zhēn piányi, nǐ xiǎng mǎi ma?',
          'Zhèlǐ de píngguǒ zhēn piányi, nǐ xiǎng mǎi ma?',
          'zher de ping guo zhen pian yi ni xiang mai ma',
          'zhe li de ping guo zhen pian yi ni xiang mai ma',
          'zher de ping guo zhen pian yi ni xiang bu xiang mai'
        ],
        vocab: [
          { hanzi: '这儿', pinyin: 'zhèr', meaning: 'ở đây (hoặc 这里 zhèlǐ)' },
          { hanzi: '的', pinyin: 'de', meaning: 'của (trợ từ kết cấu)' },
          { hanzi: '苹果', pinyin: 'píngguǒ', meaning: 'quả táo' },
          { hanzi: '真', pinyin: 'zhēn', meaning: 'thật là, thật' },
          { hanzi: '便宜', pinyin: 'piányi', meaning: 'rẻ' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn' },
          { hanzi: '买', pinyin: 'mǎi', meaning: 'mua' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không (từ hỏi cuối câu)' }
        ]
      },
      {
        id: 't10-8',
        direction: 'vi2cn',
        chinese: '这件衣服二百元，你觉得怎么样？',
        pinyin: 'Zhè jiàn yīfu èrbǎi yuán, nǐ juéde zěnmeyàng?',
        vietnamese: 'Chiếc áo này 200 tệ, bạn thấy thế nào?',
        acceptedAnswers: [
          '这件衣服二百元，你觉得怎么样？',
          '这件衣服两百元，你觉得怎么样？',
          '这件衣服二百块钱，你觉得怎么样？',
          '这件衣服两百块钱，你觉得怎么样？',
          '这件衣服二百块，你觉得怎么样？',
          '这件衣服两百块，你觉得怎么样？',
          '这件衣服200元，你觉得怎么样？',
          '这件衣服200块钱，你觉得怎么样？',
          '这件衣服200块，你觉得怎么样？',
          '这件衣服二百元，你看怎么样？',
          '这件衣服两百元，你看怎么样？',
          'Zhè jiàn yīfu èrbǎi yuán, nǐ juéde zěnmeyàng?',
          'Zhè jiàn yīfu liǎngbǎi yuán, nǐ juéde zěnmeyàng?',
          'zhe jian yi fu er bai yuan ni jue de zen me yang',
          'zhe jian yi fu liang bai yuan ni jue de zen me yang',
          'zhe jian yi fu er bai kuai qian ni jue de zen me yang',
          'zhe jian yi fu liang bai kuai qian ni jue de zen me yang',
          'zhe jian yi fu er bai kuai ni jue de zen me yang'
        ],
        vocab: [
          { hanzi: '这件', pinyin: 'zhè jiàn', meaning: 'chiếc này' },
          { hanzi: '衣服', pinyin: 'yīfu', meaning: 'áo, quần áo' },
          { hanzi: '二百', pinyin: 'èrbǎi', meaning: 'hai trăm (200, cũng có thể nói 两百 liǎngbǎi)' },
          { hanzi: '元', pinyin: 'yuán', meaning: 'tệ, đồng (hoặc 块钱 kuài qián)' },
          { hanzi: '觉得', pinyin: 'juéde', meaning: 'cảm thấy, thấy' },
          { hanzi: '怎么样', pinyin: 'zěnmeyàng', meaning: 'thế nào, như thế nào' }
        ]
      },
      {
        id: 't10-9',
        direction: 'vi2cn',
        chinese: '这家商店的衣服很好看，也不贵。',
        pinyin: 'Zhè jiā shāngdiàn de yīfu hěn hǎokàn, yě bú guì.',
        vietnamese: 'Cửa hàng này quần áo đẹp và cũng không đắt.',
        acceptedAnswers: [
          '这家商店的衣服很好看，也不贵。',
          '这家商店衣服很好看，也不贵。',
          '这家商店的衣服好看，也不贵。',
          '这家商店衣服好看，也不贵。',
          '这个商店的衣服很好看，也不贵。',
          '这家店的衣服很好看，也不贵。',
          'Zhè jiā shāngdiàn de yīfu hěn hǎokàn, yě bú guì.',
          'Zhè jiā shāngdiàn yīfu hǎokàn, yě bú guì.',
          'zhe jia shang dian de yi fu hen hao kan ye bu gui',
          'zhe jia shang dian yi fu hen hao kan ye bu gui',
          'zhe jia shang dian de yi fu hao kan ye bu gui',
          'zhe jia shang dian yi fu hao kan ye bu gui'
        ],
        vocab: [
          { hanzi: '这家', pinyin: 'zhè jiā', meaning: 'cửa hàng này' },
          { hanzi: '商店', pinyin: 'shāngdiàn', meaning: 'cửa hàng' },
          { hanzi: '衣服', pinyin: 'yīfu', meaning: 'quần áo' },
          { hanzi: '好看', pinyin: 'hǎokàn', meaning: 'đẹp' },
          { hanzi: '也', pinyin: 'yě', meaning: 'cũng' },
          { hanzi: '不贵', pinyin: 'bú guì', meaning: 'không đắt' }
        ]
      },
      {
        id: 't10-10',
        direction: 'vi2cn',
        chinese: '这些都是女孩子穿的衣服。',
        pinyin: 'Zhèxiē dōu shì nǚháizi chuān de yīfu.',
        vietnamese: 'Những thứ này đều là quần áo nữ.',
        acceptedAnswers: [
          '这些都是女孩子穿的衣服。',
          '这些都是女孩子的衣服。',
          '这些都是女生穿的衣服。',
          '这些都是女生的衣服。',
          '这些都是女人的衣服。',
          '这些都是女衣服。',
          '这些都是女装。',
          '这些东西都是女孩子穿的衣服。',
          'Zhèxiē dōu shì nǚháizi chuān de yīfu.',
          'Zhèxiē dōu shì nǚzhuāng.',
          'zhe xie dou shi nu hai zi chuan de yi fu',
          'zhe xie dou shi nu hai zi de yi fu',
          'zhe xie dou shi nu sheng chuan de yi fu',
          'zhe xie dou shi nu zhuang',
          'zhe xie dou shi nu yi fu'
        ],
        vocab: [
          { hanzi: '这些', pinyin: 'zhèxiē', meaning: 'những thứ này, những cái này' },
          { hanzi: '都', pinyin: 'dōu', meaning: 'đều' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '女孩子', pinyin: 'nǚháizi', meaning: 'con gái, nữ' },
          { hanzi: '穿', pinyin: 'chuān', meaning: 'mặc' },
          { hanzi: '的', pinyin: 'de', meaning: 'của' },
          { hanzi: '衣服', pinyin: 'yīfu', meaning: 'quần áo' }
        ]
      }
    ]
  },
  {
    id: 'b11',
    shortLabel: 'Bài 11',
    titleCn: '我读大学呢',
    titleVi: 'Bài 11: Học đại học, Hoạt động đang diễn ra & Hẹn gặp',
    descriptionVi:
      'Tổng hợp 10 câu luyện dịch Bài 11 (5 câu Trung ➔ Việt & 5 câu Việt ➔ Trung kèm chữ Hán và Pinyin) giúp thành thạo câu hỏi thời gian 什么时候, cấu trúc tiếp diễn 在...呢 và câu hỏi chính phản 起床没起床.',
    items: [
      {
        id: 't11-1',
        direction: 'cn2vi',
        chinese: '你什么时候能到饭店？',
        pinyin: 'Nǐ shénme shíhou néng dào fàndiàn?',
        vietnamese: 'Khi nào bạn có thể đến nhà hàng?',
        acceptedAnswers: [
          'Bao giờ bạn có thể đến nhà hàng?',
          'Lúc nào bạn có thể tới khách sạn?',
          'Khi nào bạn có thể đến khách sạn?',
          'Bạn khi nào có thể tới quán ăn?'
        ],
        keywordGroups: [
          ['khi nao', 'bao gio', 'luc nao'],
          ['co the'],
          ['den', 'toi'],
          ['nha hang', 'khach san', 'quan an']
        ],
        vocab: [
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '什么时候', pinyin: 'shénme shíhou', meaning: 'khi nào, lúc nào, bao giờ' },
          { hanzi: '能', pinyin: 'néng', meaning: 'có thể' },
          { hanzi: '到', pinyin: 'dào', meaning: 'đến, tới' },
          { hanzi: '饭店', pinyin: 'fàndiàn', meaning: 'nhà hàng, quán ăn, khách sạn' }
        ]
      },
      {
        id: 't11-2',
        direction: 'cn2vi',
        chinese: '他还在读大学，他是大学生。',
        pinyin: 'Tā hái zài dú dàxué, tā shì dàxuéshēng.',
        vietnamese: 'Anh ấy vẫn đang học đại học, anh ấy là sinh viên đại học.',
        acceptedAnswers: [
          'Cậu ấy vẫn còn đang học đại học, cậu ấy là sinh viên.',
          'Anh ấy vẫn đang học đại học, anh ấy là sinh viên.',
          'Bạn ấy còn đang học đại học, bạn ấy là sinh viên đại học.'
        ],
        keywordGroups: [
          ['van', 'con'],
          ['dai hoc'],
          ['sinh vien']
        ],
        vocab: [
          { hanzi: '他', pinyin: 'tā', meaning: 'anh ấy, cậu ấy' },
          { hanzi: '还在', pinyin: 'hái zài', meaning: 'vẫn đang, vẫn còn đang' },
          { hanzi: '读大学', pinyin: 'dú dàxué', meaning: 'học đại học' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '大学生', pinyin: 'dàxuéshēng', meaning: 'sinh viên đại học' }
        ]
      },
      {
        id: 't11-3',
        direction: 'cn2vi',
        chinese: '弟弟起床没起床？',
        pinyin: 'Dìdi qǐchuáng méi qǐchuáng?',
        vietnamese: 'Em trai đã thức dậy chưa?',
        acceptedAnswers: [
          'Em trai dậy chưa?',
          'Em trai đã ngủ dậy chưa?',
          'Em trai thức dậy hay chưa?'
        ],
        keywordGroups: [
          ['em trai'],
          ['day', 'thuc day', 'ngu day'],
          ['chua']
        ],
        vocab: [
          { hanzi: '弟弟', pinyin: 'dìdi', meaning: 'em trai' },
          { hanzi: '起床', pinyin: 'qǐchuáng', meaning: 'thức dậy, ngủ dậy' },
          { hanzi: '没起床', pinyin: 'méi qǐchuáng', meaning: 'chưa dậy (V + 没 + V: hỏi đã làm chưa)' }
        ]
      },
      {
        id: 't11-4',
        direction: 'cn2vi',
        chinese: '我们的课很多，学习非常忙。',
        pinyin: 'Wǒmen de kè hěn duō, xuéxí fēicháng máng.',
        vietnamese: 'Tiết học của chúng tôi rất nhiều, việc học vô cùng bận rộn.',
        acceptedAnswers: [
          'Lớp học của chúng tôi rất nhiều, học tập cực kỳ bận.',
          'Chúng tôi có rất nhiều tiết học, học hành rất bận rộn.',
          'Môn học của chúng mình nhiều lắm, học tập vô cùng bận.'
        ],
        keywordGroups: [
          ['chung toi', 'chung ta', 'chung minh'],
          ['tiet', 'lop', 'mon', 'gio hoc'],
          ['nhieu'],
          ['hoc'],
          ['ban']
        ],
        vocab: [
          { hanzi: '我们的', pinyin: 'wǒmen de', meaning: 'của chúng tôi, của chúng ta' },
          { hanzi: '课', pinyin: 'kè', meaning: 'tiết học, giờ học, môn học' },
          { hanzi: '很多', pinyin: 'hěn duō', meaning: 'rất nhiều' },
          { hanzi: '学习', pinyin: 'xuéxí', meaning: 'học tập, việc học' },
          { hanzi: '非常', pinyin: 'fēicháng', meaning: 'vô cùng, cực kỳ, rất' },
          { hanzi: '忙', pinyin: 'máng', meaning: 'bận, bận rộn' }
        ]
      },
      {
        id: 't11-5',
        direction: 'cn2vi',
        chinese: '妈妈要去超市买东西，弟弟要和小朋友玩。',
        pinyin: 'Māma yào qù chāoshì mǎi dōngxi, dìdi yào hé xiǎo péngyou wán.',
        vietnamese: 'Mẹ muốn đi siêu thị mua đồ, em trai muốn chơi với các bạn nhỏ.',
        acceptedAnswers: [
          'Mẹ sắp đi siêu thị mua đồ, em trai muốn chơi cùng bạn nhỏ.',
          'Mẹ đi siêu thị mua sắm, em trai đòi chơi với các bạn nhỏ.',
          'Mẹ cần đi siêu thị mua đồ, em trai muốn đi chơi với bạn nhỏ.'
        ],
        keywordGroups: [
          ['me'],
          ['sieu thi'],
          ['mua do', 'mua sam'],
          ['em trai'],
          ['ban nho', 'cac ban'],
          ['choi']
        ],
        vocab: [
          { hanzi: '妈妈', pinyin: 'māma', meaning: 'mẹ' },
          { hanzi: '要', pinyin: 'yào', meaning: 'muốn, sắp, cần' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '超市', pinyin: 'chāoshì', meaning: 'siêu thị' },
          { hanzi: '买东西', pinyin: 'mǎi dōngxi', meaning: 'mua đồ, mua sắm' },
          { hanzi: '弟弟', pinyin: 'dìdi', meaning: 'em trai' },
          { hanzi: '和', pinyin: 'hé', meaning: 'với, cùng với' },
          { hanzi: '小朋友', pinyin: 'xiǎo péngyou', meaning: 'bạn nhỏ, các em nhỏ' },
          { hanzi: '玩', pinyin: 'wán', meaning: 'chơi, vui chơi' }
        ]
      },
      {
        id: 't11-6',
        direction: 'vi2cn',
        chinese: '你开车吗？',
        pinyin: 'Nǐ kāichē ma?',
        vietnamese: 'Bạn có lái xe không?',
        acceptedAnswers: [
          '你开车吗？',
          '你开不开车？',
          '你开车去吗？',
          '你会开车吗？',
          'Nǐ kāichē ma?',
          'Nǐ kāi bù kāichē?',
          'ni kai che ma',
          'ni kai bu kai che',
          'ni kai che qu ma',
          'ni hui kai che ma'
        ],
        vocab: [
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '开车', pinyin: 'kāichē', meaning: 'lái xe' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không (từ hỏi cuối câu)' }
        ]
      },
      {
        id: 't11-7',
        direction: 'vi2cn',
        chinese: '你什么时候能到学校？',
        pinyin: 'Nǐ shénme shíhou néng dào xuéxiào?',
        vietnamese: 'Khi nào bạn có thể đến trường học?',
        acceptedAnswers: [
          '你什么时候能到学校？',
          '你什么时候可以到学校？',
          '你什么时候能来学校？',
          '你什么时候能去学校？',
          '你什么时候能到学校呢？',
          'Nǐ shénme shíhou néng dào xuéxiào?',
          'Nǐ shénme shíhou kěyǐ dào xuéxiào?',
          'ni shen me shi hou neng dao xue xiao',
          'ni shen me shi hou ke yi dao xue xiao',
          'ni shen me shi hou neng lai xue xiao'
        ],
        vocab: [
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '什么时候', pinyin: 'shénme shíhou', meaning: 'khi nào, bao giờ' },
          { hanzi: '能', pinyin: 'néng', meaning: 'có thể' },
          { hanzi: '到', pinyin: 'dào', meaning: 'đến, tới' },
          { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'trường học' }
        ]
      },
      {
        id: 't11-8',
        direction: 'vi2cn',
        chinese: '你现在在做什么呢？',
        pinyin: 'Nǐ xiànzài zài zuò shénme ne?',
        vietnamese: 'Bây giờ bạn đang làm gì thế?',
        acceptedAnswers: [
          '你现在在做什么呢？',
          '现在你在做什么呢？',
          '你在做什么呢？',
          '你现在做什么呢？',
          '现在你做什么呢？',
          '你现在在干什么呢？',
          '现在你在干什么呢？',
          'Nǐ xiànzài zài zuò shénme ne?',
          'Xiànzài nǐ zài zuò shénme ne?',
          'ni xian zai zai zuo shen me ne',
          'xian zai ni zai zuo shen me ne',
          'ni zai zuo shen me ne',
          'ni xian zai zuo shen me ne',
          'ni xian zai zai gan shen me ne'
        ],
        vocab: [
          { hanzi: '现在', pinyin: 'xiànzài', meaning: 'bây giờ' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '在...呢', pinyin: 'zài...ne', meaning: 'đang ... thế (tiếp diễn)' },
          { hanzi: '做', pinyin: 'zuò', meaning: 'làm' },
          { hanzi: '什么', pinyin: 'shénme', meaning: 'cái gì' }
        ]
      },
      {
        id: 't11-9',
        direction: 'vi2cn',
        chinese: '我弟弟还没起床，今天他想和朋友们去玩。',
        pinyin: 'Wǒ dìdi hái méi qǐchuáng, jīntiān tā xiǎng hé péngyoumen qù wán.',
        vietnamese: 'Em trai tôi vẫn chưa thức dậy, hôm nay nó muốn đi chơi với các bạn.',
        acceptedAnswers: [
          '我弟弟还没起床，今天他想和朋友们去玩。',
          '我弟弟还没起床，今天他要和朋友们去玩。',
          '我弟弟还没有起床，今天他想和朋友们去玩。',
          '我弟弟还没起床，今天他想和小朋友去玩。',
          '我弟弟还没起床，今天他要和小朋友玩。',
          '我弟弟还没起床，今天他想和朋友去玩。',
          '我弟弟还没起床，他今天想和朋友们去玩。',
          '我弟弟还没起床呢，今天他想和朋友们去玩。',
          'Wǒ dìdi hái méi qǐchuáng, jīntiān tā xiǎng hé péngyoumen qù wán.',
          'Wǒ dìdi hái méi qǐchuáng, jīntiān tā yào hé péngyoumen qù wán.',
          'wo di di hai mei qi chuang jin tian ta xiang he peng you men qu wan',
          'wo di di hai mei qi chuang jin tian ta yao he peng you men qu wan',
          'wo di di hai mei you qi chuang jin tian ta xiang he peng you men qu wan',
          'wo di di hai mei qi chuang jin tian ta xiang he xiao peng you qu wan',
          'wo di di hai mei qi chuang jin tian ta xiang he peng you qu wan'
        ],
        vocab: [
          { hanzi: '我弟弟', pinyin: 'wǒ dìdi', meaning: 'em trai tôi' },
          { hanzi: '还没', pinyin: 'hái méi', meaning: 'vẫn chưa' },
          { hanzi: '起床', pinyin: 'qǐchuáng', meaning: 'thức dậy' },
          { hanzi: '今天', pinyin: 'jīntiān', meaning: 'hôm nay' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn (hoặc 要 yào)' },
          { hanzi: '和', pinyin: 'hé', meaning: 'với, cùng' },
          { hanzi: '朋友们', pinyin: 'péngyoumen', meaning: 'các bạn' },
          { hanzi: '去玩', pinyin: 'qù wán', meaning: 'đi chơi' }
        ]
      },
      {
        id: 't11-10',
        direction: 'vi2cn',
        chinese: '我现在很忙，过一会儿我们去玩吧。',
        pinyin: 'Wǒ xiànzài hěn máng, guò yíhuìr wǒmen qù wán ba.',
        vietnamese: 'Bây giờ tôi đang bận, một chút nữa mình đi chơi nhé.',
        acceptedAnswers: [
          '我现在很忙，过一会儿我们去玩吧。',
          '现在我很忙，过一会儿我们去玩吧。',
          '我现在在忙，过一会儿我们去玩吧。',
          '现在我在忙，过一会儿我们去玩吧。',
          '我现在很忙，一会儿我们去玩吧。',
          '现在我很忙，一会儿我们去玩吧。',
          '我现在很忙，等一会儿我们去玩吧。',
          '我现在很忙，过一会儿去玩吧。',
          '我现在正忙呢，过一会儿我们去玩吧。',
          'Wǒ xiànzài hěn máng, guò yíhuìr wǒmen qù wán ba.',
          'Xiànzài wǒ hěn máng, guò yíhuìr wǒmen qù wán ba.',
          'wo xian zai hen mang guo yi huir wo men qu wan ba',
          'xian zai wo hen mang guo yi huir wo men qu wan ba',
          'wo xian zai hen mang yi huir wo men qu wan ba',
          'wo xian zai zai mang guo yi huir wo men qu wan ba',
          'wo xian zai hen mang deng yi huir wo men qu wan ba'
        ],
        vocab: [
          { hanzi: '现在', pinyin: 'xiànzài', meaning: 'bây giờ' },
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '很忙', pinyin: 'hěn máng', meaning: 'đang bận, rất bận (hoặc 在忙 zài máng)' },
          { hanzi: '过一会儿', pinyin: 'guò yíhuìr', meaning: 'một chút nữa, lát nữa' },
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng mình, mình' },
          { hanzi: '去玩', pinyin: 'qù wán', meaning: 'đi chơi' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, nha' }
        ]
      }
    ]
  },
  {
    id: 'b12',
    shortLabel: 'Bài 12',
    titleCn: '昨天下雪了',
    titleVi: 'Bài 12: Thời tiết, Sức khỏe & Trợ từ 了',
    descriptionVi: 'Luyện dịch 9 câu (5 Trung ➔ Việt, 4 Việt ➔ Trung) về thời tiết (nóng, lạnh, mưa, tuyết), ốm đau khám bệnh và trợ từ 了.',
    items: [
      {
        id: 't12-1',
        direction: 'cn2vi',
        chinese: '今天天气怎么样？',
        pinyin: 'Jīntiān tiānqì zěnmeyàng?',
        vietnamese: 'Thời tiết hôm nay như thế nào?',
        acceptedAnswers: [
          'Hôm nay thời tiết thế nào?',
          'Thời tiết hôm nay thế nào?',
          'Hôm nay thời tiết như thế nào?',
          'Thời tiết hôm nay ra sao?',
          'Hôm nay thời tiết ra sao?'
        ],
        keywordGroups: [['hom nay'], ['thoi tiet'], ['the nao', 'ra sao']],
        vocab: [
          { hanzi: '今天', pinyin: 'jīntiān', meaning: 'hôm nay' },
          { hanzi: '天气', pinyin: 'tiānqì', meaning: 'thời tiết' },
          { hanzi: '怎么样', pinyin: 'zěnmeyàng', meaning: 'như thế nào, ra sao' }
        ]
      },
      {
        id: 't12-2',
        direction: 'cn2vi',
        chinese: '昨天下雪了，我觉得太冷了！',
        pinyin: 'Zuótiān xiàxuě le, wǒ juéde tài lěng le!',
        vietnamese: 'Hôm qua tuyết rơi rồi, tôi cảm thấy lạnh quá!',
        acceptedAnswers: [
          'Hôm qua trời có tuyết rơi rồi, tôi thấy lạnh quá!',
          'Hôm qua có tuyết rơi, tôi cảm thấy quá lạnh!',
          'Hôm qua tuyết đã rơi rồi, tôi thấy lạnh quá đi!',
          'Hôm qua tuyết rơi, tôi thấy quá lạnh!'
        ],
        keywordGroups: [['hom qua'], ['tuyet'], ['thay', 'cam thay'], ['lanh']],
        vocab: [
          { hanzi: '昨天', pinyin: 'zuótiān', meaning: 'hôm qua' },
          { hanzi: '下雪', pinyin: 'xiàxuě', meaning: 'tuyết rơi' },
          { hanzi: '了', pinyin: 'le', meaning: 'rồi (trợ từ)' },
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '觉得', pinyin: 'juéde', meaning: 'cảm thấy, thấy' },
          { hanzi: '太...了', pinyin: 'tài...le', meaning: 'quá... rồi' },
          { hanzi: '冷', pinyin: 'lěng', meaning: 'lạnh' }
        ]
      },
      {
        id: 't12-3',
        direction: 'cn2vi',
        chinese: '你昨天没来公司，生病了吗？',
        pinyin: 'Nǐ zuótiān méi lái gōngsī, shēngbìng le ma?',
        vietnamese: 'Hôm qua bạn không đến công ty, bị ốm rồi à?',
        acceptedAnswers: [
          'Hôm qua bạn không tới công ty, bạn bị ốm rồi phải không?',
          'Hôm qua cậu không đến công ty, bị bệnh rồi sao?',
          'Bạn hôm qua không đến công ty, bị ốm rồi à?',
          'Hôm qua bạn đã không tới công ty, bị bệnh rồi phải không?'
        ],
        keywordGroups: [['hom qua'], ['khong den', 'khong toi', 'khong di'], ['cong ty'], ['om', 'benh']],
        vocab: [
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '昨天', pinyin: 'zuótiān', meaning: 'hôm qua' },
          { hanzi: '没', pinyin: 'méi', meaning: 'không, đã không' },
          { hanzi: '来', pinyin: 'lái', meaning: 'đến, tới' },
          { hanzi: '公司', pinyin: 'gōngsī', meaning: 'công ty' },
          { hanzi: '生病', pinyin: 'shēngbìng', meaning: 'bị ốm, bị bệnh' },
          { hanzi: '了吗', pinyin: 'le ma', meaning: 'rồi à?, rồi phải không?' }
        ]
      },
      {
        id: 't12-4',
        direction: 'cn2vi',
        chinese: '雨有点儿大，你在家里休息半天吧。',
        pinyin: 'Yǔ yǒudiǎnr dà, nǐ zài jiālǐ xiūxi bàntiān ba.',
        vietnamese: 'Mưa hơi to, bạn ở nhà nghỉ ngơi nửa ngày đi.',
        acceptedAnswers: [
          'Trời mưa hơi lớn, bạn ở nhà nghỉ nửa ngày nhé.',
          'Mưa hơi to một chút, cậu ở nhà nghỉ ngơi nửa ngày đi.',
          'Mưa có chút to, bạn ở trong nhà nghỉ ngơi nửa ngày nhé.'
        ],
        keywordGroups: [['mua'], ['to', 'lon'], ['o nha', 'trong nha'], ['nghi'], ['nua ngay']],
        vocab: [
          { hanzi: '雨', pinyin: 'yǔ', meaning: 'mưa' },
          { hanzi: '有点儿', pinyin: 'yǒudiǎnr', meaning: 'hơi, có chút' },
          { hanzi: '大', pinyin: 'dà', meaning: 'to, lớn' },
          { hanzi: '在家里', pinyin: 'zài jiālǐ', meaning: 'ở nhà, ở trong nhà' },
          { hanzi: '休息', pinyin: 'xiūxi', meaning: 'nghỉ ngơi' },
          { hanzi: '半天', pinyin: 'bàntiān', meaning: 'nửa ngày' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'đi, nhé' }
        ]
      },
      {
        id: 't12-5',
        direction: 'cn2vi',
        chinese: '吃一点儿药，回家后再喝些热水。',
        pinyin: 'Chī yìdiǎnr yào, huíjiā hòu zài hē xiē rèshuǐ.',
        vietnamese: 'Uống một chút thuốc, sau khi về nhà lại uống thêm ít nước nóng.',
        acceptedAnswers: [
          'Uống một ít thuốc, về nhà rồi uống thêm chút nước nóng.',
          'Uống chút thuốc đi, sau khi về nhà lại uống thêm ít nước nóng.',
          'Uống ít thuốc, về nhà xong rồi uống thêm một ít nước nóng.',
          'Uống một chút thuốc, sau khi về nhà thì uống thêm ít nước ấm.'
        ],
        keywordGroups: [['thuoc'], ['ve nha'], ['uong'], ['nuoc nong', 'nuoc am']],
        vocab: [
          { hanzi: '吃', pinyin: 'chī', meaning: 'uống (thuốc), ăn' },
          { hanzi: '一点儿', pinyin: 'yìdiǎnr', meaning: 'một chút, một ít' },
          { hanzi: '药', pinyin: 'yào', meaning: 'thuốc' },
          { hanzi: '回家', pinyin: 'huíjiā', meaning: 'về nhà' },
          { hanzi: '后', pinyin: 'hòu', meaning: 'sau, sau khi' },
          { hanzi: '再', pinyin: 'zài', meaning: 'lại, rồi mới' },
          { hanzi: '喝', pinyin: 'hē', meaning: 'uống' },
          { hanzi: '些', pinyin: 'xiē', meaning: 'một ít, vài' },
          { hanzi: '热水', pinyin: 'rèshuǐ', meaning: 'nước nóng' }
        ]
      },
      {
        id: 't12-6',
        direction: 'vi2cn',
        chinese: '今天天气不热也不冷。',
        pinyin: 'Jīntiān tiānqì bú rè yě bù lěng.',
        vietnamese: 'Hôm nay trời không nóng cũng không lạnh.',
        acceptedAnswers: [
          '今天天气不热也不冷。',
          '今天的天气不热也不冷。',
          '今天不热也不冷。',
          '今天天气既不热也不冷。',
          '今天既不热也不冷。',
          'Jīntiān tiānqì bú rè yě bù lěng.',
          'Jīntiān de tiānqì bú rè yě bù lěng.',
          'Jīntiān bú rè yě bù lěng.',
          'jin tian tian qi bu re ye bu leng',
          'jin tian de tian qi bu re ye bu leng',
          'jin tian bu re ye bu leng'
        ],
        vocab: [
          { hanzi: '今天', pinyin: 'jīntiān', meaning: 'hôm nay' },
          { hanzi: '天气', pinyin: 'tiānqì', meaning: 'thời tiết, trời' },
          { hanzi: '不...也不...', pinyin: 'bù...yě bù...', meaning: 'không... cũng không...' },
          { hanzi: '热', pinyin: 'rè', meaning: 'nóng' },
          { hanzi: '冷', pinyin: 'lěng', meaning: 'lạnh' }
        ]
      },
      {
        id: 't12-7',
        direction: 'vi2cn',
        chinese: '越南不下雪，你那儿呢？',
        pinyin: 'Yuènán bú xiàxuě, nǐ nàr ne?',
        vietnamese: 'Ở Việt Nam không có tuyết rơi, chỗ bạn thì sao?',
        acceptedAnswers: [
          '越南不下雪，你那儿呢？',
          '越南不下雪，你那里呢？',
          '在越南不下雪，你那儿呢？',
          '在越南不下雪，你那里呢？',
          '越南没有下雪，你那儿呢？',
          '越南不下雪，你们那儿呢？',
          '越南不下雪，你们那里呢？',
          '越南不下雪，你那边呢？',
          '越南不会下雪，你那儿呢？',
          'Yuènán bú xiàxuě, nǐ nàr ne?',
          'Yuènán bú xiàxuě, nǐ nàlǐ ne?',
          'Zài Yuènán bú xiàxuě, nǐ nàr ne?',
          'yue nan bu xia xue ni nar ne',
          'yue nan bu xia xue ni na li ne',
          'zai yue nan bu xia xue ni nar ne',
          'yue nan mei you xia xue ni nar ne',
          'yue nan bu xia xue ni men nar ne'
        ],
        vocab: [
          { hanzi: '越南', pinyin: 'Yuènán', meaning: 'Việt Nam' },
          { hanzi: '不', pinyin: 'bú', meaning: 'không (đọc thanh 2 trước thanh 4)' },
          { hanzi: '下雪', pinyin: 'xiàxuě', meaning: 'tuyết rơi' },
          { hanzi: '你那儿', pinyin: 'nǐ nàr', meaning: 'chỗ bạn (hoặc 你那里 nǐ nàlǐ)' },
          { hanzi: '呢', pinyin: 'ne', meaning: 'thì sao?' }
        ]
      },
      {
        id: 't12-8',
        direction: 'vi2cn',
        chinese: '我昨天去医院看病了。',
        pinyin: 'Wǒ zuótiān qù yīyuàn kànbìng le.',
        vietnamese: 'Hôm qua tôi đi bệnh viện khám bệnh.',
        acceptedAnswers: [
          '我昨天去医院看病了。',
          '昨天我去医院看病了。',
          '我昨天去医院看病。',
          '昨天我去医院看病。',
          '我昨天去了医院看病。',
          '昨天我去了医院看病。',
          'Wǒ zuótiān qù yīyuàn kànbìng le.',
          'Zuótiān wǒ qù yīyuàn kànbìng le.',
          'Wǒ zuótiān qù yīyuàn kànbìng.',
          'Zuótiān wǒ qù yīyuàn kànbìng.',
          'wo zuo tian qu yi yuan kan bing le',
          'zuo tian wo qu yi yuan kan bing le',
          'wo zuo tian qu yi yuan kan bing',
          'zuo tian wo qu yi yuan kan bing'
        ],
        vocab: [
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '昨天', pinyin: 'zuótiān', meaning: 'hôm qua' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '医院', pinyin: 'yīyuàn', meaning: 'bệnh viện' },
          { hanzi: '看病', pinyin: 'kànbìng', meaning: 'khám bệnh' },
          { hanzi: '了', pinyin: 'le', meaning: 'rồi (đã xảy ra)' }
        ]
      },
      {
        id: 't12-9',
        direction: 'vi2cn',
        chinese: '我生病了，不想去上班。',
        pinyin: 'Wǒ shēngbìng le, bù xiǎng qù shàngbān.',
        vietnamese: 'Tôi ốm rồi, không muốn đi làm.',
        acceptedAnswers: [
          '我生病了，不想去上班。',
          '我生病了，不想上班。',
          '我病了，不想去上班。',
          '我病了，不想上班。',
          '我生病了，不想去工作。',
          '我生病了，不想工作。',
          '我病了，不想去工作。',
          '我病了，不想工作。',
          'Wǒ shēngbìng le, bù xiǎng qù shàngbān.',
          'Wǒ shēngbìng le, bù xiǎng shàngbān.',
          'Wǒ bìng le, bù xiǎng qù shàngbān.',
          'Wǒ bìng le, bù xiǎng shàngbān.',
          'wo sheng bing le bu xiang qu shang ban',
          'wo sheng bing le bu xiang shang ban',
          'wo bing le bu xiang qu shang ban',
          'wo bing le bu xiang shang ban',
          'wo sheng bing le bu xiang qu gong zuo',
          'wo sheng bing le bu xiang gong zuo'
        ],
        vocab: [
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '生病', pinyin: 'shēngbìng', meaning: 'bị ốm, bị bệnh (hoặc 病 bìng)' },
          { hanzi: '了', pinyin: 'le', meaning: 'rồi' },
          { hanzi: '不想', pinyin: 'bù xiǎng', meaning: 'không muốn' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '上班', pinyin: 'shàngbān', meaning: 'đi làm' }
        ]
      }
    ]
  },
  {
    id: 'b13',
    shortLabel: 'Bài 13',
    titleCn: '请给我一杯茶',
    titleVi: 'Bài 13: Gọi món, Mời khách (请), Động từ 给 & 可以',
    descriptionVi: 'Luyện dịch 10 câu (5 Trung ➔ Việt, 5 Việt ➔ Trung) với mẫu câu xin phép 可以, mời 请, tặng/đưa 给 và gọi đồ ăn thức uống.',
    items: [
      {
        id: 't13-1',
        direction: 'cn2vi',
        chinese: '白家月给安妮一个苹果，安妮说谢谢。',
        pinyin: 'Bái Jiāyuè gěi Ānnī yí gè píngguǒ, Ānnī shuō xièxie.',
        vietnamese: 'Bạch Gia Nguyệt cho An Ni một quả táo, An Ni nói cảm ơn.',
        acceptedAnswers: [
          'Bạch Gia Nguyệt đưa cho An Ni một quả táo, An Ni nói cảm ơn.',
          'Bạch Gia Nguyệt tặng An Ni một quả táo, An Ni nói cảm ơn.',
          'Bạch Gia Nguyệt cho Annie một quả táo, Annie nói cảm ơn.',
          'Bạch Gia Nguyệt đưa cho Annie một trái táo, Annie cảm ơn.'
        ],
        keywordGroups: [['bach gia nguyet'], ['cho', 'dua', 'tang'], ['an ni', 'annie'], ['tao'], ['cam on']],
        vocab: [
          { hanzi: '白家月', pinyin: 'Bái Jiāyuè', meaning: 'Bạch Gia Nguyệt (tên riêng)' },
          { hanzi: '给', pinyin: 'gěi', meaning: 'cho, đưa cho' },
          { hanzi: '安妮', pinyin: 'Ānnī', meaning: 'An Ni / Annie (tên riêng)' },
          { hanzi: '一个', pinyin: 'yí gè', meaning: 'một quả, một cái' },
          { hanzi: '苹果', pinyin: 'píngguǒ', meaning: 'quả táo' },
          { hanzi: '说', pinyin: 'shuō', meaning: 'nói' },
          { hanzi: '谢谢', pinyin: 'xièxie', meaning: 'cảm ơn' }
        ]
      },
      {
        id: 't13-2',
        direction: 'cn2vi',
        chinese: '王老师，我可以再问您一个问题吗？',
        pinyin: 'Wáng lǎoshī, wǒ kěyǐ zài wèn nín yí gè wèntí ma?',
        vietnamese: 'Thầy Vương ơi, em có thể hỏi thầy thêm một câu hỏi nữa không ạ?',
        acceptedAnswers: [
          'Thầy Vương, tôi có thể hỏi thầy thêm một câu hỏi nữa không?',
          'Cô Vương ơi, em có thể hỏi cô thêm một câu hỏi nữa không ạ?',
          'Thầy Vương, tôi có thể hỏi ngài một câu hỏi nữa được không?',
          'Cô Vương, tôi có thể hỏi lại cô một vấn đề nữa không?'
        ],
        keywordGroups: [['vuong'], ['co the'], ['hoi'], ['them', 'nua', 'lai'], ['cau hoi', 'van de']],
        vocab: [
          { hanzi: '王老师', pinyin: 'Wáng lǎoshī', meaning: 'thầy Vương, cô Vương' },
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi, em' },
          { hanzi: '可以', pinyin: 'kěyǐ', meaning: 'có thể' },
          { hanzi: '再', pinyin: 'zài', meaning: 'thêm, lại, nữa' },
          { hanzi: '问', pinyin: 'wèn', meaning: 'hỏi' },
          { hanzi: '您', pinyin: 'nín', meaning: 'ngài, thầy, cô (kính ngữ)' },
          { hanzi: '一个', pinyin: 'yí gè', meaning: 'một' },
          { hanzi: '问题', pinyin: 'wèntí', meaning: 'câu hỏi, vấn đề' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không? (trợ từ nghi vấn)' }
        ]
      },
      {
        id: 't13-3',
        direction: 'cn2vi',
        chinese: '那个小店卖不卖手机？你可以打电话问一下。',
        pinyin: 'Nàge xiǎodiàn mài bu mài shǒujī? Nǐ kěyǐ dǎ diànhuà wèn yíxià.',
        vietnamese: 'Cửa hàng nhỏ kia có bán điện thoại không? Bạn có thể gọi điện hỏi một chút.',
        acceptedAnswers: [
          'Tiệm nhỏ kia có bán điện thoại di động không? Bạn có thể gọi điện thoại hỏi thử xem.',
          'Cửa tiệm nhỏ đó có bán điện thoại không? Cậu có thể gọi điện hỏi một lát.',
          'Quán nhỏ kia bán hay không bán điện thoại? Bạn có thể gọi điện hỏi thử.'
        ],
        keywordGroups: [['cua hang', 'tiem', 'quan'], ['ban'], ['dien thoai'], ['co the'], ['goi dien'], ['hoi']],
        vocab: [
          { hanzi: '那个', pinyin: 'nàge', meaning: 'cái kia, đó' },
          { hanzi: '小店', pinyin: 'xiǎodiàn', meaning: 'cửa hàng nhỏ, tiệm nhỏ' },
          { hanzi: '卖不卖', pinyin: 'mài bu mài', meaning: 'có bán không, bán hay không bán' },
          { hanzi: '手机', pinyin: 'shǒujī', meaning: 'điện thoại di động' },
          { hanzi: '可以', pinyin: 'kěyǐ', meaning: 'có thể' },
          { hanzi: '打电话', pinyin: 'dǎ diànhuà', meaning: 'gọi điện thoại' },
          { hanzi: '问', pinyin: 'wèn', meaning: 'hỏi' },
          { hanzi: '一下', pinyin: 'yíxià', meaning: 'một chút, thử xem' }
        ]
      },
      {
        id: 't13-4',
        direction: 'cn2vi',
        chinese: '这个面包太大了，我们吃半个吧。',
        pinyin: 'Zhège miànbāo tài dà le, wǒmen chī bàn gè ba.',
        vietnamese: 'Cái bánh mì này to quá, chúng ta ăn nửa cái nhé.',
        acceptedAnswers: [
          'Chiếc bánh mì này lớn quá rồi, chúng mình ăn nửa cái đi.',
          'Bánh mì này quá to, chúng ta ăn một nửa đi.',
          'Cái bánh mì này to quá đi, mình ăn nửa cái thôi nhé.'
        ],
        keywordGroups: [['banh mi'], ['to', 'lon'], ['an'], ['nua']],
        vocab: [
          { hanzi: '这个', pinyin: 'zhège', meaning: 'cái này, chiếc này' },
          { hanzi: '面包', pinyin: 'miànbāo', meaning: 'bánh mì' },
          { hanzi: '太...了', pinyin: 'tài...le', meaning: 'quá... rồi' },
          { hanzi: '大', pinyin: 'dà', meaning: 'to, lớn' },
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng ta, chúng mình' },
          { hanzi: '吃', pinyin: 'chī', meaning: 'ăn' },
          { hanzi: '半个', pinyin: 'bàn gè', meaning: 'nửa cái' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, đi' }
        ]
      },
      {
        id: 't13-5',
        direction: 'cn2vi',
        chinese: '服务员，我还没吃早饭，请给我一杯牛奶和两个鸡蛋。',
        pinyin: 'Fúwùyuán, wǒ hái méi chī zǎofàn, qǐng gěi wǒ yì bēi niúnǎi hé liǎng gè jīdàn.',
        vietnamese: 'Phục vụ ơi, tôi vẫn chưa ăn sáng, làm ơn cho tôi một cốc sữa bò và hai quả trứng gà.',
        acceptedAnswers: [
          'Nhân viên phục vụ ơi, tôi chưa ăn cơm sáng, xin cho tôi một ly sữa và hai quả trứng gà.',
          'Phục vụ, tôi vẫn chưa ăn sáng, làm ơn cho tôi một cốc sữa tươi và 2 quả trứng gà.',
          'Phục vụ ơi, mình chưa ăn bữa sáng, cho mình một ly sữa và hai quả trứng nhé.'
        ],
        keywordGroups: [['phuc vu'], ['chua an'], ['sang'], ['sua'], ['2', 'hai'], ['trung']],
        vocab: [
          { hanzi: '服务员', pinyin: 'fúwùyuán', meaning: 'nhân viên phục vụ' },
          { hanzi: '还没', pinyin: 'hái méi', meaning: 'vẫn chưa' },
          { hanzi: '吃早饭', pinyin: 'chī zǎofàn', meaning: 'ăn sáng, ăn cơm sáng' },
          { hanzi: '请', pinyin: 'qǐng', meaning: 'xin, làm ơn, mời' },
          { hanzi: '给', pinyin: 'gěi', meaning: 'cho' },
          { hanzi: '一杯', pinyin: 'yì bēi', meaning: 'một cốc, một ly' },
          { hanzi: '牛奶', pinyin: 'niúnǎi', meaning: 'sữa bò, sữa tươi' },
          { hanzi: '和', pinyin: 'hé', meaning: 'và' },
          { hanzi: '两个', pinyin: 'liǎng gè', meaning: 'hai quả, hai cái' },
          { hanzi: '鸡蛋', pinyin: 'jīdàn', meaning: 'trứng gà' }
        ]
      },
      {
        id: 't13-6',
        direction: 'vi2cn',
        chinese: '老师，请坐！您想喝什么？',
        pinyin: 'Lǎoshī, qǐng zuò! Nín xiǎng hē shénme?',
        vietnamese: 'Thưa cô, mời ngồi! Cô muốn uống gì ạ?',
        acceptedAnswers: [
          '老师，请坐！您想喝什么？',
          '老师，请坐！您要喝什么？',
          '老师，请坐！你想喝什么？',
          '老师，请坐！您喝什么？',
          '老师请坐，您想喝什么？',
          '老师，请坐，您想喝什么？',
          'Lǎoshī, qǐng zuò! Nín xiǎng hē shénme?',
          'Lǎoshī, qǐng zuò! Nín yào hē shénme?',
          'Lǎoshī, qǐng zuò! Nǐ xiǎng hē shénme?',
          'lao shi qing zuo nin xiang he shen me',
          'lao shi qing zuo nin yao he shen me',
          'lao shi qing zuo ni xiang he shen me',
          'lao shi qing zuo nin he shen me'
        ],
        vocab: [
          { hanzi: '老师', pinyin: 'lǎoshī', meaning: 'cô giáo, thầy giáo' },
          { hanzi: '请坐', pinyin: 'qǐng zuò', meaning: 'mời ngồi' },
          { hanzi: '您', pinyin: 'nín', meaning: 'cô, thầy, ngài (lịch sự)' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn' },
          { hanzi: '喝', pinyin: 'hē', meaning: 'uống' },
          { hanzi: '什么', pinyin: 'shénme', meaning: 'cái gì' }
        ]
      },
      {
        id: 't13-7',
        direction: 'vi2cn',
        chinese: '我可以坐在这儿吗？',
        pinyin: 'Wǒ kěyǐ zuò zài zhèr ma?',
        vietnamese: 'Tôi có thể ngồi ở đây được không?',
        acceptedAnswers: [
          '我可以坐在这儿吗？',
          '我可以坐这儿吗？',
          '我可以坐在这里吗？',
          '我可以坐这里吗？',
          '我可以在这儿坐吗？',
          '我可以在这里坐吗？',
          '我能坐在这儿吗？',
          '我能坐在这里吗？',
          '我能坐这儿吗？',
          'Wǒ kěyǐ zuò zài zhèr ma?',
          'Wǒ kěyǐ zuò zài zhèlǐ ma?',
          'Wǒ kěyǐ zuò zhèr ma?',
          'Wǒ kěyǐ zài zhèr zuò ma?',
          'wo ke yi zuo zai zher ma',
          'wo ke yi zuo zher ma',
          'wo ke yi zuo zai zhe li ma',
          'wo ke yi zuo zhe li ma',
          'wo ke yi zai zher zuo ma',
          'wo ke yi zai zhe li zuo ma',
          'wo neng zuo zai zher ma'
        ],
        vocab: [
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '可以', pinyin: 'kěyǐ', meaning: 'có thể' },
          { hanzi: '坐', pinyin: 'zuò', meaning: 'ngồi' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, tại' },
          { hanzi: '这儿', pinyin: 'zhèr', meaning: 'đây, chỗ này (hoặc 这里 zhèlǐ)' },
          { hanzi: '吗', pinyin: 'ma', meaning: 'không? được không?' }
        ]
      },
      {
        id: 't13-8',
        direction: 'vi2cn',
        chinese: '我们想点一斤饺子和两杯热水。',
        pinyin: 'Wǒmen xiǎng diǎn yì jīn jiǎozi hé liǎng bēi rèshuǐ.',
        vietnamese: 'Chúng tôi muốn gọi một cân sủi cảo và hai cốc nước nóng.',
        acceptedAnswers: [
          '我们想点一斤饺子和两杯热水。',
          '我们想要一斤饺子和两杯热水。',
          '我们要一斤饺子和两杯热水。',
          '我们点一斤饺子和两杯热水。',
          '我们想点一斤水饺和两杯热水。',
          '我们想要一斤水饺和两杯热水。',
          '我们要一斤水饺和两杯热水。',
          '我们想点一公斤饺子和两杯热水。',
          '我们想要一公斤饺子和两杯热水。',
          '我们要一公斤饺子和两杯热水。',
          'Wǒmen xiǎng diǎn yì jīn jiǎozi hé liǎng bēi rèshuǐ.',
          'Wǒmen yào yì jīn jiǎozi hé liǎng bēi rèshuǐ.',
          'Wǒmen xiǎng yào yì jīn jiǎozi hé liǎng bēi rèshuǐ.',
          'wo men xiang dian yi jin jiao zi he liang bei re shui',
          'wo men xiang yao yi jin jiao zi he liang bei re shui',
          'wo men yao yi jin jiao zi he liang bei re shui',
          'wo men xiang dian yi jin shui jiao he liang bei re shui',
          'wo men yao yi jin shui jiao he liang bei re shui',
          'wo men xiang dian yi gong jin jiao zi he liang bei re shui',
          'wo men yao yi gong jin jiao zi he liang bei re shui'
        ],
        vocab: [
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng tôi' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn' },
          { hanzi: '点', pinyin: 'diǎn', meaning: 'gọi món (hoặc 要 yào)' },
          { hanzi: '一斤', pinyin: 'yì jīn', meaning: 'một cân (0.5kg; hoặc 一公斤 yì gōngjīn 1kg)' },
          { hanzi: '饺子', pinyin: 'jiǎozi', meaning: 'sủi cảo (hoặc 水饺 shuǐjiǎo)' },
          { hanzi: '和', pinyin: 'hé', meaning: 'và' },
          { hanzi: '两杯', pinyin: 'liǎng bēi', meaning: 'hai cốc, hai ly' },
          { hanzi: '热水', pinyin: 'rèshuǐ', meaning: 'nước nóng' }
        ]
      },
      {
        id: 't13-9',
        direction: 'vi2cn',
        chinese: '这本中文书很好看，你可以看一下。',
        pinyin: 'Zhè běn Zhōngwén shū hěn hǎokàn, nǐ kěyǐ kàn yíxià.',
        vietnamese: 'Quyển sách tiếng Trung này rất hay, bạn có thể xem thử một lát.',
        acceptedAnswers: [
          '这本中文书很好看，你可以看一下。',
          '这本汉语书很好看，你可以看一下。',
          '这本中文书很有意思，你可以看一下。',
          '这本汉语书很有意思，你可以看一下。',
          '这本中文书很好，你可以看一下。',
          '这本汉语书很好，你可以看一下。',
          '这本中文书很好看，你可以看一会儿。',
          '这本汉语书很好看，你可以看一会儿。',
          '这本中文书很好看，你可以看看。',
          '这本汉语书很好看，你可以看看。',
          '这本中文书很好看，你可以看一看。',
          'Zhè běn Zhōngwén shū hěn hǎokàn, nǐ kěyǐ kàn yíxià.',
          'Zhè běn Hànyǔ shū hěn hǎokàn, nǐ kěyǐ kàn yíxià.',
          'Zhè běn Zhōngwén shū hěn yǒuyìsi, nǐ kěyǐ kàn yíxià.',
          'zhe ben zhong wen shu hen hao kan ni ke yi kan yi xia',
          'zhe ben han yu shu hen hao kan ni ke yi kan yi xia',
          'zhe ben zhong wen shu hen you yi si ni ke yi kan yi xia',
          'zhe ben han yu shu hen you yi si ni ke yi kan yi xia',
          'zhe ben zhong wen shu hen hao kan ni ke yi kan yi huir',
          'zhe ben zhong wen shu hen hao kan ni ke yi kan kan',
          'zhe ben zhong wen shu hen hao ni ke yi kan yi xia'
        ],
        vocab: [
          { hanzi: '这本', pinyin: 'zhè běn', meaning: 'quyển này, cuốn này' },
          { hanzi: '中文书', pinyin: 'Zhōngwén shū', meaning: 'sách tiếng Trung (hoặc 汉语书 Hànyǔ shū)' },
          { hanzi: '很好看', pinyin: 'hěn hǎokàn', meaning: 'rất hay (hoặc 很有意思 hěn yǒuyìsi)' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '可以', pinyin: 'kěyǐ', meaning: 'có thể' },
          { hanzi: '看一下', pinyin: 'kàn yíxià', meaning: 'xem thử một lát (hoặc 看一会儿 / 看看)' }
        ]
      },
      {
        id: 't13-10',
        direction: 'vi2cn',
        chinese: '今天我还没吃午饭，你给我一个包子吧。',
        pinyin: 'Jīntiān wǒ hái méi chī wǔfàn, nǐ gěi wǒ yí gè bāozi ba.',
        vietnamese: 'Hôm nay tôi vẫn chưa ăn cơm trưa, bạn cho tôi một chiếc bánh bao nhé.',
        acceptedAnswers: [
          '今天我还没吃午饭，你给我一个包子吧。',
          '我今天还没吃午饭，你给我一个包子吧。',
          '今天我还没有吃午饭，你给我一个包子吧。',
          '我今天还没有吃午饭，你给我一个包子吧。',
          '今天我还没吃中午饭，你给我一个包子吧。',
          '我今天还没吃中午饭，你给我一个包子吧。',
          '今天我还没吃午饭，给我一个包子吧。',
          '我今天还没吃午饭，给我一个包子吧。',
          'Jīntiān wǒ hái méi chī wǔfàn, nǐ gěi wǒ yí gè bāozi ba.',
          'Wǒ jīntiān hái méi chī wǔfàn, nǐ gěi wǒ yí gè bāozi ba.',
          'jin tian wo hai mei chi wu fan ni gei wo yi ge bao zi ba',
          'wo jin tian hai mei chi wu fan ni gei wo yi ge bao zi ba',
          'jin tian wo hai mei you chi wu fan ni gei wo yi ge bao zi ba',
          'wo jin tian hai mei you chi wu fan ni gei wo yi ge bao zi ba',
          'jin tian wo hai mei chi zhong wu fan ni gei wo yi ge bao zi ba',
          'jin tian wo hai mei chi wu fan gei wo yi ge bao zi ba'
        ],
        vocab: [
          { hanzi: '今天', pinyin: 'jīntiān', meaning: 'hôm nay' },
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '还没', pinyin: 'hái méi', meaning: 'vẫn chưa' },
          { hanzi: '吃午饭', pinyin: 'chī wǔfàn', meaning: 'ăn cơm trưa' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '给', pinyin: 'gěi', meaning: 'cho' },
          { hanzi: '一个', pinyin: 'yí gè', meaning: 'một chiếc, một cái' },
          { hanzi: '包子', pinyin: 'bāozi', meaning: 'bánh bao' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, nha' }
        ]
      }
    ]
  },
  {
    id: 'b14',
    shortLabel: 'Bài 14',
    titleCn: '我看了一个电影',
    titleVi: 'Bài 14: Hoạt động đã làm (Động từ + 了), Sau khi (...后) & Đừng (不要)',
    descriptionVi: 'Luyện dịch 10 câu (5 Trung ➔ Việt, 5 Việt ➔ Trung) về hành động đã hoàn thành với 了, cụm thời gian ...后 và câu cầu khiến 不要.',
    items: [
      {
        id: 't14-1',
        direction: 'cn2vi',
        chinese: '上火车后，李文看了一本中文书。',
        pinyin: 'Shàng huǒchē hòu, Lǐ Wén kàn le yì běn Zhōngwén shū.',
        vietnamese: 'Sau khi lên tàu hỏa, Lý Văn đã đọc một quyển sách tiếng Trung.',
        acceptedAnswers: [
          'Sau khi lên tàu hỏa, Lý Văn đọc một cuốn sách tiếng Trung.',
          'Sau khi lên xe lửa, Lý Văn đã xem một quyển sách tiếng Trung.',
          'Lên tàu hỏa xong, Lý Văn đã đọc một quyển sách tiếng Trung.',
          'Sau khi lên tàu, Lý Văn đọc một quyển sách tiếng Hán.'
        ],
        keywordGroups: [['len tau', 'len xe lua'], ['ly van'], ['doc', 'xem'], ['sach'], ['trung', 'han']],
        vocab: [
          { hanzi: '上火车', pinyin: 'shàng huǒchē', meaning: 'lên tàu hỏa' },
          { hanzi: '后', pinyin: 'hòu', meaning: 'sau, sau khi' },
          { hanzi: '李文', pinyin: 'Lǐ Wén', meaning: 'Lý Văn (tên riêng)' },
          { hanzi: '看了', pinyin: 'kàn le', meaning: 'đã đọc, đã xem' },
          { hanzi: '一本', pinyin: 'yì běn', meaning: 'một quyển, một cuốn' },
          { hanzi: '中文书', pinyin: 'Zhōngwén shū', meaning: 'sách tiếng Trung' }
        ]
      },
      {
        id: 't14-2',
        direction: 'cn2vi',
        chinese: '昨天中午车开后，有些人在睡觉，有些人看电影了。',
        pinyin: 'Zuótiān zhōngwǔ chē kāi hòu, yǒuxiē rén zài shuìjiào, yǒuxiē rén kàn diànyǐng le.',
        vietnamese: 'Trưa hôm qua sau khi xe chạy, có một số người đang ngủ, có một số người xem phim.',
        acceptedAnswers: [
          'Trưa hôm qua sau khi xe khởi hành, có người đang ngủ, có người đã xem phim.',
          'Trưa qua sau khi tàu chạy, một số người đang ngủ, một số người xem phim rồi.',
          'Sau khi xe chạy vào trưa hôm qua, có những người đang ngủ, có những người xem phim.'
        ],
        keywordGroups: [['trua hom qua', 'trua qua'], ['xe chay', 'tau chay', 'khoi hanh', 'xuat phat'], ['ngu'], ['xem phim']],
        vocab: [
          { hanzi: '昨天中午', pinyin: 'zuótiān zhōngwǔ', meaning: 'trưa hôm qua' },
          { hanzi: '车开后', pinyin: 'chē kāi hòu', meaning: 'sau khi xe/tàu chạy' },
          { hanzi: '有些人', pinyin: 'yǒuxiē rén', meaning: 'có một số người, có người' },
          { hanzi: '在', pinyin: 'zài', meaning: 'đang' },
          { hanzi: '睡觉', pinyin: 'shuìjiào', meaning: 'ngủ' },
          { hanzi: '看电影', pinyin: 'kàn diànyǐng', meaning: 'xem phim' },
          { hanzi: '了', pinyin: 'le', meaning: 'rồi, đã' }
        ]
      },
      {
        id: 't14-3',
        direction: 'cn2vi',
        chinese: '上课了，请大家不要说话，听老师的问题！',
        pinyin: 'Shàngkè le, qǐng dàjiā búyào shuōhuà, tīng lǎoshī de wèntí!',
        vietnamese: 'Vào học rồi, xin mọi người đừng nói chuyện, hãy nghe câu hỏi của thầy cô!',
        acceptedAnswers: [
          'Vào lớp rồi, xin mọi người đừng nói chuyện, nghe câu hỏi của giáo viên!',
          'Đến giờ học rồi, mời mọi người không nói chuyện, lắng nghe câu hỏi của thầy giáo!',
          'Lên lớp rồi, mọi người đừng nói chuyện nữa, nghe câu hỏi của cô giáo!'
        ],
        keywordGroups: [['vao hoc', 'vao lop', 'len lop', 'gio hoc'], ['moi nguoi'], ['dung noi', 'khong noi'], ['nghe'], ['cau hoi'], ['thay', 'co', 'giao vien']],
        vocab: [
          { hanzi: '上课了', pinyin: 'shàngkè le', meaning: 'vào học rồi, vào lớp rồi' },
          { hanzi: '请', pinyin: 'qǐng', meaning: 'xin, mời' },
          { hanzi: '大家', pinyin: 'dàjiā', meaning: 'mọi người' },
          { hanzi: '不要', pinyin: 'búyào', meaning: 'đừng, không được' },
          { hanzi: '说话', pinyin: 'shuōhuà', meaning: 'nói chuyện' },
          { hanzi: '听', pinyin: 'tīng', meaning: 'nghe, lắng nghe' },
          { hanzi: '老师的', pinyin: 'lǎoshī de', meaning: 'của thầy cô, của giáo viên' },
          { hanzi: '问题', pinyin: 'wèntí', meaning: 'câu hỏi, vấn đề' }
        ]
      },
      {
        id: 't14-4',
        direction: 'cn2vi',
        chinese: '他们都是小学生，明年上中学。',
        pinyin: 'Tāmen dōu shì xiǎoxuéshēng, míngnián shàng zhōngxué.',
        vietnamese: 'Họ đều là học sinh tiểu học, năm sau lên trung học.',
        acceptedAnswers: [
          'Bọn họ đều là học sinh tiểu học, sang năm học trung học.',
          'Họ đều là học sinh tiểu học, năm sau học trường trung học.',
          'Các em ấy đều là học sinh cấp một, năm sau lên cấp hai.'
        ],
        keywordGroups: [['ho', 'bon ho', 'cac em'], ['tieu hoc', 'cap 1', 'cap mot'], ['nam sau', 'sang nam'], ['trung hoc', 'cap 2', 'cap hai']],
        vocab: [
          { hanzi: '他们', pinyin: 'tāmen', meaning: 'họ, bọn họ' },
          { hanzi: '都', pinyin: 'dōu', meaning: 'đều' },
          { hanzi: '是', pinyin: 'shì', meaning: 'là' },
          { hanzi: '小学生', pinyin: 'xiǎoxuéshēng', meaning: 'học sinh tiểu học' },
          { hanzi: '明年', pinyin: 'míngnián', meaning: 'năm sau, sang năm' },
          { hanzi: '上', pinyin: 'shàng', meaning: 'lên, đi học (cấp học)' },
          { hanzi: '中学', pinyin: 'zhōngxué', meaning: 'trung học' }
        ]
      },
      {
        id: 't14-5',
        direction: 'cn2vi',
        chinese: '昨天下午陈天中没去电影院，他在家里睡了一个觉。',
        pinyin: 'Zuótiān xiàwǔ Chén Tiānzhōng méi qù diànyǐngyuàn, tā zài jiālǐ shuì le yí gè jiào.',
        vietnamese: 'Chiều hôm qua Trần Thiên Trung không đi rạp chiếu phim, anh ấy ở nhà ngủ một giấc.',
        acceptedAnswers: [
          'Chiều qua Trần Thiên Trung đã không đi rạp chiếu phim, cậu ấy ngủ một giấc ở nhà.',
          'Chiều hôm qua Trần Thiên Trung không tới rạp chiếu phim, anh ấy ở trong nhà ngủ một giấc.',
          'Chiều hôm qua Trần Thiên Trung không đến rạp phim, anh ấy ở nhà đã ngủ một giấc.'
        ],
        keywordGroups: [['chieu hom qua', 'chieu qua'], ['tran thien trung'], ['khong di', 'khong den', 'khong toi'], ['rap chieu phim', 'rap phim'], ['o nha', 'trong nha'], ['ngu']],
        vocab: [
          { hanzi: '昨天下午', pinyin: 'zuótiān xiàwǔ', meaning: 'chiều hôm qua' },
          { hanzi: '陈天中', pinyin: 'Chén Tiānzhōng', meaning: 'Trần Thiên Trung (tên riêng)' },
          { hanzi: '没去', pinyin: 'méi qù', meaning: 'không đi, đã không đi' },
          { hanzi: '电影院', pinyin: 'diànyǐngyuàn', meaning: 'rạp chiếu phim' },
          { hanzi: '他', pinyin: 'tā', meaning: 'anh ấy, cậu ấy' },
          { hanzi: '在家里', pinyin: 'zài jiālǐ', meaning: 'ở nhà, ở trong nhà' },
          { hanzi: '睡了一个觉', pinyin: 'shuì le yí gè jiào', meaning: 'ngủ một giấc' }
        ]
      },
      {
        id: 't14-6',
        direction: 'vi2cn',
        chinese: '你们都会写哪些汉字了？',
        pinyin: 'Nǐmen dōu huì xiě nǎxiē Hànzì le?',
        vietnamese: 'Các bạn đều đã biết viết những chữ Hán nào rồi?',
        acceptedAnswers: [
          '你们都会写哪些汉字了？',
          '你们都已经会写哪些汉字了？',
          '你们都会写什么汉字了？',
          '你们都已经会写什么汉字了？',
          '你们都会写哪几个汉字了？',
          '你们会写哪些汉字了？',
          'Nǐmen dōu huì xiě nǎxiē Hànzì le?',
          'Nǐmen dōu yǐjīng huì xiě nǎxiē Hànzì le?',
          'Nǐmen dōu huì xiě shénme Hànzì le?',
          'ni men dou hui xie na xie han zi le',
          'ni men dou yi jing hui xie na xie han zi le',
          'ni men dou hui xie shen me han zi le',
          'ni men hui xie na xie han zi le'
        ],
        vocab: [
          { hanzi: '你们', pinyin: 'nǐmen', meaning: 'các bạn' },
          { hanzi: '都', pinyin: 'dōu', meaning: 'đều' },
          { hanzi: '会', pinyin: 'huì', meaning: 'biết (kỹ năng đã học)' },
          { hanzi: '写', pinyin: 'xiě', meaning: 'viết' },
          { hanzi: '哪些', pinyin: 'nǎxiē', meaning: 'những... nào' },
          { hanzi: '汉字', pinyin: 'Hànzì', meaning: 'chữ Hán' },
          { hanzi: '了', pinyin: 'le', meaning: 'rồi' }
        ]
      },
      {
        id: 't14-7',
        direction: 'vi2cn',
        chinese: '我昨天买了两个杯子和一些水果。',
        pinyin: 'Wǒ zuótiān mǎi le liǎng gè bēizi hé yìxiē shuǐguǒ.',
        vietnamese: 'Hôm qua tôi đã mua hai chiếc cốc và một ít hoa quả.',
        acceptedAnswers: [
          '我昨天买了两个杯子和一些水果。',
          '昨天我买了两个杯子和一些水果。',
          '我昨天买了两个杯子和些水果。',
          '昨天我买了两个杯子和些水果。',
          '我昨天买了两个杯子和一点儿水果。',
          '昨天我买了两个杯子和一点儿水果。',
          'Wǒ zuótiān mǎi le liǎng gè bēizi hé yìxiē shuǐguǒ.',
          'Zuótiān wǒ mǎi le liǎng gè bēizi hé yìxiē shuǐguǒ.',
          'wo zuo tian mai le liang ge bei zi he yi xie shui guo',
          'zuo tian wo mai le liang ge bei zi he yi xie shui guo',
          'wo zuo tian mai le liang ge bei zi he xie shui guo',
          'zuo tian wo mai le liang ge bei zi he xie shui guo',
          'wo zuo tian mai le liang ge bei zi he yi dianr shui guo'
        ],
        vocab: [
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '昨天', pinyin: 'zuótiān', meaning: 'hôm qua' },
          { hanzi: '买了', pinyin: 'mǎi le', meaning: 'đã mua' },
          { hanzi: '两个', pinyin: 'liǎng gè', meaning: 'hai chiếc, hai cái' },
          { hanzi: '杯子', pinyin: 'bēizi', meaning: 'cốc, ly' },
          { hanzi: '和', pinyin: 'hé', meaning: 'và' },
          { hanzi: '一些', pinyin: 'yìxiē', meaning: 'một ít, một vài' },
          { hanzi: '水果', pinyin: 'shuǐguǒ', meaning: 'hoa quả, trái cây' }
        ]
      },
      {
        id: 't14-8',
        direction: 'vi2cn',
        chinese: '下火车后，我们进超市买了一些东西。',
        pinyin: 'Xià huǒchē hòu, wǒmen jìn chāoshì mǎi le yìxiē dōngxi.',
        vietnamese: 'Sau khi xuống tàu hỏa, chúng tôi đi vào siêu thị mua một ít đồ.',
        acceptedAnswers: [
          '下火车后，我们进超市买了一些东西。',
          '下火车后，我们去超市买了一些东西。',
          '下火车以后，我们进超市买了一些东西。',
          '下火车以后，我们去超市买了一些东西。',
          '下火车后，我们进超市买一些东西。',
          '下火车后，我们去超市买一些东西。',
          '下火车后，我们进超市买些东西。',
          '下火车后，我们去超市买些东西。',
          '下火车后，我们走进超市买了一些东西。',
          'Xià huǒchē hòu, wǒmen jìn chāoshì mǎi le yìxiē dōngxi.',
          'Xià huǒchē hòu, wǒmen qù chāoshì mǎi le yìxiē dōngxi.',
          'Xià huǒchē yǐhòu, wǒmen jìn chāoshì mǎi le yìxiē dōngxi.',
          'xia huo che hou wo men jin chao shi mai le yi xie dong xi',
          'xia huo che hou wo men qu chao shi mai le yi xie dong xi',
          'xia huo che yi hou wo men jin chao shi mai le yi xie dong xi',
          'xia huo che yi hou wo men qu chao shi mai le yi xie dong xi',
          'xia huo che hou wo men jin chao shi mai yi xie dong xi',
          'xia huo che hou wo men qu chao shi mai yi xie dong xi',
          'xia huo che hou wo men jin chao shi mai xie dong xi'
        ],
        vocab: [
          { hanzi: '下火车', pinyin: 'xià huǒchē', meaning: 'xuống tàu hỏa' },
          { hanzi: '后', pinyin: 'hòu', meaning: 'sau khi (hoặc 以后 yǐhòu)' },
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng tôi' },
          { hanzi: '进', pinyin: 'jìn', meaning: 'vào, đi vào (hoặc 去 qù)' },
          { hanzi: '超市', pinyin: 'chāoshì', meaning: 'siêu thị' },
          { hanzi: '买了', pinyin: 'mǎi le', meaning: 'đã mua' },
          { hanzi: '一些', pinyin: 'yìxiē', meaning: 'một ít' },
          { hanzi: '东西', pinyin: 'dōngxi', meaning: 'đồ, đồ đạc' }
        ]
      },
      {
        id: 't14-9',
        direction: 'vi2cn',
        chinese: '上课了，请大家不要看手机！',
        pinyin: 'Shàngkè le, qǐng dàjiā búyào kàn shǒujī!',
        vietnamese: 'Vào học rồi, xin mọi người đừng xem điện thoại!',
        acceptedAnswers: [
          '上课了，请大家不要看手机！',
          '上课了，请大家别看手机！',
          '上课了，大家不要看手机！',
          '上课了，大家别看手机！',
          '上课了，请大家不要玩手机！',
          '上课了，请大家别玩手机！',
          'Shàngkè le, qǐng dàjiā búyào kàn shǒujī!',
          'Shàngkè le, qǐng dàjiā bié kàn shǒujī!',
          'shang ke le qing da jia bu yao kan shou ji',
          'shang ke le qing da jia bie kan shou ji',
          'shang ke le da jia bu yao kan shou ji',
          'shang ke le qing da jia bu yao wan shou ji'
        ],
        vocab: [
          { hanzi: '上课了', pinyin: 'shàngkè le', meaning: 'vào học rồi' },
          { hanzi: '请', pinyin: 'qǐng', meaning: 'xin, mời' },
          { hanzi: '大家', pinyin: 'dàjiā', meaning: 'mọi người' },
          { hanzi: '不要', pinyin: 'búyào', meaning: 'đừng (hoặc 别 bié)' },
          { hanzi: '看', pinyin: 'kàn', meaning: 'xem' },
          { hanzi: '手机', pinyin: 'shǒujī', meaning: 'điện thoại' }
        ]
      },
      {
        id: 't14-10',
        direction: 'vi2cn',
        chinese: '昨天中午你们在饭店看见王老师了吗？',
        pinyin: 'Zuótiān zhōngwǔ nǐmen zài fàndiàn kànjiàn Wáng lǎoshī le ma?',
        vietnamese: 'Trưa hôm qua các bạn có nhìn thấy thầy Vương ở nhà hàng không?',
        acceptedAnswers: [
          '昨天中午你们在饭店看见王老师了吗？',
          '你们昨天中午在饭店看见王老师了吗？',
          '昨天中午你们在饭馆看见王老师了吗？',
          '昨天中午你们在餐厅看见王老师了吗？',
          '昨天中午你们在饭店看到王老师了吗？',
          '昨天中午你们在饭馆看到王老师了吗？',
          '昨天中午你们在餐厅看到王老师了吗？',
          '昨天中午你们在饭店看见王老师没有？',
          '昨天中午你们在饭店见王老师了吗？',
          'Zuótiān zhōngwǔ nǐmen zài fàndiàn kànjiàn Wáng lǎoshī le ma?',
          'Nǐmen zuótiān zhōngwǔ zài fàndiàn kànjiàn Wáng lǎoshī le ma?',
          'Zuótiān zhōngwǔ nǐmen zài fànguǎn kànjiàn Wáng lǎoshī le ma?',
          'Zuótiān zhōngwǔ nǐmen zài cāntīng kànjiàn Wáng lǎoshī le ma?',
          'zuo tian zhong wu ni men zai fan dian kan jian wang lao shi le ma',
          'ni men zuo tian zhong wu zai fan dian kan jian wang lao shi le ma',
          'zuo tian zhong wu ni men zai fan guan kan jian wang lao shi le ma',
          'zuo tian zhong wu ni men zai can ting kan jian wang lao shi le ma',
          'zuo tian zhong wu ni men zai fan dian kan dao wang lao shi le ma'
        ],
        vocab: [
          { hanzi: '昨天中午', pinyin: 'zuótiān zhōngwǔ', meaning: 'trưa hôm qua' },
          { hanzi: '你们', pinyin: 'nǐmen', meaning: 'các bạn' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, tại' },
          { hanzi: '饭店', pinyin: 'fàndiàn', meaning: 'nhà hàng (hoặc 饭馆 fànguǎn / 餐厅 cāntīng)' },
          { hanzi: '看见', pinyin: 'kànjiàn', meaning: 'nhìn thấy (hoặc 看到 kàndào)' },
          { hanzi: '王老师', pinyin: 'Wáng lǎoshī', meaning: 'thầy Vương' },
          { hanzi: '了吗', pinyin: 'le ma', meaning: 'đã... chưa/không?' }
        ]
      }
    ]
  },
  {
    id: 'b15',
    shortLabel: 'Bài 15',
    titleCn: '首都机场见!',
    titleVi: 'Bài 15: Du lịch, Sân bay, Đón tiễn & Ẩm thực Trung Hoa',
    descriptionVi: 'Luyện dịch 10 câu (5 Trung ➔ Việt, 5 Việt ➔ Trung) về du lịch (Bắc Kinh, Tây An), phương tiện bay, đón ở sân bay và món ăn.',
    items: [
      {
        id: 't15-1',
        direction: 'cn2vi',
        chinese: '李文爱吃中国菜，也喜欢做中国菜。',
        pinyin: 'Lǐ Wén ài chī Zhōngguó cài, yě xǐhuan zuò Zhōngguó cài.',
        vietnamese: 'Lý Văn thích ăn món Trung Quốc, cũng thích nấu món Trung Quốc.',
        acceptedAnswers: [
          'Lý Văn yêu thích ăn món ăn Trung Quốc, cũng thích làm món ăn Trung Quốc.',
          'Lý Văn thích ăn đồ ăn Trung Quốc và cũng thích nấu đồ ăn Trung Quốc.',
          'Lý Văn rất thích ăn món Trung Quốc, cũng rất thích nấu món Trung Quốc.'
        ],
        keywordGroups: [['ly van'], ['thich', 'yeu thich'], ['an'], ['trung quoc'], ['nau', 'lam']],
        vocab: [
          { hanzi: '李文', pinyin: 'Lǐ Wén', meaning: 'Lý Văn (tên riêng)' },
          { hanzi: '爱', pinyin: 'ài', meaning: 'thích, yêu thích' },
          { hanzi: '吃', pinyin: 'chī', meaning: 'ăn' },
          { hanzi: '中国菜', pinyin: 'Zhōngguó cài', meaning: 'món ăn Trung Quốc' },
          { hanzi: '也', pinyin: 'yě', meaning: 'cũng' },
          { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'thích' },
          { hanzi: '做', pinyin: 'zuò', meaning: 'nấu, làm' }
        ]
      },
      {
        id: 't15-2',
        direction: 'cn2vi',
        chinese: '前几年白家月去了西安，今年她想去北京玩儿。',
        pinyin: "Qián jǐ nián Bái Jiāyuè qù le Xī'ān, jīnnián tā xiǎng qù Běijīng wánr.",
        vietnamese: 'Mấy năm trước Bạch Gia Nguyệt đã đi Tây An, năm nay cô ấy muốn đi Bắc Kinh chơi.',
        acceptedAnswers: [
          'Vài năm trước Bạch Gia Nguyệt đi Tây An rồi, năm nay cô ấy muốn đến Bắc Kinh chơi.',
          'Mấy năm trước Bạch Gia Nguyệt đã tới Tây An, năm nay chị ấy muốn đi chơi Bắc Kinh.',
          'Trước đây vài năm Bạch Gia Nguyệt đã đi Tây An, năm nay cô ấy muốn đi Bắc Kinh du lịch.'
        ],
        keywordGroups: [['may nam truoc', 'vai nam truoc', 'truoc'], ['bach gia nguyet'], ['tay an'], ['nam nay'], ['muon'], ['bac kinh'], ['choi', 'du lich']],
        vocab: [
          { hanzi: '前几年', pinyin: 'qián jǐ nián', meaning: 'mấy năm trước, vài năm trước' },
          { hanzi: '白家月', pinyin: 'Bái Jiāyuè', meaning: 'Bạch Gia Nguyệt (tên riêng)' },
          { hanzi: '去了', pinyin: 'qù le', meaning: 'đã đi' },
          { hanzi: '西安', pinyin: "Xī'ān", meaning: 'Tây An (thành phố Trung Quốc)' },
          { hanzi: '今年', pinyin: 'jīnnián', meaning: 'năm nay' },
          { hanzi: '她', pinyin: 'tā', meaning: 'cô ấy' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '北京', pinyin: 'Běijīng', meaning: 'Bắc Kinh' },
          { hanzi: '玩儿', pinyin: 'wánr', meaning: 'chơi, đi chơi' }
        ]
      },
      {
        id: 't15-3',
        direction: 'cn2vi',
        chinese: '王老师的家人都在北京，你们可以住她家。',
        pinyin: 'Wáng lǎoshī de jiārén dōu zài Běijīng, nǐmen kěyǐ zhù tā jiā.',
        vietnamese: 'Người nhà của cô Vương đều ở Bắc Kinh, các bạn có thể ở nhà cô ấy.',
        acceptedAnswers: [
          'Gia đình cô Vương đều ở Bắc Kinh, các bạn có thể ở lại nhà cô ấy.',
          'Người thân của cô giáo Vương đều ở Bắc Kinh, mọi người có thể ở nhà cô ấy.',
          'Gia đình của cô Vương đều sống ở Bắc Kinh, các cậu có thể ở tại nhà cô ấy.'
        ],
        keywordGroups: [['vuong'], ['nguoi nha', 'gia dinh', 'nguoi than'], ['bac kinh'], ['co the'], ['o', 'song'], ['nha']],
        vocab: [
          { hanzi: '王老师', pinyin: 'Wáng lǎoshī', meaning: 'cô Vương, giáo viên Vương' },
          { hanzi: '的', pinyin: 'de', meaning: 'của' },
          { hanzi: '家人', pinyin: 'jiārén', meaning: 'người nhà, gia đình' },
          { hanzi: '都', pinyin: 'dōu', meaning: 'đều' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở' },
          { hanzi: '北京', pinyin: 'Běijīng', meaning: 'Bắc Kinh' },
          { hanzi: '你们', pinyin: 'nǐmen', meaning: 'các bạn' },
          { hanzi: '可以', pinyin: 'kěyǐ', meaning: 'có thể' },
          { hanzi: '住', pinyin: 'zhù', meaning: 'ở, sống, lưu trú' },
          { hanzi: '她家', pinyin: 'tā jiā', meaning: 'nhà cô ấy' }
        ]
      },
      {
        id: 't15-4',
        direction: 'cn2vi',
        chinese: '坐飞机去北京要几个小时？',
        pinyin: 'Zuò fēijī qù Běijīng yào jǐ gè xiǎoshí?',
        vietnamese: 'Đi máy bay đến Bắc Kinh mất mấy tiếng đồng hồ?',
        acceptedAnswers: [
          'Ngồi máy bay đi Bắc Kinh cần mấy tiếng?',
          'Đi máy bay tới Bắc Kinh mất mấy giờ đồng hồ?',
          'Đi máy bay sang Bắc Kinh hết bao nhiêu tiếng?',
          'Bay đi Bắc Kinh cần mấy tiếng?'
        ],
        keywordGroups: [['may bay', 'bay'], ['bac kinh'], ['may', 'bao nhieu'], ['tieng', 'gio']],
        vocab: [
          { hanzi: '坐飞机', pinyin: 'zuò fēijī', meaning: 'đi máy bay, ngồi máy bay' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi, đến' },
          { hanzi: '北京', pinyin: 'Běijīng', meaning: 'Bắc Kinh' },
          { hanzi: '要', pinyin: 'yào', meaning: 'cần, mất (thời gian)' },
          { hanzi: '几个', pinyin: 'jǐ gè', meaning: 'mấy, bao nhiêu' },
          { hanzi: '小时', pinyin: 'xiǎoshí', meaning: 'tiếng, giờ đồng hồ' }
        ]
      },
      {
        id: 't15-5',
        direction: 'cn2vi',
        chinese: '我们星期日早上八点到首都机场，早不早？',
        pinyin: 'Wǒmen xīngqīrì zǎoshang bā diǎn dào Shǒudū Jīchǎng, zǎo bu zǎo?',
        vietnamese: 'Chúng ta 8 giờ sáng Chủ nhật đến Sân bay Thủ đô, có sớm không?',
        acceptedAnswers: [
          'Sáng Chủ nhật lúc 8 giờ chúng tôi tới Sân bay Thủ đô, có sớm không?',
          'Chủ nhật 8 giờ sáng chúng ta đến Sân bay Thủ đô, sớm hay không sớm?',
          '8 giờ sáng Chủ nhật chúng mình tới Sân bay Thủ đô, có sớm quá không?'
        ],
        keywordGroups: [['chu nhat'], ['sang'], ['8', 'tam'], ['san bay thu do', 'san bay'], ['som']],
        vocab: [
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng ta, chúng tôi' },
          { hanzi: '星期日', pinyin: 'xīngqīrì', meaning: 'Chủ nhật' },
          { hanzi: '早上', pinyin: 'zǎoshang', meaning: 'buổi sáng' },
          { hanzi: '八点', pinyin: 'bā diǎn', meaning: '8 giờ' },
          { hanzi: '到', pinyin: 'dào', meaning: 'đến, tới' },
          { hanzi: '首都机场', pinyin: 'Shǒudū Jīchǎng', meaning: 'Sân bay Thủ đô (Bắc Kinh)' },
          { hanzi: '早不早', pinyin: 'zǎo bu zǎo', meaning: 'có sớm không?, sớm hay không?' }
        ]
      },
      {
        id: 't15-6',
        direction: 'vi2cn',
        chinese: '这些菜都很好吃，还很好看。',
        pinyin: 'Zhèxiē cài dōu hěn hǎochī, hái hěn hǎokàn.',
        vietnamese: 'Những món ăn này đều rất ngon, lại còn rất đẹp mắt nữa.',
        acceptedAnswers: [
          '这些菜都很好吃，还很好看。',
          '这些菜都很好吃，也很好看。',
          '这些菜都很好吃，还很漂亮。',
          '这些菜都很好吃，也很漂亮。',
          '这些菜都很好吃，而且还很好看。',
          '这些菜都很好吃，而且还很漂亮。',
          '这些菜都很好吃，而且也很漂亮。',
          '这些菜都很好吃，还非常好看。',
          '这些菜都很好吃，还非常漂亮。',
          'Zhèxiē cài dōu hěn hǎochī, hái hěn hǎokàn.',
          'Zhèxiē cài dōu hěn hǎochī, yě hěn hǎokàn.',
          'Zhèxiē cài dōu hěn hǎochī, hái hěn piàoliang.',
          'Zhèxiē cài dōu hěn hǎochī, yě hěn piàoliang.',
          'zhe xie cai dou hen hao chi hai hen hao kan',
          'zhe xie cai dou hen hao chi ye hen hao kan',
          'zhe xie cai dou hen hao chi hai hen piao liang',
          'zhe xie cai dou hen hao chi ye hen piao liang'
        ],
        vocab: [
          { hanzi: '这些', pinyin: 'zhèxiē', meaning: 'những... này' },
          { hanzi: '菜', pinyin: 'cài', meaning: 'món ăn' },
          { hanzi: '都', pinyin: 'dōu', meaning: 'đều' },
          { hanzi: '很好吃', pinyin: 'hěn hǎochī', meaning: 'rất ngon' },
          { hanzi: '还', pinyin: 'hái', meaning: 'lại còn, còn (hoặc 也 yě)' },
          { hanzi: '很好看', pinyin: 'hěn hǎokàn', meaning: 'rất đẹp mắt (hoặc 很漂亮 hěn piàoliang)' }
        ]
      },
      {
        id: 't15-7',
        direction: 'vi2cn',
        chinese: '去年我朋友去了西安，今年我想去北京。',
        pinyin: "Qùnián wǒ péngyou qù le Xī'ān, jīnnián wǒ xiǎng qù Běijīng.",
        vietnamese: 'Năm ngoái bạn tôi đã đi Tây An rồi, năm nay tôi muốn đi Bắc Kinh.',
        acceptedAnswers: [
          '去年我朋友去了西安，今年我想去北京。',
          '去年我的朋友去了西安，今年我想去北京。',
          '去年我朋友去西安了，今年我想去北京。',
          '去年我的朋友去西安了，今年我想去北京。',
          '我朋友去年去了西安，今年我想去北京。',
          '我的朋友去年去了西安，今年我想去北京。',
          '去年我朋友去了西安，我今年想去北京。',
          "Qùnián wǒ péngyou qù le Xī'ān, jīnnián wǒ xiǎng qù Běijīng.",
          "Qùnián wǒ de péngyou qù le Xī'ān, jīnnián wǒ xiǎng qù Běijīng.",
          "Qùnián wǒ péngyou qù Xī'ān le, jīnnián wǒ xiǎng qù Běijīng.",
          'qu nian wo peng you qu le xi an jin nian wo xiang qu bei jing',
          'qu nian wo de peng you qu le xi an jin nian wo xiang qu bei jing',
          'qu nian wo peng you qu xi an le jin nian wo xiang qu bei jing',
          'wo peng you qu nian qu le xi an jin nian wo xiang qu bei jing'
        ],
        vocab: [
          { hanzi: '去年', pinyin: 'qùnián', meaning: 'năm ngoái' },
          { hanzi: '我朋友', pinyin: 'wǒ péngyou', meaning: 'bạn tôi' },
          { hanzi: '去了', pinyin: 'qù le', meaning: 'đã đi' },
          { hanzi: '西安', pinyin: "Xī'ān", meaning: 'Tây An' },
          { hanzi: '今年', pinyin: 'jīnnián', meaning: 'năm nay' },
          { hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' },
          { hanzi: '想', pinyin: 'xiǎng', meaning: 'muốn' },
          { hanzi: '去', pinyin: 'qù', meaning: 'đi' },
          { hanzi: '北京', pinyin: 'Běijīng', meaning: 'Bắc Kinh' }
        ]
      },
      {
        id: 't15-8',
        direction: 'vi2cn',
        chinese: '星期日我姐姐有时间，她可以去机场接你。',
        pinyin: 'Xīngqīrì wǒ jiějie yǒu shíjiān, tā kěyǐ qù jīchǎng jiē nǐ.',
        vietnamese: 'Chủ nhật chị gái tôi có thời gian, chị ấy có thể ra sân bay đón bạn.',
        acceptedAnswers: [
          '星期日我姐姐有时间，她可以去机场接你。',
          '星期天我姐姐有时间，她可以去机场接你。',
          '周日我姐姐有时间，她可以去机场接你。',
          '我姐姐星期日有时间，她可以去机场接你。',
          '我姐姐星期天有时间，她可以去机场接你。',
          '星期日我的姐姐有时间，她可以去机场接你。',
          '星期天我的姐姐有时间，她可以去机场接你。',
          '星期日我姐姐有空，她可以去机场接你。',
          '星期天我姐姐有空，她可以去机场接你。',
          '星期日我姐姐有时间，她能去机场接你。',
          '星期天我姐姐有时间，她能去机场接你。',
          'Xīngqīrì wǒ jiějie yǒu shíjiān, tā kěyǐ qù jīchǎng jiē nǐ.',
          'Xīngqītiān wǒ jiějie yǒu shíjiān, tā kěyǐ qù jīchǎng jiē nǐ.',
          'xing qi ri wo jie jie you shi jian ta ke yi qu ji chang jie ni',
          'xing qi tian wo jie jie you shi jian ta ke yi qu ji chang jie ni',
          'zhou ri wo jie jie you shi jian ta ke yi qu ji chang jie ni',
          'wo jie jie xing qi ri you shi jian ta ke yi qu ji chang jie ni',
          'wo jie jie xing qi tian you shi jian ta ke yi qu ji chang jie ni',
          'xing qi ri wo jie jie you kong ta ke yi qu ji chang jie ni',
          'xing qi tian wo jie jie you kong ta ke yi qu ji chang jie ni'
        ],
        vocab: [
          { hanzi: '星期日', pinyin: 'xīngqīrì', meaning: 'Chủ nhật (hoặc 星期天 xīngqītiān)' },
          { hanzi: '我姐姐', pinyin: 'wǒ jiějie', meaning: 'chị gái tôi' },
          { hanzi: '有时间', pinyin: 'yǒu shíjiān', meaning: 'có thời gian (hoặc 有空 yǒukòng)' },
          { hanzi: '她', pinyin: 'tā', meaning: 'chị ấy' },
          { hanzi: '可以', pinyin: 'kěyǐ', meaning: 'có thể' },
          { hanzi: '去机场', pinyin: 'qù jīchǎng', meaning: 'ra sân bay, đi sân bay' },
          { hanzi: '接你', pinyin: 'jiē nǐ', meaning: 'đón bạn' }
        ]
      },
      {
        id: 't15-9',
        direction: 'vi2cn',
        chinese: '这两个菜，你喜欢吃哪个？',
        pinyin: 'Zhè liǎng gè cài, nǐ xǐhuan chī nǎge?',
        vietnamese: 'Trong hai món này, bạn thích ăn món nào?',
        acceptedAnswers: [
          '这两个菜，你喜欢吃哪个？',
          '这两个菜中，你喜欢吃哪个？',
          '这两个菜里，你喜欢吃哪个？',
          '这两个菜，你爱吃哪个？',
          '这两个菜，你喜欢吃哪一个？',
          '这两个菜中，你喜欢吃哪一个？',
          '这两道菜，你喜欢吃哪道？',
          '这两道菜，你喜欢吃哪个？',
          '这两个菜，你喜欢吃哪个菜？',
          'Zhè liǎng gè cài, nǐ xǐhuan chī nǎge?',
          'Zhè liǎng gè cài zhōng, nǐ xǐhuan chī nǎge?',
          'Zhè liǎng gè cài lǐ, nǐ xǐhuan chī nǎge?',
          'Zhè liǎng gè cài, nǐ ài chī nǎge?',
          'zhe liang ge cai ni xi huan chi na ge',
          'zhe liang ge cai zhong ni xi huan chi na ge',
          'zhe liang ge cai li ni xi huan chi na ge',
          'zhe liang ge cai ni ai chi na ge',
          'zhe liang ge cai ni xi huan chi na yi ge',
          'zhe liang dao cai ni xi huan chi na dao'
        ],
        vocab: [
          { hanzi: '这两个菜', pinyin: 'zhè liǎng gè cài', meaning: 'hai món ăn này (hoặc 这两道菜 zhè liǎng dào cài)' },
          { hanzi: '你', pinyin: 'nǐ', meaning: 'bạn' },
          { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'thích (hoặc 爱 ài)' },
          { hanzi: '吃', pinyin: 'chī', meaning: 'ăn' },
          { hanzi: '哪个', pinyin: 'nǎge', meaning: 'món nào, cái nào' }
        ]
      },
      {
        id: 't15-10',
        direction: 'vi2cn',
        chinese: '那我们早上九点在首都机场见吧！',
        pinyin: 'Nà wǒmen zǎoshang jiǔ diǎn zài Shǒudū Jīchǎng jiàn ba!',
        vietnamese: 'Vậy chúng ta gặp nhau ở Sân bay Thủ đô lúc 9 giờ sáng nhé!',
        acceptedAnswers: [
          '那我们早上九点在首都机场见吧！',
          '那我们上午九点在首都机场见吧！',
          '那么我们早上九点在首都机场见吧！',
          '那么我们上午九点在首都机场见吧！',
          '那我们早上九点在首都机场见面吧！',
          '那我们上午九点在首都机场见面吧！',
          '那我们早上9点在首都机场见吧！',
          '那我们上午9点在首都机场见吧！',
          '那早上九点我们在首都机场见吧！',
          'Nà wǒmen zǎoshang jiǔ diǎn zài Shǒudū Jīchǎng jiàn ba!',
          'Nà wǒmen shàngwǔ jiǔ diǎn zài Shǒudū Jīchǎng jiàn ba!',
          'na wo men zao shang jiu dian zai shou du ji chang jian ba',
          'na wo men shang wu jiu dian zai shou du ji chang jian ba',
          'na me wo men zao shang jiu dian zai shou du ji chang jian ba',
          'na wo men zao shang jiu dian zai shou du ji chang jian mian ba',
          'na wo men shang wu jiu dian zai shou du ji chang jian mian ba'
        ],
        vocab: [
          { hanzi: '那', pinyin: 'nà', meaning: 'vậy, thế thì (hoặc 那么 nàme)' },
          { hanzi: '我们', pinyin: 'wǒmen', meaning: 'chúng ta' },
          { hanzi: '早上', pinyin: 'zǎoshang', meaning: 'buổi sáng (hoặc 上午 shàngwǔ)' },
          { hanzi: '九点', pinyin: 'jiǔ diǎn', meaning: '9 giờ' },
          { hanzi: '在', pinyin: 'zài', meaning: 'ở, tại' },
          { hanzi: '首都机场', pinyin: 'Shǒudū Jīchǎng', meaning: 'Sân bay Thủ đô' },
          { hanzi: '见', pinyin: 'jiàn', meaning: 'gặp nhau (hoặc 见面 jiànmiàn)' },
          { hanzi: '吧', pinyin: 'ba', meaning: 'nhé, nha' }
        ]
      }
    ]
  }
];

function stripVietnameseTones(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[.,!?;:'"“”‘’()（）\-—–…·、，。！？：；]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeHanzi(str) {
  return String(str || '')
    .replace(/[^\u4e00-\u9fa50-9]/g, '')
    .trim();
}

function normalizePinyin(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/g, 'u')
    .replace(/v/g, 'u')
    .replace(/[^a-z0-9]/g, '');
}

/**
 * Evaluate a learner's typed translation fairly for both CN -> VI and VI -> CN.
 * Returns { isCorrect: boolean, feedbackVi: string }
 */
export function evaluateTranslationAnswer(item, rawInput) {
  const input = String(rawInput || '').trim();
  if (!input) {
    return {
      isCorrect: false,
      feedbackVi: 'Bạn hãy nhập bản dịch của mình vào ô trống trước khi bấm kiểm tra nhé!'
    };
  }

  if (item.direction === 'vi2cn') {
    const inputHanzi = normalizeHanzi(input);
    const inputPinyin = normalizePinyin(input);
    const allTargets = [item.chinese, item.pinyin, ...(item.acceptedAnswers || [])];

    // 1. Exact or near-exact Hanzi match (allows optional 的 / punctuation / minor particle differences)
    if (inputHanzi.length >= 2) {
      for (const t of allTargets) {
        const targetHanzi = normalizeHanzi(t);
        if (!targetHanzi) continue;
        if (inputHanzi === targetHanzi) {
          return {
            isCorrect: true,
            feedbackVi: 'Chính xác tuyệt đối! Bạn dịch sang tiếng Trung rất chuẩn xác!'
          };
        }
        // Check character overlap ratio >= 85%
        const shorter = Math.min(inputHanzi.length, targetHanzi.length);
        const longer = Math.max(inputHanzi.length, targetHanzi.length);
        let overlap = 0;
        const pool = targetHanzi.split('');
        for (const ch of inputHanzi) {
          const idx = pool.indexOf(ch);
          if (idx >= 0) {
            overlap++;
            pool.splice(idx, 1);
          }
        }
        if (longer > 0 && overlap / longer >= 0.85 && shorter >= targetHanzi.length - 1) {
          return {
            isCorrect: true,
            feedbackVi: 'Rất tốt! Câu tiếng Trung của bạn đã truyền đạt đúng ý — hãy đối chiếu thêm với đáp án gợi ý bên dưới nhé!'
          };
        }
      }
    }

    // 2. Pinyin match (if learner typed Pinyin with or without tones)
    if (inputPinyin.length >= 4) {
      for (const t of allTargets) {
        const targetPy = normalizePinyin(t);
        if (targetPy && inputPinyin === targetPy) {
          return {
            isCorrect: true,
            feedbackVi: 'Chuẩn Pinyin rồi! Bạn xem thêm mặt chữ Hán và bảng từ vựng bên dưới để nhớ sâu hơn nhé!'
          };
        }
      }
    }

    return {
      isCorrect: false,
      feedbackVi: 'Chưa chính xác lắm rồi! Hãy xem đáp án gợi ý (chữ Hán + Pinyin) và học các từ vựng bên dưới rồi thử lại nhé.'
    };
  }

  // Direction: cn2vi (Vietnamese translation)
  const normInput = stripVietnameseTones(input);
  const candidateStrings = [item.vietnamese, ...(item.acceptedAnswers || [])].map(stripVietnameseTones);

  if (candidateStrings.includes(normInput)) {
    return {
      isCorrect: true,
      feedbackVi: 'Tuyệt vời! Bản dịch tiếng Việt của bạn rất tự nhiên và chính xác!'
    };
  }

  // Flexible keyword-group check so natural Vietnamese synonyms are graded fairly
  const groups = item.keywordGroups || [];
  if (groups.length > 0) {
    let matchedGroups = 0;
    for (const group of groups) {
      if (group.some((kw) => normInput.includes(stripVietnameseTones(kw)))) {
        matchedGroups++;
      }
    }
    const ratio = matchedGroups / groups.length;
    if (ratio >= 0.75 && normInput.length >= 6) {
      return {
        isCorrect: true,
        feedbackVi: 'Đúng ý rồi! Bạn đã dịch nắm đúng các từ khóa chính — xem thêm bản dịch mẫu mượt mà bên dưới nhé!'
      };
    }
  }

  // Word overlap fallback against reference Vietnamese answers
  const inputWords = new Set(normInput.split(' ').filter((w) => w.length >= 2));
  for (const cand of candidateStrings) {
    const targetWords = cand.split(' ').filter((w) => w.length >= 2);
    if (targetWords.length === 0) continue;
    const hit = targetWords.filter((w) => inputWords.has(w)).length;
    if (hit / targetWords.length >= 0.72) {
      return {
        isCorrect: true,
        feedbackVi: 'Chuẩn xác! Bản dịch của bạn rất sát nghĩa với câu gốc!'
      };
    }
  }

  return {
    isCorrect: false,
    feedbackVi: 'Bản dịch chưa khớp ý chính rồi. Bạn hãy xem đáp án gợi ý và học từng từ vựng ở bên dưới nhé!'
  };
}
