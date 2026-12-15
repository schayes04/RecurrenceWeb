// Vietnamese copy, written from en-US. Friendly "bạn". The app's Home Screen name is Việc cần làm.

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/vi';

const vi: SiteContent = {
  home: {
    meta: {
      title: 'Ứng dụng Việc cần làm: việc định kỳ trên iPhone, iPad và Mac',
      description: 'Việc nhà, hóa đơn, thuốc cho thú cưng và bảo trì nhà cửa. Ứng dụng Việc cần làm nhắc bạn các việc định kỳ và ghi nhớ lần cuối bạn làm. Miễn phí để bắt đầu.',
    },
    heroAccentBefore: 'Theo dõi mọi ',
    heroAccent: 'việc định kỳ',
    heroAccentAfter: '',
    intro: 'Việc nhà, hóa đơn, thuốc cho thú cưng và bảo trì nhà cửa. Ứng dụng Việc cần làm nhắc bạn khi đến hạn và ghi nhớ mỗi lần bạn hoàn thành.',
    useCasesTitle: 'Một ứng dụng cho mọi việc lặp lại',
    useCasesIntro: 'Từ đổ rác đến buổi khám thú y hằng năm, mỗi việc có lịch và lịch sử riêng.',
    historyKicker: 'Lịch sử',
    historyTitle: 'Biết chính xác lần cuối bạn làm',
    historyBody: 'Mỗi lần hoàn thành được lưu kèm ngày và ghi chú tùy chọn, nên bạn biết khi nào đã thay bộ lọc, bác sĩ thú y kê gì hay lần sửa gần nhất tốn bao nhiêu. Bỏ lỡ một tuần? Cũng được ghi lại.',
    bullets: [
      'Lặp theo lịch, hoặc sau một khoảng thời gian kể từ lần hoàn thành gần nhất',
      'Nhắc trước hạn, đúng ngày và sau hạn',
      'Widget cho Màn hình chính và Màn hình khóa',
      'Chia sẻ việc với gia đình qua iCloud và xem ai đã làm gì',
      'Đồng bộ giữa iPhone, iPad và Mac',
    ],
    reviewsTitle: 'Được yêu thích vì giữ cho mọi ngày ngăn nắp',
    reviews: [],
    freeTitle: 'Miễn phí để bắt đầu',
    freeBody: 'Theo dõi tối đa 5 việc miễn phí. Recurrence Premium mở khóa việc không giới hạn và việc chia sẻ, với gói tháng hoặc năm, hoặc mua một lần dùng trọn đời.',
    faqTitle: 'Câu hỏi',
    faq: [
      { q: 'Ứng dụng Việc cần làm khác danh sách việc cần làm thế nào?', a: 'Danh sách việc cần làm quên việc ngay khi bạn đánh dấu xong. Ứng dụng Việc cần làm lên lịch lần tiếp theo và lưu mỗi lần hoàn thành kèm ghi chú, nên bạn luôn biết lần cuối mình làm là khi nào.' },
      { q: 'Tôi có thể chia sẻ việc với gia đình không?', a: 'Có. Chia sẻ bất kỳ việc nào qua iCloud, và người được mời cũng có thể đánh dấu hoàn thành. Lịch sử của mỗi việc cho thấy ai đã làm và khi nào.' },
      { q: 'Nếu tôi lỡ một việc thì sao?', a: 'Việc đó chuyển sang mục quá hạn và tiếp tục nhắc bạn. Với những việc chỉ cần bắt đầu lại khi bạn làm, hãy chọn lặp từ lần hoàn thành gần nhất để các tuần bị lỡ không dồn lại.' },
    ],
  },

  features: {
    meta: {
      title: 'Tính năng: lịch, lời nhắc và lịch sử | Việc cần làm',
      description: 'Lặp lại linh hoạt, nhắc trước và sau hạn, lịch sử đầy đủ kèm ghi chú, widget, chia sẻ qua iCloud và đồng bộ giữa iPhone, iPad và Mac.',
    },
    h1: 'Mọi thứ bạn cần để theo kịp những việc lặp lại',
    intro: 'Ứng dụng Việc cần làm được xây dựng quanh một ý tưởng: việc định kỳ không bao giờ xong hẳn. Nó quay lại, và thật hữu ích khi biết lần cuối bạn làm là khi nào.',
    sections: [
      {
        title: 'Lặp theo bất kỳ lịch nào',
        body: 'Đặt lặp theo ngày trên lịch, như mỗi thứ Năm hoặc ngày 1 hằng tháng, hoặc sau một khoảng thời gian kể từ lần hoàn thành gần nhất, như 6 tuần sau lần cắt tóc trước.',
        points: ['Lịch hằng ngày, hằng tuần, hằng tháng và hằng năm', 'Lặp sau một khoảng thời gian kể từ lần hoàn thành gần nhất', 'Khóa việc để không thể đánh dấu xong trước hạn'],
        screen: 'add',
      },
      {
        title: 'Lịch sử đầy đủ của mọi thói quen',
        body: 'Mỗi lần hoàn thành được lưu kèm ngày và ghi chú tùy chọn. Cả những lần bỏ qua cũng vậy, để bản ghi trung thực.',
        points: ['Ghi chú cho mỗi lần hoàn thành', 'Đã làm hay bỏ qua, tất cả đều được ghi', 'Xem bạn thực sự làm thường xuyên đến đâu'],
        screen: 'history',
      },
      {
        title: 'Lời nhắc phù hợp với từng việc',
        body: 'Nhận thông báo vài ngày trước hạn, đúng ngày hoặc sau hạn. Đặt mặc định một lần, hoặc chỉnh riêng cho từng việc.',
        points: ['Trước hạn, đúng ngày và sau hạn', 'Thông báo riêng cho từng việc', 'Hoàn thành việc bằng Phím tắt Siri'],
        screen: 'home',
      },
      {
        title: 'Danh sách của bạn trong nháy mắt',
        body: 'Widget cho thấy việc quá hạn, việc hôm nay và việc sắp tới, ngay trên Màn hình chính hoặc Màn hình khóa.',
        points: ['Widget Màn hình chính và Màn hình khóa', 'Lọc widget theo một danh mục', 'Danh mục, tìm kiếm và bộ lọc trong ứng dụng'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Việc nhà, hóa đơn, thú cưng và hơn thế | Việc cần làm',
      description: 'Ý tưởng dùng ứng dụng Việc cần làm: việc nhà, hóa đơn, thuốc thú cưng, bảo trì nhà và xe, cây cối, chăm sóc bản thân và gia đình, kèm danh sách có sẵn.',
    },
    h1: 'Bạn muốn theo dõi điều gì?',
    intro: 'Ứng dụng Việc cần làm phù hợp với mọi thứ lặp lại. Đây là những cách dùng phổ biến nhất, mỗi cách kèm một danh sách có sẵn để bắt đầu.',
  },

  useCases: {
    chores: {
      meta: { title: 'Ứng dụng cho việc nhà định kỳ | Việc cần làm', description: 'Đổ rác, giặt giũ và dọn dẹp: ứng dụng Việc cần làm theo dõi việc nhà định kỳ, nhắc khi đến lượt và cho thấy lần cuối việc được làm.' },
      name: 'Việc nhà',
      blurb: 'Đổ rác, giặt giũ, dọn dẹp',
      h1: 'Lịch việc nhà nhớ được lần cuối mỗi việc được làm',
      intro: 'Có việc có ngày cố định, như đổ rác mỗi thứ Năm. Có việc chỉ cần làm thỉnh thoảng, như giặt ga trải giường. Ứng dụng Việc cần làm xử lý cả hai và lưu lịch sử, nên không ai phải đoán.',
      sampleTitle: 'Danh sách việc nhà để bắt đầu',
      sample: [
        { name: 'Đổ rác', schedule: 'Mỗi thứ Năm' },
        { name: 'Giặt ga trải giường', schedule: '1 tuần sau khi hoàn thành' },
        { name: 'Tưới cây', schedule: '1 tuần sau khi hoàn thành' },
        { name: 'Thay bộ lọc không khí', schedule: '3 tháng sau khi hoàn thành' },
      ],
      points: [
        { title: 'Ngày cố định hoặc khoảng cách linh hoạt', body: 'Rác được đổ mỗi thứ Năm. Ga giường được giặt một tuần sau lần giặt trước, dù đó là lúc nào.' },
        { title: 'Chia việc', body: 'Chia sẻ việc nhà với cả nhà và xem ai đã làm gì.' },
        { title: 'Không có gì dồn lại sau một tuần bận rộn', body: 'Những việc lặp từ lần hoàn thành gần nhất chỉ đơn giản bắt đầu lại khi bạn làm.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'Ứng dụng nhắc hóa đơn và gói đăng ký | Việc cần làm', description: 'Đừng quên tiền nhà, thẻ tín dụng hay gia hạn. Ứng dụng Việc cần làm nhắc hóa đơn trước hạn và lưu lại mỗi lần thanh toán.' },
      name: 'Hóa đơn và gói đăng ký',
      blurb: 'Tiền nhà, thẻ tín dụng, gia hạn',
      h1: 'Nhắc hóa đơn trước hạn, lưu lại sau khi trả',
      intro: 'Đặt mỗi hóa đơn vào ngày đến hạn và nhận lời nhắc vài ngày trước. Đánh dấu đã trả và thêm ghi chú, như số tiền hoặc mã xác nhận, để dễ tìm lại sau.',
      sampleTitle: 'Danh sách hóa đơn để bắt đầu',
      sample: [
        { name: 'Trả tiền nhà', schedule: 'Ngày 1 hằng tháng' },
        { name: 'Trả thẻ tín dụng', schedule: 'Ngày 20 hằng tháng' },
        { name: 'Xem lại các gói đăng ký', schedule: '3 tháng sau khi hoàn thành' },
      ],
      points: [
        { title: 'Nhắc sớm', body: 'Với mỗi hóa đơn, chọn bạn muốn biết trước bao lâu.' },
        { title: 'Ghi chú cho mỗi lần trả', body: 'Lưu số tiền hoặc mã xác nhận cho mỗi lần hoàn thành.' },
        { title: 'Những lần gia hạn dễ quên', body: 'Gia hạn hằng năm và kiểm tra hằng quý bên cạnh hóa đơn hằng tháng.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Nhắc thuốc và chăm sóc thú cưng | Việc cần làm', description: 'Nhớ thuốc tẩy giun, thuốc trị bọ chét, cắt tỉa lông và khám thú y. Ứng dụng Việc cần làm nhắc đúng lúc và ghi lại mỗi liều thuốc, mỗi lần khám.' },
      name: 'Chăm sóc thú cưng',
      blurb: 'Thuốc, cắt tỉa lông, thú y',
      h1: 'Nhắc chăm sóc thú cưng kèm bản ghi mỗi liều thuốc',
      intro: 'Thuốc hằng tháng, cắt tỉa lông vài tuần một lần và khám định kỳ hằng năm rất dễ lẫn lộn. Ứng dụng Việc cần làm nhắc tất cả và ghi lại từng lần, để bạn nói chính xác với bác sĩ thú y liều cuối là khi nào.',
      sampleTitle: 'Danh sách cho thú cưng để bắt đầu',
      sample: [
        { name: 'Thuốc phòng giun tim', schedule: 'Ngày 1 hằng tháng' },
        { name: 'Thuốc trị bọ chét và ve', schedule: 'Ngày 15 hằng tháng' },
        { name: 'Cắt tỉa lông cho chó', schedule: '6 tuần sau khi hoàn thành' },
        { name: 'Khám thú y', schedule: '1 năm sau khi hoàn thành' },
      ],
      points: [
        { title: 'Biết liều cuối là khi nào', body: 'Lịch sử cho thấy mỗi lần hoàn thành, nên không cho uống hai lần hay bỏ sót.' },
        { title: 'Ghi chú từ bác sĩ thú y', body: 'Ghi cân nặng hoặc thuốc được kê sau mỗi lần khám.' },
        { title: 'Chia sẻ với cả nhà', body: 'Ai cho thú cưng uống thuốc thì người đó đánh dấu, và ai cũng thấy.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'Ứng dụng bảo trì nhà cửa | Việc cần làm', description: 'Bộ lọc không khí và nước, báo khói và việc theo mùa: ứng dụng Việc cần làm nhắc bảo trì nhà cửa khi đến hạn và lưu lại đầy đủ.' },
      name: 'Bảo trì nhà cửa',
      blurb: 'Bộ lọc, báo khói, việc theo mùa',
      h1: 'Nhắc những việc bảo trì bạn chỉ làm vài lần mỗi năm',
      intro: 'Bộ lọc, báo khói và việc theo mùa đến quá thưa nên rất dễ quên. Ứng dụng Việc cần làm đếm từ lần hoàn thành gần nhất và báo bạn khi lại đến lúc.',
      sampleTitle: 'Danh sách bảo trì để bắt đầu',
      sample: [
        { name: 'Thay bộ lọc không khí', schedule: '3 tháng sau khi hoàn thành' },
        { name: 'Thay bộ lọc nước', schedule: '6 tháng sau khi hoàn thành' },
        { name: 'Kiểm tra báo khói', schedule: '6 tháng sau khi hoàn thành' },
      ],
      points: [
        { title: 'Đếm từ lần hoàn thành gần nhất', body: 'Thay bộ lọc muộn? Lời nhắc tiếp theo cũng lùi theo.' },
        { title: 'Hồ sơ cho ngôi nhà của bạn', body: 'Ghi kích cỡ bộ lọc hoặc tên thợ cho mỗi lần làm.' },
        { title: 'Không chiếm chỗ trên lịch', body: 'Những việc hiếm khi làm nằm ngoài lịch cho đến khi đến hạn.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'Ứng dụng nhắc bảo dưỡng xe | Việc cần làm', description: 'Thay dầu, áp suất lốp và cần gạt mưa: ứng dụng Việc cần làm nhắc bảo dưỡng xe khi đến hạn và ghi lại số km cùng ghi chú.' },
      name: 'Bảo dưỡng xe',
      blurb: 'Dầu, lốp, cần gạt mưa',
      h1: 'Nhắc bảo dưỡng xe, ghi số km trong ghi chú',
      intro: 'Thay dầu, kiểm tra lốp và thay cần gạt mưa mỗi việc một lịch. Ứng dụng Việc cần làm gom chúng lại và nhớ lần trước bạn đã làm gì.',
      sampleTitle: 'Danh sách cho xe để bắt đầu',
      sample: [
        { name: 'Thay dầu', schedule: '6 tháng sau khi hoàn thành' },
        { name: 'Kiểm tra áp suất lốp', schedule: '1 tháng sau khi hoàn thành' },
        { name: 'Thay cần gạt mưa', schedule: '1 năm sau khi hoàn thành' },
        { name: 'Rửa xe', schedule: '2 tuần sau khi hoàn thành' },
      ],
      points: [
        { title: 'Số km ở mỗi lần bảo dưỡng', body: 'Thêm số đồng hồ công-tơ-mét làm ghi chú khi hoàn thành việc.' },
        { title: 'Mọi xe trong một danh sách', body: 'Dùng một danh mục riêng cho mỗi xe.' },
        { title: 'Nhắc trước', body: 'Biết trước khi đến hạn bảo dưỡng, không phải sau đó.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'Ứng dụng nhắc tưới cây | Việc cần làm', description: 'Tưới mỗi cây theo nhịp riêng. Ứng dụng Việc cần làm nhắc khi cây cần nước, đếm từ lần tưới gần nhất và cho thấy ai đã tưới.' },
      name: 'Cây cối và vườn',
      blurb: 'Tưới, bón phân, thay chậu',
      h1: 'Nhắc tưới cây tính từ lần tưới gần nhất',
      intro: 'Cây không theo lịch. Ứng dụng Việc cần làm nhắc tưới sau một khoảng thời gian kể từ lần tưới trước, nên nếu bạn tưới muộn, lần sau cũng lùi theo.',
      sampleTitle: 'Danh sách cây để bắt đầu',
      sample: [
        { name: 'Tưới cây', schedule: '1 tuần sau khi hoàn thành' },
      ],
      points: [
        { title: 'Từ lần tưới gần nhất', body: 'Lời nhắc tiếp theo của mỗi cây được tính từ lúc bạn thực sự tưới.' },
        { title: 'Xem ai đã tưới', body: 'Khi việc tưới cây được chia sẻ, lịch sử cho thấy ai tưới và khi nào.' },
        { title: 'Ghi chú cho từng cây', body: 'Ghi lại lần bón phân hay thay chậu bên cạnh lần tưới.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Nhắc cắt tóc, khám răng và hơn thế | Việc cần làm', description: 'Nhớ cắt tóc, khám răng, thay bàn chải mới và uống vitamin. Ứng dụng Việc cần làm nhắc đúng lúc và biết lần cuối bạn đi là khi nào.' },
      name: 'Chăm sóc bản thân',
      blurb: 'Cắt tóc, nha sĩ, vitamin',
      h1: 'Nhắc chăm sóc bản thân cho những cuộc hẹn dễ trì hoãn',
      intro: 'Cắt tóc sáu tuần một lần, nha sĩ hai lần một năm và bàn chải mới ba tháng một lần. Ứng dụng Việc cần làm nhớ ngày giúp bạn.',
      sampleTitle: 'Danh sách chăm sóc bản thân để bắt đầu',
      sample: [
        { name: 'Cắt tóc', schedule: '6 tuần sau khi hoàn thành' },
        { name: 'Thay bàn chải đánh răng', schedule: '3 tháng sau khi hoàn thành' },
        { name: 'Khám răng', schedule: '6 tháng sau khi hoàn thành' },
        { name: 'Uống vitamin', schedule: 'Hằng ngày' },
      ],
      points: [
        { title: 'Biết lần cuối bạn đi', body: 'Lịch sử trả lời “lần cuối mình đi khám là khi nào?” chỉ trong một giây.' },
        { title: 'Hằng ngày hay hai lần mỗi năm', body: 'Thói quen hằng ngày và cuộc hẹn hiếm hoi trong cùng một danh sách.' },
        { title: 'Riêng tư theo mặc định', body: 'Việc của bạn nằm trong tài khoản iCloud của bạn cho đến khi bạn chia sẻ.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Việc và việc nhà chia sẻ cho gia đình | Việc cần làm', description: 'Chia sẻ việc định kỳ với gia đình qua iCloud. Ai cũng có thể đánh dấu xong, và lịch sử mỗi việc cho thấy ai đã làm và khi nào.' },
      name: 'Việc chung của gia đình',
      blurb: 'Ai đã làm và khi nào',
      h1: 'Việc định kỳ chia sẻ cho cả nhà',
      intro: 'Chia sẻ việc qua iCloud và bất kỳ ai bạn mời đều có thể hoàn thành. Lịch sử cho thấy ai đã lo việc gì, nên không còn “cho chó ăn chưa?”.',
      sampleTitle: 'Danh sách chung cho cả nhà',
      sample: [
        { name: 'Đổ rác', schedule: 'Mỗi thứ Năm' },
        { name: 'Tưới cây', schedule: '1 tuần sau khi hoàn thành' },
        { name: 'Thuốc phòng giun tim', schedule: 'Ngày 1 hằng tháng' },
      ],
      points: [
        { title: 'Chia sẻ qua iCloud', body: 'Mời người thân vào bất kỳ việc nào bằng chia sẻ iCloud. Họ chỉ cần ứng dụng Việc cần làm và tài khoản iCloud.' },
        { title: 'Xem ai đã làm', body: 'Mỗi lần hoàn thành việc chung đều hiện ai đã đánh dấu.' },
        { title: 'Lời nhắc cho từng người', body: 'Mỗi người đặt lời nhắc phù hợp với mình.' },
      ],
      screen: 'history',
      related: ['chores', 'pets', 'plants'],
    },
  },

  // Comparison pages are English drafts until phase 4.
  compareHub: enUS.compareHub,
  compare: enUS.compare,

  support: {
    meta: {
      title: 'Hỗ trợ và trợ giúp | Việc cần làm',
      description: 'Trợ giúp về ứng dụng Việc cần làm: đồng bộ, chia sẻ, lời nhắc, widget và Premium. Câu trả lời cho các câu hỏi thường gặp và cách liên hệ với chúng tôi.',
    },
    h1: 'Chúng tôi có thể giúp gì?',
    intro: 'Câu trả lời cho những câu hỏi thường gặp nhất về ứng dụng Việc cần làm.',
    contact: { q: 'Bạn còn câu hỏi khác?', a: 'Gửi email cho chúng tôi tại support@shayesapps.com.' },
    faqTitle: 'Câu hỏi thường gặp',
    faq: [
      { q: 'Việc không đồng bộ giữa các thiết bị.', a: 'Ứng dụng Việc cần làm đồng bộ qua iCloud. Trên mỗi thiết bị, hãy kiểm tra bạn đã đăng nhập iCloud bằng cùng một Tài khoản Apple, đang có mạng và dung lượng iCloud chưa đầy. Kiểm tra thêm trong ứng dụng Cài đặt, tại tên bạn > iCloud, rằng ứng dụng Việc cần làm được phép dùng iCloud. Trong ứng dụng Việc cần làm, Cài đặt > iCloud hiển thị trạng thái đồng bộ. Nếu vẫn không đồng bộ, hãy chia sẻ báo cáo đồng bộ với chúng tôi từ đó.' },
      { q: 'Làm sao để chia sẻ việc với người khác?', a: 'Chạm và giữ một việc trong danh sách rồi chọn Chia sẻ, hoặc chạm nút chia sẻ ở đầu việc. Chọn người được mời và họ được chỉnh sửa hay chỉ xem. Người được mời cần ứng dụng Việc cần làm và tài khoản iCloud. Ngừng chia sẻ trong cùng menu đó, lúc này có tên Chia sẻ. Xóa một việc chung sẽ xóa nó với tất cả mọi người.' },
      { q: 'Tôi không nhận được lời nhắc.', a: 'Trước tiên, trong ứng dụng Cài đặt, mục Thông báo, hãy kiểm tra ứng dụng Việc cần làm được phép gửi thông báo và không có chế độ Tập trung nào đang tắt tiếng. Trong ứng dụng Việc cần làm, Cài đặt > Thông báo cho biết quyền đã bật chưa. Mỗi việc có lời nhắc riêng khi chỉnh sửa, trong phần Thông báo: trước hạn, đúng ngày hoặc sau hạn. Cài đặt > Mặc định > Thông báo quyết định lời nhắc mặc định cho việc mới. iOS giới hạn số lời nhắc một ứng dụng có thể lên lịch trước, nên thỉnh thoảng hãy mở ứng dụng Việc cần làm để lời nhắc tiếp tục đến.' },
      { q: 'Làm sao để khôi phục giao dịch mua Premium?', a: 'Trong ứng dụng Việc cần làm, vào Cài đặt, chạm Khám phá trên biểu ngữ Recurrence Premium, rồi chạm Khôi phục giao dịch mua ở cuối màn hình. Hãy đảm bảo bạn đăng nhập bằng Tài khoản Apple đã dùng để mua Premium.' },
      { q: 'Tôi có thể dùng thử Premium trước không?', a: 'Có. Recurrence Premium có thời gian dùng thử miễn phí, bạn sẽ thấy trên App Store trước khi đăng ký.' },
      { q: 'Premium có dùng được trên mọi thiết bị của tôi không?', a: 'Có. Một lần mua mở khóa Premium trên iPhone, iPad và Mac, và bạn có thể chia sẻ với gia đình qua Chia sẻ trong gia đình.' },
      { q: 'Làm sao để hủy gói đăng ký?', a: 'Quản lý gói đăng ký trong cài đặt Tài khoản Apple của bạn. Bạn có thể hủy bất cứ lúc nào, chậm nhất 24 giờ trước lần gia hạn tiếp theo.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Danh sách trong ứng dụng Việc cần làm trên iPhone với việc quá hạn, hôm nay và sắp tới',
    history: 'Lịch sử hoàn thành của một việc, kèm ngày và ghi chú',
    widgets: 'Widget của ứng dụng Việc cần làm trên Màn hình chính iPhone',
    add: 'Chỉnh sửa một việc lặp lại 4 tuần sau lần hoàn thành gần nhất',
  },

  labels: {
    sampleList: 'Danh sách mẫu',
    whatYouGet: 'Vì sao hiệu quả',
    relatedUseCases: 'Thêm ý tưởng',
    allUseCases: 'Tất cả ý tưởng',
    comparedOn: 'So sánh theo',
    feature: 'Tính năng',
    whenOtherTitle: 'Khi nào ứng dụng khác có thể hợp với bạn hơn',
    verdictTitle: 'Tóm lại',
    lastChecked: 'Kiểm tra lần cuối',
    lastUpdated: 'Cập nhật lần cuối',
    faqTitle: 'Câu hỏi',
    readMore: 'Đọc thêm',
    fiveStars: '5 trên 5 sao',
  },
};

export default vi;
