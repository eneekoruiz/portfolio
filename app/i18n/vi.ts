import type { Dictionary } from "./types";

const vi: Dictionary = {
  role: "Lập trình viên Full Stack và DevSecOps",
  bio: "Tháng 3/2027 tôi hoàn thành chương trình Kỹ thuật Máy tính tại UPV/EHU. Trong thời gian đó tôi đã làm việc ở một startup, làm website cho năm khách hàng và tự viết ứng dụng để sắp xếp ngày của mình.",
  welcome: ["Chào mừng", "tôi là"],
  nav: {
    hero: "Trang chủ",
    work: "Dự án",
    experience: "Kinh nghiệm",
    skills: "Công nghệ",
    contact: "Liên hệ",
  },
  titles: {
    work: "{dự án} của tôi",
    github: "Hoạt động gần đây",
    experience: "{Kinh nghiệm}",
    skills: "{Công nghệ} tôi thành thạo",
    contact: "Trò chuyện nhé",
  },
  cta: { work: "Xem dự án", contact: "Liên hệ", cv: "Xem CV" },
  projects: {
    explore: "Khám phá dự án",
    details: "Chi tiết",
    code: "Xem mã nguồn",
    demo: "Xem bản demo",
    prev: "Dự án trước",
    next: "Dự án tiếp theo",
    problem: "Vấn đề",
    personal: "Dự án cá nhân",
    university: "Dự án đại học, làm theo nhóm",
    client: "Dự án cho khách hàng",
    loading: "Đang tải…",
    waking: "Máy chủ sẽ ngủ khi không có ai chơi. Có thể mất một phút để nó thức dậy.",
  },
  repos: {
    open: "Xem kho mã",
    live: "Xem trang web",
    empty: "Chưa có mô tả.",
    more: "Xem thêm trên GitHub",
    error: "Không tải được hoạt động. Tất cả đều có trên GitHub.",
  },
  experience: {
    role: "Lập trình viên Full Stack · Thực tập",
    when: "tháng 5 – tháng 8 năm 2026",
    text: "Một startup làm phần mềm quản lý cho phòng thu âm nhạc. Đội kỹ thuật chỉ có người hướng dẫn và tôi, nên tôi làm ở mọi tầng: frontend bằng React, backend trên Supabase và cơ sở dữ liệu PostgreSQL, nơi tôi thiết kế bảng và truy vấn cho tính năng mới.",
    degree: {
      title: "Cử nhân Kỹ thuật Máy tính",
      when: "đến tháng 3/2027",
      text: "Đại học Xứ Basque. Chuyên ngành Kỹ thuật phần mềm.",
    },
    clients: "Dự án cho khách hàng",
    clientsWhen: "tháng 4 – tháng 8 năm 2026",
  },
  strings: {
    title: "Thử gảy đàn",
    text: "Lướt ngón tay hoặc chuột qua dây đàn, hoặc chọn một hợp âm. Có âm thanh thật.",
  },
  redesign: {
    title: "Vẫn chiếc két ấy, làm mới bên ngoài",
    text: "Contras là một trong những dự án đầu tiên của tôi. Tháng 12 năm 2026, tôi làm lại toàn bộ giao diện thành một chiếc ví: mỗi tài khoản là một tấm thẻ được tạo nên từ logo của thương hiệu. Bên trong không có gì thay đổi: vẫn dữ liệu đó, vẫn cách mã hóa đó và vẫn mật khẩu chính đó.",
    before: "Trước",
    now: "Bây giờ",
  },
  cipher: {
    title: "Mã hóa thử gì đó",
    text: "Viết bất cứ điều gì. Nội dung được mã hóa ngay trong trình duyệt và không rời khỏi trang này.",
    label: "Bí mật của bạn",
  },
  checks: {
    title: "Mọi thay đổi đều đi qua đây",
    steps: [
      "Kiểm thử logic",
      "Kiểm thử trên trình duyệt thật",
      "Phân tích bảo mật mã nguồn",
      "Tìm khóa bị lộ",
      "Thư viện có lỗ hổng đã biết",
    ],
    turn: "Lật đồng hồ cát",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps & hệ thống", "AI & LLM Agent"],
    hint: "Kéo để khám phá · ← →",
  },
  contact: {
    line: "Sẵn sàng cho vị trí junior từ tháng 3/2027 · Donostia hoặc từ xa",
    spoken: ["Tiếng Tây Ban Nha bản ngữ", "Tiếng Basque C1", "Tiếng Anh C1"],
    write: "Gửi email cho tôi",
    copy: "Sao chép địa chỉ email",
    copied: "Đã sao chép địa chỉ email.",
    copyFailed: "Không thể sao chép. Hãy chọn địa chỉ để sao chép.",
  },
  ui: {
    skip: "Chuyển đến nội dung chính",
    skipIntro: "Bỏ qua",
    navigation: "Điều hướng chính",
    openMenu: "Mở menu",
    close: "Đóng",
    back: "Quay lại",
    newTab: "Mở trong thẻ mới",
    siteCode: "Mã nguồn trang này",
    search: "Tìm kiếm",
    noResults: "Không có kết quả",
    language: "Ngôn ngữ",
    theme: "Đổi giao diện",
    motionPause: "Tạm dừng hiệu ứng",
    motionResume: "Bật hiệu ứng",
  },
  lab: {
    title: "Chơi với cát", word: "Viết lên cát", write: "Viết", wind: "Gió", hint: "Kéo để rạch rãnh, chạm để tạo gợn sóng" },
  cv: { unavailable: "Không thể hiển thị CV", fallback: "Dùng nút phía trên để mở CV trong thẻ mới." },
  lost: { title: "Không tìm thấy trang này.", home: "Về trang chủ" },
  names: {
    nutricion: "Website cho chuyên gia dinh dưỡng",
    disenadora: "Portfolio cho nhà thiết kế đồ họa",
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
        text: "Đây là nơi tôi ghi lại mọi việc hằng ngày. Cài được trên điện thoại và máy tính như mọi ứng dụng khác.",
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
        text: "Phần mật mã và chiếc ví đều có bộ kiểm thử riêng bằng Vitest, còn việc đăng nhập được kiểm thử từ đầu đến cuối bằng Playwright.",
      },
    },
    helen: {
      line: "Trợ lý cá nhân của tôi: tôi nói, cô ấy làm",
      problem:
        "Đặt lịch hẹn, ghi một khoản chi, trả lời email hay giao việc cho AI là bốn ứng dụng khác nhau. Tôi muốn chỉ cần nói một câu với điện thoại hay loa là việc được làm xong.",
      how: {
        title: "Không có gì được gửi đi khi tôi chưa đồng ý",
        text: "Mô hình ngôn ngữ hiểu câu nói và chọn công cụ; máy chủ kiểm tra yêu cầu rồi chạy chúng. Nếu có gì sắp gửi cho người khác, nó nằm chờ dưới dạng một đề xuất đã ký cho đến khi tôi đồng ý với đúng nội dung đó.",
      },
      detail: {
        title: "Chưa xong thì không nói “xong”",
        text: "Đôi khi mô hình khẳng định đã làm một việc mà nó chưa làm. Trước khi hiện câu trả lời, máy chủ xem nó có khoe một việc mà chưa công cụ nào hoàn thành hay không. Nếu có, câu đó bị giữ lại và mô hình phải làm thật.",
      },
      result: {
        title: "Đang chạy thật, mã nguồn ai cũng xem được",
        text: "Bên trong là cuộc sống của tôi nên không có bản demo mở, nhưng mã nguồn thì công khai. Có hơn 400 bài kiểm thử tự động và một avatar 3D làm bằng WebGL, không dùng thư viện.",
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
        "Đằng sau trò chơi cần hai thứ: một API có dữ liệu của từng cầu thủ và một cách thuận tiện để cập nhật chúng mỗi khi có chuyển nhượng.",
      how: {
        title: "Trang quản trị chỉ dành cho quản trị viên",
        text: "Từ trang quản trị có thể thêm, sửa và xóa cầu thủ mà không cần đụng đến cơ sở dữ liệu. Muốn vào phải đăng nhập bằng tài khoản quản trị viên, và mật khẩu được lưu bằng bcrypt.",
      },
      detail: {
        title: "Mỗi cầu thủ đi kèm đội bóng và giải đấu",
        text: "Cầu thủ, đội bóng và giải đấu là các collection MongoDB được liên kết bằng Mongoose. API tìm theo tên, đội bóng, vị trí, số áo hoặc quốc tịch, và mỗi cầu thủ được trả về cùng đội và giải đấu trong một phản hồi.",
      },
      result: {
        title: "Triển khai trên Render",
        text: "API được viết bằng Express 5. Các bài kiểm thử dùng trình chạy có sẵn của Node và GitHub Actions chạy chúng sau mỗi thay đổi.",
      },
    },
    tabs: {
      line: "Chơi cùng ban nhạc, hát và lên dây, kể cả khi ngoại tuyến",
      problem:
        "Tôi muốn tập guitar, bass và hát mà không có quảng cáo và không phụ thuộc vào mạng: mở một bài hát, chơi cùng ban nhạc đi theo hợp âm rồi lên dây, kể cả trong phòng tập không có sóng.",
      how: {
        title: "Một ban nhạc không bao giờ lỡ nhịp",
        text: "Mỗi nốt được lên lịch trước theo đồng hồ của Web Audio. Nếu trình duyệt bị khựng, những nốt đến muộn sẽ được bỏ qua thay vì vang lên cùng lúc, và độ trễ của tai nghe Bluetooth được bù lại.",
      },
      detail: {
        title: "Lắng nghe bạn qua micrô",
        text: "Bộ lên dây tìm ra nốt bằng tự tương quan, còn phần hướng dẫn hát cho biết bạn có hát đúng cao độ không. Ứng dụng cũng mở được tệp Guitar Pro và MusicXML, và hợp âm của mỗi bài trong danh mục đều được kiểm tra.",
      },
      result: {
        title: "Đã phát hành và có kiểm thử",
        text: "Cài đặt ngay từ trình duyệt và chạy không cần mạng; còn có bản cho máy tính làm bằng Tauri. Có gần một trăm kiểm thử đơn vị và hơn 400 kiểm thử trên trình duyệt.",
      },
    },
    rides24ofiziala: {
      line: "Đi chung xe bằng Java",
      problem:
        "Tài xế đăng chuyến đi và hành khách đặt chỗ. Thử thách là tách phần logic khỏi giao diện để có thể thay đổi một bên mà không đụng đến bên kia.",
      how: {
        title: "Một facade, hai chế độ",
        text: "Giao diện Swing chỉ nói chuyện với một lớp facade nghiệp vụ. Nhờ vậy cùng một ứng dụng chạy được tại máy với ObjectDB hoặc theo mô hình máy khách – máy chủ, với facade được công bố dưới dạng dịch vụ web SOAP (JAX-WS).",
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
        text: "Mỗi lượt đặt chạy trong một giao dịch Firestore: khóa ngày, đọc lại các lịch đã xác nhận và kiểm tra khung giờ. Nếu hai người đặt cùng một lúc, chỉ một người được nhận. Lịch hẹn đồng bộ hai chiều với Google Calendar và người đặt nhận email xác nhận (Resend).",
      },
      result: {
        title: "Đã bàn giao",
        text: "Bảng quản trị cho chủ tiệm: lịch hẹn, khung giờ khóa, ngày nghỉ, giờ đặc biệt và kho hàng. Logic khung giờ và dịch vụ đặt lịch đều có kiểm thử. Đã bàn giao cho khách, người vẫn chưa đưa vào sử dụng.",
      },
    },
    nutricion: {
      line: "Có bảng quản trị để tự chỉnh sửa và thanh toán qua Stripe",
      problem:
        "Một chuyên gia dinh dưỡng muốn website mang khách đến, bán các gói của cô trực tuyến và cho cô tự sửa nội dung, dịch vụ và đánh giá mà không phải nhờ ai.",
      how: {
        title: "Bảng quản trị",
        text: "Từ một trang quản trị được bảo vệ, cô chỉnh sửa nội dung, dịch vụ và lời chứng thực, đồng thời quản lý các liên hệ gửi đến qua biểu mẫu. Trang được làm bằng Next.js và Firebase, dữ liệu được kiểm tra bằng Zod.",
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
        text: "Nhóm viết và đăng bài báo, số tạp chí, sự kiện và thư viện ảnh ngay trên trang web, với các trạng thái bản nháp, đang duyệt và đã đăng. Độc giả cũng có thể gửi bài, và bài sẽ chờ duyệt.",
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
      line: "Tác phẩm của cô ấy hiện ra đầu tiên, mỗi lĩnh vực một phần riêng",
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
