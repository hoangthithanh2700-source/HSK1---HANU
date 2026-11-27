/**
 * Cute Superhero Frog Learning Guide (Tiểu Thanh Oa — 小青蛙)
 * Modeled faithfully on the user's uploaded cartoon frog sticker:
 * bright mint-green body, thick comic black outlines, coral-red fluttering cape & bow tie,
 * iconic single white square bucktooth, and 3 animated states:
 *  - 'guide'  : friendly waving coach welcoming & guiding learners
 *  - 'heroic' : proud laughing superhero pose (oai phong lầm liệt) on correct answers
 *  - 'sad'    : teary droopy sad expression (buồn bã) on wrong answers
 *
 * Includes a warm Welcome & Daily Blessing card on app open, with a unique affectionate
 * greeting + wish for every calendar day so learners feel genuinely cherished.
 */

const DAILY_BLESSINGS = [
  {
    cn: '你好呀！今天也要开开心心哦！',
    pinyin: 'Nǐ hǎo ya! Jīntiān yě yào kāikāixīnxīn o!',
    vi: 'Chào bạn yêu quý! Chúc bạn hôm nay thật nhiều niềm vui, học tiếng Trung nhẹ nhàng như đi dạo trên mây và luôn mỉm cười thật tươi nha!'
  },
  {
    cn: '你已经很棒了，慢慢来就好！',
    pinyin: 'Nǐ yǐjīng hěn bàng le, mànmàn lái jiù hǎo!',
    vi: 'Bạn đã rất cố gắng và đáng yêu rồi! Không cần vội đâu, hôm nay chỉ cần nhớ thêm vài từ mới thôi là Ếch Siêu Nhân đã tự hào về bạn lắm rồi!'
  },
  {
    cn: '祝你今天顺顺利利，如意吉祥！',
    pinyin: 'Zhù nǐ jīntiān shùnshùnlìlì, rúyì jíxiáng!',
    vi: 'Chúc bạn một ngày mọi điều suôn sẻ, như ý cát tường! Dù bài học có hơi mới mẻ một chút, mình vẫn luôn ngồi ngay đây đồng hành cùng bạn nhé!'
  },
  {
    cn: '每天进步一点点，你最闪亮！',
    pinyin: 'Měitiān jìnbù yìdiǎndiǎn, nǐ zuì shǎnliàng!',
    vi: 'Mỗi ngày tiến bộ thêm một xíu thôi là bạn đã tỏa sáng lấp lánh như những ngôi sao rồi! Chúc bạn hôm nay học bài thật say mê và dễ hiểu nhé!'
  },
  {
    cn: '送你一朵小红花，今天加油！',
    pinyin: 'Sòng nǐ yì duǒ xiǎo hónghuā, jīntiān jiāyóu!',
    vi: 'Tặng bạn một bông hoa đỏ thật xinh vì hôm nay bạn đã chăm chỉ mở sách lên học nè! Chúc bạn luôn tràn đầy năng lượng tích cực!'
  },
  {
    cn: '累了就休息一下，我会一直陪你！',
    pinyin: 'Lèi le jiù xiūxi yíxià, wǒ huì yìzhí péi nǐ!',
    vi: 'Hôm nay nhớ uống đủ nước và giữ tinh thần thật thoải mái nha! Nếu thấy mỏi mắt thì nghỉ một chút, Ếch Siêu Nhân vẫn luôn ở đây chờ bạn!'
  },
  {
    cn: '你的声音很好听，大胆说汉语吧！',
    pinyin: 'Nǐ de shēngyīn hěn hǎotīng, dàdǎn shuō Hànyǔ ba!',
    vi: 'Giọng đọc của bạn dễ thương lắm đó! Đừng ngại sai nhé, cứ mạnh dạn đọc to tiếng Trung lên, mình sẽ cổ vũ nhiệt tình cho bạn!'
  },
  {
    cn: '愿你今天被温柔和好运包围！',
    pinyin: 'Yuàn nǐ jīntiān bèi wēnróu hé hǎoyùn bāowéi!',
    vi: 'Chúc bạn hôm nay luôn được bao bọc bởi sự dịu dàng và may mắn! Mong mỗi chữ Hán bạn học hôm nay đều trở thành người bạn nhỏ đáng yêu!'
  },
  {
    cn: '好好学习，天天向上！我喜欢你！',
    pinyin: 'Hǎohǎo xuéxí, tiāntiān xiàngshàng! Wǒ xǐhuan nǐ!',
    vi: 'Rất vui được gặp lại bạn hôm nay! Chúc bạn học tập thật tốt, ngày ngày tiến bộ và lúc nào cũng thấy hạnh phúc khi học tiếng Trung nhé!'
  },
  {
    cn: '今天的你比昨天更厉害啦！',
    pinyin: 'Jīntiān de nǐ bǐ zuótiān gèng lìhai la!',
    vi: 'Bạn của hôm nay lại giỏi hơn hôm qua thêm một bậc nữa rồi đó! Chúc bạn có một buổi học thật vui, làm bài tập nào cũng đúng răm rắp nha!'
  },
  {
    cn: '别担心，有我在你身边呢！',
    pinyin: 'Bié dānxīn, yǒu wǒ zài nǐ shēnbiān ne!',
    vi: 'Đừng lo lắng nếu quên mất một chữ nào đó nha, có Ếch Siêu Nhân ở ngay bên cạnh nhắc bài cho bạn nè! Chúc bạn một ngày bình an và ấm áp!'
  },
  {
    cn: '你笑起来真好看，一起学习吧！',
    pinyin: 'Nǐ xiào qǐlái zhēn hǎokàn, yìqǐ xuéxí ba!',
    vi: 'Nụ cười của bạn đẹp lắm luôn! Hãy nở một nụ cười thật tươi rồi cùng mình khám phá thêm những câu tiếng Trung siêu dễ thương hôm nay nhé!'
  },
  {
    cn: '祝你心想事成，每天都甜甜蜜蜜！',
    pinyin: 'Zhù nǐ xīnxiǎng shìchéng, měitiān dōu tiántiánmìmì!',
    vi: 'Chúc mọi điều bạn mong ước đều thành sự thật, mỗi ngày đều ngọt ngào như kẹo bông! Hôm nay chúng mình cùng chinh phục thêm một bài học nha!'
  },
  {
    cn: '小小的坚持，会开出大大的花！',
    pinyin: 'Xiǎoxiǎo de jiānchí, huì kāichū dàdà de huā!',
    vi: 'Mỗi chút kiên trì nhỏ bé hôm nay rồi sẽ nở thành bông hoa thật rực rỡ! Thương chúc bạn luôn giữ được niềm vui trong từng phút học bài nhé!'
  },
  {
    cn: '今天也要好好爱自己哦！',
    pinyin: 'Jīntiān yě yào hǎohǎo ài zìjǐ o!',
    vi: 'Hôm nay nhớ yêu thương bản thân mình thật nhiều nhé! Học xong một phần bài hãy tự thưởng cho mình một lời khen thật lớn nha bạn ơi!'
  },
  {
    cn: '认识你真好，我们一起加油！',
    pinyin: 'Rènshi nǐ zhēn hǎo, wǒmen yìqǐ jiāyóu!',
    vi: 'Được đồng hành học tiếng Trung cùng bạn là điều tuyệt vời nhất! Chúc bạn hôm nay đầu óc thật minh mẫn, nghe nói tự tin và thật nhiều tiếng cười!'
  },
  {
    cn: '每一个努力的你，都值得被夸奖！',
    pinyin: 'Měi yígè nǔlì de nǐ, dōu zhídé bèi kuājiǎng!',
    vi: 'Mỗi khoảnh khắc bạn chịu khó luyện nghe, luyện viết đều xứng đáng nhận ngàn lời khen! Hôm nay hãy cứ thoải mái tận hưởng bài học nhé!'
  },
  {
    cn: '愿你的每一天都像星星一样闪耀！',
    pinyin: 'Yuàn nǐ de měi yìtiān dōu xiàng xīngxing yíyàng shǎnyào!',
    vi: 'Chúc mỗi ngày của bạn đều long lanh rực rỡ như bầu trời đầy sao! Cùng Ếch Siêu Nhân gom thêm thật nhiều từ vựng hay hôm nay nha!'
  },
  {
    cn: '你是最棒的小天才，相信自己！',
    pinyin: 'Nǐ shì zuì bàng de xiǎo tiāncái, xiāngxìn zìjǐ!',
    vi: 'Hãy luôn tin vào chính mình nhé, vì bạn thông minh và chăm chỉ hơn bạn nghĩ rất nhiều đó! Chúc bạn có những giờ phút học tập thật thư thái!'
  },
  {
    cn: '给努力学习的你一个大大的拥抱！',
    pinyin: 'Gěi nǔlì xuéxí de nǐ yígè dàdà de yōngbào!',
    vi: 'Gửi tặng bạn một cái ôm thật to thật ấm từ Ếch Siêu Nhân! Chúc bạn hôm nay gặp toàn chuyện dễ thương và học bài nào cũng nhớ ngay!'
  },
  {
    cn: '一步一步来，未来一定会感谢你！',
    pinyin: 'Yíbù yíbù lái, wèilái yídìng huì gǎnxiè nǐ!',
    vi: 'Cứ đi từng bước nhẹ nhàng thôi nhé, phiên bản tương lai nói tiếng Trung siêu đỉnh của bạn nhất định sẽ cảm ơn bạn của ngày hôm nay đó!'
  },
  {
    cn: '今天风很温柔，你也很可爱！',
    pinyin: 'Jīntiān fēng hěn wēnróu, nǐ yě hěn kě’ài!',
    vi: 'Hôm nay thật là một ngày dễ thương — và bạn cũng dễ thương y như vậy! Chúc bạn học HSK 1 thật vui vẻ, không chút áp lực nào nha!'
  },
  {
    cn: '有梦想的人，眼睛里都有光！',
    pinyin: 'Yǒu mèngxiǎng de rén, yǎnjing lǐ dōu yǒu guāng!',
    vi: 'Những ai đang kiên trì theo đuổi điều mình thích luôn có ánh sao lấp lánh trong mắt! Chúc bạn hôm nay học được thật nhiều câu giao tiếp hay!'
  },
  {
    cn: '祝你今天平安喜乐，万事胜意！',
    pinyin: 'Zhù nǐ jīntiān píng’ān xǐlè, wànshì shèngyì!',
    vi: 'Chúc bạn hôm nay bình an, hoan hỉ, mọi chuyện đều tốt đẹp hơn cả mong đợi! Nào, cùng Ếch Siêu Nhân bắt đầu hành trình học vui hôm nay nhé!'
  },
  {
    cn: '学汉语很快乐，因为有你一起！',
    pinyin: 'Xué Hànyǔ hěn kuàilè, yīnwèi yǒu nǐ yìqǐ!',
    vi: 'Học tiếng Trung vui hơn gấp trăm lần vì có bạn đồng hành cùng mình! Chúc bạn hôm nay ghi nhớ thật nhanh và nói thật trôi chảy nha!'
  },
  {
    cn: '不要害怕犯错，小青蛙会帮你的！',
    pinyin: 'Búyào hàipà fàncuò, xiǎo qīngwā huì bāng nǐ de!',
    vi: 'Đừng sợ làm sai nhé, sai một lần là nhớ cả đời luôn đó! Mình lúc nào cũng đứng về phía bạn — chúc bạn hôm nay thật tự tin và vui tươi!'
  },
  {
    cn: '今天也要带着好心情出发哦！',
    pinyin: 'Jīntiān yě yào dàizhe hǎo xīnqíng chūfā o!',
    vi: 'Mang theo một trái tim thật vui vẻ để bắt đầu ngày mới nhé bạn yêu quý! Chúc bạn mọi tiết học hôm nay đều nhẹ tênh và thật nhiều niềm vui!'
  },
  {
    cn: '你认真学习的样子超级迷人！',
    pinyin: 'Nǐ rènzhēn xuéxí de yàngzi chāojí mírén!',
    vi: 'Lúc bạn chăm chú học bài trông đáng yêu hết nấc luôn đó! Chúc bạn hôm nay hoàn thành mục tiêu thật xuất sắc và luôn vui khỏe nha!'
  },
  {
    cn: '愿好运常伴你左右，学习超顺利！',
    pinyin: 'Yuàn hǎoyùn cháng bàn nǐ zuǒyòu, xuéxí chāo shùnlì!',
    vi: 'Chúc may mắn luôn kề bên bạn, học từ mới nhớ ngay, làm bài tập đúng hết và cả ngày ngập tràn những điều ngọt ngào nhé!'
  },
  {
    cn: '慢慢发光，你本就非常珍贵！',
    pinyin: 'Mànmàn fāguāng, nǐ běn jiù fēicháng zhēnguì!',
    vi: 'Bạn vốn dĩ đã rất quý giá và đặc biệt rồi! Cứ từ từ tỏa sáng theo nhịp riêng của mình nhé, Ếch Siêu Nhân lúc nào cũng quý mến bạn thật nhiều!'
  },
  {
    cn: '新的一天，新的小收获！加油呀！',
    pinyin: 'Xīn de yìtiān, xīn de xiǎo shōuhuò! Jiāyóu ya!',
    vi: 'Một ngày mới lại đến cùng những niềm vui nho nhỏ mới! Chúc bạn gặt hái thêm thật nhiều kiến thức hay và luôn cảm thấy thật hạnh phúc nhé!'
  }
];

