import type { Dictionary } from "./types";

const vi: Dictionary = {
  role: "Lập trình viên Full Stack và DevSecOps",
  welcome: ["Chào mừng", "tôi là"],
  nav: {
    hero: "Trang chủ",
    work: "Dự án",
    experience: "Kinh nghiệm",
    about: "Giới thiệu",
    skills: "Công nghệ",
    contact: "Liên hệ",
  },
  titles: {
    work: "{dự án} của tôi",
    github: "Hoạt động gần đây",
    experience: "{Kinh nghiệm}",
    about: "Hơn cả những dòng {code}",
    skills: "{Công nghệ} tôi thành thạo",
    contact: "Trò chuyện nhé",
  },
  cta: {
    work: "Xem dự án",
    contact: "Liên hệ",
    cv: "Xem CV",
  },
  projects: {
    explore: "Khám phá dự án",
    details: "Chi tiết",
    code: "Xem mã nguồn",
    demo: "Xem bản demo",
    prev: "Dự án trước",
    next: "Dự án tiếp theo",
    all: "Tất cả dự án",
    problem: "Vấn đề",
    madeWith: "Làm bằng",
    personal: "Dự án cá nhân",
    university: "Dự án ở đại học",
    client: "Dự án cho khách hàng",
    loading: "Đang tải…",
    waking: "Máy chủ sẽ ngủ khi không có ai chơi. Có thể mất một phút để nó thức dậy.",
  },
  repos: {
    open: "Xem kho mã",
    live: "Xem trang web",
    empty: "Chưa có mô tả.",
    updated: "Cập nhật",
    more: "Xem thêm trên GitHub",
    error: "Không tải được hoạt động. Tất cả đều có trên GitHub.",
  },
  experience: {
    role: "Lập trình viên Full Stack · Thực tập",
    text: "Một startup làm phần mềm quản lý cho phòng thu âm nhạc. Đội kỹ thuật chỉ có người hướng dẫn và tôi, nên tôi làm ở mọi tầng: frontend bằng React, backend trên Supabase và cơ sở dữ liệu PostgreSQL, nơi tôi thiết kế bảng và truy vấn cho tính năng mới.",
    clients: "Dự án cho khách hàng",
  },
  about: {
    text: "Tháng 3/2027 tôi hoàn thành chương trình Kỹ thuật Máy tính tại UPV/EHU. Trong thời gian đó tôi đã làm việc ở một startup, làm website cho năm khách hàng và tự viết ứng dụng để sắp xếp ngày của mình.",
    ci: "Mọi thay đổi trong Recordatorios đều đi qua đây",
    steps: [
      "Kiểm thử logic",
      "Kiểm thử trên trình duyệt thật",
      "Phân tích bảo mật mã nguồn",
      "Tìm khóa bị lộ",
      "Thư viện có lỗ hổng đã biết",
    ],
    spoken: ["Tiếng Basque C1", "Tiếng Tây Ban Nha bản ngữ", "Tiếng Anh C1"],
    certificates: "Chứng chỉ gửi khi có yêu cầu",
    sand: "Cát và chữ ở trang bìa là một cảnh 3D tôi tự lập trình từ đầu, không dùng engine 3D nào.",
    play: "Chơi với cát",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps & hệ thống", "Dữ liệu & Công cụ", "AI & LLM Agent"],
    hint: "Kéo để khám phá · con lăn hoặc phím mũi tên ← →",
  },
  contact: {
    line: "Sẵn sàng cho vị trí junior từ tháng 3/2027 · Donostia hoặc từ xa",
    write: "Gửi email cho tôi",
    connect: "Kết nối",
    profile: "Xem hồ sơ",
    copy: "Sao chép địa chỉ email",
    copied: "Đã sao chép địa chỉ email.",
    copyFailed: "Không thể sao chép. Hãy chọn địa chỉ để sao chép.",
  },
  ui: {
    skip: "Chuyển đến nội dung chính",
    navigation: "Điều hướng chính",
    openMenu: "Mở menu",
    close: "Đóng",
    back: "Quay lại",
    newTab: "Mở trong thẻ mới",
    siteCode: "Mã nguồn trang này",
    search: "Tìm kiếm",
    searchPlaceholder: "Tìm kiếm các phần...",
    searchKeys: "Dùng ↑ ↓ và Enter để chọn",
    searchTouch: "Chọn một tùy chọn",
    options: "tùy chọn",
    noResults: "Không có kết quả",
    retry: "Thử từ khóa khác hoặc nhấn Esc để đóng.",
    goTo: "ĐIỀU HƯỚNG",
    language: "Ngôn ngữ",
    searchLanguage: "Tìm ngôn ngữ",
    noLanguages: "Không tìm thấy ngôn ngữ",
    theme: "Đổi giao diện",
    motionPause: "Tạm dừng hiệu ứng",
    motionResume: "Bật hiệu ứng",
    tiltEnable: "Bật điều khiển nghiêng",
    tiltEnabled: "Đã bật điều khiển nghiêng",
    tiltTouch: "Sử dụng thao tác cảm ứng",
  },
  cv: {
    unavailable: "Không thể hiển thị CV",
    fallback: "Dùng nút phía trên để mở CV trong thẻ mới.",
  },
  lost: {
    title: "Không tìm thấy trang này.",
    text: "Hãy quay lại portfolio để tiếp tục khám phá.",
    home: "Về trang chủ",
  },
  cases: {
    recordatorios: {
      line: "Ứng dụng tôi dùng để sắp xếp mỗi ngày, có mạng hay không",
      problem:
        "Tôi muốn một chỗ duy nhất cho việc mua sắm, tập gym, dọn dẹp và mục tiêu của năm: mở là dùng được ngay, kể cả khi mất sóng.",
      how: {
        title: "Lưu trên máy trước, rồi mới lên mây",
        text: "Mỗi thay đổi được lưu ngay trên thiết bị và nằm chờ trong hàng đợi. Khi có mạng, ứng dụng chỉ gửi phần đã thay đổi và báo cho các thiết bị khác theo thời gian thực.",
      },
      detail: {
        title: "Bạn nói, nó ghi lại",
        text: "Nó hiểu những câu như “nha sĩ thứ Ba lúc năm giờ” và có máy chủ MCP, nên trợ lý AI có thể tra cứu và sắp xếp công việc giúp bạn. Danh sách được chia sẻ bằng một đường liên kết.",
      },
      result: {
        title: "Chính tôi đang dùng",
        text: "Cài đặt như mọi ứng dụng khác. Mỗi thay đổi đều qua kiểm thử, kiểm thử trên trình duyệt và quét bảo mật bằng CodeQL và Gitleaks.",
      },
    },
    passwordmanager: {
      line: "Trình quản lý mật khẩu mã hóa mọi thứ ngay trong trình duyệt",
      problem:
        "Giao mật khẩu của mình cho người khác là điều không dễ. Ở đây, mật khẩu được mã hóa trong trình duyệt trước khi lưu, và những gì lên đám mây chỉ mình bạn đọc được.",
      how: {
        title: "Mật khẩu chính không được lưu ở đâu cả",
        text: "Khóa được tạo từ nó bằng PBKDF2 với 600.000 vòng lặp, nên việc đoán mò trở nên rất tốn kém. Mỗi mục được mã hóa bằng AES-256-GCM với vectơ khởi tạo riêng.",
      },
      detail: {
        title: "Mở bằng vân tay hoặc khuôn mặt",
        text: "Nhờ WebAuthn PRF, passkey của thiết bị mở két mà không cần gõ mật khẩu chính. Ứng dụng cũng tạo mã xác minh hai bước.",
      },
      result: {
        title: "Kiểm thử ở nơi quan trọng nhất",
        text: "Phần mật mã có bộ kiểm thử riêng bằng Vitest, còn các luồng chính được kiểm thử từ đầu đến cuối bằng Playwright.",
      },
    },
    regla: {
      line: "Theo dõi chu kỳ kinh nguyệt, riêng tư ngay từ đầu",
      problem:
        "Dữ liệu chu kỳ là một trong những thứ riêng tư nhất trong điện thoại. Ở đây nó chỉ nằm trên máy của bạn: không cần tài khoản và dùng được khi không có mạng.",
      how: {
        title: "Dự đoán cả khi chu kỳ không đều",
        text: "Các chu kỳ gần đây có trọng số lớn hơn, các chu kỳ bất thường nhỏ hơn. Nhờ vậy dự đoán vẫn hữu ích khi chu kỳ không đều hoặc có hội chứng buồng trứng đa nang (PCOS).",
      },
      detail: {
        title: "Đồng bộ mà máy chủ không đọc được gì",
        text: "Để dùng trên nhiều thiết bị, các ghi chép được mã hóa đầu cuối trước khi gửi đi: trong API chỉ có văn bản mã hóa. Giao diện viết bằng React, các dự án iOS và Android đã chuẩn bị sẵn với Capacitor.",
      },
      result: {
        title: "Báo cáo để mang đi khám",
        text: "Tóm tắt các chu kỳ trong một tệp PDF để mang đến buổi khám.",
      },
    },
    "who-are-ya-backend": {
      line: "Backend của trò chơi đoán cầu thủ bóng đá",
      problem:
        "Backend cho trò chơi đoán cầu thủ mỗi ngày: API mà frontend gọi tới, cùng một bảng quản trị để cập nhật cầu thủ, câu lạc bộ và giải đấu.",
      how: {
        title: "Bảng quản trị được bảo vệ",
        text: "Bảng quản trị render phía máy chủ bằng EJS để sửa chuyển nhượng, giải nghệ và quản lý quản trị viên. Truy cập dựa trên phiên (express-session) và mật khẩu được lưu bằng bcrypt. Một script seed nạp dữ liệu cầu thủ từ JSON.",
      },
      detail: {
        title: "Mô hình dữ liệu và bộ lọc",
        text: "Cầu thủ, câu lạc bộ và giải đấu là các collection MongoDB liên kết, mô hình hóa bằng Mongoose. API lọc theo tên, câu lạc bộ, vị trí, số áo hoặc quốc tịch và trả về mỗi cầu thủ kèm câu lạc bộ và giải đấu đã được populate.",
      },
      result: {
        title: "Triển khai trên Render",
        text: "API Express 5 triển khai trên Render, có kiểm thử bằng trình chạy test tích hợp của Node và CI trên GitHub Actions cho mỗi lần push.",
      },
    },
    tabs: {
      line: "Chơi cùng ban nhạc, hát và lên dây, kể cả khi ngoại tuyến",
      problem:
        "Tôi muốn có một công cụ tập luyện cho guitar, bass và giọng hát, không quảng cáo và không phụ thuộc vào mạng: mở một bài hát, chơi cùng một ban nhạc đi theo hợp âm, hát theo hướng dẫn cao độ và lên dây nhạc cụ, tất cả ngay trong trình duyệt, kể cả trong phòng tập không có sóng.",
      how: {
        title: "Ban nhạc không lệch nhịp",
        text: "Chế độ Play Along lên lịch trước từng cú quạt đàn trên đồng hồ của Web Audio. Khi trình duyệt làm chậm bộ hẹn giờ, nó bỏ qua những cú quạt đến muộn thay vì chơi dồn tất cả một lúc; khi iOS ngắt âm thanh, nó tạm dừng; và nó bù độ trễ của tai nghe Bluetooth. Bộ luyện tốc độ tăng tốc độ thêm 5% sau mỗi vòng lặp.",
      },
      detail: {
        title: "Bộ lên dây, hướng dẫn hát và hợp âm đã kiểm chứng",
        text: "Bộ lên dây tìm tần số từ micro bằng phương pháp tự tương quan, còn phần hướng dẫn hát dùng phương pháp McLeod (Pitchy). AlphaTab phát các tệp Guitar Pro và MusicXML. Mỗi bài trong thư viện đều qua bước kiểm tra hòa âm để ước lượng tông của bài, và bảng hợp âm có thể nhập và xuất ở định dạng ChordPro.",
      },
      result: {
        title: "Đã phát hành và có kiểm thử",
        text: "Một PWA trên Vercel chạy được khi ngoại tuyến nhờ Service Worker, cùng ứng dụng máy tính làm bằng Tauri. Có hơn 60 bài kiểm thử đơn vị và hơn 400 bài kiểm thử Playwright, kèm kiểm tra khả năng tiếp cận bằng axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Đi chung xe bằng Java",
      problem: "Ứng dụng máy tính nơi tài xế đăng chuyến và hành khách đặt chỗ, với logic nghiệp vụ tách khỏi giao diện.",
      how: {
        title: "Một facade, hai chế độ",
        text: "Giao diện Swing chỉ giao tiếp với facade nghiệp vụ (BLFacade). Cùng một ứng dụng chạy cục bộ với ObjectDB hoặc theo mô hình client–server, với facade được công bố thành dịch vụ web SOAP qua JAX-WS.",
      },
      detail: {
        title: "Giao dịch có rollback",
        text: "Các thao tác chạm tới đặt chỗ và số dư chạy trong một giao dịch JPA: nếu có lỗi giữa chừng, mọi thứ được hoàn tác và không có gì bị ghi dở dang.",
      },
      result: {
        title: "Đã kiểm thử",
        text: "Kiểm thử đơn vị và tích hợp với JUnit, kiểm thử dùng mock với Mockito, độ phủ với JaCoCo và phân tích với SonarCloud. Giao diện tiếng Tây Ban Nha, tiếng Basque và tiếng Anh.",
      },
    },
    salon: {
      line: "Đặt lịch trực tuyến cho một tiệm làm đẹp",
      problem:
        "Chủ tiệm ghi lịch hẹn bằng tay và qua điện thoại. Cô cần khách tự đặt lịch, không bị trùng lịch, mà vẫn thấy mọi thứ trong Google Calendar của mình.",
      how: {
        title: "Dịch vụ có thời gian chờ",
        text: "Nhuộm tóc có một giai đoạn làm việc, một khoảng chờ khi thuốc ngấm và một giai đoạn làm việc nữa. Tôi mô hình hóa mỗi dịch vụ thành ba giai đoạn đó: khoảng chờ để trống cho khách khác và hai giai đoạn làm việc không bao giờ chồng lên nhau.",
      },
      detail: {
        title: "Không trùng lịch, kể cả khi hai người đặt cùng lúc",
        text: "Mỗi lượt đặt chạy trong một giao dịch Firestore: khóa ngày, đọc lại các lịch đã xác nhận và kiểm tra khung giờ. Nếu hai người đặt cùng một lúc, chỉ một người được nhận. Lịch hẹn đồng bộ hai chiều với Google Calendar và khách nhận email xác nhận (Resend).",
      },
      result: {
        title: "Đã bàn giao",
        text: "Bảng quản trị cho chủ tiệm: lịch hẹn, khung giờ khóa, ngày nghỉ, giờ đặc biệt và kho hàng. Logic khung giờ và dịch vụ đặt lịch đều có kiểm thử. Đã bàn giao cho khách, người vẫn chưa đưa vào sử dụng.",
      },
    },
    nutricion: {
      line: "Website của một chuyên gia dinh dưỡng, có bảng quản trị và thanh toán Stripe",
      problem:
        "Một chuyên gia dinh dưỡng muốn website mang khách đến, bán các gói của cô trực tuyến và cho cô tự sửa nội dung, dịch vụ và đánh giá mà không phải nhờ ai.",
      how: {
        title: "Bảng quản trị",
        text: "Một bảng quản trị được bảo vệ để sửa nội dung, dịch vụ, đánh giá và xử lý các yêu cầu gửi từ biểu mẫu. Next.js với route phía máy chủ, Firebase và kiểm tra dữ liệu bằng Zod.",
      },
      detail: {
        title: "Thanh toán với Stripe",
        text: "Phiên thanh toán được tạo phía máy chủ bằng Stripe. Một webhook xác minh chữ ký của từng sự kiện và cập nhật đơn hàng đã thanh toán hoặc trạng thái gói đăng ký trong Firestore. Stripe vẫn đang ở chế độ thử nghiệm.",
      },
      result: {
        title: "Sẵn sàng nhận thanh toán",
        text: "Luồng thanh toán chạy trọn vẹn ở chế độ thử nghiệm. Để nhận tiền thật chỉ cần khóa live của Stripe.",
      },
    },
    deportista: {
      line: "Huấn luyện trực tuyến: website do chính vận động viên chỉnh sửa",
      problem:
        "Cô thường xuyên thay đổi giáo án, ảnh và nội dung. Mục tiêu là để cô tự làm ngay trên website mà không phụ thuộc vào lập trình viên.",
      how: {
        title: "Chỉnh sửa ngay trên trang",
        text: "Khi đăng nhập quản trị, trang chuyển sang chế độ chỉnh sửa: mọi đoạn chữ và hình ảnh được sửa tại chỗ và lưu vào Supabase khi rời khỏi ô, theo ngôn ngữ đang xem. Cô có thể ẩn hoặc hiện các khối và kéo thả để sắp xếp danh sách.",
      },
      detail: {
        title: "Supabase làm CMS",
        text: "Nội dung nằm trong một bảng Supabase với mỗi ngôn ngữ một cột và được lưu bằng upsert theo khóa. Hình ảnh lưu ở Supabase Storage. Cô còn quản lý đánh giá, yêu cầu liên hệ và quyền truy cập khóa học.",
      },
      result: {
        title: "Tự đăng bài không cần trợ giúp",
        text: "Mọi thay đổi nội dung đều thực hiện ngay trên trang, không cần code và không cần triển khai lại.",
      },
    },
    eventos: {
      line: "Tạp chí số của một thương hiệu sự kiện, với một cảnh 3D",
      problem:
        "Một thương hiệu sự kiện muốn có tạp chí số riêng: đăng bài viết, số báo và thư viện ảnh mà không phải nhờ triển khai mỗi lần, cùng một trang chủ dễ nhớ.",
      how: {
        title: "Bảng biên tập trong Sanity",
        text: "Bài viết, số báo, sự kiện và thư viện ảnh là các schema Sanity với trạng thái nháp, đang duyệt và đã xuất bản. Studio được tích hợp ngay trong website. Độc giả có thể gửi bài cộng tác, bài sẽ vào Sanity chờ duyệt.",
      },
      detail: {
        title: "Cảnh 3D điều khiển bằng thao tác cuộn",
        text: "Trang chủ là một cảnh React Three Fiber: chiếc máy bay di chuyển theo thao tác cuộn, được làm mượt ở từng khung hình để chuyển động luôn trơn tru.",
      },
      result: {
        title: "Đội ngũ tự xuất bản",
        text: "Nội dung được xuất bản từ Sanity, không cần code và không cần triển khai lại.",
      },
    },
    disenadora: {
      line: "Portfolio hình ảnh của một nhà thiết kế đồ họa",
      problem:
        "Một nhà thiết kế đồ họa cần một portfolio đặt tác phẩm lên hàng đầu: nhận diện thương hiệu, bao bì, dàn trang, nhiếp ảnh, merchandise và minh họa.",
      how: {
        title: "Mỗi lĩnh vực một phần riêng",
        text: "Mỗi phần có phong cách riêng bằng CSS Modules, trên React và Vite với TypeScript.",
      },
      detail: {
        title: "Chuyển động phục vụ tác phẩm",
        text: "Cuộn mượt với Lenis, parallax theo từng phần và thẻ nghiêng theo con trỏ với lò xo của Framer Motion. Chuyển động làm nổi bật hình ảnh thay vì tranh chỗ với chúng.",
      },
      result: {
        title: "Đã bàn giao",
        text: "Portfolio đã bàn giao cho khách hàng để giới thiệu tác phẩm của cô.",
      },
    },
  },
};

export default vi;
