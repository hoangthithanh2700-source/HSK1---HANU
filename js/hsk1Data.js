const PALACE_ASSETS = {
  windowMagnolia: "/assets/aistudio/IMG_2498_2_c0b659c9.JPG",
  pinkWallMagnolia: "/assets/aistudio/IMG_2499_2_b8d0c855.JPG",
  vermilionSpring: "/assets/aistudio/IMG_2501_f93d4e6e.JPG",
  lesson1BirdsBerries: "/assets/lesson1-birds-berries.jpg"
};
const LESSON_HERO_MEDIA = {
  1: {
    type: "video",
    src: "/assets/lessons/lesson2-cherry-blossoms.mp4",
    poster: "/assets/lessons/lesson2-cherry-blossoms-poster.jpg",
    alt: "Hoa anh đào hồng rực dưới bầu trời xanh",
    objectPosition: "center center"
  },
  2: {
    type: "image",
    src: "/assets/lesson1-birds-berries.jpg",
    alt: "Hai chú chim nhỏ bên cành quả chín đỏ",
    objectPosition: "center 44%"
  },
  3: {
    type: "image",
    src: "/assets/lessons/lesson3-lotus-wall.jpg",
    alt: "Nụ hoa sen hồng nổi bật trên nền tường đỏ",
    objectPosition: "center 52%"
  },
  4: {
    type: "image",
    src: "/assets/lessons/lesson4-courtyard-osmanthus.jpg",
    alt: "Khung cửa gỗ cổ điển với hoa quế và ghế mây ngoài sân nắng",
    objectPosition: "center 58%"
  },
  5: {
    type: "video",
    src: "/assets/lessons/lesson5-ginkgo-wall.mp4",
    poster: "/assets/lessons/lesson5-ginkgo-wall-poster.jpg",
    alt: "Lá ngân hạnh vàng rực bên tường đỏ mùa thu",
    objectPosition: "center center"
  },
  6: {
    type: "image",
    src: "/assets/lessons/lesson6-octagonal-window.jpg",
    alt: "Khung cửa bát giác Giang Nam và cành hoa hồng phấn",
    objectPosition: "center 48%"
  },
  7: {
    type: "image",
    src: "/assets/lessons/lesson7-sunset-window.jpg",
    alt: "Nắng chiều vàng rọi qua khung cửa gỗ và cành hoa hải đường",
    objectPosition: "center 45%"
  },
  8: {
    type: "image",
    src: "/assets/lessons/lesson8-garden-pavilion.jpg",
    alt: "Khung cửa hoa văn nhìn ra thủy đình và hoa xuân bên hồ",
    objectPosition: "center 54%"
  },
  9: {
    type: "image",
    src: "/assets/lessons/lesson9-magnolia-roof.jpg",
    alt: "Hoa mộc lan hồng nở rộ bên mái ngói cổ dưới trời xanh",
    objectPosition: "center 45%"
  },
  10: {
    type: "image",
    src: "/assets/lessons/lesson10-persimmons-roof.jpg",
    alt: "Tranh thủy mặc mái ngói cổ và cành hồng chín đỏ",
    objectPosition: "center 36%"
  },
  11: {
    type: "video",
    src: "/assets/lessons/lesson11-roses-sky.mp4",
    poster: "/assets/lessons/lesson11-roses-sky-poster.jpg",
    alt: "Vòm hoa hồng rực rỡ vươn lên bầu trời xanh nắng đẹp",
    objectPosition: "center center"
  },
  12: {
    type: "image",
    src: "/assets/lessons/lesson12-palace-cat.jpg",
    alt: "Chú mèo Cố Cung ngồi trên mái ngói vàng ngắm lá thu rơi",
    objectPosition: "center 65%"
  },
  13: {
    type: "image",
    src: PALACE_ASSETS.windowMagnolia,
    alt: "Khung cửa cổ và hoa mộc lan thanh nhã",
    objectPosition: "center center"
  },
  14: {
    type: "image",
    src: PALACE_ASSETS.pinkWallMagnolia,
    alt: "Hoa mộc lan dịu dàng bên tường cung đình",
    objectPosition: "center center"
  },
  15: {
    type: "image",
    src: "/assets/lessons/lesson15-temple-of-heaven.jpg",
    alt: "Thiên Đàn Bắc Kinh uy nghi dưới bầu trời xanh trong",
    objectPosition: "center 48%"
  }
};
const HSK1_LESSONS = [
  {
    id: 1,
    titleCn: "你好",
    titlePinyin: "Nǐ hǎo",
    titleVi: "Bài 1: Xin chào",
    descriptionVi: "Làm quen với các nét cơ bản, thanh mẫu, vận mẫu, 4 thanh điệu và câu chào hỏi căn bản nhất.",
    heroImage: "/assets/lessons/lesson2-cherry-blossoms-poster.jpg",
    heroAlt: "Hoa anh đào hồng rực dưới bầu trời xanh",
    dialogue: [
      { speaker: "A", hanzi: "你好！", pinyin: "Nǐ hǎo!", vietnamese: "Xin chào!" },
      { speaker: "B", hanzi: "你好！", pinyin: "Nǐ hǎo!", vietnamese: "Xin chào!" },
      { speaker: "A", hanzi: "老师好！", pinyin: "Lǎoshī hǎo!", vietnamese: "Chào thầy/cô giáo!" },
      { speaker: "B", hanzi: "同学们好！", pinyin: "Tóngxuémen hǎo!", vietnamese: "Chào các bạn học sinh!" }
    ],
    lessonTexts: [
      {
        id: "b1-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Hai người bạn lần đầu gặp nhau chào hỏi xã giao cơ bản",
        lines: [
          { speaker: "A", hanzi: "你好！", pinyin: "Nǐ hǎo!", vietnamese: "Xin chào!" },
          { speaker: "B", hanzi: "你好！", pinyin: "Nǐ hǎo!", vietnamese: "Xin chào!" }
        ],
        trueFalseQuestions: [
          {
            id: "b1-t1-q1",
            statementCn: "两个人互相打招呼说“你好”。",
            statementPinyin: 'Liǎng gè rén hùxiāng dǎ zhāohu shuō "Nǐ hǎo".',
            statementVi: 'Hai người chào hỏi nhau bằng câu "你好".',
            isCorrect: true,
            explanationVi: 'Đúng. Cả hai người đều chào nhau bằng câu chào căn bản nhất "你好！".'
          },
          {
            id: "b1-t1-q2",
            statementCn: "A对B说“再见”。",
            statementPinyin: 'A duì B shuō "Zàijiàn".',
            statementVi: 'A nói "Tạm biệt" với B.',
            isCorrect: false,
            explanationVi: 'Sai. Trong bài khóa, A nói câu chào "你好！" chứ không nói tạm biệt.'
          }
        ]
      },
      {
        id: "b1-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Trong lớp học: Thầy giáo và các bạn học sinh chào nhau",
        lines: [
          { speaker: "同学们 (Các bạn học)", hanzi: "老师好！", pinyin: "Lǎoshī hǎo!", vietnamese: "Chúng em chào thầy ạ!" },
          { speaker: "老师 (Thầy giáo)", hanzi: "同学们好！", pinyin: "Tóngxuémen hǎo!", vietnamese: "Chào các em học sinh!" }
        ],
        trueFalseQuestions: [
          {
            id: "b1-t2-q1",
            statementCn: "同学们向老师问好。",
            statementPinyin: "Tóngxuémen xiàng lǎoshī wènhǎo.",
            statementVi: "Các bạn học sinh chào hỏi thầy giáo.",
            isCorrect: true,
            explanationVi: 'Đúng. Các bạn học sinh nói "老师好！" để chào thầy giáo.'
          },
          {
            id: "b1-t2-q2",
            statementCn: "老师对同学们说“对不起”。",
            statementPinyin: 'Lǎoshī duì tóngxuémen shuō "Duìbuqǐ".',
            statementVi: 'Thầy giáo nói "Xin lỗi" với học sinh.',
            isCorrect: false,
            explanationVi: 'Sai. Thầy giáo chào các bạn học sinh bằng câu "同学们好！".'
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "1-1",
        hanzi: "你",
        pinyin: "nǐ",
        partOfSpeech: "Đại từ",
        meaningVi: "Anh, chị, bạn, ông, bà (ngôi thứ 2)",
        radical: "亻 (Bộ Nhân đứng)",
        radicalMeaning: "Biểu thị con người hoặc các mối quan hệ xã hội giữa người với người",
        exampleCn: "你好。",
        examplePinyin: "Nǐ hǎo.",
        exampleVi: "Chào bạn."
      },
      {
        id: "1-2",
        hanzi: "好",
        pinyin: "hǎo",
        partOfSpeech: "Tính từ",
        meaningVi: "Tốt, đẹp, hay, ngon, an lành",
        radical: "女 (Bộ Nữ)",
        radicalMeaning: "Chữ ghép từ bộ Nữ (người mẹ) và bộ Tử (đứa con), tượng trưng cho sự tốt lành viên mãn",
        exampleCn: "很好。",
        examplePinyin: "Hěn hǎo.",
        exampleVi: "Rất tốt."
      },
      {
        id: "1-3",
        hanzi: "一",
        pinyin: "yī",
        partOfSpeech: "Số từ",
        meaningVi: "Một (số 1)",
        radical: "一 (Bộ Nhất)",
        radicalMeaning: "Một nét ngang đơn giản biểu thị sự khởi đầu của vạn vật",
        exampleCn: "一个。",
        examplePinyin: "Yí gè.",
        exampleVi: "Một cái."
      },
      {
        id: "1-4",
        hanzi: "五",
        pinyin: "wǔ",
        partOfSpeech: "Số từ",
        meaningVi: "Năm (số 5)",
        radical: "二 (Bộ Nhị)",
        radicalMeaning: "Chỉ chữ số, sự giao thoa trời đất",
        exampleCn: "五个人。",
        examplePinyin: "Wǔ gè rén.",
        exampleVi: "Năm người."
      },
      {
        id: "1-5",
        hanzi: "八",
        pinyin: "bā",
        partOfSpeech: "Số từ",
        meaningVi: "Tám (số 8)",
        radical: "八 (Bộ Bát)",
        radicalMeaning: "Tượng trưng cho sự phân chia và phát tài cát tường",
        exampleCn: "八月。",
        examplePinyin: "Bā yuè.",
        exampleVi: "Tháng tám."
      },
      {
        id: "1-6",
        hanzi: "大",
        pinyin: "dà",
        partOfSpeech: "Tính từ",
        meaningVi: "To, lớn",
        radical: "大 (Bộ Đại)",
        radicalMeaning: "Hình tượng một người dang rộng hai tay hai chân uy nghi to lớn",
        exampleCn: "很大。",
        examplePinyin: "Hěn dà.",
        exampleVi: "Rất to lớn."
      },
      {
        id: "1-7",
        hanzi: "不",
        pinyin: "bù",
        partOfSpeech: "Phó từ",
        meaningVi: "Không, chẳng (phủ định)",
        radical: "一 (Bộ Nhất)",
        radicalMeaning: "Hình ảnh hạt giống chưa nảy mầm vươn lên, mang nghĩa phủ định",
        exampleCn: "不大。",
        examplePinyin: "Bú dà.",
        exampleVi: "Không to lớn."
      },
      {
        id: "1-8",
        hanzi: "口",
        pinyin: "kǒu",
        partOfSpeech: "Danh từ/Lượng từ",
        meaningVi: "Miệng, nhân khẩu trong gia đình",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Hình vẽ khuôn miệng, liên quan đến ăn uống, nói năng và nhân khẩu",
        exampleCn: "三口人。",
        examplePinyin: "Sān kǒu rén.",
        exampleVi: "Ba người (trong nhà)."
      },
      {
        id: "1-9",
        hanzi: "白",
        pinyin: "bái",
        partOfSpeech: "Tính từ",
        meaningVi: "Trắng, trong sáng",
        radical: "白 (Bộ Bạch)",
        radicalMeaning: "Ánh sáng mặt trời chiếu rọi tinh khôi",
        exampleCn: "白马。",
        examplePinyin: "Bái mǎ.",
        exampleVi: "Con ngựa trắng."
      },
      {
        id: "1-10",
        hanzi: "女",
        pinyin: "nǚ",
        partOfSpeech: "Tính từ/Danh từ",
        meaningVi: "Nữ, phụ nữ, con gái",
        radical: "女 (Bộ Nữ)",
        radicalMeaning: "Hình dáng người phụ nữ trang nhã dịu dàng",
        exampleCn: "女儿。",
        examplePinyin: "Nǚ’ér.",
        exampleVi: "Con gái."
      },
      {
        id: "1-11",
        hanzi: "马",
        pinyin: "mǎ",
        partOfSpeech: "Danh từ",
        meaningVi: "Ngựa",
        radical: "马 (Bộ Mã)",
        radicalMeaning: "Hình dáng con ngựa bờm dài phi nước đại",
        exampleCn: "大马。",
        examplePinyin: "Dà mǎ.",
        exampleVi: "Con ngựa lớn."
      }
    ],
    grammar: [
      {
        id: "g1-1",
        title: "1. Quy tắc biến điệu của Thanh 3 (三声变调)",
        formula: "Thanh 3 + Thanh 3  →  Thanh 2 + Thanh 3",
        explanation:
          "Ở Bài 1, trọng tâm là phần nhập môn ngữ âm, quy tắc biến điệu và quy tắc viết chữ Hán nền tảng tạo tiền đề cho ngữ pháp câu. Khi hai âm tiết mang thanh 3 đi liền nhau, âm tiết thứ nhất sẽ biến điệu đọc thành thanh 2, âm tiết thứ hai giữ nguyên thanh 3.",
        examples: [
          { hanzi: "你好", pinyin: "viết: nǐ hǎo → đọc: ní hǎo", vietnamese: "Xin chào" },
          { hanzi: "可以", pinyin: "viết: kěyǐ → đọc: kéyǐ", vietnamese: "Có thể" },
          { hanzi: "语法", pinyin: "viết: yǔfǎ → đọc: yúfǎ", vietnamese: "Ngữ pháp" }
        ],
        note: "Chỉ thay đổi cách phát âm khi đọc, quy tắc viết phiên âm Pinyin gốc vẫn giữ nguyên dấu thanh 3."
      },
      {
        id: "g1-2",
        title: "2. Quy tắc biến điệu của chữ “不” (bù)",
        formula: "不 (bú) + Thanh 4\n不 (bù) + Thanh 1 / Thanh 2 / Thanh 3",
        explanation:
          "Từ phủ định “不” có thanh điệu gốc là thanh 4 (bù). Khi đứng trước một âm tiết mang thanh 4, “不” phải biến điệu đọc và viết thành thanh 2 (bú). Khi đứng trước âm tiết mang thanh 1, 2, 3 thì giữ nguyên thanh 4 (bù).",
        examples: [
          { hanzi: "不去", pinyin: "bú qù", vietnamese: "Không đi (“去” mang thanh 4)" },
          { hanzi: "不谢", pinyin: "bú xiè", vietnamese: "Không cần cảm ơn (“谢” mang thanh 4)" },
          { hanzi: "不喝", pinyin: "bù hē", vietnamese: "Không uống (đứng trước thanh 1 giữ nguyên bù)" },
          { hanzi: "不来", pinyin: "bù lái", vietnamese: "Không đến (đứng trước thanh 2 giữ nguyên bù)" },
          { hanzi: "不好", pinyin: "bù hǎo", vietnamese: "Không tốt (đứng trước thanh 3 giữ nguyên bù)" }
        ],
        note: "Chữ “不” đổi cả cách đọc lẫn cách đánh dấu phiên âm Pinyin thành bú khi đứng trước âm tiết mang thanh 4."
      },
      {
        id: "g1-3",
        title: "3. Mẫu câu chào hỏi cơ bản (句式)",
        formula: "Đại từ xưng hô / Danh từ xưng hô + 好 (hǎo)！",
        explanation:
          "Dùng để chào hỏi đối phương trong giao tiếp hàng ngày hoặc trong lớp học. Người được chào đứng trước chữ 好.",
        examples: [
          { hanzi: "你好！", pinyin: "Nǐ hǎo!", vietnamese: "Xin chào bạn!" },
          { hanzi: "老师好！", pinyin: "Lǎoshī hǎo!", vietnamese: "Chào thầy/cô giáo!" },
          { hanzi: "同学们好！", pinyin: "Tóngxuémen hǎo!", vietnamese: "Chào các bạn học sinh!" }
        ],
        note: 'Khi chào "你好！", nhớ áp dụng quy tắc biến điệu hai thanh 3 đi liền nhau để đọc thành [ní hǎo!].'
      }
    ],
    completionDrills: [
      {
        id: "cd1-1",
        context: "Hai người bạn lần đầu gặp nhau trong lớp học tiếng Trung:",
        promptSpeaker: "A",
        promptText: "你好！",
        promptPinyin: "Nǐ hǎo!",
        promptVi: "Xin chào bạn!",
        responseSpeaker: "B",
        options: ["你好！", "对不起！", "谢谢！", "没关系！"],
        correctAnswer: "你好！",
        expectedPinyin: "Nǐ hǎo!",
        expectedVi: "Xin chào bạn!",
        explanation: 'Khi đối phương chào "你好！", câu đáp lễ chuẩn mực nhất là đáp lại "你好！".'
      },
      {
        id: "cd1-2",
        context: "Thầy giáo vào lớp và chào cả lớp học:",
        promptSpeaker: "Thầy giáo",
        promptText: "同学们好！",
        promptPinyin: "Tóngxuémen hǎo!",
        promptVi: "Chào các em học sinh!",
        responseSpeaker: "Học sinh",
        options: ["老师好！", "你好！", "不用客气！", "再见！"],
        correctAnswer: "老师好！",
        expectedPinyin: "Lǎoshī hǎo!",
        expectedVi: "Em chào thầy giáo ạ!",
        explanation: 'Học sinh chào thầy cô bằng cấu trúc Danh từ xưng hô + 好: "老师好！".'
      }
    ]
  },
  {
    id: 2,
    titleCn: "我叫小丽",
    titlePinyin: "Wǒ jiào Xiǎolì",
    titleVi: "Bài 2: Tôi tên là Tiểu Lệ",
    descriptionVi: "Cách tự giới thiệu tên, cảm ơn, xin lỗi và làm quen với thanh nhẹ, âm uốn lưỡi.",
    heroImage: PALACE_ASSETS.lesson1BirdsBerries,
    heroAlt: "Hai chú chim nhỏ bên cành quả chín đỏ",
    dialogue: [
      { speaker: "老师 (Cô giáo)", hanzi: "大家好！", pinyin: "Dàjiā hǎo!", vietnamese: "Chào mọi người!" },
      { speaker: "同学们 (Các bạn học)", hanzi: "您好！", pinyin: "Nín hǎo!", vietnamese: "Chào cô ạ!" },
      { speaker: "小丽 (Tiểu Lệ)", hanzi: "你们好！我叫小丽。", pinyin: "Nǐmen hǎo! Wǒ jiào Xiǎolì.", vietnamese: "Chào các bạn! Tôi tên là Tiểu Lệ." },
      { speaker: "同学们 (Các bạn học)", hanzi: "你好，小丽！", pinyin: "Nǐ hǎo, Xiǎolì!", vietnamese: "Chào Tiểu Lệ!" }
    ],
    lessonTexts: [
      {
        id: "b2-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Trong lớp học: Cô giáo chào cả lớp, học sinh chào lại và Tiểu Lệ tự giới thiệu tên",
        lines: [
          { speaker: "老师 (Cô giáo)", hanzi: "大家好！", pinyin: "Dàjiā hǎo!", vietnamese: "Chào mọi người!" },
          { speaker: "同学们 (Các bạn học)", hanzi: "您好！", pinyin: "Nín hǎo!", vietnamese: "Chào cô ạ!" },
          { speaker: "小丽 (Tiểu Lệ)", hanzi: "你们好！我叫小丽。", pinyin: "Nǐmen hǎo! Wǒ jiào Xiǎolì.", vietnamese: "Chào các bạn! Tôi tên là Tiểu Lệ." },
          { speaker: "同学们 (Các bạn học)", hanzi: "你好，小丽！", pinyin: "Nǐ hǎo, Xiǎolì!", vietnamese: "Chào Tiểu Lệ!" }
        ],
        trueFalseQuestions: [
          {
            id: "b2-t1-q1",
            statementCn: "小丽是老师。",
            statementPinyin: "Xiǎolì shì lǎoshī.",
            statementVi: "Tiểu Lệ là cô giáo.",
            isCorrect: false,
            explanationVi: "Sai. Tiểu Lệ là học sinh mới vào lớp giới thiệu tên với các bạn học (“你们好！我叫小丽”)."
          },
          {
            id: "b2-t1-q2",
            statementCn: "同学们对老师说“您好”。",
            statementPinyin: 'Tóngxuémen duì lǎoshī shuō "Nín hǎo".',
            statementVi: 'Các bạn học nói "您好" với cô giáo.',
            isCorrect: true,
            explanationVi: 'Đúng. Các bạn học sinh chào cô giáo một cách kính trọng và lịch sự bằng từ "您" (“您好！”).'
          }
        ]
      },
      {
        id: "b2-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Cách nói lời cảm ơn và đáp lễ lịch sự",
        lines: [
          { speaker: "老师 (Cô giáo)", hanzi: "同学们，谢谢！", pinyin: "Tóngxuémen, xièxie!", vietnamese: "Cảm ơn các bạn!" },
          { speaker: "同学们 (Các bạn học)", hanzi: "不客气！", pinyin: "Bú kèqi!", vietnamese: "Không có gì ạ!" }
        ]
      },
      {
        id: "b2-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Cách nói lời xin lỗi và đáp lại khi được xin lỗi",
        lines: [
          { speaker: "李文 (Lý Văn)", hanzi: "对不起！", pinyin: "Duìbuqǐ!", vietnamese: "Xin lỗi!" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "没关系！", pinyin: "Méi guānxi!", vietnamese: "Không sao đâu!" }
        ]
      },
      {
        id: "b2-t4",
        title: "Bài khóa 4 (课文四)",
        scene: "Lý Văn và Bạch Gia Nguyệt làm quen, chào hỏi và bày tỏ niềm vui khi được quen biết nhau",
        lines: [
          { speaker: "李文 (Lý Văn)", hanzi: "你好！我叫李文。", pinyin: "Nǐ hǎo! Wǒ jiào Lǐ Wén.", vietnamese: "Xin chào! Tôi tên là Lý Văn." },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "你好！我叫白家月。", pinyin: "Nǐ hǎo! Wǒ jiào Bái Jiāyuè.", vietnamese: "Xin chào! Tôi tên là Bạch Gia Nguyệt." },
          { speaker: "李文 (Lý Văn)", hanzi: "很高兴认识你。", pinyin: "Hěn gāoxìng rènshi nǐ.", vietnamese: "Rất vui được gặp bạn." },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "认识你我也很高兴。", pinyin: "Rènshi nǐ, wǒ yě hěn gāoxìng.", vietnamese: "Gặp bạn tôi cũng rất vui." }
        ],
        trueFalseQuestions: [
          {
            id: "b2-t4-q1",
            statementCn: "李文和白家月很高兴认识对方。",
            statementPinyin: "Lǐ Wén hé Bái Jiāyuè hěn gāoxìng rènshi duìfāng.",
            statementVi: "Lý Văn và Bạch Gia Nguyệt rất vui được quen biết nhau.",
            isCorrect: true,
            explanationVi: 'Đúng. Cả hai bạn đều bày tỏ niềm vui khi làm quen: Lý Văn nói "很高兴认识你", Bạch Gia Nguyệt đáp "认识你我也很高兴".'
          },
          {
            id: "b2-t4-q2",
            statementCn: "白家月叫李文。",
            statementPinyin: "Bái Jiāyuè jiào Lǐ Wén.",
            statementVi: "Bạch Gia Nguyệt tên là Lý Văn.",
            isCorrect: false,
            explanationVi: "Sai. Bạn nữ tên là Bạch Gia Nguyệt (“我叫白家月”), còn bạn nam tên là Lý Văn (“我叫李文”)."
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "2-1",
        hanzi: "大家",
        pinyin: "dàjiā",
        partOfSpeech: "Đại từ",
        meaningVi: "Mọi người",
        radical: "大 (Bộ Đại) & 宀 (Bộ Miên)",
        radicalMeaning: 'Bộ Miên nghĩa là mái nhà; "mọi người cùng sống chung ấm áp dưới một mái nhà to lớn"',
        exampleCn: "大家好！",
        examplePinyin: "Dàjiā hǎo!",
        exampleVi: "Chào mọi người!"
      },
      {
        id: "2-2",
        hanzi: "您",
        pinyin: "nín",
        partOfSpeech: "Đại từ",
        meaningVi: "Ngài, ông, bà (xưng hô lịch sự)",
        radical: "心 (Bộ Tâm)",
        radicalMeaning: "Đặt chữ 你 (bạn) trên bộ Tâm (trái tim), biểu thị sự kính trọng từ tận đáy lòng",
        exampleCn: "老师，您好！",
        examplePinyin: "Lǎoshī, nín hǎo!",
        exampleVi: "Kính chào thầy cô ạ!"
      },
      {
        id: "2-3",
        hanzi: "你们",
        pinyin: "nǐmen",
        partOfSpeech: "Đại từ",
        meaningVi: "Các bạn, các anh, các chị",
        radical: "亻 (Bộ Nhân đứng)",
        radicalMeaning: "Bộ Nhân đứng gắn với đại từ chỉ tập hợp số nhiều các bạn",
        exampleCn: "你们好！",
        examplePinyin: "Nǐmen hǎo!",
        exampleVi: "Chào các bạn!"
      },
      {
        id: "2-4",
        hanzi: "我",
        pinyin: "wǒ",
        partOfSpeech: "Đại từ",
        meaningVi: "Tôi",
        radical: "戈 (Bộ Qua)",
        radicalMeaning: "Binh khí cổ, biểu thị cái tôi tự lập khẳng định chính mình",
        exampleCn: "我是学生。",
        examplePinyin: "Wǒ shì xuésheng.",
        exampleVi: "Tôi là học sinh."
      },
      {
        id: "2-5",
        hanzi: "我们",
        pinyin: "wǒmen",
        partOfSpeech: "Đại từ",
        meaningVi: "Chúng tôi, chúng ta",
        radical: "亻 (Bộ Nhân đứng) trong chữ 们",
        radicalMeaning: "Bộ Nhân đứng gắn với tập hợp số nhiều chúng tôi",
        exampleCn: "我们是同学。",
        examplePinyin: "Wǒmen shì tóngxué.",
        exampleVi: "Chúng tôi là bạn học."
      },
      {
        id: "2-6",
        hanzi: "叫",
        pinyin: "jiào",
        partOfSpeech: "Động từ",
        meaningVi: "Gọi, tên là",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Cái miệng phát ra âm thanh để xưng hô, gọi tên người khác",
        exampleCn: "我叫小丽。",
        examplePinyin: "Wǒ jiào Xiǎolì.",
        exampleVi: "Tôi tên là Tiểu Lệ."
      },
      {
        id: "2-7",
        hanzi: "同学",
        pinyin: "tóngxué",
        partOfSpeech: "Danh từ",
        meaningVi: "Bạn học, bạn cùng lớp",
        radical: "口 (Bộ Khẩu) & 子 (Bộ Tử)",
        radicalMeaning: "Cùng học tập dưới mái trường như con trẻ",
        exampleCn: "同学们好！",
        examplePinyin: "Tóngxuémen hǎo!",
        exampleVi: "Chào các bạn học sinh!"
      },
      {
        id: "2-8",
        hanzi: "谢谢",
        pinyin: "xièxie",
        partOfSpeech: "Động từ",
        meaningVi: "Cảm ơn",
        radical: "讠 (Bộ Ngôn)",
        radicalMeaning: "Lời nói tri ân xuất phát từ tấm lòng",
        exampleCn: "太谢谢你了！",
        examplePinyin: "Tài xièxie nǐ le!",
        exampleVi: "Cảm ơn bạn nhiều lắm!"
      },
      {
        id: "2-9",
        hanzi: "不客气",
        pinyin: "bú kèqi",
        partOfSpeech: "Cụm từ",
        meaningVi: "Không có gì, đừng khách sáo",
        radical: "宀 (Bộ Miên) & 气 (Bộ Khí)",
        radicalMeaning: "Biểu thị sự tự nhiên thoải mái như người trong nhà",
        exampleCn: "A: 谢谢！B: 不客气！",
        examplePinyin: "A: Xièxie! B: Bú kèqi!",
        exampleVi: "A: Cảm ơn! B: Không có gì!"
      },
      {
        id: "2-10",
        hanzi: "对不起",
        pinyin: "duìbuqǐ",
        partOfSpeech: "Cụm từ",
        meaningVi: "Xin lỗi",
        radical: "寸 (Bộ Thốn) & 走 (Bộ Tẩu)",
        radicalMeaning: "Hành động biết lỗi khi cư xử chưa đúng chuẩn mực",
        exampleCn: "对不起，我迟到了。",
        examplePinyin: "Duìbuqǐ, wǒ chídào le.",
        exampleVi: "Xin lỗi, tôi đến muộn."
      },
      {
        id: "2-11",
        hanzi: "没关系",
        pinyin: "méi guānxi",
        partOfSpeech: "Cụm từ",
        meaningVi: "Không sao đâu (Lưu ý mở rộng: 没事 méishì: không sao đâu, không việc gì)",
        radical: "氵 (Bộ Thủy) trong chữ 没",
        radicalMeaning: "Bộ Thủy mang nghĩa dòng nước xóa bỏ vướng mắc; mở rộng: 没事 (méishì)",
        exampleCn: "A: 对不起！B: 没关系！",
        examplePinyin: "A: Duìbuqǐ! B: Méi guānxi!",
        exampleVi: "A: Xin lỗi! B: Không sao đâu!"
      },
      {
        id: "2-12",
        hanzi: "很",
        pinyin: "hěn",
        partOfSpeech: "Phó từ",
        meaningVi: "Rất",
        radical: "彳 (Bộ Xích)",
        radicalMeaning: "Chỉ bước đi vững vàng, biểu thị mức độ cao",
        exampleCn: "我很好。",
        examplePinyin: "Wǒ hěn hǎo.",
        exampleVi: "Tôi rất khỏe / rất tốt."
      },
      {
        id: "2-13",
        hanzi: "高兴",
        pinyin: "gāoxìng",
        partOfSpeech: "Tính từ",
        meaningVi: "Vui vẻ, phấn khởi",
        radical: "高 (Bộ Cao) & 臼 (Bộ Cữu)",
        radicalMeaning: "Hình ảnh tháp cao vút và cùng chung vui hân hoan",
        exampleCn: "今天我很高兴。",
        examplePinyin: "Jīntiān wǒ hěn gāoxìng.",
        exampleVi: "Hôm nay tôi rất vui vẻ."
      },
      {
        id: "2-14",
        hanzi: "认识",
        pinyin: "rènshi",
        partOfSpeech: "Động từ",
        meaningVi: "Gặp, quen biết",
        radical: "讠 (Bộ Ngôn)",
        radicalMeaning: "Lời nói trò chuyện giao lưu để nhận biết và quen nhau",
        exampleCn: "很高兴认识你！",
        examplePinyin: "Hěn gāoxìng rènshi nǐ!",
        exampleVi: "Rất vui được quen biết bạn!"
      },
      {
        id: "2-15",
        hanzi: "也",
        pinyin: "yě",
        partOfSpeech: "Phó từ",
        meaningVi: "Cũng",
        radical: "乙 (Bộ Ất)",
        radicalMeaning: "Chỉ sự tiếp nối tương đồng trạng thái",
        exampleCn: "我也很高兴认识你。",
        examplePinyin: "Wǒ yě hěn gāoxìng rènshi nǐ.",
        exampleVi: "Tôi cũng rất vui được làm quen với bạn."
      }
    ],
    grammar: [
      {
        id: "g2-1",
        title: "1. Mẫu câu tự giới thiệu họ tên với động từ “叫” (jiào)",
        formula: "Khẳng định: Chủ ngữ (我 / 他 / 她...) + 叫 (jiào) + Tên",
        explanation: "Dùng để tự giới thiệu họ tên của bản thân hoặc giới thiệu, hỏi tên người khác.",
        examples: [
          { hanzi: "我叫小丽。", pinyin: "Wǒ jiào Xiǎolì.", vietnamese: "Tôi tên là Tiểu Lệ." },
          { hanzi: "我叫李文。", pinyin: "Wǒ jiào Lǐ Wén.", vietnamese: "Tôi tên là Lý Văn." },
          { hanzi: "我叫白家月。", pinyin: "Wǒ jiào Bái Jiāyuè.", vietnamese: "Tôi tên là Bạch Gia Nguyệt." }
        ],
        note: 'Khi ai đó hỏi "你叫什么名字？", hãy trả lời bằng mẫu câu "我叫 + [tên của bạn]".'
      },
      {
        id: "g2-2",
        title: "2. Mẫu câu cảm ơn và đáp lại lời cảm ơn",
        formula: "Lời cảm ơn: 谢谢！ (Xièxie!) hoặc 谢谢你！ (Xièxie nǐ!)\nĐáp lại: 不客气！ (Bú kèqi!)",
        explanation: "Dùng để bày tỏ sự cảm kích và phép lịch sự khi nhận được lời cảm ơn trong giao tiếp.",
        examples: [
          { hanzi: "谢谢！", pinyin: "Xièxie!", vietnamese: "Cảm ơn!" },
          { hanzi: "谢谢你！", pinyin: "Xièxie nǐ!", vietnamese: "Cảm ơn bạn!" },
          { hanzi: "不客气！", pinyin: "Bú kèqi!", vietnamese: "Không có gì! / Đừng khách sáo!" }
        ],
        note: 'Trong "不客气" (bú kèqi), chữ "客" mang thanh 4 nên "不" biến điệu thành thanh 2 (bú), chữ "气" đọc thanh nhẹ.'
      },
      {
        id: "g2-3",
        title: "3. Mẫu câu xin lỗi và đáp lại lời xin lỗi",
        formula: "Lời xin lỗi: 对不起！ (Duìbuqǐ!)\nĐáp lại: 没关系！ (Méi guānxi!)",
        explanation: "Dùng để xin lỗi khi làm phiền người khác và cách tiếp nhận lời xin lỗi một cách lịch sự, nhẹ nhàng.",
        examples: [
          { hanzi: "对不起！", pinyin: "Duìbuqǐ!", vietnamese: "Xin lỗi!" },
          { hanzi: "没关系！", pinyin: "Méi guānxi!", vietnamese: "Không sao đâu!" },
          { hanzi: "没事！", pinyin: "Méishì!", vietnamese: "Không có gì đâu! (khẩu ngữ hàng ngày)" }
        ],
        note: 'Trong khẩu ngữ hàng ngày, người bản xứ còn rất thường dùng "没事" (méishì) hoặc "没事没事" (méishì méishì).'
      },
      {
        id: "g2-4",
        title: "4. Cấu trúc câu vị ngữ tính từ với phó từ mức độ “很” (hěn)",
        formula: "很 (hěn) + Tính từ + Động từ + Tân ngữ",
        explanation:
          "“很” là phó từ chỉ mức độ, thường đứng trước tính từ đóng vai trò vị ngữ. Trong ngữ cảnh chào hỏi/làm quen, cấu trúc “很高兴认识你” biểu đạt sự vui mừng khi gặp gỡ.",
        examples: [
          { hanzi: "很高兴认识你。", pinyin: "Hěn gāoxìng rènshi nǐ.", vietnamese: "Rất vui được quen biết bạn." }
        ],
        note: 'Trong tiếng Trung, trước tính từ làm vị ngữ thường dùng phó từ "很" (không dùng động từ "是" như tiếng Việt).'
      },
      {
        id: "g2-5",
        title: '5. Cấu trúc phó từ “也” (yě) — "Cũng"',
        formula: "Chủ ngữ + 也 (yě) + (Phó từ) + Vị ngữ (Động từ / Tính từ)",
        explanation:
          "Phó từ “也” biểu thị sự tương đồng với tình huống/hành động đã nêu trước đó; luôn đứng trước động từ hoặc tính từ.",
        examples: [
          { hanzi: "认识你，我也很高兴。", pinyin: "Rènshi nǐ, wǒ yě hěn gāoxìng.", vietnamese: "Quen biết bạn, tôi cũng rất vui." },
          { hanzi: "我是学生，他也是学生。", pinyin: "Wǒ shì xuésheng, tā yě shì xuésheng.", vietnamese: "Tôi là học sinh, anh ấy cũng là học sinh." }
        ],
        note: 'Phó từ "也" luôn đứng trước động từ, tính từ hoặc phó từ mức độ như "很" (也很高兴), tuyệt đối không đặt cuối câu.'
      },
      {
        id: "g2-6",
        title: "6. Hiện tượng biến điệu nửa thanh 3 (半三声)",
        formula: "Thanh 3 + Thanh 1 / Thanh 2 / Thanh 4 / Thanh nhẹ  →  Đọc nửa đầu thanh 3 (hạ thấp)",
        explanation:
          "Khi sau một âm tiết mang thanh 3 là âm tiết mang thanh 1, thanh 2, thanh 4 hoặc thanh nhẹ, ta chỉ đọc nửa đầu của thanh 3 (hạ giọng xuống), không đọc phần lên giọng phía sau.",
        examples: [
          { hanzi: "很高", pinyin: "hěn gāo", vietnamese: "Rất cao (Thanh 3 + Thanh 1)" },
          { hanzi: "很忙", pinyin: "hěn máng", vietnamese: "Rất bận (Thanh 3 + Thanh 2)" },
          { hanzi: "雨衣", pinyin: "yǔyī", vietnamese: "Áo mưa (Nửa thanh 3 trước thanh 1)" },
          { hanzi: "很大", pinyin: "hěn dà", vietnamese: "Rất to (Thanh 3 + Thanh 4)" },
          { hanzi: "好吗", pinyin: "hǎo ma", vietnamese: "Được không (Thanh 3 + Thanh nhẹ)" }
        ],
        note: "Chỉ đọc trọn vẹn phần đi xuống rồi đi lên của thanh 3 khi âm tiết đứng một mình hoặc đứng ở cuối câu; còn khi đứng trước thanh 1, 2, 4, thanh nhẹ thì chỉ hạ giọng nhẹ (nửa thanh 3)."
      }
    ],
    completionDrills: [
      {
        id: "cd2-1",
        context: "Trong buổi làm quen, bạn A hỏi tên bạn:",
        promptSpeaker: "A",
        promptText: "你叫什么名字？",
        promptPinyin: "Nǐ jiào shénme míngzi?",
        promptVi: "Bạn tên là gì?",
        responseSpeaker: "B",
        options: ["我叫白家月。", "他是老师。", "不客气！", "没关系！"],
        correctAnswer: "我叫白家月。",
        expectedPinyin: "Wǒ jiào Bái Jiāyuè.",
        expectedVi: "Tôi tên là Bạch Gia Nguyệt.",
        explanation: 'Hỏi "你叫什么名字？" thì trả lời bằng mẫu câu "我叫 + [Tên]".'
      },
      {
        id: "cd2-2",
        context: "Khi người khác vừa nói lời cảm ơn bạn:",
        promptSpeaker: "Cô giáo",
        promptText: "同学们，谢谢！",
        promptPinyin: "Tóngxuémen, xièxie!",
        promptVi: "Các em học sinh, cảm ơn các em!",
        responseSpeaker: "Học sinh",
        options: ["不客气！", "对不起！", "我叫小丽。", "他是学生。"],
        correctAnswer: "不客气！",
        expectedPinyin: "Bú kèqi!",
        expectedVi: "Không có gì ạ / Không dám nhận đâu ạ!",
        explanation: 'Đáp lại lời cảm ơn "谢谢" chuẩn mực nhất là "不客气！" (hoặc "不用客气").'
      },
      {
        id: "cd2-3",
        context: "Khi lỡ làm rơi đồ của bạn và nói xin lỗi:",
        promptSpeaker: "Lý Văn",
        promptText: "对不起！",
        promptPinyin: "Duìbuqǐ!",
        promptVi: "Xin lỗi bạn nhé!",
        responseSpeaker: "Bạch Gia Nguyệt",
        options: ["没关系！", "谢谢！", "我是中国人。", "再见！"],
        correctAnswer: "没关系！",
        expectedPinyin: "Méi guānxi!",
        expectedVi: "Không sao đâu!",
        explanation: 'Đáp lại lời xin lỗi "对不起" là "没关系！" hoặc "没事！".'
      }
    ]
  },
  {
    id: 3,
    titleCn: "我是越南人",
    titlePinyin: "Wǒ shì Yuènán rén",
    titleVi: "Bài 3: Tôi là người Việt Nam",
    descriptionVi: "Cách giới thiệu quốc tịch, quốc gia, dùng trợ từ kết cấu 的 và câu hỏi đúng-sai với 吗.",
    dialogue: [
      { speaker: "李文 (Lý Văn)", hanzi: "请问，你叫什么名字？", pinyin: "Qǐngwèn, nǐ jiào shénme míngzi?", vietnamese: "Xin hỏi, bạn tên là gì?" },
      { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "我叫陈天中，我是中国人。", pinyin: "Wǒ jiào Chén Tiānzhōng, wǒ shì Zhōngguó rén.", vietnamese: "Tôi tên là Trần Thiên Trung, tôi là người Trung Quốc." },
      { speaker: "李文 (Lý Văn)", hanzi: "我是越南人，我的中文老师也是中国人。", pinyin: "Wǒ shì Yuènán rén, wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.", vietnamese: "Tôi là người Việt Nam, giáo viên tiếng Trung của tôi cũng là người Trung Quốc." }
    ],
    lessonTexts: [
      {
        id: "b3-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Lý Văn hỏi tên và quốc tịch của bạn học Trần Thiên Trung",
        lines: [
          { speaker: "李文 (Lý Văn)", hanzi: "请问，你叫什么名字？", pinyin: "Qǐngwèn, nǐ jiào shénme míngzi?", vietnamese: "Xin hỏi, bạn tên là gì?" },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "我叫陈天中，我是中国人。", pinyin: "Wǒ jiào Chén Tiānzhōng, wǒ shì Zhōngguó rén.", vietnamese: "Tôi tên là Trần Thiên Trung, tôi là người Trung Quốc." },
          { speaker: "李文 (Lý Văn)", hanzi: "我是越南人，我的中文老师也是中国人。", pinyin: "Wǒ shì Yuènán rén, wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.", vietnamese: "Tôi là người Việt Nam, giáo viên tiếng Trung của tôi cũng là người Trung Quốc." }
        ],
        trueFalseQuestions: [
          {
            id: "b3-t1-q1",
            statementCn: "陈天中是越南人。",
            statementPinyin: "Chén Tiānzhōng shì Yuènán rén.",
            statementVi: "Trần Thiên Trung là người Việt Nam.",
            isCorrect: false,
            explanationVi: 'Sai. Trần Thiên Trung nói rõ: "我是中国人" (Tôi là người Trung Quốc), còn Lý Văn mới là người Việt Nam ("我是越南人").'
          },
          {
            id: "b3-t1-q2",
            statementCn: "李文的中文老师是中国人。",
            statementPinyin: "Lǐ Wén de Zhōngwén lǎoshī shì Zhōngguó rén.",
            statementVi: "Giáo viên tiếng Trung của Lý Văn là người Trung Quốc.",
            isCorrect: true,
            explanationVi: 'Đúng. Trong bài khóa, Lý Văn nói: "我的中文老师也是中国人" (Giáo viên tiếng Trung của tôi cũng là người Trung Quốc).'
          }
        ]
      },
      {
        id: "b3-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Annie hỏi về bạn gái của Trần Thiên Trung qua bức ảnh",
        lines: [
          { speaker: "安妮 (Annie)", hanzi: "这是谁？", pinyin: "Zhè shì shéi?", vietnamese: "Đây là ai?" },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "这是我女朋友。", pinyin: "Zhè shì wǒ nǚpéngyou.", vietnamese: "Đây là bạn gái của tôi." },
          { speaker: "安妮 (Annie)", hanzi: "你女朋友是哪国人？", pinyin: "Nǐ nǚpéngyou shì nǎ guó rén?", vietnamese: "Bạn gái của bạn là người nước nào?" },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "我是泰国人，她是法国人。", pinyin: "Wǒ shì Tàiguó rén, tā shì Fǎguó rén.", vietnamese: "Tôi là người Thái Lan, cô ấy là người Pháp." }
        ],
        trueFalseQuestions: [
          {
            id: "b3-t2-q1",
            statementCn: "陈天中的女朋友是法国人。",
            statementPinyin: "Chén Tiānzhōng de nǚpéngyou shì Fǎguó rén.",
            statementVi: "Bạn gái của Trần Thiên Trung là người Pháp.",
            isCorrect: true,
            explanationVi: 'Đúng. Trần Thiên Trung giới thiệu rõ: "她是法国人" (Cô ấy là người Pháp).'
          },
          {
            id: "b3-t2-q2",
            statementCn: "陈天中说他是中国人。",
            statementPinyin: "Chén Tiānzhōng shuō tā shì Zhōngguó rén.",
            statementVi: "Trong đoạn này Trần Thiên Trung nói anh ấy là người Trung Quốc.",
            isCorrect: false,
            explanationVi: 'Sai. Trong đoạn hội thoại này, Trần Thiên Trung nói: "我是泰国人" (Tôi là người Thái Lan).'
          }
        ]
      },
      {
        id: "b3-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Vương Nhất Tuyết gọi điện thoại hỏi thăm em trai Vương Nhất Phi",
        lines: [
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "喂，一飞！", pinyin: "Wèi, Yīfēi!", vietnamese: "Alo, Nhất Phi hả!" },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "姐姐！", pinyin: "Jiějie!", vietnamese: "Chị!" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "你工作还忙吗？", pinyin: "Nǐ gōngzuò hái máng ma?", vietnamese: "Công việc của em vẫn bận à?" },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "对，还很忙。你也很忙吗？", pinyin: "Duì, hái hěn máng. Nǐ yě hěn máng ma?", vietnamese: "Vâng ạ, vẫn rất bận. Chị cũng rất bận nhỉ?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "我不太忙。我们很想你。", pinyin: "Wǒ bú tài máng. Wǒmen hěn xiǎng nǐ.", vietnamese: "Chị không quá bận. Tụi chị rất nhớ em đó." },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "我也想你们。", pinyin: "Wǒ yě xiǎng nǐmen.", vietnamese: "Em cũng nhớ mọi người." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "再见！", pinyin: "Zàijiàn!", vietnamese: "Tạm biệt em!" },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "再见！", pinyin: "Zàijiàn!", vietnamese: "Tạm biệt chị!" }
        ],
        trueFalseQuestions: [
          {
            id: "b3-t3-q1",
            statementCn: "王一飞的工作不太忙。",
            statementPinyin: "Wáng Yīfēi de gōngzuò bú tài máng.",
            statementVi: "Công việc của Vương Nhất Phi không quá bận.",
            isCorrect: false,
            explanationVi: 'Sai. Vương Nhất Phi trả lời: "对，还很忙" (Vâng ạ, vẫn rất bận). Người không quá bận là chị Vương Nhất Tuyết ("我不太忙").'
          },
          {
            id: "b3-t3-q2",
            statementCn: "王一雪和家人很想王一飞。",
            statementPinyin: "Wáng Yīxuě hé jiārén hěn xiǎng Wáng Yīfēi.",
            statementVi: "Vương Nhất Tuyết và gia đình rất nhớ Vương Nhất Phi.",
            isCorrect: true,
            explanationVi: 'Đúng. Vương Nhất Tuyết nói: "我们很想你" (Tụi chị rất nhớ em).'
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "3-1",
        hanzi: "请问",
        pinyin: "qǐngwèn",
        partOfSpeech: "Động từ",
        meaningVi: "Xin hỏi (Mở rộng: 请 qǐng: mời; 问 wèn: hỏi)",
        radical: "讠 (Bộ Ngôn) & 门 (Bộ Môn)",
        radicalMeaning: "Ngôn là lời nói, Môn là cổng ngõ; lời thưa gửi lễ phép trước cửa nhà người khác",
        exampleCn: "请问，您贵姓？",
        examplePinyin: "Qǐngwèn, nín guìxìng?",
        exampleVi: "Xin hỏi, quý tính của ngài là gì?"
      },
      {
        id: "3-2",
        hanzi: "什么",
        pinyin: "shénme",
        partOfSpeech: "Đại từ",
        meaningVi: "Cái gì, gì",
        radical: "亻 (Bộ Nhân đứng)",
        radicalMeaning: "Bộ Nhân đứng, đại từ dùng để hỏi sự vật, hiện tượng",
        exampleCn: "这是什么？",
        examplePinyin: "Zhè shì shénme?",
        exampleVi: "Đây là cái gì?"
      },
      {
        id: "3-3",
        hanzi: "名字",
        pinyin: "míngzi",
        partOfSpeech: "Danh từ",
        meaningVi: "Tên, họ tên",
        radical: "夕 (Bộ Tịch) & 宀 (Bộ Miên)",
        radicalMeaning: "Đêm tối trong nhà cất tiếng gọi tên để nhận diện nhau",
        exampleCn: "你叫什么名字？",
        examplePinyin: "Nǐ jiào shénme míngzi?",
        exampleVi: "Bạn tên là gì?"
      },
      {
        id: "3-4",
        hanzi: "是",
        pinyin: "shì",
        partOfSpeech: "Động từ",
        meaningVi: "Là, đúng, phải",
        radical: "日 (Bộ Nhật)",
        radicalMeaning: "Mặt trời ngay thẳng, biểu thị chân lý đúng đắn và khẳng định sự thật",
        exampleCn: "我是越南人。",
        examplePinyin: "Wǒ shì Yuènán rén.",
        exampleVi: "Tôi là người Việt Nam."
      },
      {
        id: "3-5",
        hanzi: "人",
        pinyin: "rén",
        partOfSpeech: "Danh từ",
        meaningVi: "Người",
        radical: "人 (Bộ Nhân)",
        radicalMeaning: "Hình người với hai chân đứng thẳng vững vàng giữa trời đất",
        exampleCn: "中国人。",
        examplePinyin: "Zhōngguó rén.",
        exampleVi: "Người Trung Quốc."
      },
      {
        id: "3-6",
        hanzi: "的",
        pinyin: "de",
        partOfSpeech: "Trợ từ",
        meaningVi: "Của (trợ từ kết cấu sở hữu)",
        radical: "白 (Bộ Bạch)",
        radicalMeaning: "Biểu thị liên kết ngữ nghĩa giữa định ngữ và danh từ trung tâm",
        exampleCn: "这是我的书。",
        examplePinyin: "Zhè shì wǒ de shū.",
        exampleVi: "Đây là sách của tôi."
      },
      {
        id: "3-7",
        hanzi: "老师",
        pinyin: "lǎoshī",
        partOfSpeech: "Danh từ",
        meaningVi: "Giáo viên, thầy/cô giáo",
        radical: "老 (Bộ Lão) & 巾 (Bộ Cân)",
        radicalMeaning: "Bộ Lão chỉ bậc tiền bối đức cao vọng trọng dạy dỗ học trò",
        exampleCn: "王老师是汉语老师。",
        examplePinyin: "Wáng lǎoshī shì Hànyǔ lǎoshī.",
        exampleVi: "Thầy Vương là giáo viên tiếng Trung."
      },
      {
        id: "3-8",
        hanzi: "这",
        pinyin: "zhè",
        partOfSpeech: "Đại từ",
        meaningVi: "Đây, này (Mở rộng: 那 nà: kia, đó)",
        radical: "辶 (Bộ Xước)",
        radicalMeaning: "Chỉ định vị trí ở gần người nói; đối lập với 那 (nà: kia, đó)",
        exampleCn: "这是我的老师。",
        examplePinyin: "Zhè shì wǒ de lǎoshī.",
        exampleVi: "Đây là thầy giáo của tôi."
      },
      {
        id: "3-9",
        hanzi: "谁",
        pinyin: "shéi / shuí",
        partOfSpeech: "Đại từ",
        meaningVi: "Ai",
        radical: "讠 (Bộ Ngôn)",
        radicalMeaning: "Bộ Ngôn gắn với từ để hỏi danh tính con người",
        exampleCn: "他是谁？",
        examplePinyin: "Tā shì shéi?",
        exampleVi: "Anh ấy là ai?"
      },
      {
        id: "3-10",
        hanzi: "女朋友",
        pinyin: "nǚpéngyou",
        partOfSpeech: "Danh từ",
        meaningVi: "Bạn gái (Mở rộng: 男朋友 nánpéngyou: bạn trai)",
        radical: "女 (Bộ Nữ) & 月 (Bộ Nguyệt)",
        radicalMeaning: "Bằng hữu phái nữ thân thiết; mở rộng: 男朋友 (bạn trai)",
        exampleCn: "这是我女朋友。",
        examplePinyin: "Zhè shì wǒ nǚpéngyou.",
        exampleVi: "Đây là bạn gái tôi."
      },
      {
        id: "3-11",
        hanzi: "哪",
        pinyin: "nǎ",
        partOfSpeech: "Đại từ",
        meaningVi: "Nào",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Cái miệng cất lời tra vấn lựa chọn sự vật",
        exampleCn: "你是哪国人？",
        examplePinyin: "Nǐ shì nǎ guó rén?",
        exampleVi: "Bạn là người nước nào?"
      },
      {
        id: "3-12",
        hanzi: "国",
        pinyin: "guó",
        partOfSpeech: "Danh từ",
        meaningVi: "Nước, quốc gia",
        radical: "囗 (Bộ Vi)",
        radicalMeaning: "Bộ Vi bao bọc thành lũy bảo vệ giang sơn và ngọc báu của quốc gia",
        exampleCn: "中国很大。",
        examplePinyin: "Zhōngguó hěn dà.",
        exampleVi: "Trung Quốc rất lớn."
      },
      {
        id: "3-13",
        hanzi: "她",
        pinyin: "tā",
        partOfSpeech: "Đại từ",
        meaningVi: "Cô ấy, bà ấy",
        radical: "女 (Bộ Nữ)",
        radicalMeaning: "Bộ Nữ biểu thị đại từ ngôi thứ ba chỉ người phụ nữ",
        exampleCn: "她是我的同学。",
        examplePinyin: "Tā shì wǒ de tóngxué.",
        exampleVi: "Cô ấy là bạn học của tôi."
      },
      {
        id: "3-14",
        hanzi: "他",
        pinyin: "tā",
        partOfSpeech: "Đại từ",
        meaningVi: "Anh ấy, ông ấy",
        radical: "亻 (Bộ Nhân đứng)",
        radicalMeaning: "Bộ Nhân đứng biểu thị đại từ ngôi thứ ba chỉ nam giới",
        exampleCn: "他是中国人。",
        examplePinyin: "Tā shì Zhōngguó rén.",
        exampleVi: "Anh ấy là người Trung Quốc."
      },
      {
        id: "3-15",
        hanzi: "喂",
        pinyin: "wèi",
        partOfSpeech: "Thán từ",
        meaningVi: "Alo, này",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Tiếng gọi cất lên từ miệng khi nghe điện thoại",
        exampleCn: "喂，请问是谁？",
        examplePinyin: "Wèi, qǐngwèn shì shéi?",
        exampleVi: "Alo, xin hỏi ai đấy ạ?"
      },
      {
        id: "3-16",
        hanzi: "姐姐",
        pinyin: "jiějie",
        partOfSpeech: "Danh từ",
        meaningVi: "Chị gái",
        radical: "女 (Bộ Nữ)",
        radicalMeaning: "Người phụ nữ là chị ruột trong nhà",
        exampleCn: "我姐姐很漂亮。",
        examplePinyin: "Wǒ jiějie hěn piàoliang.",
        exampleVi: "Chị gái tôi rất xinh đẹp."
      },
      {
        id: "3-17",
        hanzi: "工作",
        pinyin: "gōngzuò",
        partOfSpeech: "Danh từ/Động từ",
        meaningVi: "Công việc, làm việc",
        radical: "亻 (Bộ Nhân đứng) & 工 (Bộ Công)",
        radicalMeaning: "Sức người kết hợp với công cụ tạo ra sản phẩm lao động",
        exampleCn: "你在哪儿工作？",
        examplePinyin: "Nǐ zài nǎr gōngzuò?",
        exampleVi: "Bạn làm việc ở đâu?"
      },
      {
        id: "3-18",
        hanzi: "还",
        pinyin: "hái",
        partOfSpeech: "Phó từ",
        meaningVi: "Còn, vẫn",
        radical: "辶 (Bộ Xước)",
        radicalMeaning: "Bước đi tiếp tục, biểu thị sự duy trì tiếp diễn",
        exampleCn: "我还可以。",
        examplePinyin: "Wǒ hái kěyǐ.",
        exampleVi: "Tôi vẫn ổn / vẫn bình thường."
      },
      {
        id: "3-19",
        hanzi: "忙",
        pinyin: "máng",
        partOfSpeech: "Tính từ",
        meaningVi: "Bận",
        radical: "忄 (Bộ Tâm đứng)",
        radicalMeaning: "Tâm trí bị cuốn đi trong bộn bề công việc",
        exampleCn: "你今天忙不忙？",
        examplePinyin: "Nǐ jīntiān máng bu máng?",
        exampleVi: "Hôm nay bạn có bận không?"
      },
      {
        id: "3-20",
        hanzi: "吗",
        pinyin: "ma",
        partOfSpeech: "Trợ từ",
        meaningVi: "Không, à (dùng trong câu hỏi)",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Đặt ở cuối câu dùng lời nói để tra vấn xác nhận",
        exampleCn: "你好吗？",
        examplePinyin: "Nǐ hǎo ma?",
        exampleVi: "Bạn có khỏe không?"
      },
      {
        id: "3-21",
        hanzi: "对",
        pinyin: "duì",
        partOfSpeech: "Tính từ",
        meaningVi: "Đúng",
        radical: "寸 (Bộ Thốn)",
        radicalMeaning: "Khuôn thước chuẩn mực đúng đắn",
        exampleCn: "你说得很对。",
        examplePinyin: "Nǐ shuō de hěn duì.",
        exampleVi: "Bạn nói rất đúng."
      },
      {
        id: "3-22",
        hanzi: "太",
        pinyin: "tài",
        partOfSpeech: "Phó từ",
        meaningVi: "Quá, lắm",
        radical: "大 (Bộ Đại)",
        radicalMeaning: "To lớn vượt bậc, nhấn mạnh mức độ cảm thán",
        exampleCn: "太好了！",
        examplePinyin: "Tài hǎo le!",
        exampleVi: "Tốt quá rồi!"
      },
      {
        id: "3-23",
        hanzi: "想",
        pinyin: "xiǎng",
        partOfSpeech: "Động từ",
        meaningVi: "Nhớ, muốn, nghĩ",
        radical: "心 (Bộ Tâm)",
        radicalMeaning: "Tấm lòng nhớ nhung, suy nghĩ mong muốn điều gì",
        exampleCn: "我想学汉语。",
        examplePinyin: "Wǒ xiǎng xué Hànyǔ.",
        exampleVi: "Tôi muốn học tiếng Trung."
      },
      {
        id: "3-24",
        hanzi: "再见",
        pinyin: "zàijiàn",
        partOfSpeech: "Động từ",
        meaningVi: "Tạm biệt",
        radical: "冂 (Bộ Quynh) & 见 (Bộ Kiến)",
        radicalMeaning: "再 (lại) + 见 (gặp): Hẹn gặp lại lần nữa",
        exampleCn: "老师，再见！",
        examplePinyin: "Lǎoshī, zàijiàn!",
        exampleVi: "Em chào tạm biệt thầy cô ạ!"
      }
    ],
    grammar: [
      {
        id: "g3-1",
        title: "1. Động từ hệ từ “是” (shì) — Câu chữ 是",
        formula: "Khẳng định: Chủ ngữ + 是 (shì) + Tân ngữ (Danh từ / Cụm danh từ)\nPhủ định: Chủ ngữ + 不是 (bú shì) + Tân ngữ",
        explanation:
          "Dùng để phán đoán, khẳng định người hoặc sự vật là ai, cái gì, thuộc quốc tịch, nghề nghiệp hay chủng loại nào. Hình thức phủ định là đặt “不” trước “是” thành “不是” (bú shì).",
        examples: [
          { hanzi: "我是越南人。", pinyin: "Wǒ shì Yuènán rén.", vietnamese: "Tôi là người Việt Nam." },
          { hanzi: "他是中文老师。", pinyin: "Tā shì Zhōngwén lǎoshī.", vietnamese: "Thầy ấy là giáo viên tiếng Trung." },
          { hanzi: "我老师不是法国人。", pinyin: "Wǒ lǎoshī bú shì Fǎguó rén.", vietnamese: "Thầy của tôi không phải là người Pháp." }
        ],
        note: 'Vì "是" (shì) mang thanh 4 nên khi phủ định "不是" nhớ đọc và viết biến điệu thành bú shì (thanh 2).'
      },
      {
        id: "g3-2",
        title: "2. Trợ từ kết cấu “的” (de) — Quan hệ sở hữu",
        formula: "Định ngữ (Chủ sở hữu) + 的 (de) + Trung tâm ngữ (Đối tượng sở hữu)",
        explanation:
          "Đứng giữa định ngữ (từ bổ nghĩa) và trung tâm ngữ (đối tượng chính) để biểu thị quan hệ sở hữu (“của”).",
        examples: [
          { hanzi: "你的名字", pinyin: "nǐ de míngzi", vietnamese: "Tên của bạn" },
          { hanzi: "白家月的老师", pinyin: "Bái Jiāyuè de lǎoshī", vietnamese: "Giáo viên của Bạch Gia Nguyệt" },
          { hanzi: "我的老师 → 我老师", pinyin: "wǒ de lǎoshī → wǒ lǎoshī", vietnamese: "Thầy giáo của tôi" },
          { hanzi: "你的同学 → 你同学", pinyin: "nǐ de tóngxué → nǐ tóngxué", vietnamese: "Bạn học của bạn" },
          { hanzi: "我的女朋友 → 我女朋友", pinyin: "wǒ de nǚpéngyou → wǒ nǚpéngyou", vietnamese: "Bạn gái của tôi" }
        ],
        note: 'Quy tắc lược bỏ "的": Nếu trước "的" là đại từ nhân xưng (我, 你, 他, 她...) và danh từ phía sau chỉ người, quan hệ thân thuộc (bố, mẹ, anh, chị) hoặc mối quan hệ thân thiết/gần gũi (thầy giáo, bạn bè), thì chữ "的" có thể lược bỏ.'
      },
      {
        id: "g3-3",
        title: "3. Câu hỏi đúng - sai với trợ từ ngữ khí “吗” (ma)",
        formula: "Câu trần thuật (Khẳng định / Phủ định) + 吗 (ma)？",
        explanation:
          "“吗” đặt ở cuối câu trần thuật để biến câu đó thành câu hỏi nghi vấn đúng - sai (người nghe thường trả lời bằng “đúng/phải” hoặc “không”), trật tự từ trong câu giữ nguyên.",
        examples: [
          { hanzi: "你工作还忙吗？", pinyin: "Nǐ gōngzuò hái máng ma?", vietnamese: "Công việc của bạn vẫn bận à?" },
          { hanzi: "你也是中国人吗？", pinyin: "Nǐ yě shì Zhōngguó rén ma?", vietnamese: "Bạn cũng là người Trung Quốc phải không?" },
          { hanzi: "你是他的中文老师吗？", pinyin: "Nǐ shì tā de Zhōngwén lǎoshī ma?", vietnamese: "Bạn là giáo viên tiếng Trung của anh ấy à?" }
        ],
        note: 'Cuối câu đã có "吗" thì tuyệt đối không dùng thêm các đại từ nghi vấn như 什么, 谁, 哪.'
      },
      {
        id: "g3-4",
        title: "4. Các mẫu câu hỏi với đại từ nghi vấn (什么, 谁, 哪)",
        formula:
          "Hỏi tên với “什么”: Chủ ngữ + 叫 + 什么 + 名字？\nHỏi người với “谁”: 这 / 那 / Chủ ngữ + 是 + 谁？\nHỏi quốc tịch với “哪”: Chủ ngữ + 是 + 哪 + 国人？",
        explanation:
          "Giữ nguyên trật tự ngữ pháp của câu trần thuật, chỉ cần thay từ để hỏi (什么 — cái gì, 谁 — ai, 哪 — nào) vào đúng vị trí của thông tin cần biết.",
        examples: [
          { hanzi: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", vietnamese: "Bạn tên là gì? (Hỏi tên với “什么”)" },
          { hanzi: "这是谁？", pinyin: "Zhè shì shéi?", vietnamese: "Đây là ai? (Hỏi người với “谁” — đọc shéi / shuí)" },
          { hanzi: "你女朋友是哪国人？", pinyin: "Nǐ nǚpéngyou shì nǎ guó rén?", vietnamese: "Bạn gái bạn là người nước nào? (Hỏi quốc tịch với “哪”)" }
        ],
        note: 'Câu hỏi dùng đại từ nghi vấn (什么, 谁, 哪) đã mang ý nghĩa nghi vấn rồi nên KHÔNG thêm "吗" ở cuối câu.'
      },
      {
        id: "g3-5",
        title: "5. Cấu trúc mức độ với phó từ “太” (tài)",
        formula: "Khẳng định / Cảm thán: 太 + Tính từ + 了！\nPhủ định: 不太 + Tính từ",
        explanation:
          "“太” đứng trước tính từ để biểu thị mức độ cao; dạng khẳng định thường đi cùng “了” ở cuối câu để cảm thán. Dạng phủ định dùng “不太” mang nghĩa “không... lắm”.",
        examples: [
          { hanzi: "我太忙了！", pinyin: "Wǒ tài máng le!", vietnamese: "Tôi bận quá đi mất!" },
          { hanzi: "我不太忙。", pinyin: "Wǒ bú tài máng.", vietnamese: "Tôi không bận lắm." }
        ],
        note: 'Chữ "太" (tài) mang thanh 4 nên khi phủ định "不太" đọc biến điệu thành bú tài, và dạng phủ định "不太 + Tính từ" không cần thêm "了" ở cuối câu.'
      }
    ],
    completionDrills: [
      {
        id: "cd3-1",
        context: "Lý Văn hỏi quốc tịch của bạn Trần Thiên Trung:",
        promptSpeaker: "Lý Văn",
        promptText: "你女朋友是哪国人？",
        promptPinyin: "Nǐ nǚpéngyou shì nǎ guó rén?",
        promptVi: "Bạn gái của bạn là người nước nào?",
        responseSpeaker: "Trần Thiên Trung",
        options: ["她是法国人。", "她叫安妮。", "她是老师。", "我没有女朋友。"],
        correctAnswer: "她是法国人。",
        expectedPinyin: "Tā shì Fǎguó rén.",
        expectedVi: "Cô ấy là người Pháp.",
        explanation: 'Hỏi "...是哪国人？" (là người nước nào?) thì câu trả lời chuẩn là "她是 + Tên nước + 人".'
      },
      {
        id: "cd3-2",
        context: "Bạch Gia Nguyệt chỉ vào người đứng cạnh và hỏi:",
        promptSpeaker: "Bạch Gia Nguyệt",
        promptText: "这是谁？",
        promptPinyin: "Zhè shì shéi?",
        promptVi: "Đây là ai vậy?",
        responseSpeaker: "Trần Thiên Trung",
        options: ["这是我女朋友。", "我是中国人。", "谢谢你！", "我不忙。"],
        correctAnswer: "这是我女朋友。",
        expectedPinyin: "Zhè shì wǒ nǚpéngyou.",
        expectedVi: "Đây là bạn gái của tôi.",
        explanation: 'Câu hỏi "这是谁？" hỏi về danh tính của người trước mắt, trả lời bằng "这是..."'
      }
    ]
  },
  {
    id: 4,
    titleCn: "我有两个孩子",
    titlePinyin: "Wǒ yǒu liǎng gè háizi",
    titleVi: "Bài 4: Tôi có hai đứa con",
    descriptionVi: "Diễn đạt sự sở hữu với 有/没有, cấu trúc số từ + lượng từ + danh từ, hỏi tuổi tác và trợ từ 呢.",
    dialogue: [
      { speaker: "刘明 (Lưu Minh)", hanzi: "一飞忙吗？", pinyin: "Yīfēi máng ma?", vietnamese: "Nhất Phi bận không?" },
      { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "她很忙。", pinyin: "Tā hěn máng.", vietnamese: "Cô ấy rất bận." },
      { speaker: "刘明 (Lưu Minh)", hanzi: "她有多少个学生？", pinyin: "Tā yǒu duōshao gè xuésheng?", vietnamese: "Cô ấy có bao nhiêu học sinh?" },
      { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "她有二十个学生。", pinyin: "Tā yǒu èrshí gè xuésheng.", vietnamese: "Cô ấy có 20 học sinh." }
    ],
    lessonTexts: [
      {
        id: "b4-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Lưu Minh hỏi thăm Vương Nhất Tuyết về công việc và số học sinh của Nhất Phi",
        lines: [
          { speaker: "刘明 (Lưu Minh)", hanzi: "一飞忙吗？", pinyin: "Yīfēi máng ma?", vietnamese: "Nhất Phi bận không?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "她很忙。", pinyin: "Tā hěn máng.", vietnamese: "Cô ấy rất bận." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "她有多少个学生？", pinyin: "Tā yǒu duōshao gè xuésheng?", vietnamese: "Cô ấy có bao nhiêu học sinh?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "她有二十个学生。", pinyin: "Tā yǒu èrshí gè xuésheng.", vietnamese: "Cô ấy có 20 học sinh." }
        ],
        trueFalseQuestions: [
          {
            id: "b4-t1-q1",
            statementCn: "一飞不太忙。",
            statementPinyin: "Yīfēi bú tài máng.",
            statementVi: "Nhất Phi không quá bận.",
            isCorrect: false,
            explanationVi: 'Sai. Vương Nhất Tuyết trả lời rõ: "她很忙" (Cô ấy rất bận).'
          },
          {
            id: "b4-t1-q2",
            statementCn: "一飞有二十个学生。",
            statementPinyin: "Yīfēi yǒu èrshí gè xuésheng.",
            statementVi: "Nhất Phi có 20 học sinh.",
            isCorrect: true,
            explanationVi: 'Đúng. Vương Nhất Tuyết nói: "她有二十个学生" (Cô ấy có 20 học sinh).'
          }
        ]
      },
      {
        id: "b4-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Vương Nhất Tuyết và Dương Đồng Lạc trò chuyện về anh chị em và các thành viên trong gia đình",
        lines: [
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "我有两个哥哥，你呢？", pinyin: "Wǒ yǒu liǎng gè gēge, nǐ ne?", vietnamese: "Tôi có 2 anh trai, bạn thì sao?" },
          { speaker: "杨同乐 (Dương Đồng Lạc)", hanzi: "我没有哥哥。", pinyin: "Wǒ méiyǒu gēge.", vietnamese: "Tôi không có anh trai." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "你家有几口人？", pinyin: "Nǐ jiā yǒu jǐ kǒu rén?", vietnamese: "Nhà bạn có mấy người?" },
          { speaker: "杨同乐 (Dương Đồng Lạc)", hanzi: "我家有四口人，爸爸、妈妈、妹妹和我。", pinyin: "Wǒ jiā yǒu sì kǒu rén, bàba, māma, mèimei hé wǒ.", vietnamese: "Nhà tôi có 4 người: bố, mẹ, em gái và tôi." }
        ],
        trueFalseQuestions: [
          {
            id: "b4-t2-q1",
            statementCn: "王一雪有两个哥哥。",
            statementPinyin: "Wáng Yīxuě yǒu liǎng gè gēge.",
            statementVi: "Vương Nhất Tuyết có 2 anh trai.",
            isCorrect: true,
            explanationVi: 'Đúng. Vương Nhất Tuyết nói: "我有两个哥哥" (Tôi có 2 anh trai).'
          },
          {
            id: "b4-t2-q2",
            statementCn: "杨同乐家有四口人，他有一个哥哥。",
            statementPinyin: "Yáng Tónglè jiā yǒu sì kǒu rén, tā yǒu yí gè gēge.",
            statementVi: "Nhà Dương Đồng Lạc có 4 người, anh ấy có một người anh trai.",
            isCorrect: false,
            explanationVi: 'Sai. Nhà Dương Đồng Lạc có 4 người gồm bố, mẹ, em gái và anh ấy; anh ấy nói rõ "我没有哥哥" (Tôi không có anh trai).'
          }
        ]
      },
      {
        id: "b4-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Dương Đồng Lạc hỏi thăm Vương Nhất Tuyết về hai người con của chị",
        lines: [
          { speaker: "杨同乐 (Dương Đồng Lạc)", hanzi: "这是您儿子吗？", pinyin: "Zhè shì nín érzi ma?", vietnamese: "Đây là con trai của chị à?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "是的，我有两个孩子，一个儿子，一个女儿。", pinyin: "Shì de, wǒ yǒu liǎng gè háizi, yí gè érzi, yí gè nǚ’ér.", vietnamese: "Đúng vậy, tôi có hai đứa con, một đứa con trai, một đứa con gái." },
          { speaker: "杨同乐 (Dương Đồng Lạc)", hanzi: "您儿子几岁？", pinyin: "Nín érzi jǐ suì?", vietnamese: "Con trai chị mấy tuổi?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "他今年五岁。", pinyin: "Tā jīnnián wǔ suì.", vietnamese: "Năm nay nó 5 tuổi." },
          { speaker: "杨同乐 (Dương Đồng Lạc)", hanzi: "您女儿多大？", pinyin: "Nín nǚ’ér duō dà?", vietnamese: "Con gái chị bao nhiêu tuổi?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "她今年十二。", pinyin: "Tā jīnnián shí’èr.", vietnamese: "Năm nay nó 12 tuổi." }
        ],
        trueFalseQuestions: [
          {
            id: "b4-t3-q1",
            statementCn: "王一雪有两个儿子。",
            statementPinyin: "Wáng Yīxuě yǒu liǎng gè érzi.",
            statementVi: "Vương Nhất Tuyết có hai người con trai.",
            isCorrect: false,
            explanationVi: 'Sai. Vương Nhất Tuyết có hai đứa con: một con trai và một con gái ("一个儿子，一个女儿").'
          },
          {
            id: "b4-t3-q2",
            statementCn: "王一雪的儿子今年五岁，女儿十二岁。",
            statementPinyin: "Wáng Yīxuě de érzi jīnnián wǔ suì, nǚ’ér shí’èr suì.",
            statementVi: "Con trai của Vương Nhất Tuyết năm nay 5 tuổi, con gái 12 tuổi.",
            isCorrect: true,
            explanationVi: 'Đúng. Trong bài khóa, con trai 5 tuổi ("他今年五岁") và con gái 12 tuổi ("她今年十二").'
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "4-1",
        hanzi: "有",
        pinyin: "yǒu",
        partOfSpeech: "Động từ",
        meaningVi: "Có (Phủ định: 没有 méiyǒu: không có)",
        radical: "月 (Bộ Nguyệt)",
        radicalMeaning: "Hình bàn tay cầm miếng thịt, biểu thị sự nắm giữ, sở hữu trong tay",
        exampleCn: "我有两个孩子。",
        examplePinyin: "Wǒ yǒu liǎng gè háizi.",
        exampleVi: "Tôi có hai đứa con."
      },
      {
        id: "4-2",
        hanzi: "多少",
        pinyin: "duōshao",
        partOfSpeech: "Đại từ",
        meaningVi: "Bao nhiêu (Mở rộng: 多 duō: nhiều; 少 shǎo: ít)",
        radical: "夕 (Bộ Tịch) & 小 (Bộ Tiểu)",
        radicalMeaning: "Nhiều (多) và ít (少) ghép lại tạo thành từ hỏi số lượng",
        exampleCn: "你们学校有多少个学生？",
        examplePinyin: "Nǐmen xuéxiào yǒu duōshao gè xuésheng?",
        exampleVi: "Trường các bạn có bao nhiêu học sinh?"
      },
      {
        id: "4-3",
        hanzi: "个",
        pinyin: "gè",
        partOfSpeech: "Lượng từ",
        meaningVi: "Cái, chiếc, người (lượng từ đa năng)",
        radical: "人 (Bộ Nhân)",
        radicalMeaning: "Hình người đứng lẻ loi, lượng từ phổ biến nhất cho người và vật",
        exampleCn: "一个学生。",
        examplePinyin: "Yí gè xuésheng.",
        exampleVi: "Một học sinh."
      },
      {
        id: "4-4",
        hanzi: "学生",
        pinyin: "xuésheng",
        partOfSpeech: "Danh từ",
        meaningVi: "Học sinh, sinh viên",
        radical: "子 (Bộ Tử) & 生 (Bộ Sinh)",
        radicalMeaning: "Đứa trẻ sinh ra để học tập và rèn luyện tri thức",
        exampleCn: "我们都是汉语学生。",
        examplePinyin: "Wǒmen dōu shì Hànyǔ xuésheng.",
        exampleVi: "Chúng tôi đều là sinh viên tiếng Trung."
      },
      {
        id: "4-5",
        hanzi: "哥哥",
        pinyin: "gēge",
        partOfSpeech: "Danh từ",
        meaningVi: "Anh trai",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Hình ảnh miệng cất tiếng hát ca vang, người anh cả trong nhà",
        exampleCn: "这是我哥哥。",
        examplePinyin: "Zhè shì wǒ gēge.",
        exampleVi: "Đây là anh trai tôi."
      },
      {
        id: "4-6",
        hanzi: "呢",
        pinyin: "ne",
        partOfSpeech: "Trợ từ",
        meaningVi: "Trợ từ nghi vấn đứng cuối câu (thì sao, đâu)",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Bộ Khẩu biểu thị âm ngữ khí hỏi han nhẹ nhàng cuối câu",
        exampleCn: "我有两个哥哥，你呢？",
        examplePinyin: "Wǒ yǒu liǎng gè gēge, nǐ ne?",
        exampleVi: "Tôi có hai người anh trai, còn bạn thì sao?"
      },
      {
        id: "4-7",
        hanzi: "家",
        pinyin: "jiā",
        partOfSpeech: "Danh từ",
        meaningVi: "Nhà, gia đình",
        radical: "宀 (Bộ Miên)",
        radicalMeaning: "Mái nhà che chở cho người và gia súc ấm cúng sum vầy",
        exampleCn: "你家有几口人？",
        examplePinyin: "Nǐ jiā yǒu jǐ kǒu rén?",
        exampleVi: "Nhà bạn có mấy người?"
      },
      {
        id: "4-8",
        hanzi: "几",
        pinyin: "jǐ",
        partOfSpeech: "Đại từ",
        meaningVi: "Mấy (hỏi số lượng nhỏ thường dưới 10)",
        radical: "几 (Bộ Kỷ)",
        radicalMeaning: "Hình chiếc bàn trà nhỏ, biểu thị con số ước lượng nhỏ",
        exampleCn: "你儿子几岁？",
        examplePinyin: "Nǐ érzi jǐ suì?",
        exampleVi: "Con trai bạn mấy tuổi?"
      },
      {
        id: "4-9",
        hanzi: "口",
        pinyin: "kǒu",
        partOfSpeech: "Lượng từ",
        meaningVi: "Lượng từ chỉ thành viên gia đình (miệng ăn)",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Hình cái miệng, đại diện cho từng nhân khẩu trong gia đình",
        exampleCn: "我家有四口人。",
        examplePinyin: "Wǒ jiā yǒu sì kǒu rén.",
        exampleVi: "Nhà tôi có bốn người."
      },
      {
        id: "4-10",
        hanzi: "爸爸",
        pinyin: "bàba",
        partOfSpeech: "Danh từ",
        meaningVi: "Bố, ba, cha",
        radical: "父 (Bộ Phụ)",
        radicalMeaning: "Hình ảnh người cha cầm chiếc roi chỉ dạy con cái trưởng thành",
        exampleCn: "我爸爸是老师。",
        examplePinyin: "Wǒ bàba shì lǎoshī.",
        exampleVi: "Bố tôi là giáo viên."
      },
      {
        id: "4-11",
        hanzi: "妈妈",
        pinyin: "māma",
        partOfSpeech: "Danh từ",
        meaningVi: "Mẹ, má",
        radical: "女 (Bộ Nữ)",
        radicalMeaning: "Bộ Nữ chỉ người phụ nữ hiền từ yêu thương con cái",
        exampleCn: "我妈妈很忙。",
        examplePinyin: "Wǒ māma hěn máng.",
        exampleVi: "Mẹ tôi rất bận."
      },
      {
        id: "4-12",
        hanzi: "妹妹",
        pinyin: "mèimei",
        partOfSpeech: "Danh từ",
        meaningVi: "Em gái",
        radical: "女 (Bộ Nữ)",
        radicalMeaning: "Bộ Nữ kết hợp với chữ 未 (chưa), chỉ em gái nhỏ tuổi chưa lớn",
        exampleCn: "我妹妹今年十岁。",
        examplePinyin: "Wǒ mèimei jīnnián shí suì.",
        exampleVi: "Em gái tôi năm nay 10 tuổi."
      },
      {
        id: "4-13",
        hanzi: "和",
        pinyin: "hé",
        partOfSpeech: "Liên từ",
        meaningVi: "Và, cùng",
        radical: "禾 (Bộ Hòa) & 口 (Bộ Khẩu)",
        radicalMeaning: "Cây lúa và cái miệng, biểu thị sự hòa thuận ấm no cùng nhau",
        exampleCn: "爸爸、妈妈和我。",
        examplePinyin: "Bàba, māma hé wǒ.",
        exampleVi: "Bố, mẹ và tôi."
      },
      {
        id: "4-14",
        hanzi: "孩子",
        pinyin: "háizi",
        partOfSpeech: "Danh từ",
        meaningVi: "Con cái, trẻ con",
        radical: "子 (Bộ Tử)",
        radicalMeaning: "Hình đứa trẻ sơ sinh đáng yêu ngây thơ",
        exampleCn: "我有两个孩子。",
        examplePinyin: "Wǒ yǒu liǎng gè háizi.",
        exampleVi: "Tôi có hai đứa con."
      },
      {
        id: "4-15",
        hanzi: "儿子",
        pinyin: "érzi",
        partOfSpeech: "Danh từ",
        meaningVi: "Con trai",
        radical: "儿 (Bộ Nhi) & 子 (Bộ Tử)",
        radicalMeaning: "Đứa con trai nhỏ trong nhà",
        exampleCn: "他儿子五岁。",
        examplePinyin: "Tā érzi wǔ suì.",
        exampleVi: "Con trai anh ấy 5 tuổi."
      },
      {
        id: "4-16",
        hanzi: "女儿",
        pinyin: "nǚ'ér",
        partOfSpeech: "Danh từ",
        meaningVi: "Con gái",
        radical: "女 (Bộ Nữ)",
        radicalMeaning: "Người con mang giới tính nữ trong gia đình",
        exampleCn: "我有一个女儿。",
        examplePinyin: "Wǒ yǒu yí gè nǚ’ér.",
        exampleVi: "Tôi có một cô con gái."
      },
      {
        id: "4-17",
        hanzi: "岁",
        pinyin: "suì",
        partOfSpeech: "Lượng từ",
        meaningVi: "Tuổi",
        radical: "山 (Bộ Sơn)",
        radicalMeaning: "Núi non đếm theo mùa năm tháng tích lũy tuổi đời",
        exampleCn: "他今年五岁。",
        examplePinyin: "Tā jīnnián wǔ suì.",
        exampleVi: "Năm nay cháu 5 tuổi."
      },
      {
        id: "4-18",
        hanzi: "今年",
        pinyin: "jīnnián",
        partOfSpeech: "Danh từ",
        meaningVi: "Năm nay",
        radical: "人 (Bộ Nhân) & 干 (Bộ Can)",
        radicalMeaning: "Năm hiện tại đang diễn ra",
        exampleCn: "今年我二十岁。",
        examplePinyin: "Jīnnián wǒ èrshí suì.",
        exampleVi: "Năm nay tôi 20 tuổi."
      }
    ],
    grammar: [
      {
        id: "g4-1",
        title: "1. Câu chữ “有” (Biểu thị sự sở hữu)",
        formula:
          "Khẳng định: Chủ ngữ + 有 (yǒu) + Tân ngữ\nPhủ định: Chủ ngữ + 没 / 没有 (méi / méiyǒu) + Tân ngữ",
        explanation:
          "Dùng để biểu thị người hoặc vật có/sở hữu một đối tượng nào đó. Dạng phủ định của “有” bắt buộc dùng “没” hoặc “没有”.",
        examples: [
          { hanzi: "他有二十个学生。", pinyin: "Tā yǒu èrshí gè xuésheng.", vietnamese: "Anh ấy có 20 học sinh." },
          { hanzi: "她有一个姐姐。", pinyin: "Tā yǒu yí gè jiějie.", vietnamese: "Cô ấy có một người chị gái." },
          { hanzi: "我没有哥哥。", pinyin: "Wǒ méiyǒu gēge.", vietnamese: "Tôi không có anh trai." }
        ],
        note: 'Phủ định của "有" luôn là "没有" (hoặc "没"), tuyệt đối KHÔNG dùng "不有".'
      },
      {
        id: "g4-2",
        title: "2. Cấu trúc “Số từ + Lượng từ + Danh từ” và phân biệt “二” (èr) với “两” (liǎng)",
        formula: "Số từ + Lượng từ (个, 口, 本...) + Danh từ",
        explanation:
          "Trong tiếng Trung, khi đếm số lượng người hoặc đồ vật, bắt buộc phải có lượng từ đứng giữa số từ và danh từ. Phân biệt số 2: dùng “二” (èr) khi đọc số đếm, số thứ tự, số phòng, số điện thoại, số tầng (十二 shí'èr = 12, 第二 dì-èr = thứ hai); dùng “两” (liǎng) khi biểu thị số lượng và đứng trực tiếp trước lượng từ (两个人, 两口人, 两本书).",
        examples: [
          { hanzi: "我有两个孩子。", pinyin: "Wǒ yǒu liǎng gè háizi.", vietnamese: "Tôi có hai đứa con." },
          { hanzi: "我家有四口人。", pinyin: "Wǒ jiā yǒu sì kǒu rén.", vietnamese: "Nhà tôi có 4 người (“口” là lượng từ chuyên dùng cho thành viên gia đình)." },
          { hanzi: "两本书", pinyin: "liǎng běn shū", vietnamese: "Hai quyển sách (dùng 两 trước lượng từ)" },
          { hanzi: "十二 / 第二", pinyin: "shí'èr / dì-èr", vietnamese: "Số 12 / Thứ hai (dùng 二 cho số đếm & số thứ tự)" }
        ],
        note: 'Đứng trực tiếp trước lượng từ (个, 口, 本...) luôn dùng "两" (liǎng), không dùng "二" (èr).'
      },
      {
        id: "g4-3",
        title: "3. Trợ từ ngữ khí “呢” (ne) — Hỏi tiếp thông tin",
        formula: "A……，B + 呢？ (A..., còn B thì sao?)",
        explanation:
          "Đặt ở cuối câu để hỏi tỉnh lược tiếp về một tình huống hoặc đối tượng vừa được nhắc tới trước đó mà không cần lặp lại toàn bộ câu hỏi.",
        examples: [
          { hanzi: "我有两个哥哥，你呢？", pinyin: "Wǒ yǒu liǎng gè gēge, nǐ ne?", vietnamese: "Tôi có hai người anh trai, còn bạn thì sao?" },
          { hanzi: "我是越南人，你呢？", pinyin: "Wǒ shì Yuènán rén, nǐ ne?", vietnamese: "Tôi là người Việt Nam, còn bạn thì sao?" }
        ],
        note: 'Trợ từ "呢" luôn đặt ngay sau danh từ hoặc đại từ cần hỏi tiếp.'
      },
      {
        id: "g4-4",
        title: "4. Cách hỏi về số lượng và tuổi tác",
        formula:
          "Hỏi số lượng: 几 (mấy — dưới 10) / 多少 (bao nhiêu — trên 10 hoặc không giới hạn)\nHỏi tuổi trẻ dưới 10 tuổi: Chủ ngữ + 几岁？\nHỏi tuổi người trên 10 tuổi: Chủ ngữ + 多大？",
        explanation:
          "Dùng “几” để hỏi số lượng nhỏ (thường dưới 10, sau 几 bắt buộc có lượng từ) và “多少” khi số lượng trên 10 hoặc chưa biết rõ. Hỏi tuổi trẻ em dưới 10 tuổi dùng “几岁？”, người lớn hơn hoặc trên 10 tuổi dùng “多大？”.",
        examples: [
          { hanzi: "你家有几口人？", pinyin: "Nǐ jiā yǒu jǐ kǒu rén?", vietnamese: "Nhà bạn có mấy người?" },
          { hanzi: "她有多少个学生？", pinyin: "Tā yǒu duōshao gè xuésheng?", vietnamese: "Cô ấy có bao nhiêu học sinh?" },
          { hanzi: "你儿子今年几岁？", pinyin: "Nǐ érzi jīnnián jǐ suì?", vietnamese: "Con trai chị năm nay mấy tuổi? (trẻ dưới 10 tuổi)" },
          { hanzi: "你女儿今年多大？", pinyin: "Nǐ nǚ'ér jīnnián duō dà?", vietnamese: "Con gái chị năm nay bao nhiêu tuổi? (trên 10 tuổi)" }
        ],
        note: 'Khi hỏi tuổi người lớn tuổi một cách kính trọng, người Trung Quốc còn dùng "您今年多大年纪？" hoặc "您高寿？".'
      },
      {
        id: "g4-5",
        title: "5. Quy tắc biến điệu của chữ “一” (yī)",
        formula:
          "Đứng một mình / số đếm / số thứ tự: đọc nguyên thanh 1 (yī)\n一 (yì) + Thanh 1 / Thanh 2 / Thanh 3\n一 (yí) + Thanh 4",
        explanation:
          "Chữ “一” có thanh gốc là thanh 1 (yī) khi đứng một mình, làm số đếm hoặc số thứ tự. Khi đứng trước âm tiết mang thanh 1, 2, 3 thì biến điệu đọc thành thanh 4 (yì); khi đứng trước âm tiết mang thanh 4 thì biến điệu đọc thành thanh 2 (yí).",
        examples: [
          { hanzi: "一天 / 一年 / 一口", pinyin: "yìtiān / yìnián / yìkǒu", vietnamese: "Một ngày / Một năm / Một miệng (trước thanh 1, 2, 3 đọc yì)" },
          { hanzi: "一个 / 一次 / 一共", pinyin: "yígè / yícì / yígòng", vietnamese: "Một cái / Một lần / Tổng cộng (trước thanh 4 đọc yí)" }
        ],
        note: 'Ví dụ chữ "个" (gè) vốn mang thanh 4 nên "一个" đọc biến điệu thành thanh 2 [yí gè].'
      }
    ],
    completionDrills: [
      {
        id: "cd4-1",
        context: "Vương Nhất Tuyết hỏi về gia đình Dương Đồng Lạc:",
        promptSpeaker: "Vương Nhất Tuyết",
        promptText: "我有两个哥哥，你呢？",
        promptPinyin: "Wǒ yǒu liǎng gè gēge, nǐ ne?",
        promptVi: "Tôi có hai người anh trai, còn bạn thì sao?",
        responseSpeaker: "Dương Đồng Lạc",
        options: ["我没有哥哥。", "我是中国人。", "今天星期四。", "不客气！"],
        correctAnswer: "我没有哥哥。",
        expectedPinyin: "Wǒ méiyǒu gēge.",
        expectedVi: "Tôi không có anh trai.",
        explanation: 'Khi được hỏi "你呢？" sau khi bạn kể về anh trai, bạn đối chiếu tình trạng gia đình mình: "我没有哥哥。"'
      },
      {
        id: "cd4-2",
        context: "Dương Đồng Lạc hỏi tuổi con trai của Vương Nhất Tuyết:",
        promptSpeaker: "Dương Đồng Lạc",
        promptText: "您儿子几岁？",
        promptPinyin: "Nín érzi jǐ suì?",
        promptVi: "Con trai chị mấy tuổi rồi?",
        responseSpeaker: "Vương Nhất Tuyết",
        options: ["他今年五岁。", "他有两个孩子。", "他不忙。", "他是学生。"],
        correctAnswer: "他今年五岁。",
        expectedPinyin: "Tā jīnnián wǔ suì.",
        expectedVi: "Năm nay cháu 5 tuổi.",
        explanation: 'Hỏi "几岁？" (mấy tuổi) dùng cho trẻ nhỏ dưới 10 tuổi, trả lời bằng "Số tuổi + 岁".'
      }
    ]
  },
  {
    id: 5,
    titleCn: "今天几月几号？",
    titlePinyin: "Jīntiān jǐ yuè jǐ hào?",
    titleVi: "Bài 5: Hôm nay là ngày bao nhiêu?",
    descriptionVi: "Cách nói ngày tháng năm, các thứ trong tuần, câu vị ngữ danh từ và động từ năng nguyện 会.",
    dialogue: [
      { speaker: "小丽 (Tiểu Lệ)", hanzi: "请问，今天几月几号？", pinyin: "Qǐngwèn, jīntiān jǐ yuè jǐ hào?", vietnamese: "Xin hỏi, hôm nay là ngày mấy tháng mấy?" },
      { speaker: "小刚 (Tiểu Cương)", hanzi: "今天 11 月 21 号（日）。", pinyin: "Jīntiān shíyī yuè èrshíyī hào (rì).", vietnamese: "Hôm nay là ngày 21 tháng 11." },
      { speaker: "小丽 (Tiểu Lệ)", hanzi: "明天星期几？", pinyin: "Míngtiān xīngqī jǐ?", vietnamese: "Ngày mai là thứ mấy?" },
      { speaker: "小刚 (Tiểu Cương)", hanzi: "星期日。明天我休息。", pinyin: "Xīngqīrì. Míngtiān wǒ xiūxi.", vietnamese: "Chủ nhật. Ngày mai tôi nghỉ." }
    ],
    lessonTexts: [
      {
        id: "b5-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Tiểu Lệ hỏi Tiểu Cương về ngày tháng hôm nay và thứ ngày mai",
        lines: [
          { speaker: "小丽 (Tiểu Lệ)", hanzi: "请问，今天几月几号？", pinyin: "Qǐngwèn, jīntiān jǐ yuè jǐ hào?", vietnamese: "Xin hỏi, hôm nay là ngày mấy tháng mấy?" },
          { speaker: "小刚 (Tiểu Cương)", hanzi: "今天 11 月 21 号（日）。", pinyin: "Jīntiān shíyī yuè èrshíyī hào (rì).", vietnamese: "Hôm nay là ngày 21 tháng 11." },
          { speaker: "小丽 (Tiểu Lệ)", hanzi: "明天星期几？", pinyin: "Míngtiān xīngqī jǐ?", vietnamese: "Ngày mai là thứ mấy?" },
          { speaker: "小刚 (Tiểu Cương)", hanzi: "星期日。明天我休息。", pinyin: "Xīngqīrì. Míngtiān wǒ xiūxi.", vietnamese: "Chủ nhật. Ngày mai tôi nghỉ." }
        ],
        trueFalseQuestions: [
          {
            id: "b5-t1-q1",
            statementCn: "今天是星期日。",
            statementPinyin: "Jīntiān shì xīngqīrì.",
            statementVi: "Hôm nay là Chủ nhật.",
            isCorrect: false,
            explanationVi: 'Sai. Tiểu Cương nói ngày mai mới là Chủ nhật ("明天星期几？ — 星期日"), nên hôm nay là thứ Bảy.'
          },
          {
            id: "b5-t1-q2",
            statementCn: "明天小刚休息。",
            statementPinyin: "Míngtiān Xiǎogāng xiūxi.",
            statementVi: "Ngày mai Tiểu Cương nghỉ ngơi.",
            isCorrect: true,
            explanationVi: 'Đúng. Tiểu Cương nói rõ: "明天我休息" (Ngày mai tôi nghỉ).'
          }
        ]
      },
      {
        id: "b5-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Tiểu Lệ hỏi Tiểu Cương về khả năng nấu ăn và các món anh ấy biết làm",
        lines: [
          { speaker: "小丽 (Tiểu Lệ)", hanzi: "你会做饭吗？", pinyin: "Nǐ huì zuò fàn ma?", vietnamese: "Bạn biết nấu ăn không?" },
          { speaker: "小刚 (Tiểu Cương)", hanzi: "我会做。", pinyin: "Wǒ huì zuò.", vietnamese: "Tôi có biết." },
          { speaker: "小丽 (Tiểu Lệ)", hanzi: "你会做什么？", pinyin: "Nǐ huì zuò shénme?", vietnamese: "Bạn biết nấu món gì?" },
          { speaker: "小刚 (Tiểu Cương)", hanzi: "我会做面条儿、饺子，也会做一些菜，星期天我也做饭。", pinyin: "Wǒ huì zuò miàntiáor, jiǎozi, yě huì zuò yìxiē cài, xīngqītiān wǒ yě zuò fàn.", vietnamese: "Tôi biết làm mì, sủi cảo, cũng biết nấu một vài món ăn, chủ nhật tôi cũng nấu cơm." }
        ],
        trueFalseQuestions: [
          {
            id: "b5-t2-q1",
            statementCn: "小刚不会做面条儿和饺子。",
            statementPinyin: "Xiǎogāng bú huì zuò miàntiáor hé jiǎozi.",
            statementVi: "Tiểu Cương không biết làm mì và sủi cảo.",
            isCorrect: false,
            explanationVi: 'Sai. Tiểu Cương nói: "我会做面条儿、饺子，也会做一些菜" (Tôi biết làm mì, sủi cảo và một vài món ăn).'
          },
          {
            id: "b5-t2-q2",
            statementCn: "星期天小刚也做饭。",
            statementPinyin: "Xīngqītiān Xiǎogāng yě zuò fàn.",
            statementVi: "Chủ nhật Tiểu Cương cũng nấu cơm.",
            isCorrect: true,
            explanationVi: 'Đúng. Câu cuối Tiểu Cương nói: "星期天我也做饭" (Chủ nhật tôi cũng nấu cơm).'
          }
        ]
      },
      {
        id: "b5-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Tiểu Lệ hỏi thăm Tiểu Cương tan làm và khen chiếc máy tính mới của anh ấy",
        lines: [
          { speaker: "小丽 (Tiểu Lệ)", hanzi: "小刚，你下班吗？", pinyin: "Xiǎogāng, nǐ xiàbān ma?", vietnamese: "Tiểu Cương, bạn tan làm chưa?" },
          { speaker: "小刚 (Tiểu Cương)", hanzi: "下班。", pinyin: "Xiàbān.", vietnamese: "Tan làm rồi." },
          { speaker: "小丽 (Tiểu Lệ)", hanzi: "这是你的新电脑吗？", pinyin: "Zhè shì nǐ de xīn diànnǎo ma?", vietnamese: "Đây là máy tính mới của bạn à?" },
          { speaker: "小刚 (Tiểu Cương)", hanzi: "是的，是我的新电脑。", pinyin: "Shì de, shì wǒ de xīn diànnǎo.", vietnamese: "Đúng vậy, là máy tính mới của tôi." },
          { speaker: "小丽 (Tiểu Lệ)", hanzi: "真好看！", pinyin: "Zhēn hǎokàn!", vietnamese: "Đẹp thật đấy!" },
          { speaker: "小刚 (Tiểu Cương)", hanzi: "我也很喜欢它。", pinyin: "Wǒ yě hěn xǐhuan tā.", vietnamese: "Tôi cũng rất thích nó." }
        ],
        trueFalseQuestions: [
          {
            id: "b5-t3-q1",
            statementCn: "小刚现在还在上班，没有下班。",
            statementPinyin: "Xiǎogāng xiànzài hái zài shàngbān, méiyǒu xiàbān.",
            statementVi: "Tiểu Cương hiện vẫn đang làm việc, chưa tan làm.",
            isCorrect: false,
            explanationVi: 'Sai. Khi Tiểu Lệ hỏi "你下班吗？", Tiểu Cương trả lời: "下班" (Tan làm rồi).'
          },
          {
            id: "b5-t3-q2",
            statementCn: "小刚很喜欢他的新电脑。",
            statementPinyin: "Xiǎogāng hěn xǐhuan tā de xīn diànnǎo.",
            statementVi: "Tiểu Cương rất thích chiếc máy tính mới của mình.",
            isCorrect: true,
            explanationVi: 'Đúng. Tiểu Cương khẳng định đó là máy tính mới của mình và nói: "我也很喜欢它" (Tôi cũng rất thích nó).'
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "5-1",
        hanzi: "今天",
        pinyin: "jīntiān",
        partOfSpeech: "Danh từ",
        meaningVi: "Hôm nay",
        radical: "人 (Bộ Nhân)",
        radicalMeaning: "Hiện tại ngay trước mắt đang diễn ra dưới bầu trời",
        exampleCn: "今天几月几号？",
        examplePinyin: "Jīntiān jǐ yuè jǐ hào?",
        exampleVi: "Hôm nay là ngày mấy tháng mấy?"
      },
      {
        id: "5-2",
        hanzi: "明天",
        pinyin: "míngtiān",
        partOfSpeech: "Danh từ",
        meaningVi: "Ngày mai",
        radical: "日 (Bộ Nhật) & 月 (Bộ Nguyệt)",
        radicalMeaning: "Mặt trời lặn rồi mặt trăng lên, mở ra bình minh ngày mai tươi sáng",
        exampleCn: "明天星期几？",
        examplePinyin: "Míngtiān xīngqī jǐ?",
        exampleVi: "Ngày mai là thứ mấy?"
      },
      {
        id: "5-3",
        hanzi: "号",
        pinyin: "hào",
        partOfSpeech: "Lượng từ",
        meaningVi: "Ngày (trong tháng), số",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Khẩu ngữ gọi tên các con số và ngày tháng",
        exampleCn: "今天 11 月 21 号。",
        examplePinyin: "Jīntiān shíyī yuè èrshíyī hào.",
        exampleVi: "Hôm nay là ngày 21 tháng 11."
      },
      {
        id: "5-4",
        hanzi: "月",
        pinyin: "yuè",
        partOfSpeech: "Danh từ",
        meaningVi: "Tháng, mặt trăng",
        radical: "月 (Bộ Nguyệt)",
        radicalMeaning: "Hình vầng trăng khuyết chu kỳ tuần hoàn một tháng",
        exampleCn: "一年有十二个月。",
        examplePinyin: "Yì nián yǒu shí’èr gè yuè.",
        exampleVi: "Một năm có mười hai tháng."
      },
      {
        id: "5-5",
        hanzi: "星期",
        pinyin: "xīngqī",
        partOfSpeech: "Danh từ",
        meaningVi: "Tuần, thứ",
        radical: "日 (Bộ Nhật) & 月 (Bộ Nguyệt)",
        radicalMeaning: "Chu kỳ các vì sao và tuần trăng chia thành 7 ngày",
        exampleCn: "一个星期有七天。",
        examplePinyin: "Yí gè xīngqī yǒu qī tiān.",
        exampleVi: "Một tuần có bảy ngày."
      },
      {
        id: "5-6",
        hanzi: "星期日",
        pinyin: "xīngqīrì",
        partOfSpeech: "Danh từ",
        meaningVi: "Chủ nhật (Từ đồng nghĩa: 星期天 xīngqītiān: chủ nhật)",
        radical: "日 (Bộ Nhật)",
        radicalMeaning: "Ngày của Mặt trời (Sunday); khẩu ngữ thường gọi 星期天 (xīngqītiān)",
        exampleCn: "星期日我不去学校。",
        examplePinyin: "Xīngqīrì wǒ bú qù xuéxiào.",
        exampleVi: "Chủ nhật tôi không đến trường."
      },
      {
        id: "5-7",
        hanzi: "休息",
        pinyin: "xiūxi",
        partOfSpeech: "Động từ",
        meaningVi: "Nghỉ ngơi",
        radical: "亻 (Bộ Nhân đứng) & 自 (Bộ Tự)",
        radicalMeaning: "Người dựa vào gốc cây (休), hít thở điều hòa (息) để lấy lại sức",
        exampleCn: "明天我休息。",
        examplePinyin: "Míngtiān wǒ xiūxi.",
        exampleVi: "Ngày mai tôi nghỉ ngơi."
      },
      {
        id: "5-8",
        hanzi: "会",
        pinyin: "huì",
        partOfSpeech: "Động từ năng nguyện",
        meaningVi: "Biết, có thể (qua học tập, rèn luyện)",
        radical: "人 (Bộ Nhân)",
        radicalMeaning: "Sự hội tụ tích lũy kiến thức và kỹ năng qua thực hành rèn luyện",
        exampleCn: "你会做饭吗？",
        examplePinyin: "Nǐ huì zuò fàn ma?",
        exampleVi: "Bạn biết nấu cơm không?"
      },
      {
        id: "5-9",
        hanzi: "做",
        pinyin: "zuò",
        partOfSpeech: "Động từ",
        meaningVi: "Làm, chế tạo",
        radical: "亻 (Bộ Nhân đứng)",
        radicalMeaning: "Sức người kết hợp với công cụ tạo tác làm nên sự việc",
        exampleCn: "你在做什么？",
        examplePinyin: "Nǐ zài zuò shénme?",
        exampleVi: "Bạn đang làm gì thế?"
      },
      {
        id: "5-10",
        hanzi: "做饭",
        pinyin: "zuò fàn",
        partOfSpeech: "Động từ",
        meaningVi: "Nấu cơm, nấu ăn",
        radical: "亻 (Bộ Nhân đứng) & 饣 (Bộ Thực)",
        radicalMeaning: "Bộ Thực nghĩa là thức ăn nuôi sống con người",
        exampleCn: "我妈妈在做饭。",
        examplePinyin: "Wǒ māma zài zuò fàn.",
        exampleVi: "Mẹ tôi đang nấu cơm."
      },
      {
        id: "5-11",
        hanzi: "面条儿",
        pinyin: "miàntiáor",
        partOfSpeech: "Danh từ",
        meaningVi: "Mì sợi",
        radical: "麦 (Bộ Mạch) & 木 (Bộ Mộc)",
        radicalMeaning: "Làm từ bột mì lúa mạch kéo sợi dài; thường uốn lưỡi âm nhi hóa (儿)",
        exampleCn: "我想吃面条儿。",
        examplePinyin: "Wǒ xiǎng chī miàntiáor.",
        exampleVi: "Tôi muốn ăn mì sợi."
      },
      {
        id: "5-12",
        hanzi: "饺子",
        pinyin: "jiǎozi",
        partOfSpeech: "Danh từ",
        meaningVi: "Sủi cảo, bánh chẻo",
        radical: "饣 (Bộ Thực) & 子 (Bộ Tử)",
        radicalMeaning: "Món ăn truyền thống của người phương Bắc Trung Quốc hình thỏi vàng may mắn",
        exampleCn: "中国人喜欢吃饺子。",
        examplePinyin: "Zhōngguó rén xǐhuan chī jiǎozi.",
        exampleVi: "Người Trung Quốc thích ăn sủi cảo."
      },
      {
        id: "5-13",
        hanzi: "一些",
        pinyin: "yìxiē",
        partOfSpeech: "Cụm số lượng từ",
        meaningVi: "Một ít, một vài",
        radical: "一 (Bộ Nhất) & 止 (Bộ Chỉ)",
        radicalMeaning: "Chỉ số lượng không xác định, một số lượng nhỏ",
        exampleCn: "我买了一些苹果。",
        examplePinyin: "Wǒ mǎi le yìxiē píngguǒ.",
        exampleVi: "Tôi đã mua một ít táo."
      },
      {
        id: "5-14",
        hanzi: "菜",
        pinyin: "cài",
        partOfSpeech: "Danh từ",
        meaningVi: "Món ăn, thức ăn, rau",
        radical: "艹 (Bộ Thảo)",
        radicalMeaning: "Bộ Thảo liên quan đến rau củ thảo mộc nấu thành món ăn ngon",
        exampleCn: "中国菜很好吃。",
        examplePinyin: "Zhōngguó cài hěn hǎochī.",
        exampleVi: "Món ăn Trung Quốc rất ngon."
      },
      {
        id: "5-15",
        hanzi: "下班",
        pinyin: "xiàbān",
        partOfSpeech: "Động từ",
        meaningVi: "Tan làm, hết giờ làm",
        radical: "一 (Bộ Nhất) & 王 (Bộ Ngọc)",
        radicalMeaning: "Kết thúc ca kíp làm việc trở về nhà nghỉ ngơi",
        exampleCn: "我下午五点下班。",
        examplePinyin: "Wǒ xiàwǔ wǔ diǎn xiàbān.",
        exampleVi: "Tôi tan làm lúc 5 giờ chiều."
      },
      {
        id: "5-16",
        hanzi: "新",
        pinyin: "xīn",
        partOfSpeech: "Tính từ",
        meaningVi: "Mới",
        radical: "斤 (Bộ Cân)",
        radicalMeaning: "Cái rìu đẵn củi tươi mới trên rừng",
        exampleCn: "这是我的新电脑。",
        examplePinyin: "Zhè shì wǒ de xīn diànnǎo.",
        exampleVi: "Đây là chiếc máy tính mới của tôi."
      },
      {
        id: "5-17",
        hanzi: "电脑",
        pinyin: "diànnǎo",
        partOfSpeech: "Danh từ",
        meaningVi: "Máy tính, máy vi tính",
        radical: "雨 (Bộ Vũ) trong 电 & 月 (Bộ Nhục) trong 脑",
        radicalMeaning: "Tia chớp trí tuệ như bộ não điện tử xử lý thông tin",
        exampleCn: "新电脑真好看。",
        examplePinyin: "Xīn diànnǎo zhēn hǎokàn.",
        exampleVi: "Máy tính mới đẹp thật đấy."
      },
      {
        id: "5-18",
        hanzi: "真",
        pinyin: "zhēn",
        partOfSpeech: "Phó từ",
        meaningVi: "Thật, rất",
        radical: "目 (Bộ Mục)",
        radicalMeaning: "Mắt nhìn rõ điều chân thực, dùng để cảm thán khen ngợi",
        exampleCn: "你真好！",
        examplePinyin: "Nǐ zhēn hǎo!",
        exampleVi: "Bạn thật tốt bụng!"
      },
      {
        id: "5-19",
        hanzi: "好看",
        pinyin: "hǎokàn",
        partOfSpeech: "Tính từ",
        meaningVi: "Đẹp, dễ nhìn",
        radical: "女 (Bộ Nữ) & 目 (Bộ Mục)",
        radicalMeaning: "Hảo (tốt) + Khán (nhìn) = đẹp mắt, ưa nhìn",
        exampleCn: "这件衣服真好看。",
        examplePinyin: "Zhè jiàn yīfu zhēn hǎokàn.",
        exampleVi: "Bộ quần áo này thật đẹp."
      },
      {
        id: "5-20",
        hanzi: "喜欢",
        pinyin: "xǐhuan",
        partOfSpeech: "Động từ",
        meaningVi: "Thích",
        radical: "口 (Bộ Khẩu) & 欠 (Bộ Khiếm)",
        radicalMeaning: "Miệng tươi cười reo vui khi gặp điều ưa thích",
        exampleCn: "我很喜欢学中文。",
        examplePinyin: "Wǒ hěn xǐhuan xué Zhōngwén.",
        exampleVi: "Tôi rất thích học tiếng Trung."
      },
      {
        id: "5-21",
        hanzi: "它",
        pinyin: "tā",
        partOfSpeech: "Đại từ",
        meaningVi: "Nó (chỉ đồ vật, con vật)",
        radical: "宀 (Bộ Miên)",
        radicalMeaning: "Đại từ nhân xưng ngôi thứ ba chỉ loài vật hoặc đồ vật",
        exampleCn: "它很好看，我很喜欢它。",
        examplePinyin: "Tā hěn hǎokàn, wǒ hěn xǐhuan tā.",
        exampleVi: "Nó rất đẹp, tôi rất thích nó."
      }
    ],
    grammar: [
      {
        id: "g5-1",
        title: "1. Cách biểu đạt ngày tháng, thứ, thời gian",
        formula: "Năm (年)  →  Tháng (月)  →  Ngày (号 / 日)  →  Thứ (星期...)",
        explanation:
          "Quy tắc sắp xếp thời gian trong tiếng Trung luôn đi từ đơn vị lớn đến đơn vị nhỏ: Năm → Tháng → Ngày → Thứ. Ngày trong văn nói thường dùng “号” (hào), còn trong văn viết trang trọng dùng “日” (rì).",
        examples: [
          { hanzi: "今天 11 月 21 号。", pinyin: "Jīntiān shíyī yuè èrshíyī hào.", vietnamese: "Hôm nay là ngày 21 tháng 11." },
          { hanzi: "明天是 2025 年 12 月 24 日，星期三。", pinyin: "Míngtiān shì èr líng èr wǔ nián shí'èr yuè èrshísì rì, xīngqīsān.", vietnamese: "Ngày mai là thứ Tư ngày 24 tháng 12 năm 2025." }
        ],
        note: 'Khi đọc năm ta đọc tách từng con số một (ví dụ: 2025 年 đọc là èr líng èr wǔ nián); Chủ nhật nói là 星期天 (văn nói) hoặc 星期日 (văn viết).'
      },
      {
        id: "g5-2",
        title: "2. Câu vị ngữ danh từ (名词谓语句)",
        formula: "Chủ ngữ + Danh từ / Cụm danh từ biểu thị thời gian, tuổi tác",
        explanation:
          "Là câu có vị ngữ trực tiếp do danh từ hoặc cụm danh từ đảm nhiệm (không cần dùng động từ “是”), thường dùng để nói về ngày tháng, thứ, thời gian, tuổi tác hoặc quê quán.",
        examples: [
          { hanzi: "今天 9 号。", pinyin: "Jīntiān jiǔ hào.", vietnamese: "Hôm nay ngày 9." },
          { hanzi: "明天星期天。", pinyin: "Míngtiān xīngqītiān.", vietnamese: "Ngày mai là Chủ nhật." },
          { hanzi: "我弟弟 17 岁。", pinyin: "Wǒ dìdi shíqī suì.", vietnamese: "Em trai tôi 17 tuổi." }
        ],
        note: 'Ở dạng phủ định của câu vị ngữ danh từ, ta thêm "不是" vào trước danh từ vị ngữ (ví dụ: 明天不是星期天).'
      },
      {
        id: "g5-3",
        title: "3. Động từ năng nguyện “会” (huì) — Biết / Có thể qua học tập",
        formula:
          "Khẳng định: Chủ ngữ + 会 (huì) + Động từ / Cụm động từ\nPhủ định: Chủ ngữ + 不会 (bú huì) + Động từ / Cụm động từ\nNghi vấn chính phản: Chủ ngữ + 会不会 + Động từ / Cụm động từ？",
        explanation:
          "Đứng trước động từ chính để biểu thị một kỹ năng mà bản thân biết làm nhờ thông qua học tập, rèn luyện.",
        examples: [
          { hanzi: "我会做包子。", pinyin: "Wǒ huì zuò bāozi.", vietnamese: "Tôi biết làm bánh bao." },
          { hanzi: "我不会做饭。", pinyin: "Wǒ bú huì zuò fàn.", vietnamese: "Tôi không biết nấu ăn." },
          { hanzi: "你会不会做面条儿？", pinyin: "Nǐ huì bu huì zuò miàntiáor?", vietnamese: "Bạn có biết làm mì không?" }
        ],
        note: 'Vì "会" (huì) mang thanh 4 nên dạng phủ định "不会" đọc biến điệu thành thanh 2 (bú huì).'
      },
      {
        id: "g5-4",
        title: "4. Câu hỏi nghi vấn chính phản (正反疑问句)",
        formula: "Chủ ngữ + Động từ / Tính từ + 不 (没) + Động từ / Tính từ + (Tân ngữ)？",
        explanation:
          "Là hình thức câu hỏi lặp lại dạng khẳng định và phủ định của động từ hoặc tính từ để hỏi đối phương; cuối câu KHÔNG dùng trợ từ “吗”.",
        examples: [
          { hanzi: "你做不做饭？", pinyin: "Nǐ zuò bu zuò fàn?", vietnamese: "Bạn có nấu cơm không?" },
          { hanzi: "你去不去学校？", pinyin: "Nǐ qù bu qù xuéxiào?", vietnamese: "Bạn có đi trường không?" }
        ],
        note: 'Khi đã dùng cấu trúc chính phản (V + 不 + V / Adj + 不 + Adj) thì tuyệt đối KHÔNG thêm "吗" ở cuối câu.'
      }
    ],
    completionDrills: [
      {
        id: "cd5-1",
        context: "Tiểu Lệ hỏi Tiểu Cương về lịch ngày mai:",
        promptSpeaker: "Tiểu Lệ",
        promptText: "明天星期几？",
        promptPinyin: "Míngtiān xīngqī jǐ?",
        promptVi: "Ngày mai là thứ mấy vậy?",
        responseSpeaker: "Tiểu Cương",
        options: ["星期日。明天我休息。", "我不去超市。", "我今年二十岁。", "他叫李文。"],
        correctAnswer: "星期日。明天我休息。",
        expectedPinyin: "Xīngqīrì. Míngtiān wǒ xiūxi.",
        expectedVi: "Chủ nhật. Ngày mai tôi nghỉ.",
        explanation: 'Hỏi "明天星期几？" hỏi về thứ, đáp án trực tiếp là "星期日" (hoặc 星期一, 星期二...).'
      },
      {
        id: "cd5-2",
        context: "Tiểu Lệ hỏi thăm tài nấu nướng của Tiểu Cương:",
        promptSpeaker: "Tiểu Lệ",
        promptText: "你会做饭吗？",
        promptPinyin: "Nǐ huì zuò fàn ma?",
        promptVi: "Bạn biết nấu cơm không?",
        responseSpeaker: "Tiểu Cương",
        options: ["我会做。", "我没有电脑。", "明天星期五。", "我不认识他。"],
        correctAnswer: "我会做。",
        expectedPinyin: "Wǒ huì zuò.",
        expectedVi: "Tôi có biết làm.",
        explanation: 'Hỏi "你会...吗？" thì trả lời khẳng định là "我会..." hoặc phủ định "我不会...".'
      }
    ]
  },
  {
    id: 6,
    titleCn: "你的手机号是多少？",
    titlePinyin: "Nǐ de shǒujī hào shì duōshao?",
    titleVi: "Bài 6: Số điện thoại của bạn là bao nhiêu?",
    descriptionVi: "Hỏi số điện thoại, quy tắc đọc số 1 là yāo, câu liên động và đại từ nghi vấn 怎么.",
    dialogue: [
      { speaker: "李文 (Lý Văn)", hanzi: "家月，你的手机号是多少？", pinyin: "Jiāyuè, nǐ de shǒujīhào shì duōshao?", vietnamese: "Gia Nguyệt, số điện thoại của bạn là bao nhiêu?" },
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我的手机号是 0932463321。", pinyin: "Wǒ de shǒujīhào shì líng jiǔ sān èr sì liù sān sān èr yāo.", vietnamese: "Số điện thoại của tôi là 0932463321." },
      { speaker: "李文 (Lý Văn)", hanzi: "我的手机号是 0932581127。", pinyin: "Wǒ de shǒujīhào shì líng jiǔ sān èr wǔ bā yāo yāo èr qī.", vietnamese: "Số điện thoại của tôi là 0932581127." },
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "好的。", pinyin: "Hǎo de.", vietnamese: "Được rồi." }
    ],
    lessonTexts: [
      {
        id: "b6-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Trong khuôn viên trường, Lý Văn xin số điện thoại của Bạch Gia Nguyệt",
        lines: [
          { speaker: "李文 (Lý Văn)", hanzi: "家月，你的手机号是多少？", pinyin: "Jiāyuè, nǐ de shǒujīhào shì duōshao?", vietnamese: "Gia Nguyệt, số điện thoại của bạn là bao nhiêu?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我的手机号是 0932463321。", pinyin: "Wǒ de shǒujīhào shì líng jiǔ sān èr sì liù sān sān èr yāo.", vietnamese: "Số điện thoại của tôi là 0932463321." },
          { speaker: "李文 (Lý Văn)", hanzi: "我的手机号是 0932581127。", pinyin: "Wǒ de shǒujīhào shì líng jiǔ sān èr wǔ bā yāo yāo èr qī.", vietnamese: "Số điện thoại của tôi là 0932581127." },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "好的。", pinyin: "Hǎo de.", vietnamese: "Được rồi." }
        ],
        trueFalseQuestions: [
          {
            id: "b6-t1-q1",
            statementCn: "白家月的手机号是 0932463321。",
            statementPinyin: "Bái Jiāyuè de shǒujīhào shì líng jiǔ sān èr sì liù sān sān èr yāo.",
            statementVi: "Số điện thoại của Bạch Gia Nguyệt là 0932463321.",
            isCorrect: true,
            explanationVi: 'Đúng. Bạch Gia Nguyệt nói rõ: "我的手机号是 0932463321".'
          },
          {
            id: "b6-t1-q2",
            statementCn: "李文没有告诉白家月他的手机号。",
            statementPinyin: "Lǐ Wén méiyǒu gàosu Bái Jiāyuè tā de shǒujīhào.",
            statementVi: "Lý Văn không nói số điện thoại của mình cho Bạch Gia Nguyệt.",
            isCorrect: false,
            explanationVi: "Sai. Lý Văn cũng cho Bạch Gia Nguyệt số điện thoại của mình là 0932581127."
          }
        ]
      },
      {
        id: "b6-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Trong lớp học, sau giờ tan học, Bạch Gia Nguyệt và Trần Thiên Trung trò chuyện",
        lines: [
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "家月，明天你去哪儿？", pinyin: "Jiāyuè, míngtiān nǐ qù nǎr?", vietnamese: "Gia Nguyệt, ngày mai bạn đi đâu?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我想去超市买东西。", pinyin: "Wǒ xiǎng qù chāoshì mǎi dōngxi.", vietnamese: "Tôi muốn đi siêu thị mua đồ." },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "你去超市买什么？", pinyin: "Nǐ qù chāoshì mǎi shénme?", vietnamese: "Bạn đi siêu thị mua gì?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我想买一些牛奶。", pinyin: "Wǒ xiǎng mǎi yìxiē niúnǎi.", vietnamese: "Tôi muốn mua một ít sữa." }
        ],
        trueFalseQuestions: [
          {
            id: "b6-t2-q1",
            statementCn: "白家月今天想去超市买东西。",
            statementPinyin: "Bái Jiāyuè jīntiān xiǎng qù chāoshì mǎi dōngxi.",
            statementVi: "Hôm nay Bạch Gia Nguyệt muốn đi siêu thị mua đồ.",
            isCorrect: false,
            explanationVi: 'Sai. Trần Thiên Trung hỏi "明天你去哪儿？" (Ngày mai bạn đi đâu?), nên Bạch Gia Nguyệt dự định đi siêu thị vào ngày mai.'
          },
          {
            id: "b6-t2-q2",
            statementCn: "白家月想去超市买一些牛奶。",
            statementPinyin: "Bái Jiāyuè xiǎng qù chāoshì mǎi yìxiē niúnǎi.",
            statementVi: "Bạch Gia Nguyệt muốn đi siêu thị mua một ít sữa.",
            isCorrect: true,
            explanationVi: 'Đúng. Khi Trần Thiên Trung hỏi mua gì, Bạch Gia Nguyệt trả lời: "我想买一些牛奶".'
          }
        ]
      },
      {
        id: "b6-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Ở nhà, cả gia đình Vương Nhất Tuyết đang thảo luận việc sắp xếp bữa tối cuối tuần",
        lines: [
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "星期天我们去哪儿吃晚饭？", pinyin: "Xīngqītiān wǒmen qù nǎr chī wǎnfàn?", vietnamese: "Chủ nhật chúng ta đi đâu ăn tối?" },
          { speaker: "刘明 (Lưu Minh)", hanzi: "我还想去西安饭店。", pinyin: "Wǒ hái xiǎng qù Xī’ān fàndiàn.", vietnamese: "Anh vẫn muốn đi nhà hàng Tây An." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "那边的包子非常好吃，我想吃包子。", pinyin: "Nàbiān de bāozi fēicháng hǎochī, wǒ xiǎng chī bāozi.", vietnamese: "Bánh bao ở đó rất ngon, em muốn ăn bánh bao." },
          { speaker: "刘小明 (Lưu Tiểu Minh)", hanzi: "妈妈，我想吃米饭，不想吃包子。", pinyin: "Māma, wǒ xiǎng chī mǐfàn, bù xiǎng chī bāozi.", vietnamese: "Mẹ ơi, con muốn ăn cơm, không muốn ăn bánh bao." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "好的。我们怎么去？", pinyin: "Hǎo de, wǒmen zěnme qù?", vietnamese: "Được thôi, chúng ta đi bằng cách nào?" },
          { speaker: "刘明 (Lưu Minh)", hanzi: "坐出租车去。", pinyin: "Zuò chūzūchē qù.", vietnamese: "Đi taxi." }
        ],
        trueFalseQuestions: [
          {
            id: "b6-t3-q1",
            statementCn: "刘小明也想吃包子。",
            statementPinyin: "Liú Xiǎomíng yě xiǎng chī bāozi.",
            statementVi: "Lưu Tiểu Minh cũng muốn ăn bánh bao.",
            isCorrect: false,
            explanationVi: 'Sai. Lưu Tiểu Minh nói rõ: "我想吃米饭，不想吃包子" (Con muốn ăn cơm, không muốn ăn bánh bao).'
          },
          {
            id: "b6-t3-q2",
            statementCn: "星期天他们坐出租车去西安饭店吃晚饭。",
            statementPinyin: "Xīngqītiān tāmen zuò chūzūchē qù Xī’ān fàndiàn chī wǎnfàn.",
            statementVi: "Chủ nhật họ đi taxi đến nhà hàng Tây An ăn tối.",
            isCorrect: true,
            explanationVi: 'Đúng. Lưu Minh đề nghị đến nhà hàng Tây An và trả lời cách đi là "坐出租车去" (Đi taxi).'
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "6-1",
        hanzi: "手机",
        pinyin: "shǒujī",
        partOfSpeech: "Danh từ",
        meaningVi: "Điện thoại di động",
        radical: "手 (Bộ Thủ) & 木 (Bộ Mộc)",
        radicalMeaning: "Thủ là bàn tay; cỗ máy tiện lợi cầm nắm trong lòng bàn tay",
        exampleCn: "这是我的新手机。",
        examplePinyin: "Zhè shì wǒ de xīn shǒujī.",
        exampleVi: "Đây là điện thoại mới của tôi."
      },
      {
        id: "6-2",
        hanzi: "电话",
        pinyin: "diànhuà",
        partOfSpeech: "Danh từ",
        meaningVi: "Điện thoại; cuộc gọi điện thoại",
        radical: "雨 (Bộ Vũ) & 讠 (Bộ Ngôn)",
        radicalMeaning: "Lời nói (ngôn) truyền đi bằng dòng điện (vũ/điện)",
        exampleCn: "请给我打电话。",
        examplePinyin: "Qǐng gěi wǒ dǎ diànhuà.",
        exampleVi: "Xin hãy gọi điện thoại cho tôi."
      },
      {
        id: "6-3",
        hanzi: "号",
        pinyin: "hào",
        partOfSpeech: "Lượng từ",
        meaningVi: "Số; số hiệu",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Miệng gọi tên số nhà, số điện thoại, số thứ tự",
        exampleCn: "你的手机号是多少？",
        examplePinyin: "Nǐ de shǒujīhào shì duōshao?",
        exampleVi: "Số điện thoại của bạn là bao nhiêu?"
      },
      {
        id: "6-4",
        hanzi: "去",
        pinyin: "qù",
        partOfSpeech: "Động từ",
        meaningVi: "Đi",
        radical: "厶 (Bộ Khứ)",
        radicalMeaning: "Rời vị trí hiện tại di chuyển đến địa điểm khác",
        exampleCn: "你去哪儿？",
        examplePinyin: "Nǐ qù nǎr?",
        exampleVi: "Bạn đi đâu thế?"
      },
      {
        id: "6-5",
        hanzi: "哪儿",
        pinyin: "nǎr",
        partOfSpeech: "Đại từ nghi vấn",
        meaningVi: "Đâu",
        radical: "口 (Bộ Khẩu) & 儿 (Bộ Nhi)",
        radicalMeaning: "Cái miệng cất lời hỏi địa điểm phương hướng",
        exampleCn: "你想去哪儿？",
        examplePinyin: "Nǐ xiǎng qù nǎr?",
        exampleVi: "Bạn muốn đi đâu?"
      },
      {
        id: "6-6",
        hanzi: "想",
        pinyin: "xiǎng",
        partOfSpeech: "Động từ năng nguyện",
        meaningVi: "Muốn",
        radical: "心 (Bộ Tâm)",
        radicalMeaning: "Tấm lòng suy nghĩ, nảy sinh ý muốn thực hiện",
        exampleCn: "我想去超市买东西。",
        examplePinyin: "Wǒ xiǎng qù chāoshì mǎi dōngxi.",
        exampleVi: "Tôi muốn đi siêu thị mua đồ."
      },
      {
        id: "6-7",
        hanzi: "超市",
        pinyin: "chāoshì",
        partOfSpeech: "Danh từ",
        meaningVi: "Siêu thị",
        radical: "走 (Bộ Tẩu) & 巾 (Bộ Cân)",
        radicalMeaning: "Thị trường mua sắm hiện đại rộng lớn đi lại tiện lợi",
        exampleCn: "学校附近有一个大超市。",
        examplePinyin: "Xuéxiào fùjìn yǒu yí gè dà chāoshì.",
        exampleVi: "Gần trường học có một siêu thị lớn."
      },
      {
        id: "6-8",
        hanzi: "买",
        pinyin: "mǎi",
        partOfSpeech: "Động từ",
        meaningVi: "Mua",
        radical: "乙 (Bộ Ất)",
        radicalMeaning: "Dùng tiền trao đổi lấy hàng hóa sở hữu",
        exampleCn: "你想买什么？",
        examplePinyin: "Nǐ xiǎng mǎi shénme?",
        exampleVi: "Bạn muốn mua gì?"
      },
      {
        id: "6-9",
        hanzi: "东西",
        pinyin: "dōngxi",
        partOfSpeech: "Danh từ",
        meaningVi: "Đồ; đồ vật",
        radical: "木 (Bộ Mộc) & 覀 (Bộ Á)",
        radicalMeaning: "Đông (đông phương) và Tây (tây phương) gộp lại thành mọi đồ vật bốn phương",
        exampleCn: "我去超市买东西。",
        examplePinyin: "Wǒ qù chāoshì mǎi dōngxi.",
        exampleVi: "Tôi đi siêu thị mua đồ."
      },
      {
        id: "6-10",
        hanzi: "些",
        pinyin: "xiē",
        partOfSpeech: "Lượng từ",
        meaningVi: "Một ít, một vài",
        radical: "止 (Bộ Chỉ) & 二 (Bộ Nhị)",
        radicalMeaning: "Chỉ số lượng ước chừng không đếm chi tiết",
        exampleCn: "我想买些苹果。",
        examplePinyin: "Wǒ xiǎng mǎi xiē píngguǒ.",
        exampleVi: "Tôi muốn mua một ít táo."
      },
      {
        id: "6-11",
        hanzi: "牛奶",
        pinyin: "niúnǎi",
        partOfSpeech: "Danh từ",
        meaningVi: "Sữa bò",
        radical: "牛 (Bộ Ngưu) & 女 (Bộ Nữ)",
        radicalMeaning: "Ngưu là con bò, Nãi là dòng sữa dinh dưỡng",
        exampleCn: "我每天喝牛奶。",
        examplePinyin: "Wǒ měitiān hē niúnǎi.",
        exampleVi: "Mỗi ngày tôi đều uống sữa bò."
      },
      {
        id: "6-12",
        hanzi: "吃",
        pinyin: "chī",
        partOfSpeech: "Động từ",
        meaningVi: "Ăn",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Cái miệng đưa thức ăn vào nhai nuốt",
        exampleCn: "你吃米饭吗？",
        examplePinyin: "Nǐ chī mǐfàn ma?",
        exampleVi: "Bạn có ăn cơm không?"
      },
      {
        id: "6-13",
        hanzi: "晚饭",
        pinyin: "wǎnfàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Bữa tối",
        radical: "日 (Bộ Nhật) & 饣 (Bộ Thực)",
        radicalMeaning: "Mặt trời lặn (vãn) dùng bữa cơm (thực) ấm cúng",
        exampleCn: "今天我们一起吃晚饭吧。",
        examplePinyin: "Jīntiān wǒmen yìqǐ chī wǎnfàn ba.",
        exampleVi: "Hôm nay chúng mình cùng ăn bữa tối nhé."
      },
      {
        id: "6-14",
        hanzi: "那边",
        pinyin: "nàbiān",
        partOfSpeech: "Đại từ chỉ nơi chốn",
        meaningVi: "Bên kia, chỗ đó",
        radical: "辶 (Bộ Xước)",
        radicalMeaning: "Chỉ về phía xa so với vị trí người nói",
        exampleCn: "那边有一家饭店。",
        examplePinyin: "Nàbiān yǒu yì jiā fàndiàn.",
        exampleVi: "Bên kia có một quán ăn."
      },
      {
        id: "6-15",
        hanzi: "包子",
        pinyin: "bāozi",
        partOfSpeech: "Danh từ",
        meaningVi: "Bánh bao",
        radical: "勹 (Bộ Bao) & 子 (Bộ Tử)",
        radicalMeaning: "Lớp vỏ bột gói bọc nhân thịt nóng hổi",
        exampleCn: "这个包子非常好吃。",
        examplePinyin: "Zhè gè bāozi fēicháng hǎochī.",
        exampleVi: "Chiếc bánh bao này rất ngon."
      },
      {
        id: "6-16",
        hanzi: "非常",
        pinyin: "fēicháng",
        partOfSpeech: "Phó từ",
        meaningVi: "Rất, vô cùng",
        radical: "非 (Bộ Phi) & 巾 (Bộ Cân)",
        radicalMeaning: "Vượt lên trên mức bình thường, cực kỳ đặc biệt",
        exampleCn: "他非常高兴。",
        examplePinyin: "Tā fēicháng gāoxìng.",
        exampleVi: "Anh ấy vô cùng vui vẻ."
      },
      {
        id: "6-17",
        hanzi: "好吃",
        pinyin: "hǎochī",
        partOfSpeech: "Tính từ",
        meaningVi: "Ngon",
        radical: "女 (Bộ Nữ) & 口 (Bộ Khẩu)",
        radicalMeaning: "Hảo (tốt) + Ngật (ăn) = món ăn ngon miệng",
        exampleCn: "中国菜非常好吃。",
        examplePinyin: "Zhōngguó cài fēicháng hǎochī.",
        exampleVi: "Món ăn Trung Quốc vô cùng ngon."
      },
      {
        id: "6-18",
        hanzi: "米饭",
        pinyin: "mǐfàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Cơm",
        radical: "米 (Bộ Mễ) & 饣 (Bộ Thực)",
        radicalMeaning: "Hạt gạo nấu chín thành cơm dẻo nuôi sống con người",
        exampleCn: "你想吃米饭还是包子？",
        examplePinyin: "Nǐ xiǎng chī mǐfàn háishì bāozi?",
        exampleVi: "Bạn muốn ăn cơm hay là bánh bao?"
      },
      {
        id: "6-19",
        hanzi: "怎么",
        pinyin: "zěnme",
        partOfSpeech: "Đại từ nghi vấn",
        meaningVi: "Thế nào, làm sao",
        radical: "心 (Bộ Tâm)",
        radicalMeaning: "Suy nghĩ tìm cách thức thực hiện hành động",
        exampleCn: "我们怎么去？",
        examplePinyin: "Wǒmen zěnme qù?",
        exampleVi: "Chúng ta đi bằng cách nào?"
      },
      {
        id: "6-20",
        hanzi: "坐",
        pinyin: "zuò",
        partOfSpeech: "Động từ",
        meaningVi: "Ngồi",
        radical: "土 (Bộ Thổ)",
        radicalMeaning: "Hai người ngồi tựa vững vàng trên mặt đất",
        exampleCn: "坐出租车。",
        examplePinyin: "Zuò chūzūchē.",
        exampleVi: "Đi xe taxi."
      },
      {
        id: "6-21",
        hanzi: "出租车",
        pinyin: "chūzūchē",
        partOfSpeech: "Danh từ",
        meaningVi: "Taxi",
        radical: "车 (Bộ Xa)",
        radicalMeaning: "Chiếc xe chở khách di chuyển theo yêu cầu",
        exampleCn: "前面有一辆出租车。",
        examplePinyin: "Qiánmiàn yǒu yí liàng chūzūchē.",
        exampleVi: "Phía trước có một chiếc xe taxi."
      }
    ],
    grammar: [
      {
        id: "g6-1",
        title: "1. Cách đọc số điện thoại",
        formula: "Mẫu câu hỏi: 你的手机号是多少？ (Số điện thoại của bạn là bao nhiêu?)",
        explanation:
          "Khi đọc các dãy số như số điện thoại, số phòng, số xe buýt, các chữ số được đọc tách rời từng số một theo thứ tự từ trái sang phải.",
        examples: [
          { hanzi: "你的手机号是多少？", pinyin: "Nǐ de shǒujī hào shì duōshao?", vietnamese: "Số điện thoại của bạn là bao nhiêu?" },
          {
            hanzi: "我的手机号是 0932463321。",
            pinyin: "Wǒ de shǒujī hào shì líng jiǔ sān èr sì liù sān sān èr yāo.",
            vietnamese: "Số điện thoại của tôi là 0932463321."
          }
        ],
        note: "Lưu ý đặc biệt: Số 1 trong dãy số điện thoại thường được đọc là yāo (thay vì yī) để tránh nhầm lẫn với số 7 (qī)."
      },
      {
        id: "g6-2",
        title: "2. Động từ năng nguyện “想” (xiǎng) — Muốn / Dự định",
        formula:
          "Khẳng định: Chủ ngữ + 想 (xiǎng) + Động từ / Cụm động từ\nPhủ định: Chủ ngữ + 不想 (bù xiǎng) + Động từ / Cụm động từ",
        explanation:
          "Đứng trước động từ khác để diễn tả ý muốn, nguyện vọng hoặc dự định làm một việc gì đó.",
        examples: [
          { hanzi: "我想去超市买东西。", pinyin: "Wǒ xiǎng qù chāoshì mǎi dōngxi.", vietnamese: "Tôi muốn đi siêu thị mua đồ." },
          { hanzi: "我妹妹不想休息。", pinyin: "Wǒ mèimei bù xiǎng xiūxi.", vietnamese: "Em gái tôi không muốn nghỉ ngơi." }
        ],
        note: 'Chữ "想" (xiǎng) mang thanh 3 nên khi phủ định "不想" giữ nguyên thanh 4 đọc là bù xiǎng.'
      },
      {
        id: "g6-3",
        title: "3. Câu liên động (连动句)",
        formula:
          "Biểu thị mục đích: Chủ ngữ + 去 / 到 + Địa điểm + Động từ (Mục đích)\nBiểu thị phương thức: Chủ ngữ + 坐 / 开 + Phương tiện + Đi đâu / Làm gì",
        explanation:
          "Là câu có hai hay nhiều cụm động từ cùng làm vị ngữ, diễn ra liên tiếp theo trật tự thời gian hoặc biểu thị quan hệ phương thức (đi bằng gì) và mục đích (đi đâu để làm gì).",
        examples: [
          { hanzi: "我想去超市买东西。", pinyin: "Wǒ xiǎng qù chāoshì mǎi dōngxi.", vietnamese: "Tôi muốn đi siêu thị mua đồ. (Biểu thị mục đích)" },
          { hanzi: "我们去西安饭店吃晚饭。", pinyin: "Wǒmen qù Xī’ān fàndiàn chī wǎnfàn.", vietnamese: "Chúng tôi đến quán Tây An ăn tối. (Biểu thị mục đích)" },
          { hanzi: "我们坐出租车去西安饭店。", pinyin: "Wǒmen zuò chūzūchē qù Xī’ān fàndiàn.", vietnamese: "Chúng tôi đi taxi đến quán Tây An. (Biểu thị phương thức)" }
        ],
        note: "Trong câu liên động, trật tự các cụm động từ luôn cố định: hành động xảy ra trước hoặc phương tiện đi lại luôn đặt trước hành động đích."
      },
      {
        id: "g6-4",
        title: "4. Đại từ nghi vấn “怎么” (zěnme) — Hỏi phương thức hành động",
        formula:
          "Hỏi phương thức: Chủ ngữ + 怎么 + Động từ / Cụm động từ？\nHỏi tình huống: Chủ ngữ + 怎么了？ (Bạn sao thế? / Có chuyện gì vậy?)",
        explanation:
          "“怎么” đứng trước động từ để hỏi về cách thức, phương pháp hoặc phương tiện thực hiện hành động. Ngoài ra còn dùng để hỏi về lý do hoặc tình huống phát sinh.",
        examples: [
          { hanzi: "我们怎么去？", pinyin: "Wǒmen zěnme qù?", vietnamese: "Chúng ta đi bằng cách nào?" },
          { hanzi: "你怎么去超市？", pinyin: "Nǐ zěnme qù chāoshì?", vietnamese: "Bạn đi siêu thị bằng cách nào?" },
          { hanzi: "你怎么不吃？", pinyin: "Nǐ zěnme bù chī?", vietnamese: "Sao bạn lại không ăn?" },
          { hanzi: "你怎么了？", pinyin: "Nǐ zěnme le?", vietnamese: "Bạn sao thế? / Có chuyện gì vậy?" }
        ],
        note: 'Đại từ "怎么" luôn đứng TRƯỚC động từ (怎么去, 怎么吃), không đặt cuối câu như tiếng Việt.'
      }
    ],
    completionDrills: [
      {
        id: "cd6-1",
        context: "Lý Văn xin số liên lạc của bạn học:",
        promptSpeaker: "Lý Văn",
        promptText: "你的手机号是多少？",
        promptPinyin: "Nǐ de shǒujīhào shì duōshao?",
        promptVi: "Số điện thoại của bạn là bao nhiêu?",
        responseSpeaker: "Bạch Gia Nguyệt",
        options: ["我的手机号是 0932463321。", "我是越南人。", "我想吃米饭。", "他在家。"],
        correctAnswer: "我的手机号是 0932463321。",
        expectedPinyin: "Wǒ de shǒujīhào shì líng jiǔ sān èr sì liù sān sān èr yāo.",
        expectedVi: "Số điện thoại của tôi là 0932463321.",
        explanation: 'Trả lời câu hỏi số điện thoại bằng mẫu câu "我的手机号是 + [dãy số]".'
      },
      {
        id: "cd6-2",
        context: "Hỏi phương tiện cùng đi ăn tối:",
        promptSpeaker: "Vương Nhất Tuyết",
        promptText: "我们怎么去？",
        promptPinyin: "Wǒmen zěnme qù?",
        promptVi: "Chúng ta đi bằng cách nào thế?",
        responseSpeaker: "Lưu Minh",
        options: ["坐出租车去。", "星期天去。", "很好吃。", "我叫刘明。"],
        correctAnswer: "坐出租车去。",
        expectedPinyin: "Zuò chūzūchē qù.",
        expectedVi: "Đi taxi đi.",
        explanation: 'Hỏi "怎么去？" hỏi về phương tiện đi lại, câu trả lời là "坐出租车去" (đi taxi) hoặc đi bộ/xe bus.'
      }
    ]
  },
  {
    id: 7,
    titleCn: "现在几点？",
    titlePinyin: "Xiànzài jǐ diǎn?",
    titleVi: "Bài 7: Bây giờ mấy giờ?",
    descriptionVi: "Hỏi đáp giờ giấc, các buổi trong ngày (sáng, trưa, tối), trợ từ đề nghị 吧 và trợ từ 呢.",
    dialogue: [
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "现在几点？", pinyin: "Xiànzài jǐ diǎn?", vietnamese: "Bây giờ mấy giờ rồi?" },
      { speaker: "安妮 (Annie)", hanzi: "早上八点四十。", pinyin: "Zǎoshang bā diǎn sìshí.", vietnamese: "8 giờ 40 phút sáng." },
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我上午十点十分有课。", pinyin: "Wǒ shàngwǔ shí diǎn shí fēn yǒu kè.", vietnamese: "Buổi sáng 10 giờ 10 phút tôi có tiết học." },
      { speaker: "安妮 (Annie)", hanzi: "好的，我们下午两点见吧。", pinyin: "Hǎo de, wǒmen xiàwǔ liǎng diǎn jiàn ba.", vietnamese: "Được rồi, chúng ta gặp nhau lúc 2 giờ chiều nhé." }
    ],
    lessonTexts: [
      {
        id: "b7-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Bạch Gia Nguyệt đang gọi điện thoại cho Annie",
        lines: [
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "现在几点？", pinyin: "Xiànzài jǐ diǎn?", vietnamese: "Bây giờ mấy giờ rồi?" },
          { speaker: "安妮 (Annie)", hanzi: "早上八点四十。", pinyin: "Zǎoshang bā diǎn sìshí.", vietnamese: "8 giờ 40 phút sáng." },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我上午十点十分有课。", pinyin: "Wǒ shàngwǔ shí diǎn shí fēn yǒu kè.", vietnamese: "Buổi sáng 10 giờ 10 phút tôi có tiết học." },
          { speaker: "安妮 (Annie)", hanzi: "好的，我们下午两点见吧。", pinyin: "Hǎo de, wǒmen xiàwǔ liǎng diǎn jiàn ba.", vietnamese: "Được rồi, chúng ta gặp nhau lúc 2 giờ chiều nhé." }
        ],
        trueFalseQuestions: [
          {
            id: "b7-t1-q1",
            statementCn: "白家月上午十点十分有课。",
            statementPinyin: "Bái Jiāyuè shàngwǔ shí diǎn shí fēn yǒu kè.",
            statementVi: "Bạch Gia Nguyệt có tiết học vào lúc 10 giờ 10 phút sáng.",
            isCorrect: true,
            explanationVi: 'Đúng. Bạch Gia Nguyệt nói: "我上午十点十分有课".'
          },
          {
            id: "b7-t1-q2",
            statementCn: "她们上午十点十分见面。",
            statementPinyin: "Tāmen shàngwǔ shí diǎn shí fēn jiànmiàn.",
            statementVi: "Họ gặp nhau lúc 10 giờ 10 phút sáng.",
            isCorrect: false,
            explanationVi: 'Sai. Annie hẹn gặp nhau lúc 2 giờ chiều ("我们下午两点见吧").'
          }
        ]
      },
      {
        id: "b7-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Trong khuôn viên trường, Lý Văn gặp Bạch Gia Nguyệt",
        lines: [
          { speaker: "李文 (Lý Văn)", hanzi: "下午我想去电影院看电影，你去吗？", pinyin: "Xiàwǔ wǒ xiǎng qù diànyǐngyuàn kàn diànyǐng, nǐ qù ma?", vietnamese: "Chiều nay tớ muốn đi rạp chiếu phim xem phim, bạn đi không?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我不想去，下午还有事。", pinyin: "Wǒ bù xiǎng qù, xiàwǔ hái yǒu shì.", vietnamese: "Tớ không muốn đi, chiều nay còn có việc." },
          { speaker: "李文 (Lý Văn)", hanzi: "好的，明天呢？", pinyin: "Hǎo de, míngtiān ne?", vietnamese: "Được thôi, thế ngày mai thì sao?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我明天下午两点还要上课呢，四点半下课。", pinyin: "Wǒ míngtiān xiàwǔ liǎng diǎn hái yào shàng kè ne, sì diǎn bàn xià kè.", vietnamese: "Chiều mai lúc 2 giờ tớ vẫn còn phải đi học, 4 giờ rưỡi tan học." }
        ],
        trueFalseQuestions: [
          {
            id: "b7-t2-q1",
            statementCn: "白家月今天下午和李文一起去看电影。",
            statementPinyin: "Bái Jiāyuè jīntiān xiàwǔ hé Lǐ Wén yìqǐ qù kàn diànyǐng.",
            statementVi: "Chiều nay Bạch Gia Nguyệt đi xem phim cùng Lý Văn.",
            isCorrect: false,
            explanationVi: 'Sai. Bạch Gia Nguyệt từ chối: "我不想去，下午还有事" (Tớ không muốn đi, chiều nay còn có việc).'
          },
          {
            id: "b7-t2-q2",
            statementCn: "白家月明天下午四点半下课。",
            statementPinyin: "Bái Jiāyuè míngtiān xiàwǔ sì diǎn bàn xià kè.",
            statementVi: "Chiều mai Bạch Gia Nguyệt tan học lúc 4 giờ rưỡi.",
            isCorrect: true,
            explanationVi: 'Đúng. Cô ấy nói: "我明天下午两点还要上课呢，四点半下课".'
          }
        ]
      },
      {
        id: "b7-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Vương Nhất Tuyết đang gọi điện cho Lưu Minh ở văn phòng",
        lines: [
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "喂，你在哪儿呢？", pinyin: "Wèi, nǐ zài nǎr ne?", vietnamese: "Alô, anh đang ở đâu vậy?" },
          { speaker: "刘明 (Lưu Minh)", hanzi: "我在家里呢。", pinyin: "Wǒ zài jiāli ne.", vietnamese: "Anh đang ở nhà." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "我晚上六点半下班。", pinyin: "Wǒ wǎnshang liù diǎn bàn xiàbān.", vietnamese: "Buổi tối 6 giờ rưỡi em tan làm." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "我八点去医院上班。", pinyin: "Wǒ bā diǎn qù yīyuàn shàngbān.", vietnamese: "8 giờ anh đi bệnh viện làm việc." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "好的，你去店里买些菜吧。", pinyin: "Hǎo de, nǐ qù diàn lǐ mǎi xiē cài ba.", vietnamese: "Vâng, anh đi cửa hàng mua ít rau đi nhé." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "好，我十分钟后去。", pinyin: "Hǎo, wǒ shí fēnzhōng hòu qù.", vietnamese: "Được, 10 phút nữa anh đi." }
        ],
        trueFalseQuestions: [
          {
            id: "b7-t3-q1",
            statementCn: "刘明现在在医院上班。",
            statementPinyin: "Liú Míng xiànzài zài yīyuàn shàngbān.",
            statementVi: "Hiện tại Lưu Minh đang làm việc ở bệnh viện.",
            isCorrect: false,
            explanationVi: 'Sai. Lưu Minh nói hiện tại anh đang ở nhà ("我在家里呢"), 8 giờ mới đi bệnh viện làm việc.'
          },
          {
            id: "b7-t3-q2",
            statementCn: "刘明十分钟后去店里买菜。",
            statementPinyin: "Liú Míng shí fēnzhōng hòu qù diàn lǐ mǎi cài.",
            statementVi: "10 phút nữa Lưu Minh sẽ đi cửa hàng mua rau.",
            isCorrect: true,
            explanationVi: 'Đúng. Lưu Minh đáp lại lời dặn của Vương Nhất Tuyết: "好，我十分钟后去".'
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "7-1",
        hanzi: "现在",
        pinyin: "xiànzài",
        partOfSpeech: "Danh từ",
        meaningVi: "Bây giờ, hiện tại",
        radical: "王 (Bộ Ngọc) & 见 (Bộ Kiến)",
        radicalMeaning: "Viên ngọc hiển lộ thấy rõ ngay trước mắt tại thời điểm này",
        exampleCn: "现在几点？",
        examplePinyin: "Xiànzài jǐ diǎn?",
        exampleVi: "Bây giờ là mấy giờ?"
      },
      {
        id: "7-2",
        hanzi: "点",
        pinyin: "diǎn",
        partOfSpeech: "Lượng từ",
        meaningVi: "Giờ (đơn vị chỉ giờ)",
        radical: "灬 (Bộ Hỏa)",
        radicalMeaning: "Chấm lửa tí tách nhỏ giọt định vị từng nấc thời gian",
        exampleCn: "现在八点。",
        examplePinyin: "Xiànzài bā diǎn.",
        exampleVi: "Bây giờ là tám giờ."
      },
      {
        id: "7-3",
        hanzi: "早上",
        pinyin: "zǎoshang",
        partOfSpeech: "Danh từ",
        meaningVi: "Buổi sáng (sớm)",
        radical: "日 (Bộ Nhật)",
        radicalMeaning: "Mặt trời ló rạng sớm ban mai trên ngọn cây",
        exampleCn: "早上好！",
        examplePinyin: "Zǎoshang hǎo!",
        exampleVi: "Chào buổi sáng!"
      },
      {
        id: "7-4",
        hanzi: "上午",
        pinyin: "shàngwǔ",
        partOfSpeech: "Danh từ",
        meaningVi: "Buổi sáng (trước 12h)",
        radical: "一 (Bộ Nhất) & 十 (Bộ Thập)",
        radicalMeaning: "Khoảng thời gian trước khi mặt trời chạm đỉnh trưa",
        exampleCn: "上午我有汉语课。",
        examplePinyin: "Shàngwǔ wǒ yǒu Hànyǔ kè.",
        exampleVi: "Buổi sáng tôi có tiết học tiếng Trung."
      },
      {
        id: "7-5",
        hanzi: "分",
        pinyin: "fēn",
        partOfSpeech: "Lượng từ",
        meaningVi: "Phút",
        radical: "刀 (Bộ Đao)",
        radicalMeaning: "Con dao cắt chia nhỏ một giờ ra làm 60 phần",
        exampleCn: "八点十分。",
        examplePinyin: "Bā diǎn shí fēn.",
        exampleVi: "Tám giờ mười phút."
      },
      {
        id: "7-6",
        hanzi: "课",
        pinyin: "kè",
        partOfSpeech: "Danh từ",
        meaningVi: "Bài học; tiết học",
        radical: "讠 (Bộ Ngôn)",
        radicalMeaning: "Lời giảng dạy truyền đạt tri thức của thầy cô",
        exampleCn: "今天你有几节课？",
        examplePinyin: "Jīntiān nǐ yǒu jǐ jié kè?",
        exampleVi: "Hôm nay bạn có mấy tiết học?"
      },
      {
        id: "7-7",
        hanzi: "下午",
        pinyin: "xiàwǔ",
        partOfSpeech: "Danh từ",
        meaningVi: "Buổi chiều",
        radical: "一 (Bộ Nhất)",
        radicalMeaning: "Khoảng thời gian sau 12 giờ trưa đến khi hoàng hôn buông xuống",
        exampleCn: "下午两点见。",
        examplePinyin: "Xiàwǔ liǎng diǎn jiàn.",
        exampleVi: "Hẹn gặp lúc 2 giờ chiều."
      },
      {
        id: "7-8",
        hanzi: "见",
        pinyin: "jiàn",
        partOfSpeech: "Động từ",
        meaningVi: "Gặp",
        radical: "见 (Bộ Kiến)",
        radicalMeaning: "Đôi mắt mở to nhìn thấy và gặp gỡ trực tiếp",
        exampleCn: "明天见！",
        examplePinyin: "Míngtiān jiàn!",
        exampleVi: "Ngày mai gặp nhé!"
      },
      {
        id: "7-9",
        hanzi: "吧",
        pinyin: "ba",
        partOfSpeech: "Trợ từ ngữ khí",
        meaningVi: "Dùng cuối câu để biểu thị đề nghị, bàn bạc, khuyên nhủ, yêu cầu",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Lời nói dịu dàng mang tính rủ rê, thương lượng, khuyên nhủ",
        exampleCn: "我们去吃晚饭吧。",
        examplePinyin: "Wǒmen qù chī wǎnfàn ba.",
        exampleVi: "Chúng mình đi ăn tối đi."
      },
      {
        id: "7-10",
        hanzi: "电影院",
        pinyin: "diànyǐngyuàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Rạp chiếu phim",
        radical: "阝 (Bộ Phụ) trong 院",
        radicalMeaning: "Tòa nhà khuôn viên dành riêng để chiếu phim ảnh",
        exampleCn: "电影院在哪儿？",
        examplePinyin: "Diànyǐngyuàn zài nǎr?",
        exampleVi: "Rạp chiếu phim ở đâu thế?"
      },
      {
        id: "7-11",
        hanzi: "看",
        pinyin: "kàn",
        partOfSpeech: "Động từ",
        meaningVi: "Xem, nhìn, đọc",
        radical: "目 (Bộ Mục)",
        radicalMeaning: "Bàn tay giơ lên che trán chăm chú nhìn ngắm",
        exampleCn: "你看那个人是谁？",
        examplePinyin: "Nǐ kàn nà gè rén shì shéi?",
        exampleVi: "Bạn xem người đằng kia là ai?"
      },
      {
        id: "7-12",
        hanzi: "电影",
        pinyin: "diànyǐng",
        partOfSpeech: "Danh từ",
        meaningVi: "Phim",
        radical: "雨 (Bộ Vũ) & 彡 (Bộ Sam)",
        radicalMeaning: "Hình bóng sống động chiếu rọi bằng tia sáng điện tử",
        exampleCn: "我想看中国电影。",
        examplePinyin: "Wǒ xiǎng kàn Zhōngguó diànyǐng.",
        exampleVi: "Tôi muốn xem phim Trung Quốc."
      },
      {
        id: "7-13",
        hanzi: "事",
        pinyin: "shì",
        partOfSpeech: "Danh từ",
        meaningVi: "Việc, chuyện",
        radical: "亅 (Bộ Quyết)",
        radicalMeaning: "Bàn tay cầm bút ghi chép việc công, công việc sự vụ",
        exampleCn: "你有什么事吗？",
        examplePinyin: "Nǐ yǒu shénme shì ma?",
        exampleVi: "Bạn có chuyện gì không?"
      },
      {
        id: "7-14",
        hanzi: "上课",
        pinyin: "shàngkè",
        partOfSpeech: "Động từ",
        meaningVi: "Lên lớp, đi học",
        radical: "讠 (Bộ Ngôn)",
        radicalMeaning: "Đến giờ bắt đầu tiết học nghe giảng",
        exampleCn: "我们八点上课。",
        examplePinyin: "Wǒmen bā diǎn shàngkè.",
        exampleVi: "Tám giờ chúng tôi lên lớp."
      },
      {
        id: "7-15",
        hanzi: "呢",
        pinyin: "ne",
        partOfSpeech: "Trợ từ ngữ khí",
        meaningVi: "Trợ từ cuối câu, nhấn mạnh/tiếp nối",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Biểu thị ngữ khí tiếp nối sự tình hoặc nhấn mạnh đang xảy ra",
        exampleCn: "你在看电影呢？",
        examplePinyin: "Nǐ zài kàn diànyǐng ne?",
        exampleVi: "Bạn đang xem phim đấy à?"
      },
      {
        id: "7-16",
        hanzi: "半",
        pinyin: "bàn",
        partOfSpeech: "Số từ",
        meaningVi: "Một nửa",
        radical: "十 (Bộ Thập)",
        radicalMeaning: "Chia một vật làm hai phần đều nhau, chỉ 30 phút (nửa giờ)",
        exampleCn: "两点半。",
        examplePinyin: "Liǎng diǎn bàn.",
        exampleVi: "Hai giờ rưỡi."
      },
      {
        id: "7-17",
        hanzi: "下课",
        pinyin: "xiàkè",
        partOfSpeech: "Động từ",
        meaningVi: "Tan học",
        radical: "一 (Bộ Nhất) & 讠 (Bộ Ngôn)",
        radicalMeaning: "Kết thúc giờ giảng bài của giáo viên",
        exampleCn: "我们十一点下课。",
        examplePinyin: "Wǒmen shíyī diǎn xiàkè.",
        exampleVi: "Chúng tôi mười một giờ tan học."
      },
      {
        id: "7-18",
        hanzi: "在",
        pinyin: "zài",
        partOfSpeech: "Động từ",
        meaningVi: "Ở, tại",
        radical: "土 (Bộ Thổ)",
        radicalMeaning: "Cây cỏ sinh sôi tồn tại trên mảnh đất, biểu thị nơi chốn địa điểm",
        exampleCn: "他在家吗？",
        examplePinyin: "Tā zài jiā ma?",
        exampleVi: "Anh ấy có ở nhà không?"
      },
      {
        id: "7-19",
        hanzi: "家",
        pinyin: "jiā",
        partOfSpeech: "Danh từ",
        meaningVi: "Nhà, gia đình",
        radical: "宀 (Bộ Miên)",
        radicalMeaning: "Mái nhà sum vầy yêu thương che nắng che mưa",
        exampleCn: "我想回家。",
        examplePinyin: "Wǒ xiǎng huí jiā.",
        exampleVi: "Tôi muốn về nhà."
      },
      {
        id: "7-20",
        hanzi: "里",
        pinyin: "lǐ / li",
        partOfSpeech: "Danh từ / phương vị từ",
        meaningVi: "Bên trong",
        radical: "里 (Bộ Lý)",
        radicalMeaning: "Bên trong làng xóm thửa ruộng, chỉ phương vị bên trong",
        exampleCn: "他在家里看书。",
        examplePinyin: "Tā zài jiā lǐ kàn shū.",
        exampleVi: "Anh ấy đang đọc sách ở trong nhà."
      },
      {
        id: "7-21",
        hanzi: "晚上",
        pinyin: "wǎnshang",
        partOfSpeech: "Danh từ",
        meaningVi: "Buổi tối",
        radical: "日 (Bộ Nhật)",
        radicalMeaning: "Mặt trời lặn xuống, màn đêm bao phủ",
        exampleCn: "今天晚上你忙不忙？",
        examplePinyin: "Jīntiān wǎnshang nǐ máng bu máng?",
        exampleVi: "Tối nay bạn có bận không?"
      },
      {
        id: "7-22",
        hanzi: "医院",
        pinyin: "yīyuàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Bệnh viện",
        radical: "匚 (Bộ Phương) & 阝 (Bộ Phụ)",
        radicalMeaning: "Nơi tập hợp y bác sĩ cứu chữa người bệnh",
        exampleCn: "他在医院工作。",
        examplePinyin: "Tā zài yīyuàn gōngzuò.",
        exampleVi: "Anh ấy làm việc ở bệnh viện."
      },
      {
        id: "7-23",
        hanzi: "上班",
        pinyin: "shàngbān",
        partOfSpeech: "Động từ",
        meaningVi: "Đi làm",
        radical: "一 (Bộ Nhất) & 王 (Bộ Ngọc)",
        radicalMeaning: "Đến cơ quan bắt đầu ca làm việc",
        exampleCn: "我早上八点上班。",
        examplePinyin: "Wǒ zǎoshang bā diǎn shàngbān.",
        exampleVi: "Tôi đi làm lúc 8 giờ sáng."
      },
      {
        id: "7-24",
        hanzi: "店",
        pinyin: "diàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Cửa hàng, tiệm",
        radical: "广 (Bộ Quảng)",
        radicalMeaning: "Mái nhà rộng mở bày bán hàng hóa giao thương",
        exampleCn: "这家店的东西很好。",
        examplePinyin: "Zhè jiā diàn de dōngxi hěn hǎo.",
        exampleVi: "Đồ của cửa tiệm này rất tốt."
      },
      {
        id: "7-25",
        hanzi: "菜",
        pinyin: "cài",
        partOfSpeech: "Danh từ",
        meaningVi: "Rau; món ăn",
        radical: "艹 (Bộ Thảo)",
        radicalMeaning: "Bộ Thảo liên quan đến thảo mộc rau xanh chế biến thành món ăn",
        exampleCn: "你想吃什么菜？",
        examplePinyin: "Nǐ xiǎng chī shénme cài?",
        exampleVi: "Bạn muốn ăn món gì?"
      },
      {
        id: "7-26",
        hanzi: "分钟",
        pinyin: "fēnzhōng",
        partOfSpeech: "Lượng từ",
        meaningVi: "Phút",
        radical: "刀 (Bộ Đao) & 钅 (Bộ Kim)",
        radicalMeaning: "Kim đồng hồ quay đo lường khoảng thời gian cụ thể",
        exampleCn: "我等了你二十分钟。",
        examplePinyin: "Wǒ děng le nǐ èrshí fēnzhōng.",
        exampleVi: "Tôi đã đợi bạn hai mươi phút."
      },
      {
        id: "7-27",
        hanzi: "后",
        pinyin: "hòu",
        partOfSpeech: "Danh từ / phương vị từ",
        meaningVi: "Sau; phía sau",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Khoảng thời gian hoặc vị trí ở phía sau",
        exampleCn: "十分钟后见。",
        examplePinyin: "Shí fēnzhōng hòu jiàn.",
        exampleVi: "Mười phút nữa gặp nhé."
      }
    ],
    grammar: [
      {
        id: "g7-1",
        title: "1. Cách biểu đạt thời gian trong ngày",
        formula:
          "Khoảng thời gian (早上 / 上午 / 中午 / 下午 / 晚上) + Số giờ + 点 (diǎn) + Số phút + 分 (fēn) / 半 (bàn)\nGiờ lẻ 01–09 phút: ...点 + 零 (líng) + Số phút + (分)",
        explanation:
          "Dùng “点” (diǎn) chỉ giờ, “分” (fēn) chỉ phút, “半” (bàn) chỉ 30 phút (rưỡi). Khi số phút lớn hơn 10 có thể lược bỏ “分”, nhưng đúng 10 phút bắt buộc giữ “分”; khi số phút từ 01 đến 09 bắt buộc đọc thêm “零” (líng). Các buổi trong ngày đi từ lớn đến nhỏ và luôn đặt TRƯỚC giờ cụ thể: 早上 (sáng sớm), 上午 (buổi sáng), 中午 (buổi trưa), 下午 (buổi chiều), 晚上 (buổi tối).",
        examples: [
          { hanzi: "早上八点四十。", pinyin: "Zǎoshang bā diǎn sìshí (fēn).", vietnamese: "8:40 sáng (hoặc 早上八点四十分)." },
          { hanzi: "上午十点十分。", pinyin: "Shàngwǔ shí diǎn shí fēn.", vietnamese: "10:10 sáng (đúng 10 phút bắt buộc giữ “分”)." },
          { hanzi: "下午两点。", pinyin: "Xiàwǔ liǎng diǎn.", vietnamese: "2:00 chiều (dùng 两点, không dùng 二点)." },
          { hanzi: "下午四点半。", pinyin: "Xiàwǔ sì diǎn bàn.", vietnamese: "4:30 chiều." },
          { hanzi: "晚上十点零五分。", pinyin: "Wǎnshang shí diǎn líng wǔ fēn.", vietnamese: "10:05 tối (hoặc 晚上十点零五)." }
        ],
        note: 'Lưu ý: 2 giờ luôn nói là "两点" (liǎng diǎn), tuyệt đối KHÔNG nói "二点"; luôn đặt buổi trong ngày trước giờ cụ thể.'
      },
      {
        id: "g7-2",
        title: "2. Trợ từ ngữ khí “吧” (ba) — Đề nghị, thương lượng",
        formula: "Chủ ngữ + Hành động + 吧 (ba)！ / ？",
        explanation:
          "“吧” mang thanh nhẹ (ba), đứng ở cuối câu dùng để biểu thị lời đề nghị, rủ rê, bàn bạc, khuyên nhủ hoặc yêu cầu lịch sự, nhẹ nhàng.",
        examples: [
          { hanzi: "我们下午两点见吧。", pinyin: "Wǒmen xiàwǔ liǎng diǎn jiàn ba.", vietnamese: "Chúng ta gặp nhau lúc 2 giờ chiều nhé." },
          { hanzi: "你去店里买些菜吧。", pinyin: "Nǐ qù diàn li mǎi xiē cài ba.", vietnamese: "Anh đi cửa hàng mua ít rau đi nhé." },
          { hanzi: "我们去西安饭店吃晚饭吧。", pinyin: "Wǒmen qù Xī’ān fàndiàn chī wǎnfàn ba.", vietnamese: "Chúng ta đến nhà hàng Tây An ăn tối đi." }
        ],
        note: 'Thêm "吧" ở cuối câu mệnh lệnh/đề nghị giúp ngữ khí trở nên mềm mại, lịch sự và thân thiện hơn nhiều.'
      },
      {
        id: "g7-3",
        title: "3. Vị trí của phó từ và từ chỉ thời gian làm trạng ngữ",
        formula:
          "Chủ ngữ + Thời gian + Phó từ + Động từ + Tân ngữ\n(Hoặc: Thời gian + Chủ ngữ + Phó từ + Động từ + Tân ngữ)",
        explanation:
          "Cụm từ chỉ thời gian và phó từ khi làm trạng ngữ trong câu tiếng Trung bắt buộc phải đứng TRƯỚC động từ hoặc tính từ (tuyệt đối không đặt ở cuối câu như tiếng Việt). Cụm từ chỉ thời gian có thể đứng sau chủ ngữ hoặc lên đầu câu trước chủ ngữ.",
        examples: [
          { hanzi: "我明天下午两点上课。", pinyin: "Wǒ míngtiān xiàwǔ liǎng diǎn shàngkè.", vietnamese: "Tôi đi học lúc 2 giờ chiều ngày mai." },
          { hanzi: "我晚上六点半下班。", pinyin: "Wǒ wǎnshang liù diǎn bàn xiàbān.", vietnamese: "Tôi tan làm lúc 6 rưỡi tối." },
          { hanzi: "妹妹很高兴。", pinyin: "Mèimei hěn gāoxìng.", vietnamese: "Em gái rất vui." }
        ],
        note: 'Không đặt thời gian cuối câu như tiếng Việt (không nói "我上课明天下午两点").'
      },
      {
        id: "g7-4",
        title: "4. Trợ từ ngữ khí “呢” (ne) — Nhấn mạnh / Xác nhận sự thật",
        formula: "Câu trần thuật + 呢 (ne)。",
        explanation:
          "Đặt ở cuối câu trần thuật để khẳng định một sự thật hiển nhiên hoặc nhấn mạnh một tình huống đang tiếp diễn / đang tồn tại (“đấy nhé”, “đây này”, “cơ”).",
        examples: [
          { hanzi: "我在家里呢。", pinyin: "Wǒ zài jiā li ne.", vietnamese: "Anh đang ở nhà đây này." },
          { hanzi: "我明天下午两点还要上课呢。", pinyin: "Wǒ míngtiān xiàwǔ liǎng diǎn hái yào shàngkè ne.", vietnamese: "Chiều mai lúc 2 giờ tớ vẫn còn phải đi học đấy nhé." },
          { hanzi: "李文晚上还有事呢。", pinyin: "Lǐ Wén wǎnshang hái yǒu shì ne.", vietnamese: "Buổi tối Lý Văn vẫn còn có việc cơ." }
        ],
        note: 'Khác với "呢" trong câu hỏi rút gọn (你呢？), "呢" ở cuối câu trần thuật dùng để nhấn mạnh ngữ khí thân mật, khẳng định sự việc.'
      }
    ],
    completionDrills: [
      {
        id: "cd7-1",
        context: "Bạch Gia Nguyệt nhìn đồng hồ và hỏi Annie:",
        promptSpeaker: "Bạch Gia Nguyệt",
        promptText: "现在几点？",
        promptPinyin: "Xiànzài jǐ diǎn?",
        promptVi: "Bây giờ là mấy giờ rồi?",
        responseSpeaker: "Annie",
        options: ["早上八点四十。", "我没有手机。", "他在学校。", "太贵了！"],
        correctAnswer: "早上八点四十。",
        expectedPinyin: "Zǎoshang bā diǎn sìshí.",
        expectedVi: "8 giờ 40 phút sáng.",
        explanation: 'Hỏi "现在几点？" (mấy giờ) thì câu trả lời trực tiếp là thời gian cụ thể.'
      }
    ]
  },
  {
    id: 8,
    titleCn: "我爸爸在医院工作",
    titlePinyin: "Wǒ bàba zài yīyuàn gōngzuò",
    titleVi: "Bài 8: Bố tôi làm việc tại bệnh viện",
    descriptionVi: "Diễn tả địa điểm vị trí với giới từ 在, phương vị từ (trên, dưới, trong, ngoài) và phó từ 也, 都.",
    dialogue: [
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "房间外有一只小猫。", pinyin: "Fángjiān wài yǒu yì zhī xiǎo māo.", vietnamese: "Bên ngoài phòng có một con mèo." },
      { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "我没看见，它在哪儿呢？", pinyin: "Wǒ méi kànjiàn, tā zài nǎr ne?", vietnamese: "Tôi không nhìn thấy, nó ở đâu nhỉ?" },
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "它在桌子下呢。", pinyin: "Tā zài zhuōzi xià ne.", vietnamese: "Nó ở dưới cái bàn." },
      { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "这只小猫真漂亮。", pinyin: "Zhè zhī xiǎo māo zhēn piàoliang.", vietnamese: "Con mèo này thật đẹp." }
    ],
    lessonTexts: [
      {
        id: "b8-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Bạch Gia Nguyệt đến chơi nhà Vương Nhất Phi",
        lines: [
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "房间外有一只小猫。", pinyin: "Fángjiān wài yǒu yì zhī xiǎo māo.", vietnamese: "Bên ngoài phòng có một con mèo." },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "我没看见，它在哪儿呢？", pinyin: "Wǒ méi kànjiàn, tā zài nǎr ne?", vietnamese: "Tôi không nhìn thấy, nó ở đâu nhỉ?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "它在桌子下呢。", pinyin: "Tā zài zhuōzi xià ne.", vietnamese: "Nó ở dưới cái bàn." },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "这只小猫真漂亮。", pinyin: "Zhè zhī xiǎo māo zhēn piàoliang.", vietnamese: "Con mèo này thật đẹp." }
        ],
        trueFalseQuestions: [
          {
            id: "b8-t1-q1",
            statementCn: "小猫在房间里，在桌子上。",
            statementPinyin: "Xiǎo māo zài fángjiān lǐ, zài zhuōzi shàng.",
            statementVi: "Con mèo nhỏ ở trong phòng, trên cái bàn.",
            isCorrect: false,
            explanationVi: 'Sai. Bạch Gia Nguyệt nói con mèo ở ngoài phòng ("房间外有一只小猫") và đang ở dưới cái bàn ("它在桌子下呢").'
          },
          {
            id: "b8-t1-q2",
            statementCn: "陈天中觉得这只小猫很漂亮。",
            statementPinyin: "Chén Tiānzhōng juéde zhè zhī xiǎo māo hěn piàoliang.",
            statementVi: "Trần Thiên Trung thấy con mèo nhỏ này rất đẹp.",
            isCorrect: true,
            explanationVi: 'Đúng. Trần Thiên Trung khen: "这只小猫真漂亮" (Con mèo này thật đẹp).'
          }
        ]
      },
      {
        id: "b8-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Trong lớp học, sau giờ tan học, Bạch Gia Nguyệt gọi điện thoại hẹn gặp",
        lines: [
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我们在哪儿见呢？", pinyin: "Wǒmen zài nǎr jiàn ne?", vietnamese: "Chúng ta gặp nhau ở đâu?" },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "在学校书店前见吧。", pinyin: "Zài xuéxiào shūdiàn qián jiàn ba.", vietnamese: "Ở trước hiệu sách của trường học đi." },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "好的。下午两点你能到吗？", pinyin: "Hǎo de. Xiàwǔ liǎng diǎn nǐ néng dào ma?", vietnamese: "Được. 2 giờ chiều nay bạn có thể tới không?" },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "我能到。我在学校吃午饭。", pinyin: "Wǒ néng dào. Wǒ zài xuéxiào chī wǔfàn.", vietnamese: "Tôi có thể đến. Tôi ăn trưa ở trường." }
        ],
        trueFalseQuestions: [
          {
            id: "b8-t2-q1",
            statementCn: "他们下午两点在学校书店前见面。",
            statementPinyin: "Tāmen xiàwǔ liǎng diǎn zài xuéxiào shūdiàn qián jiànmiàn.",
            statementVi: "Họ gặp nhau lúc 2 giờ chiều trước hiệu sách của trường học.",
            isCorrect: true,
            explanationVi: "Đúng. Trần Thiên Trung hẹn ở trước hiệu sách trường học và xác nhận 2 giờ chiều có thể tới."
          },
          {
            id: "b8-t2-q2",
            statementCn: "陈天中下午两点不能到，他回家吃午饭。",
            statementPinyin: "Chén Tiānzhōng xiàwǔ liǎng diǎn bù néng dào, tā huí jiā chī wǔfàn.",
            statementVi: "Trần Thiên Trung không thể đến lúc 2 giờ chiều, anh ấy về nhà ăn trưa.",
            isCorrect: false,
            explanationVi: 'Sai. Trần Thiên Trung nói: "我能到。我在学校吃午饭" (Tôi có thể đến. Tôi ăn trưa ở trường).'
          }
        ]
      },
      {
        id: "b8-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Trong bệnh viện, Lưu Minh và đồng nghiệp bác sĩ Hồ đang nói chuyện",
        lines: [
          { speaker: "刘明 (Lưu Minh)", hanzi: "小胡，还没吃饭呢？", pinyin: "Xiǎo Hú, hái méi chī fàn ne?", vietnamese: "Tiểu Hồ, vẫn chưa ăn cơm à?" },
          { speaker: "胡医生 (Bác sĩ Hồ)", hanzi: "没吃呢。", pinyin: "Méi chī ne.", vietnamese: "Chưa ăn nữa." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "大医院病人多，医生非常忙。", pinyin: "Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.", vietnamese: "Bệnh viện lớn bệnh nhân nhiều, bác sĩ rất bận." },
          { speaker: "胡医生 (Bác sĩ Hồ)", hanzi: "是的。我爸爸也在医院工作，他也非常忙。", pinyin: "Shì de. Wǒ bàba yě zài yīyuàn gōngzuò, tā yě fēicháng máng.", vietnamese: "Đúng vậy. Bố tôi cũng làm việc tại bệnh viện, ông ấy cũng vô cùng bận." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "你家有两个医生？", pinyin: "Nǐ jiā yǒu liǎng gè yīshēng?", vietnamese: "Nhà bạn có hai bác sĩ?" },
          { speaker: "胡医生 (Bác sĩ Hồ)", hanzi: "对。", pinyin: "Duì.", vietnamese: "Đúng vậy." }
        ],
        trueFalseQuestions: [
          {
            id: "b8-t3-q1",
            statementCn: "胡医生已经吃午饭了。",
            statementPinyin: "Hú yīshēng yǐjīng chī wǔfàn le.",
            statementVi: "Bác sĩ Hồ đã ăn cơm trưa rồi.",
            isCorrect: false,
            explanationVi: 'Sai. Khi Lưu Minh hỏi "还没吃饭呢？", bác sĩ Hồ trả lời: "没吃呢" (Chưa ăn nữa).'
          },
          {
            id: "b8-t3-q2",
            statementCn: "胡医生和他的爸爸都在医院工作，都很忙。",
            statementPinyin: "Hú yīshēng hé tā de bàba dōu zài yīyuàn gōngzuò, dōu hěn máng.",
            statementVi: "Bác sĩ Hồ và bố của anh ấy đều làm việc ở bệnh viện và đều rất bận.",
            isCorrect: true,
            explanationVi: "Đúng. Bác sĩ Hồ xác nhận bố cũng làm việc ở bệnh viện và vô cùng bận, nhà anh có hai bác sĩ."
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "8-1",
        hanzi: "房间",
        pinyin: "fángjiān",
        partOfSpeech: "Danh từ",
        meaningVi: "Căn phòng",
        radical: "户 (Bộ Hộ) & 门 (Bộ Môn)",
        radicalMeaning: "Cửa ngõ và không gian ấm cúng bên trong",
        exampleCn: "这是我的房间。",
        examplePinyin: "Zhè shì wǒ de fángjiān.",
        exampleVi: "Đây là căn phòng của tôi."
      },
      {
        id: "8-2",
        hanzi: "外",
        pinyin: "wài",
        partOfSpeech: "Danh từ",
        meaningVi: "Ngoài, phía ngoài",
        radical: "夕 (Bộ Tịch)",
        radicalMeaning: "Khoảng không gian bên ngoài lúc chiều tối",
        exampleCn: "房间外有一只小猫。",
        examplePinyin: "Fángjiān wài yǒu yì zhī xiǎo māo.",
        exampleVi: "Ngoài phòng có một con mèo nhỏ."
      },
      {
        id: "8-3",
        hanzi: "只",
        pinyin: "zhī",
        partOfSpeech: "Lượng từ",
        meaningVi: "Con (lượng từ cho con vật)",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Lượng từ dùng cho muông thú, chim muông hoặc từng chiếc đơn lẻ",
        exampleCn: "一只小猫。",
        examplePinyin: "Yì zhī xiǎo māo.",
        exampleVi: "Một con mèo nhỏ."
      },
      {
        id: "8-4",
        hanzi: "小",
        pinyin: "xiǎo",
        partOfSpeech: "Tính từ",
        meaningVi: "Nhỏ, bé",
        radical: "小 (Bộ Tiểu)",
        radicalMeaning: "Hình dáng hạt cát nhỏ bé",
        exampleCn: "这只猫很小。",
        examplePinyin: "Zhè zhī māo hěn xiǎo.",
        exampleVi: "Con mèo này rất nhỏ."
      },
      {
        id: "8-5",
        hanzi: "猫",
        pinyin: "māo",
        partOfSpeech: "Danh từ",
        meaningVi: "Con mèo",
        radical: "犭 (Bộ Khuyển)",
        radicalMeaning: "Bộ Khuyển chỉ loài động vật bốn chân bắt chuột",
        exampleCn: "小猫在桌子下。",
        examplePinyin: "Xiǎo māo zài zhuōzi xià.",
        exampleVi: "Con mèo nhỏ ở dưới gầm bàn."
      },
      {
        id: "8-6",
        hanzi: "没",
        pinyin: "méi",
        partOfSpeech: "Phó từ",
        meaningVi: "Không/chưa",
        radical: "氵 (Bộ Thủy)",
        radicalMeaning: "Dòng nước trôi mất, biểu thị phủ định sự việc chưa xảy ra",
        exampleCn: "我没看见他。",
        examplePinyin: "Wǒ méi kànjiàn tā.",
        exampleVi: "Tôi chưa nhìn thấy anh ấy."
      },
      {
        id: "8-7",
        hanzi: "看见",
        pinyin: "kànjiàn",
        partOfSpeech: "Động từ",
        meaningVi: "Nhìn thấy",
        radical: "目 (Bộ Mục) & 见 (Bộ Kiến)",
        radicalMeaning: "Đôi mắt mở to nhìn và thu nhận hình ảnh kết quả",
        exampleCn: "你看见我的手机了吗？",
        examplePinyin: "Nǐ kànjiàn wǒ de shǒujī le ma?",
        exampleVi: "Bạn có nhìn thấy điện thoại của tôi không?"
      },
      {
        id: "8-8",
        hanzi: "桌子",
        pinyin: "zhuōzi",
        partOfSpeech: "Danh từ",
        meaningVi: "Cái bàn",
        radical: "木 (Bộ Mộc)",
        radicalMeaning: "Đồ gia dụng làm bằng gỗ cây",
        exampleCn: "桌子上有一本书。",
        examplePinyin: "Zhuōzi shang yǒu yì běn shū.",
        exampleVi: "Trên bàn có một quyển sách."
      },
      {
        id: "8-9",
        hanzi: "下",
        pinyin: "xià",
        partOfSpeech: "Danh từ",
        meaningVi: "Dưới, phía dưới",
        radical: "一 (Bộ Nhất)",
        radicalMeaning: "Nằm bên dưới một ranh giới chuẩn",
        exampleCn: "小狗在椅子下。",
        examplePinyin: "Xiǎo gǒu zài yǐzi xià.",
        exampleVi: "Chú chó nhỏ ở dưới ghế."
      },
      {
        id: "8-10",
        hanzi: "漂亮",
        pinyin: "piàoliang",
        partOfSpeech: "Tính từ",
        meaningVi: "Xinh đẹp",
        radical: "氵 (Bộ Thủy) & 亠 (Bộ Đầu)",
        radicalMeaning: "Nước trong tươi sáng lộng lẫy ưa nhìn",
        exampleCn: "你的衣服真漂亮。",
        examplePinyin: "Nǐ de yīfu zhēn piàoliang.",
        exampleVi: "Quần áo của bạn thật đẹp."
      },
      {
        id: "8-11",
        hanzi: "在",
        pinyin: "zài",
        partOfSpeech: "Giới từ",
        meaningVi: "Ở, tại",
        radical: "土 (Bộ Thổ)",
        radicalMeaning: "Mặt đất nơi con người sinh sống và xác định địa điểm",
        exampleCn: "他在医院工作。",
        examplePinyin: "Tā zài yīyuàn gōngzuò.",
        exampleVi: "Anh ấy làm việc ở bệnh viện."
      },
      {
        id: "8-12",
        hanzi: "学校",
        pinyin: "xuéxiào",
        partOfSpeech: "Danh từ",
        meaningVi: "Trường học",
        radical: "子 (Bộ Tử) & 木 (Bộ Mộc)",
        radicalMeaning: "Nơi cây cối rợp bóng cho học trò học tập",
        exampleCn: "我们的学校很大。",
        examplePinyin: "Wǒmen de xuéxiào hěn dà.",
        exampleVi: "Trường học của chúng tôi rất lớn."
      },
      {
        id: "8-13",
        hanzi: "书店",
        pinyin: "shūdiàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Hiệu sách",
        radical: "广 (Bộ Quảng)",
        radicalMeaning: "Cửa hàng bày bán sách và văn hóa phẩm",
        exampleCn: "学校前有一个书店。",
        examplePinyin: "Xuéxiào qián yǒu yí gè shūdiàn.",
        exampleVi: "Trước trường học có một hiệu sách."
      },
      {
        id: "8-14",
        hanzi: "前",
        pinyin: "qián",
        partOfSpeech: "Danh từ",
        meaningVi: "Phía trước",
        radical: "刂 (Bộ Đao)",
        radicalMeaning: "Tiến về phía trước rẽ lối",
        exampleCn: "书店前有很多人。",
        examplePinyin: "Shūdiàn qián yǒu hěn duō rén.",
        exampleVi: "Trước hiệu sách có rất nhiều người."
      },
      {
        id: "8-15",
        hanzi: "能",
        pinyin: "néng",
        partOfSpeech: "Động từ năng nguyện",
        meaningVi: "Có thể",
        radical: "月 (Bộ Nguyệt) & 匕 (Bộ Chủy)",
        radicalMeaning: "Năng lực, khả năng và điều kiện cho phép",
        exampleCn: "我能去你家吗？",
        examplePinyin: "Wǒ néng qù nǐ jiā ma?",
        exampleVi: "Tôi có thể đến nhà bạn không?"
      },
      {
        id: "8-16",
        hanzi: "到",
        pinyin: "dào",
        partOfSpeech: "Động từ",
        meaningVi: "Đến, tới",
        radical: "刂 (Bộ Đao)",
        radicalMeaning: "Mũi tên phóng đến đích, đạt đến địa điểm",
        exampleCn: "他到学校了。",
        examplePinyin: "Tā dào xuéxiào le.",
        exampleVi: "Anh ấy đến trường rồi."
      },
      {
        id: "8-17",
        hanzi: "午饭",
        pinyin: "wǔfàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Cơm trưa",
        radical: "十 (Bộ Thập) & 饣 (Bộ Thực)",
        radicalMeaning: "Bữa ăn đúng lúc 12 giờ trưa",
        exampleCn: "你想吃什么午饭？",
        examplePinyin: "Nǐ xiǎng chī shénme wǔfàn?",
        exampleVi: "Bạn muốn ăn cơm trưa món gì?"
      },
      {
        id: "8-18",
        hanzi: "饭",
        pinyin: "fàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Cơm, bữa ăn",
        radical: "饣 (Bộ Thực)",
        radicalMeaning: "Thức ăn nuôi sống con người",
        exampleCn: "做饭。",
        examplePinyin: "Zuò fàn.",
        exampleVi: "Nấu cơm."
      },
      {
        id: "8-19",
        hanzi: "病人",
        pinyin: "bìngrén",
        partOfSpeech: "Danh từ",
        meaningVi: "Bệnh nhân",
        radical: "疒 (Bộ Nạch) & 人 (Bộ Nhân)",
        radicalMeaning: "Người đang mang bệnh tật trong người",
        exampleCn: "医院里有很多病人。",
        examplePinyin: "Yīyuàn lǐ yǒu hěn duō bìngrén.",
        exampleVi: "Trong bệnh viện có rất nhiều bệnh nhân."
      },
      {
        id: "8-20",
        hanzi: "多",
        pinyin: "duō",
        partOfSpeech: "Tính từ",
        meaningVi: "Nhiều",
        radical: "夕 (Bộ Tịch)",
        radicalMeaning: "Hai chữ Tịch xếp chồng lên nhau biểu thị số lượng nhiều",
        exampleCn: "今天病人很多。",
        examplePinyin: "Jīntiān bìngrén hěn duō.",
        exampleVi: "Hôm nay bệnh nhân rất đông."
      },
      {
        id: "8-21",
        hanzi: "医生",
        pinyin: "yīshēng",
        partOfSpeech: "Danh từ",
        meaningVi: "Bác sĩ",
        radical: "匚 (Bộ Phương) & 生 (Bộ Sinh)",
        radicalMeaning: "Người làm nghề chữa bệnh cứu người",
        exampleCn: "我爸爸是医生。",
        examplePinyin: "Wǒ bàba shì yīshēng.",
        exampleVi: "Bố tôi là bác sĩ."
      },
      {
        id: "8-22",
        hanzi: "工作",
        pinyin: "gōngzuò",
        partOfSpeech: "Động từ",
        meaningVi: "Làm việc",
        radical: "亻 (Bộ Nhân đứng) & 工 (Bộ Công)",
        radicalMeaning: "Sức người lao động tạo ra của cải sự nghiệp",
        exampleCn: "他在医院工作。",
        examplePinyin: "Tā zài yīyuàn gōngzuò.",
        exampleVi: "Anh ấy làm việc ở bệnh viện."
      }
    ],
    grammar: [
      {
        id: "g8-1",
        title: "1. Phương vị từ (方位词)",
        formula:
          "Danh từ mốc + Phương vị từ\n上 (trên) | 下 (dưới) | 里 (trong) | 外 / 外边 (ngoài) | 前 (trước) | 后 (sau)",
        explanation:
          "Là các từ chỉ phương hướng, vị trí không gian so với mốc chuẩn. Trong tiếng Trung, phương vị từ luôn đặt SAU danh từ làm mốc (ngược với tiếng Việt: dưới bàn → 桌子下).",
        examples: [
          { hanzi: "桌子下", pinyin: "zhuōzi xià", vietnamese: "Dưới bàn" },
          { hanzi: "房间外", pinyin: "fángjiān wài", vietnamese: "Ngoài phòng" },
          { hanzi: "书店前", pinyin: "shūdiàn qián", vietnamese: "Trước hiệu sách" },
          { hanzi: "家里 / 超市里", pinyin: "jiā li / chāoshì li", vietnamese: "Trong nhà / Trong siêu thị" }
        ],
        note: 'Khi "里" đứng sau danh từ (như 家里, 超市里, 房间里), thường đọc thanh nhẹ (li).'
      },
      {
        id: "g8-2",
        title: "2. Giới từ “在” (zài) — Ở đâu làm gì",
        formula: "Chủ ngữ + 在 + Nơi chốn / Vị trí + Động từ + Tân ngữ",
        explanation:
          "“在” kết hợp với từ chỉ nơi chốn hoặc vị trí tạo thành cụm giới từ chỉ địa điểm, luôn đặt TRƯỚC động từ để diễn tả nơi diễn ra hành động.",
        examples: [
          { hanzi: "我爸爸在医院工作。", pinyin: "Wǒ bàba zài yīyuàn gōngzuò.", vietnamese: "Bố tôi làm việc ở bệnh viện." },
          { hanzi: "我在学校吃午饭。", pinyin: "Wǒ zài xuéxiào chī wǔfàn.", vietnamese: "Tôi ăn trưa ở trường." },
          { hanzi: "我们在学校书店前见吧。", pinyin: "Wǒmen zài xuéxiào shūdiàn qián jiàn ba.", vietnamese: "Chúng ta gặp nhau ở trước hiệu sách của trường nhé." }
        ],
        note: 'Cụm "在 + Nơi chốn" phải đứng TRƯỚC động từ; không nói "我爸爸工作在医院" theo trật tự tiếng Việt.'
      },
      {
        id: "g8-3",
        title: "3. Động từ năng nguyện “能” (néng) — Có thể",
        formula:
          "Khẳng định: Chủ ngữ + 能 (néng) + Động từ\nPhủ định: Chủ ngữ + 不能 (bù néng) + Động từ",
        explanation:
          "Đứng trước động từ biểu thị có đủ năng lực, điều kiện, sức khỏe hoặc hoàn cảnh khách quan cho phép làm một việc gì đó.",
        examples: [
          { hanzi: "下午两点你能到吗？", pinyin: "Xiàwǔ liǎng diǎn nǐ néng dào ma?", vietnamese: "2 giờ chiều bạn có thể đến được không?" },
          { hanzi: "我能到。", pinyin: "Wǒ néng dào.", vietnamese: "Tôi có thể đến được." },
          { hanzi: "我现在有事，不能去。", pinyin: "Wǒ xiànzài yǒu shì, bù néng qù.", vietnamese: "Bây giờ tôi có việc, không thể đi được." }
        ],
        note: 'Phân biệt nhanh: "会" chỉ kỹ năng học được (biết nấu ăn, biết nói tiếng Trung), còn "能" chỉ khả năng/điều kiện khách quan cho phép (có thể đến, có thể đi).'
      },
      {
        id: "g8-4",
        title: "4. Phân biệt phó từ “也” (yě) và “都” (dōu)",
        formula:
          "Phó từ “也” (cũng): Chủ ngữ + 也 + Động từ / Tính từ\nPhó từ “都” (đều, tất cả): Chủ ngữ (số nhiều) + 都 + Động từ / Tính từ",
        explanation:
          "Phó từ “也” (cũng) biểu thị tính chất tương đồng giữa các đối tượng. Phó từ “都” (đều, tất cả) biểu thị sự bao quát toàn bộ một nhóm đối tượng, chủ ngữ đi kèm thường là số nhiều.",
        examples: [
          { hanzi: "我是学生，他也是学生。", pinyin: "Wǒ shì xuésheng, tā yě shì xuésheng.", vietnamese: "Tôi là học sinh, anh ấy cũng là học sinh." },
          { hanzi: "我们都是学生。", pinyin: "Wǒmen dōu shì xuésheng.", vietnamese: "Chúng tôi đều là học sinh." },
          { hanzi: "他们都在教室学习。", pinyin: "Tāmen dōu zài jiàoshì xuéxí.", vietnamese: "Họ đều đang học ở lớp." }
        ],
        note: 'Khi cả "也" và "都" cùng xuất hiện trong một câu, trật tự chuẩn luôn là "也" đứng trước "都" (ví dụ: 我们也都是学生).'
      }
    ],
    completionDrills: [
      {
        id: "cd8-1",
        context: "Lưu Minh hỏi nơi công tác của bố Bác sĩ Hồ:",
        promptSpeaker: "Lưu Minh",
        promptText: "你爸爸在哪儿工作？",
        promptPinyin: "Nǐ bàba zài nǎr gōngzuò?",
        promptVi: "Bố của bạn làm việc ở đâu vậy?",
        responseSpeaker: "Bác sĩ Hồ",
        options: ["他在医院工作。", "他很喜欢吃米饭。", "现在十点了。", "他叫李文。"],
        correctAnswer: "他在医院工作。",
        expectedPinyin: "Tā zài yīyuàn gōngzuò.",
        expectedVi: "Ông ấy làm việc ở bệnh viện.",
        explanation: 'Hỏi "在哪儿工作？" trả lời bằng cấu trúc "在 + Nơi chốn + 工作".'
      }
    ]
  },
  {
    id: 9,
    titleCn: "我明天上午在学校学习",
    titlePinyin: "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí",
    titleVi: "Bài 9: Sáng ngày mai tôi học ở trường",
    descriptionVi: "Trật tự từ chỉ thời gian và nơi chốn trong câu, câu tồn hiện với 有/是 và hoạt động giải trí.",
    dialogue: [
      { speaker: "李文 (Lý Văn)", hanzi: "学校前边有一家电影院。", pinyin: "Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.", vietnamese: "Phía trước trường có một rạp chiếu phim." },
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "对。我们晚上去那个电影院看电影吧。", pinyin: "Duì. Wǒmen wǎnshang qù nàge diànyǐngyuàn kàn diànyǐng ba.", vietnamese: "Đúng vậy. Tối nay chúng ta đi rạp phim đó xem phim đi." },
      { speaker: "李文 (Lý Văn)", hanzi: "好！我们七点在电影院外边见，好吗？", pinyin: "Hǎo! Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn, hǎo ma?", vietnamese: "Được! Bảy giờ tối chúng ta gặp nhau ở bên ngoài rạp phim, được không?" },
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "好的，晚上七点见！", pinyin: "Hǎo de, wǎnshang qī diǎn jiàn!", vietnamese: "Được, 7 giờ tối gặp nhé!" }
    ],
    lessonTexts: [
      {
        id: "b9-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Ở trường học, Lý Văn và Bạch Gia Nguyệt đang nói chuyện",
        lines: [
          { speaker: "李文 (Lý Văn)", hanzi: "学校前边有一家电影院。", pinyin: "Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.", vietnamese: "Phía trước trường có một rạp chiếu phim." },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "对。我们晚上去那个电影院看电影吧。", pinyin: "Duì. Wǒmen wǎnshang qù nàge diànyǐngyuàn kàn diànyǐng ba.", vietnamese: "Đúng vậy. Tối nay chúng ta đi rạp phim đó xem phim đi." },
          { speaker: "李文 (Lý Văn)", hanzi: "好！我们七点在电影院外边见，好吗？", pinyin: "Hǎo! Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn, hǎo ma?", vietnamese: "Được! Bảy giờ tối chúng ta gặp nhau ở bên ngoài rạp phim, được không?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "好的，晚上七点见！", pinyin: "Hǎo de, wǎnshang qī diǎn jiàn!", vietnamese: "Được, 7 giờ tối gặp nhé!" }
        ],
        trueFalseQuestions: [
          {
            id: "b9-t1-q1",
            statementCn: "电影院在学校后边。",
            statementPinyin: "Diànyǐngyuàn zài xuéxiào hòubian.",
            statementVi: "Rạp chiếu phim ở phía sau trường học.",
            isCorrect: false,
            explanationVi: 'Sai. Lý Văn nói: "学校前边有一家电影院" (Phía trước trường có một rạp chiếu phim).'
          },
          {
            id: "b9-t1-q2",
            statementCn: "他们晚上七点在电影院外边见。",
            statementPinyin: "Tāmen wǎnshang qī diǎn zài diànyǐngyuàn wàibian jiàn.",
            statementVi: "Họ gặp nhau lúc 7 giờ tối ở bên ngoài rạp chiếu phim.",
            isCorrect: true,
            explanationVi: "Đúng. Hai bạn hẹn gặp nhau lúc 7 giờ tối bên ngoài rạp phim để cùng xem phim."
          }
        ]
      },
      {
        id: "b9-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Trong lớp học, sau giờ tan học, Bạch Gia Nguyệt nói chuyện với Trần Thiên Trung",
        lines: [
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "椅子上有一本中文书，那是谁的书？", pinyin: "Yǐzi shang yǒu yì běn Zhōngwén shū, nà shì shéi de shū?", vietnamese: "Trên ghế có một quyển sách tiếng Trung, đó là sách của ai?" },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "是我的书，谢谢。这是我的第二本中文书。", pinyin: "Shì wǒ de shū, xièxie. Zhè shì wǒ de dì-èr běn Zhōngwén shū.", vietnamese: "Là sách của tôi, cảm ơn. Đây là quyển sách tiếng Trung thứ hai của tôi." },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "不客气。你明天上午在哪儿？", pinyin: "Bú kèqi. Nǐ míngtiān shàngwǔ zài nǎr?", vietnamese: "Không có gì. Sáng mai bạn ở đâu?" },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "我明天上午在学校学习。", pinyin: "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.", vietnamese: "Sáng mai tôi học ở trường." }
        ],
        trueFalseQuestions: [
          {
            id: "b9-t2-q1",
            statementCn: "椅子上的中文书是白家月的。",
            statementPinyin: "Yǐzi shang de Zhōngwén shū shì Bái Jiāyuè de.",
            statementVi: "Quyển sách tiếng Trung trên ghế là của Bạch Gia Nguyệt.",
            isCorrect: false,
            explanationVi: 'Sai. Trần Thiên Trung nhận đó là sách của mình: "是我的书，谢谢" (Là sách của tôi, cảm ơn).'
          },
          {
            id: "b9-t2-q2",
            statementCn: "陈天中明天上午在学校学习。",
            statementPinyin: "Chén Tiānzhōng míngtiān shàngwǔ zài xuéxiào xuéxí.",
            statementVi: "Sáng mai Trần Thiên Trung học ở trường.",
            isCorrect: true,
            explanationVi: 'Đúng. Trần Thiên Trung nói: "我明天上午在学校学习".'
          }
        ]
      },
      {
        id: "b9-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Trong văn phòng, lúc nghỉ ngơi, Vương Nhất Tuyết và Dương Đồng Lạc trò chuyện về cuộc sống cuối tuần",
        lines: [
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "明天星期六，你做什么？", pinyin: "Míngtiān Xīngqīliù, nǐ zuò shénme?", vietnamese: "Ngày mai thứ Bảy, bạn làm gì?" },
          { speaker: "杨同乐 (Dương Đồng Lạc)", hanzi: "我白天在家里读书，晚上和朋友们去外边唱歌。", pinyin: "Wǒ báitiān zài jiālǐ dúshū, wǎnshang hé péngyoumen qù wàibian chànggē.", vietnamese: "Ban ngày tôi ở nhà đọc sách, buổi tối đi ra ngoài hát cùng bạn bè." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "你唱歌很好听。", pinyin: "Nǐ chànggē hěn hǎotīng.", vietnamese: "Bạn hát rất hay." },
          { speaker: "杨同乐 (Dương Đồng Lạc)", hanzi: "谢谢！您星期六做什么？", pinyin: "Xièxie! Nín Xīngqīliù zuò shénme?", vietnamese: "Cảm ơn chị! Thứ Bảy chị làm gì?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "我在家里做饭、看电视，和孩子们、小狗玩。", pinyin: "Wǒ zài jiālǐ zuòfàn, kàn diànshì, hé háizimen, xiǎogǒu wán.", vietnamese: "Tôi ở nhà nấu cơm, xem TV, và chơi cùng với các con và chú chó nhỏ." },
          { speaker: "杨同乐 (Dương Đồng Lạc)", hanzi: "我也有一只小狗。", pinyin: "Wǒ yě yǒu yì zhī xiǎogǒu.", vietnamese: "Tôi cũng có một chú chó nhỏ." }
        ],
        trueFalseQuestions: [
          {
            id: "b9-t3-q1",
            statementCn: "杨同乐星期六白天在学校读书，晚上在家看电视。",
            statementPinyin: "Yáng Tónglè Xīngqīliù báitiān zài xuéxiào dúshū, wǎnshang zài jiā kàn diànshì.",
            statementVi: "Thứ Bảy ban ngày Dương Đồng Lạc đọc sách ở trường, buổi tối xem TV ở nhà.",
            isCorrect: false,
            explanationVi: 'Sai. Dương Đồng Lạc ban ngày ở nhà đọc sách ("白天在家里读书"), buổi tối đi ra ngoài hát cùng bạn bè ("晚上和朋友们去外边唱歌").'
          },
          {
            id: "b9-t3-q2",
            statementCn: "王一雪和杨同乐都有小狗。",
            statementPinyin: "Wáng Yīxuě hé Yáng Tónglè dōu yǒu xiǎogǒu.",
            statementVi: "Vương Nhất Tuyết và Dương Đồng Lạc đều có chó nhỏ.",
            isCorrect: true,
            explanationVi: 'Đúng. Vương Nhất Tuyết chơi cùng chó nhỏ ở nhà và Dương Đồng Lạc nói: "我也有一只小狗" (Tôi cũng có một chú chó nhỏ).'
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "9-1",
        hanzi: "前边",
        pinyin: "qiánbian",
        partOfSpeech: "Danh từ",
        meaningVi: "Phía trước",
        radical: "刂 (Bộ Đao)",
        radicalMeaning: "Phương vị chỉ vị trí đằng trước mặt",
        exampleCn: "学校前边有一家书店。",
        examplePinyin: "Xuéxiào qiánbian yǒu yì jiā shūdiàn.",
        exampleVi: "Phía trước trường học có một hiệu sách."
      },
      {
        id: "9-2",
        hanzi: "边",
        pinyin: "bian / biān",
        partOfSpeech: "Danh từ",
        meaningVi: "Phía/bên",
        radical: "辶 (Bộ Xước)",
        radicalMeaning: "Hậu tố chỉ phương hướng, vị trí (trên, dưới, trong, ngoài, trước, sau)",
        exampleCn: "左边和右边。",
        examplePinyin: "Zuǒbian hé yòubian.",
        exampleVi: "Bên trái và bên phải."
      },
      {
        id: "9-3",
        hanzi: "家",
        pinyin: "jiā",
        partOfSpeech: "Lượng từ",
        meaningVi: "Dành cho gia đình/công ty/cửa hàng",
        radical: "宀 (Bộ Miên)",
        radicalMeaning: "Lượng từ dùng cho các cơ sở kinh doanh, nhà hàng, quán ăn, gia đình",
        exampleCn: "那家饭店很大。",
        examplePinyin: "Nà jiā fàndiàn hěn dà.",
        exampleVi: "Quán ăn đó rất lớn."
      },
      {
        id: "9-4",
        hanzi: "那个",
        pinyin: "nàge",
        partOfSpeech: "Đại từ",
        meaningVi: "Cái kia",
        radical: "辶 (Bộ Xước) & 人 (Bộ Nhân)",
        radicalMeaning: "Đại từ chỉ định đối tượng ở khoảng cách xa người nói",
        exampleCn: "那是谁的杯子？",
        examplePinyin: "Nà shì shéi de bēizi?",
        exampleVi: "Đó là chiếc cốc của ai?"
      },
      {
        id: "9-5",
        hanzi: "外边",
        pinyin: "wàibian",
        partOfSpeech: "Danh từ",
        meaningVi: "Bên ngoài",
        radical: "夕 (Bộ Tịch) & 辶 (Bộ Xước)",
        radicalMeaning: "Khu vực phía bên ngoài",
        exampleCn: "我们在电影院外边见。",
        examplePinyin: "Wǒmen zài diànyǐngyuàn wàibian jiàn.",
        exampleVi: "Chúng mình gặp nhau ở bên ngoài rạp chiếu phim."
      },
      {
        id: "9-6",
        hanzi: "椅子",
        pinyin: "yǐzi",
        partOfSpeech: "Danh từ",
        meaningVi: "Ghế",
        radical: "木 (Bộ Mộc)",
        radicalMeaning: "Đồ dùng làm bằng gỗ dùng để ngồi",
        exampleCn: "椅子上有一本书。",
        examplePinyin: "Yǐzi shang yǒu yì běn shū.",
        exampleVi: "Trên ghế có một quyển sách."
      },
      {
        id: "9-7",
        hanzi: "上",
        pinyin: "shang / shàng",
        partOfSpeech: "Danh từ",
        meaningVi: "Phía trên/trên",
        radical: "一 (Bộ Nhất)",
        radicalMeaning: "Nằm bên trên bề mặt một vật",
        exampleCn: "桌子上。",
        examplePinyin: "Zhuōzi shang.",
        exampleVi: "Ở trên bàn."
      },
      {
        id: "9-8",
        hanzi: "本",
        pinyin: "běn",
        partOfSpeech: "Lượng từ",
        meaningVi: "Quyển",
        radical: "木 (Bộ Mộc)",
        radicalMeaning: "Lượng từ dùng cho sách vở tạp chí đóng quyển",
        exampleCn: "两本中文书。",
        examplePinyin: "Liǎng běn Zhōngwén shū.",
        exampleVi: "Hai quyển sách tiếng Trung."
      },
      {
        id: "9-9",
        hanzi: "书",
        pinyin: "shū",
        partOfSpeech: "Danh từ",
        meaningVi: "Sách",
        radical: "乛 (Bộ Ất)",
        radicalMeaning: "Tập hợp các trang giấy ghi chép tri thức văn hóa",
        exampleCn: "这是我的书。",
        examplePinyin: "Zhè shì wǒ de shū.",
        exampleVi: "Đây là sách của tôi."
      },
      {
        id: "9-10",
        hanzi: "那",
        pinyin: "nà",
        partOfSpeech: "Đại từ",
        meaningVi: "Đó",
        radical: "阝 (Bộ Ấp)",
        radicalMeaning: "Đại từ chỉ định sự vật hoặc nơi chốn ở xa",
        exampleCn: "那是谁？",
        examplePinyin: "Nà shì shéi?",
        exampleVi: "Kia là ai thế?"
      },
      {
        id: "9-11",
        hanzi: "学习",
        pinyin: "xuéxí",
        partOfSpeech: "Động từ",
        meaningVi: "Học tập",
        radical: "子 (Bộ Tử) & 习 (Bộ Tập)",
        radicalMeaning: "Học hỏi lý thuyết và rèn luyện kỹ năng thực tế",
        exampleCn: "在学校学习。",
        examplePinyin: "Zài xuéxiào xuéxí.",
        exampleVi: "Học tập ở trường."
      },
      {
        id: "9-12",
        hanzi: "做",
        pinyin: "zuò",
        partOfSpeech: "Động từ",
        meaningVi: "Làm",
        radical: "亻 (Bộ Nhân đứng)",
        radicalMeaning: "Hành động tạo tác làm việc của con người",
        exampleCn: "你在做什么？",
        examplePinyin: "Nǐ zài zuò shénme?",
        exampleVi: "Bạn đang làm gì thế?"
      },
      {
        id: "9-13",
        hanzi: "白天",
        pinyin: "báitiān",
        partOfSpeech: "Danh từ",
        meaningVi: "Ban ngày",
        radical: "白 (Bộ Bạch) & 大 (Bộ Đại)",
        radicalMeaning: "Khoảng thời gian trời sáng rực rỡ từ sáng đến chiều tối",
        exampleCn: "白天我在学校读书。",
        examplePinyin: "Báitiān wǒ zài xuéxiào dúshū.",
        exampleVi: "Ban ngày tôi đọc sách ở trường."
      },
      {
        id: "9-14",
        hanzi: "读书",
        pinyin: "dúshū",
        partOfSpeech: "Động từ",
        meaningVi: "Đọc sách",
        radical: "讠 (Bộ Ngôn)",
        radicalMeaning: "Mở miệng phát âm đọc nội dung từng trang sách",
        exampleCn: "我喜欢读书。",
        examplePinyin: "Wǒ xǐhuan dúshū.",
        exampleVi: "Tôi thích đọc sách."
      },
      {
        id: "9-15",
        hanzi: "和",
        pinyin: "hé",
        partOfSpeech: "Liên từ",
        meaningVi: "Và",
        radical: "禾 (Bộ Hòa) & 口 (Bộ Khẩu)",
        radicalMeaning: "Nối kết các đối tượng bình đẳng cùng nhau",
        exampleCn: "我和朋友一起去。",
        examplePinyin: "Wǒ hé péngyou yìqǐ qù.",
        exampleVi: "Tôi và bạn cùng đi."
      },
      {
        id: "9-16",
        hanzi: "朋友",
        pinyin: "péngyou",
        partOfSpeech: "Danh từ",
        meaningVi: "Bạn",
        radical: "月 (Bộ Nguyệt)",
        radicalMeaning: "Hai vầng trăng đồng hành gắn bó tri kỷ thân thiết",
        exampleCn: "他是我的好朋友。",
        examplePinyin: "Tā shì wǒ de hǎo péngyou.",
        exampleVi: "Anh ấy là bạn thân của tôi."
      },
      {
        id: "9-17",
        hanzi: "唱",
        pinyin: "chàng",
        partOfSpeech: "Động từ",
        meaningVi: "Hát",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Cái miệng cất tiếng ngân vang theo nhịp điệu",
        exampleCn: "你会唱中文歌吗？",
        examplePinyin: "Nǐ huì chàng Zhōngwén gē ma?",
        exampleVi: "Bạn biết hát bài hát tiếng Trung không?"
      },
      {
        id: "9-18",
        hanzi: "歌",
        pinyin: "gē",
        partOfSpeech: "Danh từ",
        meaningVi: "Bài hát",
        radical: "欠 (Bộ Khiếm)",
        radicalMeaning: "Khúc ca vang lên mang lại niềm vui",
        exampleCn: "这首歌真好听。",
        examplePinyin: "Zhè shǒu gē zhēn hǎotīng.",
        exampleVi: "Bài hát này thật hay."
      },
      {
        id: "9-19",
        hanzi: "好听",
        pinyin: "hǎotīng",
        partOfSpeech: "Tính từ",
        meaningVi: "Nghe hay",
        radical: "女 (Bộ Nữ) & 口 (Bộ Khẩu)",
        radicalMeaning: "Âm thanh êm ái lọt vào tai dễ chịu",
        exampleCn: "你唱歌真好听。",
        examplePinyin: "Nǐ chànggē zhēn hǎotīng.",
        exampleVi: "Bạn hát thật là hay."
      },
      {
        id: "9-20",
        hanzi: "电视",
        pinyin: "diànshì",
        partOfSpeech: "Danh từ",
        meaningVi: "TV",
        radical: "雨 (Bộ Vũ) & 见 (Bộ Kiến)",
        radicalMeaning: "Màn hình điện tử hiển thị hình ảnh truyền hình",
        exampleCn: "他在家看电视。",
        examplePinyin: "Tā zài jiā kàn diànshì.",
        exampleVi: "Anh ấy xem TV ở nhà."
      },
      {
        id: "9-21",
        hanzi: "狗",
        pinyin: "gǒu",
        partOfSpeech: "Danh từ",
        meaningVi: "Chó",
        radical: "犭 (Bộ Khuyển)",
        radicalMeaning: "Loài vật trung thành giữ nhà cho con người",
        exampleCn: "我家有一只小狗。",
        examplePinyin: "Wǒ jiā yǒu yì zhī xiǎo gǒu.",
        exampleVi: "Nhà tôi có một chú chó nhỏ."
      },
      {
        id: "9-22",
        hanzi: "玩",
        pinyin: "wán",
        partOfSpeech: "Động từ",
        meaningVi: "Chơi",
        radical: "王 (Bộ Ngọc)",
        radicalMeaning: "Cầm ngọc quý ngắm nghía vui chơi giải trí",
        exampleCn: "小狗在椅子下玩。",
        examplePinyin: "Xiǎo gǒu zài yǐzi xià wán.",
        exampleVi: "Chú chó nhỏ đang chơi dưới gầm ghế."
      }
    ],
    grammar: [
      {
        id: "g9-1",
        title: "1. Câu tồn hiện (存现句)",
        formula:
          "Khẳng định: Từ chỉ nơi chốn / Vị trí + 有 / 是 + Tân ngữ (Người / Vật)\nPhủ định: Từ chỉ nơi chốn / Vị trí + 没有 / 不是 + Tân ngữ",
        explanation:
          "Dùng để diễn đạt ở một địa điểm, phương hướng hoặc vị trí nào đó đang tồn tại, xuất hiện một người hoặc một sự vật nào đó. Trong câu tồn hiện tiếng Trung thường xuất hiện hai động từ chính là “有” (có) hoặc “是” (là).",
        examples: [
          {
            hanzi: "学校前边有一家电影院。",
            pinyin: "Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.",
            vietnamese: "Phía trước trường học có một rạp chiếu phim."
          },
          {
            hanzi: "电影院前边是一家超市。",
            pinyin: "Diànyǐngyuàn qiánbian shì yì jiā chāoshì.",
            vietnamese: "Phía trước rạp chiếu phim là một siêu thị."
          },
          {
            hanzi: "椅子上有一本中文书。",
            pinyin: "Yǐzi shang yǒu yì běn Zhōngwén shū.",
            vietnamese: "Trên ghế có một quyển sách tiếng Trung."
          },
          {
            hanzi: "电影院前边不是超市。",
            pinyin: "Diànyǐngyuàn qiánbian bú shì chāoshì.",
            vietnamese: "Phía trước rạp chiếu phim không phải là siêu thị."
          },
          {
            hanzi: "桌子上没有小猫。",
            pinyin: "Zhuōzi shang méiyǒu xiǎomāo.",
            vietnamese: "Trên bàn không có mèo con. (Không nói: × 桌子上没有一只小猫)"
          }
        ],
        note: 'Trong câu phủ định với “没有”, tuyệt đối không thêm cụm số lượng từ trước danh từ làm tân ngữ (Đúng: 桌子上没有小猫；Sai: × 桌子上没有一只小猫).'
      },
      {
        id: "g9-2",
        title: "2. Trật tự của từ chỉ thời gian và từ chỉ nơi chốn trong câu",
        formula:
          "(Chủ ngữ) + Thời gian + 在 + Nơi chốn + Động từ + (Tân ngữ)\n(Hoặc: Thời gian + Chủ ngữ + 在 + Nơi chốn + Động từ + Tân ngữ)",
        explanation:
          "Khi từ chỉ thời gian và từ chỉ nơi chốn cùng xuất hiện làm trạng ngữ trong câu, từ chỉ thời gian bắt buộc phải đứng trước từ chỉ nơi chốn (tuyệt đối không để nơi chốn trước thời gian như thói quen diễn đạt trong tiếng Việt). Cụm từ chỉ thời gian cũng có thể đứng ở đầu câu, trước Chủ ngữ.",
        examples: [
          {
            hanzi: "我们七点在电影院外边见。",
            pinyin: "Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn.",
            vietnamese: "Chúng ta 7 giờ gặp nhau ở bên ngoài rạp chiếu phim nhé."
          },
          {
            hanzi: "安妮下午在家里学中文。",
            pinyin: "Ānnī xiàwǔ zài jiālǐ xué Zhōngwén.",
            vietnamese: "Annie buổi chiều học tiếng Trung ở nhà."
          },
          {
            hanzi: "陈天中明天中午在学校吃午饭。",
            pinyin: "Chén Tiānzhōng míngtiān zhōngwǔ zài xuéxiào chī wǔfàn.",
            vietnamese: "Trần Thiên Trung trưa ngày mai ăn trưa ở trường."
          },
          {
            hanzi: "我明天上午在学校学习。",
            pinyin: "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.",
            vietnamese: "Sáng mai tôi học ở trường."
          }
        ],
        note: 'Tuyệt đối không đặt nơi chốn trước thời gian như tiếng Việt (Đúng: 我明天上午在学校学习；Sai: × 我在学校明天上午学习).'
      }
    ],
    completionDrills: [
      {
        id: "cd9-1",
        context: "Bạch Gia Nguyệt hỏi lịch trình buổi sáng của bạn:",
        promptSpeaker: "Bạch Gia Nguyệt",
        promptText: "你明天上午在哪儿？",
        promptPinyin: "Nǐ míngtiān shàngwǔ zài nǎr?",
        promptVi: "Sáng ngày mai bạn ở đâu thế?",
        responseSpeaker: "Trần Thiên Trung",
        options: ["我明天上午在学校学习。", "苹果三块钱一斤。", "他是医生。", "我喜欢喝茶。"],
        correctAnswer: "我明天上午在学校学习。",
        expectedPinyin: "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.",
        expectedVi: "Sáng mai mình học ở trường.",
        explanation: 'Cấu trúc trả lời thời gian + địa điểm: "我明天上午在学校学习。"'
      }
    ]
  },
  {
    id: 10,
    titleCn: "这儿的苹果真便宜！",
    titlePinyin: "Zhèr de píngguǒ zhēn piányi!",
    titleVi: "Bài 10: Táo ở đây thật rẻ!",
    descriptionVi: "Hỏi giá tiền, đơn vị tiền tệ Trung Quốc (tệ, hào, xu), câu vị ngữ tính từ và đại từ 怎么样.",
    dialogue: [
      { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "请问，有杯子吗？", pinyin: "Qǐngwèn, yǒu bēizi ma?", vietnamese: "Xin hỏi, có cốc không?" },
      { speaker: "售货员 (Nhân viên bán hàng)", hanzi: "有，杯子在这边。", pinyin: "Yǒu, bēizi zài zhèbiān.", vietnamese: "Có, cốc ở bên này." },
      { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "多少钱一个？", pinyin: "Duōshao qián yí gè?", vietnamese: "Bao nhiêu tiền một cái?" },
      { speaker: "售货员 (Nhân viên bán hàng)", hanzi: "这些五块钱一个，那些十块钱一个。", pinyin: "Zhèxiē wǔ kuài qián yí gè, nàxiē shí kuài qián yí gè.", vietnamese: "Những cái này 5 tệ một cái, những cái kia 10 tệ một cái." },
      { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "我买这个吧。", pinyin: "Wǒ mǎi zhège ba.", vietnamese: "Tôi mua cái này nhé." }
    ],
    lessonTexts: [
      {
        id: "b10-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Ở một cửa hàng nhỏ, Vương Nhất Tuyết đang mua cốc",
        lines: [
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "请问，有杯子吗？", pinyin: "Qǐngwèn, yǒu bēizi ma?", vietnamese: "Xin hỏi, có cốc không?" },
          { speaker: "售货员 (Nhân viên bán hàng)", hanzi: "有，杯子在这边。", pinyin: "Yǒu, bēizi zài zhèbiān.", vietnamese: "Có, cốc ở bên này." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "多少钱一个？", pinyin: "Duōshao qián yí gè?", vietnamese: "Bao nhiêu tiền một cái?" },
          { speaker: "售货员 (Nhân viên bán hàng)", hanzi: "这些五块钱一个，那些十块钱一个。", pinyin: "Zhèxiē wǔ kuài qián yí gè, nàxiē shí kuài qián yí gè.", vietnamese: "Những cái này 5 tệ một cái, những cái kia 10 tệ một cái." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "我买这个吧。", pinyin: "Wǒ mǎi zhège ba.", vietnamese: "Tôi mua cái này nhé." }
        ],
        trueFalseQuestions: [
          {
            id: "b10-t1-q1",
            statementCn: "这家店没有卖杯子。",
            statementPinyin: "Zhè jiā diàn méiyǒu mài bēizi.",
            statementVi: "Cửa hàng này không bán cốc.",
            isCorrect: false,
            explanationVi: 'Sai. Nhân viên bán hàng trả lời: "有，杯子在这边" (Có, cốc ở bên này).'
          },
          {
            id: "b10-t1-q2",
            statementCn: "王一雪买的那个杯子五块钱。",
            statementPinyin: "Wáng Yīxuě mǎi de nàge bēizi wǔ kuài qián.",
            statementVi: "Cái cốc mà Vương Nhất Tuyết mua có giá 5 tệ.",
            isCorrect: true,
            explanationVi: 'Đúng. Những cái cốc ở đây ("这些") giá 5 tệ một cái và Vương Nhất Tuyết chọn mua cái này ("我买这个吧").'
          }
        ]
      },
      {
        id: "b10-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Ở chợ, Vương Nhất Tuyết đang mua hoa quả",
        lines: [
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "这儿的水果真不少！", pinyin: "Zhèr de shuǐguǒ zhēn bù shǎo!", vietnamese: "Hoa quả ở đây thật nhiều!" },
          { speaker: "售货员 (Nhân viên bán hàng)", hanzi: "您想买什么？", pinyin: "Nín xiǎng mǎi shénme?", vietnamese: "Chị muốn mua gì?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "我想买两斤苹果。", pinyin: "Wǒ xiǎng mǎi liǎng jīn píngguǒ.", vietnamese: "Tôi muốn mua hai cân (1 kg) táo." },
          { speaker: "售货员 (Nhân viên bán hàng)", hanzi: "苹果三块五一斤。这些七块二，七块钱吧。", pinyin: "Píngguǒ sān kuài wǔ yì jīn. Zhèxiē qī kuài èr, qī kuài qián ba.", vietnamese: "Táo 3 tệ 5 một cân (nửa kg). Chỗ này 7 tệ 2, lấy 7 tệ thôi nhé." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "好的，这儿的苹果真便宜！", pinyin: "Hǎo de, zhèr de píngguǒ zhēn piányi!", vietnamese: "Được, táo ở đây thật rẻ!" }
        ],
        trueFalseQuestions: [
          {
            id: "b10-t2-q1",
            statementCn: "王一雪想买两斤苹果，苹果三块五一斤。",
            statementPinyin: "Wáng Yīxuě xiǎng mǎi liǎng jīn píngguǒ, píngguǒ sān kuài wǔ yì jīn.",
            statementVi: "Vương Nhất Tuyết muốn mua 2 cân táo, táo có giá 3 tệ 5 một cân.",
            isCorrect: true,
            explanationVi: "Đúng. Chị ấy muốn mua hai cân táo và người bán báo giá táo 3 tệ 5 một cân."
          },
          {
            id: "b10-t2-q2",
            statementCn: "王一雪觉得这儿的苹果太贵了。",
            statementPinyin: "Wáng Yīxuě juéde zhèr de píngguǒ tài guì le.",
            statementVi: "Vương Nhất Tuyết thấy táo ở đây đắt quá.",
            isCorrect: false,
            explanationVi: 'Sai. Vương Nhất Tuyết khen: "这儿的苹果真便宜！" (Táo ở đây thật rẻ!).'
          }
        ]
      },
      {
        id: "b10-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Trong trung tâm thương mại, Lưu Minh và Vương Nhất Tuyết đang mua quần áo cho con",
        lines: [
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "这家商店衣服真多！这件一百元，怎么样？", pinyin: "Zhè jiā shāngdiàn yīfu zhēn duō! Zhè jiàn yìbǎi yuán, zěnmeyàng?", vietnamese: "Cửa hàng này quần áo thật nhiều! Chiếc này 100 tệ, anh thấy thế nào?" },
          { speaker: "刘明 (Lưu Minh)", hanzi: "好看，也不贵。", pinyin: "Hǎokàn, yě bú guì.", vietnamese: "Đẹp, cũng không đắt." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "小雪能穿，买一件吧。", pinyin: "Xiǎoxuě néng chuān, mǎi yí jiàn ba.", vietnamese: "Tiểu Tuyết có thể mặc được, mua một chiếc đi." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "好的。小明能穿吗？", pinyin: "Hǎo de. Xiǎomíng néng chuān ma?", vietnamese: "Được. Tiểu Minh có mặc được không?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "不能。这些是女孩子穿的衣服，男孩子的衣服在那儿。", pinyin: "Bù néng. Zhèxiē shì nǚ háizi chuān de yīfu, nán háizi de yīfu zài nàr.", vietnamese: "Không được. Những cái này là quần áo con gái mặc, quần áo của con trai ở đằng kia." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "好的。", pinyin: "Hǎo de.", vietnamese: "Được rồi." }
        ],
        trueFalseQuestions: [
          {
            id: "b10-t3-q1",
            statementCn: "这件一百元的衣服很贵，也不太好看。",
            statementPinyin: "Zhè jiàn yìbǎi yuán de yīfu hěn guì, yě bú tài hǎokàn.",
            statementVi: "Chiếc áo 100 tệ này rất đắt và cũng không đẹp lắm.",
            isCorrect: false,
            explanationVi: 'Sai. Lưu Minh nhận xét: "好看，也不贵" (Đẹp, cũng không đắt).'
          },
          {
            id: "b10-t3-q2",
            statementCn: "小雪能穿这件衣服，小明不能穿。",
            statementPinyin: "Xiǎoxuě néng chuān zhè jiàn yīfu, Xiǎomíng bù néng chuān.",
            statementVi: "Tiểu Tuyết mặc được chiếc áo này, còn Tiểu Minh không mặc được.",
            isCorrect: true,
            explanationVi: 'Đúng. Vì đây là quần áo của bé gái ("女孩子穿的衣服"), nên Tiểu Tuyết mặc được còn Tiểu Minh không mặc được.'
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "10-1",
        hanzi: "杯子",
        pinyin: "bēizi",
        partOfSpeech: "Danh từ",
        meaningVi: "Cốc, ly",
        radical: "木 (Bộ Mộc)",
        radicalMeaning: "Cái chén cốc uống nước làm từ thân gỗ hoặc vật liệu thiên nhiên",
        exampleCn: "请问，有杯子吗？",
        examplePinyin: "Qǐngwèn, yǒu bēizi ma?",
        exampleVi: "Xin hỏi ở đây có cốc không?"
      },
      {
        id: "10-2",
        hanzi: "售货员",
        pinyin: "shòuhuòyuán",
        partOfSpeech: "Danh từ",
        meaningVi: "Nhân viên bán hàng",
        radical: "口 (Bộ Khẩu) & 贝 (Bộ Bối)",
        radicalMeaning: "Người đứng bán hàng hóa trao đổi tiền tệ trong cửa hàng",
        exampleCn: "售货员非常热情。",
        examplePinyin: "Shòuhuòyuán fēicháng rèqíng.",
        exampleVi: "Nhân viên bán hàng rất nhiệt tình."
      },
      {
        id: "10-3",
        hanzi: "这边",
        pinyin: "zhèbiān",
        partOfSpeech: "Đại từ",
        meaningVi: "Bên này",
        radical: "辶 (Bộ Xước)",
        radicalMeaning: "Chỉ về phía vị trí gần người nói",
        exampleCn: "杯子在这边。",
        examplePinyin: "Bēizi zài zhèbiān.",
        exampleVi: "Cốc ở phía bên này."
      },
      {
        id: "10-4",
        hanzi: "钱",
        pinyin: "qián",
        partOfSpeech: "Danh từ",
        meaningVi: "Tiền",
        radical: "钅 (Bộ Kim)",
        radicalMeaning: "Tiền đúc bằng kim loại đồng, bạc, vàng",
        exampleCn: "多少钱一个？",
        examplePinyin: "Duōshao qián yí gè?",
        exampleVi: "Bao nhiêu tiền một cái?"
      },
      {
        id: "10-5",
        hanzi: "这些",
        pinyin: "zhèxiē",
        partOfSpeech: "Đại từ",
        meaningVi: "Những cái này",
        radical: "辶 (Bộ Xước) & 止 (Bộ Chỉ)",
        radicalMeaning: "Chỉ số lượng nhiều các vật ở gần người nói",
        exampleCn: "这些五块钱一个。",
        examplePinyin: "Zhèxiē wǔ kuài qián yí gè.",
        exampleVi: "Những cái này năm tệ một cái."
      },
      {
        id: "10-6",
        hanzi: "块",
        pinyin: "kuài",
        partOfSpeech: "Lượng từ",
        meaningVi: "Tệ (đồng tiền, khẩu ngữ)",
        radical: "土 (Bộ Thổ)",
        radicalMeaning: "Thỏi bạc đúc từng khối dùng làm tiền tệ trao đổi",
        exampleCn: "五块钱。",
        examplePinyin: "Wǔ kuài qián.",
        exampleVi: "Năm tệ."
      },
      {
        id: "10-7",
        hanzi: "那些",
        pinyin: "nàxiē",
        partOfSpeech: "Đại từ",
        meaningVi: "Những cái kia",
        radical: "阝 (Bộ Ấp) & 止 (Bộ Chỉ)",
        radicalMeaning: "Chỉ số lượng nhiều các vật ở khoảng cách xa người nói",
        exampleCn: "那些十块钱一个。",
        examplePinyin: "Nàxiē shí kuài qián yí gè.",
        exampleVi: "Những cái kia mười tệ một cái."
      },
      {
        id: "10-8",
        hanzi: "这儿",
        pinyin: "zhèr",
        partOfSpeech: "Đại từ",
        meaningVi: "Đây, ở đây",
        radical: "辶 (Bộ Xước) & 儿 (Bộ Nhi)",
        radicalMeaning: "Địa điểm ngay chỗ người nói đang đứng",
        exampleCn: "这儿的苹果真便宜！",
        examplePinyin: "Zhèr de píngguǒ zhēn piányi!",
        exampleVi: "Táo ở đây thật rẻ!"
      },
      {
        id: "10-9",
        hanzi: "水果",
        pinyin: "shuǐguǒ",
        partOfSpeech: "Danh từ",
        meaningVi: "Hoa quả, trái cây",
        radical: "水 (Bộ Thủy) & 木 (Bộ Mộc)",
        radicalMeaning: "Quả cây mọng nước mát lành ngọt ngào",
        exampleCn: "你想买什么水果？",
        examplePinyin: "Nǐ xiǎng mǎi shénme shuǐguǒ?",
        exampleVi: "Bạn muốn mua hoa quả gì?"
      },
      {
        id: "10-10",
        hanzi: "少",
        pinyin: "shǎo",
        partOfSpeech: "Tính từ",
        meaningVi: "Ít",
        radical: "小 (Bộ Tiểu)",
        radicalMeaning: "Số lượng ít ỏi nhỏ bé",
        exampleCn: "今天商店里人很少。",
        examplePinyin: "Jīntiān shāngdiàn lǐ rén hěn shǎo.",
        exampleVi: "Hôm nay trong cửa hàng rất ít người."
      },
      {
        id: "10-11",
        hanzi: "斤",
        pinyin: "jīn",
        partOfSpeech: "Lượng từ",
        meaningVi: "Nửa cân (500 gam)",
        radical: "斤 (Bộ Cân)",
        radicalMeaning: "Đơn vị đo lường trọng lượng truyền thống Trung Quốc (= 0.5kg)",
        exampleCn: "三块钱一斤。",
        examplePinyin: "Sān kuài qián yì jīn.",
        exampleVi: "Ba tệ một cân (nửa kg)."
      },
      {
        id: "10-12",
        hanzi: "苹果",
        pinyin: "píngguǒ",
        partOfSpeech: "Danh từ",
        meaningVi: "Táo",
        radical: "艹 (Bộ Thảo) & 木 (Bộ Mộc)",
        radicalMeaning: "Loài cây ăn quả thơm mát biểu trưng cho sự bình an (bình quả)",
        exampleCn: "苹果真甜。",
        examplePinyin: "Píngguǒ zhēn tián.",
        exampleVi: "Táo thật là ngọt."
      },
      {
        id: "10-13",
        hanzi: "便宜",
        pinyin: "piányi",
        partOfSpeech: "Tính từ",
        meaningVi: "Rẻ",
        radical: "亻 (Bộ Nhân đứng) & 宀 (Bộ Miên)",
        radicalMeaning: "Mức giá tiện lợi vừa vặn dễ mua",
        exampleCn: "这儿的苹果很便宜。",
        examplePinyin: "Zhèr de píngguǒ hěn piányi.",
        exampleVi: "Táo ở đây rất rẻ."
      },
      {
        id: "10-14",
        hanzi: "商店",
        pinyin: "shāngdiàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Cửa hàng",
        radical: "口 (Bộ Khẩu) & 广 (Bộ Quảng)",
        radicalMeaning: "Nơi buôn bán trao đổi hàng hóa tấp nập",
        exampleCn: "学校里有一家商店。",
        examplePinyin: "Xuéxiào lǐ yǒu yì jiā shāngdiàn.",
        exampleVi: "Trong trường học có một cửa hàng."
      },
      {
        id: "10-15",
        hanzi: "衣服",
        pinyin: "yīfu",
        partOfSpeech: "Danh từ",
        meaningVi: "Quần áo",
        radical: "衣 (Bộ Y) & 月 (Bộ Nguyệt)",
        radicalMeaning: "Y phục mặc trên cơ thể giữ ấm và làm đẹp",
        exampleCn: "这件衣服真漂亮。",
        examplePinyin: "Zhè jiàn yīfu zhēn piàoliang.",
        exampleVi: "Bộ quần áo này thật đẹp."
      },
      {
        id: "10-16",
        hanzi: "件",
        pinyin: "jiàn",
        partOfSpeech: "Lượng từ",
        meaningVi: "Chiếc, cái (dùng cho áo, sự việc)",
        radical: "亻 (Bộ Nhân đứng) & 牛 (Bộ Ngưu)",
        radicalMeaning: "Lượng từ đếm y phục áo quần hoặc từng sự vụ",
        exampleCn: "一件衣服。",
        examplePinyin: "Yí jiàn yīfu.",
        exampleVi: "Một chiếc áo."
      },
      {
        id: "10-17",
        hanzi: "元",
        pinyin: "yuán",
        partOfSpeech: "Lượng từ",
        meaningVi: "Tệ (đơn vị tiền tệ văn viết)",
        radical: "一 (Bộ Nhất) & 儿 (Bộ Nhi)",
        radicalMeaning: "Đơn vị tiền tệ chính thức của Nhân dân tệ (RMB)",
        exampleCn: "一百元。",
        examplePinyin: "Yìbǎi yuán.",
        exampleVi: "Một trăm tệ."
      },
      {
        id: "10-18",
        hanzi: "怎么样",
        pinyin: "zěnmeyàng",
        partOfSpeech: "Đại từ",
        meaningVi: "Như thế nào",
        radical: "心 (Bộ Tâm) & 木 (Bộ Mộc)",
        radicalMeaning: "Dùng để hỏi thăm đánh giá tính chất, tình trạng hoặc ý kiến",
        exampleCn: "这件衣服怎么样？",
        examplePinyin: "Zhè jiàn yīfu zěnmeyàng?",
        exampleVi: "Bộ quần áo này thế nào?"
      },
      {
        id: "10-19",
        hanzi: "贵",
        pinyin: "guì",
        partOfSpeech: "Tính từ",
        meaningVi: "Đắt",
        radical: "贝 (Bộ Bối)",
        radicalMeaning: "Vỏ sò tiền cổ quý giá, giá trị cao đắt đỏ",
        exampleCn: "太贵了！",
        examplePinyin: "Tài guì le!",
        exampleVi: "Đắt quá rồi!"
      },
      {
        id: "10-20",
        hanzi: "穿",
        pinyin: "chuān",
        partOfSpeech: "Động từ",
        meaningVi: "Mặc, xỏ",
        radical: "穴 (Bộ Huyệt) & 牙 (Bộ Nha)",
        radicalMeaning: "Xỏ người luồn vào trong áo quần, giày dép",
        exampleCn: "你想穿哪件？",
        examplePinyin: "Nǐ xiǎng chuān nǎ jiàn?",
        exampleVi: "Bạn muốn mặc chiếc nào?"
      },
      {
        id: "10-21",
        hanzi: "女",
        pinyin: "nǚ",
        partOfSpeech: "Tính từ",
        meaningVi: "Nữ",
        radical: "女 (Bộ Nữ)",
        radicalMeaning: "Hình dáng người phụ nữ thướt tha trang nhã",
        exampleCn: "女衣服。",
        examplePinyin: "Nǚ yīfu.",
        exampleVi: "Quần áo nữ."
      },
      {
        id: "10-22",
        hanzi: "男",
        pinyin: "nán",
        partOfSpeech: "Tính từ",
        meaningVi: "Nam",
        radical: "田 (Bộ Điền) & 力 (Bộ Lực)",
        radicalMeaning: "Người đàn ông dùng sức lực cày cấy ngoài đồng ruộng",
        exampleCn: "男老师。",
        examplePinyin: "Nán lǎoshī.",
        exampleVi: "Thầy giáo nam."
      },
      {
        id: "10-23",
        hanzi: "那儿",
        pinyin: "nàr",
        partOfSpeech: "Đại từ",
        meaningVi: "Đó, kia, chỗ đó",
        radical: "阝 (Bộ Ấp) & 儿 (Bộ Nhi)",
        radicalMeaning: "Địa điểm ở khoảng cách xa người nói",
        exampleCn: "那儿有商店。",
        examplePinyin: "Nàr yǒu shāngdiàn.",
        exampleVi: "Chỗ kia có cửa hàng."
      }
    ],
    grammar: [
      {
        id: "g10-1",
        title: "1. Cách biểu đạt số tiền trong tiếng Trung (人民币 - Rénmínbì)",
        formula:
          "Văn viết (trang trọng): 元 (yuán)  →  角 (jiǎo)  →  分 (fēn)\nKhẩu ngữ (văn nói hàng ngày): 块 (kuài)  →  毛 (máo)  →  分 (fēn)\nThứ tự đọc (lớn → nhỏ): 元/块  →  角/毛  →  分",
        explanation:
          "Tiền tệ Trung Quốc gọi là Nhân dân tệ (人民币 - Rénmínbì), gồm 3 bậc đơn vị từ lớn đến nhỏ theo hệ thống văn viết (元 → 角 → 分) và khẩu ngữ (块 → 毛 → 分). Khi đọc số tiền luôn đọc từ hàng lớn nhất đến nhỏ nhất. Với tiền chẵn hào ở vị trí cuối trong khẩu ngữ, chữ “毛” có thể lược bỏ (ví dụ: 3.20 元 thường nói tắt là 三块二 sān kuài èr hoặc nói đủ là 三块二毛 sān kuài èr máo). Khi số hào bằng 0 và có số xu lẻ ở hàng phân, bắt buộc phải đọc chữ 零 (líng) và giữ nguyên đơn vị 分 (fēn).",
        examples: [
          { hanzi: "五块钱", pinyin: "wǔ kuài qián", vietnamese: "5.00 元 (5 tệ)" },
          { hanzi: "三块五", pinyin: "sān kuài wǔ", vietnamese: "3.50 元 (3 tệ 5 hào)" },
          { hanzi: "六块零二分", pinyin: "liù kuài líng èr fēn", vietnamese: "6.02 元 (6 tệ lẻ 2 xu — bắt buộc giữ 零 và 分)" },
          { hanzi: "十块零五分", pinyin: "shí kuài líng wǔ fēn", vietnamese: "10.05 元 (10 tệ lẻ 5 xu — bắt buộc giữ 零 và 分)" },
          { hanzi: "二百零二块两毛", pinyin: "èrbǎi líng èr kuài liǎng máo", vietnamese: "202.20 元 (202 tệ 2 hào)" }
        ],
        note: 'Tiền chẵn hào ở vị trí cuối trong khẩu ngữ có thể lược bỏ “毛” (ví dụ: 3.20 元 → 三块二 hoặc 三块二毛). Khi hàng hào bằng 0 và có số xu lẻ ở hàng phân, bắt buộc đọc chữ “零” (líng) và giữ nguyên đơn vị “分” (fēn).'
      },
      {
        id: "g10-2",
        title: "2. Câu vị ngữ tính từ (形容词谓语句)",
        formula: "Chủ ngữ + (Phó từ chỉ mức độ / Phó từ phủ định 不) + Tính từ",
        explanation:
          "Là câu có tính từ trực tiếp làm vị ngữ để miêu tả đặc điểm, tính chất, số lượng hoặc trạng thái của chủ ngữ. Trong câu khẳng định, phía trước tính từ thường đi kèm phó từ chỉ mức độ (như 真 - thật là, 很 - rất, 非常 - vô cùng...) để câu nghe tự nhiên và hoàn chỉnh; dạng phủ định thêm phó từ “不” trước tính từ.",
        examples: [
          { hanzi: "这儿的水果真不少！", pinyin: "Zhèr de shuǐguǒ zhēn bù shǎo!", vietnamese: "Hoa quả ở đây thật nhiều!" },
          { hanzi: "这家商店衣服真多！", pinyin: "Zhè jiā shāngdiàn yīfu zhēn duō!", vietnamese: "Cửa hàng này quần áo thật nhiều!" },
          { hanzi: "我的房间不大。", pinyin: "Wǒ de fángjiān bú dà.", vietnamese: "Phòng của tôi không to." },
          { hanzi: "那个苹果好吃。", pinyin: "Nàge píngguǒ hǎochī.", vietnamese: "Quả táo kia ngon." },
          { hanzi: "这件衣服好看，也不贵。", pinyin: "Zhè jiàn yīfu hǎokàn, yě bú guì.", vietnamese: "Chiếc áo này đẹp, cũng không đắt." }
        ],
        note: 'Tuyệt đối không dùng động từ “是” trước tính từ làm vị ngữ (không nói “我的房间是不大”).'
      },
      {
        id: "g10-3",
        title: '3. Đại từ nghi vấn “怎么样” (zěnmeyàng) — "Như thế nào / Ra sao"',
        formula: "Chủ ngữ / Sự vật / Đề xuất + 怎么样？",
        explanation:
          "Dùng để hỏi về tình hình, tính chất, trạng thái của sự vật/người hoặc dùng để thăm dò ý kiến, nhận xét, gợi ý của đối phương.",
        examples: [
          {
            hanzi: "这个杯子怎么样？—— 我很喜欢，也不贵。",
            pinyin: "Zhège bēizi zěnmeyàng? —— Wǒ hěn xǐhuan, yě bú guì.",
            vietnamese: "Cái cốc này thế nào? —— Tôi rất thích, cũng không đắt."
          },
          {
            hanzi: "这本书怎么样？—— 很好看。",
            pinyin: "Zhè běn shū zěnmeyàng? —— Hěn hǎokàn.",
            vietnamese: "Quyển sách này thế nào? —— Rất hay."
          },
          {
            hanzi: "这件一百元，怎么样？",
            pinyin: "Zhè jiàn yìbǎi yuán, zěnmeyàng?",
            vietnamese: "Cái này 100 tệ, anh thấy thế nào?"
          },
          {
            hanzi: "这个菜怎么样？—— 这个菜不太好吃，我不喜欢。",
            pinyin: "Zhège cài zěnmeyàng? —— Zhège cài bú tài hǎochī, wǒ bù xǐhuan.",
            vietnamese: "Món ăn này thế nào? —— Món này không ngon lắm, tôi không thích."
          }
        ],
        note: 'Câu hỏi với “怎么样？” đã là câu nghi vấn nên không thêm trợ từ nghi vấn “吗” ở cuối câu.'
      }
    ],
    completionDrills: [
      {
        id: "cd10-1",
        context: "Vương Nhất Tuyết đi chọn cốc ở cửa hàng:",
        promptSpeaker: "Vương Nhất Tuyết",
        promptText: "多少钱一个？",
        promptPinyin: "Duōshao qián yí gè?",
        promptVi: "Bao nhiêu tiền một cái ạ?",
        responseSpeaker: "Nhân viên bán hàng",
        options: ["五块钱一个。", "他是医生。", "我没有时间。", "明天见。"],
        correctAnswer: "五块钱一个。",
        expectedPinyin: "Wǔ kuài qián yí gè.",
        expectedVi: "Năm tệ một cái.",
        explanation: 'Hỏi "多少钱一个？" thì trả lời số tiền: "五块钱一个。"'
      }
    ]
  },
  {
    id: 11,
    titleCn: "我读大学呢",
    titlePinyin: "Wǒ dú dàxué ne",
    titleVi: "Bài 11: Tôi đang học đại học",
    descriptionVi: "Diễn tả hành động đang tiếp diễn với 在/正在...呢, động từ năng nguyện 要.",
    dialogue: [
      { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "你还在读大学吗？", pinyin: "Nǐ hái zài dú dàxué ma?", vietnamese: "Bạn vẫn đang học đại học à?" },
      { speaker: "李文 (Lý Văn)", hanzi: "对，我读大学呢，还是大学生。", pinyin: "Duì, wǒ dú dàxué ne, hái shì dàxuéshēng.", vietnamese: "Đúng vậy, tôi đang học đại học, vẫn là sinh viên." },
      { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "你们学习忙不忙？", pinyin: "Nǐmen xuéxí máng bu máng?", vietnamese: "Việc học của các bạn có bận không?" },
      { speaker: "李文 (Lý Văn)", hanzi: "非常忙，我学医，我们的课很多。", pinyin: "Fēicháng máng, wǒ xué yī, wǒmen de kè hěn duō.", vietnamese: "Vô cùng bận, tôi học y, tiết học của chúng tôi rất nhiều." }
    ],
    lessonTexts: [
      {
        id: "b11-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Trên đường, khi Lý Văn đang tìm khách sạn/nhà hàng, Vương Nhất Phi gọi điện thoại cho anh ấy",
        lines: [
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "喂，李文，你什么时候能到饭店？", pinyin: "Wèi, Lǐ Wén, nǐ shénme shíhou néng dào fàndiàn?", vietnamese: "Alo, Lý Văn, khi nào bạn có thể đến nhà hàng?" },
          { speaker: "李文 (Lý Văn)", hanzi: "还不知道，正在找呢。它是不是在超市后边？", pinyin: "Hái bù zhīdào, zhèngzài zhǎo ne. Tā shì bu shì zài chāoshì hòubian?", vietnamese: "Vẫn chưa biết, đang tìm đây. Có phải nó ở phía sau siêu thị không?" },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "是的。你开车没开车？", pinyin: "Shì de. Nǐ kāichē méi kāichē?", vietnamese: "Đúng vậy. Bạn có lái xe không?" },
          { speaker: "李文 (Lý Văn)", hanzi: "我没开车，坐车呢。", pinyin: "Wǒ méi kāichē, zuòchē ne.", vietnamese: "Tôi không lái xe, tôi đang đi taxi (ngồi xe)." }
        ],
        trueFalseQuestions: [
          {
            id: "b11-t1-q1",
            statementCn: "饭店在超市后边。",
            statementPinyin: "Fàndiàn zài chāoshì hòubian.",
            statementVi: "Nhà hàng/khách sạn ở phía sau siêu thị.",
            isCorrect: true,
            explanationVi: 'Đúng. Khi Lý Văn hỏi có phải nó ở phía sau siêu thị không, Vương Nhất Phi xác nhận "是的" (Đúng vậy).'
          },
          {
            id: "b11-t1-q2",
            statementCn: "李文自己开车去饭店。",
            statementPinyin: "Lǐ Wén zìjǐ kāichē qù fàndiàn.",
            statementVi: "Lý Văn tự lái xe đến nhà hàng.",
            isCorrect: false,
            explanationVi: 'Sai. Lý Văn nói rõ: "我没开车，坐车呢" (Tôi không lái xe, tôi đang đi xe).'
          }
        ]
      },
      {
        id: "b11-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Ở trong nhà hàng/khách sạn, Vương Nhất Phi và Lý Văn gặp mặt trò chuyện",
        lines: [
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "你还在读大学吗？", pinyin: "Nǐ hái zài dú dàxué ma?", vietnamese: "Bạn vẫn đang học đại học à?" },
          { speaker: "李文 (Lý Văn)", hanzi: "对，我读大学呢，还是大学生。", pinyin: "Duì, wǒ dú dàxué ne, hái shì dàxuéshēng.", vietnamese: "Đúng vậy, tôi đang học đại học, vẫn là sinh viên." },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "你们学习忙不忙？", pinyin: "Nǐmen xuéxí máng bu máng?", vietnamese: "Việc học của các bạn có bận không?" },
          { speaker: "李文 (Lý Văn)", hanzi: "非常忙，我学医，我们的课很多。", pinyin: "Fēicháng máng, wǒ xué yī, wǒmen de kè hěn duō.", vietnamese: "Vô cùng bận, tôi học y, tiết học của chúng tôi rất nhiều." }
        ],
        trueFalseQuestions: [
          {
            id: "b11-t2-q1",
            statementCn: "李文现在是大学生，他学医。",
            statementPinyin: "Lǐ Wén xiànzài shì dàxuéshēng, tā xué yī.",
            statementVi: "Lý Văn hiện là sinh viên đại học, anh ấy học ngành y.",
            isCorrect: true,
            explanationVi: 'Đúng. Lý Văn trả lời: "我读大学呢，还是大学生" và "我学医".'
          },
          {
            id: "b11-t2-q2",
            statementCn: "李文的学习不忙，他们的课很少。",
            statementPinyin: "Lǐ Wén de xuéxí bù máng, tāmen de kè hěn shǎo.",
            statementVi: "Việc học của Lý Văn không bận, tiết học của họ rất ít.",
            isCorrect: false,
            explanationVi: 'Sai. Lý Văn nói: "非常忙，我学医，我们的课很多" (Vô cùng bận, tiết học của chúng tôi rất nhiều).'
          }
        ]
      },
      {
        id: "b11-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Sáng sớm thứ Bảy, Lưu Minh phải đến bệnh viện làm việc tăng ca, trước khi ra khỏi nhà trò chuyện với con gái",
        lines: [
          { speaker: "刘明 (Lưu Minh)", hanzi: "弟弟起床没起床呢？", pinyin: "Dìdi, qǐchuáng méi qǐchuáng ne?", vietnamese: "Em trai đã ngủ dậy chưa con?" },
          { speaker: "刘小雪 (Lưu Tiểu Tuyết)", hanzi: "没起床呢，还在睡觉。", pinyin: "Méi qǐchuáng ne, hái zài shuìjiào.", vietnamese: "Chưa ngủ dậy ạ, em vẫn đang ngủ." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "还睡呢？他今天去不去那里？", pinyin: "Hái shuì ne? Tā jīntiān qù bu qù nàlǐ?", vietnamese: "Vẫn còn ngủ à? Hôm nay nó có đi đến đó không?" },
          { speaker: "刘小雪 (Lưu Tiểu Tuyết)", hanzi: "去哪里？", pinyin: "Qù nǎlǐ?", vietnamese: "Đi đâu ạ?" },
          { speaker: "刘明 (Lưu Minh)", hanzi: "去超市。", pinyin: "Qù chāoshì.", vietnamese: "Đi siêu thị." },
          { speaker: "刘小雪 (Lưu Tiểu Tuyết)", hanzi: "我昨天问他，他对我说，他不去，他今天要和小朋友玩。", pinyin: "Wǒ zuótiān wèn tā, tā duì wǒ shuō, tā bù qù, tā jīntiān yào hé xiǎopéngyou wán.", vietnamese: "Hôm qua con hỏi nó, nó nói với con là nó không đi, hôm nay nó phải đi chơi với các bạn nhỏ." }
        ],
        trueFalseQuestions: [
          {
            id: "b11-t3-q1",
            statementCn: "弟弟已经起床了。",
            statementPinyin: "Dìdi yǐjīng qǐchuáng le.",
            statementVi: "Em trai đã thức dậy rồi.",
            isCorrect: false,
            explanationVi: 'Sai. Lưu Tiểu Tuyết nói: "没起床呢，还在睡觉" (Chưa ngủ dậy ạ, em vẫn đang ngủ).'
          },
          {
            id: "b11-t3-q2",
            statementCn: "弟弟今天不去超市，他要和小朋友玩。",
            statementPinyin: "Dìdi jīntiān bú qù chāoshì, tā yào hé xiǎopéngyou wán.",
            statementVi: "Hôm nay em trai không đi siêu thị, cậu bé muốn chơi cùng các bạn nhỏ.",
            isCorrect: true,
            explanationVi: "Đúng. Em trai nói với chị là hôm nay không đi siêu thị mà chơi cùng các bạn nhỏ."
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "11-1",
        hanzi: "时候",
        pinyin: "shíhou",
        partOfSpeech: "Danh từ",
        meaningVi: "Lúc, khi",
        radical: "日 (Bộ Nhật) & 亻 (Bộ Nhân đứng)",
        radicalMeaning: "Khoảng thời gian trong ngày biểu thị thời điểm",
        exampleCn: "你什么时候来？",
        examplePinyin: "Nǐ shénme shíhou lái?",
        exampleVi: "Khi nào bạn đến?"
      },
      {
        id: "11-2",
        hanzi: "饭店",
        pinyin: "fàndiàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Nhà hàng, quán ăn",
        radical: "饣 (Bộ Thực) & 广 (Bộ Quảng)",
        radicalMeaning: "Cửa hàng ăn uống phục vụ ẩm thực",
        exampleCn: "我们在饭店吃晚饭。",
        examplePinyin: "Wǒmen zài fàndiàn chī wǎnfàn.",
        exampleVi: "Chúng tôi ăn tối ở nhà hàng."
      },
      {
        id: "11-3",
        hanzi: "知道",
        pinyin: "zhīdào",
        partOfSpeech: "Động từ",
        meaningVi: "Biết",
        radical: "矢 (Bộ Thỉ) & 辶 (Bộ Xước)",
        radicalMeaning: "Mũi tên thông suốt đạo lý, nhận biết rõ sự tình",
        exampleCn: "我知道他的名字。",
        examplePinyin: "Wǒ zhīdào tā de míngzi.",
        exampleVi: "Tôi biết tên của anh ấy."
      },
      {
        id: "11-4",
        hanzi: "正在",
        pinyin: "zhèngzài",
        partOfSpeech: "Phó từ",
        meaningVi: "Đang",
        radical: "止 (Bộ Chỉ) & 土 (Bộ Thổ)",
        radicalMeaning: "Hành động ngay lúc này đang diễn ra",
        exampleCn: "我正在看电视。",
        examplePinyin: "Wǒ zhèngzài kàn diànshì.",
        exampleVi: "Tôi đang xem TV."
      },
      {
        id: "11-5",
        hanzi: "找",
        pinyin: "zhǎo",
        partOfSpeech: "Động từ",
        meaningVi: "Tìm",
        radical: "扌 (Bộ Thủ)",
        radicalMeaning: "Bàn tay tìm kiếm kiếm vật",
        exampleCn: "你在找什么？",
        examplePinyin: "Nǐ zài zhǎo shénme?",
        exampleVi: "Bạn đang tìm gì thế?"
      },
      {
        id: "11-6",
        hanzi: "开车",
        pinyin: "kāichē",
        partOfSpeech: "Động từ",
        meaningVi: "Lái xe",
        radical: "廾 (Bộ Củng) & 车 (Bộ Xa)",
        radicalMeaning: "Hai tay mở khóa điều khiển xe chạy",
        exampleCn: "爸爸在开车。",
        examplePinyin: "Bàba zài kāichē.",
        exampleVi: "Bố đang lái xe."
      },
      {
        id: "11-7",
        hanzi: "车",
        pinyin: "chē",
        partOfSpeech: "Danh từ",
        meaningVi: "Xe",
        radical: "车 (Bộ Xa)",
        radicalMeaning: "Phương tiện có bánh xe chuyên chở",
        exampleCn: "这是谁的车？",
        examplePinyin: "Zhè shì shéi de chē?",
        exampleVi: "Đây là xe của ai?"
      },
      {
        id: "11-8",
        hanzi: "在",
        pinyin: "zài",
        partOfSpeech: "Phó từ",
        meaningVi: "Đang (tiếp diễn)",
        radical: "土 (Bộ Thổ)",
        radicalMeaning: "Đang duy trì hành động ngay thời điểm nói",
        exampleCn: "他在睡觉。",
        examplePinyin: "Tā zài shuìjiào.",
        exampleVi: "Anh ấy đang ngủ."
      },
      {
        id: "11-9",
        hanzi: "读",
        pinyin: "dú",
        partOfSpeech: "Động từ",
        meaningVi: "Học, đọc",
        radical: "讠 (Bộ Ngôn)",
        radicalMeaning: "Phát âm đọc chữ thành tiếng, học tập nghiên cứu",
        exampleCn: "我读大学呢。",
        examplePinyin: "Wǒ dú dàxué ne.",
        exampleVi: "Tôi đang học đại học nè."
      },
      {
        id: "11-10",
        hanzi: "大学",
        pinyin: "dàxué",
        partOfSpeech: "Danh từ",
        meaningVi: "Đại học",
        radical: "大 (Bộ Đại) & 子 (Bộ Tử)",
        radicalMeaning: "Học viện cấp bậc cao nhất",
        exampleCn: "北京大学。",
        examplePinyin: "Běijīng Dàxué.",
        exampleVi: "Đại học Bắc Kinh."
      },
      {
        id: "11-11",
        hanzi: "大学生",
        pinyin: "dàxuéshēng",
        partOfSpeech: "Danh từ",
        meaningVi: "Sinh viên",
        radical: "生 (Bộ Sinh)",
        radicalMeaning: "Người học tập tại các trường đại học",
        exampleCn: "我们都是大学生。",
        examplePinyin: "Wǒmen dōu shì dàxuéshēng.",
        exampleVi: "Chúng tôi đều là sinh viên."
      },
      {
        id: "11-12",
        hanzi: "学",
        pinyin: "xué",
        partOfSpeech: "Động từ",
        meaningVi: "Học",
        radical: "子 (Bộ Tử)",
        radicalMeaning: "Đứa trẻ tiếp thu tri thức",
        exampleCn: "我学汉语。",
        examplePinyin: "Wǒ xué Hànyǔ.",
        exampleVi: "Tôi học tiếng Trung."
      },
      {
        id: "11-13",
        hanzi: "医",
        pinyin: "yī",
        partOfSpeech: "Danh từ",
        meaningVi: "Y, y học",
        radical: "匚 (Bộ Phương)",
        radicalMeaning: "Hòm thuốc và dụng cụ chữa trị bệnh tật",
        exampleCn: "他学医。",
        examplePinyin: "Tā xué yī.",
        exampleVi: "Anh ấy học ngành y."
      },
      {
        id: "11-14",
        hanzi: "弟弟",
        pinyin: "dìdi",
        partOfSpeech: "Danh từ",
        meaningVi: "Em trai",
        radical: "弓 (Bộ Cung)",
        radicalMeaning: "Người em trai nhỏ tuổi trong gia đình",
        exampleCn: "这是我弟弟。",
        examplePinyin: "Zhè shì wǒ dìdi.",
        exampleVi: "Đây là em trai tôi."
      },
      {
        id: "11-15",
        hanzi: "起床",
        pinyin: "qǐchuáng",
        partOfSpeech: "Động từ",
        meaningVi: "Thức dậy",
        radical: "走 (Bộ Tẩu) & 广 (Bộ Quảng)",
        radicalMeaning: "Rời khỏi giường chiếu đứng dậy",
        exampleCn: "我早上六点起床。",
        examplePinyin: "Wǒ zǎoshang liù diǎn qǐchuáng.",
        exampleVi: "Tôi thức dậy lúc 6 giờ sáng."
      },
      {
        id: "11-16",
        hanzi: "睡觉",
        pinyin: "shuìjiào",
        partOfSpeech: "Động từ",
        meaningVi: "Ngủ",
        radical: "目 (Bộ Mục) & 见 (Bộ Kiến)",
        radicalMeaning: "Khép mắt buông bỏ mệt mỏi chìm vào giấc ngủ",
        exampleCn: "弟弟在睡觉呢。",
        examplePinyin: "Dìdi zài shuìjiào ne.",
        exampleVi: "Em trai đang ngủ đấy."
      },
      {
        id: "11-17",
        hanzi: "睡",
        pinyin: "shuì",
        partOfSpeech: "Động từ",
        meaningVi: "Ngủ",
        radical: "目 (Bộ Mục)",
        radicalMeaning: "Mí mắt rủ xuống nghỉ ngơi",
        exampleCn: "快去睡吧。",
        examplePinyin: "Kuài qù shuì ba.",
        exampleVi: "Mau đi ngủ đi."
      },
      {
        id: "11-18",
        hanzi: "那里",
        pinyin: "nàlǐ",
        partOfSpeech: "Đại từ",
        meaningVi: "Bên đó, chỗ đó",
        radical: "阝 (Bộ Ấp) & 里 (Bộ Lý)",
        radicalMeaning: "Nơi chốn ở khoảng cách xa người nói",
        exampleCn: "那里有很多人。",
        examplePinyin: "Nàlǐ yǒu hěn duō rén.",
        exampleVi: "Bên đó có rất nhiều người."
      },
      {
        id: "11-19",
        hanzi: "哪里",
        pinyin: "nǎlǐ",
        partOfSpeech: "Đại từ",
        meaningVi: "Ở đâu",
        radical: "口 (Bộ Khẩu) & 里 (Bộ Lý)",
        radicalMeaning: "Đại từ dùng để hỏi vị trí nơi chốn",
        exampleCn: "你要去哪里？",
        examplePinyin: "Nǐ yào qù nǎlǐ?",
        exampleVi: "Bạn muốn đi đâu?"
      },
      {
        id: "11-20",
        hanzi: "昨天",
        pinyin: "zuótiān",
        partOfSpeech: "Danh từ",
        meaningVi: "Hôm qua",
        radical: "日 (Bộ Nhật) & 大 (Bộ Đại)",
        radicalMeaning: "Ngày liền trước ngày hôm nay",
        exampleCn: "昨天是星期日。",
        examplePinyin: "Zuótiān shì xīngqīrì.",
        exampleVi: "Hôm qua là Chủ nhật."
      },
      {
        id: "11-21",
        hanzi: "问",
        pinyin: "wèn",
        partOfSpeech: "Động từ",
        meaningVi: "Hỏi",
        radical: "门 (Bộ Môn) & 口 (Bộ Khẩu)",
        radicalMeaning: "Mở cửa cất tiếng hỏi han",
        exampleCn: "老师问了我一个问题。",
        examplePinyin: "Lǎoshī wèn le wǒ yí gè wèntí.",
        exampleVi: "Cô giáo hỏi tôi một câu hỏi."
      },
      {
        id: "11-22",
        hanzi: "对",
        pinyin: "duì",
        partOfSpeech: "Giới từ",
        meaningVi: "Về phía, với, đối với",
        radical: "寸 (Bộ Thốn)",
        radicalMeaning: "Hướng hành động về phía một đối tượng cụ thể",
        exampleCn: "他对我说。",
        examplePinyin: "Tā duì wǒ shuō.",
        exampleVi: "Anh ấy nói với tôi."
      },
      {
        id: "11-23",
        hanzi: "说",
        pinyin: "shuō",
        partOfSpeech: "Động từ",
        meaningVi: "Nói",
        radical: "讠 (Bộ Ngôn)",
        radicalMeaning: "Lời nói thốt ra từ miệng biểu đạt tâm ý",
        exampleCn: "请你说慢一点儿。",
        examplePinyin: "Qǐng nǐ shuō màn yìdiǎnr.",
        exampleVi: "Xin bạn nói chậm lại một chút."
      },
      {
        id: "11-24",
        hanzi: "要",
        pinyin: "yào",
        partOfSpeech: "Động từ năng nguyện",
        meaningVi: "Muốn",
        radical: "覀 (Bộ Á) & 女 (Bộ Nữ)",
        radicalMeaning: "Ý muốn, nhu cầu hoặc kế hoạch thực hiện",
        exampleCn: "你要去哪里？",
        examplePinyin: "Nǐ yào qù nǎlǐ?",
        exampleVi: "Bạn muốn đi đâu?"
      },
      {
        id: "11-25",
        hanzi: "小朋友",
        pinyin: "xiǎopéngyou",
        partOfSpeech: "Danh từ",
        meaningVi: "Trẻ em",
        radical: "小 (Bộ Tiểu) & 月 (Bộ Nguyệt)",
        radicalMeaning: "Cách gọi trìu mến thân mật dành cho các em nhỏ",
        exampleCn: "小朋友们好！",
        examplePinyin: "Xiǎopéngyoumen hǎo!",
        exampleVi: "Chào các bạn nhỏ!"
      }
    ],
    grammar: [
      {
        id: "g11-1",
        title: "1. Phó từ chỉ thời gian “在 / 正在” (Biểu thị hành động đang diễn ra)",
        formula:
          "Thể khẳng định:\n• Chủ ngữ + 在 / 正在 + Động từ + (Tân ngữ)\n• Chủ ngữ + 在 / 正在 + Động từ + (Tân ngữ) + 呢\n• Chủ ngữ + Động từ + (Tân ngữ) + 呢\nThể phủ định:\n• Chủ ngữ + 没 (有) 在 / 没 (有) 正在 + Động từ + (Tân ngữ) + (呢)",
        explanation:
          "Phó từ “在” hoặc “正在” được đặt trước động từ nhằm biểu thị một hành động đang được tiến hành hoặc một tình trạng/hoạt động đang tiếp tục diễn ra tại thời điểm nói. Trợ từ ngữ khí “呢” thường có thể xuất hiện ở cuối câu để tăng cường ngữ khí tiếp diễn, nhấn mạnh sự việc đang diễn ra. Ở thể phủ định, thêm “没” hoặc “没有” vào trước 在 / 正在 hoặc trước động từ.",
        examples: [
          { hanzi: "我正在找呢。", pinyin: "Wǒ zhèngzài zhǎo ne.", vietnamese: "Tôi đang tìm đây này." },
          { hanzi: "学生们在 / 正在上课呢。", pinyin: "Xuéshengmen zài / zhèngzài shàngkè ne.", vietnamese: "Các học sinh đang lên lớp." },
          { hanzi: "我们读书呢。", pinyin: "Wǒmen dúshū ne.", vietnamese: "Chúng tôi đang đọc sách." },
          { hanzi: "他在睡觉呢。", pinyin: "Tā zài shuìjiào ne.", vietnamese: "Nó đang ngủ đấy." },
          { hanzi: "我没有在看电视。", pinyin: "Wǒ méiyǒu zài kàn diànshì.", vietnamese: "Tôi không đang xem TV." }
        ],
        note: 'Phủ định hành động đang diễn ra dùng “没 (有) 在 / 没 (有) 正在”, không dùng “不在” (ví dụ: 我没有在看电视).'
      },
      {
        id: "g11-2",
        title: "2. Động từ năng nguyện “要” (yào) — Muốn / Định / Sắp làm gì",
        formula: "Chủ ngữ + 要 + Động từ + (Tân ngữ)",
        explanation:
          "“要” đứng trước động từ biểu thị ý muốn, nguyện vọng mạnh mẽ hoặc kế hoạch, dự định rõ ràng sẽ thực hiện một việc nào đó trong thời gian tới. Mở rộng phân biệt: So với “想” (muốn/dự định nhưng thiên về suy nghĩ, cân nhắc), “要” biểu thị quyết tâm và tính kế hoạch cao hơn.",
        examples: [
          { hanzi: "我要去超市。", pinyin: "Wǒ yào qù chāoshì.", vietnamese: "Tôi muốn/sắp đi siêu thị." },
          { hanzi: "弟弟今天要和小朋友玩。", pinyin: "Dìdi jīntiān yào hé xiǎopéngyou wán.", vietnamese: "Hôm nay em trai định/sẽ đi chơi với các bạn nhỏ." },
          { hanzi: "刘明要去医院加班。", pinyin: "Liú Míng yào qù yīyuàn jiābān.", vietnamese: "Lưu Minh phải/sắp đến bệnh viện làm tăng ca." }
        ],
        note: 'So với “想” (muốn/dự định thiên về suy nghĩ, cân nhắc), “要” thể hiện quyết tâm và tính kế hoạch cao hơn. Khi phủ định nghĩa “không muốn làm gì”, khẩu ngữ thường dùng “不想” thay vì “不要” (vì “不要” thường mang nghĩa khuyên ngăn “đừng”).'
      },
      {
        id: "g11-3",
        title: "3. Cụm đại từ nghi vấn “什么时候” (shénme shíhou) — Khi nào / Bao giờ",
        formula: "Chủ ngữ + 什么时候 + Động từ + (Tân ngữ)？",
        explanation:
          "Dùng để hỏi về mốc thời gian diễn ra một sự việc hay hành động. Cụm từ này đóng vai trò trạng ngữ chỉ thời gian nên luôn đứng trước động từ (sau chủ ngữ hoặc đưa lên đầu câu).",
        examples: [
          { hanzi: "你什么时候能到饭店？", pinyin: "Nǐ shénme shíhou néng dào fàndiàn?", vietnamese: "Khi nào bạn có thể đến nhà hàng?" },
          { hanzi: "不知道他什么时候能到。", pinyin: "Bù zhīdào tā shénme shíhou néng dào.", vietnamese: "Không biết khi nào anh ấy có thể tới." }
        ],
        note: 'Cụm “什么时候” đóng vai trò trạng ngữ chỉ thời gian nên luôn đứng trước động từ (sau chủ ngữ hoặc ở đầu câu), và không thêm “吗” ở cuối câu hỏi.'
      }
    ],
    completionDrills: [
      {
        id: "cd11-1",
        context: "Hỏi xem bạn đang làm gì:",
        promptSpeaker: "Vương Nhất Phi",
        promptText: "你在做什么？",
        promptPinyin: "Nǐ zài zuò shénme?",
        promptVi: "Bạn đang làm gì đấy?",
        responseSpeaker: "Lý Văn",
        options: ["我正在看电视呢。", "他是医生。", "九点半见。", "三块钱。"],
        correctAnswer: "我正在看电视呢。",
        expectedPinyin: "Wǒ zhèngzài kàn diànshì ne.",
        expectedVi: "Tôi đang xem ti vi nè.",
        explanation: 'Hỏi hành động đang làm "你在做什么？" trả lời bằng "我正在 + [Hành động] + 呢。"'
      }
    ]
  },
  {
    id: 12,
    titleCn: "昨天下雪了",
    titlePinyin: "Zuótiān xià xuě le",
    titleVi: "Bài 12: Hôm qua tuyết rơi rồi",
    descriptionVi: "Miêu tả thời tiết, tình hình sức khỏe, trợ từ ngữ khí 了(1) biểu thị biến đổi và cấu trúc 太...了.",
    dialogue: [
      { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "今天天气怎么样？", pinyin: "Jīntiān tiānqì zěnmeyàng?", vietnamese: "Hôm nay thời tiết thế nào?" },
      { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "这里的天不太好，下雨了。", pinyin: "Zhèlǐ de tiān bú tài hǎo, xiàyǔ le.", vietnamese: "Trời ở đây không đẹp lắm, mưa rồi." },
      { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "雨大吗？", pinyin: "Yǔ dà ma?", vietnamese: "Mưa to không?" },
      { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "有点儿大，我觉得很冷。", pinyin: "Yǒudiǎnr dà, wǒ juéde hěn lěng.", vietnamese: "Hơi to, tôi cảm thấy rất lạnh." }
    ],
    lessonTexts: [
      {
        id: "b12-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Vương Nhất Tuyết gọi điện cho Vương Nhất Phi, hỏi thăm về tình hình bên chỗ Vương Nhất Phi",
        lines: [
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "今天天气怎么样？", pinyin: "Jīntiān tiānqì zěnmeyàng?", vietnamese: "Hôm nay thời tiết thế nào?" },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "这里的天不太好，下雨了。", pinyin: "Zhèlǐ de tiān bú tài hǎo, xiàyǔ le.", vietnamese: "Trời ở đây không đẹp lắm, mưa rồi." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "雨大吗？", pinyin: "Yǔ dà ma?", vietnamese: "Mưa to không?" },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "有点儿大，我觉得很冷。", pinyin: "Yǒudiǎnr dà, wǒ juéde hěn lěng.", vietnamese: "Hơi to, tôi cảm thấy rất lạnh." }
        ],
        trueFalseQuestions: [
          {
            id: "b12-t1-q1",
            statementCn: "王一飞那儿的天气很好。",
            statementPinyin: "Wáng Yīfēi nàr de tiānqì hěn hǎo.",
            statementVi: "Thời tiết bên chỗ Vương Nhất Phi rất đẹp.",
            isCorrect: false,
            explanationVi: 'Sai. Vương Nhất Phi nói: "这里的天不太好，下雨了" (Trời ở đây không đẹp lắm, mưa rồi).'
          },
          {
            id: "b12-t1-q2",
            statementCn: "那儿的雨有点儿大，王一飞觉得很冷。",
            statementPinyin: "Nàr de yǔ yǒudiǎnr dà, Wáng Yīfēi juéde hěn lěng.",
            statementVi: "Mưa ở đó hơi to và Vương Nhất Phi cảm thấy rất lạnh.",
            isCorrect: true,
            explanationVi: 'Đúng. Vương Nhất Phi trả lời: "有点儿大，我觉得很冷".'
          }
        ]
      },
      {
        id: "b12-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Trong thang máy công ty, Vương Nhất Tuyết và Dương Đồng Lạc đang nói chuyện",
        lines: [
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "昨天下雪了。", pinyin: "Zuótiān xiàxuě le.", vietnamese: "Hôm qua tuyết rơi rồi." },
          { speaker: "杨同乐 (Dương Đồng Lạc)", hanzi: "是的，太冷了。", pinyin: "Shì de, tài lěng le.", vietnamese: "Đúng vậy, lạnh quá." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "你昨天没来公司，生病了？", pinyin: "Nǐ zuótiān méi lái gōngsī, shēngbìng le?", vietnamese: "Bạn hôm qua không đến công ty, ốm rồi à?" },
          { speaker: "杨同乐 (Dương Đồng Lạc)", hanzi: "对，我昨天去医院看病了。", pinyin: "Duì, wǒ zuótiān qù yīyuàn kànbìng le.", vietnamese: "Đúng vậy, hôm qua tôi đi bệnh viện khám bệnh rồi." }
        ],
        trueFalseQuestions: [
          {
            id: "b12-t2-q1",
            statementCn: "昨天天气太热了，杨同乐去公司了。",
            statementPinyin: "Zuótiān tiānqì tài rè le, Yáng Tónglè qù gōngsī le.",
            statementVi: "Hôm qua trời nóng quá, Dương Đồng Lạc đã đến công ty.",
            isCorrect: false,
            explanationVi: 'Sai. Hôm qua tuyết rơi rất lạnh ("太冷了"), Dương Đồng Lạc bị ốm nên không đến công ty.'
          },
          {
            id: "b12-t2-q2",
            statementCn: "杨同乐昨天生病了，去了医院看病。",
            statementPinyin: "Yáng Tónglè zuótiān shēngbìng le, qù le yīyuàn kànbìng.",
            statementVi: "Hôm qua Dương Đồng Lạc bị ốm và đã đi bệnh viện khám bệnh.",
            isCorrect: true,
            explanationVi: 'Đúng. Dương Đồng Lạc xác nhận: "对，我昨天去医院看病了".'
          }
        ]
      },
      {
        id: "b12-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Trong bệnh viện, bệnh nhân và bác sĩ Hồ đang nói chuyện",
        lines: [
          { speaker: "刘明 (Lưu Minh)", hanzi: "医生，我病了。", pinyin: "Yīshēng, wǒ bìng le.", vietnamese: "Bác sĩ, tôi bị ốm rồi." },
          { speaker: "胡医生 (Bác sĩ Hồ)", hanzi: "我看看。你觉得怎么样？", pinyin: "Wǒ kànkan. Nǐ juéde zěnmeyàng?", vietnamese: "Tôi xem một chút. Bạn cảm thấy thế nào?" },
          { speaker: "刘明 (Lưu Minh)", hanzi: "我很冷。", pinyin: "Wǒ hěn lěng.", vietnamese: "Tôi rất lạnh." },
          { speaker: "胡医生 (Bác sĩ Hồ)", hanzi: "好的，吃一点儿药，今天休息半天吧。", pinyin: "Hǎo de, chī yìdiǎnr yào, jīntiān xiūxi bàntiān ba.", vietnamese: "Được rồi, uống một chút thuốc, hôm nay nghỉ ngơi nửa ngày đi nhé." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "好的。", pinyin: "Hǎo de.", vietnamese: "Vâng ạ." },
          { speaker: "胡医生 (Bác sĩ Hồ)", hanzi: "回家后再喝些热水。", pinyin: "Huí jiā hòu zài hē xiē rèshuǐ.", vietnamese: "Sau khi về nhà thì uống thêm chút nước nóng." }
        ],
        trueFalseQuestions: [
          {
            id: "b12-t3-q1",
            statementCn: "刘明觉得很冷，他生病了。",
            statementPinyin: "Liú Míng juéde hěn lěng, tā shēngbìng le.",
            statementVi: "Lưu Minh cảm thấy rất lạnh, anh ấy bị ốm rồi.",
            isCorrect: true,
            explanationVi: 'Đúng. Lưu Minh nói với bác sĩ Hồ: "医生，我病了" và "我很冷".'
          },
          {
            id: "b12-t3-q2",
            statementCn: "胡医生让刘明不用吃药，也不用休息。",
            statementPinyin: "Hú yīshēng ràng Liú Míng búyòng chī yào, yě búyòng xiūxi.",
            statementVi: "Bác sĩ Hồ bảo Lưu Minh không cần uống thuốc và cũng không cần nghỉ ngơi.",
            isCorrect: false,
            explanationVi: "Sai. Bác sĩ Hồ khuyên uống một chút thuốc, hôm nay nghỉ ngơi nửa ngày và về nhà uống thêm nước nóng."
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "12-1",
        hanzi: "天气",
        pinyin: "tiānqì",
        partOfSpeech: "Danh từ",
        meaningVi: "Thời tiết",
        radical: "大 (Bộ Đại) & 气 (Bộ Khí)",
        radicalMeaning: "Khí trời mây gió tự nhiên",
        exampleCn: "今天天气怎么样？",
        examplePinyin: "Jīntiān tiānqì zěnmeyàng?",
        exampleVi: "Hôm nay thời tiết thế nào?"
      },
      {
        id: "12-2",
        hanzi: "这里",
        pinyin: "zhèlǐ",
        partOfSpeech: "Đại từ",
        meaningVi: "Ở đây, chỗ này",
        radical: "辶 (Bộ Xước) & 里 (Bộ Lý)",
        radicalMeaning: "Khu vực tại vị trí người nói",
        exampleCn: "这里的苹果很便宜。",
        examplePinyin: "Zhèlǐ de píngguǒ hěn piányi.",
        exampleVi: "Táo ở đây rất rẻ."
      },
      {
        id: "12-3",
        hanzi: "天",
        pinyin: "tiān",
        partOfSpeech: "Danh từ",
        meaningVi: "Trời, thời tiết",
        radical: "大 (Bộ Đại)",
        radicalMeaning: "Bầu trời rộng lớn trên đỉnh đầu",
        exampleCn: "这里的天不太好。",
        examplePinyin: "Zhèlǐ de tiān bú tài hǎo.",
        exampleVi: "Trời ở đây không tốt lắm."
      },
      {
        id: "12-4",
        hanzi: "下雨",
        pinyin: "xiàyǔ",
        partOfSpeech: "Cụm động từ",
        meaningVi: "Mưa, trời mưa",
        radical: "一 (Bộ Nhất) & 雨 (Bộ Vũ)",
        radicalMeaning: "Nước từ trên mây trời rơi xuống",
        exampleCn: "外面下雨了。",
        examplePinyin: "Wàimiàn xiàyǔ le.",
        exampleVi: "Bên ngoài mưa rồi."
      },
      {
        id: "12-5",
        hanzi: "了",
        pinyin: "le",
        partOfSpeech: "Trợ từ ngữ khí",
        meaningVi: "Trợ từ biểu thị sự thay đổi/tình huống mới",
        radical: "亅 (Bộ Quyết)",
        radicalMeaning: "Biểu thị sự việc đã hoàn thành hoặc có sự biến đổi mới",
        exampleCn: "下雨了。",
        examplePinyin: "Xiàyǔ le.",
        exampleVi: "Trời mưa rồi."
      },
      {
        id: "12-6",
        hanzi: "雨",
        pinyin: "yǔ",
        partOfSpeech: "Danh từ",
        meaningVi: "Mưa",
        radical: "雨 (Bộ Vũ)",
        radicalMeaning: "Các giọt mưa rơi xuống từ bầu trời mây mù",
        exampleCn: "雨很大。",
        examplePinyin: "Yǔ hěn dà.",
        exampleVi: "Mưa rất to."
      },
      {
        id: "12-7",
        hanzi: "有点儿",
        pinyin: "yǒudiǎnr",
        partOfSpeech: "Phó từ",
        meaningVi: "Hơi (thường mang sắc thái không như ý)",
        radical: "月 (Bộ Nguyệt) & 灬 (Bộ Hỏa)",
        radicalMeaning: "Một chút ít mức độ, thường dùng trước tính từ tiêu cực",
        exampleCn: "今天有点儿冷。",
        examplePinyin: "Jīntiān yǒudiǎnr lěng.",
        exampleVi: "Hôm nay hơi lạnh."
      },
      {
        id: "12-8",
        hanzi: "觉得",
        pinyin: "juéde",
        partOfSpeech: "Động từ",
        meaningVi: "Cảm thấy",
        radical: "见 (Bộ Kiến) & 彳 (Bộ Xích)",
        radicalMeaning: "Trực giác và nhận thức cảm nhận của bản thân",
        exampleCn: "我觉得很热。",
        examplePinyin: "Wǒ juéde hěn rè.",
        exampleVi: "Tôi cảm thấy rất nóng."
      },
      {
        id: "12-9",
        hanzi: "冷",
        pinyin: "lěng",
        partOfSpeech: "Tính từ",
        meaningVi: "Lạnh",
        radical: "冫 (Bộ Băng)",
        radicalMeaning: "Băng giá rét buốt",
        exampleCn: "太冷了！",
        examplePinyin: "Tài lěng le!",
        exampleVi: "Lạnh quá rồi!"
      },
      {
        id: "12-10",
        hanzi: "下",
        pinyin: "xià",
        partOfSpeech: "Động từ",
        meaningVi: "(tuyết/mưa) Rơi",
        radical: "一 (Bộ Nhất)",
        radicalMeaning: "Từ trên cao rơi xuống mặt đất",
        exampleCn: "下雪了。",
        examplePinyin: "Xià xuě le.",
        exampleVi: "Tuyết rơi rồi."
      },
      {
        id: "12-11",
        hanzi: "雪",
        pinyin: "xuě",
        partOfSpeech: "Danh từ",
        meaningVi: "Tuyết",
        radical: "雨 (Bộ Vũ) & 彐 (Bộ Kệ)",
        radicalMeaning: "Hạt mưa đông kết thành tinh thể tuyết trắng",
        exampleCn: "白雪。",
        examplePinyin: "Bái xuě.",
        exampleVi: "Tuyết trắng."
      },
      {
        id: "12-12",
        hanzi: "来",
        pinyin: "lái",
        partOfSpeech: "Động từ",
        meaningVi: "Đến, tới",
        radical: "木 (Bộ Mộc)",
        radicalMeaning: "Cây lúa trổ bông đem đến mùa màng no ấm, di chuyển lại gần",
        exampleCn: "他今天没来。",
        examplePinyin: "Tā jīntiān méi lái.",
        exampleVi: "Hôm nay anh ấy không đến."
      },
      {
        id: "12-13",
        hanzi: "公司",
        pinyin: "gōngsī",
        partOfSpeech: "Danh từ",
        meaningVi: "Công ty",
        radical: "八 (Bộ Bát) & 口 (Bộ Khẩu)",
        radicalMeaning: "Tổ chức cơ quan cùng quản lý kinh doanh chung",
        exampleCn: "他在一家公司工作。",
        examplePinyin: "Tā zài yì jiā gōngsī gōngzuò.",
        exampleVi: "Anh ấy làm việc ở một công ty."
      },
      {
        id: "12-14",
        hanzi: "生病",
        pinyin: "shēngbìng",
        partOfSpeech: "Động từ",
        meaningVi: "Ốm, mắc bệnh",
        radical: "生 (Bộ Sinh) & 疒 (Bộ Nạch)",
        radicalMeaning: "Cơ thể nảy sinh ốm đau bệnh tật",
        exampleCn: "他生病了，没来上班。",
        examplePinyin: "Tā shēngbìng le, méi lái shàngbān.",
        exampleVi: "Anh ấy bị ốm rồi, không đến đi làm."
      },
      {
        id: "12-15",
        hanzi: "看病",
        pinyin: "kànbìng",
        partOfSpeech: "Động từ",
        meaningVi: "Khám bệnh, chữa bệnh",
        radical: "目 (Bộ Mục) & 疒 (Bộ Nạch)",
        radicalMeaning: "Bác sĩ thăm khám chẩn đoán bệnh cho bệnh nhân",
        exampleCn: "我去医院看病。",
        examplePinyin: "Wǒ qù yīyuàn kànbìng.",
        exampleVi: "Tôi đi bệnh viện khám bệnh."
      },
      {
        id: "12-16",
        hanzi: "病",
        pinyin: "bìng",
        partOfSpeech: "Động từ",
        meaningVi: "Bị ốm",
        radical: "疒 (Bộ Nạch)",
        radicalMeaning: "Bộ Nạch tượng hình chiếc giường người bệnh nằm sốt đau",
        exampleCn: "他病了。",
        examplePinyin: "Tā bìng le.",
        exampleVi: "Anh ấy bị bệnh rồi."
      },
      {
        id: "12-17",
        hanzi: "一点儿",
        pinyin: "yìdiǎnr",
        partOfSpeech: "Cụm số lượng từ",
        meaningVi: "Một chút, một ít",
        radical: "一 (Bộ Nhất) & 灬 (Bộ Hỏa)",
        radicalMeaning: "Số lượng rất nhỏ, đứng trước danh từ hoặc sau tính từ",
        exampleCn: "喝一点儿热水。",
        examplePinyin: "Hē yìdiǎnr rè shuǐ.",
        exampleVi: "Uống một chút nước nóng."
      },
      {
        id: "12-18",
        hanzi: "药",
        pinyin: "yào",
        partOfSpeech: "Danh từ",
        meaningVi: "Thuốc",
        radical: "艹 (Bộ Thảo) & 幺 (Bộ Yêu)",
        radicalMeaning: "Cỏ cây thảo mộc chế tác thành vị thuốc chữa lành cơ thể",
        exampleCn: "吃了药好多了。",
        examplePinyin: "Chī le yào hǎo duō le.",
        exampleVi: "Uống thuốc xong đỡ nhiều rồi."
      },
      {
        id: "12-19",
        hanzi: "天",
        pinyin: "tiān",
        partOfSpeech: "Số từ",
        meaningVi: "Ngày (lượng từ / danh từ thời gian)",
        radical: "大 (Bộ Đại)",
        radicalMeaning: "Một chu kỳ ngày đêm tròn vẹn",
        exampleCn: "休息两天。",
        examplePinyin: "Xiūxi liǎng tiān.",
        exampleVi: "Nghỉ ngơi hai ngày."
      },
      {
        id: "12-20",
        hanzi: "回",
        pinyin: "huí",
        partOfSpeech: "Động từ",
        meaningVi: "Quay lại, về",
        radical: "囗 (Bộ Vi) & 口 (Bộ Khẩu)",
        radicalMeaning: "Vòng tròn quay trở về nơi xuất phát",
        exampleCn: "回家。",
        examplePinyin: "Huí jiā.",
        exampleVi: "Về nhà."
      },
      {
        id: "12-21",
        hanzi: "再",
        pinyin: "zài",
        partOfSpeech: "Phó từ",
        meaningVi: "Sau đó, lại",
        radical: "冂 (Bộ Quynh) & 土 (Bộ Thổ)",
        radicalMeaning: "Hành động thực hiện tiếp theo hoặc lặp lại trong tương lai",
        exampleCn: "回家后再吃药。",
        examplePinyin: "Huí jiā hòu zài chī yào.",
        exampleVi: "Về nhà rồi sau đó mới uống thuốc."
      },
      {
        id: "12-22",
        hanzi: "喝",
        pinyin: "hē",
        partOfSpeech: "Động từ",
        meaningVi: "Uống",
        radical: "口 (Bộ Khẩu)",
        radicalMeaning: "Cái miệng đưa đồ uống nước trà vào cổ họng",
        exampleCn: "喝水。",
        examplePinyin: "Hē shuǐ.",
        exampleVi: "Uống nước."
      },
      {
        id: "12-23",
        hanzi: "热",
        pinyin: "rè",
        partOfSpeech: "Tính từ",
        meaningVi: "Nóng",
        radical: "灬 (Bộ Hỏa)",
        radicalMeaning: "Bốn chấm lửa bốc hơi nóng hổi",
        exampleCn: "热水。",
        examplePinyin: "Rè shuǐ.",
        exampleVi: "Nước nóng."
      },
      {
        id: "12-24",
        hanzi: "水",
        pinyin: "shuǐ",
        partOfSpeech: "Danh từ",
        meaningVi: "Nước",
        radical: "水 (Bộ Thủy)",
        radicalMeaning: "Dòng nước chảy nuôi dưỡng vạn vật muôn loài",
        exampleCn: "请喝水。",
        examplePinyin: "Qǐng hē shuǐ.",
        exampleVi: "Mời uống nước."
      }
    ],
    grammar: [
      {
        id: "g12-1",
        title: "1. Câu khuyết chủ ngữ / Câu phi chủ ngữ (非主语句)",
        formula: "Từ / Cụm từ độc lập (không phân chia hai thành phần Chủ ngữ – Vị ngữ thông thường)",
        explanation:
          "Là dạng câu không phân chia hai thành phần nòng cốt chủ ngữ và vị ngữ thông thường. Câu do một từ hoặc một cụm từ độc lập cấu tạo thành, rất phổ biến trong khẩu ngữ tiếng Trung. Thường dùng để miêu tả hiện tượng tự nhiên/thời tiết hoặc trong các câu chào hỏi, nghi thức giao tiếp cố định.",
        examples: [
          { hanzi: "下雨了。", pinyin: "Xiàyǔ le.", vietnamese: "Mưa rồi." },
          { hanzi: "下雪了。", pinyin: "Xiàxuě le.", vietnamese: "Tuyết rơi rồi." },
          { hanzi: "上课了。", pinyin: "Shàngkè le.", vietnamese: "Vào học rồi." },
          { hanzi: "真漂亮！", pinyin: "Zhēn piàoliang!", vietnamese: "Đẹp thật đấy!" },
          { hanzi: "对不起！", pinyin: "Duìbuqǐ!", vietnamese: "Xin lỗi!" },
          { hanzi: "没关系！", pinyin: "Méi guānxi!", vietnamese: "Không sao đâu!" }
        ],
        note: "Câu phi chủ ngữ rất ngắn gọn, tự nhiên và được dùng phổ biến trong giao tiếp tiếng Trung hằng ngày để nói về thời tiết, tình huống hoặc nghi thức chào hỏi cố định."
      },
      {
        id: "g12-2",
        title: "2. Trợ từ ngữ khí “了 (1)” — Biểu thị sự thay đổi hoặc tình huống mới",
        formula:
          "Khẳng định: Câu trần thuật + 了 (le)。\nPhủ định: Chủ ngữ + 没 / 没有 + Động từ + (Tân ngữ) (cuối câu tuyệt đối KHÔNG dùng “了”)",
        explanation:
          "Trợ từ ngữ khí “了” đặt ở cuối câu hoặc ở chỗ ngừng nghỉ trong câu nhằm thông báo có sự thay đổi về trạng thái, thời gian hoặc xuất hiện một tình huống mới phát sinh. Khi chuyển sang câu phủ định, dùng phó từ “没” hoặc “没有” đặt trước động từ, và cuối câu tuyệt đối không dùng “了”.",
        examples: [
          { hanzi: "下雨了。", pinyin: "Xiàyǔ le.", vietnamese: "Trời mưa rồi (trước đó không mưa, giờ bắt đầu mưa)." },
          { hanzi: "十二点了，吃午饭吧。", pinyin: "Shí'èr diǎn le, chī wǔfàn ba.", vietnamese: "12 giờ rồi, ăn trưa thôi." },
          {
            hanzi: "弟弟起床了吗？—— 没起床呢。",
            pinyin: "Dìdi qǐchuáng le ma? —— Méi qǐchuáng ne.",
            vietnamese: "Em trai dậy chưa? —— Chưa ngủ dậy đâu."
          },
          { hanzi: "他去公司工作了。", pinyin: "Tā qù gōngsī gōngzuò le.", vietnamese: "Anh ấy đi đến công ty làm việc rồi." },
          { hanzi: "我没吃饭。", pinyin: "Wǒ méi chīfàn.", vietnamese: "Tôi chưa ăn cơm. (Đúng — không nói: × 我没吃饭了)" }
        ],
        note: 'Khi chuyển sang câu phủ định với “没” hoặc “没有” đặt trước động từ, cuối câu tuyệt đối không dùng “了” (Đúng: 我没吃饭；Sai: × 我没吃饭了).'
      },
      {
        id: "g12-3",
        title: "3. Cấu trúc cảm thán “太……了” (tài... le) — Quá / Lắm",
        formula: "Khẳng định: 太 + Tính từ + 了！\nPhủ định / Giảm nhẹ: 不太 + Tính từ (không dùng “了” ở cuối câu)",
        explanation:
          "Dùng để bộc lộ cảm xúc khen ngợi, ngạc nhiên hoặc phàn nàn ở mức độ cao. Ở dạng phủ định hoặc giảm nhẹ, thường dùng cấu trúc “不太 + Tính từ” (lúc này cuối câu không dùng “了”).",
        examples: [
          { hanzi: "太冷了！", pinyin: "Tài lěng le!", vietnamese: "Lạnh quá!" },
          { hanzi: "这个杯子太小了。", pinyin: "Zhège bēizi tài xiǎo le.", vietnamese: "Cái cốc này bé quá." },
          { hanzi: "我们今天太高兴了。", pinyin: "Wǒmen jīntiān tài gāoxìng le.", vietnamese: "Hôm nay chúng tôi vui quá." },
          { hanzi: "这里的天不太好。", pinyin: "Zhèlǐ de tiān bú tài hǎo.", vietnamese: "Thời tiết ở đây không được tốt lắm." }
        ],
        note: 'Ở dạng phủ định / giảm nhẹ “不太 + Tính từ”, cuối câu không dùng “了”. Vì “太” (tài) mang thanh 4 nên “不太” đọc biến điệu thành thanh 2 (bú tài).'
      },
      {
        id: "g12-4",
        title: "4. Cụm từ số lượng “一点儿” (yìdiǎnr) và phân biệt với “有点儿” (yǒudiǎnr)",
        formula:
          "“一点儿” (một chút, một ít): Động từ + 一点儿 / 点儿 + Danh từ\n“有点儿” (hơi, có chút): Chủ ngữ + 有点儿 + Tính từ",
        explanation:
          "“一点儿” (một chút, một ít) đóng vai trò là cụm số lượng bổ nghĩa cho danh từ, luôn đứng trước danh từ (Động từ + 一点儿 / 点儿 + Danh từ). Ngược lại, “有点儿” (hơi, có chút) đóng vai trò là phó từ chỉ mức độ, đứng trước tính từ hoặc động từ tâm lý và thường mang sắc thái không hài lòng, tiêu cực.",
        examples: [
          { hanzi: "吃一点儿药。", pinyin: "Chī yìdiǎnr yào.", vietnamese: "Uống một chút thuốc. (“一点儿” + Danh từ)" },
          { hanzi: "喝一点儿热水。", pinyin: "Hē yìdiǎnr rèshuǐ.", vietnamese: "Uống một chút nước nóng. (“一点儿” + Danh từ)" },
          { hanzi: "雨有点儿大。", pinyin: "Yǔ yǒudiǎnr dà.", vietnamese: "Mưa hơi to. (“有点儿” + Tính từ)" },
          { hanzi: "我觉得有点儿冷。", pinyin: "Wǒ juéde yǒudiǎnr lěng.", vietnamese: "Tôi thấy hơi lạnh. (“有点儿” + Tính từ)" }
        ],
        note: 'Mẹo phân biệt: “一点儿” đứng trước Danh từ (吃一点儿药, 喝一点儿热水); còn “有点儿” đứng trước Tính từ / động từ tâm lý và thường mang sắc thái không hài lòng, tiêu cực (雨有点儿大, 我觉得有点儿冷).'
      }
    ],
    completionDrills: [
      {
        id: "cd12-1",
        context: "Hỏi thăm thời tiết phương xa qua điện thoại:",
        promptSpeaker: "Vương Nhất Tuyết",
        promptText: "今天天气怎么样？",
        promptPinyin: "Jīntiān tiānqì zěnmeyàng?",
        promptVi: "Hôm nay thời tiết thế nào hả em?",
        responseSpeaker: "Vương Nhất Phi",
        options: ["下雨了，太冷了！", "我有两个朋友。", "苹果五块钱。", "我叫李文。"],
        correctAnswer: "下雨了，太冷了！",
        expectedPinyin: "Xiàyǔ le, tài lěng le!",
        expectedVi: "Mưa rồi, lạnh quá chừng!",
        explanation: 'Hỏi về thời tiết "天气怎么样？", đáp án miêu tả trời: "下雨了，太冷了！"'
      }
    ]
  },
  {
    id: 13,
    titleCn: "请给我一杯茶",
    titlePinyin: "Qǐng gěi wǒ yībēi chá",
    titleVi: "Bài 13: Cho tôi một cốc trà",
    descriptionVi: "Câu hai tân ngữ với 给 và 问, cấu trúc Động từ + 一下, động từ năng nguyện 可以 và gọi món ăn.",
    dialogue: [
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "王老师，我可以再问您一个问题吗？", pinyin: "Wáng lǎoshī, wǒ kěyǐ zài wèn nín yí gè wèntí ma?", vietnamese: "Cô Vương, em có thể hỏi cô thêm một câu hỏi nữa không ạ?" },
      { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "可以。你有什么问题？", pinyin: "Kěyǐ. Nǐ yǒu shénme wèntí?", vietnamese: "Được chứ. Em có câu hỏi gì?" },
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "那个小店卖不卖手机？", pinyin: "Nàge xiǎo diàn mài bu mài shǒujī?", vietnamese: "Cửa hàng nhỏ kia có bán điện thoại di động không ạ?" },
      { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "我不知道。你可以打电话问一下。", pinyin: "Wǒ bù zhīdào. Nǐ kěyǐ dǎ diànhuà wèn yíxià.", vietnamese: "Cô không rõ nữa. Em có thể gọi điện thoại hỏi thử xem." }
    ],
    lessonTexts: [
      {
        id: "b13-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Trong phòng học, sau khi tan học, Bạch Gia Nguyệt hỏi cô Vương một câu hỏi",
        lines: [
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "王老师，我可以再问您一个问题吗？", pinyin: "Wáng lǎoshī, wǒ kěyǐ zài wèn nín yí gè wèntí ma?", vietnamese: "Cô Vương, em có thể hỏi cô thêm một câu hỏi nữa không ạ?" },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "可以。你有什么问题？", pinyin: "Kěyǐ. Nǐ yǒu shénme wèntí?", vietnamese: "Được chứ. Em có câu hỏi gì?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "那个小店卖不卖手机？", pinyin: "Nàge xiǎo diàn mài bu mài shǒujī?", vietnamese: "Cửa hàng nhỏ kia có bán điện thoại di động không ạ?" },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "我不知道。你可以打电话问一下。", pinyin: "Wǒ bù zhīdào. Nǐ kěyǐ dǎ diànhuà wèn yíxià.", vietnamese: "Cô không rõ nữa. Em có thể gọi điện thoại hỏi thử xem." }
        ],
        trueFalseQuestions: [
          {
            id: "b13-t1-q1",
            statementCn: "白家月想问王老师那个小店卖不卖手机。",
            statementPinyin: "Bái Jiāyuè xiǎng wèn Wáng lǎoshī nàge xiǎo diàn mài bu mài shǒujī.",
            statementVi: "Bạch Gia Nguyệt muốn hỏi cô Vương xem cửa hàng nhỏ kia có bán điện thoại không.",
            isCorrect: true,
            explanationVi: 'Đúng. Bạch Gia Nguyệt hỏi: "那个小店卖不卖手机？".'
          },
          {
            id: "b13-t1-q2",
            statementCn: "王老师知道那个小店卖手机。",
            statementPinyin: "Wáng lǎoshī zhīdào nàge xiǎo diàn mài shǒujī.",
            statementVi: "Cô Vương biết cửa hàng nhỏ đó có bán điện thoại.",
            isCorrect: false,
            explanationVi: 'Sai. Cô Vương Nhất Phi trả lời: "我不知道。你可以打电话问一下" (Cô không rõ nữa. Em có thể gọi điện hỏi thử xem).'
          }
        ]
      },
      {
        id: "b13-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Trong quán cà phê/tiệm ăn, Vương Nhất Tuyết đang gọi đồ ăn",
        lines: [
          { speaker: "服务员 (Nhân viên phục vụ)", hanzi: "女士，请坐！您喝什么？", pinyin: "Nǚshì, qǐng zuò! Nín hē shénme?", vietnamese: "Thưa cô, mời ngồi! Cô uống gì ạ?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "我看一下。请给我一杯牛奶。", pinyin: "Wǒ kàn yíxià. Qǐng gěi wǒ yì bēi niúnǎi.", vietnamese: "Tôi xem một chút. Cho tôi một cốc sữa bò nhé." },
          { speaker: "服务员 (Nhân viên phục vụ)", hanzi: "好的。您还要什么？", pinyin: "Hǎo de. Nín hái yào shénme?", vietnamese: "Vâng ạ. Cô còn muốn dùng gì nữa không?" },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "我还没吃早饭，再要这个面包和鸡蛋吧。", pinyin: "Wǒ hái méi chī zǎofàn, zài yào zhège miànbāo hé jīdàn ba.", vietnamese: "Tôi vẫn chưa ăn sáng, lấy thêm bánh mì và trứng gà này nữa nhé." }
        ],
        trueFalseQuestions: [
          {
            id: "b13-t2-q1",
            statementCn: "王一雪已经吃早饭了。",
            statementPinyin: "Wáng Yīxuě yǐjīng chī zǎofàn le.",
            statementVi: "Vương Nhất Tuyết đã ăn sáng rồi.",
            isCorrect: false,
            explanationVi: 'Sai. Chị ấy nói: "我还没吃早饭" (Tôi vẫn chưa ăn sáng).'
          },
          {
            id: "b13-t2-q2",
            statementCn: "王一雪要了一杯牛奶、面包和鸡蛋。",
            statementPinyin: "Wáng Yīxuě yào le yì bēi niúnǎi, miànbāo hé jīdàn.",
            statementVi: "Vương Nhất Tuyết đã gọi một cốc sữa bò, bánh mì và trứng gà.",
            isCorrect: true,
            explanationVi: "Đúng. Chị ấy gọi một cốc sữa bò, sau đó gọi thêm bánh mì và trứng gà."
          }
        ]
      },
      {
        id: "b13-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Trong quán ăn, Lưu Minh đang gọi món",
        lines: [
          { speaker: "服务员 (Nhân viên phục vụ)", hanzi: "先生，请坐！您要什么？", pinyin: "Xiānsheng, qǐng zuò! Nín yào shénme?", vietnamese: "Thưa ông, mời ngồi! Ông muốn dùng gì ạ?" },
          { speaker: "刘明 (Lưu Minh)", hanzi: "我要一斤饺子。", pinyin: "Wǒ yào yì jīn jiǎozi.", vietnamese: "Tôi muốn một cân (500g) sủi cảo." },
          { speaker: "服务员 (Nhân viên phục vụ)", hanzi: "好的。一斤饺子四十个。", pinyin: "Hǎo de. Yì jīn jiǎozi sìshí gè.", vietnamese: "Vâng ạ. Một cân sủi cảo là 40 cái." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "四十个太多了，我要一半吧。", pinyin: "Sìshí gè tài duō le, wǒ yào yíbàn ba.", vietnamese: "40 cái nhiều quá, tôi lấy một nửa nhé." },
          { speaker: "服务员 (Nhân viên phục vụ)", hanzi: "半斤二十个。您想喝什么？", pinyin: "Bàn jīn èrshí gè. Nín xiǎng hē shénme?", vietnamese: "Nửa cân là 20 cái. Ông muốn uống gì ạ?" },
          { speaker: "刘明 (Lưu Minh)", hanzi: "请给我一杯茶吧。", pinyin: "Qǐng gěi wǒ yì bēi chá ba.", vietnamese: "Hãy cho tôi một cốc trà nhé." }
        ],
        trueFalseQuestions: [
          {
            id: "b13-t3-q1",
            statementCn: "刘明最后要了四十个饺子。",
            statementPinyin: "Liú Míng zuìhòu yào le sìshí gè jiǎozi.",
            statementVi: "Cuối cùng Lưu Minh đã gọi 40 cái sủi cảo.",
            isCorrect: false,
            explanationVi: 'Sai. Lưu Minh thấy 40 cái nhiều quá nên chỉ lấy một nửa ("我要一半吧"), tức là nửa cân gồm 20 cái.'
          },
          {
            id: "b13-t3-q2",
            statementCn: "刘明想喝一杯茶。",
            statementPinyin: "Liú Míng xiǎng hē yì bēi chá.",
            statementVi: "Lưu Minh muốn uống một cốc trà.",
            isCorrect: true,
            explanationVi: 'Đúng. Khi phục vụ hỏi muốn uống gì, Lưu Minh trả lời: "请给我一杯茶吧".'
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "13-1",
        hanzi: "可以",
        pinyin: "kěyǐ",
        partOfSpeech: "Động từ năng nguyện",
        meaningVi: "Có thể, được phép",
        radical: "口 (Bộ Khẩu) & 人 (Bộ Nhân)",
        radicalMeaning: "Sự ưng thuận, đồng ý cho phép thực hiện",
        exampleCn: "我可以坐这儿吗？",
        examplePinyin: "Wǒ kěyǐ zuò zhèr ma?",
        exampleVi: "Tôi có thể ngồi đây không?"
      },
      {
        id: "13-2",
        hanzi: "再",
        pinyin: "zài",
        partOfSpeech: "Phó từ",
        meaningVi: "Lại, thêm lần nữa",
        radical: "冂 (Bộ Quynh) & 土 (Bộ Thổ)",
        radicalMeaning: "Hành động được lặp lại hoặc làm thêm lần nữa",
        exampleCn: "请再说一次。",
        examplePinyin: "Qǐng zài shuō yí cì.",
        exampleVi: "Xin hãy nói lại một lần nữa."
      },
      {
        id: "13-3",
        hanzi: "问题",
        pinyin: "wèntí",
        partOfSpeech: "Danh từ",
        meaningVi: "Câu hỏi, vấn đề",
        radical: "门 (Bộ Môn) & 页 (Bộ Hiệp)",
        radicalMeaning: "Điều thắc mắc cất lên từ cửa miệng cần giải đáp",
        exampleCn: "我有一个问题。",
        examplePinyin: "Wǒ yǒu yí gè wèntí.",
        exampleVi: "Tôi có một câu hỏi."
      },
      {
        id: "13-4",
        hanzi: "卖",
        pinyin: "mài",
        partOfSpeech: "Động từ",
        meaningVi: "Bán",
        radical: "十 (Bộ Thập)",
        radicalMeaning: "Bỏ hàng hóa ra trao đổi lấy tiền",
        exampleCn: "这里卖苹果吗？",
        examplePinyin: "Zhèlǐ mài píngguǒ ma?",
        exampleVi: "Ở đây có bán táo không?"
      },
      {
        id: "13-5",
        hanzi: "打电话",
        pinyin: "dǎ diànhuà",
        partOfSpeech: "Động từ",
        meaningVi: "Gọi điện thoại",
        radical: "扌 (Bộ Thủ) & 讠 (Bộ Ngôn)",
        radicalMeaning: "Dùng tay bấm máy liên lạc truyền âm thanh",
        exampleCn: "他在打电话呢。",
        examplePinyin: "Tā zài dǎ diànhuà ne.",
        exampleVi: "Anh ấy đang gọi điện thoại đấy."
      },
      {
        id: "13-6",
        hanzi: "一下",
        pinyin: "yíxià",
        partOfSpeech: "Số từ, lượng từ",
        meaningVi: "Một chút, một lần (biểu thị hành động ngắn/dùng thử)",
        radical: "一 (Bộ Nhất)",
        radicalMeaning: "Đặt sau động từ làm dịu nhẹ ngữ khí và thử nghiệm",
        exampleCn: "请等一下。",
        examplePinyin: "Qǐng děng yíxià.",
        exampleVi: "Xin đợi một chút."
      },
      {
        id: "13-7",
        hanzi: "服务员",
        pinyin: "fúwùyuán",
        partOfSpeech: "Danh từ",
        meaningVi: "Nhân viên phục vụ",
        radical: "亻 (Bộ Nhân đứng) & 口 (Bộ Khẩu)",
        radicalMeaning: "Người phục vụ chu đáo cho khách hàng",
        exampleCn: "服务员，请结账。",
        examplePinyin: "Fúwùyuán, qǐng jiézhàng.",
        exampleVi: "Phục vụ ơi, làm ơn tính tiền."
      },
      {
        id: "13-8",
        hanzi: "女士",
        pinyin: "nǚshì",
        partOfSpeech: "Danh từ",
        meaningVi: "Quý cô, thưa bà, cô",
        radical: "女 (Bộ Nữ) & 士 (Bộ Sĩ)",
        radicalMeaning: "Cách xưng hô tôn kính lịch sự với phái nữ",
        exampleCn: "李女士，您好！",
        examplePinyin: "Lǐ nǚshì, nín hǎo!",
        exampleVi: "Chào cô Lý ạ!"
      },
      {
        id: "13-9",
        hanzi: "请",
        pinyin: "qǐng",
        partOfSpeech: "Động từ",
        meaningVi: "Mời, xin",
        radical: "讠 (Bộ Ngôn)",
        radicalMeaning: "Lời nói nhã nhặn lễ phép thưa gửi",
        exampleCn: "请进，请坐！",
        examplePinyin: "Qǐng jìn, qǐng zuò!",
        exampleVi: "Mời vào, mời ngồi!"
      },
      {
        id: "13-10",
        hanzi: "坐",
        pinyin: "zuò",
        partOfSpeech: "Động từ",
        meaningVi: "Ngồi",
        radical: "土 (Bộ Thổ)",
        radicalMeaning: "Hai người ngồi tựa vững chãi trên đất",
        exampleCn: "请坐！",
        examplePinyin: "Qǐng zuò!",
        exampleVi: "Xin mời ngồi!"
      },
      {
        id: "13-11",
        hanzi: "给",
        pinyin: "gěi",
        partOfSpeech: "Động từ",
        meaningVi: "Cho, đưa cho",
        radical: "纟 (Bộ Mịch)",
        radicalMeaning: "Sợi tơ kết nối trao tặng gửi trao",
        exampleCn: "请给我一杯茶。",
        examplePinyin: "Qǐng gěi wǒ yì bēi chá.",
        exampleVi: "Cho tôi một ly trà."
      },
      {
        id: "13-12",
        hanzi: "杯",
        pinyin: "bēi",
        partOfSpeech: "Lượng từ",
        meaningVi: "Cốc, ly",
        radical: "木 (Bộ Mộc)",
        radicalMeaning: "Lượng từ đếm đồ uống đựng trong cốc ly",
        exampleCn: "一杯水。",
        examplePinyin: "Yì bēi shuǐ.",
        exampleVi: "Một cốc nước."
      },
      {
        id: "13-13",
        hanzi: "要",
        pinyin: "yào",
        partOfSpeech: "Động từ",
        meaningVi: "Muốn, cần",
        radical: "覀 (Bộ Á) & 女 (Bộ Nữ)",
        radicalMeaning: "Quyết định lựa chọn và gọi món",
        exampleCn: "您要什么？",
        examplePinyin: "Nín yào shénme?",
        exampleVi: "Ngài muốn dùng gì ạ?"
      },
      {
        id: "13-14",
        hanzi: "早饭",
        pinyin: "zǎofàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Bữa sáng",
        radical: "日 (Bộ Nhật) & 饣 (Bộ Thực)",
        radicalMeaning: "Bữa cơm ăn vào sáng sớm đầu ngày",
        exampleCn: "你吃早饭了吗？",
        examplePinyin: "Nǐ chī zǎofàn le ma?",
        exampleVi: "Bạn đã ăn bữa sáng chưa?"
      },
      {
        id: "13-15",
        hanzi: "这个",
        pinyin: "zhège",
        partOfSpeech: "Đại từ",
        meaningVi: "Cái này",
        radical: "辶 (Bộ Xước) & 人 (Bộ Nhân)",
        radicalMeaning: "Chỉ định vật ở vị trí gần ngay trước mắt",
        exampleCn: "我要这个。",
        examplePinyin: "Wǒ yào zhège.",
        exampleVi: "Tôi muốn lấy cái này."
      },
      {
        id: "13-16",
        hanzi: "面包",
        pinyin: "miànbāo",
        partOfSpeech: "Danh từ",
        meaningVi: "Bánh mì",
        radical: "麦 (Bộ Mạch) & 勹 (Bộ Bao)",
        radicalMeaning: "Bột lúa mì ủ men nướng phồng thơm ngon",
        exampleCn: "早饭我吃面包。",
        examplePinyin: "Zǎofàn wǒ chī miànbāo.",
        exampleVi: "Bữa sáng tôi ăn bánh mì."
      },
      {
        id: "13-17",
        hanzi: "鸡蛋",
        pinyin: "jīdàn",
        partOfSpeech: "Danh từ",
        meaningVi: "Trứng gà",
        radical: "鸟 (Bộ Điểu) & 虫 (Bộ Trùng)",
        radicalMeaning: "Trứng do con gà sinh ra",
        exampleCn: "两个鸡蛋。",
        examplePinyin: "Liǎng gè jīdàn.",
        exampleVi: "Hai quả trứng gà."
      },
      {
        id: "13-18",
        hanzi: "先生",
        pinyin: "xiānsheng",
        partOfSpeech: "Danh từ",
        meaningVi: "Ông, quý ông, ngài",
        radical: "生 (Bộ Sinh)",
        radicalMeaning: "Bậc tiền bối sinh trước, xưng hô lịch thiệp với nam giới",
        exampleCn: "先生，请坐！",
        examplePinyin: "Xiānsheng, qǐng zuò!",
        exampleVi: "Thưa quý ông, mời ngồi!"
      },
      {
        id: "13-19",
        hanzi: "一半",
        pinyin: "yíbàn",
        partOfSpeech: "Số từ",
        meaningVi: "Một nửa",
        radical: "一 (Bộ Nhất) & 十 (Bộ Thập)",
        radicalMeaning: "Một phần hai của tổng thể",
        exampleCn: "给我一半吧。",
        examplePinyin: "Gěi wǒ yíbàn ba.",
        exampleVi: "Cho tôi một nửa nhé."
      },
      {
        id: "13-20",
        hanzi: "茶",
        pinyin: "chá",
        partOfSpeech: "Danh từ",
        meaningVi: "Trà",
        radical: "艹 (Bộ Thảo) & 木 (Bộ Mộc)",
        radicalMeaning: "Búp lá chè thảo mộc pha trong nước sôi thanh tao",
        exampleCn: "喝一杯热茶。",
        examplePinyin: "Hē yì bēi rè chá.",
        exampleVi: "Uống một tách trà nóng."
      }
    ],
    grammar: [
      {
        id: "g13-1",
        title: "1. Động từ năng nguyện “可以” (kěyǐ) — Có thể / Được phép",
        formula:
          "Khẳng định: Chủ ngữ + 可以 + Động từ + (Tân ngữ)\nNghi vấn: Chủ ngữ + 可以 + Động từ + (Tân ngữ) + 吗？\nPhủ định: Chủ ngữ + 不能 / 不可以 + Động từ + (Tân ngữ)",
        explanation:
          "Đặt trước động từ để biểu thị khả năng, năng lực hoặc sự cho phép, đồng ý, thỉnh cầu một cách lịch sự.",
        examples: [
          { hanzi: "我可以再问您一个问题吗？", pinyin: "Wǒ kěyǐ zài wèn nín yí gè wèntí ma?", vietnamese: "Em có thể hỏi thêm cô một câu hỏi nữa không ạ?" },
          { hanzi: "你们可以看这本书。", pinyin: "Nǐmen kěyǐ kàn zhè běn shū.", vietnamese: "Các bạn có thể xem quyển sách này." },
          { hanzi: "你可以打电话问一下。", pinyin: "Nǐ kěyǐ dǎ diànhuà wèn yíxià.", vietnamese: "Bạn có thể gọi điện thoại hỏi thử xem." },
          {
            hanzi: "我可以坐这儿吗？—— 没问题，请坐。",
            pinyin: "Wǒ kěyǐ zuò zhèr ma? —— Méi wèntí, qǐng zuò.",
            vietnamese: "Tôi có thể ngồi ở đây không? —— Không vấn đề gì, mời ngồi."
          }
        ],
        note: 'Khi “可以” biểu thị khả năng/năng lực, phủ định thường dùng “不能”; khi biểu thị sự cho phép/quy định, phủ định dùng “不可以” hoặc “不能”.'
      },
      {
        id: "g13-2",
        title: "2. Cấu trúc “Động từ + 一下” (yíxià) — Làm thử một chút / một lát",
        formula: "Động từ + 一下 + (Tân ngữ)",
        explanation:
          "Dùng sau động từ để biểu thị một hành động diễn ra trong thời gian ngắn, nhanh chóng hoặc mang tính chất làm thử. Cấu trúc này còn có tác dụng làm giảm nhẹ ngữ khí, giúp câu nói, lời nhờ vả hoặc đề nghị trở nên mềm mại, lịch sự và tự nhiên hơn.",
        examples: [
          { hanzi: "你可以打电话问一下。", pinyin: "Nǐ kěyǐ dǎ diànhuà wèn yíxià.", vietnamese: "Bạn có thể gọi điện thoại hỏi thử xem." },
          { hanzi: "请休息一下。", pinyin: "Qǐng xiūxi yíxià.", vietnamese: "Xin mời nghỉ ngơi một lát." },
          { hanzi: "你看一下吧。", pinyin: "Nǐ kàn yíxià ba.", vietnamese: "Bạn xem thử một chút đi." }
        ],
        note: 'Chữ “下” (xià) mang thanh 4 nên “一下” đọc biến điệu thành thanh 2 (yíxià).'
      },
      {
        id: "g13-3",
        title: "3. Câu hai tân ngữ (双宾语句) với “给” (gěi) và “问” (wèn)",
        formula: "Chủ ngữ + Động từ (给 / 问) + Tân ngữ 1 (Chỉ người) + Tân ngữ 2 (Chỉ vật / Sự việc)",
        explanation:
          "Là câu mà vị ngữ do một động từ chi phối đồng thời hai tân ngữ: Tân ngữ 1 (Tân ngữ gián tiếp — thường là từ chỉ người/đối tượng tiếp nhận, đứng ngay sau động từ) và Tân ngữ 2 (Tân ngữ trực tiếp — thường là từ chỉ sự vật, đồ vật hoặc nội dung sự việc, đứng phía sau tân ngữ 1).",
        examples: [
          { hanzi: "请给我一杯牛奶。", pinyin: "Qǐng gěi wǒ yì bēi niúnǎi.", vietnamese: "Làm ơn cho tôi một cốc sữa." },
          { hanzi: "白家月给安妮一个苹果。", pinyin: "Bái Jiāyuè gěi Ānnī yí gè píngguǒ.", vietnamese: "Bạch Gia Nguyệt đưa cho Annie một quả táo." },
          { hanzi: "我问老师两个问题。", pinyin: "Wǒ wèn lǎoshī liǎng gè wèntí.", vietnamese: "Tôi hỏi thầy/cô giáo hai câu hỏi." }
        ],
        note: 'Luôn nhớ trật tự cố định trong câu hai tân ngữ: Tân ngữ 1 (Chỉ người) đứng trước, Tân ngữ 2 (Chỉ vật / Sự việc) đứng sau.'
      },
      {
        id: "g13-4",
        title: "4. Mẫu câu gọi món / Gọi đồ ăn (点餐句式)",
        formula:
          "Gọi món với “要”: 我要 + Số lượng + Lượng từ (斤 / 杯 / 个) + Tên món + (吧)\nGọi thêm với “再要”: 再要 + Món ăn / Đồ uống + 吧",
        explanation:
          "Dùng động từ “要” biểu thị nhu cầu muốn lấy món gì, dùng “再要” khi muốn gọi thêm món, thường đi kèm với các lượng từ như 斤 (jīn - cân/500g), 杯 (bēi - cốc), 个 (gè - cái) và trợ từ ngữ khí “吧”.",
        examples: [
          { hanzi: "我要一斤饺子。", pinyin: "Wǒ yào yì jīn jiǎozi.", vietnamese: "Tôi muốn một cân sủi cảo." },
          { hanzi: "四十个太多了，我要一半吧。", pinyin: "Sìshí gè tài duō le, wǒ yào yíbàn ba.", vietnamese: "40 cái nhiều quá, tôi lấy một nửa thôi nhé." },
          { hanzi: "请给我一杯茶吧。", pinyin: "Qǐng gěi wǒ yì bēi chá ba.", vietnamese: "Làm ơn cho tôi một cốc trà nhé." }
        ],
        note: 'Khi gọi món có thể thêm “请” ở đầu hoặc trợ từ ngữ khí “吧” ở cuối câu để ngữ khí thêm mềm mại, lịch sự và thân thiện.'
      }
    ],
    completionDrills: [
      {
        id: "cd13-1",
        context: "Tại nhà hàng khi người phục vụ hỏi đồ uống:",
        promptSpeaker: "Phục vụ",
        promptText: "您想喝什么？",
        promptPinyin: "Nín xiǎng hē shénme?",
        promptVi: "Dạ quý khách muốn uống gì ạ?",
        responseSpeaker: "Lưu Minh",
        options: ["请给我一杯茶吧。", "我是中国人。", "今天星期天。", "很贵。"],
        correctAnswer: "请给我一杯茶吧。",
        expectedPinyin: "Qǐng gěi wǒ yì bēi chá ba.",
        expectedVi: "Làm ơn cho tôi một tách trà nhé.",
        explanation: 'Hỏi uống gì thì gọi món bằng "请给我一杯..."'
      }
    ]
  },
  {
    id: 14,
    titleCn: "我看了一个电影",
    titlePinyin: "Wǒ kànle yīgè diànyǐng",
    titleVi: "Bài 14: Tôi đã xem một bộ phim",
    descriptionVi: "Trợ từ động thái 了(2) sau động từ biểu thị hành động đã hoàn thành, động từ ly hợp và phó từ 都.",
    dialogue: [
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "你们上火车后看见王老师了吗？", pinyin: "Nǐmen shàng huǒchē hòu kànjiàn Wáng lǎoshī le ma?", vietnamese: "Sau khi lên tàu hỏa, các bạn có nhìn thấy thầy Vương không?" },
      { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "没看见。中午车开后，有些人（有的）在看书，有些人（有的）睡觉了。", pinyin: "Méi kànjiàn. Zhōngwǔ chē kāi hòu, yǒuxiē rén zài kàn shū, yǒuxiē rén shuìjiào le.", vietnamese: "Không thấy. Sau khi tàu chạy buổi trưa, có người đang đọc sách, có người đã đi ngủ rồi." },
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "你呢？", pinyin: "Nǐ ne?", vietnamese: "Còn bạn thì sao?" },
      { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "我看了一个电影。", pinyin: "Wǒ kàn le yí gè diànyǐng.", vietnamese: "Tôi đã xem một bộ phim." }
    ],
    lessonTexts: [
      {
        id: "b14-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Trong phòng học, sau khi tan học, Bạch Gia Nguyệt và Trần Thiên Trung nói chuyện về chuyến đi ngoại khóa lần trước",
        lines: [
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "你们上火车后看见王老师了吗？", pinyin: "Nǐmen shàng huǒchē hòu kànjiàn Wáng lǎoshī le ma?", vietnamese: "Sau khi lên tàu hỏa, các bạn có nhìn thấy thầy Vương không?" },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "没看见。中午车开后，有些人（有的）在看书，有些人（有的）睡觉了。", pinyin: "Méi kànjiàn. Zhōngwǔ chē kāi hòu, yǒuxiē rén zài kàn shū, yǒuxiē rén shuìjiào le.", vietnamese: "Không thấy. Sau khi tàu chạy buổi trưa, có người đang đọc sách, có người đã đi ngủ rồi." },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "你呢？", pinyin: "Nǐ ne?", vietnamese: "Còn bạn thì sao?" },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "我看了一个电影。", pinyin: "Wǒ kàn le yí gè diànyǐng.", vietnamese: "Tôi đã xem một bộ phim." }
        ],
        trueFalseQuestions: [
          {
            id: "b14-t1-q1",
            statementCn: "陈天中上火车后看见王老师了。",
            statementPinyin: "Chén Tiānzhōng shàng huǒchē hòu kànjiàn Wáng lǎoshī le.",
            statementVi: "Trần Thiên Trung sau khi lên tàu hỏa đã nhìn thấy thầy Vương.",
            isCorrect: false,
            explanationVi: 'Sai. Trần Thiên Trung trả lời rõ: "没看见" (Không thấy).'
          },
          {
            id: "b14-t1-q2",
            statementCn: "中午车开后，陈天中看了一个电影。",
            statementPinyin: "Zhōngwǔ chē kāi hòu, Chén Tiānzhōng kàn le yí gè diànyǐng.",
            statementVi: "Sau khi tàu chạy buổi trưa, Trần Thiên Trung đã xem một bộ phim.",
            isCorrect: true,
            explanationVi: 'Đúng. Khi Bạch Gia Nguyệt hỏi "你呢？", Trần Thiên Trung đáp: "我看了一个电影".'
          }
        ]
      },
      {
        id: "b14-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Trong giờ học, cô Vương Nhất Phi hỏi thăm về tình hình học tập của học sinh",
        lines: [
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "你们会说汉语了，也会写汉字了吗？", pinyin: "Nǐmen huì shuō Hànyǔ le, yě huì xiě Hànzì le ma?", vietnamese: "Các em đã biết nói tiếng Trung rồi, cũng đã biết viết chữ Hán rồi chứ?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我们都会写了。", pinyin: "Wǒmen dōu huì xiě le.", vietnamese: "Chúng em đều biết viết rồi ạ." },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "老师，我听不见。", pinyin: "Lǎoshī, wǒ tīng bú jiàn.", vietnamese: "Thưa cô, em không nghe thấy ạ." },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "请大家不要说话！请听老师的问题：你们都会写哪些汉字了？", pinyin: "Qǐng dàjiā bú yào shuōhuà! Qǐng tīng lǎoshī de wèntí: Nǐmen dōu huì xiě nǎxiē Hànzì le?", vietnamese: "Mời mọi người đừng nói chuyện! Hãy nghe câu hỏi của cô: Các em đều đã biết viết những chữ Hán nào rồi?" },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "我会写这些字了，您看！", pinyin: "Wǒ huì xiě zhèxiē zì le, nín kàn!", vietnamese: "Em biết viết những chữ này rồi, cô xem này!" }
        ],
        trueFalseQuestions: [
          {
            id: "b14-t2-q1",
            statementCn: "白家月和同学们都不会写汉字。",
            statementPinyin: "Bái Jiāyuè hé tóngxuémen dōu bú huì xiě Hànzì.",
            statementVi: "Bạch Gia Nguyệt và các bạn học đều chưa biết viết chữ Hán.",
            isCorrect: false,
            explanationVi: 'Sai. Bạch Gia Nguyệt nói: "我们都会写了" (Chúng em đều biết viết rồi ạ).'
          },
          {
            id: "b14-t2-q2",
            statementCn: "王老师请大家不要说话，听老师的问题。",
            statementPinyin: "Wáng lǎoshī qǐng dàjiā bú yào shuōhuà, tīng lǎoshī de wèntí.",
            statementVi: "Cô Vương mời mọi người đừng nói chuyện và hãy nghe câu hỏi của cô.",
            isCorrect: true,
            explanationVi: 'Đúng. Vì Trần Thiên Trung không nghe rõ, cô Vương nhắc: "请大家不要说话！请听老师的问题".'
          }
        ]
      },
      {
        id: "b14-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Ở nhà, Lưu Minh và Vương Nhất Tuyết bàn luận về việc học lên lớp mới của các con",
        lines: [
          { speaker: "刘明 (Lưu Minh)", hanzi: "明年女儿上中学。", pinyin: "Míngnián nǚ’ér shàng zhōngxué.", vietnamese: "Năm sau con gái sẽ lên học cấp hai (trung học)." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "对。儿子也上小学了。", pinyin: "Duì. Érzi yě shàng xiǎoxué le.", vietnamese: "Đúng vậy. Con trai cũng lên tiểu học rồi." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "我们家有了一个中学生。", pinyin: "Wǒmen jiā yǒu le yí gè zhōngxuéshēng.", vietnamese: "Nhà chúng ta có một học sinh cấp hai rồi." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "还有了一个小学生。", pinyin: "Hái yǒu le yí gè xiǎoxuéshēng.", vietnamese: "Còn có thêm một học sinh tiểu học nữa." },
          { speaker: "刘明 (Lưu Minh)", hanzi: "上学后，他们都忙了。", pinyin: "Shàngxué hòu, tāmen dōu máng le.", vietnamese: "Sau khi đi học, chúng nó đều bận rộn cả rồi." },
          { speaker: "王一雪 (Vương Nhất Tuyết)", hanzi: "是的。太晚了，睡觉吧。", pinyin: "Shì de. Tài wǎn le, shuìjiào ba.", vietnamese: "Đúng thế. Muộn quá rồi, đi ngủ thôi." }
        ],
        trueFalseQuestions: [
          {
            id: "b14-t3-q1",
            statementCn: "明年他们的女儿上小学，儿子上中学。",
            statementPinyin: "Míngnián tāmen de nǚ’ér shàng xiǎoxué, érzi shàng zhōngxué.",
            statementVi: "Năm sau con gái họ học tiểu học, con trai học trung học.",
            isCorrect: false,
            explanationVi: 'Sai. Ngược lại: Con gái lên trung học ("明年女儿上中学") còn con trai lên tiểu học ("儿子也上小学了").'
          },
          {
            id: "b14-t3-q2",
            statementCn: "上学后，两个孩子都忙了。",
            statementPinyin: "Shàngxué hòu, liǎng gè háizi dōu máng le.",
            statementVi: "Sau khi đi học, cả hai đứa trẻ đều bận rộn rồi.",
            isCorrect: true,
            explanationVi: 'Đúng. Lưu Minh nói: "上学后，他们都忙了".'
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "14-1",
        hanzi: "上",
        pinyin: "shàng",
        partOfSpeech: "Động từ",
        meaningVi: "Lên, đi lên (xe, tàu)",
        radical: "一 (Bộ Nhất)",
        radicalMeaning: "Bước chân bước lên trên phương tiện",
        exampleCn: "上火车。",
        examplePinyin: "Shàng huǒchē.",
        exampleVi: "Lên tàu hỏa."
      },
      {
        id: "14-2",
        hanzi: "火车",
        pinyin: "huǒchē",
        partOfSpeech: "Danh từ",
        meaningVi: "Tàu hỏa",
        radical: "火 (Bộ Hỏa) & 车 (Bộ Xa)",
        radicalMeaning: "Xe chạy bằng đầu máy hơi nước lửa đốt trên đường ray",
        exampleCn: "坐火车去北京。",
        examplePinyin: "Zuò huǒchē qù Běijīng.",
        exampleVi: "Đi tàu hỏa đến Bắc Kinh."
      },
      {
        id: "14-3",
        hanzi: "中午",
        pinyin: "zhōngwǔ",
        partOfSpeech: "Danh từ",
        meaningVi: "Buổi trưa",
        radical: "丨 (Bộ Cổn) & 十 (Bộ Thập)",
        radicalMeaning: "Thời điểm mặt trời đứng bóng 12 giờ trưa",
        exampleCn: "中午十二点。",
        examplePinyin: "Zhōngwǔ shí’èr diǎn.",
        exampleVi: "Mười hai giờ trưa."
      },
      {
        id: "14-4",
        hanzi: "开",
        pinyin: "kāi",
        partOfSpeech: "Động từ",
        meaningVi: "(xe cộ) Khởi hành, rời đi",
        radical: "廾 (Bộ Củng)",
        radicalMeaning: "Mở cửa ga, khởi động lăn bánh xe chạy",
        exampleCn: "火车开走了。",
        examplePinyin: "Huǒchē kāi zǒu le.",
        exampleVi: "Tàu hỏa chạy rồi."
      },
      {
        id: "14-5",
        hanzi: "有些",
        pinyin: "yǒuxiē",
        partOfSpeech: "Đại từ",
        meaningVi: "Một vài, một số",
        radical: "月 (Bộ Nguyệt) & 止 (Bộ Chỉ)",
        radicalMeaning: "Chỉ một bộ phận không xác định trong tập thể",
        exampleCn: "有些人去睡觉了。",
        examplePinyin: "Yǒuxiē rén qù shuìjiào le.",
        exampleVi: "Có vài người đi ngủ rồi."
      },
      {
        id: "14-6",
        hanzi: "有的",
        pinyin: "yǒude",
        partOfSpeech: "Đại từ",
        meaningVi: "Một số, có người thì…",
        radical: "月 (Bộ Nguyệt) & 白 (Bộ Bạch)",
        radicalMeaning: "Phân loại đối tượng: người thì thế này, người thì thế kia",
        exampleCn: "有的人喜欢喝茶。",
        examplePinyin: "Yǒude rén xǐhuan hē chá.",
        exampleVi: "Có người thì thích uống trà."
      },
      {
        id: "14-7",
        hanzi: "了",
        pinyin: "le",
        partOfSpeech: "Trợ từ động thái",
        meaningVi: "Trợ từ chỉ sự hoàn thành",
        radical: "亅 (Bộ Quyết)",
        radicalMeaning: "Đứng ngay sau động từ biểu thị hành động đã xảy ra",
        exampleCn: "我看了一个电影。",
        examplePinyin: "Wǒ kàn le yí gè diànyǐng.",
        exampleVi: "Tôi đã xem một bộ phim."
      },
      {
        id: "14-8",
        hanzi: "写",
        pinyin: "xiě",
        partOfSpeech: "Động từ",
        meaningVi: "Viết",
        radical: "冖 (Bộ Mịch)",
        radicalMeaning: "Nắn nót bút nghiên ghi chép văn tự",
        exampleCn: "他在写汉字。",
        examplePinyin: "Tā zài xiě Hànzì.",
        exampleVi: "Anh ấy đang viết chữ Hán."
      },
      {
        id: "14-9",
        hanzi: "都",
        pinyin: "dōu",
        partOfSpeech: "Phó từ",
        meaningVi: "Đều, tất cả",
        radical: "阝 (Bộ Ấp)",
        radicalMeaning: "Bao quát toàn bộ tập hợp mọi người hoặc vật",
        exampleCn: "他们都是学生。",
        examplePinyin: "Tāmen dōu shì xuésheng.",
        exampleVi: "Họ đều là học sinh."
      },
      {
        id: "14-10",
        hanzi: "听见",
        pinyin: "tīngjiàn",
        partOfSpeech: "Động từ",
        meaningVi: "Nghe thấy",
        radical: "口 (Bộ Khẩu) & 见 (Bộ Kiến)",
        radicalMeaning: "Đôi tai tiếp nhận và nghe rõ âm thanh kết quả",
        exampleCn: "我听见了。",
        examplePinyin: "Wǒ tīngjiàn le.",
        exampleVi: "Tôi nghe thấy rồi."
      },
      {
        id: "14-11",
        hanzi: "不要",
        pinyin: "búyào",
        partOfSpeech: "Phó từ",
        meaningVi: "Đừng, không được",
        radical: "一 (Bộ Nhất) & 覀 (Bộ Á)",
        radicalMeaning: "Ngăn chặn khuyên can không nên làm điều gì",
        exampleCn: "上课时不要说话。",
        examplePinyin: "Shàngkè shí búyào shuōhuà.",
        exampleVi: "Trong giờ học đừng nói chuyện."
      },
      {
        id: "14-12",
        hanzi: "说话",
        pinyin: "shuōhuà",
        partOfSpeech: "Động từ",
        meaningVi: "Nói chuyện, nói",
        radical: "讠 (Bộ Ngôn)",
        radicalMeaning: "Cất tiếng chuyện trò trao đổi với nhau",
        exampleCn: "请不要说话。",
        examplePinyin: "Qǐng búyào shuōhuà.",
        exampleVi: "Xin đừng nói chuyện."
      },
      {
        id: "14-13",
        hanzi: "听",
        pinyin: "tīng",
        partOfSpeech: "Động từ",
        meaningVi: "Nghe",
        radical: "口 (Bộ Khẩu) & 斤 (Bộ Cân)",
        radicalMeaning: "Lắng tai nghe ngóng âm thanh",
        exampleCn: "你在听什么？",
        examplePinyin: "Nǐ zài tīng shénme?",
        exampleVi: "Bạn đang nghe gì thế?"
      },
      {
        id: "14-14",
        hanzi: "哪些",
        pinyin: "nǎxiē",
        partOfSpeech: "Đại từ nghi vấn",
        meaningVi: "Những… nào",
        radical: "口 (Bộ Khẩu) & 止 (Bộ Chỉ)",
        radicalMeaning: "Dùng để hỏi về số lượng nhiều các sự vật lựa chọn",
        exampleCn: "哪些字你认识？",
        examplePinyin: "Nǎxiē zì nǐ rènshi?",
        exampleVi: "Những chữ nào bạn nhận biết được?"
      },
      {
        id: "14-15",
        hanzi: "字",
        pinyin: "zì",
        partOfSpeech: "Danh từ",
        meaningVi: "Chữ, ký tự (Mở rộng: 汉语 Hànyǔ: tiếng Trung; 汉字 Hànzì: chữ Hán)",
        radical: "宀 (Bộ Miên) & 子 (Bộ Tử)",
        radicalMeaning: "Chữ viết sinh sôi truyền nối văn hóa; mở rộng: 汉字 (Hànzì: chữ Hán)",
        exampleCn: "这个汉字怎么读？",
        examplePinyin: "Zhège Hànzì zěnme dú?",
        exampleVi: "Chữ Hán này đọc thế nào?"
      },
      {
        id: "14-16",
        hanzi: "明年",
        pinyin: "míngnián",
        partOfSpeech: "Danh từ",
        meaningVi: "Năm sau",
        radical: "日 (Bộ Nhật) & 月 (Bộ Nguyệt)",
        radicalMeaning: "Năm tiếp nối năm nay",
        exampleCn: "明年我想去中国。",
        examplePinyin: "Míngnián wǒ xiǎng qù Zhōngguó.",
        exampleVi: "Năm sau tôi muốn đi Trung Quốc."
      },
      {
        id: "14-17",
        hanzi: "上",
        pinyin: "shàng",
        partOfSpeech: "Động từ",
        meaningVi: "Bắt đầu, lên, đi (học/làm)",
        radical: "一 (Bộ Nhất)",
        radicalMeaning: "Bắt đầu một cấp học hoặc ca làm việc",
        exampleCn: "上中学。",
        examplePinyin: "Shàng zhōngxué.",
        exampleVi: "Lên cấp hai học."
      },
      {
        id: "14-18",
        hanzi: "中学",
        pinyin: "zhōngxué",
        partOfSpeech: "Danh từ",
        meaningVi: "Trường trung học (cấp 2, cấp 3)",
        radical: "丨 (Bộ Cổn) & 子 (Bộ Tử)",
        radicalMeaning: "Trường học bậc giữa trung cấp sau tiểu học",
        exampleCn: "她在中学上学。",
        examplePinyin: "Tā zài zhōngxué shàngxué.",
        exampleVi: "Cô ấy học ở trường trung học."
      },
      {
        id: "14-19",
        hanzi: "小学",
        pinyin: "xiǎoxué",
        partOfSpeech: "Danh từ",
        meaningVi: "Trường tiểu học",
        radical: "小 (Bộ Tiểu) & 子 (Bộ Tử)",
        radicalMeaning: "Trường học cấp đầu tiên cho trẻ nhỏ",
        exampleCn: "弟弟在读小学。",
        examplePinyin: "Dìdi zài dú xiǎoxué.",
        exampleVi: "Em trai đang học tiểu học."
      },
      {
        id: "14-20",
        hanzi: "中学生",
        pinyin: "zhōngxuéshēng",
        partOfSpeech: "Danh từ",
        meaningVi: "Học sinh trung học",
        radical: "生 (Bộ Sinh)",
        radicalMeaning: "Học sinh đang theo học bậc phổ thông trung học",
        exampleCn: "他是一个中学生。",
        examplePinyin: "Tā shì yí gè zhōngxuéshēng.",
        exampleVi: "Cậu ấy là học sinh trung học."
      },
      {
        id: "14-21",
        hanzi: "小学生",
        pinyin: "xiǎoxuéshēng",
        partOfSpeech: "Danh từ",
        meaningVi: "Học sinh tiểu học",
        radical: "生 (Bộ Sinh)",
        radicalMeaning: "Học sinh nhỏ tuổi cấp 1",
        exampleCn: "妹妹是小学生。",
        examplePinyin: "Mèimei shì xiǎoxuéshēng.",
        exampleVi: "Em gái là học sinh tiểu học."
      },
      {
        id: "14-22",
        hanzi: "上学",
        pinyin: "shàngxué",
        partOfSpeech: "Động từ",
        meaningVi: "Đi học, bắt đầu đi học",
        radical: "子 (Bộ Tử)",
        radicalMeaning: "Cắp sách đến trường tiếp thu kiến thức",
        exampleCn: "小孩子七岁上学。",
        examplePinyin: "Xiǎo háizi qī suì shàngxué.",
        exampleVi: "Trẻ nhỏ 7 tuổi đi học."
      },
      {
        id: "14-23",
        hanzi: "他们",
        pinyin: "tāmen",
        partOfSpeech: "Đại từ",
        meaningVi: "Họ (chung/nam)",
        radical: "亻 (Bộ Nhân đứng)",
        radicalMeaning: "Đại từ ngôi thứ ba số nhiều chỉ tập thể có nam hoặc chung",
        exampleCn: "他们都在看书。",
        examplePinyin: "Tāmen dōu zài kàn shū.",
        exampleVi: "Họ đều đang đọc sách."
      },
      {
        id: "14-24",
        hanzi: "她们",
        pinyin: "tāmen",
        partOfSpeech: "Đại từ",
        meaningVi: "Họ (nữ)",
        radical: "女 (Bộ Nữ) & 亻 (Bộ Nhân đứng)",
        radicalMeaning: "Đại từ ngôi thứ ba số nhiều chỉ toàn thể phái nữ",
        exampleCn: "她们去买衣服了。",
        examplePinyin: "Tāmen qù mǎi yīfu le.",
        exampleVi: "Các cô ấy đi mua quần áo rồi."
      },
      {
        id: "14-25",
        hanzi: "它们",
        pinyin: "tāmen",
        partOfSpeech: "Đại từ",
        meaningVi: "Chúng (đồ vật/động vật)",
        radical: "宀 (Bộ Miên) & 亻 (Bộ Nhân đứng)",
        radicalMeaning: "Đại từ ngôi thứ ba số nhiều chỉ muông thú hoặc đồ vật",
        exampleCn: "它们是小狗和小猫。",
        examplePinyin: "Tāmen shì xiǎo gǒu hé xiǎo māo.",
        exampleVi: "Chúng là chó con và mèo con."
      },
      {
        id: "14-26",
        hanzi: "晚",
        pinyin: "wǎn",
        partOfSpeech: "Tính từ",
        meaningVi: "Muộn",
        radical: "日 (Bộ Nhật) & 免 (Bộ Miễn)",
        radicalMeaning: "Mặt trời lặn chậm trễ thời gian",
        exampleCn: "太晚了，回家吧。",
        examplePinyin: "Tài wǎn le, huí jiā ba.",
        exampleVi: "Muộn quá rồi, về nhà thôi."
      }
    ],
    grammar: [
      {
        id: "g14-1",
        title: "1. Trợ từ động thái “了 (2)” — Biểu thị hành động đã hoàn thành",
        formula:
          "Thể khẳng định:\n• Chủ ngữ + Động từ + 了 + Cụm số lượng / Định ngữ + Danh từ\n• Chủ ngữ + Động từ 1 + 了 + Tân ngữ 1，+ ... (hành động thứ nhất xảy ra trước rồi mới đến hành động thứ hai)\nThể phủ định:\n• Chủ ngữ + 没 (有) + Động từ + Tân ngữ (tuyệt đối KHÔNG dùng “了”)",
        explanation:
          "Đặt ngay sau động từ để biểu thị hành động đã xảy ra hoặc đã hoàn tất tại một thời điểm nào đó. Khi phủ định hành động đã xảy ra, đặt phó từ “没” hoặc “没有” trước động từ, và tuyệt đối không dùng “了”.",
        examples: [
          { hanzi: "我看了一个电影。", pinyin: "Wǒ kàn le yí gè diànyǐng.", vietnamese: "Tôi đã xem một bộ phim." },
          { hanzi: "我买了一个新电脑。", pinyin: "Wǒ mǎi le yí gè xīn diànnǎo.", vietnamese: "Tôi đã mua một chiếc máy tính mới." },
          { hanzi: "我吃了面包，还喝了牛奶。", pinyin: "Wǒ chī le miànbāo, hái hē le niúnǎi.", vietnamese: "Tôi đã ăn bánh mì và cũng uống sữa rồi." },
          { hanzi: "我没看电影。", pinyin: "Wǒ méi kàn diànyǐng.", vietnamese: "Tôi không xem phim. (Phủ định bỏ “了”)" },
          { hanzi: "我昨天没去商店买东西。", pinyin: "Wǒ zuótiān méi qù shāngdiàn mǎi dōngxi.", vietnamese: "Hôm qua tôi không đi cửa hàng mua đồ. (Phủ định bỏ “了”)" }
        ],
        note: 'Trong câu phủ định hành động đã xảy ra với “没 / 没有”, tuyệt đối không dùng “了” (Đúng: 我没看电影；Sai: × 我没看了电影).'
      },
      {
        id: "g14-2",
        title: "2. Động từ ly hợp (离合词)",
        formula:
          "Dạng kết hợp (合): Động từ + Tân ngữ (viết liền như một từ đơn lẻ)\nDạng tách ra (分): Động từ + 了 / Cụm số lượng / Định ngữ + Tân ngữ",
        explanation:
          "Là dạng động từ đặc biệt có kết cấu gồm hai thành phần (thường là động từ + tân ngữ). Khi viết liền thì hoạt động như một từ đơn lẻ (Dạng kết hợp - 合). Khi mở rộng, có thể tách ra để chèn các thành phần bổ trợ như trợ từ động thái “了”, cụm số lượng từ hoặc từ ngữ khác vào giữa (Dạng tách ra - 分).",
        examples: [
          { hanzi: "睡觉 → 睡了觉；睡了一个觉", pinyin: "shuìjiào → shuì le jiào; shuì le yí gè jiào", vietnamese: "Ngủ → đã ngủ; ngủ một giấc" },
          { hanzi: "上课 → 上了课；上中文课", pinyin: "shàngkè → shàng le kè; shàng Zhōngwén kè", vietnamese: "Lên lớp → đã lên lớp; học tiết tiếng Trung" },
          { hanzi: "下班 → 下了班", pinyin: "xiàbān → xià le bān", vietnamese: "Tan làm → đã tan làm" },
          { hanzi: "生病 → 生了病；生了大病", pinyin: "shēngbìng → shēng le bìng; shēng le dà bìng", vietnamese: "Bị ốm → bị ốm; bị ốm nặng" },
          { hanzi: "说话 → 说了话；说了很多话", pinyin: "shuōhuà → shuō le huà; shuō le hěn duō huà", vietnamese: "Nói chuyện → đã nói chuyện; nói rất nhiều lời" }
        ],
        note: 'Khi mở rộng động từ ly hợp, trợ từ động thái “了”, cụm số lượng từ hoặc định ngữ phải được chèn vào GIỮA hai thành phần (ví dụ: 睡了一个觉, 上中文课, 说了很多话).'
      },
      {
        id: "g14-3",
        title: "3. Phó từ phạm vi “都” (dōu) — Đều, tất cả",
        formula:
          "Khẳng định: Đối tượng (số nhiều) + 都 + Động từ / Tính từ\nPhủ định hoàn toàn (100%): Đối tượng + 都 + 不 / 没 + ... (都不是 / 都不...)\nPhủ định một phần: Đối tượng + 不 + 都 + ... (不都是 / 不都...)",
        explanation:
          "Dùng để bao quát toàn bộ đối tượng được nhắc đến; đối tượng được bao quát luôn đứng trước “都”. Phân biệt hai mức độ phủ định: Phủ định hoàn toàn (都不是 / 都不...) đặt từ phủ định sau “都” (100% không thuộc về/không thực hiện); Phủ định một phần (不都是 / 不都...) đặt phó từ “不” trước “都” (chỉ một bộ phận không phải, không phải tất cả).",
        examples: [
          { hanzi: "我们都会写了。", pinyin: "Wǒmen dōu huì xiě le.", vietnamese: "Chúng em đều biết viết rồi ạ. (Khẳng định)" },
          { hanzi: "我和我的朋友们都去。", pinyin: "Wǒ hé wǒ de péngyoumen dōu qù.", vietnamese: "Tôi và các bạn của tôi đều đi. (Khẳng định)" },
          { hanzi: "他们都不是学生。", pinyin: "Tāmen dōu bú shì xuésheng.", vietnamese: "Họ đều không phải là học sinh. (Phủ định hoàn toàn — 100% không phải)" },
          { hanzi: "同学们都没听见。", pinyin: "Tóngxuémen dōu méi tīngjiàn.", vietnamese: "Các bạn học sinh đều không nghe thấy. (Phủ định hoàn toàn)" },
          { hanzi: "他们不都是学生。", pinyin: "Tāmen bù dōu shì xuésheng.", vietnamese: "Họ không phải tất cả đều là học sinh. (Phủ định một phần)" }
        ],
        note: 'Ghi nhớ mẹo cực dễ: “都不 / 都没” = tất cả đều KHÔNG (100% phủ định); “不都” = KHÔNG phải tất cả đều (chỉ một phần).'
      },
      {
        id: "g14-4",
        title: "4. Cấu trúc phủ định mệnh lệnh “不要……” (búyào...) — Đừng / Không được làm gì",
        formula: "(Chủ ngữ / Lời xưng hô) + 不要 + Động từ + (Tân ngữ)！",
        explanation:
          "Đặt trước động từ hoặc cụm động từ để đưa ra lời khuyên ngăn, yêu cầu hoặc mệnh lệnh lịch sự bảo ai đó đừng làm một việc gì.",
        examples: [
          { hanzi: "请大家不要说话！", pinyin: "Qǐng dàjiā búyào shuōhuà!", vietnamese: "Xin mọi người đừng nói chuyện!" },
          { hanzi: "请大家不要看手机！", pinyin: "Qǐng dàjiā búyào kàn shǒujī!", vietnamese: "Xin mọi người đừng xem điện thoại!" }
        ],
        note: 'Thêm “请” (xin mời) trước “不要” giúp lời khuyên ngăn, yêu cầu trở nên lịch sự hơn. Chữ “要” (yào) mang thanh 4 nên “不要” đọc biến điệu thành thanh 2 (búyào).'
      }
    ],
    completionDrills: [
      {
        id: "cd14-1",
        context: "Bạch Gia Nguyệt hỏi hoạt động trên tàu của bạn:",
        promptSpeaker: "Bạch Gia Nguyệt",
        promptText: "你在车上做什么了？",
        promptPinyin: "Nǐ zài chē shang zuò shénme le?",
        promptVi: "Bạn ở trên tàu đã làm gì thế?",
        responseSpeaker: "Trần Thiên Trung",
        options: ["我看了一个电影。", "我是学生。", "五块钱。", "没关系。"],
        correctAnswer: "我看了一个电影。",
        expectedPinyin: "Wǒ kàn le yí gè diànyǐng.",
        expectedVi: "Mình đã xem một bộ phim.",
        explanation: 'Hỏi "...做了什么？" (đã làm gì) trả lời bằng câu có trợ từ động thái 了: "我看了一个电影。"'
      }
    ]
  },
  {
    id: 15,
    titleCn: "首都机场见!",
    titlePinyin: "Shǒudū jīchǎng jiàn!",
    titleVi: "Bài 15: Hẹn gặp lại ở sân bay thủ đô!",
    descriptionVi: "Kế hoạch du lịch, câu phức ngang hàng “……，还/也……”, cấu trúc hẹn ước “……见！”.",
    dialogue: [
      { speaker: "李文 (Lý Văn)", hanzi: "你们都想去哪儿？", pinyin: "Nǐmen dōu xiǎng qù nǎr?", vietnamese: "Các bạn đều muốn đi đâu?" },
      { speaker: "安妮 (Annie)", hanzi: "去年我和男朋友去了西安，今年我想去北京。", pinyin: "Qùnián wǒ hé nánpéngyou qù le Xī’ān, jīnnián wǒ xiǎng qù Běijīng.", vietnamese: "Năm ngoái tôi và bạn trai đã đi Tây An, năm nay tôi muốn đi Bắc Kinh." },
      { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "前几年我去了西安，非常好玩儿。今年我也想去北京。", pinyin: "Qián jǐ nián wǒ qù le Xī’ān, fēicháng hǎowánr. Jīnnián wǒ yě xiǎng qù Běijīng.", vietnamese: "Vài năm trước tôi đã đi Tây An, cực kỳ vui. Năm nay tôi cũng muốn đi Bắc Kinh." },
      { speaker: "李文 (Lý Văn)", hanzi: "我和王老师都是北京人，北京非常漂亮。", pinyin: "Wǒ hé Wáng lǎoshī dōu shì Běijīng rén, Běijīng fēicháng piàoliang.", vietnamese: "Tôi và thầy Vương đều là người Bắc Kinh, Bắc Kinh cực kỳ đẹp." }
    ],
    lessonTexts: [
      {
        id: "b15-t1",
        title: "Bài khóa 1 (课文一)",
        scene: "Trong bữa ăn cùng nhau, Lý Văn, Bạch Gia Nguyệt và Trần Thiên Trung nói chuyện về các món ăn Trung Quốc",
        lines: [
          { speaker: "李文 (Lý Văn)", hanzi: "你们爱吃哪个菜？", pinyin: "Nǐmen ài chī nǎge cài?", vietnamese: "Các bạn thích ăn món nào?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "我喜欢这个，也喜欢那个。", pinyin: "Wǒ xǐhuan zhège, yě xǐhuan nàge.", vietnamese: "Mình thích món này, cũng thích món kia." },
          { speaker: "陈天中 (Trần Thiên Trung)", hanzi: "这些菜都好吃，还很好看。", pinyin: "Zhèxiē cài dōu hǎochī, hái hěn hǎokàn.", vietnamese: "Những món này đều ngon, còn rất đẹp mắt nữa." },
          { speaker: "李文 (Lý Văn)", hanzi: "我爱吃中国菜，也喜欢做。大家多吃点儿。", pinyin: "Wǒ ài chī Zhōngguó cài, yě xǐhuan zuò. Dàjiā duō chī diǎnr.", vietnamese: "Mình thích ăn món Trung Quốc, cũng thích nấu nữa. Mọi người ăn nhiều thêm một chút nhé." }
        ],
        trueFalseQuestions: [
          {
            id: "b15-t1-q1",
            statementCn: "陈天中觉得这些菜不好看。",
            statementPinyin: "Chén Tiānzhōng juéde zhèxiē cài bù hǎokàn.",
            statementVi: "Trần Thiên Trung thấy những món ăn này không đẹp mắt.",
            isCorrect: false,
            explanationVi: 'Sai. Trần Thiên Trung khen: "这些菜都好吃，还很好看" (Những món này đều ngon, còn rất đẹp mắt nữa).'
          },
          {
            id: "b15-t1-q2",
            statementCn: "李文爱吃中国菜，也喜欢做。",
            statementPinyin: "Lǐ Wén ài chī Zhōngguó cài, yě xǐhuan zuò.",
            statementVi: "Lý Văn thích ăn món Trung Quốc và cũng thích nấu.",
            isCorrect: true,
            explanationVi: 'Đúng. Lý Văn nói: "我爱吃中国菜，也喜欢做".'
          }
        ]
      },
      {
        id: "b15-t2",
        title: "Bài khóa 2 (课文二)",
        scene: "Lý Văn, Annie và Bạch Gia Nguyệt chia sẻ kế hoạch đi du lịch Bắc Kinh trong năm nay",
        lines: [
          { speaker: "李文 (Lý Văn)", hanzi: "你们都想去哪儿？", pinyin: "Nǐmen dōu xiǎng qù nǎr?", vietnamese: "Các bạn đều muốn đi đâu?" },
          { speaker: "安妮 (Annie)", hanzi: "去年我和男朋友去了西安，今年我想去北京。", pinyin: "Qùnián wǒ hé nánpéngyou qù le Xī’ān, jīnnián wǒ xiǎng qù Běijīng.", vietnamese: "Năm ngoái tôi và bạn trai đã đi Tây An, năm nay tôi muốn đi Bắc Kinh." },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "前几年我去了西安，非常好玩儿。今年我也想去北京。", pinyin: "Qián jǐ nián wǒ qù le Xī’ān, fēicháng hǎowánr. Jīnnián wǒ yě xiǎng qù Běijīng.", vietnamese: "Vài năm trước tôi đã đi Tây An, cực kỳ vui. Năm nay tôi cũng muốn đi Bắc Kinh." },
          { speaker: "李文 (Lý Văn)", hanzi: "我和王老师都是北京人，北京非常漂亮。", pinyin: "Wǒ hé Wáng lǎoshī dōu shì Běijīng rén, Běijīng fēicháng piàoliang.", vietnamese: "Tôi và thầy Vương đều là người Bắc Kinh, Bắc Kinh cực kỳ đẹp." }
        ],
        trueFalseQuestions: [
          {
            id: "b15-t2-q1",
            statementCn: "安妮和白家月今年都想去北京。",
            statementPinyin: "Ānnī hé Bái Jiāyuè jīnnián dōu xiǎng qù Běijīng.",
            statementVi: "Năm nay Annie và Bạch Gia Nguyệt đều muốn đi Bắc Kinh.",
            isCorrect: true,
            explanationVi: 'Đúng. Annie nói "今年我想去北京" và Bạch Gia Nguyệt cũng nói "今年我也想去北京".'
          },
          {
            id: "b15-t2-q2",
            statementCn: "李文和王老师都是西安人。",
            statementPinyin: "Lǐ Wén hé Wáng lǎoshī dōu shì Xī’ān rén.",
            statementVi: "Lý Văn và thầy Vương đều là người Tây An.",
            isCorrect: false,
            explanationVi: 'Sai. Lý Văn nói: "我和王老师都是北京人" (Tôi và thầy Vương đều là người Bắc Kinh).'
          }
        ]
      },
      {
        id: "b15-t3",
        title: "Bài khóa 3 (课文三)",
        scene: "Cô Vương Nhất Phi hỏi thăm lịch trình bay đến Bắc Kinh của Bạch Gia Nguyệt và Annie",
        lines: [
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "你们的飞机到北京要几个小时？", pinyin: "Nǐmen de fēijī dào Běijīng yào jǐ gè xiǎoshí?", vietnamese: "Máy bay của các bạn đến Bắc Kinh mất mấy tiếng?" },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "九个小时。", pinyin: "Jiǔ gè xiǎoshí.", vietnamese: "Chín tiếng ạ." },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "我家人都在北京，星期天我姐姐也有时间，她可以去机场接你们，你们也可以住我家。", pinyin: "Wǒ jiārén dōu zài Běijīng, xīngqītiān wǒ jiějie yě yǒu shíjiān, tā kěyǐ qù jīchǎng jiē nǐmen, nǐmen yě kěyǐ zhù wǒ jiā.", vietnamese: "Gia đình tôi đều ở Bắc Kinh. Chủ nhật chị gái tôi cũng có thời gian, chị ấy có thể ra sân bay đón các bạn. Các bạn cũng có thể ở nhà tôi." },
          { speaker: "安妮 (Annie)", hanzi: "我们星期日早上八点到首都机场，早不早？", pinyin: "Wǒmen xīngqīrì zǎoshang bā diǎn dào Shǒudū Jīchǎng, zǎo bu zǎo?", vietnamese: "Chúng em đến Sân bay Thủ đô lúc 8 giờ sáng Chủ nhật, có sớm không ạ?" },
          { speaker: "王一飞 (Vương Nhất Phi)", hanzi: "不早。", pinyin: "Bù zǎo.", vietnamese: "Không sớm." },
          { speaker: "白家月 (Bạch Gia Nguyệt)", hanzi: "谢谢老师！那我们和您姐姐在首都机场见！", pinyin: "Xièxie lǎoshī! Nà wǒmen hé nín jiějie zài Shǒudū Jīchǎng jiàn!", vietnamese: "Cảm ơn cô, vậy chúng em sẽ gặp chị của cô ở Sân bay Thủ đô!" }
        ],
        trueFalseQuestions: [
          {
            id: "b15-t3-q1",
            statementCn: "白家月和安妮坐飞机到北京要十个小时。",
            statementPinyin: "Bái Jiāyuè hé Ānnī zuò fēijī dào Běijīng yào shí gè xiǎoshí.",
            statementVi: "Bạch Gia Nguyệt và Annie đi máy bay đến Bắc Kinh mất 10 tiếng.",
            isCorrect: false,
            explanationVi: 'Sai. Bạch Gia Nguyệt trả lời: "九个小时" (Chín tiếng ạ).'
          },
          {
            id: "b15-t3-q2",
            statementCn: "王老师的姐姐星期天可以去首都机场接她们。",
            statementPinyin: "Wáng lǎoshī de jiějie xīngqītiān kěyǐ qù Shǒudū Jīchǎng jiē tāmen.",
            statementVi: "Chủ nhật chị gái của cô Vương có thể ra Sân bay Thủ đô đón họ.",
            isCorrect: true,
            explanationVi: "Đúng. Cô Vương nói Chủ nhật chị gái có thời gian ra sân bay đón và các bạn hẹn gặp ở Sân bay Thủ đô."
          }
        ]
      }
    ],
    vocabulary: [
      {
        id: "15-1",
        hanzi: "爱",
        pinyin: "ài",
        partOfSpeech: "Động từ",
        meaningVi: "Yêu, thích",
        radical: "爫 (Bộ Trảo) & 心 (Bộ Tâm)",
        radicalMeaning: "Tấm lòng yêu thương che chở từ tận đáy tim",
        exampleCn: "我爱学中文。",
        examplePinyin: "Wǒ ài xué Zhōngwén.",
        exampleVi: "Tôi yêu thích học tiếng Trung."
      },
      {
        id: "15-2",
        hanzi: "哪个",
        pinyin: "nǎgè",
        partOfSpeech: "Đại từ",
        meaningVi: "Cái nào",
        radical: "口 (Bộ Khẩu) & 人 (Bộ Nhân)",
        radicalMeaning: "Dùng để hỏi lựa chọn một đối tượng cụ thể",
        exampleCn: "你喜欢哪个？",
        examplePinyin: "Nǐ xǐhuan nǎgè?",
        exampleVi: "Bạn thích cái nào?"
      },
      {
        id: "15-3",
        hanzi: "去年",
        pinyin: "qùnián",
        partOfSpeech: "Danh từ",
        meaningVi: "Năm ngoái (Mở rộng: 今年 jīnnián: năm nay; 明年 míngnián: năm sau)",
        radical: "厶 (Bộ Khứ) & 干 (Bộ Can)",
        radicalMeaning: "Năm đã qua đi trước năm hiện tại; mở rộng: 今年, 明年",
        exampleCn: "去年我和朋友去了北京。",
        examplePinyin: "Qùnián wǒ hé péngyou qù le Běijīng.",
        exampleVi: "Năm ngoái tôi và bạn đã đi Bắc Kinh."
      },
      {
        id: "15-4",
        hanzi: "男朋友",
        pinyin: "nánpéngyou",
        partOfSpeech: "Danh từ",
        meaningVi: "Bạn trai",
        radical: "田 (Bộ Điền) & 月 (Bộ Nguyệt)",
        radicalMeaning: "Người bạn nam gắn bó yêu thương",
        exampleCn: "这是我男朋友。",
        examplePinyin: "Zhè shì wǒ nánpéngyou.",
        exampleVi: "Đây là bạn trai tôi."
      },
      {
        id: "15-5",
        hanzi: "几",
        pinyin: "jǐ",
        partOfSpeech: "Số từ",
        meaningVi: "Mấy, vài",
        radical: "几 (Bộ Kỷ)",
        radicalMeaning: "Số lượng ước tính nhỏ",
        exampleCn: "去几年？",
        examplePinyin: "Qù jǐ nián?",
        exampleVi: "Đi mấy năm?"
      },
      {
        id: "15-6",
        hanzi: "年",
        pinyin: "nián",
        partOfSpeech: "Danh từ",
        meaningVi: "Năm",
        radical: "干 (Bộ Can)",
        radicalMeaning: "Chu kỳ bốn mùa giáp hạt một năm",
        exampleCn: "一年有十二个月。",
        examplePinyin: "Yì nián yǒu shí’èr gè yuè.",
        exampleVi: "Một năm có mười hai tháng."
      },
      {
        id: "15-7",
        hanzi: "好玩儿",
        pinyin: "hǎowánr",
        partOfSpeech: "Tính từ",
        meaningVi: "Vui, chơi vui (Tên riêng mở rộng: 西安 Xī’ān: Tây An; 北京 Běijīng: Bắc Kinh)",
        radical: "女 (Bộ Nữ) & 王 (Bộ Ngọc)",
        radicalMeaning: "Vui vẻ thích thú khi du ngoạn; mở rộng: 西安 (Tây An), 北京 (Bắc Kinh)",
        exampleCn: "北京非常好玩儿。",
        examplePinyin: "Běijīng fēicháng hǎowánr.",
        exampleVi: "Bắc Kinh cực kỳ vui và thú vị."
      },
      {
        id: "15-8",
        hanzi: "飞机",
        pinyin: "fēijī",
        partOfSpeech: "Danh từ",
        meaningVi: "Máy bay",
        radical: "飞 (Bộ Phi) & 木 (Bộ Mộc)",
        radicalMeaning: "Cánh chim cất cánh bay bổng lượn trên trời",
        exampleCn: "坐飞机去北京。",
        examplePinyin: "Zuò fēijī qù Běijīng.",
        exampleVi: "Đi máy bay đến Bắc Kinh."
      },
      {
        id: "15-9",
        hanzi: "要",
        pinyin: "yào",
        partOfSpeech: "Động từ năng nguyện",
        meaningVi: "Cần, phải, muốn",
        radical: "覀 (Bộ Á) & 女 (Bộ Nữ)",
        radicalMeaning: "Đòi hỏi mất bao nhiêu thời gian hoặc chi phí",
        exampleCn: "坐飞机要两个小时。",
        examplePinyin: "Zuò fēijī yào liǎng gè xiǎoshí.",
        exampleVi: "Đi máy bay mất hai tiếng đồng hồ."
      },
      {
        id: "15-10",
        hanzi: "小时",
        pinyin: "xiǎoshí",
        partOfSpeech: "Danh từ",
        meaningVi: "Tiếng đồng hồ, giờ",
        radical: "小 (Bộ Tiểu) & 日 (Bộ Nhật)",
        radicalMeaning: "Khoảng thời gian 60 phút",
        exampleCn: "一个小时。",
        examplePinyin: "Yí gè xiǎoshí.",
        exampleVi: "Một tiếng đồng hồ."
      },
      {
        id: "15-11",
        hanzi: "家人",
        pinyin: "jiārén",
        partOfSpeech: "Danh từ",
        meaningVi: "Người nhà",
        radical: "宀 (Bộ Miên) & 人 (Bộ Nhân)",
        radicalMeaning: "Những người ruột thịt thân thương cùng chung mái ấm",
        exampleCn: "我和家人一起吃饭。",
        examplePinyin: "Wǒ hé jiārén yìqǐ chīfàn.",
        exampleVi: "Tôi và người nhà cùng ăn cơm."
      },
      {
        id: "15-12",
        hanzi: "时间",
        pinyin: "shíjiān",
        partOfSpeech: "Danh từ",
        meaningVi: "Thời gian",
        radical: "日 (Bộ Nhật) & 门 (Bộ Môn)",
        radicalMeaning: "Dòng chảy năm tháng trôi qua khe cửa",
        exampleCn: "你有时间吗？",
        examplePinyin: "Nǐ yǒu shíjiān ma?",
        exampleVi: "Bạn có thời gian không?"
      },
      {
        id: "15-13",
        hanzi: "机场",
        pinyin: "jīchǎng",
        partOfSpeech: "Danh từ",
        meaningVi: "Sân bay",
        radical: "木 (Bộ Mộc) & 土 (Bộ Thổ)",
        radicalMeaning: "Khu bãi đất rộng lớn đón tiễn máy bay hạ cất cánh",
        exampleCn: "首都机场很大。",
        examplePinyin: "Shǒudū jīchǎng hěn dà.",
        exampleVi: "Sân bay Thủ đô rất lớn."
      },
      {
        id: "15-14",
        hanzi: "接",
        pinyin: "jiē",
        partOfSpeech: "Động từ",
        meaningVi: "Đón, tiếp nhận",
        radical: "扌 (Bộ Thủ)",
        radicalMeaning: "Giơ tay ra đón chào người thân, tiếp nhận đồ vật",
        exampleCn: "我去机场接你。",
        examplePinyin: "Wǒ qù jīchǎng jiē nǐ.",
        exampleVi: "Tôi đi sân bay đón bạn."
      },
      {
        id: "15-15",
        hanzi: "住",
        pinyin: "zhù",
        partOfSpeech: "Động từ",
        meaningVi: "Ở, sống ở, cư trú",
        radical: "亻 (Bộ Nhân đứng) & 主 (Bộ Chủ)",
        radicalMeaning: "Con người sinh sống an cư lập nghiệp",
        exampleCn: "你在哪儿住？",
        examplePinyin: "Nǐ zài nǎr zhù?",
        exampleVi: "Bạn sống ở đâu?"
      },
      {
        id: "15-16",
        hanzi: "早",
        pinyin: "zǎo",
        partOfSpeech: "Tính từ",
        meaningVi: "Sớm",
        radical: "日 (Bộ Nhật) & 十 (Bộ Thập)",
        radicalMeaning: "Mặt trời mới ló rạng ban mai, sớm hơn dự kiến",
        exampleCn: "你来得很早。",
        examplePinyin: "Nǐ lái de hěn zǎo.",
        exampleVi: "Bạn đến rất sớm."
      },
      {
        id: "15-17",
        hanzi: "那",
        pinyin: "nà",
        partOfSpeech: "Liên từ",
        meaningVi: "Vậy, thế thì",
        radical: "阝 (Bộ Ấp)",
        radicalMeaning: "Từ nối mở ra ý kết luận hoặc tiếp nối cuộc hội thoại",
        exampleCn: "那我们明天见！",
        examplePinyin: "Nà wǒmen míngtiān jiàn!",
        exampleVi: "Vậy ngày mai chúng mình gặp nhé!"
      },
      {
        id: "15-18",
        hanzi: "首都",
        pinyin: "shǒudū",
        partOfSpeech: "Danh từ",
        meaningVi: "Thủ đô",
        radical: "首 (Bộ Thủ) & 阝 (Bộ Ấp)",
        radicalMeaning: "Thành phố đứng đầu trung tâm chính trị văn hóa cả nước",
        exampleCn: "首都机场见！",
        examplePinyin: "Shǒudū jīchǎng jiàn!",
        exampleVi: "Hẹn gặp ở sân bay Thủ Đô!"
      }
    ],
    grammar: [
      {
        id: "g15-1",
        title: "1. Cấu trúc câu phức ngang hàng “……，还 / 也……”",
        formula: "Mệnh đề 1，还 / 也 + Mệnh đề 2",
        explanation:
          "Dùng để liên kết hai hay nhiều phân câu có cấu trúc tương đương, bình đẳng nhằm bổ sung thêm thông tin, sở thích hoặc hành động song song.",
        examples: [
          { hanzi: "我喜欢这个，也喜欢那个。", pinyin: "Wǒ xǐhuan zhè gè, yě xǐhuan nà gè.", vietnamese: "Tôi thích cái này, cũng thích cái kia." },
          { hanzi: "王老师是北京人，李文也是北京人。", pinyin: "Wáng lǎoshī shì Běijīng rén, Lǐ Wén yě shì Běijīng rén.", vietnamese: "Thầy Vương là người Bắc Kinh, Lý Văn cũng là người Bắc Kinh." },
          { hanzi: "我喜欢喝中国茶，还喜欢吃中国菜。", pinyin: "Wǒ xǐhuan hē Zhōngguó chá, hái xǐhuan chī Zhōngguó cài.", vietnamese: "Tôi thích uống trà Trung Quốc, còn thích ăn món Trung Quốc nữa." },
          { hanzi: "这些菜都好吃，还很好看。", pinyin: "Zhèxiē cài dōu hǎochī, hái hěn hǎokàn.", vietnamese: "Những món này đều ngon, lại còn rất đẹp mắt." }
        ],
        note: 'Phó từ "还" và "也" luôn đứng TRƯỚC động từ hoặc tính từ ở vế sau.'
      },
      {
        id: "g15-2",
        title: "2. Động từ “爱” (ài) biểu thị sở thích sâu sắc",
        formula: "Chủ ngữ + 爱 (ài) + Động từ + (Tân ngữ)",
        explanation:
          "Ngoài nghĩa là “yêu”, trong khẩu ngữ “爱” thường đứng trước động từ để diễn đạt sở thích mãnh liệt hoặc thói quen thường xuyên thích làm một việc gì đó.",
        examples: [
          { hanzi: "你们爱吃哪个菜？", pinyin: "Nǐmen ài chī nǎ gè cài?", vietnamese: "Các bạn thích ăn món nào nhất?" },
          { hanzi: "我爱吃中国菜，也喜欢做。", pinyin: "Wǒ ài chī Zhōngguó cài, yě xǐhuan zuò.", vietnamese: "Tôi rất thích ăn đồ ăn Trung Quốc, cũng thích nấu nữa." }
        ],
        note: 'So với "喜欢" (thích), dùng "爱 + Động từ" thể hiện mức độ yêu thích đậm nét và tự nhiên hơn trong khẩu ngữ.'
      },
      {
        id: "g15-3",
        title: "3. Cấu trúc hẹn gặp lại: “Nơi chốn / Thời gian + 见！”",
        formula: "Thời gian / Địa điểm + 见 (jiàn)！",
        explanation:
          "Đặt từ chỉ thời gian hoặc nơi chốn trước động từ “见” (gặp) để tạo thành câu chào tạm biệt hẹn gặp lại tại một thời điểm hoặc địa điểm cụ thể.",
        examples: [
          { hanzi: "明天见！", pinyin: "Míngtiān jiàn!", vietnamese: "Hẹn ngày mai gặp lại!" },
          { hanzi: "下午两点见！", pinyin: "Xiàwǔ liǎng diǎn jiàn!", vietnamese: "Hẹn 2 giờ chiều gặp nhé!" },
          { hanzi: "首都机场见！", pinyin: "Shǒudū jīchǎng jiàn!", vietnamese: "Hẹn gặp lại ở Sân bay Thủ đô!" }
        ],
        note: 'Tương tự quy tắc trạng ngữ tiếng Trung, mốc thời gian hoặc địa điểm hẹn gặp luôn đặt TRƯỚC động từ "见".'
      }
    ],
    completionDrills: [
      {
        id: "cd15-1",
        context: "Trước khi lên đường đi du lịch Bắc Kinh, các bạn chia tay hẹn gặp:",
        promptSpeaker: "Cô giáo Vương",
        promptText: "那我们星期天在首都机场见！",
        promptPinyin: "Nà wǒmen xīngqītiān zài Shǒudū Jīchǎng jiàn!",
        promptVi: "Vậy hẹn gặp các em ở sân bay Thủ Đô vào Chủ Nhật nhé!",
        responseSpeaker: "Bạch Gia Nguyệt & Annie",
        options: ["好的，首都机场见！", "我不喜欢喝茶。", "这是一只猫。", "苹果三块钱。"],
        correctAnswer: "好的，首都机场见！",
        expectedPinyin: "Hǎo de, Shǒudū jīchǎng jiàn!",
        expectedVi: "Vâng ạ, hẹn gặp lại cô ở sân bay Thủ Đô!",
        explanation: 'Đáp lại lời hẹn "[Địa điểm] + 见！" là "好的，[Địa điểm] + 见！"'
      }
    ]
  }
];
const CALL_TOPICS = [
  {
    id: "lesson_1",
    lessonId: 1,
    strictScript: true,
    title: "Bài 1: Xin chào",
    titleCn: "你好",
    situation: "Luyện phản xạ chào hỏi và tạm biệt cơ bản nhất trong Bài 1 (你好 · 再见) cùng Tiểu Ngữ.",
    keyWords: ["你好", "再见"],
    openingMessage: {
      chinese: "你好！",
      pinyin: "Nǐ hǎo!",
      vietnamese: "Xin chào!"
    },
    sampleReplies: [
      { chinese: "你好！", pinyin: "Nǐ hǎo!", vietnamese: "Xin chào!" },
      { chinese: "你好，小语！", pinyin: "Nǐ hǎo, Xiǎoyǔ!", vietnamese: "Xin chào Tiểu Ngữ!" },
      { chinese: "您好！", pinyin: "Nín hǎo!", vietnamese: "Chào bạn (lịch sự)!" }
    ],
    followUpTurns: [
      {
        chinese: "再见！",
        pinyin: "Zàijiàn!",
        vietnamese: "Tạm biệt!",
        coachingTip: "Khi tạm biệt, bạn đáp lại '再见！' (Zàijiàn!) với hai thanh 4 dứt khoát nhé!",
        suggestedReplies: [
          { chinese: "再见！", pinyin: "Zàijiàn!", vietnamese: "Tạm biệt!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" },
          { chinese: "小语，再见！", pinyin: "Xiǎoyǔ, zàijiàn!", vietnamese: "Tiểu Ngữ, tạm biệt nhé!" }
        ]
      },
      {
        chinese: "太棒了！你已经完成第一课全部对话啦，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Nǐ yǐjīng wánchéng dì-yī kè quánbù duìhuà la, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Bạn đã hoàn thành toàn bộ hội thoại Bài 1 rồi, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn đã hoàn thành 2 câu giao tiếp đầu tiên '你好' và '再见' của Bài 1! Có thể luyện lại hoặc chuyển sang Bài 2 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "再见！", pinyin: "Zàijiàn!", vietnamese: "Tạm biệt!" },
          { chinese: "你好！", pinyin: "Nǐ hǎo!", vietnamese: "Xin chào!" }
        ]
      }
    ]
  },
  {
    id: "lesson_2",
    lessonId: 2,
    strictScript: true,
    title: "Bài 2: Tôi tên là Tiểu Lệ",
    titleCn: "我叫小丽",
    situation: "Tiểu Ngữ gọi điện làm quen, luyện các câu chào hỏi, cảm ơn, xin lỗi và rất vui được gặp bạn.",
    keyWords: ["你好", "我叫小语", "谢谢你", "不客气", "对不起", "没关系", "很高兴认识你"],
    openingMessage: {
      chinese: "你好，我叫小语。",
      pinyin: "Nǐ hǎo, wǒ jiào Xiǎoyǔ.",
      vietnamese: "Xin chào, mình tên là Tiểu Ngữ."
    },
    sampleReplies: [
      { chinese: "你好，我叫小丽。", pinyin: "Nǐ hǎo, wǒ jiào Xiǎolì.", vietnamese: "Xin chào, mình tên là Tiểu Lệ." },
      { chinese: "你好，我叫李文。", pinyin: "Nǐ hǎo, wǒ jiào Lǐ Wén.", vietnamese: "Xin chào, mình tên là Lý Văn." },
      { chinese: "你好，小语！", pinyin: "Nǐ hǎo, Xiǎoyǔ!", vietnamese: "Xin chào Tiểu Ngữ!" }
    ],
    followUpTurns: [
      {
        chinese: "谢谢你！",
        pinyin: "Xièxie nǐ!",
        vietnamese: "Cảm ơn bạn!",
        coachingTip: "Khi nghe '谢谢你' (Cảm ơn bạn), hãy đáp lại thật lịch sự bằng '不客气' (Bú kèqi — Không có gì) nhé!",
        suggestedReplies: [
          { chinese: "不客气！", pinyin: "Bú kèqi!", vietnamese: "Không có gì!" },
          { chinese: "不客气，小语！", pinyin: "Bú kèqi, Xiǎoyǔ!", vietnamese: "Không có gì đâu, Tiểu Ngữ!" },
          { chinese: "不用谢！", pinyin: "Búyòng xiè!", vietnamese: "Đừng khách sáo!" }
        ]
      },
      {
        chinese: "对不起！",
        pinyin: "Duìbuqǐ!",
        vietnamese: "Xin lỗi nhé!",
        coachingTip: "Khi ai đó nói '对不起' (Xin lỗi), câu đáp tự nhiên nhất là '没关系' (Méi guānxi — Không sao đâu).",
        suggestedReplies: [
          { chinese: "没关系！", pinyin: "Méi guānxi!", vietnamese: "Không sao đâu!" },
          { chinese: "没关系，小语。", pinyin: "Méi guānxi, Xiǎoyǔ.", vietnamese: "Không sao đâu, Tiểu Ngữ." },
          { chinese: "没事，没关系！", pinyin: "Méishì, méi guānxi!", vietnamese: "Không có chuyện gì, không sao đâu!" }
        ]
      },
      {
        chinese: "很高兴认识你！",
        pinyin: "Hěn gāoxìng rènshi nǐ!",
        vietnamese: "Rất vui được làm quen với bạn!",
        coachingTip: "Trong '认识' (rènshi), âm tiết thứ hai đọc thanh nhẹ; hãy đáp lại thân thiện: '我也很高兴认识你！'.",
        suggestedReplies: [
          { chinese: "我也很高兴认识你！", pinyin: "Wǒ yě hěn gāoxìng rènshi nǐ!", vietnamese: "Mình cũng rất vui được làm quen với bạn!" },
          { chinese: "认识你我也很高兴！", pinyin: "Rènshi nǐ wǒ yě hěn gāoxìng!", vietnamese: "Quen biết bạn mình cũng rất vui!" },
          { chinese: "很高兴认识你，小语！", pinyin: "Hěn gāoxìng rènshi nǐ, Xiǎoyǔ!", vietnamese: "Rất vui được quen bạn, Tiểu Ngữ!" }
        ]
      },
      {
        chinese: "太棒了！你已经完成第二课全部对话啦，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Nǐ yǐjīng wánchéng dì-èr kè quánbù duìhuà la, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Bạn đã hoàn thành toàn bộ hội thoại Bài 2 rồi, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn đã nắm vững 4 câu giao tiếp cơ bản của Bài 2! Có thể trò chuyện thêm hoặc chuyển sang Bài 3 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" },
          { chinese: "我们明天见！", pinyin: "Wǒmen míngtiān jiàn!", vietnamese: "Hẹn gặp nhau ngày mai nhé!" }
        ]
      }
    ]
  },
  {
    id: "lesson_3",
    lessonId: 3,
    strictScript: true,
    title: "Bài 3: Tôi là người Việt Nam",
    titleCn: "我是越南人",
    situation: "Tiểu Ngữ gọi điện hỏi tên, quốc tịch, giáo viên tiếng Trung, công việc và ngoại ngữ bạn đang học.",
    keyWords: ["请问", "哪国人", "中文老师", "工作忙吗", "法文", "泰文"],
    openingMessage: {
      chinese: "请问，你叫什么名字？",
      pinyin: "Qǐngwèn, nǐ jiào shénme míngzi?",
      vietnamese: "Xin hỏi, bạn tên là gì?"
    },
    sampleReplies: [
      { chinese: "我叫李文。", pinyin: "Wǒ jiào Lǐ Wén.", vietnamese: "Tôi tên là Lý Văn." },
      { chinese: "我叫白家月。", pinyin: "Wǒ jiào Bái Jiāyuè.", vietnamese: "Tôi tên là Bạch Gia Nguyệt." },
      { chinese: "我叫小丽，你呢？", pinyin: "Wǒ jiào Xiǎolì, nǐ ne?", vietnamese: "Tôi tên là Tiểu Lệ, còn bạn thì sao?" }
    ],
    followUpTurns: [
      {
        chinese: "你是哪国人？",
        pinyin: "Nǐ shì nǎ guó rén?",
        vietnamese: "Bạn là người nước nào?",
        coachingTip: "Chú ý âm uốn lưỡi 'shì' và 'rén'; dùng mẫu câu '我是 + Tên nước + 人' để trả lời nhé!",
        suggestedReplies: [
          { chinese: "我是越南人。", pinyin: "Wǒ shì Yuènán rén.", vietnamese: "Tôi là người Việt Nam." },
          { chinese: "我是中国人。", pinyin: "Wǒ shì Zhōngguó rén.", vietnamese: "Tôi là người Trung Quốc." },
          { chinese: "我是越南人，你呢？", pinyin: "Wǒ shì Yuènán rén, nǐ ne?", vietnamese: "Tôi là người Việt Nam, còn bạn thì sao?" }
        ]
      },
      {
        chinese: "你的中文老师是哪国人？",
        pinyin: "Nǐ de Zhōngwén lǎoshī shì nǎ guó rén?",
        vietnamese: "Giáo viên tiếng Trung của bạn là người nước nào?",
        coachingTip: "Phát âm rõ '中文老师' (Zhōngwén lǎoshī) với âm uốn lưỡi 'zh' và 'sh' chuẩn giọng Bắc Kinh.",
        suggestedReplies: [
          { chinese: "我的中文老师是中国人。", pinyin: "Wǒ de Zhōngwén lǎoshī shì Zhōngguó rén.", vietnamese: "Giáo viên tiếng Trung của tôi là người Trung Quốc." },
          { chinese: "我的中文老师是越南人。", pinyin: "Wǒ de Zhōngwén lǎoshī shì Yuènán rén.", vietnamese: "Giáo viên tiếng Trung của tôi là người Việt Nam." },
          { chinese: "我的中文老师也是中国人。", pinyin: "Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.", vietnamese: "Giáo viên tiếng Trung của tôi cũng là người Trung Quốc." }
        ]
      },
      {
        chinese: "你工作忙吗？",
        pinyin: "Nǐ gōngzuò máng ma?",
        vietnamese: "Công việc của bạn có bận không?",
        coachingTip: "Câu hỏi có '吗' ở cuối đọc nhẹ; trả lời dùng '很忙' (rất bận), '不太忙' (không bận lắm) hoặc '不忙' (không bận).",
        suggestedReplies: [
          { chinese: "我工作很忙。", pinyin: "Wǒ gōngzuò hěn máng.", vietnamese: "Công việc của tôi rất bận." },
          { chinese: "我工作不太忙。", pinyin: "Wǒ gōngzuò bú tài máng.", vietnamese: "Công việc của tôi không bận lắm." },
          { chinese: "我工作不忙。", pinyin: "Wǒ gōngzuò bù máng.", vietnamese: "Công việc của tôi không bận." }
        ]
      },
      {
        chinese: "你学法文吗？",
        pinyin: "Nǐ xué Fǎwén ma?",
        vietnamese: "Bạn có học tiếng Pháp không?",
        coachingTip: "Chữ '学' (xué) tròn môi chúm nhẹ; phủ định động từ '学' dùng '不学' (bù xué).",
        suggestedReplies: [
          { chinese: "我不学法文，我学中文。", pinyin: "Wǒ bù xué Fǎwén, wǒ xué Zhōngwén.", vietnamese: "Tôi không học tiếng Pháp, tôi học tiếng Trung." },
          { chinese: "是的，我学法文。", pinyin: "Shì de, wǒ xué Fǎwén.", vietnamese: "Đúng vậy, tôi có học tiếng Pháp." },
          { chinese: "我不学法文，我学英文。", pinyin: "Wǒ bù xué Fǎwén, wǒ xué Yīngwén.", vietnamese: "Tôi không học tiếng Pháp, tôi học tiếng Anh." }
        ]
      },
      {
        chinese: "谁学泰文？",
        pinyin: "Shéi xué Tàiwén?",
        vietnamese: "Ai học tiếng Thái?",
        coachingTip: "Khi trả lời câu hỏi có '谁' (shéi — ai), chỉ cần thay tên người vào đúng vị trí chữ '谁' là chuẩn ngữ pháp!",
        suggestedReplies: [
          { chinese: "我的朋友学泰文。", pinyin: "Wǒ de péngyou xué Tàiwén.", vietnamese: "Bạn của tôi học tiếng Thái." },
          { chinese: "陈天中学泰文。", pinyin: "Chén Tiānzhōng xué Tàiwén.", vietnamese: "Trần Thiên Trung học tiếng Thái." },
          { chinese: "我朋友学泰文，我学中文。", pinyin: "Wǒ péngyou xué Tàiwén, wǒ xué Zhōngwén.", vietnamese: "Bạn tôi học tiếng Thái, tôi học tiếng Trung." }
        ]
      },
      {
        chinese: "太棒了！你把第三课的六个问题都答得很好，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Nǐ bǎ dì-sān kè de liù gè wèntí dōu dá de hěn hǎo, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Bạn đã trả lời rất tốt cả 6 câu hỏi Bài 3, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn đã hoàn thành toàn bộ 6 câu hỏi của Bài 3! Bạn có thể nói chuyện tiếp hoặc chuyển sang Bài 4 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "我很喜欢学中文！", pinyin: "Wǒ hěn xǐhuan xué Zhōngwén!", vietnamese: "Tôi rất thích học tiếng Trung!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_4",
    lessonId: 4,
    strictScript: true,
    title: "Bài 4: Tôi có hai đứa con",
    titleCn: "我有两个孩子",
    situation: "Tiểu Ngữ hỏi thăm công việc, số thành viên trong gia đình và tuổi tác của các thành viên.",
    keyWords: ["忙吗", "几口人", "妹妹", "几岁", "多大", "儿子"],
    openingMessage: {
      chinese: "你忙吗？",
      pinyin: "Nǐ máng ma?",
      vietnamese: "Bạn có bận không?"
    },
    sampleReplies: [
      { chinese: "我很忙。", pinyin: "Wǒ hěn máng.", vietnamese: "Tôi rất bận." },
      { chinese: "我不太忙。", pinyin: "Wǒ bú tài máng.", vietnamese: "Tôi không bận lắm." },
      { chinese: "我不忙，你呢？", pinyin: "Wǒ bù máng, nǐ ne?", vietnamese: "Tôi không bận, còn bạn thì sao?" }
    ],
    followUpTurns: [
      {
        chinese: "你家有几口人？",
        pinyin: "Nǐ jiā yǒu jǐ kǒu rén?",
        vietnamese: "Nhà bạn có mấy người?",
        coachingTip: "Hỏi số thành viên trong gia đình dùng lượng từ '口' (kǒu): '我家有四口人…'.",
        suggestedReplies: [
          { chinese: "我家有四口人，爸爸、妈妈、妹妹和我。", pinyin: "Wǒ jiā yǒu sì kǒu rén, bàba, māma, mèimei hé wǒ.", vietnamese: "Nhà tôi có 4 người: bố, mẹ, em gái và tôi." },
          { chinese: "我家有三口人，爸爸、妈妈和我。", pinyin: "Wǒ jiā yǒu sān kǒu rén, bàba, māma hé wǒ.", vietnamese: "Nhà tôi có 3 người: bố, mẹ và tôi." },
          { chinese: "我家有五口人。", pinyin: "Wǒ jiā yǒu wǔ kǒu rén.", vietnamese: "Nhà tôi có 5 người." }
        ]
      },
      {
        chinese: "你妹妹今年几岁？",
        pinyin: "Nǐ mèimei jīnnián jǐ suì?",
        vietnamese: "Em gái bạn năm nay mấy tuổi?",
        coachingTip: "'几岁' (jǐ suì) thường dùng để hỏi tuổi các em nhỏ (dưới 10 tuổi); chú ý đọc rõ '今年' (jīnnián).",
        suggestedReplies: [
          { chinese: "我妹妹今年五岁。", pinyin: "Wǒ mèimei jīnnián wǔ suì.", vietnamese: "Em gái tôi năm nay 5 tuổi." },
          { chinese: "我妹妹今年八岁。", pinyin: "Wǒ mèimei jīnnián bā suì.", vietnamese: "Em gái tôi năm nay 8 tuổi." },
          { chinese: "我没有妹妹，我有两个哥哥。", pinyin: "Wǒ méiyǒu mèimei, wǒ yǒu liǎng gè gēge.", vietnamese: "Tôi không có em gái, tôi có hai anh trai." }
        ]
      },
      {
        chinese: "你今年多大？",
        pinyin: "Nǐ jīnnián duō dà?",
        vietnamese: "Năm nay bạn bao nhiêu tuổi?",
        coachingTip: "'多大' (duō dà) dùng để hỏi tuổi người lớn hơn 10 tuổi hoặc bạn đồng trang lứa.",
        suggestedReplies: [
          { chinese: "我今年二十岁。", pinyin: "Wǒ jīnnián èrshí suì.", vietnamese: "Năm nay tôi 20 tuổi." },
          { chinese: "我今年二十五岁。", pinyin: "Wǒ jīnnián èrshíwǔ suì.", vietnamese: "Năm nay tôi 25 tuổi." },
          { chinese: "我今年十二岁。", pinyin: "Wǒ jīnnián shí'èr suì.", vietnamese: "Năm nay tôi 12 tuổi." }
        ]
      },
      {
        chinese: "这是您儿子吗？",
        pinyin: "Zhè shì nín érzi ma?",
        vietnamese: "Đây là con trai của anh/chị phải không?",
        coachingTip: "'您' (nín) là cách xưng hô lịch sự; '儿子' (érzi) nhớ uốn lưỡi ở chữ 'ér' và đọc nhẹ chữ 'zi'.",
        suggestedReplies: [
          { chinese: "是的，我有两个孩子，一个儿子，一个女儿。", pinyin: "Shì de, wǒ yǒu liǎng gè háizi, yí gè érzi, yí gè nǚ'ér.", vietnamese: "Đúng vậy, tôi có hai đứa con, một con trai, một con gái." },
          { chinese: "是的，这是我儿子，他今年五岁。", pinyin: "Shì de, zhè shì wǒ érzi, tā jīnnián wǔ suì.", vietnamese: "Đúng vậy, đây là con trai tôi, năm nay cháu 5 tuổi." },
          { chinese: "不是，这是我弟弟。", pinyin: "Bú shì, zhè shì wǒ dìdi.", vietnamese: "Không phải, đây là em trai tôi." }
        ]
      },
      {
        chinese: "太棒了！你已经完成了第四课的五个问答，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Nǐ yǐjīng wánchéng le dì-sì kè de wǔ gè wèndá, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Bạn đã hoàn thành trọn vẹn 5 câu hỏi đáp Bài 4 rồi, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Rất xuất sắc! Nhớ dùng '两' trước lượng từ (两个孩子) và '没有' khi phủ định '有' nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "祝你天天开心！", pinyin: "Zhù nǐ tiāntiān kāixīn!", vietnamese: "Chúc bạn mỗi ngày đều vui vẻ!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_5",
    lessonId: 5,
    strictScript: true,
    title: "Bài 5: Hôm nay là ngày bao nhiêu?",
    titleCn: "今天几月几号？",
    situation: "Luyện phản xạ hỏi đáp ngày tháng, thứ trong tuần, kỹ năng nấu ăn và công việc mới cùng Tiểu Ngữ.",
    keyWords: ["几月几号", "星期几", "会做饭", "做什么", "下班", "新工作"],
    openingMessage: {
      chinese: "请问，今天几月几号？",
      pinyin: "Qǐngwèn, jīntiān jǐ yuè jǐ hào?",
      vietnamese: "Xin hỏi, hôm nay ngày mấy tháng mấy?"
    },
    sampleReplies: [
      { chinese: "今天十月十五号。", pinyin: "Jīntiān shí yuè shíwǔ hào.", vietnamese: "Hôm nay là ngày 15 tháng 10." },
      { chinese: "今天五月一号。", pinyin: "Jīntiān wǔ yuè yī hào.", vietnamese: "Hôm nay là ngày 1 tháng 5." },
      { chinese: "今天九月十号。", pinyin: "Jīntiān jiǔ yuè shí hào.", vietnamese: "Hôm nay là ngày 10 tháng 9." }
    ],
    followUpTurns: [
      {
        chinese: "今天星期几？",
        pinyin: "Jīntiān xīngqī jǐ?",
        vietnamese: "Hôm nay là thứ mấy?",
        coachingTip: "Trong tiếng Trung nói thứ bằng '星期 + số' (星期一 là thứ Hai... đến 星期六 là thứ Bảy, còn Chủ nhật là 星期日 / 星期天).",
        suggestedReplies: [
          { chinese: "今天星期三。", pinyin: "Jīntiān xīngqī sān.", vietnamese: "Hôm nay là thứ Tư." },
          { chinese: "今天星期一。", pinyin: "Jīntiān xīngqī yī.", vietnamese: "Hôm nay là thứ Hai." },
          { chinese: "今天星期六。", pinyin: "Jīntiān xīngqī liù.", vietnamese: "Hôm nay là thứ Bảy." }
        ]
      },
      {
        chinese: "明天几月几号，星期几？",
        pinyin: "Míngtiān jǐ yuè jǐ hào, xīngqī jǐ?",
        vietnamese: "Ngày mai ngày mấy tháng mấy, thứ mấy?",
        coachingTip: "Nhớ trật tự thời gian từ lớn đến nhỏ: 明天 + …月 + …号 + 星期… nhé!",
        suggestedReplies: [
          { chinese: "明天十月十六号，星期四。", pinyin: "Míngtiān shí yuè shíliù hào, xīngqī sì.", vietnamese: "Ngày mai ngày 16 tháng 10, thứ Năm." },
          { chinese: "明天五月二号，星期二。", pinyin: "Míngtiān wǔ yuè èr hào, xīngqī èr.", vietnamese: "Ngày mai ngày 2 tháng 5, thứ Ba." },
          { chinese: "明天九月十一号，星期天。", pinyin: "Míngtiān jiǔ yuè shíyī hào, xīngqī tiān.", vietnamese: "Ngày mai ngày 11 tháng 9, Chủ nhật." }
        ]
      },
      {
        chinese: "你会做饭吗？",
        pinyin: "Nǐ huì zuòfàn ma?",
        vietnamese: "Bạn có biết nấu cơm không?",
        coachingTip: "'会' (huì) diễn tả kỹ năng đã học được; trả lời dùng '我会做饭' (Tôi biết nấu) hoặc '我不会做饭' (Tôi không biết nấu).",
        suggestedReplies: [
          { chinese: "我会做饭。", pinyin: "Wǒ huì zuòfàn.", vietnamese: "Tôi biết nấu cơm." },
          { chinese: "我会做一点儿饭。", pinyin: "Wǒ huì zuò yìdiǎnr fàn.", vietnamese: "Tôi biết nấu một chút." },
          { chinese: "我不会做饭。", pinyin: "Wǒ bú huì zuòfàn.", vietnamese: "Tôi không biết nấu cơm." }
        ]
      },
      {
        chinese: "你会做什么？",
        pinyin: "Nǐ huì zuò shénme?",
        vietnamese: "Bạn biết làm (hoặc nấu) gì?",
        coachingTip: "Thay '什么' bằng tên món ăn hoặc việc bạn biết làm, ví dụ: '我会做越南菜' hoặc '我会做中国菜'.",
        suggestedReplies: [
          { chinese: "我会做越南菜。", pinyin: "Wǒ huì zuò Yuènán cài.", vietnamese: "Tôi biết nấu món Việt Nam." },
          { chinese: "我会做中国菜。", pinyin: "Wǒ huì zuò Zhōngguó cài.", vietnamese: "Tôi biết nấu món Trung Quốc." },
          { chinese: "我会做面条和包子。", pinyin: "Wǒ huì zuò miàntiáo hé bāozi.", vietnamese: "Tôi biết làm mì và bánh bao." }
        ]
      },
      {
        chinese: "你下班吗？",
        pinyin: "Nǐ xiàbān ma?",
        vietnamese: "Bạn tan làm không / sắp tan làm chưa?",
        coachingTip: "'下班' (xiàbān) nghĩa là tan làm, trái nghĩa với '上班' (shàngbān — đi làm).",
        suggestedReplies: [
          { chinese: "我现在下班。", pinyin: "Wǒ xiànzài xiàbān.", vietnamese: "Bây giờ tôi tan làm." },
          { chinese: "我五点下班。", pinyin: "Wǒ wǔ diǎn xiàbān.", vietnamese: "Tôi 5 giờ tan làm." },
          { chinese: "我今天不上班。", pinyin: "Wǒ jīntiān bú shàngbān.", vietnamese: "Hôm nay tôi không đi làm." }
        ]
      },
      {
        chinese: "你喜欢你的新工作吗？",
        pinyin: "Nǐ xǐhuan nǐ de xīn gōngzuò ma?",
        vietnamese: "Bạn có thích công việc mới của bạn không?",
        coachingTip: "Trong '喜欢' (xǐhuan), chữ thứ hai đọc thanh nhẹ; trả lời thật tự nhiên bằng '我很喜欢我的新工作！'.",
        suggestedReplies: [
          { chinese: "我很喜欢我的新工作。", pinyin: "Wǒ hěn xǐhuan wǒ de xīn gōngzuò.", vietnamese: "Tôi rất thích công việc mới của tôi." },
          { chinese: "非常喜欢，我的同事都很好。", pinyin: "Fēicháng xǐhuan, wǒ de tóngshì dōu hěn hǎo.", vietnamese: "Vô cùng thích, đồng nghiệp của tôi đều rất tốt." },
          { chinese: "我不太喜欢，有点儿忙。", pinyin: "Wǒ bú tài xǐhuan, yǒudiǎnr máng.", vietnamese: "Tôi không thích lắm, hơi bận một chút." }
        ]
      },
      {
        chinese: "太棒了！你已经顺利完成第五课的七个口语问答，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Nǐ yǐjīng shùnlì wánchéng dì-wǔ kè de qī gè kǒuyǔ wèndá, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Bạn đã hoàn thành trọn vẹn 7 câu hỏi phản xạ Bài 5 rồi, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn phản xạ ngày tháng và kỹ năng rất tự nhiên! Có thể trò chuyện thêm hoặc chuyển sang Bài 6 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "明天见，小语！", pinyin: "Míngtiān jiàn, Xiǎoyǔ!", vietnamese: "Hẹn gặp ngày mai nhé Tiểu Ngữ!" },
          { chinese: "再见！", pinyin: "Zàijiàn!", vietnamese: "Tạm biệt!" }
        ]
      }
    ]
  },
  {
    id: "lesson_6",
    lessonId: 6,
    strictScript: true,
    title: "Bài 6: Số điện thoại của bạn là bao nhiêu?",
    titleCn: "你的手机号是多少？",
    situation: "Luyện phản xạ hỏi số điện thoại, nơi định đi, phương tiện di chuyển, mua sắm và sở thích ăn uống.",
    keyWords: ["手机号", "去哪儿", "怎么去", "想买", "吃饭", "喜欢吃"],
    openingMessage: {
      chinese: "你的手机号是多少？",
      pinyin: "Nǐ de shǒujīhào shì duōshao?",
      vietnamese: "Số điện thoại của bạn là bao nhiêu?"
    },
    sampleReplies: [
      { chinese: "我的手机号是 0932463321。", pinyin: "Wǒ de shǒujīhào shì líng jiǔ sān èr sì liù sān sān èr yāo.", vietnamese: "Số điện thoại của tôi là 0932463321." },
      { chinese: "我的手机号是 0932581127。", pinyin: "Wǒ de shǒujīhào shì líng jiǔ sān èr wǔ bā yāo yāo èr qī.", vietnamese: "Số điện thoại của tôi là 0932581127." },
      { chinese: "我的手机号是 0912345678。", pinyin: "Wǒ de shǒujīhào shì líng jiǔ yāo èr sān sì wǔ liù qī bā.", vietnamese: "Số điện thoại của tôi là 0912345678." }
    ],
    followUpTurns: [
      {
        chinese: "明天你去哪儿？",
        pinyin: "Míngtiān nǐ qù nǎr?",
        vietnamese: "Ngày mai bạn đi đâu?",
        coachingTip: "Chữ '哪儿' (nǎr — ở đâu) có âm uốn lưỡi 'r' ở cuối; trả lời: '明天我去 / 想去 + Địa điểm'.",
        suggestedReplies: [
          { chinese: "明天我去超市。", pinyin: "Míngtiān wǒ qù chāoshì.", vietnamese: "Ngày mai tôi đi siêu thị." },
          { chinese: "明天我想去学校。", pinyin: "Míngtiān wǒ xiǎng qù xuéxiào.", vietnamese: "Ngày mai tôi muốn đến trường." },
          { chinese: "明天我去公司工作。", pinyin: "Míngtiān wǒ qù gōngsī gōngzuò.", vietnamese: "Ngày mai tôi đến công ty làm việc." }
        ]
      },
      {
        chinese: "你怎么去？",
        pinyin: "Nǐ zěnme qù?",
        vietnamese: "Bạn đi bằng cách nào (phương tiện gì)?",
        coachingTip: "'怎么 + Động từ' hỏi cách thức/phương tiện; trả lời có thể dùng '坐公交车去', '坐地铁去', '坐出租车去' hoặc '走去' (đi bộ).",
        suggestedReplies: [
          { chinese: "我坐公交车去。", pinyin: "Wǒ zuò gōngjiāochē qù.", vietnamese: "Tôi đi bằng xe buýt." },
          { chinese: "我坐出租车去。", pinyin: "Wǒ zuò chūzūchē qù.", vietnamese: "Tôi đi bằng taxi." },
          { chinese: "我走路去，很近。", pinyin: "Wǒ zǒulù qù, hěn jìn.", vietnamese: "Tôi đi bộ, rất gần." }
        ]
      },
      {
        chinese: "你想买什么？",
        pinyin: "Nǐ xiǎng mǎi shénme?",
        vietnamese: "Bạn muốn mua gì?",
        coachingTip: "Phân biệt thanh điệu: '想' (xiǎng) và '买' (mǎi) là hai thanh 3 liền nhau nên đọc biến điệu thành 'xiáng mǎi' nhé!",
        suggestedReplies: [
          { chinese: "我想买一些牛奶。", pinyin: "Wǒ xiǎng mǎi yìxiē niúnǎi.", vietnamese: "Tôi muốn mua một ít sữa." },
          { chinese: "我想买苹果和面包。", pinyin: "Wǒ xiǎng mǎi píngguǒ hé miànbāo.", vietnamese: "Tôi muốn mua táo và bánh mì." },
          { chinese: "我想买一些水果。", pinyin: "Wǒ xiǎng mǎi yìxiē shuǐguǒ.", vietnamese: "Tôi muốn mua một ít hoa quả." }
        ]
      },
      {
        chinese: "星期天你去哪儿吃饭？",
        pinyin: "Xīngqītiān nǐ qù nǎr chīfàn?",
        vietnamese: "Chủ nhật bạn đi đâu ăn cơm?",
        coachingTip: "Mẫu câu liên động rất phổ biến: 去 + Địa điểm + Làm gì (ví dụ: 去西安饭店吃饭).",
        suggestedReplies: [
          { chinese: "星期天我去西安饭店吃饭。", pinyin: "Xīngqītiān wǒ qù Xī'ān fàndiàn chīfàn.", vietnamese: "Chủ nhật tôi đến nhà hàng Tây An ăn cơm." },
          { chinese: "我在家吃饭。", pinyin: "Wǒ zài jiā chīfàn.", vietnamese: "Tôi ăn cơm ở nhà." },
          { chinese: "我和朋友去中国饭店吃饭。", pinyin: "Wǒ hé péngyou qù Zhōngguó fàndiàn chīfàn.", vietnamese: "Tôi cùng bạn đi nhà hàng Trung Quốc ăn cơm." }
        ]
      },
      {
        chinese: "你喜欢吃什么？",
        pinyin: "Nǐ xǐhuan chī shénme?",
        vietnamese: "Bạn thích ăn gì?",
        coachingTip: "Đọc uốn lưỡi rõ chữ '吃' (chī — ăn) và trả lời bằng '我喜欢吃 + Tên món ăn'.",
        suggestedReplies: [
          { chinese: "我喜欢吃包子。", pinyin: "Wǒ xǐhuan chī bāozi.", vietnamese: "Tôi thích ăn bánh bao." },
          { chinese: "我喜欢吃饺子和面条。", pinyin: "Wǒ xǐhuan chī jiǎozi hé miàntiáo.", vietnamese: "Tôi thích ăn sủi cảo và mì." },
          { chinese: "我喜欢吃水果和米饭。", pinyin: "Wǒ xǐhuan chī shuǐguǒ hé mǐfàn.", vietnamese: "Tôi thích ăn hoa quả và cơm." }
        ]
      },
      {
        chinese: "你不喜欢吃什么？",
        pinyin: "Nǐ bù xǐhuan chī shénme?",
        vietnamese: "Bạn không thích ăn gì?",
        coachingTip: "Phủ định của '喜欢' là '不喜欢' (bù xǐhuan); bạn có thể kể tên món mình ít ăn hoặc nói '我都喜欢吃' (món nào tôi cũng thích).",
        suggestedReplies: [
          { chinese: "我不喜欢吃面包。", pinyin: "Wǒ bù xǐhuan chī miànbāo.", vietnamese: "Tôi không thích ăn bánh mì." },
          { chinese: "我不喜欢吃辣的菜。", pinyin: "Wǒ bù xǐhuan chī là de cài.", vietnamese: "Tôi không thích ăn đồ cay." },
          { chinese: "我都喜欢吃，很好吃！", pinyin: "Wǒ dōu xǐhuan chī, hěn hǎochī!", vietnamese: "Món nào tôi cũng thích ăn, rất ngon!" }
        ]
      },
      {
        chinese: "太棒了！第六课的七个问题你都回答得非常自然，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Dì-liù kè de qī gè wèntí nǐ dōu huídá de fēicháng zìrán, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Cả 7 câu hỏi Bài 6 bạn đều trả lời vô cùng tự nhiên, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn đã hoàn thành trọn vẹn Bài 6! Có thể trò chuyện thêm hoặc chuyển sang Bài 7 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "星期天一起吃饭吧！", pinyin: "Xīngqītiān yìqǐ chīfàn ba!", vietnamese: "Chủ nhật cùng ăn cơm nhé!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_7",
    lessonId: 7,
    strictScript: true,
    title: "Bài 7: Bây giờ mấy giờ?",
    titleCn: "现在几点？",
    situation: "Luyện phản xạ hỏi ngày tháng, giờ giấc, lịch học, rủ đi siêu thị, xem phim và hỏi giờ tan làm.",
    keyWords: ["几月几号", "现在几点", "有课", "超市", "电影院", "几点下班"],
    openingMessage: {
      chinese: "今天几月几号？",
      pinyin: "Jīntiān jǐ yuè jǐ hào?",
      vietnamese: "Hôm nay ngày mấy tháng mấy?"
    },
    sampleReplies: [
      { chinese: "今天十月二十号。", pinyin: "Jīntiān shí yuè èrshí hào.", vietnamese: "Hôm nay là ngày 20 tháng 10." },
      { chinese: "今天九月八号。", pinyin: "Jīntiān jiǔ yuè bā hào.", vietnamese: "Hôm nay là ngày 8 tháng 9." },
      { chinese: "今天五月十五号。", pinyin: "Jīntiān wǔ yuè shíwǔ hào.", vietnamese: "Hôm nay là ngày 15 tháng 5." }
    ],
    followUpTurns: [
      {
        chinese: "现在几点？",
        pinyin: "Xiànzài jǐ diǎn?",
        vietnamese: "Bây giờ mấy giờ?",
        coachingTip: "Nói 2 giờ luôn dùng '两点' (liǎng diǎn), không dùng '二点'; 30 phút nói gọn là '半' (bàn), ví dụ '八点半'.",
        suggestedReplies: [
          { chinese: "现在八点半。", pinyin: "Xiànzài bā diǎn bàn.", vietnamese: "Bây giờ là 8 giờ rưỡi." },
          { chinese: "现在十点十分。", pinyin: "Xiànzài shí diǎn shí fēn.", vietnamese: "Bây giờ là 10 giờ 10 phút." },
          { chinese: "现在下午两点。", pinyin: "Xiànzài xiàwǔ liǎng diǎn.", vietnamese: "Bây giờ là 2 giờ chiều." }
        ]
      },
      {
        chinese: "今天你有课吗？",
        pinyin: "Jīntiān nǐ yǒu kè ma?",
        vietnamese: "Hôm nay bạn có tiết học không?",
        coachingTip: "Phủ định của '有课' (có tiết học) là '没有课' hoặc nói gọn '没课' nhé!",
        suggestedReplies: [
          { chinese: "今天我有中文课。", pinyin: "Jīntiān wǒ yǒu Zhōngwén kè.", vietnamese: "Hôm nay tôi có tiết tiếng Trung." },
          { chinese: "今天上午有课，下午没课。", pinyin: "Jīntiān shàngwǔ yǒu kè, xiàwǔ méi kè.", vietnamese: "Sáng nay có tiết, chiều nay không có tiết." },
          { chinese: "今天我没有课。", pinyin: "Jīntiān wǒ méiyǒu kè.", vietnamese: "Hôm nay tôi không có tiết học." }
        ]
      },
      {
        chinese: "下午我想去超市，你去吗？",
        pinyin: "Xiàwǔ wǒ xiǎng qù chāoshì, nǐ qù ma?",
        vietnamese: "Chiều nay mình muốn đi siêu thị, bạn có đi không?",
        coachingTip: "Khi đồng ý đi cùng, bạn có thể đáp thật thân thiện: '好啊，我也去！' hoặc '我去，我们几点去？'.",
        suggestedReplies: [
          { chinese: "好啊，我也去！", pinyin: "Hǎo a, wǒ yě qù!", vietnamese: "Được nha, mình cũng đi!" },
          { chinese: "我去，我们下午四点去吧。", pinyin: "Wǒ qù, wǒmen xiàwǔ sì diǎn qù ba.", vietnamese: "Mình đi, 4 giờ chiều chúng ta đi nhé." },
          { chinese: "下午我有课，我不去。", pinyin: "Xiàwǔ wǒ yǒu kè, wǒ bú qù.", vietnamese: "Chiều nay mình có tiết, mình không đi được." }
        ]
      },
      {
        chinese: "明天我们去电影院吧？",
        pinyin: "Míngtiān wǒmen qù diànyǐngyuàn ba?",
        vietnamese: "Ngày mai chúng ta đi rạp chiếu phim nhé?",
        coachingTip: "Chữ '吧' (ba) ở cuối câu mang sắc thái rủ rê, đề nghị nhẹ nhàng; đáp lại bằng '好啊！' hoặc '太好了！'.",
        suggestedReplies: [
          { chinese: "好啊！明天我们去电影院看电影吧！", pinyin: "Hǎo a! Míngtiān wǒmen qù diànyǐngyuàn kàn diànyǐng ba!", vietnamese: "Được nha! Ngày mai chúng ta đi rạp xem phim đi!" },
          { chinese: "太好了，我们几点见？", pinyin: "Tài hǎo le, wǒmen jǐ diǎn jiàn?", vietnamese: "Tuyệt quá, chúng ta gặp nhau lúc mấy giờ?" },
          { chinese: "对不起，明天我工作很忙。", pinyin: "Duìbuqǐ, míngtiān wǒ gōngzuò hěn máng.", vietnamese: "Xin lỗi nhé, ngày mai công việc của mình rất bận." }
        ]
      },
      {
        chinese: "现在你在哪儿？",
        pinyin: "Xiànzài nǐ zài nǎr?",
        vietnamese: "Bây giờ bạn đang ở đâu?",
        coachingTip: "Mẫu câu vị trí: Chủ ngữ + 在 + Địa điểm (ví dụ: 我在学校 / 我在家 / 我在公司).",
        suggestedReplies: [
          { chinese: "我现在在家。", pinyin: "Wǒ xiànzài zài jiā.", vietnamese: "Bây giờ tôi đang ở nhà." },
          { chinese: "我现在在学校学习。", pinyin: "Wǒ xiànzài zài xuéxiào xuéxí.", vietnamese: "Bây giờ tôi đang học ở trường." },
          { chinese: "我现在在公司工作。", pinyin: "Wǒ xiànzài zài gōngsī gōngzuò.", vietnamese: "Bây giờ tôi đang làm việc ở công ty." }
        ]
      },
      {
        chinese: "你几点下班？",
        pinyin: "Nǐ jǐ diǎn xiàbān?",
        vietnamese: "Mấy giờ bạn tan làm?",
        coachingTip: "Thời gian luôn đặt TRƯỚC động từ trong tiếng Trung: 我 + 五点半 + 下班 (Tôi tan làm lúc 5 giờ rưỡi).",
        suggestedReplies: [
          { chinese: "我下午五点下班。", pinyin: "Wǒ xiàwǔ wǔ diǎn xiàbān.", vietnamese: "Tôi tan làm lúc 5 giờ chiều." },
          { chinese: "我五点半下班。", pinyin: "Wǒ wǔ diǎn bàn xiàbān.", vietnamese: "Tôi tan làm lúc 5 giờ rưỡi." },
          { chinese: "我六点下班，下班后我们一起吃饭吧。", pinyin: "Wǒ liù diǎn xiàbān, xiàbān hòu wǒmen yìqǐ chīfàn ba.", vietnamese: "Tôi 6 giờ tan làm, tan làm rồi chúng ta cùng ăn cơm nhé." }
        ]
      },
      {
        chinese: "太棒了！你已经完成了第七课的全部七个问答，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Nǐ yǐjīng wánchéng le dì-qī kè de quánbù qī gè wèndá, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Bạn đã hoàn thành trọn vẹn cả 7 câu hỏi đáp Bài 7 rồi, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn nắm rất chắc cách hỏi và nói giờ giấc! Có thể trò chuyện thêm hoặc chuyển sang Bài 8 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "明天电影院见！", pinyin: "Míngtiān diànyǐngyuàn jiàn!", vietnamese: "Hẹn gặp ngày mai ở rạp chiếu phim nhé!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_8",
    lessonId: 8,
    strictScript: true,
    title: "Bài 8: Bố tôi làm việc tại bệnh viện",
    titleCn: "我爸爸在医院工作",
    situation: "Luyện phản xạ hỏi vị trí đồ vật, hẹn gặp mặt, hỏi giờ đến, ăn cơm và nơi làm việc cùng Tiểu Ngữ.",
    keyWords: ["房间外", "手机在哪儿", "见面", "三点前", "吃饭了没", "在哪儿工作"],
    openingMessage: {
      chinese: "房间外有什么？",
      pinyin: "Fángjiān wài yǒu shénme?",
      vietnamese: "Bên ngoài phòng có cái gì?"
    },
    sampleReplies: [
      { chinese: "房间外有一只小猫。", pinyin: "Fángjiān wài yǒu yì zhī xiǎomāo.", vietnamese: "Bên ngoài phòng có một chú mèo nhỏ." },
      { chinese: "房间外有一把椅子和一张桌子。", pinyin: "Fángjiān wài yǒu yì bǎ yǐzi hé yì zhāng zhuōzi.", vietnamese: "Bên ngoài phòng có một cái ghế và một cái bàn." },
      { chinese: "房间外有很多树。", pinyin: "Fángjiān wài yǒu hěn duō shù.", vietnamese: "Bên ngoài phòng có rất nhiều cây." }
    ],
    followUpTurns: [
      {
        chinese: "现在你的手机在哪儿？",
        pinyin: "Xiànzài nǐ de shǒujī zài nǎr?",
        vietnamese: "Bây giờ điện thoại của bạn đang ở đâu?",
        coachingTip: "Dùng mẫu câu vị trí: 我的手机在 + Địa điểm + Phương vị từ (上 / 里 / 旁边), ví dụ: '在桌子上' hoặc '在包里'.",
        suggestedReplies: [
          { chinese: "我的手机在桌子上。", pinyin: "Wǒ de shǒujī zài zhuōzi shang.", vietnamese: "Điện thoại của tôi đang ở trên bàn." },
          { chinese: "我的手机在我的包里。", pinyin: "Wǒ de shǒujī zài wǒ de bāo lǐ.", vietnamese: "Điện thoại của tôi đang ở trong túi của tôi." },
          { chinese: "我的手机在我手里呢。", pinyin: "Wǒ de shǒujī zài wǒ shǒu lǐ ne.", vietnamese: "Điện thoại của tôi đang ở trong tay tôi nè." }
        ]
      },
      {
        chinese: "明天我们见面吧？",
        pinyin: "Míngtiān wǒmen jiànmiàn ba?",
        vietnamese: "Ngày mai chúng ta gặp mặt nhé?",
        coachingTip: "'见面' (jiànmiàn) là gặp mặt; khi đồng ý bạn đáp nhẹ nhàng bằng '好啊，明天见！' hoặc '没问题！'.",
        suggestedReplies: [
          { chinese: "好啊，明天我们见面吧！", pinyin: "Hǎo a, míngtiān wǒmen jiànmiàn ba!", vietnamese: "Được nha, ngày mai chúng ta gặp mặt nhé!" },
          { chinese: "太好了，我也很想见你。", pinyin: "Tài hǎo le, wǒ yě hěn xiǎng jiàn nǐ.", vietnamese: "Tuyệt quá, mình cũng rất muốn gặp bạn." },
          { chinese: "明天我有点儿忙，后天见面吧。", pinyin: "Míngtiān wǒ yǒudiǎnr máng, hòutiān jiànmiàn ba.", vietnamese: "Ngày mai mình hơi bận, ngày kia gặp mặt nhé." }
        ]
      },
      {
        chinese: "在哪儿见？",
        pinyin: "Zài nǎr jiàn?",
        vietnamese: "Gặp ở đâu?",
        coachingTip: "Trong tiếng Trung, địa điểm đứng TRƯỚC động từ: '在 + Địa điểm + 见' (ví dụ: 在学校见 / 在咖啡店见).",
        suggestedReplies: [
          { chinese: "我们在学校前边见吧。", pinyin: "Wǒmen zài xuéxiào qiánbian jiàn ba.", vietnamese: "Chúng ta gặp nhau ở phía trước trường nhé." },
          { chinese: "我们在咖啡店见。", pinyin: "Wǒmen zài kāfēidiàn jiàn.", vietnamese: "Chúng ta gặp nhau ở quán cà phê." },
          { chinese: "我们在电影院外边见吧。", pinyin: "Wǒmen zài diànyǐngyuàn wàibian jiàn ba.", vietnamese: "Chúng ta gặp nhau ở bên ngoài rạp chiếu phim nhé." }
        ]
      },
      {
        chinese: "你下午三点前能到吗？",
        pinyin: "Nǐ xiàwǔ sān diǎn qián néng dào ma?",
        vietnamese: "Bạn có thể đến trước 3 giờ chiều không?",
        coachingTip: "'三点前' là trước 3 giờ; '能到' là có thể đến, phủ định là '不能到' (không thể đến).",
        suggestedReplies: [
          { chinese: "能到，我两点半就到。", pinyin: "Néng dào, wǒ liǎng diǎn bàn jiù dào.", vietnamese: "Đến được, 2 giờ rưỡi mình đã đến rồi." },
          { chinese: "我下午三点前能到。", pinyin: "Wǒ xiàwǔ sān diǎn qián néng dào.", vietnamese: "Trước 3 giờ chiều mình có thể đến." },
          { chinese: "对不起，三点前不能到，我三点半到吧。", pinyin: "Duìbuqǐ, sān diǎn qián bù néng dào, wǒ sān diǎn bàn dào ba.", vietnamese: "Xin lỗi nhé, trước 3 giờ chưa đến kịp, 3 giờ rưỡi mình đến nha." }
        ]
      },
      {
        chinese: "你吃饭了没？",
        pinyin: "Nǐ chīfàn le méi?",
        vietnamese: "Bạn đã ăn cơm chưa?",
        coachingTip: "Đây là câu hỏi thân mật trong khẩu ngữ; trả lời '我吃了' (tôi ăn rồi) hoặc '我还没吃' (tôi vẫn chưa ăn).",
        suggestedReplies: [
          { chinese: "我吃了，谢谢你！", pinyin: "Wǒ chī le, xièxie nǐ!", vietnamese: "Mình ăn rồi, cảm ơn bạn!" },
          { chinese: "我还没吃呢，一会儿去吃。", pinyin: "Wǒ hái méi chī ne, yíhuìr qù chī.", vietnamese: "Mình vẫn chưa ăn nè, lát nữa đi ăn." },
          { chinese: "刚吃过饭，你呢？", pinyin: "Gāng chīguo fàn, nǐ ne?", vietnamese: "Mình vừa ăn cơm xong, còn bạn?" }
        ]
      },
      {
        chinese: "你在哪儿工作？",
        pinyin: "Nǐ zài nǎr gōngzuò?",
        vietnamese: "Bạn làm việc ở đâu?",
        coachingTip: "Nhớ mẫu câu: 我在 + Nơi làm việc + 工作 (ví dụ: 我在医院工作 / 我在公司工作 / 我在学校工作).",
        suggestedReplies: [
          { chinese: "我在公司工作。", pinyin: "Wǒ zài gōngsī gōngzuò.", vietnamese: "Tôi làm việc ở công ty." },
          { chinese: "我在医院工作，我是医生。", pinyin: "Wǒ zài yīyuàn gōngzuò, wǒ shì yīshēng.", vietnamese: "Tôi làm việc ở bệnh viện, tôi là bác sĩ." },
          { chinese: "我在学校工作，我是老师。", pinyin: "Wǒ zài xuéxiào gōngzuò, wǒ shì lǎoshī.", vietnamese: "Tôi làm việc ở trường học, tôi là giáo viên." }
        ]
      },
      {
        chinese: "太棒了！你已经顺利完成第八课的七个口语问答，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Nǐ yǐjīng shùnlì wánchéng dì-bā kè de qī gè kǒuyǔ wèndá, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Bạn đã hoàn thành trọn vẹn 7 câu hỏi phản xạ Bài 8 rồi, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn dùng cấu trúc '在 + Địa điểm' rất vững rồi! Có thể trò chuyện thêm hoặc chuyển sang Bài 9 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "明天下午见！", pinyin: "Míngtiān xiàwǔ jiàn!", vietnamese: "Hẹn gặp chiều mai nhé!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_9",
    lessonId: 9,
    strictScript: true,
    title: "Bài 9: Sáng ngày mai tôi học ở trường",
    titleCn: "我明天上午在学校学习",
    situation: "Luyện phản xạ phương vị từ (trước/trên), rủ đi xem phim và chia sẻ kế hoạch Chủ nhật cùng Tiểu Ngữ.",
    keyWords: ["前边", "看电影", "椅子上", "明天上午", "星期日", "和谁"],
    openingMessage: {
      chinese: "学校的前边有什么？",
      pinyin: "Xuéxiào de qiánbian yǒu shénme?",
      vietnamese: "Phía trước trường học có cái gì?"
    },
    sampleReplies: [
      { chinese: "学校的前边有一家电影院。", pinyin: "Xuéxiào de qiánbian yǒu yì jiā diànyǐngyuàn.", vietnamese: "Phía trước trường có một rạp chiếu phim." },
      { chinese: "学校的前边有一个超市。", pinyin: "Xuéxiào de qiánbian yǒu yí gè chāoshì.", vietnamese: "Phía trước trường có một siêu thị." },
      { chinese: "学校的前边有很多商店和饭店。", pinyin: "Xuéxiào de qiánbian yǒu hěn duō shāngdiàn hé fàndiàn.", vietnamese: "Phía trước trường có rất nhiều cửa hàng và nhà hàng." }
    ],
    followUpTurns: [
      {
        chinese: "你喜欢去看电影吗？",
        pinyin: "Nǐ xǐhuan qù kàn diànyǐng ma?",
        vietnamese: "Bạn có thích đi xem phim không?",
        coachingTip: "'看电影' (kàn diànyǐng) là xem phim; bạn có thể trả lời '我很喜欢看电影' hoặc '我不太喜欢看电影'.",
        suggestedReplies: [
          { chinese: "我很喜欢去看电影。", pinyin: "Wǒ hěn xǐhuan qù kàn diànyǐng.", vietnamese: "Tôi rất thích đi xem phim." },
          { chinese: "喜欢，我周末常常去看电影。", pinyin: "Xǐhuan, wǒ zhōumò chángcháng qù kàn diànyǐng.", vietnamese: "Thích chứ, cuối tuần tôi thường đi xem phim." },
          { chinese: "我不太喜欢，我喜欢在家看书。", pinyin: "Wǒ bú tài xǐhuan, wǒ xǐhuan zài jiā kànshū.", vietnamese: "Tôi không thích lắm, tôi thích đọc sách ở nhà." }
        ]
      },
      {
        chinese: "明天我们去看电影吧？",
        pinyin: "Míngtiān wǒmen qù kàn diànyǐng ba?",
        vietnamese: "Ngày mai chúng ta đi xem phim nhé?",
        coachingTip: "Trợ từ '吧' (ba) ở cuối câu dùng để rủ rê rất thân thiện; đáp lại tự nhiên bằng '好啊！' hoặc '太好了！'.",
        suggestedReplies: [
          { chinese: "好啊！明天我们几点去？", pinyin: "Hǎo a! Míngtiān wǒmen jǐ diǎn qù?", vietnamese: "Được nha! Ngày mai mấy giờ chúng ta đi?" },
          { chinese: "太好了，明天一起去看电影吧！", pinyin: "Tài hǎo le, míngtiān yìqǐ qù kàn diànyǐng ba!", vietnamese: "Tuyệt quá, ngày mai cùng đi xem phim nhé!" },
          { chinese: "对不起，明天我有课，不能去。", pinyin: "Duìbuqǐ, míngtiān wǒ yǒu kè, bù néng qù.", vietnamese: "Xin lỗi nhé, ngày mai mình có tiết, không đi được." }
        ]
      },
      {
        chinese: "你的椅子上有什么？",
        pinyin: "Nǐ de yǐzi shang yǒu shénme?",
        vietnamese: "Trên ghế của bạn có cái gì?",
        coachingTip: "Công thức câu tồn tại: Địa điểm + 有 + Số lượng + Danh từ (ví dụ: 我的椅子上有一本中文书).",
        suggestedReplies: [
          { chinese: "我的椅子上有一本中文书。", pinyin: "Wǒ de yǐzi shang yǒu yì běn Zhōngwén shū.", vietnamese: "Trên ghế của tôi có một cuốn sách tiếng Trung." },
          { chinese: "我的椅子上有一个包。", pinyin: "Wǒ de yǐzi shang yǒu yí gè bāo.", vietnamese: "Trên ghế của tôi có một cái túi." },
          { chinese: "我的椅子上有一只可爱的小猫。", pinyin: "Wǒ de yǐzi shang yǒu yì zhī kě'ài de xiǎomāo.", vietnamese: "Trên ghế của tôi có một chú mèo nhỏ đáng yêu." }
        ]
      },
      {
        chinese: "你明天上午在哪儿？",
        pinyin: "Nǐ míngtiān shàngwǔ zài nǎr?",
        vietnamese: "Sáng ngày mai bạn ở đâu?",
        coachingTip: "Mẫu câu: 我明天上午在 + Địa điểm (+ Làm gì), ví dụ: '我明天上午在学校学习'.",
        suggestedReplies: [
          { chinese: "我明天上午在学校学习。", pinyin: "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.", vietnamese: "Sáng mai tôi học ở trường." },
          { chinese: "我明天上午在公司工作。", pinyin: "Wǒ míngtiān shàngwǔ zài gōngsī gōngzuò.", vietnamese: "Sáng mai tôi làm việc ở công ty." },
          { chinese: "我明天上午在家休息。", pinyin: "Wǒ míngtiān shàngwǔ zài jiā xiūxi.", vietnamese: "Sáng mai tôi nghỉ ngơi ở nhà." }
        ]
      },
      {
        chinese: "明天星期日，你做什么？",
        pinyin: "Míngtiān xīngqīrì, nǐ zuò shénme?",
        vietnamese: "Ngày mai Chủ nhật, bạn làm gì?",
        coachingTip: "'星期日' (xīngqīrì) và '星期天' (xīngqītiān) đều có nghĩa là Chủ nhật; trả lời bằng việc bạn định làm nhé!",
        suggestedReplies: [
          { chinese: "明天星期日，我去超市买东西。", pinyin: "Míngtiān xīngqīrì, wǒ qù chāoshì mǎi dōngxi.", vietnamese: "Ngày mai Chủ nhật, tôi đi siêu thị mua đồ." },
          { chinese: "明天我去看电影和吃饭。", pinyin: "Míngtiān wǒ qù kàn diànyǐng hé chīfàn.", vietnamese: "Ngày mai tôi đi xem phim và ăn cơm." },
          { chinese: "明天我在家学习中文。", pinyin: "Míngtiān wǒ zài jiā xuéxí Zhōngwén.", vietnamese: "Ngày mai tôi ở nhà học tiếng Trung." }
        ]
      },
      {
        chinese: "你想和谁做？",
        pinyin: "Nǐ xiǎng hé shéi zuò?",
        vietnamese: "Bạn muốn làm (việc đó) cùng với ai?",
        coachingTip: "Cấu trúc '和 + Người + Làm gì' luôn đặt trước động từ: 我想和朋友一起去 / 我想和家人一起做.",
        suggestedReplies: [
          { chinese: "我想和我的好朋友一起去。", pinyin: "Wǒ xiǎng hé wǒ de hǎo péngyou yìqǐ qù.", vietnamese: "Tôi muốn đi cùng người bạn thân của tôi." },
          { chinese: "我想和家人一起吃饭。", pinyin: "Wǒ xiǎng hé jiārén yìqǐ chīfàn.", vietnamese: "Tôi muốn ăn cơm cùng gia đình." },
          { chinese: "我想和同学一起学习中文。", pinyin: "Wǒ xiǎng hé tóngxué yìqǐ xuéxí Zhōngwén.", vietnamese: "Tôi muốn học tiếng Trung cùng bạn học." }
        ]
      },
      {
        chinese: "太棒了！第九课的七个问题你都回答得非常流利，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Dì-jiǔ kè de qī gè wèntí nǐ dōu huídá de fēicháng liúlì, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Cả 7 câu hỏi Bài 9 bạn đều trả lời vô cùng trôi chảy, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn hoàn thành trọn vẹn Bài 9 rồi! Có thể trò chuyện thêm hoặc chuyển sang Bài 10 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "明天一起去看电影吧！", pinyin: "Míngtiān yìqǐ qù kàn diànyǐng ba!", vietnamese: "Ngày mai cùng đi xem phim nhé!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_10",
    lessonId: 10,
    strictScript: true,
    title: "Bài 10: Táo ở đây thật rẻ!",
    titleCn: "这儿的苹果真便宜！",
    situation: "Luyện phản xạ đi siêu thị mua đồ, nói số lượng, giá tiền, mua quần áo và người đi cùng.",
    keyWords: ["超市", "买多少", "多少钱", "买衣服", "贵", "和谁去买"],
    openingMessage: {
      chinese: "今天你去超市买什么？",
      pinyin: "Jīntiān nǐ qù chāoshì mǎi shénme?",
      vietnamese: "Hôm nay bạn đi siêu thị mua gì?"
    },
    sampleReplies: [
      { chinese: "今天我去超市买苹果和牛奶。", pinyin: "Jīntiān wǒ qù chāoshì mǎi píngguǒ hé niúnǎi.", vietnamese: "Hôm nay tôi đi siêu thị mua táo và sữa." },
      { chinese: "我想去超市买水果和面包。", pinyin: "Wǒ xiǎng qù chāoshì mǎi shuǐguǒ hé miànbāo.", vietnamese: "Tôi muốn đi siêu thị mua hoa quả và bánh mì." },
      { chinese: "今天我去超市买一个杯子。", pinyin: "Jīntiān wǒ qù chāoshì mǎi yí gè bēizi.", vietnamese: "Hôm nay tôi đi siêu thị mua một cái cốc." }
    ],
    followUpTurns: [
      {
        chinese: "你买多少？",
        pinyin: "Nǐ mǎi duōshao?",
        vietnamese: "Bạn mua bao nhiêu?",
        coachingTip: "Nhớ dùng lượng từ phù hợp khi nói số lượng: '两斤苹果' (2 cân táo), '三个杯子' (3 cái cốc), '一些水果' (một ít hoa quả).",
        suggestedReplies: [
          { chinese: "我买两斤苹果。", pinyin: "Wǒ mǎi liǎng jīn píngguǒ.", vietnamese: "Tôi mua hai cân táo." },
          { chinese: "我买五个苹果和两瓶牛奶。", pinyin: "Wǒ mǎi wǔ gè píngguǒ hé liǎng píng niúnǎi.", vietnamese: "Tôi mua năm quả táo và hai chai sữa." },
          { chinese: "我买一点儿水果和面包。", pinyin: "Wǒ mǎi yìdiǎnr shuǐguǒ hé miànbāo.", vietnamese: "Tôi mua một ít hoa quả và bánh mì." }
        ]
      },
      {
        chinese: "多少钱？",
        pinyin: "Duōshao qián?",
        vietnamese: "Bao nhiêu tiền?",
        coachingTip: "Trong khẩu ngữ thường dùng '块' (kuài) cho đồng Nhân dân tệ (ví dụ: 二十块钱), hoặc '越盾' (Yuèdùn) cho tiền Việt.",
        suggestedReplies: [
          { chinese: "一共三十块钱。", pinyin: "Yígòng sānshí kuài qián.", vietnamese: "Tổng cộng 30 tệ." },
          { chinese: "苹果五块钱一斤，很便宜。", pinyin: "Píngguǒ wǔ kuài qián yì jīn, hěn piányi.", vietnamese: "Táo 5 tệ một cân, rất rẻ." },
          { chinese: "一共五十块钱。", pinyin: "Yígòng wǔshí kuài qián.", vietnamese: "Tổng cộng 50 tệ." }
        ]
      },
      {
        chinese: "你买衣服吗？",
        pinyin: "Nǐ mǎi yīfu ma?",
        vietnamese: "Bạn có mua quần áo không?",
        coachingTip: "Trong '衣服' (yīfu), chữ thứ hai đọc thanh nhẹ; lượng từ cho quần áo là '件' (jiàn): 一件衣服.",
        suggestedReplies: [
          { chinese: "我买一件新衣服。", pinyin: "Wǒ mǎi yí jiàn xīn yīfu.", vietnamese: "Tôi mua một bộ quần áo mới." },
          { chinese: "买啊，我想买两件衣服。", pinyin: "Mǎi a, wǒ xiǎng mǎi liǎng jiàn yīfu.", vietnamese: "Có chứ, tôi muốn mua hai bộ quần áo." },
          { chinese: "今天我不买衣服，只买水果。", pinyin: "Jīntiān wǒ bù mǎi yīfu, zhǐ mǎi shuǐguǒ.", vietnamese: "Hôm nay tôi không mua quần áo, chỉ mua hoa quả thôi." }
        ]
      },
      {
        chinese: "衣服贵吗？",
        pinyin: "Yīfu guì ma?",
        vietnamese: "Quần áo có đắt không?",
        coachingTip: "'贵' (guì — đắt) trái nghĩa với '便宜' (piányi — rẻ); trả lời '不贵，很便宜' hoặc '有点儿贵'.",
        suggestedReplies: [
          { chinese: "不贵，那件衣服很便宜。", pinyin: "Bú guì, nà jiàn yīfu hěn piányi.", vietnamese: "Không đắt, bộ quần áo đó rất rẻ." },
          { chinese: "有点儿贵，但是很好看。", pinyin: "Yǒudiǎnr guì, dànshì hěn hǎokàn.", vietnamese: "Hơi đắt một chút, nhưng rất đẹp." },
          { chinese: "不太贵，一百块钱。", pinyin: "Bú tài guì, yìbǎi kuài qián.", vietnamese: "Không đắt lắm, 100 tệ." }
        ]
      },
      {
        chinese: "今天你和谁去买？",
        pinyin: "Jīntiān nǐ hé shéi qù mǎi?",
        vietnamese: "Hôm nay bạn đi mua cùng với ai?",
        coachingTip: "Dùng mẫu '我和 + Người + 一起去买' (Tôi cùng với ... đi mua) hoặc '我一个人去买' (Tôi đi mua một mình).",
        suggestedReplies: [
          { chinese: "今天我和妈妈一起去买。", pinyin: "Jīntiān wǒ hé māma yìqǐ qù mǎi.", vietnamese: "Hôm nay tôi đi mua cùng mẹ." },
          { chinese: "今天我和好朋友一起去买。", pinyin: "Jīntiān wǒ hé hǎo péngyou yìqǐ qù mǎi.", vietnamese: "Hôm nay tôi đi mua cùng bạn thân." },
          { chinese: "今天我一个人去买。", pinyin: "Jīntiān wǒ yí gè rén qù mǎi.", vietnamese: "Hôm nay tôi đi mua một mình." }
        ]
      },
      {
        chinese: "太棒了！第十课的六个购物问答你都掌握得很好，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Dì-shí kè de liù gè gòuwù wèndá nǐ dōu zhǎngwò de hěn hǎo, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Cả 6 câu hỏi đáp mua sắm Bài 10 bạn đều nắm rất chắc, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn phản xạ mua sắm, số lượng và giá cả rất tự nhiên! Có thể trò chuyện thêm hoặc chuyển sang Bài 11 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "下次我们一起去超市吧！", pinyin: "Xiàcì wǒmen yìqǐ qù chāoshì ba!", vietnamese: "Lần sau chúng ta cùng đi siêu thị nhé!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_11",
    lessonId: 11,
    strictScript: true,
    title: "Bài 11: Tôi đang học đại học",
    titleCn: "我读大学呢",
    situation: "Luyện phản xạ gọi điện hỏi giờ đến nhà hàng, lái xe, thói quen thức dậy – đi ngủ và dự định hiện tại.",
    keyWords: ["什么时候", "到饭店", "开车", "起床", "睡觉", "睡觉前"],
    openingMessage: {
      chinese: "喂，你什么时候能到饭店？",
      pinyin: "Wèi, nǐ shénme shíhou néng dào fàndiàn?",
      vietnamese: "Alo, khi nào bạn có thể đến nhà hàng?"
    },
    sampleReplies: [
      { chinese: "我下午六点能到饭店。", pinyin: "Wǒ xiàwǔ liù diǎn néng dào fàndiàn.", vietnamese: "6 giờ chiều tôi có thể đến nhà hàng." },
      { chinese: "我十分钟后就能到饭店。", pinyin: "Wǒ shí fēnzhōng hòu jiù néng dào fàndiàn.", vietnamese: "10 phút nữa là tôi có thể đến nhà hàng rồi." },
      { chinese: "我已经在路上了，很快就能到。", pinyin: "Wǒ yǐjīng zài lùshang le, hěn kuài jiù néng dào.", vietnamese: "Tôi đang trên đường rồi, rất nhanh sẽ đến." }
    ],
    followUpTurns: [
      {
        chinese: "你开车来饭店吗？",
        pinyin: "Nǐ kāichē lái fàndiàn ma?",
        vietnamese: "Bạn lái xe đến nhà hàng à?",
        coachingTip: "'开车' (kāichē) là lái xe ô tô; nếu không lái xe bạn có thể nói '我没开车，我坐出租车来' hoặc '我走路来'.",
        suggestedReplies: [
          { chinese: "是的，我开车来饭店。", pinyin: "Shì de, wǒ kāichē lái fàndiàn.", vietnamese: "Đúng vậy, tôi lái xe đến nhà hàng." },
          { chinese: "我没开车，我坐出租车来。", pinyin: "Wǒ méi kāichē, wǒ zuò chūzūchē lái.", vietnamese: "Tôi không lái xe, tôi đi taxi đến." },
          { chinese: "我不开车，我走路来，很近。", pinyin: "Wǒ bù kāichē, wǒ zǒulù lái, hěn jìn.", vietnamese: "Tôi không lái xe, tôi đi bộ đến, rất gần." }
        ]
      },
      {
        chinese: "早上你几点起床？",
        pinyin: "Zǎoshang nǐ jǐ diǎn qǐchuáng?",
        vietnamese: "Buổi sáng mấy giờ bạn thức dậy?",
        coachingTip: "Thời gian đặt trước động từ '起床' (qǐchuáng — ngủ dậy): 我早上 + Giờ + 起床.",
        suggestedReplies: [
          { chinese: "早上我六点半起床。", pinyin: "Zǎoshang wǒ liù diǎn bàn qǐchuáng.", vietnamese: "Buổi sáng tôi thức dậy lúc 6 giờ rưỡi." },
          { chinese: "我每天早上七点起床。", pinyin: "Wǒ měitiān zǎoshang qī diǎn qǐchuáng.", vietnamese: "Mỗi sáng tôi thức dậy lúc 7 giờ." },
          { chinese: "周末我八点才起床。", pinyin: "Zhōumò wǒ bā diǎn cái qǐchuáng.", vietnamese: "Cuối tuần tôi 8 giờ mới thức dậy." }
        ]
      },
      {
        chinese: "你几点睡觉？",
        pinyin: "Nǐ jǐ diǎn shuìjiào?",
        vietnamese: "Mấy giờ bạn đi ngủ?",
        coachingTip: "'睡觉' (shuìjiào — đi ngủ) là động từ ly hợp; bạn trả lời đơn giản: 我晚上十一点睡觉.",
        suggestedReplies: [
          { chinese: "我晚上十点半睡觉。", pinyin: "Wǒ wǎnshang shí diǎn bàn shuìjiào.", vietnamese: "Tôi đi ngủ lúc 10 giờ rưỡi tối." },
          { chinese: "我一般十一点睡觉。", pinyin: "Wǒ yìbān shíyī diǎn shuìjiào.", vietnamese: "Tôi thường đi ngủ lúc 11 giờ." },
          { chinese: "今天有点儿忙，我十二点睡觉。", pinyin: "Jīntiān yǒudiǎnr máng, wǒ shí'èr diǎn shuìjiào.", vietnamese: "Hôm nay hơi bận, tôi 12 giờ mới đi ngủ." }
        ]
      },
      {
        chinese: "睡觉前你做什么？",
        pinyin: "Shuìjiào qián nǐ zuò shénme?",
        vietnamese: "Trước khi đi ngủ bạn làm gì?",
        coachingTip: "'…前' (qián) nghĩa là trước khi…; mẫu câu: 睡觉前我 + Động từ (看书 / 听音乐 / 学中文).",
        suggestedReplies: [
          { chinese: "睡觉前我看书。", pinyin: "Shuìjiào qián wǒ kànshū.", vietnamese: "Trước khi đi ngủ tôi đọc sách." },
          { chinese: "睡觉前我复习中文。", pinyin: "Shuìjiào qián wǒ fùxí Zhōngwén.", vietnamese: "Trước khi đi ngủ tôi ôn tập tiếng Trung." },
          { chinese: "睡觉前我听音乐或者看手机。", pinyin: "Shuìjiào qián wǒ tīng yīnyuè huòzhě kàn shǒujī.", vietnamese: "Trước khi đi ngủ tôi nghe nhạc hoặc xem điện thoại." }
        ]
      },
      {
        chinese: "现在你想做什么？",
        pinyin: "Xiànzài nǐ xiǎng zuò shénme?",
        vietnamese: "Bây giờ bạn muốn làm gì?",
        coachingTip: "Dùng '我现在想 + Động từ' để nói mong muốn lúc này một cách thật tự nhiên nhé!",
        suggestedReplies: [
          { chinese: "现在我想去吃饭。", pinyin: "Xiànzài wǒ xiǎng qù chīfàn.", vietnamese: "Bây giờ tôi muốn đi ăn cơm." },
          { chinese: "现在我想和小语练习中文。", pinyin: "Xiànzài wǒ xiǎng hé Xiǎoyǔ liànxí Zhōngwén.", vietnamese: "Bây giờ tôi muốn luyện tiếng Trung cùng Tiểu Ngữ." },
          { chinese: "现在我想回家好好休息。", pinyin: "Xiànzài wǒ xiǎng huíjiā hǎohǎo xiūxi.", vietnamese: "Bây giờ tôi muốn về nhà nghỉ ngơi thật tốt." }
        ]
      },
      {
        chinese: "太棒了！你已经顺利完成第十一课的六个口语问答，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Nǐ yǐjīng shùnlì wánchéng dì-shíyī kè de liù gè kǒuyǔ wèndá, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Bạn đã hoàn thành trọn vẹn 6 câu hỏi phản xạ Bài 11 rồi, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn kể về thói quen sinh hoạt hằng ngày rất trôi chảy! Có thể trò chuyện thêm hoặc chuyển sang Bài 12 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "早点儿睡觉哦，晚安！", pinyin: "Zǎodiǎnr shuìjiào o, wǎn'ān!", vietnamese: "Đi ngủ sớm nhé, chúc ngủ ngon!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_12",
    lessonId: 12,
    strictScript: true,
    title: "Bài 12: Hôm qua tuyết rơi rồi",
    titleCn: "昨天下雪了",
    situation: "Luyện phản xạ hỏi thăm cảm nhận sức khỏe, thời tiết mưa nắng và cách chăm sóc bản thân khi bị ốm.",
    keyWords: ["觉得怎么样", "天气", "下雨", "生病了", "看病", "多喝水"],
    openingMessage: {
      chinese: "今天你觉得怎么样？",
      pinyin: "Jīntiān nǐ juéde zěnmeyàng?",
      vietnamese: "Hôm nay bạn cảm thấy thế nào?"
    },
    sampleReplies: [
      { chinese: "今天我觉得很好，很开心！", pinyin: "Jīntiān wǒ juéde hěn hǎo, hěn kāixīn!", vietnamese: "Hôm nay tôi cảm thấy rất khỏe, rất vui!" },
      { chinese: "今天我觉得有点儿冷。", pinyin: "Jīntiān wǒ juéde yǒudiǎnr lěng.", vietnamese: "Hôm nay tôi cảm thấy hơi lạnh một chút." },
      { chinese: "今天我觉得有点儿累。", pinyin: "Jīntiān wǒ juéde yǒudiǎnr lèi.", vietnamese: "Hôm nay tôi cảm thấy hơi mệt một chút." }
    ],
    followUpTurns: [
      {
        chinese: "今天天气怎么样？",
        pinyin: "Jīntiān tiānqì zěnmeyàng?",
        vietnamese: "Thời tiết hôm nay thế nào?",
        coachingTip: "Dùng tính từ miêu tả thời tiết sau '今天天气': 很好 (rất đẹp), 很热 (rất nóng), 很冷 (rất lạnh), 不冷也不热 (không lạnh cũng không nóng).",
        suggestedReplies: [
          { chinese: "今天天气很好，不冷也不热。", pinyin: "Jīntiān tiānqì hěn hǎo, bù lěng yě bú rè.", vietnamese: "Hôm nay thời tiết rất đẹp, không lạnh cũng không nóng." },
          { chinese: "今天天气有点儿冷。", pinyin: "Jīntiān tiānqì yǒudiǎnr lěng.", vietnamese: "Hôm nay thời tiết hơi lạnh một chút." },
          { chinese: "今天天气不太好，下雨了。", pinyin: "Jīntiān tiānqì bú tài hǎo, xiàyǔ le.", vietnamese: "Hôm nay thời tiết không đẹp lắm, trời mưa rồi." }
        ]
      },
      {
        chinese: "昨天下雨吗？",
        pinyin: "Zuótiān xiàyǔ ma?",
        vietnamese: "Hôm qua trời có mưa không?",
        coachingTip: "Phủ định việc đã xảy ra trong quá khứ dùng '没' (méi): 昨天没下雨 (Hôm qua không mưa); khẳng định: 昨天下雨了.",
        suggestedReplies: [
          { chinese: "昨天下雨了，雨很大。", pinyin: "Zuótiān xiàyǔ le, yǔ hěn dà.", vietnamese: "Hôm qua trời mưa rồi, mưa rất to." },
          { chinese: "昨天没下雨，天气很好。", pinyin: "Zuótiān méi xiàyǔ, tiānqì hěn hǎo.", vietnamese: "Hôm qua không mưa, thời tiết rất đẹp." },
          { chinese: "昨天下了一点儿小雨。", pinyin: "Zuótiān xià le yìdiǎnr xiǎoyǔ.", vietnamese: "Hôm qua có mưa nhỏ một chút." }
        ]
      },
      {
        chinese: "你昨天不学习，生病了？",
        pinyin: "Nǐ zuótiān bù xuéxí, shēngbìng le?",
        vietnamese: "Hôm qua bạn không học, bị ốm rồi à?",
        coachingTip: "'生病了' (shēngbìng le) nghĩa là bị ốm rồi; nếu không bị ốm, trả lời nhẹ nhàng: '我没生病，昨天我有点儿忙'.",
        suggestedReplies: [
          { chinese: "是的，我昨天生病了，在家休息。", pinyin: "Shì de, wǒ zuótiān shēngbìng le, zài jiā xiūxi.", vietnamese: "Đúng vậy, hôm qua mình bị ốm nên nghỉ ở nhà." },
          { chinese: "我没生病，昨天我工作太忙了。", pinyin: "Wǒ méi shēngbìng, zuótiān wǒ gōngzuò tài máng le.", vietnamese: "Mình không bị ốm, hôm qua công việc bận quá." },
          { chinese: "有点儿感冒，今天好多了。", pinyin: "Yǒudiǎnr gǎnmào, jīntiān hǎo duō le.", vietnamese: "Hơi cảm nhẹ một chút, hôm nay đỡ nhiều rồi." }
        ]
      },
      {
        chinese: "生病了，要做什么？",
        pinyin: "Shēngbìng le, yào zuò shénme?",
        vietnamese: "Bị ốm rồi thì cần làm gì?",
        coachingTip: "Dùng '要 + Động từ' (cần/phải làm gì): 去医院看病 (đi bệnh viện khám), 吃药 (uống thuốc), 多喝热水 (uống nhiều nước ấm), 多休息 (nghỉ ngơi nhiều).",
        suggestedReplies: [
          { chinese: "生病了要去医院看病。", pinyin: "Shēngbìng le yào qù yīyuàn kànbìng.", vietnamese: "Bị ốm rồi thì cần đi bệnh viện khám bệnh." },
          { chinese: "要多喝热水，好好休息。", pinyin: "Yào duō hē rèshuǐ, hǎohǎo xiūxi.", vietnamese: "Cần uống nhiều nước ấm và nghỉ ngơi thật tốt." },
          { chinese: "要吃药，还要多睡觉。", pinyin: "Yào chīyào, hái yào duō shuìjiào.", vietnamese: "Cần uống thuốc và ngủ nhiều hơn nữa." }
        ]
      },
      {
        chinese: "太棒了！第十二课的五个问答你都答得非常温柔又自然，祝你身体健康，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Dì-shí'èr kè de wǔ gè wèndá nǐ dōu dá de fēicháng wēnróu yòu zìrán, zhù nǐ shēntǐ jiànkāng, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Cả 5 câu hỏi đáp Bài 12 bạn đều trả lời vô cùng dịu dàng và tự nhiên, chúc bạn dồi dào sức khỏe, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn nắm rất chắc chủ đề thời tiết và sức khỏe! Có thể trò chuyện thêm hoặc chuyển sang Bài 13 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语的关心！", pinyin: "Xièxie Xiǎoyǔ de guānxīn!", vietnamese: "Cảm ơn sự quan tâm của Tiểu Ngữ!" },
          { chinese: "你也要注意保暖哦！", pinyin: "Nǐ yě yào zhùyì bǎonuǎn o!", vietnamese: "Bạn cũng nhớ giữ ấm nhé!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_13",
    lessonId: 13,
    strictScript: true,
    title: "Bài 13: Cho tôi một cốc trà",
    titleCn: "请给我一杯茶",
    situation: "Luyện phản xạ xin phép hỏi một câu, hỏi quán nhỏ bán gì, rủ đi mua sủi cảo và hỏi sở thích ăn uống.",
    keyWords: ["可以", "问题", "小店", "卖什么", "买饺子", "喜欢喝"],
    openingMessage: {
      chinese: "我可以问你一个问题吗？",
      pinyin: "Wǒ kěyǐ wèn nǐ yí gè wèntí ma?",
      vietnamese: "Mình có thể hỏi bạn một câu hỏi không?"
    },
    sampleReplies: [
      { chinese: "可以啊，请问吧！", pinyin: "Kěyǐ a, qǐng wèn ba!", vietnamese: "Được chứ, bạn cứ hỏi đi!" },
      { chinese: "当然可以，你想问什么？", pinyin: "Dāngrán kěyǐ, nǐ xiǎng wèn shénme?", vietnamese: "Tất nhiên là được, bạn muốn hỏi gì thế?" },
      { chinese: "没问题，你说吧。", pinyin: "Méi wèntí, nǐ shuō ba.", vietnamese: "Không vấn đề gì, bạn nói đi." }
    ],
    followUpTurns: [
      {
        chinese: "那个小店卖什么？",
        pinyin: "Nàge xiǎodiàn mài shénme?",
        vietnamese: "Quán nhỏ kia bán gì thế?",
        coachingTip: "Phân biệt thanh điệu thật kỹ nhé: '卖' (mài — thanh 4, bán) và '买' (mǎi — thanh 3, mua)!",
        suggestedReplies: [
          { chinese: "那个小店卖饺子和包子。", pinyin: "Nàge xiǎodiàn mài jiǎozi hé bāozi.", vietnamese: "Quán nhỏ kia bán sủi cảo và bánh bao." },
          { chinese: "那个小店卖面包、鸡蛋和茶。", pinyin: "Nàge xiǎodiàn mài miànbāo, jīdàn hé chá.", vietnamese: "Quán nhỏ kia bán bánh mì, trứng gà và trà." },
          { chinese: "那个小店卖水果和牛奶。", pinyin: "Nàge xiǎodiàn mài shuǐguǒ hé niúnǎi.", vietnamese: "Quán nhỏ kia bán hoa quả và sữa." }
        ]
      },
      {
        chinese: "我们去买饺子吧？",
        pinyin: "Wǒmen qù mǎi jiǎozi ba?",
        vietnamese: "Chúng ta đi mua sủi cảo nhé?",
        coachingTip: "'饺子' (jiǎozi — sủi cảo) có chữ '子' đọc thanh nhẹ; rủ rê bằng '吧' thì đáp lại thật hào hứng bằng '好啊！'.",
        suggestedReplies: [
          { chinese: "好啊！我们现在去买饺子吧！", pinyin: "Hǎo a! Wǒmen xiànzài qù mǎi jiǎozi ba!", vietnamese: "Được nha! Bây giờ chúng ta đi mua sủi cảo đi!" },
          { chinese: "太好了，我也想吃饺子。", pinyin: "Tài hǎo le, wǒ yě xiǎng chī jiǎozi.", vietnamese: "Tuyệt quá, mình cũng muốn ăn sủi cảo." },
          { chinese: "好呀，那家小店的饺子很好吃！", pinyin: "Hǎo ya, nà jiā xiǎodiàn de jiǎozi hěn hǎochī!", vietnamese: "Được nha, sủi cảo quán nhỏ đó rất ngon!" }
        ]
      },
      {
        chinese: "你买多少饺子？",
        pinyin: "Nǐ mǎi duōshao jiǎozi?",
        vietnamese: "Bạn mua bao nhiêu sủi cảo?",
        coachingTip: "Khi mua sủi cảo có thể nói theo phần '一份' (yí fèn), bát '一碗' (yì wǎn), hoặc số cái '十个 / 二十个'.",
        suggestedReplies: [
          { chinese: "我买十个饺子。", pinyin: "Wǒ mǎi shí gè jiǎozi.", vietnamese: "Tôi mua mười cái sủi cảo." },
          { chinese: "我买两份饺子，我们一起吃。", pinyin: "Wǒ mǎi liǎng fèn jiǎozi, wǒmen yìqǐ chī.", vietnamese: "Tôi mua hai phần sủi cảo, chúng ta cùng ăn." },
          { chinese: "我买一斤饺子带回家。", pinyin: "Wǒ mǎi yì jīn jiǎozi dài huíjiā.", vietnamese: "Tôi mua một cân sủi cảo mang về nhà." }
        ]
      },
      {
        chinese: "你喜欢吃饺子吗？",
        pinyin: "Nǐ xǐhuan chī jiǎozi ma?",
        vietnamese: "Bạn có thích ăn sủi cảo không?",
        coachingTip: "Trả lời khẳng định '我很喜欢吃饺子' hoặc phủ định nhẹ nhàng '我不太喜欢吃饺子，我喜欢吃面条'.",
        suggestedReplies: [
          { chinese: "我很喜欢吃饺子，真好吃！", pinyin: "Wǒ hěn xǐhuan chī jiǎozi, zhēn hǎochī!", vietnamese: "Tôi rất thích ăn sủi cảo, ngon lắm!" },
          { chinese: "非常喜欢，我也会包饺子。", pinyin: "Fēicháng xǐhuan, wǒ yě huì bāo jiǎozi.", vietnamese: "Vô cùng thích, tôi cũng biết gói sủi cảo nữa." },
          { chinese: "我不太喜欢吃饺子，我喜欢吃包子。", pinyin: "Wǒ bú tài xǐhuan chī jiǎozi, wǒ xǐhuan chī bāozi.", vietnamese: "Tôi không thích ăn sủi cảo lắm, tôi thích ăn bánh bao." }
        ]
      },
      {
        chinese: "你喜欢喝什么？",
        pinyin: "Nǐ xǐhuan hē shénme?",
        vietnamese: "Bạn thích uống gì?",
        coachingTip: "Động từ '喝' (hē — uống) kết hợp với đồ uống như: 茶 (trà), 咖啡 (cà phê), 牛奶 (sữa), 果汁 (nước ép), 奶茶 (trà sữa).",
        suggestedReplies: [
          { chinese: "我喜欢喝茶，请给我一杯茶。", pinyin: "Wǒ xǐhuan hē chá, qǐng gěi wǒ yì bēi chá.", vietnamese: "Tôi thích uống trà, cho tôi một cốc trà nhé." },
          { chinese: "我喜欢喝牛奶和咖啡。", pinyin: "Wǒ xǐhuan hē niúnǎi hé kāfēi.", vietnamese: "Tôi thích uống sữa và cà phê." },
          { chinese: "我喜欢喝奶茶和果汁。", pinyin: "Wǒ xǐhuan hē nǎichá hé guǒzhī.", vietnamese: "Tôi thích uống trà sữa và nước ép." }
        ]
      },
      {
        chinese: "太棒了！第十三课的六个口语问答你都回答得非常流利，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Dì-shísān kè de liù gè kǒuyǔ wèndá nǐ dōu huídá de fēicháng liúlì, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Cả 6 câu hỏi đáp Bài 13 bạn đều trả lời vô cùng trôi chảy, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn đã hoàn thành trọn vẹn Bài 13 rồi! Có thể trò chuyện thêm hoặc chuyển sang Bài 14 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "下次一起喝茶吃饺子吧！", pinyin: "Xiàcì yìqǐ hē chá chī jiǎozi ba!", vietnamese: "Lần sau cùng uống trà ăn sủi cảo nhé!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_14",
    lessonId: 14,
    strictScript: true,
    title: "Bài 14: Tôi đã xem một bộ phim",
    titleCn: "我看了一个电影",
    situation: "Luyện phản xạ hỏi giờ xe chạy, việc làm sau khi lên xe, khả năng nói/viết tiếng Hán và công việc yêu thích.",
    keyWords: ["车开", "上车后", "说汉语", "写汉字", "做什么工作", "爱工作"],
    openingMessage: {
      chinese: "请问，几点车开？",
      pinyin: "Qǐngwèn, jǐ diǎn chē kāi?",
      vietnamese: "Xin hỏi, mấy giờ xe chạy?"
    },
    sampleReplies: [
      { chinese: "中午十二点车开。", pinyin: "Zhōngwǔ shí'èr diǎn chē kāi.", vietnamese: "12 giờ trưa xe chạy." },
      { chinese: "上午八点半车开。", pinyin: "Shàngwǔ bā diǎn bàn chē kāi.", vietnamese: "8 giờ rưỡi sáng xe chạy." },
      { chinese: "下午三点车开，还有十分钟。", pinyin: "Xiàwǔ sān diǎn chē kāi, hái yǒu shí fēnzhōng.", vietnamese: "3 giờ chiều xe chạy, còn 10 phút nữa." }
    ],
    followUpTurns: [
      {
        chinese: "上车后，你做什么？",
        pinyin: "Shàngchē hòu, nǐ zuò shénme?",
        vietnamese: "Sau khi lên xe, bạn làm gì?",
        coachingTip: "'…后' (hòu) nghĩa là sau khi…; mẫu câu: 上车后，我 + Động từ (看书 / 听音乐 / 睡觉).",
        suggestedReplies: [
          { chinese: "上车后，我看书或者听音乐。", pinyin: "Shàngchē hòu, wǒ kànshū huòzhě tīng yīnyuè.", vietnamese: "Sau khi lên xe, tôi đọc sách hoặc nghe nhạc." },
          { chinese: "上车后，我看了一个电影。", pinyin: "Shàngchē hòu, wǒ kàn le yí gè diànyǐng.", vietnamese: "Sau khi lên xe, tôi xem một bộ phim." },
          { chinese: "上车后，我休息一会儿。", pinyin: "Shàngchē hòu, wǒ xiūxi yíhuìr.", vietnamese: "Sau khi lên xe, tôi nghỉ ngơi một lát." }
        ]
      },
      {
        chinese: "你会说汉语了吗？",
        pinyin: "Nǐ huì shuō Hànyǔ le ma?",
        vietnamese: "Bạn đã biết nói tiếng Hán chưa?",
        coachingTip: "Chữ '了' ở cuối câu diễn tả sự thay đổi trạng thái (từ chưa biết thành đã biết): 我会说一点儿汉语了!",
        suggestedReplies: [
          { chinese: "我会说一点儿汉语了。", pinyin: "Wǒ huì shuō yìdiǎnr Hànyǔ le.", vietnamese: "Tôi đã biết nói một chút tiếng Hán rồi." },
          { chinese: "会说了，我每天都在练习。", pinyin: "Huì shuō le, wǒ měitiān dōu zài liànxí.", vietnamese: "Biết nói rồi, ngày nào tôi cũng đang luyện tập." },
          { chinese: "我还在学习，说得不太好。", pinyin: "Wǒ hái zài xuéxí, shuō de bú tài hǎo.", vietnamese: "Tôi vẫn đang học, nói chưa được giỏi lắm." }
        ]
      },
      {
        chinese: "你会写汉字了吗？",
        pinyin: "Nǐ huì xiě Hànzì le ma?",
        vietnamese: "Bạn đã biết viết chữ Hán chưa?",
        coachingTip: "Động từ '写' (xiě — viết) kết hợp với '汉字' (Hànzì — chữ Hán): 我会写很多汉字了 / 我会写一些汉字了.",
        suggestedReplies: [
          { chinese: "我会写一些汉字了。", pinyin: "Wǒ huì xiě yìxiē Hànzì le.", vietnamese: "Tôi đã biết viết một số chữ Hán rồi." },
          { chinese: "我会写简单的汉字，汉字很有意思。", pinyin: "Wǒ huì xiě jiǎndān de Hànzì, Hànzì hěn yǒu yìsi.", vietnamese: "Tôi biết viết chữ Hán đơn giản, chữ Hán rất thú vị." },
          { chinese: "我只会写一点儿，还要多练习。", pinyin: "Wǒ zhǐ huì xiě yìdiǎnr, hái yào duō liànxí.", vietnamese: "Tôi mới chỉ biết viết một chút, vẫn cần luyện thêm." }
        ]
      },
      {
        chinese: "你做什么工作？",
        pinyin: "Nǐ zuò shénme gōngzuò?",
        vietnamese: "Bạn làm công việc gì?",
        coachingTip: "Bạn có thể trả lời bằng nghề nghiệp '我是老师 / 医生 / 职员' hoặc '我在公司工作' / '我还是学生'.",
        suggestedReplies: [
          { chinese: "我在公司工作，是一名职员。", pinyin: "Wǒ zài gōngsī gōngzuò, shì yì míng zhíyuán.", vietnamese: "Tôi làm việc ở công ty, là nhân viên văn phòng." },
          { chinese: "我是老师，在学校工作。", pinyin: "Wǒ shì lǎoshī, zài xuéxiào gōngzuò.", vietnamese: "Tôi là giáo viên, làm việc ở trường học." },
          { chinese: "我现在是学生，还没有工作。", pinyin: "Wǒ xiànzài shì xuésheng, hái méiyǒu gōngzuò.", vietnamese: "Hiện tại tôi là học sinh/sinh viên, vẫn chưa đi làm." }
        ]
      },
      {
        chinese: "你爱你的工作吗？",
        pinyin: "Nǐ ài nǐ de gōngzuò ma?",
        vietnamese: "Bạn có yêu công việc của bạn không?",
        coachingTip: "'爱' (ài — yêu) mang sắc thái mạnh và ấm áp hơn '喜欢'; đáp tự tin: '我很爱我的工作！'.",
        suggestedReplies: [
          { chinese: "我很爱我的工作！", pinyin: "Wǒ hěn ài wǒ de gōngzuò!", vietnamese: "Tôi rất yêu công việc của tôi!" },
          { chinese: "非常爱，我的工作很有意思。", pinyin: "Fēicháng ài, wǒ de gōngzuò hěn yǒu yìsi.", vietnamese: "Vô cùng yêu thích, công việc của tôi rất thú vị." },
          { chinese: "还可以，虽然有点儿忙，但是我很开心。", pinyin: "Hái kěyǐ, suīrán yǒudiǎnr máng, dànshì wǒ hěn kāixīn.", vietnamese: "Cũng ổn lắm, tuy hơi bận một chút nhưng tôi rất vui." }
        ]
      },
      {
        chinese: "太棒了！第十四课的六个口语问答你都回答得非常流利，“好好学习，天天向上”！",
        pinyin: "Tài bàng le! Dì-shísì kè de liù gè kǒuyǔ wèndá nǐ dōu huídá de fēicháng liúlì, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Tuyệt vời! Cả 6 câu hỏi đáp Bài 14 bạn đều trả lời vô cùng trôi chảy, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Chỉ còn Bài 15 cuối cùng nữa thôi! Bạn làm xuất sắc lắm, chuyển sang Bài 15 nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语！", pinyin: "Xièxie Xiǎoyǔ!", vietnamese: "Cảm ơn Tiểu Ngữ!" },
          { chinese: "我准备好了，去第十五课吧！", pinyin: "Wǒ zhǔnbèi hǎo le, qù dì-shíwǔ kè ba!", vietnamese: "Mình sẵn sàng rồi, sang Bài 15 thôi!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  },
  {
    id: "lesson_15",
    lessonId: 15,
    strictScript: true,
    title: "Bài 15: Hẹn gặp lại ở sân bay thủ đô!",
    titleCn: "首都机场见!",
    situation: "Luyện phản xạ món ăn yêu thích, ẩm thực Trung Hoa, nơi muốn du lịch, thời gian bay tới Bắc Kinh và thủ đô Việt Nam.",
    keyWords: ["爱吃", "中国菜", "为什么", "想去哪儿", "飞机", "首都"],
    openingMessage: {
      chinese: "你爱吃哪个菜？",
      pinyin: "Nǐ ài chī nǎge cài?",
      vietnamese: "Bạn thích ăn món nào?"
    },
    sampleReplies: [
      { chinese: "我爱吃越南菜和饺子。", pinyin: "Wǒ ài chī Yuènán cài hé jiǎozi.", vietnamese: "Tôi thích ăn món Việt Nam và sủi cảo." },
      { chinese: "我爱吃面条和炒饭。", pinyin: "Wǒ ài chī miàntiáo hé chǎofàn.", vietnamese: "Tôi thích ăn mì và cơm rang." },
      { chinese: "我爱吃北京烤鸭。", pinyin: "Wǒ ài chī Běijīng kǎoyā.", vietnamese: "Tôi thích ăn vịt quay Bắc Kinh." }
    ],
    followUpTurns: [
      {
        chinese: "你爱吃中国菜吗？",
        pinyin: "Nǐ ài chī Zhōngguó cài ma?",
        vietnamese: "Bạn có thích ăn món Trung Quốc không?",
        coachingTip: "'中国菜' (Zhōngguó cài) là món ăn Trung Quốc; bạn có thể trả lời '我很爱吃中国菜' hoặc '我爱吃一点儿'.",
        suggestedReplies: [
          { chinese: "我很爱吃中国菜！", pinyin: "Wǒ hěn ài chī Zhōngguó cài!", vietnamese: "Tôi rất thích ăn món Trung Quốc!" },
          { chinese: "爱吃，尤其是饺子和火锅。", pinyin: "Ài chī, yóuqí shì jiǎozi hé huǒguō.", vietnamese: "Thích chứ, đặc biệt là sủi cảo và lẩu." },
          { chinese: "还可以，有的中国菜很好吃。", pinyin: "Hái kěyǐ, yǒude Zhōngguó cài hěn hǎochī.", vietnamese: "Cũng thích, có một số món Trung Quốc rất ngon." }
        ]
      },
      {
        chinese: "为什么？",
        pinyin: "Wèishénme?",
        vietnamese: "Tại sao?",
        coachingTip: "Khi trả lời câu hỏi '为什么？', dùng '因为…' (yīnwèi — bởi vì…) để nêu lý do thật tự nhiên nhé!",
        suggestedReplies: [
          { chinese: "因为中国菜很好吃，也很香！", pinyin: "Yīnwèi Zhōngguó cài hěn hǎochī, yě hěn xiāng!", vietnamese: "Bởi vì món Trung Quốc rất ngon và cũng rất thơm!" },
          { chinese: "因为种类很多，味道很丰富。", pinyin: "Yīnwèi zhǒnglèi hěn duō, wèidào hěn fēngfù.", vietnamese: "Bởi vì có rất nhiều món, hương vị rất phong phú." },
          { chinese: "因为有点儿辣，我不太能吃辣。", pinyin: "Yīnwèi yǒudiǎnr là, wǒ bú tài néng chī là.", vietnamese: "Bởi vì hơi cay một chút, tôi không ăn cay giỏi lắm." }
        ]
      },
      {
        chinese: "现在你想去哪儿？",
        pinyin: "Xiànzài nǐ xiǎng qù nǎr?",
        vietnamese: "Bây giờ bạn muốn đi đâu?",
        coachingTip: "Trả lời bằng '现在我想去 + Địa điểm' (ví dụ: 北京 / 上海 / 中国旅游 / 首都机场).",
        suggestedReplies: [
          { chinese: "现在我想去北京旅游！", pinyin: "Xiànzài wǒ xiǎng qù Běijīng lǚyóu!", vietnamese: "Bây giờ tôi muốn đi Bắc Kinh du lịch!" },
          { chinese: "现在我想去中国看看。", pinyin: "Xiànzài wǒ xiǎng qù Zhōngguó kànkan.", vietnamese: "Bây giờ tôi muốn sang Trung Quốc tham quan." },
          { chinese: "现在我想去海边玩儿。", pinyin: "Xiànzài wǒ xiǎng qù hǎibiān wánr.", vietnamese: "Bây giờ tôi muốn đi biển chơi." }
        ]
      },
      {
        chinese: "你们的飞机到北京要几个小时？",
        pinyin: "Nǐmen de fēijī dào Běijīng yào jǐ gè xiǎoshí?",
        vietnamese: "Máy bay của các bạn đến Bắc Kinh mất mấy tiếng đồng hồ?",
        coachingTip: "Chú ý lượng từ của '小时' (tiếng đồng hồ) là '个': 三个小时 (3 tiếng), 四个小时 (4 tiếng), 三个半小时 (3 tiếng rưỡi).",
        suggestedReplies: [
          { chinese: "大概需要四个小时。", pinyin: "Dàgài xūyào sì gè xiǎoshí.", vietnamese: "Khoảng cần 4 tiếng đồng hồ." },
          { chinese: "从河内到北京要三个半小时。", pinyin: "Cóng Hénèi dào Běijīng yào sān gè bàn xiǎoshí.", vietnamese: "Từ Hà Nội đến Bắc Kinh mất 3 tiếng rưỡi." },
          { chinese: "要五个小时左右。", pinyin: "Yào wǔ gè xiǎoshí zuǒyòu.", vietnamese: "Mất khoảng chừng 5 tiếng đồng hồ." }
        ]
      },
      {
        chinese: "越南的首都是？",
        pinyin: "Yuènán de shǒudū shì?",
        vietnamese: "Thủ đô của Việt Nam là?",
        coachingTip: "'首都' (shǒudū) nghĩa là thủ đô; 'Hà Nội' trong tiếng Trung đọc là '河内' (Hénèi) nhé!",
        suggestedReplies: [
          { chinese: "越南的首都是河内。", pinyin: "Yuènán de shǒudū shì Hénèi.", vietnamese: "Thủ đô của Việt Nam là Hà Nội." },
          { chinese: "是河内，河内很漂亮！", pinyin: "Shì Hénèi, Hénèi hěn piàoliang!", vietnamese: "Là Hà Nội, Hà Nội rất đẹp!" },
          { chinese: "越南的首都是河内，欢迎你来玩儿！", pinyin: "Yuènán de shǒudū shì Hénèi, huānyíng nǐ lái wánr!", vietnamese: "Thủ đô của Việt Nam là Hà Nội, chào mừng bạn đến chơi!" }
        ]
      },
      {
        chinese: "恭喜你圆满完成HSK1全部十五课口语问答！你真的太棒了，首都机场见，“好好学习，天天向上”！",
        pinyin: "Gōngxǐ nǐ yuánmǎn wánchéng HSK yī quánbù shíwǔ kè kǒuyǔ wèndá! Nǐ zhēnde tài bàng le, Shǒudū jīchǎng jiàn, “hǎohǎo xuéxí, tiāntiān xiàngshàng”!",
        vietnamese: "Chúc mừng bạn đã hoàn thành trọn vẹn toàn bộ 15 bài phản xạ HSK 1! Bạn thật sự quá xuất sắc, hẹn gặp tại sân bay Thủ Đô, “chăm chỉ học tập, ngày ngày tiến bộ”!",
        coachingTip: "Bạn đã chinh phục trọn vẹn cả 15 bài HSK 1 cùng Tiểu Ngữ! Bạn có thể tiếp tục trò chuyện tự do hoặc ôn lại bất kỳ bài nào nhé.",
        suggestedReplies: [
          { chinese: "谢谢小语，首都机场见！", pinyin: "Xièxie Xiǎoyǔ, Shǒudū jīchǎng jiàn!", vietnamese: "Cảm ơn Tiểu Ngữ, hẹn gặp ở sân bay Thủ Đô!" },
          { chinese: "好好学习，天天向上！", pinyin: "Hǎohǎo xuéxí, tiāntiān xiàngshàng!", vietnamese: "Chăm chỉ học tập, ngày ngày tiến bộ!" },
          { chinese: "再见，小语！", pinyin: "Zàijiàn, Xiǎoyǔ!", vietnamese: "Tạm biệt Tiểu Ngữ!" }
        ]
      }
    ]
  }
];
const SPEAKING_TOPICS = [
  {
    id: "self_intro",
    order: 1,
    titleVi: "Chủ đề 1: Giới thiệu bản thân",
    shortTitleVi: "1. Giới thiệu bản thân",
    titleCn: "自我介绍",
    description: "Luyện hỏi – đáp giới thiệu tên, tuổi, quốc tịch, nghề nghiệp, chuyên ngành và tự trình bày bài giới thiệu bản thân hoàn chỉnh.",
    youtubeUrl: "https://youtube.com/shorts/FSQhP5VleVs?si=dMSmJsWtQT9oGR7L",
    youtubeId: "FSQhP5VleVs",
    isYoutubeShort: true,
    videoCaption: "Video mẫu tham khảo — Tự giới thiệu bản thân bằng tiếng Trung (HSK 1)",
    dialogueQuestions: [
      {
        id: "si_q1",
        hanzi: "你好！你叫什么名字？",
        pinyin: "Nǐ hǎo! Nǐ jiào shénme míngzi?",
        vietnamese: "Xin chào! Bạn tên là gì?",
        sampleAnswer: {
          hanzi: "你好！我叫阮明。",
          pinyin: "Nǐ hǎo! Wǒ jiào Ruǎn Míng.",
          vietnamese: "Xin chào! Tôi tên là Nguyễn Minh."
        },
        answerPattern: "你好！我叫 + [Tên của bạn]。"
      },
      {
        id: "si_q2",
        hanzi: "你今年多大？",
        pinyin: "Nǐ jīnnián duō dà?",
        vietnamese: "Năm nay bạn bao nhiêu tuổi?",
        sampleAnswer: {
          hanzi: "我今年二十岁。",
          pinyin: "Wǒ jīnnián èrshí suì.",
          vietnamese: "Năm nay tôi 20 tuổi."
        },
        answerPattern: "我今年 + [Số tuổi] + 岁。"
      },
      {
        id: "si_q3",
        hanzi: "你是哪国人？",
        pinyin: "Nǐ shì nǎ guó rén?",
        vietnamese: "Bạn là người nước nào?",
        sampleAnswer: {
          hanzi: "我是越南人。",
          pinyin: "Wǒ shì Yuènán rén.",
          vietnamese: "Tôi là người Việt Nam."
        },
        answerPattern: "我是 + [Tên nước] + 人。"
      },
      {
        id: "si_q4",
        hanzi: "你是学生吗？",
        pinyin: "Nǐ shì xuésheng ma?",
        vietnamese: "Bạn là học sinh / sinh viên phải không?",
        sampleAnswer: {
          hanzi: "是的，我是大学生。",
          pinyin: "Shì de, wǒ shì dàxuéshēng.",
          vietnamese: "Đúng vậy, tôi là sinh viên đại học."
        },
        answerPattern: "是的，我是学生。 / 不是，我工作了。"
      },
      {
        id: "si_q5",
        hanzi: "你学习什么？",
        pinyin: "Nǐ xuéxí shénme?",
        vietnamese: "Bạn học gì / học chuyên ngành gì?",
        sampleAnswer: {
          hanzi: "我学习汉语。",
          pinyin: "Wǒ xuéxí Hànyǔ.",
          vietnamese: "Tôi học tiếng Trung."
        },
        answerPattern: "我学习 + [Môn học / Chuyên ngành, VD: 汉语 / 英语]。"
      }
    ],
    monologue: {
      titleVi: "Tự giới thiệu bản thân",
      titleCn: "自我介绍",
      promptGuide: "Hãy tự giới thiệu bản thân bằng tiếng Trung (3–6 câu) gồm: lời chào, tên, tuổi, quốc tịch, có phải học sinh/sinh viên không và bạn đang học gì.",
      outlinePoints: [
        "Chào hỏi & giới thiệu tên (大家好！我叫……)",
        "Nói tuổi của bạn (我今年……岁)",
        "Giới thiệu quốc tịch (我是越南人)",
        "Nghề nghiệp / học sinh hay đi làm (我是学生 / 我工作了)",
        "Môn học hoặc ngôn ngữ đang học (我学习汉语，很高兴认识大家！)"
      ],
      sampleSpeech: {
        hanzi: "大家好！我叫明安。我今年二十岁，我是越南人。我是大学生，我现在学习汉语。我很喜欢汉语，很高兴认识大家！",
        pinyin: "Dàjiā hǎo! Wǒ jiào Míng'ān. Wǒ jīnnián èrshí suì, wǒ shì Yuènán rén. Wǒ shì dàxuéshēng, wǒ xiànzài xuéxí Hànyǔ. Wǒ hěn xǐhuan Hànyǔ, hěn gāoxìng rènshi dàjiā!",
        vietnamese: "Chào mọi người! Tôi tên là Minh An. Năm nay tôi 20 tuổi, tôi là người Việt Nam. Tôi là sinh viên đại học, hiện tại tôi đang học tiếng Trung. Tôi rất thích tiếng Trung, rất vui được làm quen với mọi người!"
      }
    }
  },
  {
    id: "family_intro",
    order: 2,
    titleVi: "Chủ đề 2: Giới thiệu gia đình",
    shortTitleVi: "2. Giới thiệu gia đình",
    titleCn: "介绍家庭",
    description: "Luyện nói về quê quán, nơi ở, số thành viên, anh chị em và nghề nghiệp của bố mẹ cùng bản thân.",
    youtubeUrl: "https://youtu.be/rbLlUXT72C4?si=zJlBg9gOWrIgVn6-",
    youtubeId: "rbLlUXT72C4",
    isYoutubeShort: false,
    videoCaption: "Video mẫu tham khảo — Giới thiệu gia đình bằng tiếng Trung (介绍家庭)",
    dialogueQuestions: [
      {
        id: "fi_q1",
        hanzi: "你的老家在哪儿？",
        pinyin: "Nǐ de lǎojiā zài nǎr?",
        vietnamese: "Quê của bạn ở đâu?",
        sampleAnswer: {
          hanzi: "我的老家在河内。",
          pinyin: "Wǒ de lǎojiā zài Hénèi.",
          vietnamese: "Quê của tôi ở Hà Nội."
        },
        answerPattern: "我的老家在 + [Tên tỉnh/thành phố]。"
      },
      {
        id: "fi_q2",
        hanzi: "你住在哪儿？",
        pinyin: "Nǐ zhù zài nǎr?",
        vietnamese: "Bạn sống ở đâu?",
        sampleAnswer: {
          hanzi: "我现在住在河内。",
          pinyin: "Wǒ xiànzài zhù zài Hénèi.",
          vietnamese: "Hiện tại tôi sống ở Hà Nội."
        },
        answerPattern: "我住在 + [Địa điểm]。(VD: 我住在河内 / 胡志明市)"
      },
      {
        id: "fi_q3",
        hanzi: "你家有几口人？",
        pinyin: "Nǐ jiā yǒu jǐ kǒu rén?",
        vietnamese: "Nhà bạn có mấy người?",
        sampleAnswer: {
          hanzi: "我家有四口人：爸爸、妈妈、弟弟和我。",
          pinyin: "Wǒ jiā yǒu sì kǒu rén: bàba, māma, dìdi hé wǒ.",
          vietnamese: "Nhà tôi có 4 người: bố, mẹ, em trai và tôi."
        },
        answerPattern: "我家有 + [Số lượng] + 口人：……"
      },
      {
        id: "fi_q4",
        hanzi: "你有兄弟姐妹吗？",
        pinyin: "Nǐ yǒu xiōngdì jiěmèi ma?",
        vietnamese: "Bạn có anh chị em không?",
        sampleAnswer: {
          hanzi: "我有一个哥哥和一个妹妹。",
          pinyin: "Wǒ yǒu yí gè gēge hé yí gè mèimei.",
          vietnamese: "Tôi có một anh trai và một em gái."
        },
        answerPattern: "我有一个哥哥/姐姐/弟弟/妹妹。 / 我没有兄弟姐妹。"
      },
      {
        id: "fi_q5",
        hanzi: "你爸爸做什么工作？",
        pinyin: "Nǐ bàba zuò shénme gōngzuò?",
        vietnamese: "Bố bạn làm công việc gì?",
        sampleAnswer: {
          hanzi: "我爸爸是医生。",
          pinyin: "Wǒ bàba shì yīshēng.",
          vietnamese: "Bố tôi là bác sĩ."
        },
        answerPattern: "我爸爸是 + [Nghề nghiệp: 医生 / 老师 / 职员 / 司机]。"
      },
      {
        id: "fi_q6",
        hanzi: "你妈妈做什么工作？",
        pinyin: "Nǐ māma zuò shénme gōngzuò?",
        vietnamese: "Mẹ bạn làm công việc gì?",
        sampleAnswer: {
          hanzi: "我妈妈是老师。",
          pinyin: "Wǒ māma shì lǎoshī.",
          vietnamese: "Mẹ tôi là giáo viên."
        },
        answerPattern: "我妈妈是 + [Nghề nghiệp: 老师 / 医生 / 职员]。"
      },
      {
        id: "fi_q7",
        hanzi: "你工作了吗？",
        pinyin: "Nǐ gōngzuò le ma?",
        vietnamese: "Bạn đã đi làm chưa?",
        sampleAnswer: {
          hanzi: "我还没工作，我还是学生。",
          pinyin: "Wǒ hái méi gōngzuò, wǒ hái shì xuésheng.",
          vietnamese: "Tôi chưa đi làm, tôi vẫn là học sinh/sinh viên."
        },
        answerPattern: "我工作了，我是…… / 我还没工作，我是学生。"
      }
    ],
    monologue: {
      titleVi: "Giới thiệu gia đình",
      titleCn: "介绍家庭",
      promptGuide: "Hãy nói một đoạn tiếng Trung giới thiệu gia đình bạn (介绍家庭): quê quán, nơi đang sống, số thành viên, anh chị em, nghề nghiệp của bố mẹ và tình trạng học tập/công việc của bạn.",
      outlinePoints: [
        "Quê quán & nơi sinh sống hiện tại (我的老家在……，现在我住在……)",
        "Số người trong gia đình (我家有……口人)",
        "Giới thiệu anh chị em (我有一个…… / 我没有兄弟姐妹)",
        "Công việc của bố và mẹ (我爸爸是……，我妈妈是……)",
        "Tình trạng học tập/làm việc của bản thân & tình cảm gia đình (我爱我的家！)"
      ],
      sampleSpeech: {
        hanzi: "大家好，我来介绍一下我的家庭。我的老家在河内，我现在也住在河内。我家有四口人：爸爸、妈妈、妹妹和我。我爸爸是医生，我妈妈是老师。我还没工作，我现在是大学生。我很爱我的家人！",
        pinyin: "Dàjiā hǎo, wǒ lái jièshào yíxià wǒ de jiātíng. Wǒ de lǎojiā zài Hénèi, wǒ xiànzài yě zhù zài Hénèi. Wǒ jiā yǒu sì kǒu rén: bàba, māma, mèimei hé wǒ. Wǒ bàba shì yīshēng, wǒ māma shì lǎoshī. Wǒ hái méi gōngzuò, wǒ xiànzài shì dàxuéshēng. Wǒ hěn ài wǒ de jiārén!",
        vietnamese: "Chào mọi người, tôi xin giới thiệu một chút về gia đình mình. Quê tôi ở Hà Nội, hiện tại tôi cũng sống ở Hà Nội. Nhà tôi có 4 người: bố, mẹ, em gái và tôi. Bố tôi là bác sĩ, mẹ tôi là giáo viên. Tôi chưa đi làm, hiện tại tôi là sinh viên đại học. Tôi rất yêu gia đình mình!"
      }
    }
  },
  {
    id: "my_day",
    order: 3,
    titleVi: "Chủ đề 3: Một ngày của tôi",
    shortTitleVi: "3. Một ngày của tôi",
    titleCn: "我的一天",
    description: "Luyện diễn đạt thời gian biểu sinh hoạt hằng ngày từ sáng thức dậy, ăn sáng, đi học đến tối đi ngủ.",
    youtubeUrl: "https://youtu.be/FjF8beCbN-E?si=DwsoCvwrT-1fLyde",
    youtubeId: "FjF8beCbN-E",
    isYoutubeShort: false,
    videoCaption: "Video mẫu tham khảo — Kể về một ngày của tôi bằng tiếng Trung (我的一天)",
    dialogueQuestions: [
      {
        id: "md_q1",
        hanzi: "你几点起床？",
        pinyin: "Nǐ jǐ diǎn qǐchuáng?",
        vietnamese: "Bạn thức dậy lúc mấy giờ?",
        sampleAnswer: {
          hanzi: "我早上六点半起床。",
          pinyin: "Wǒ zǎoshang liù diǎn bàn qǐchuáng.",
          vietnamese: "Tôi thức dậy lúc 6 giờ rưỡi sáng."
        },
        answerPattern: "我早上 + [Giờ] + 起床。"
      },
      {
        id: "md_q2",
        hanzi: "早饭你吃什么？",
        pinyin: "Zǎofàn nǐ chī shénme?",
        vietnamese: "Bữa sáng bạn ăn gì?",
        sampleAnswer: {
          hanzi: "早饭我吃面包，喝牛奶。",
          pinyin: "Zǎofàn wǒ chī miànbāo, hē niúnǎi.",
          vietnamese: "Bữa sáng tôi ăn bánh mì và uống sữa."
        },
        answerPattern: "早饭我吃 + [Món ăn] + （喝 + [Đồ uống]）。"
      },
      {
        id: "md_q3",
        hanzi: "你几点去学校？",
        pinyin: "Nǐ jǐ diǎn qù xuéxiào?",
        vietnamese: "Bạn đến trường lúc mấy giờ?",
        sampleAnswer: {
          hanzi: "我七点半去学校。",
          pinyin: "Wǒ qī diǎn bàn qù xuéxiào.",
          vietnamese: "Tôi đến trường lúc 7 giờ rưỡi."
        },
        answerPattern: "我 + [Giờ] + 去学校。"
      },
      {
        id: "md_q4",
        hanzi: "你几点下课？",
        pinyin: "Nǐ jǐ diǎn xiàkè?",
        vietnamese: "Bạn tan học lúc mấy giờ?",
        sampleAnswer: {
          hanzi: "我中午十一点半下课。",
          pinyin: "Wǒ zhōngwǔ shíyī diǎn bàn xiàkè.",
          vietnamese: "Tôi tan học lúc 11 giờ rưỡi trưa."
        },
        answerPattern: "我 + [Giờ] + 下课。"
      },
      {
        id: "md_q5",
        hanzi: "下午你做什么？",
        pinyin: "Xiàwǔ nǐ zuò shénme?",
        vietnamese: "Buổi chiều bạn làm gì?",
        sampleAnswer: {
          hanzi: "下午我在家看书、学习汉语。",
          pinyin: "Xiàwǔ wǒ zài jiā kànshū, xuéxí Hànyǔ.",
          vietnamese: "Buổi chiều tôi ở nhà đọc sách và học tiếng Trung."
        },
        answerPattern: "下午我 + [Hoạt động: 看书 / 上课 / 去图书馆 / 工作]。"
      },
      {
        id: "md_q6",
        hanzi: "你几点回到家？",
        pinyin: "Nǐ jǐ diǎn huídào jiā?",
        vietnamese: "Bạn về đến nhà lúc mấy giờ?",
        sampleAnswer: {
          hanzi: "我下午五点半回到家。",
          pinyin: "Wǒ xiàwǔ wǔ diǎn bàn huídào jiā.",
          vietnamese: "Tôi về đến nhà lúc 5 giờ rưỡi chiều."
        },
        answerPattern: "我下午 + [Giờ] + 回到家。"
      },
      {
        id: "md_q7",
        hanzi: "你几点吃晚饭？",
        pinyin: "Nǐ jǐ diǎn chī wǎnfàn?",
        vietnamese: "Bạn ăn tối lúc mấy giờ?",
        sampleAnswer: {
          hanzi: "我晚上七点吃晚饭。",
          pinyin: "Wǒ wǎnshang qī diǎn chī wǎnfàn.",
          vietnamese: "Tôi ăn tối lúc 7 giờ tối."
        },
        answerPattern: "我晚上 + [Giờ] + 吃晚饭。"
      },
      {
        id: "md_q8",
        hanzi: "吃完饭后你做什么？",
        pinyin: "Chī wán fàn hòu nǐ zuò shénme?",
        vietnamese: "Sau khi ăn cơm xong bạn làm gì?",
        sampleAnswer: {
          hanzi: "吃完饭后我看电视，然后写汉字。",
          pinyin: "Chī wán fàn hòu wǒ kàn diànshì, ránhòu xiě Hànzì.",
          vietnamese: "Sau khi ăn cơm xong tôi xem tivi, sau đó viết chữ Hán."
        },
        answerPattern: "吃完饭后我 + [Hoạt động: 看电视 / 听音乐 / 学习汉语]。"
      },
      {
        id: "md_q9",
        hanzi: "你几点睡觉？",
        pinyin: "Nǐ jǐ diǎn shuìjiào?",
        vietnamese: "Bạn đi ngủ lúc mấy giờ?",
        sampleAnswer: {
          hanzi: "我晚上十一点睡觉。",
          pinyin: "Wǒ wǎnshang shíyī diǎn shuìjiào.",
          vietnamese: "Tôi đi ngủ lúc 11 giờ tối."
        },
        answerPattern: "我晚上 + [Giờ] + 睡觉。"
      }
    ],
    monologue: {
      titleVi: "Một ngày của tôi",
      titleCn: "我的一天",
      promptGuide: "Hãy kể lại một ngày của bạn bằng tiếng Trung (我的一天) theo trình tự thời gian từ sáng đến tối: thức dậy, ăn sáng, đi học/đi làm, buổi chiều, về nhà, ăn tối và đi ngủ.",
      outlinePoints: [
        "Buổi sáng thức dậy & ăn sáng (我每天早上……起床，早饭我吃……)",
        "Giờ đi học/đi làm & giờ tan học (……去学校，……下课)",
        "Hoạt động buổi chiều & giờ về nhà (下午我……，……回到家)",
        "Giờ ăn tối & hoạt động sau bữa tối (晚上……吃晚饭，吃完饭后我……)",
        "Giờ đi ngủ (我晚上……睡觉。我的一天很忙，也很开心！)"
      ],
      sampleSpeech: {
        hanzi: "我每天早上六点半起床。七点我吃早饭，早饭我吃面包，喝一杯牛奶。七点半我去学校上课，十一点半下课。下午我在图书馆学习汉语，五点半回到家。晚上七点我和家人一起吃晚饭。吃完饭后，我看电视、写汉字。晚上十一点我睡觉。",
        pinyin: "Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng. Qī diǎn wǒ chī zǎofàn, zǎofàn wǒ chī miànbāo, hē yì bēi niúnǎi. Qī diǎn bàn wǒ qù xuéxiào shàngkè, shíyī diǎn bàn xiàkè. Xiàwǔ wǒ zài túshūguǎn xuéxí Hànyǔ, wǔ diǎn bàn huídào jiā. Wǎnshang qī diǎn wǒ hé jiārén yìqǐ chī wǎnfàn. Chī wán fàn hòu, wǒ kàn diànshì, xiě Hànzì. Wǎnshang shíyī diǎn wǒ shuìjiào.",
        vietnamese: "Mỗi sáng tôi thức dậy lúc 6 giờ rưỡi. 7 giờ tôi ăn sáng, bữa sáng tôi ăn bánh mì và uống một cốc sữa. 7 giờ rưỡi tôi đến trường lên lớp, 11 giờ rưỡi tan học. Buổi chiều tôi học tiếng Trung ở thư viện, 5 giờ rưỡi về đến nhà. 7 giờ tối tôi ăn tối cùng gia đình. Sau khi ăn xong, tôi xem tivi và viết chữ Hán. 11 giờ tối tôi đi ngủ."
      }
    }
  },
  {
    id: "shopping",
    order: 4,
    titleVi: "Chủ đề 4: Mua bán",
    shortTitleVi: "4. Mua bán",
    titleCn: "我去超市",
    description: "Thực hành nói về việc đi siêu thị cùng bạn bè, mua trái cây/đồ dùng, nhận xét giá cả và tổng số tiền đã chi.",
    youtubeUrl: "https://youtu.be/J4JgqQgdlZQ?si=9ZC9NlQz3EX0ayge",
    youtubeId: "J4JgqQgdlZQ",
    isYoutubeShort: false,
    videoCaption: "Video mẫu tham khảo — Đi siêu thị & Mua bán bằng tiếng Trung (我去超市)",
    dialogueQuestions: [
      {
        id: "sh_q1",
        hanzi: "今天你和谁去超市？",
        pinyin: "Jīntiān nǐ hé shéi qù chāoshì?",
        vietnamese: "Hôm nay bạn đi siêu thị với ai?",
        sampleAnswer: {
          hanzi: "今天我和我的朋友一起去超市。",
          pinyin: "Jīntiān wǒ hé wǒ de péngyou yìqǐ qù chāoshì.",
          vietnamese: "Hôm nay tôi đi siêu thị cùng bạn của tôi."
        },
        answerPattern: "今天我和 + [Người đi cùng: 朋友 / 妈妈 / 姐姐] + 去超市。"
      },
      {
        id: "sh_q2",
        hanzi: "你去超市买什么？",
        pinyin: "Nǐ qù chāoshì mǎi shénme?",
        vietnamese: "Bạn đi siêu thị mua gì?",
        sampleAnswer: {
          hanzi: "我去超市买苹果和牛奶。",
          pinyin: "Wǒ qù chāoshì mǎi píngguǒ hé niúnǎi.",
          vietnamese: "Tôi đi siêu thị mua táo và sữa."
        },
        answerPattern: "我去超市买 + [Đồ mua: 水果 / 苹果 / 牛奶 / 茶]。"
      },
      {
        id: "sh_q3",
        hanzi: "你的朋友买什么？",
        pinyin: "Nǐ de péngyou mǎi shénme?",
        vietnamese: "Bạn của bạn mua gì?",
        sampleAnswer: {
          hanzi: "我的朋友买了一本书和两杯茶。",
          pinyin: "Wǒ de péngyou mǎi le yì běn shū hé liǎng bēi chá.",
          vietnamese: "Bạn của tôi đã mua một quyển sách và hai cốc trà."
        },
        answerPattern: "我的朋友买了 + [Đồ bạn mua]。"
      },
      {
        id: "sh_q4",
        hanzi: "你觉得苹果贵吗？",
        pinyin: "Nǐ juéde píngguǒ guì ma?",
        vietnamese: "Bạn thấy táo có đắt không?",
        sampleAnswer: {
          hanzi: "我觉得苹果不贵，很便宜，也很好吃。",
          pinyin: "Wǒ juéde píngguǒ bú guì, hěn piányi, yě hěn hǎochī.",
          vietnamese: "Tôi thấy táo không đắt, rất rẻ và cũng rất ngon."
        },
        answerPattern: "我觉得苹果 + [不贵 / 很贵 / 有点儿贵]。"
      },
      {
        id: "sh_q5",
        hanzi: "你一共花了多少钱？",
        pinyin: "Nǐ yígòng huā le duōshao qián?",
        vietnamese: "Bạn tổng cộng đã tiêu bao nhiêu tiền?",
        sampleAnswer: {
          hanzi: "我一共花了五十块钱。",
          pinyin: "Wǒ yígòng huā le wǔshí kuài qián.",
          vietnamese: "Tôi tổng cộng đã tiêu 50 đồng tệ."
        },
        answerPattern: "我一共花了 + [Số tiền] + 块钱。"
      }
    ],
    monologue: {
      titleVi: "Tôi đi siêu thị",
      titleCn: "我去超市",
      promptGuide: "Hãy kể lại chuyến đi siêu thị của bạn bằng tiếng Trung (我去超市): đi cùng ai, bạn mua những gì, bạn của bạn mua gì, giá táo có đắt không và tổng cộng bạn tiêu hết bao nhiêu tiền.",
      outlinePoints: [
        "Thời gian & người đi siêu thị cùng (今天下午我和朋友去超市)",
        "Những món đồ bạn mua (我想买……，我买了……)",
        "Món đồ bạn của bạn mua (我的朋友买了……)",
        "Cảm nhận về giá cả (我觉得苹果不贵 / 有点儿贵)",
        "Tổng số tiền đã chi & cảm xúc (我一共花了……块钱，我们都很高兴！)"
      ],
      sampleSpeech: {
        hanzi: "今天下午，我和我的好朋友一起去超市买东西。我买了两斤苹果和一盒牛奶。我的朋友买了一些水果和一杯茶。我觉得这里的苹果不贵，也很新鲜、很好吃。今天我一共花了五十块钱，我们都很开心！",
        pinyin: "Jīntiān xiàwǔ, wǒ hé wǒ de hǎo péngyou yìqǐ qù chāoshì mǎi dōngxi. Wǒ mǎi le liǎng jīn píngguǒ hé yì hé niúnǎi. Wǒ de péngyou mǎi le yìxiē shuǐguǒ hé yì bēi chá. Wǒ juéde zhèlǐ de píngguǒ bú guì, yě hěn xīnxiān, hěn hǎochī. Jīntiān wǒ yígòng huā le wǔshí kuài qián, wǒmen dōu hěn kāixīn!",
        vietnamese: "Chiều nay, tôi cùng bạn thân đi siêu thị mua đồ. Tôi đã mua 2 cân táo và 1 hộp sữa. Bạn tôi mua một ít hoa quả và một cốc trà. Tôi thấy táo ở đây không đắt, lại rất tươi và ngon. Hôm nay tôi tổng cộng tiêu hết 50 tệ, chúng tôi đều rất vui!"
      }
    }
  },
  {
    id: "learning_chinese",
    order: 5,
    titleVi: "Chủ đề 5: Tôi học tiếng Trung",
    shortTitleVi: "5. Tôi học tiếng Trung",
    titleCn: "我在学习汉语",
    description: "Luyện nói ngày tháng, giờ giấc, vị trí hiện tại, hành động đang làm (在/正在) và cảm nhận khi học tiếng Trung.",
    youtubeUrl: "https://youtu.be/WAoImkndeHM?si=v2SYLXaYNL28wDY0",
    youtubeId: "WAoImkndeHM",
    isYoutubeShort: false,
    videoCaption: "Video mẫu tham khảo — Tôi đang học tiếng Trung (我在学习汉语)",
    dialogueQuestions: [
      {
        id: "lc_q1",
        hanzi: "今天是几月几号？",
        pinyin: "Jīntiān shì jǐ yuè jǐ hào?",
        vietnamese: "Hôm nay là ngày mấy tháng mấy?",
        sampleAnswer: {
          hanzi: "今天是十月十五号。",
          pinyin: "Jīntiān shì shí yuè shíwǔ hào.",
          vietnamese: "Hôm nay là ngày 15 tháng 10."
        },
        answerPattern: "今天是 + [Tháng] + 月 + [Ngày] + 号。"
      },
      {
        id: "lc_q2",
        hanzi: "现在几点？",
        pinyin: "Xiànzài jǐ diǎn?",
        vietnamese: "Bây giờ là mấy giờ?",
        sampleAnswer: {
          hanzi: "现在是晚上八点。",
          pinyin: "Xiànzài shì wǎnshang bā diǎn.",
          vietnamese: "Bây giờ là 8 giờ tối."
        },
        answerPattern: "现在是 + [Buổi] + [Giờ] + 点（半 / ……分）。"
      },
      {
        id: "lc_q3",
        hanzi: "你现在在哪儿？",
        pinyin: "Nǐ xiànzài zài nǎr?",
        vietnamese: "Bây giờ bạn đang ở đâu?",
        sampleAnswer: {
          hanzi: "我现在在家里。",
          pinyin: "Wǒ xiànzài zài jiā lǐ.",
          vietnamese: "Bây giờ tôi đang ở nhà."
        },
        answerPattern: "我现在在 + [Địa điểm: 家 / 学校 / 图书馆 / 公司]。"
      },
      {
        id: "lc_q4",
        hanzi: "你在做什么？",
        pinyin: "Nǐ zài zuò shénme?",
        vietnamese: "Bạn đang làm gì thế?",
        sampleAnswer: {
          hanzi: "我正在学习汉语呢。",
          pinyin: "Wǒ zhèngzài xuéxí Hànyǔ ne.",
          vietnamese: "Tôi đang học tiếng Trung đây."
        },
        answerPattern: "我在 / 正在 + [Động từ: 学习汉语 / 写汉字 / 听录音] + 呢。"
      },
      {
        id: "lc_q5",
        hanzi: "你喜欢学习汉语吗？",
        pinyin: "Nǐ xǐhuan xuéxí Hànyǔ ma?",
        vietnamese: "Bạn có thích học tiếng Trung không?",
        sampleAnswer: {
          hanzi: "我很喜欢学习汉语。",
          pinyin: "Wǒ hěn xǐhuan xuéxí Hànyǔ.",
          vietnamese: "Tôi rất thích học tiếng Trung."
        },
        answerPattern: "我很喜欢学习汉语，因为……"
      },
      {
        id: "lc_q6",
        hanzi: "那你觉得汉语难吗？",
        pinyin: "Nà nǐ juéde Hànyǔ nán ma?",
        vietnamese: "Vậy bạn thấy tiếng Trung có khó không?",
        sampleAnswer: {
          hanzi: "我觉得汉字有一点儿难，但是说话不太难，很有意思。",
          pinyin: "Wǒ juéde Hànzì yǒu yìdiǎnr nán, dànshì shuōhuà bú tài nán, hěn yǒu yìsi.",
          vietnamese: "Tôi thấy chữ Hán hơi khó một chút, nhưng nói chuyện thì không khó lắm, rất thú vị."
        },
        answerPattern: "我觉得汉语 + [不太难 / 有一点儿难，但是很有意思]。"
      }
    ],
    monologue: {
      titleVi: "Tôi đang học tiếng Trung",
      titleCn: "我在学习汉语",
      promptGuide: "Hãy nói một bài ngắn bằng tiếng Trung với chủ đề “我在学习汉语”: nêu ngày tháng hôm nay, mấy giờ, bạn đang ở đâu, đang làm gì, có thích học tiếng Trung không và cảm nhận độ khó của tiếng Trung.",
      outlinePoints: [
        "Ngày tháng & thời gian hiện tại (今天是……月……号，现在是……点)",
        "Địa điểm hiện tại (我现在在家里 / 学校)",
        "Hành động đang làm với 在 / 正在……呢 (我正在学习汉语、写汉字呢)",
        "Sở thích học tiếng Trung (我很喜欢学习汉语)",
        "Cảm nhận khó hay dễ & mục tiêu (我觉得汉语有一点儿难，但是很有意思！)"
      ],
      sampleSpeech: {
        hanzi: "大家好！今天是十月十五号，现在是晚上八点。我现在在家里，我正在学习汉语和练习说话呢。我很喜欢学习汉语，因为中国文化很有意思。我觉得写汉字有一点儿难，但是多听多说就不太难。我要好好学习汉语！",
        pinyin: "Dàjiā hǎo! Jīntiān shì shí yuè shíwǔ hào, xiànzài shì wǎnshang bā diǎn. Wǒ xiànzài zài jiā lǐ, wǒ zhèngzài xuéxí Hànyǔ hé liànxí shuōhuà ne. Wǒ hěn xǐhuan xuéxí Hànyǔ, yīnwèi Zhōngguó wénhuà hěn yǒu yìsi. Wǒ juéde xiě Hànzì yǒu yìdiǎnr nán, dànshì duō tīng duō shuō jiù bú tài nán. Wǒ yào hǎohǎo xuéxí Hànyǔ!",
        vietnamese: "Chào mọi người! Hôm nay là ngày 15 tháng 10, bây giờ là 8 giờ tối. Hiện tại tôi đang ở nhà, tôi đang học tiếng Trung và luyện nói đây. Tôi rất thích học tiếng Trung vì văn hóa Trung Quốc rất thú vị. Tôi thấy viết chữ Hán hơi khó một chút, nhưng nghe nhiều nói nhiều thì không quá khó. Tôi sẽ chăm chỉ học tiếng Trung!"
      }
    }
  }
];
const SHADOWING_EXERCISES = [
  {
    id: "sh_climbing",
    title: "Bài chính (Video YouTube): Đoạn văn Leo núi (爬山)",
    level: "HSK 1 · Chuẩn Video Shadowing",
    duration: "Video + 6 câu luyện đuổi",
    theme: "Leo núi · 爬山 (Páshān)",
    youtubeUrl: "https://youtu.be/YHS6Q3dHx-I?si=FD7CfZZVnNl_xySf",
    youtubeId: "YHS6Q3dHx-I",
    videoNote: "Xem và nghe trực tiếp video gốc [HSK 1] Luyện nghe tiếng Trung - Shadowing Đoạn văn: Leo núi, sau đó luyện nhại giọng từng câu hoặc cả đoạn bên dưới.",
    lines: [
      {
        hanzi: "星期六，爸爸带着小儿子爬山。",
        rhythmGuide: "星期六 / 爸爸带着小儿子 / 爬山。",
        pinyin: "Xīngqīliù, bàba dàizhe xiǎo érzi páshān.",
        vietnamese: "Thứ Bảy, bố đưa cậu con trai nhỏ đi leo núi."
      },
      {
        hanzi: "他们花了三个小时，爬到了山顶。",
        rhythmGuide: "他们花了 / 三个小时 / 爬到了山顶。",
        pinyin: "Tāmen huā le sān gè xiǎoshí, pádào le shāndǐng.",
        vietnamese: "Họ đã mất ba tiếng đồng hồ để leo lên đến đỉnh núi."
      },
      {
        hanzi: "山顶的风景很美，山顶的空气很清新。",
        rhythmGuide: "山顶的风景 / 很美，/ 山顶的空气 / 很清新。",
        pinyin: "Shāndǐng de fēngjǐng hěn měi, shāndǐng de kōngqì hěn qīngxīn.",
        vietnamese: "Phong cảnh trên đỉnh núi rất đẹp, không khí trên đỉnh núi rất trong lành."
      },
      {
        hanzi: "爸爸说：“看，山下的景色多好！”",
        rhythmGuide: "爸爸说：“看，/ 山下的景色 / 多好！”",
        pinyin: "Bàba shuō: “Kàn, shānxià de jǐngsè duō hǎo!”",
        vietnamese: "Bố nói: “Nhìn xem, cảnh sắc dưới núi đẹp biết bao!”"
      },
      {
        hanzi: "儿子说：“爸爸，山下的景色那么好，",
        rhythmGuide: "儿子说：“爸爸，/ 山下的景色 / 那么好，",
        pinyin: "Érzi shuō: “Bàba, shānxià de jǐngsè nàme hǎo,",
        vietnamese: "Con trai nói: “Bố ơi, cảnh sắc dưới núi đẹp như thế,"
      },
      {
        hanzi: "我们为什么要花那么多时间爬上来呢？”",
        rhythmGuide: "我们为什么 / 要花那么多时间 / 爬上来呢？”",
        pinyin: "wǒmen wèishénme yào huā nàme duō shíjiān pá shànglái ne?”",
        vietnamese: "tại sao chúng ta lại phải tốn nhiều thời gian như vậy để leo lên đây ạ?”"
      }
    ],
    keyVocabulary: [
      { hanzi: "星期六", pinyin: "xīngqīliù", meaningVi: "Thứ Bảy" },
      { hanzi: "带着", pinyin: "dàizhe", meaningVi: "dẫn theo, mang theo" },
      { hanzi: "爬山", pinyin: "páshān", meaningVi: "leo núi" },
      { hanzi: "花时间", pinyin: "huā shíjiān", meaningVi: "tốn thời gian" },
      { hanzi: "山顶", pinyin: "shāndǐng", meaningVi: "đỉnh núi" },
      { hanzi: "风景 / 景色", pinyin: "fēngjǐng / jǐngsè", meaningVi: "phong cảnh / cảnh sắc" },
      { hanzi: "空气", pinyin: "kōngqì", meaningVi: "không khí" },
      { hanzi: "清新", pinyin: "qīngxīn", meaningVi: "trong lành, tươi mát" },
      { hanzi: "山下", pinyin: "shānxià", meaningVi: "dưới chân núi" },
      { hanzi: "为什么", pinyin: "wèishénme", meaningVi: "tại sao" }
    ],
    quickQuiz: [
      {
        id: "sh_q_climb_1",
        questionVi: "1. Hai bố con đi leo núi vào thứ mấy?",
        options: ["Thứ Sáu (星期五)", "Thứ Bảy (星期六)", "Chủ Nhật (星期日)"],
        correct: "Thứ Bảy (星期六)",
        explanation: "Câu đầu tiên nói rõ: 星期六，爸爸带着小儿子爬山 (Thứ Bảy, bố đưa con trai nhỏ đi leo núi)."
      },
      {
        id: "sh_q_climb_2",
        questionVi: "2. Họ đã mất bao lâu để leo lên đến đỉnh núi?",
        options: ["2 tiếng (两个小时)", "3 tiếng (三个小时)", "4 tiếng (四个小时)"],
        correct: "3 tiếng (三个小时)",
        explanation: "Trong đoạn văn có câu: 他们花了三个小时，爬到了山顶。"
      },
      {
        id: "sh_q_climb_3",
        questionVi: "3. Vì sao câu hỏi của cậu con trai lại hài hước?",
        options: [
          "Vì cậu bé không thích leo núi vào Thứ Bảy",
          "Vì bố khen cảnh dưới núi đẹp, nên cậu bé thắc mắc sao phải tốn công leo lên đỉnh",
          "Vì trên đỉnh núi không có không khí trong lành"
        ],
        correct: "Vì bố khen cảnh dưới núi đẹp, nên cậu bé thắc mắc sao phải tốn công leo lên đỉnh",
        explanation: "Bố khen “山下的景色多好” (cảnh dưới núi đẹp quá), nên con trai hỏi ngây thơ sao không ở dưới mà lại tốn công leo lên!"
      }
    ]
  },
  {
    id: "sh_1",
    title: "Bài thêm 1: Cuộc gặp gỡ bên tường hoa Cố Cung",
    level: "Khởi đầu (Cực dễ)",
    duration: "25s",
    theme: "Gặp gỡ & Kết bạn",
    lines: [
      { hanzi: "你好！这里的玉兰花真美。", rhythmGuide: "你好！/ 这里的玉兰花 / 真美。", pinyin: "Nǐ hǎo! Zhèlǐ de yùlánhuā zhēn měi.", vietnamese: "Chào bạn! Hoa mộc lan ở đây đẹp thật đấy." },
      { hanzi: "是啊，红墙白花，非常漂亮。", rhythmGuide: "是啊，/ 红墙白花，/ 非常漂亮。", pinyin: "Shì a, hóng qiáng bái huā, fēicháng piàoliang.", vietnamese: "Đúng vậy, tường đỏ hoa trắng, vô cùng xinh đẹp." },
      { hanzi: "你是第一次来故宫吗？", rhythmGuide: "你是 / 第一次 / 来故宫吗？", pinyin: "Nǐ shì dì-yī cì lái Gùgōng ma?", vietnamese: "Bạn là lần đầu tiên tới Cố Cung à?" },
      { hanzi: "是的，我太喜欢这里了！", rhythmGuide: "是的，/ 我太喜欢 / 这里了！", pinyin: "Shì de, wǒ tài xǐhuan zhèlǐ le!", vietnamese: "Đúng vậy, mình thích nơi này quá đi thôi!" }
    ]
  },
  {
    id: "sh_2",
    title: "Bài thêm 2: Hỏi thăm thời gian & Hẹn uống trà",
    level: "Căn bản (HSK 1)",
    duration: "30s",
    theme: "Thời gian & Hẹn hò",
    lines: [
      { hanzi: "请问，现在几点了？", rhythmGuide: "请问，/ 现在 / 几点了？", pinyin: "Qǐngwèn, xiànzài jǐ diǎn le?", vietnamese: "Xin hỏi, bây giờ là mấy giờ rồi?" },
      { hanzi: "现在下午两点半。", rhythmGuide: "现在 / 下午 / 两点半。", pinyin: "Xiànzài xiàwǔ liǎng diǎn bàn.", vietnamese: "Bây giờ là 2 giờ rưỡi chiều." },
      { hanzi: "下午你想去喝茶吗？", rhythmGuide: "下午 / 你想去 / 喝茶吗？", pinyin: "Xiàwǔ nǐ xiǎng qù hē chá ma?", vietnamese: "Chiều nay bạn có muốn đi uống trà không?" },
      { hanzi: "好啊，我们三点见！", rhythmGuide: "好啊，/ 我们 / 三点见！", pinyin: "Hǎo a, wǒmen sān diǎn jiàn!", vietnamese: "Được chứ, chúng mình hẹn gặp lúc 3 giờ nhé!" }
    ]
  },
  {
    id: "sh_3",
    title: "Bài thêm 3: Gia đình ấm áp & Con số yêu thương",
    level: "Căn bản (HSK 1)",
    duration: "35s",
    theme: "Gia đình & Cuộc sống",
    lines: [
      { hanzi: "你家有几口人？", rhythmGuide: "你家 / 有几口人？", pinyin: "Nǐ jiā yǒu jǐ kǒu rén?", vietnamese: "Nhà bạn có mấy người?" },
      { hanzi: "我家有三口人：爸爸、妈妈和我。", rhythmGuide: "我家有三口人：/ 爸爸、妈妈 / 和我。", pinyin: "Wǒ jiā yǒu sān kǒu rén: bàba, māma hé wǒ.", vietnamese: "Nhà tôi có 3 người: bố, mẹ và tôi." },
      { hanzi: "你爸爸妈妈身体好吗？", rhythmGuide: "你爸爸妈妈 / 身体好吗？", pinyin: "Nǐ bàba māma shēntǐ hǎo ma?", vietnamese: "Bố mẹ bạn sức khỏe có tốt không?" },
      { hanzi: "他们身体都很好，谢谢你！", rhythmGuide: "他们身体 / 都很好，/ 谢谢你！", pinyin: "Tāmen shēntǐ dōu hěn hǎo, xièxie nǐ!", vietnamese: "Họ sức khỏe đều rất tốt, cảm ơn bạn nhé!" }
    ]
  }
];
const LISTENING_QUESTIONS = [
  {
    id: "lq_1",
    type: "true_false",
    audioText: "王老师是汉语老师。",
    pinyin: "Wáng lǎoshī shì Hànyǔ lǎoshī.",
    vietnamese: "Thầy Vương là giáo viên tiếng Trung.",
    promptVi: 'Nghe audio và phán đoán: Câu "Thầy Vương dạy tiếng Anh" là Đúng hay Sai?',
    correctAnswer: false,
    explanation: 'Trong audio nói rõ "王老师是汉语老师" (Thầy Vương là giáo viên tiếng Trung), không phải giáo viên tiếng Anh.'
  },
  {
    id: "lq_2",
    type: "choice",
    audioText: "今天星期四，明天星期五。",
    pinyin: "Jīntiān xīngqīsì, míngtiān xīngqīwǔ.",
    vietnamese: "Hôm nay thứ Năm, ngày mai thứ Sáu.",
    promptVi: "Nghe đoạn ghi âm và cho biết: Ngày mai là thứ mấy?",
    options: ["Thứ Năm (星期四)", "Thứ Sáu (星期五)", "Thứ Bảy (星期六)", "Chủ Nhật (星期天)"],
    correctAnswer: "Thứ Sáu (星期五)",
    explanation: 'Trong audio có câu: "明天星期五" (Ngày mai là thứ Sáu).'
  },
  {
    id: "lq_3",
    type: "choice",
    audioText: "这个苹果二十块钱。",
    pinyin: "Zhège píngguǒ èrshí kuài qián.",
    vietnamese: "Quả táo này 20 đồng tệ.",
    promptVi: "Nghe đoạn ghi âm và cho biết: Quả táo có giá bao nhiêu tiền?",
    options: ["12 đồng tệ", "20 đồng tệ", "2 đồng tệ", "28 đồng tệ"],
    correctAnswer: "20 đồng tệ",
    explanation: 'Từ khóa "二十块钱" (èrshí kuài qián) tức là 20 tệ.'
  },
  {
    id: "lq_4",
    type: "true_false",
    audioText: "我不会做中国菜。",
    pinyin: "Wǒ bú huì zuò Zhōngguó cài.",
    vietnamese: "Tôi không biết nấu món ăn Trung Quốc.",
    promptVi: "Nghe audio và phán đoán: Người nói biết nấu món Trung Quốc. Đúng hay Sai?",
    correctAnswer: false,
    explanation: 'Người nói dùng từ phủ định "不会做" (không biết làm/nấu).'
  },
  {
    id: "lq_5",
    type: "fill_word",
    audioText: "我想喝茶。",
    pinyin: "Wǒ xiǎng hē chá.",
    vietnamese: "Tôi muốn uống trà.",
    promptVi: 'Nghe audio và chọn từ còn thiếu trong câu: "我想 ___ 茶。"',
    options: ["喝 (hē - uống)", "吃 (chī - ăn)", "买 (mǎi - mua)", "做 (zuò - làm)"],
    correctAnswer: "喝 (hē - uống)",
    explanation: "Với đồ uống như trà (茶), động từ chuẩn xác là 喝 (hē)."
  },
  {
    id: "lq_6",
    type: "choice",
    audioText: "现在下午两点三十分。",
    pinyin: "Xiànzài xiàwǔ liǎng diǎn sānshí fēn.",
    vietnamese: "Bây giờ là 2 giờ 30 phút chiều.",
    promptVi: "Nghe audio và cho biết bây giờ là mấy giờ?",
    options: ["2 giờ 30 phút chiều", "3 giờ 20 phút chiều", "2 giờ sáng", "12 giờ trưa"],
    correctAnswer: "2 giờ 30 phút chiều",
    explanation: "两点三十分 = 2 giờ 30 phút (hai giờ rưỡi)."
  }
];
const LISTENING_TRANSLATIONS = [
  {
    id: "tr_1",
    categoryVi: "Chào hỏi & Làm quen",
    categoryCn: "问候相识",
    audioText: "很高兴认识你！",
    pinyin: "Hěn gāoxìng rènshi nǐ!",
    vietnameseMeaning: "Rất vui được làm quen với bạn!",
    alternativeTranslations: ["Rất vui được quen biết bạn", "Rất hân hạnh được biết bạn"],
    glossary: [
      { hanzi: "很", pinyin: "hěn", meaningVi: "rất" },
      { hanzi: "高兴", pinyin: "gāoxìng", meaningVi: "vui mừng, phấn khởi" },
      { hanzi: "认识", pinyin: "rènshi", meaningVi: "quen biết, nhận biết" },
      { hanzi: "你", pinyin: "nǐ", meaningVi: "bạn, anh, chị" }
    ],
    mcqOptions: [
      "Rất vui được làm quen với bạn!",
      "Hẹn gặp lại bạn vào ngày mai!",
      "Bạn có khỏe không?",
      "Cảm ơn bạn rất nhiều!"
    ],
    correctOptionIndex: 0,
    culturalNote: "Câu nói lịch thiệp cửa miệng khi gặp một người bạn mới trong văn hóa giao tiếp Trung Hoa."
  },
  {
    id: "tr_2",
    categoryVi: "Mua sắm & Giá cả",
    categoryCn: "购物问价",
    audioText: "这个多少钱一块？",
    pinyin: "Zhège duōshao qián yí kuài?",
    vietnameseMeaning: "Cái này bao nhiêu tiền một cái/miếng?",
    alternativeTranslations: ["Cái này bao nhiêu tiền một cái", "Cái này giá bao nhiêu một miếng"],
    glossary: [
      { hanzi: "这个", pinyin: "zhège", meaningVi: "cái này" },
      { hanzi: "多少", pinyin: "duōshao", meaningVi: "bao nhiêu" },
      { hanzi: "钱", pinyin: "qián", meaningVi: "tiền" },
      { hanzi: "一块", pinyin: "yí kuài", meaningVi: "một miếng / một khối" }
    ],
    mcqOptions: [
      "Cái này bao nhiêu tiền một cái/miếng?",
      "Bạn muốn mua bao nhiêu quả táo?",
      "Tôi không có đủ tiền.",
      "Cái kia đắt quá rồi!"
    ],
    correctOptionIndex: 0,
    culturalNote: "Từ 多少钱 (duōshao qián) là cụm từ vàng khi đi chợ hoặc mua đồ ở Trung Quốc."
  },
  {
    id: "tr_3",
    categoryVi: "Ăn uống & Nhà hàng",
    categoryCn: "餐饮点餐",
    audioText: "我想喝一杯热茶。",
    pinyin: "Wǒ xiǎng hē yì bēi rè chá.",
    vietnameseMeaning: "Tôi muốn uống một tách trà nóng.",
    alternativeTranslations: ["Tôi muốn uống một ly trà nóng", "Mình muốn uống một cốc trà nóng"],
    glossary: [
      { hanzi: "我", pinyin: "wǒ", meaningVi: "tôi, mình" },
      { hanzi: "想", pinyin: "xiǎng", meaningVi: "muốn" },
      { hanzi: "喝", pinyin: "hē", meaningVi: "uống" },
      { hanzi: "一杯", pinyin: "yì bēi", meaningVi: "một ly, một tách" },
      { hanzi: "热", pinyin: "rè", meaningVi: "nóng" },
      { hanzi: "茶", pinyin: "chá", meaningVi: "trà" }
    ],
    mcqOptions: [
      "Tôi muốn uống một tách trà nóng.",
      "Tôi muốn ăn một bát cơm trắng.",
      "Món ăn này cay quá.",
      "Trà này không ngon chút nào."
    ],
    correctOptionIndex: 0,
    culturalNote: "Người Trung Quốc có thói quen uống nước ấm hoặc trà nóng (热茶) để tốt cho khí huyết."
  },
  {
    id: "tr_4",
    categoryVi: "Thời gian & Lịch trình",
    categoryCn: "时间约定",
    audioText: "明天下午三点见。",
    pinyin: "Míngtiān xiàwǔ sān diǎn jiàn.",
    vietnameseMeaning: "Hẹn gặp lúc 3 giờ chiều mai nhé.",
    alternativeTranslations: ["Chiều mai 3 giờ gặp", "Ngày mai 3 giờ chiều gặp lại"],
    glossary: [
      { hanzi: "明天", pinyin: "míngtiān", meaningVi: "ngày mai" },
      { hanzi: "下午", pinyin: "xiàwǔ", meaningVi: "buổi chiều" },
      { hanzi: "三点", pinyin: "sān diǎn", meaningVi: "3 giờ" },
      { hanzi: "见", pinyin: "jiàn", meaningVi: "gặp mặt, thấy" }
    ],
    mcqOptions: [
      "Hẹn gặp lúc 3 giờ chiều mai nhé.",
      "Hôm nay tôi bận lúc 3 giờ.",
      "Hôm qua bạn đi đâu thế?",
      "Bây giờ là mấy giờ rồi?"
    ],
    correctOptionIndex: 0,
    culturalNote: "Quy tắc thời gian: Ngày (明天) ➔ Buổi (下午) ➔ Giờ (三点) ➔ Hành động (见)."
  }
];
export {
  CALL_TOPICS,
  HSK1_LESSONS,
  LESSON_HERO_MEDIA,
  LISTENING_QUESTIONS,
  LISTENING_TRANSLATIONS,
  PALACE_ASSETS,
  SHADOWING_EXERCISES,
  SPEAKING_TOPICS
};