const HEROIC_MESSAGES = [
  'Ha ha ha! Chuẩn không cần chỉnh! Oai phong quá bạn ơi! ✨',
  '太棒了 (Tài bàng le)! Bạn giỏi như siêu nhân HSK 1 vậy! 🌟',
  'Đỉnh của chóp! Dáng vẻ chiến thắng oai phong lầm liệt! 💪',
  'Xuất sắc luôn! Tiếp tục chinh phục câu tiếp theo nào! 🎉',
  '真棒 (Zhēn bàng)! Không gì làm khó được bạn cả! ⭐'
];

const SAD_MESSAGES = [
  'Huhu sai mất tiêu rồi... Đừng buồn nhé, thử lại lần nữa nha!',
  'Ôi tiếc quá... Xem lại đáp án một chút rồi làm lại nhé! 加油!',
  'Hu hu... Chưa đúng rồi bạn ơi, mình tin câu sau bạn sẽ làm được!',
  'Buồn nhẹ một xíu thôi... Cố lên nào, học từ lỗi sai mới nhớ lâu!'
];

const GUIDE_TIPS_BY_CONTEXT = {
  'lessons:dialogue': 'Chào bạn! Nhấn nút loa để nghe giọng đọc chuẩn và đọc theo bài khóa nhé!',
  'lessons:vocabulary': 'Bấm vào từng chữ Hán để xem nét chữ chạy và luyện viết tay siêu vui nha!',
  'lessons:flashcard': 'Lật thẻ từ vựng để ôn tập nhanh — nhớ đọc to tiếng Trung lên nha!',
  'lessons:grammar': 'Đọc kỹ công thức ngữ pháp và nghe ví dụ mẫu để nhớ thật chắc nhé!',
  'lessons:completion': 'Hoàn thành câu hội thoại nào! Trả lời đúng để xem dáng oai phong của mình nhé!',
  'lessons:exercises': 'Làm bài tập thôi! Trả lời đúng mình sẽ cười thật oai phong, sai là mình buồn đó nha!',
  call: 'Nhấn gọi cho Tiểu Ngữ để luyện phản xạ nghe nói tiếng Trung tự nhiên nha!',
  speaking: 'Xem video mẫu rồi bấm ghi âm trả lời câu hỏi hoặc tự giới thiệu nhé!',
  shadowing: 'Nghe từng câu mẫu và nhại theo nhịp điệu để phát âm chuẩn như người bản xứ!',
  translate: 'Nghe thật kỹ câu tiếng Trung rồi chọn hoặc gõ nghĩa tiếng Việt chuẩn nhất nhé!'
};

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) {
    return { vi: 'Chào buổi sáng ngọt ngào!', cn: '早上好！', icon: '☀️' };
  }
  if (hour >= 11 && hour < 14) {
    return { vi: 'Chào buổi trưa dịu dàng!', cn: '中午好！', icon: '🌤️' };
  }
  if (hour >= 14 && hour < 18) {
    return { vi: 'Chào buổi chiều vui vẻ!', cn: '下午好！', icon: '🌷' };
  }
  return { vi: 'Chào buổi tối ấm áp!', cn: '晚上好！', icon: '🌙' };
}

function getTodayDayIndex() {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const diff = now - startOfYear;
  const dayOfYear = Math.floor(diff / 86400000);
  return (now.getFullYear() * 366 + dayOfYear) % DAILY_BLESSINGS.length;
}

function getFormattedTodayLabel() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

let activeBlessingIndex = getTodayDayIndex();
let currentMood = 'guide'; // 'guide' | 'heroic' | 'sad'
let currentMessage = DAILY_BLESSINGS[activeBlessingIndex].vi;
let isBubbleCollapsed = false;
let moodResetTimer = null;
let lastHeroicIdx = -1;
let lastSadIdx = -1;

/**
 * Renders the crisp multi-state Superhero Frog SVG matching the reference sticker.
 * @param {'guide'|'heroic'|'sad'} mood
 * @param {number} size
 */
export function renderFrogSvg(mood = 'guide', size = 116) {
  const isHeroic = mood === 'heroic';
  const isSad = mood === 'sad';

  return `
  <svg
    class="frog-svg frog-svg--${mood}"
    width="${size}"
    height="${Math.round(size * 0.92)}"
    viewBox="0 0 180 166"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Heroic Burst Aura & Action Lines (exact comic lines from reference!) -->
    ${
      isHeroic
        ? `
      <g class="frog-hero-lines">
        <line x1="16" y1="60" x2="36" y2="70" stroke="#1E1E1E" stroke-width="5.2" stroke-linecap="round"/>
        <line x1="14" y1="92" x2="35" y2="85" stroke="#1E1E1E" stroke-width="5.2" stroke-linecap="round"/>
        <line x1="164" y1="54" x2="144" y2="65" stroke="#1E1E1E" stroke-width="5.2" stroke-linecap="round"/>
        <line x1="166" y1="84" x2="146" y2="80" stroke="#1E1E1E" stroke-width="5.2" stroke-linecap="round"/>
        <!-- Sparkling proud stars -->
        <path d="M36 28L39 36L47 39L39 42L36 50L33 42L25 39L33 36L36 28Z" fill="#FFB830" stroke="#1E1E1E" stroke-width="2" stroke-linejoin="round"/>
        <path d="M148 22L150.5 28.5L157 31L150.5 33.5L148 40L145.5 33.5L139 31L145.5 28.5L148 22Z" fill="#FF6E9C" stroke="#1E1E1E" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="90" cy="14" r="3.5" fill="#FFB830"/>
      </g>
    `
        : ''
    }

    <!-- Sad Little Gloomy Cloud & Sigh Drops -->
    ${
      isSad
        ? `
      <g class="frog-sad-cloud">
        <path d="M126 24C126 19.5 129.6 16 134 16C136.6 16 138.9 17.2 140.4 19.1C141.4 18.4 142.6 18 144 18C147.6 18 150.5 20.9 150.5 24.5C153.2 25 155.2 27.3 155.2 30.1C155.2 33.2 152.7 35.8 149.5 35.8H126.5C123.5 35.8 121 33.3 121 30.3C121 27.5 123.2 25.2 126 24.8V24Z" fill="#DCE9FA" stroke="#7A9CC6" stroke-width="2.6" stroke-linejoin="round"/>
        <line x1="130" y1="41" x2="128" y2="48" stroke="#6CA6E8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="140" y1="42" x2="138" y2="50" stroke="#6CA6E8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="149" y1="40" x2="147" y2="47" stroke="#6CA6E8" stroke-width="2.5" stroke-linecap="round"/>
      </g>
    `
        : ''
    }

    <!-- Subtle Ground Shadow -->
    <ellipse cx="90" cy="154" rx="${isHeroic ? '46' : '38'}" ry="7" fill="rgba(184, 66, 102, 0.14)"/>

    <!-- Whole Animated Frog Body Group -->
    <g class="frog-body-group">
      <!-- Coral-Red Superhero Cape (behind body) -->
      <g class="frog-cape-group">
        ${
          isSad
            ? `
          <path d="M56 104C44 114 39 130 43 145C50 144 58 140 64 134Z" fill="#E96B6B" stroke="#1E1E1E" stroke-width="4.4" stroke-linejoin="round"/>
          <path d="M124 104C136 114 141 130 137 145C130 144 122 140 116 134Z" fill="#E96B6B" stroke="#1E1E1E" stroke-width="4.4" stroke-linejoin="round"/>
        `
            : `
          <path d="M56 102C40 106 27 113 21 120C29 134 42 144 59 144L66 118Z" fill="#F26363" stroke="#1E1E1E" stroke-width="4.6" stroke-linejoin="round"/>
          <path d="M124 102C140 106 153 113 159 120C151 134 138 144 121 144L114 118Z" fill="#F26363" stroke="#1E1E1E" stroke-width="4.6" stroke-linejoin="round"/>
        `
        }
      </g>

      <!-- Main Chubby Mint-Green Frog Silhouette -->
      <path
        d="M52 54
           C46 42 54 28 67 28
           C76 28 82 34 83 41
           C87 40 93 40 97 41
           C98 34 104 28 113 28
           C126 28 134 42 128 54
           C138 64 141 80 135 94
           C131 102 126 107 123 111
           L124 136
           C124 146 116 151 108 151
           C100 151 96 146 95 138
           L85 138
           C84 146 80 151 72 151
           C64 151 56 146 56 136
           L57 111
           C54 107 49 102 45 94
           C39 80 42 64 52 54Z"
        fill="#66F08A"
        stroke="#1E1E1E"
        stroke-width="4.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />

      <!-- Soft Cheek Blush -->
      <ellipse cx="57" cy="76" rx="6.5" ry="4" fill="#FF8FA8" opacity="${isHeroic ? '0.68' : '0.45'}"/>
      <ellipse cx="123" cy="76" rx="6.5" ry="4" fill="#FF8FA8" opacity="${isHeroic ? '0.68' : '0.45'}"/>

      <!-- Coral-Red Collar Scarf & Cute Bow Tie right below chin -->
      <path
        d="M54 99C67 108 81 111 90 111C99 111 113 108 126 99C125 107 117 114 104 116C96 118 84 118 76 116C63 114 55 107 54 99Z"
        fill="#F26363"
        stroke="#1E1E1E"
        stroke-width="4.2"
        stroke-linejoin="round"
      />
      <path d="M90 112C84 114 78 120 79 125C82 127 89 124 91 118Z" fill="#F26363" stroke="#1E1E1E" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M90 112C96 114 102 120 101 125C98 127 91 124 89 118Z" fill="#F26363" stroke="#1E1E1E" stroke-width="3.8" stroke-linejoin="round"/>

      <!-- Left & Right Paws -->
      ${
        isHeroic
          ? `
        <path d="M55 104C44 105 40 115 44 123C48 129 56 128 60 122" fill="#66F08A" stroke="#1E1E1E" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="frog-arm-right" d="M112 117C112 103 119 88 129 86C138 85 141 96 136 108C133 116 127 124 120 125" fill="#66F08A" stroke="#1E1E1E" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
      `
          : isSad
            ? `
        <path d="M58 112C50 118 49 128 55 133C60 136 67 132 68 126" fill="#66F08A" stroke="#1E1E1E" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M122 112C130 118 131 128 125 133C120 136 113 132 112 126" fill="#66F08A" stroke="#1E1E1E" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
      `
            : `
        <path d="M55 106C45 108 42 117 46 124C50 129 57 128 60 122" fill="#66F08A" stroke="#1E1E1E" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="frog-arm-wave" d="M116 116C119 103 127 92 136 92C143 92 144 102 138 111C133 119 126 124 120 124" fill="#66F08A" stroke="#1E1E1E" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      `
      }

      <!-- Facial Expressions: Eyes + Iconic Single Bucktooth Mouth -->
      ${
        isHeroic
          ? `
        <path d="M59 47C63 41 70 41 74 47" stroke="#1E1E1E" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M106 47C110 41 117 41 121 47" stroke="#1E1E1E" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M64 64C76 76 104 76 116 64" stroke="#1E1E1E" stroke-width="4.6" stroke-linecap="round"/>
        <rect x="83" y="72" width="14" height="12" rx="3" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="3.8"/>
      `
          : isSad
            ? `
        <path d="M57 38L71 42" stroke="#1E1E1E" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M123 38L109 42" stroke="#1E1E1E" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="66" cy="49" r="5.2" fill="#1E1E1E"/>
        <circle cx="64.3" cy="47.2" r="2" fill="#FFFFFF"/>
        <circle cx="114" cy="49" r="5.2" fill="#1E1E1E"/>
        <circle cx="112.3" cy="47.2" r="2" fill="#FFFFFF"/>
        <path class="frog-tear" d="M60 57C57 62 56 66 59.5 68C63 69.5 65 65 63.2 61L60 57Z" fill="#66B6FF" stroke="#3B82C4" stroke-width="1.6"/>
        <path class="frog-tear frog-tear-r" d="M120 57C117 62 116 66 119.5 68C123 69.5 125 65 123.2 61L120 57Z" fill="#66B6FF" stroke="#3B82C4" stroke-width="1.6"/>
        <path d="M72 78C80 70 100 70 108 78" stroke="#1E1E1E" stroke-width="4.4" stroke-linecap="round"/>
        <rect x="85" y="74" width="10" height="7" rx="2.5" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="3"/>
      `
            : `
        <g class="frog-eyes-blink">
          <circle cx="66" cy="45" r="4.8" fill="#1E1E1E"/>
          <circle cx="64.5" cy="43.5" r="1.5" fill="#FFFFFF"/>
          <circle cx="114" cy="45" r="4.8" fill="#1E1E1E"/>
          <circle cx="112.5" cy="43.5" r="1.5" fill="#FFFFFF"/>
        </g>
        <path d="M68 62C79 72 101 72 112 62" stroke="#1E1E1E" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="84" y="69" width="12" height="11" rx="2.8" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="3.8"/>
      `
      }
    </g>
  </svg>
  `;
}

function getMoodBadgeLabel(mood) {
  if (mood === 'heroic') return 'Oai phong chiến thắng!';
  if (mood === 'sad') return 'Huhu... Thử lại nhé!';
  return 'Ếch Siêu Nhân ♥';
}

function updateFloatingWidgetDom() {
  const widget = document.getElementById('frog-guide-widget');
  if (!widget) return;

  widget.dataset.mood = currentMood;
  widget.classList.toggle('is-collapsed', isBubbleCollapsed);

  const stage = widget.querySelector('.frog-widget-stage');
  if (stage) {
    stage.innerHTML = renderFrogSvg(currentMood, 108);
  }

  const badgeEl = widget.querySelector('.frog-mood-badge');
  if (badgeEl) {
    badgeEl.textContent = getMoodBadgeLabel(currentMood);
  }

  const msgEl = widget.querySelector('.frog-bubble-text');
  if (msgEl) {
    msgEl.textContent = currentMessage;
  }

  document.querySelectorAll('[data-frog-inline-stage]').forEach((el) => {
    el.dataset.mood = currentMood;
    const svgBox = el.querySelector('.frog-inline-avatar');
    if (svgBox) svgBox.innerHTML = renderFrogSvg(currentMood, 96);
    const titleEl = el.querySelector('.frog-inline-badge');
    if (titleEl) titleEl.textContent = getMoodBadgeLabel(currentMood);
    const textEl = el.querySelector('.frog-inline-msg');
    if (textEl) textEl.textContent = currentMessage;
  });
}

function renderWelcomeModalContent(blessingIdx) {
  const greeting = getTimeGreeting();
  const blessing = DAILY_BLESSINGS[blessingIdx % DAILY_BLESSINGS.length];
  const dateLabel = getFormattedTodayLabel();

  return `
    <div class="frog-welcome-card animate-fadeIn">
      <button type="button" class="frog-welcome-x" data-frog-welcome-close aria-label="Đóng lời chào">×</button>

      <div class="frog-welcome-date">
        <span>♥</span>
        <span>Lời chúc ngày ${dateLabel} • Dành riêng cho bạn</span>
        <span>♥</span>
      </div>

      <div class="frog-welcome-stage">
        <span class="frog-welcome-sparkle fws-1">✦</span>
        <span class="frog-welcome-sparkle fws-2">♥</span>
        <span class="frog-welcome-sparkle fws-3">☆</span>
        <span class="frog-welcome-sparkle fws-4">♥</span>
        ${renderFrogSvg('guide', 152)}
      </div>

      <div class="frog-welcome-greeting">
        <span class="frog-welcome-greeting-cn font-calligraphy">${greeting.cn}</span>
        <h2 class="frog-welcome-title">${greeting.vi}</h2>
      </div>

      <div class="frog-welcome-blessing-box">
        <div class="frog-blessing-cn font-calligraphy">${blessing.cn}</div>
        <div class="frog-blessing-pinyin">${blessing.pinyin}</div>
        <p class="frog-blessing-vi">${blessing.vi}</p>
      </div>

      <div class="frog-welcome-actions">
        <button type="button" class="frog-welcome-next-btn" data-frog-next-blessing>
          ♥ Xem thêm lời chúc
        </button>
        <button type="button" class="frog-welcome-start-btn" data-frog-welcome-close>
          Bắt đầu học cùng Ếch nha! ✨
        </button>
      </div>
    </div>
  `;
}

/**
 * Show the warm Welcome & Daily Blessing card from Superhero Frog right on app open
 */
export function openFrogWelcomeModal(customIdx) {
  if (typeof customIdx === 'number') {
    activeBlessingIndex = customIdx % DAILY_BLESSINGS.length;
  }

  let overlay = document.getElementById('frog-welcome-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'frog-welcome-overlay';
    overlay.className = 'frog-welcome-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Lời chào và lời chúc mỗi ngày từ Ếch Siêu Nhân');
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.closest('[data-frog-welcome-close]')) {
        closeFrogWelcomeModal();
        return;
      }
      if (e.target.closest('[data-frog-next-blessing]')) {
        activeBlessingIndex = (activeBlessingIndex + 1) % DAILY_BLESSINGS.length;
        currentMessage = DAILY_BLESSINGS[activeBlessingIndex].vi;
        overlay.innerHTML = renderWelcomeModalContent(activeBlessingIndex);
        updateFloatingWidgetDom();
      }
    });
  }

  overlay.innerHTML = renderWelcomeModalContent(activeBlessingIndex);
  overlay.classList.remove('hidden');
}

export function closeFrogWelcomeModal() {
  const overlay = document.getElementById('frog-welcome-overlay');
  if (!overlay) return;
  overlay.classList.add('hidden');
  // Keep today's loving wish glowing in the floating frog bubble right after closing!
  const blessing = DAILY_BLESSINGS[activeBlessingIndex];
  currentMood = 'guide';
  currentMessage = `${blessing.cn} ${blessing.vi}`;
  isBubbleCollapsed = false;
  updateFloatingWidgetDom();
}

/**
 * Render an inline Frog Coach Banner inside Exercise / Quiz screens
 */
export function renderInlineFrogCoach(defaultPrompt) {
  const displayMsg = currentMood === 'guide' && defaultPrompt ? defaultPrompt : currentMessage;
  return `
    <div class="frog-inline-card" data-frog-inline-stage data-mood="${currentMood}">
      <div class="frog-inline-avatar">${renderFrogSvg(currentMood, 96)}</div>
      <div class="frog-inline-copy">
        <div class="frog-inline-head">
          <span class="frog-inline-badge">${getMoodBadgeLabel(currentMood)}</span>
          <span class="frog-inline-cn font-calligraphy">小青蛙老师</span>
        </div>
        <p class="frog-inline-msg">${displayMsg}</p>
      </div>
    </div>
  `;
}

/**
 * Trigger frog reaction when the learner submits an exercise/quiz answer.
 * @param {'correct'|'wrong'} result
 * @param {string} [customMessage]
 */
export function triggerFrogAnswerReaction(result, customMessage) {
  if (moodResetTimer) {
    clearTimeout(moodResetTimer);
    moodResetTimer = null;
  }

  isBubbleCollapsed = false;

  if (result === 'correct') {
    currentMood = 'heroic';
    lastHeroicIdx = (lastHeroicIdx + 1) % HEROIC_MESSAGES.length;
    currentMessage = customMessage || HEROIC_MESSAGES[lastHeroicIdx];
  } else {
    currentMood = 'sad';
    lastSadIdx = (lastSadIdx + 1) % SAD_MESSAGES.length;
    currentMessage = customMessage || SAD_MESSAGES[lastSadIdx];
  }

  updateFloatingWidgetDom();

  const widget = document.getElementById('frog-guide-widget');
  if (widget) {
    widget.classList.remove('frog-pop');
    void widget.offsetWidth;
    widget.classList.add('frog-pop');
  }

  moodResetTimer = setTimeout(() => {
    currentMood = 'guide';
    updateFloatingWidgetDom();
  }, 5500);
}

/**
 * Update the frog's contextual learning tip when switching tabs or subtabs.
 */
export function setFrogGuideContext(activeTab, subTab) {
  const key = activeTab === 'lessons' ? `lessons:${subTab || 'dialogue'}` : activeTab;
  const tip = GUIDE_TIPS_BY_CONTEXT[key] || GUIDE_TIPS_BY_CONTEXT['lessons:dialogue'];
  if (currentMood === 'guide') {
    currentMessage = tip;
    updateFloatingWidgetDom();
  }
}

/**
 * Mount the floating Superhero Frog Guide widget and immediately greet the learner
 * with today's unique loving greeting & daily blessing card!
 */
export function initFrogGuide() {
  if (!document.getElementById('frog-guide-widget')) {
    const widget = document.createElement('aside');
    widget.id = 'frog-guide-widget';
    widget.className = 'frog-guide-widget';
    widget.dataset.mood = currentMood;
    widget.setAttribute('aria-label', 'Ếch Siêu Nhân hướng dẫn học HSK 1');

    widget.innerHTML = `
      <div class="frog-speech-bubble" role="status" aria-live="polite">
        <div class="frog-bubble-top">
          <span class="frog-mood-badge">${getMoodBadgeLabel(currentMood)}</span>
          <div class="frog-bubble-actions">
            <button type="button" class="frog-bubble-love" title="Xem lại lời chúc hôm nay" aria-label="Xem lại lời chúc hôm nay">♥</button>
            <button type="button" class="frog-bubble-close" title="Thu gọn lời nhắn" aria-label="Thu gọn lời nhắn">×</button>
          </div>
        </div>
        <p class="frog-bubble-text">${currentMessage}</p>
      </div>
      <button type="button" class="frog-widget-btn" title="Bấm vào Ếch Siêu Nhân để nhận lời chúc & cổ vũ!">
        <span class="frog-widget-stage">${renderFrogSvg(currentMood, 108)}</span>
      </button>
    `;

    document.body.appendChild(widget);

    widget.querySelector('.frog-bubble-love')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openFrogWelcomeModal();
    });

    widget.querySelector('.frog-bubble-close')?.addEventListener('click', (e) => {
      e.stopPropagation();
      isBubbleCollapsed = true;
      updateFloatingWidgetDom();
    });

    widget.querySelector('.frog-widget-btn')?.addEventListener('click', () => {
      if (isBubbleCollapsed) {
        isBubbleCollapsed = false;
        updateFloatingWidgetDom();
      } else {
        openFrogWelcomeModal();
      }
    });
  }

  // Greet the learner immediately on page open with today's affectionate daily blessing!
  openFrogWelcomeModal(getTodayDayIndex());
}
