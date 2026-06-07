const themeConfig = {
  "nursing-sky": {
    primary: "#35C3E6",
    secondary: "#AEEBFA",
    accent: "#FFF1A8",
    background: "#F9FCFF",
    surface: "#FFFFFF",
    text: "#1F2A37",
    muted: "#6B7280"
  }
};

const icons = {
  book: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.8c0-1 0.8-1.8 1.8-1.8H20v15.8H6.8A1.8 1.8 0 0 0 5 20.6V4.8Z"/><path d="M5 20.6c0-1 0.8-1.8 1.8-1.8H20"/><path d="M8.5 7.2h7.8M8.5 10.2h5.8"/></svg>`,
  target: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12h.1"/><path d="m16.8 7.2 2-2M18 4.8h2.2V7"/></svg>`,
  journal: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h11v16H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M9 4v16M12 8h3.5M12 11h3.5M12 14h2"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.4-9-9.3C2 7.3 4.2 5 7 5c1.7 0 3 .8 4 2 1-1.2 2.3-2 4-2 2.8 0 5 2.3 4 5.7C19.5 15.6 12 20 12 20Z"/><path d="M7.2 12h2.1l1.2-2.2 2.1 4.5 1.2-2.3h3"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.2A2.2 2.2 0 0 1 5.7 5h4l2 2.2h6.6a2.2 2.2 0 0 1 2.2 2.2v7.4a2.2 2.2 0 0 1-2.2 2.2H5.7a2.2 2.2 0 0 1-2.2-2.2V7.2Z"/><path d="M3.8 10h16.4"/></svg>`,
  search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.1 4.1"/><path d="M8.2 10.8h5.2M10.8 8.2v5.2"/></svg>`,
  prompt: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-4 3v-3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="m8 9 2.4 2L8 13M12 13h4"/></svg>`,
  team: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.2" cy="8.4" r="2.8"/><circle cx="15.8" cy="8.4" r="2.8"/><path d="M3.8 19c.6-3 2.2-4.6 4.4-4.6S12 16 12.4 19"/><path d="M11.6 19c.4-3 2-4.6 4.2-4.6s3.8 1.6 4.4 4.6"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.8 13.7 9l5.5 1.8-5.5 1.8L12 18l-1.7-5.4-5.5-1.8L10.3 9 12 3.8Z"/><path d="M18.2 4.8v3.4M16.5 6.5h3.4M6.2 15.8v3.4M4.5 17.5h3.4"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 19 6v5.4c0 4.5-2.8 7.8-7 9.1-4.2-1.3-7-4.6-7-9.1V6l7-2.5Z"/><path d="M9 12.2 11 14l4-4"/></svg>`,
  growth: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19h14"/><path d="M7 17V9M12 17V5M17 17v-6"/><path d="m9.5 7.5 2.5-2.5 2.5 2.5"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 18h10.2a3.6 3.6 0 0 0 .3-7.2A5.2 5.2 0 0 0 8 9.2 4.5 4.5 0 0 0 7.5 18Z"/><path d="M9 12.5h.1M12 12.5h.1M15 12.5h.1"/></svg>`,
  wand: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 19 10.8-10.8"/><path d="m14 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z"/><path d="m19 11 .7 1.3L21 13l-1.3.7L19 15l-.7-1.3L17 13l1.3-.7L19 11Z"/></svg>`
};

const aboutItems = [
  {
    icon: "book",
    title: "Thông tin học tập",
    body: "Mình hiện là sinh viên ngành Điều dưỡng tại Trường Đại học Y Dược, Đại học Quốc gia Hà Nội. Mình quan tâm đến việc ứng dụng công nghệ số và trí tuệ nhân tạo trong học tập, tổ chức tài liệu, tìm kiếm kiến thức y khoa và hỗ trợ hoạt động chăm sóc người bệnh."
  },
  {
    icon: "target",
    title: "Mục tiêu học phần",
    body: "Qua học phần này, mình muốn rèn luyện năng lực sử dụng công cụ số trong học tập, bao gồm quản lý dữ liệu, tìm kiếm và đánh giá thông tin, xây dựng prompt, cộng tác trực tuyến, sáng tạo nội dung bằng AI và nhận thức về trách nhiệm khi sử dụng AI trong môi trường học thuật."
  },
  {
    icon: "journal",
    title: "Lý do xây dựng portfolio",
    body: "Mình xây dựng portfolio này để hệ thống hóa quá trình học tập, lưu trữ minh chứng thực hành và nhìn lại sự tiến bộ qua từng bài tập. Đây cũng là cách để mình tự đánh giá việc dùng công cụ số trong học tập và phát triển kỹ năng nghề nghiệp."
  },
  {
    icon: "heart",
    title: "Kỹ năng muốn phát triển",
    body: "Mình muốn phát triển kỹ năng tổ chức tài liệu, tìm kiếm nguồn tin y khoa đáng tin cậy, viết prompt phục vụ học tập, thiết kế nội dung truyền thông sức khỏe, làm việc nhóm trực tuyến và sử dụng AI có trách nhiệm trong lĩnh vực chăm sóc sức khỏe."
  }
];

const assignments = [
  {
    number: "01",
    icon: "folder",
    title: "Quản lý tệp và thư mục",
    summary: "Thực hành tạo, đổi tên, sao chép, di chuyển, xóa và khôi phục tài liệu học tập một cách khoa học.",
    objective: "Rèn luyện kỹ năng quản lý tệp và thư mục trên máy tính, biết cách tạo, đổi tên, sao chép, di chuyển, xóa và khôi phục tài liệu học tập một cách khoa học.",
    process: "Mình thực hành mở File Explorer, truy cập ổ đĩa, tạo thư mục cá nhân ThucHanh_Nguyễn Diệu Thu, tạo tệp GhiChu.txt, đổi tên thành GhiChuQuanTrong.txt, tạo thư mục con TaiLieu, sao chép, di chuyển, xóa và khôi phục tệp theo yêu cầu bài thực hành.",
    result: "Mình hoàn thành đầy đủ chuỗi thao tác quản lý tệp và thư mục, đồng thời hình thành thói quen lưu trữ tài liệu học tập theo cấu trúc rõ ràng, thuận tiện cho việc tìm kiếm, chỉnh sửa và nộp bài.",
    lesson: "Quản lý tệp là kỹ năng nền tảng trong học tập số. Khi tài liệu được tổ chức tốt, mình giảm nguy cơ thất lạc file, dễ sao lưu và dễ kiểm soát các phiên bản tài liệu.",
    application: "Trong học tập Điều dưỡng, mình cần quản lý nhiều loại tài liệu như giáo trình, tài liệu chăm sóc người bệnh, biểu mẫu thực hành, hình ảnh minh chứng và báo cáo học phần. Kỹ năng tổ chức thư mục giúp quá trình học tập chính xác và chuyên nghiệp hơn.",
    pdf: "files/tuan1.pdf"
  },
  {
    number: "02",
    icon: "search",
    title: "AI trong công tác điều dưỡng và chăm sóc người bệnh",
    summary: "Tìm kiếm và đánh giá tài liệu học thuật về ứng dụng trí tuệ nhân tạo trong điều dưỡng giai đoạn 2020-2025.",
    objective: "Rèn luyện khả năng tìm kiếm, chọn lọc và đánh giá thông tin học thuật về ứng dụng trí tuệ nhân tạo trong điều dưỡng và chăm sóc người bệnh giai đoạn 2020-2025.",
    process: "Mình lựa chọn chủ đề Ứng dụng trí tuệ nhân tạo trong công tác điều dưỡng và chăm sóc người bệnh giai đoạn 2020-2025. Quá trình tìm kiếm sử dụng các nguồn như Google Scholar, PubMed, ScienceDirect, WHO, OECD, International Council of Nurses và các nguồn mở uy tín khác. Tài liệu được đánh giá theo độ tin cậy, tính cập nhật và mức độ liên quan đến điều dưỡng.",
    result: "Mình tổng hợp được 12 tài liệu liên quan đến AI trong điều dưỡng, bao gồm báo cáo quốc tế, tài liệu chuyên ngành và bài báo khoa học. Nội dung cho thấy AI có thể hỗ trợ giám sát dấu hiệu sinh tồn, dự báo nguy cơ biến chứng, hỗ trợ ra quyết định lâm sàng, quản lý hồ sơ bệnh án điện tử và giáo dục sức khỏe.",
    lesson: "Thông tin y khoa cần được kiểm chứng từ nguồn đáng tin cậy. Khi nghiên cứu AI trong điều dưỡng, mình cần ưu tiên tài liệu từ tổ chức chuyên môn, tạp chí khoa học và nguồn có tính cập nhật cao.",
    application: "Kỹ năng tìm kiếm và đánh giá thông tin giúp mình tiếp cận y học chứng cứ, hiểu rõ vai trò của AI trong chăm sóc người bệnh và nhận diện các thách thức như bảo mật dữ liệu, chi phí triển khai, tích hợp hệ thống và đào tạo nhân lực.",
    pdf: "files/tuan2.pdf"
  },
  {
    number: "03",
    icon: "prompt",
    title: "Viết prompt hiệu quả",
    summary: "Thử nghiệm prompt cơ bản, cải tiến và nâng cao để học tập Điều dưỡng hiệu quả hơn.",
    objective: "Phát triển kỹ năng viết prompt để khai thác hiệu quả AI trong học tập Điều dưỡng, gồm tóm tắt bài báo khoa học, giải thích khái niệm kiểm soát nhiễm khuẩn và tạo câu hỏi ôn tập về an toàn người bệnh.",
    process: "Mình thử nghiệm ba tác vụ học tập: tóm tắt bài báo khoa học điều dưỡng, giải thích khái niệm kiểm soát nhiễm khuẩn và tạo bộ câu hỏi ôn tập. Mỗi tác vụ được xây dựng với ba mức prompt: cơ bản, cải tiến và nâng cao, sau đó so sánh kết quả đầu ra.",
    result: "Mình nhận thấy prompt nâng cao cho kết quả tốt nhất vì có vai trò chuyên môn, cấu trúc rõ ràng và phù hợp với sinh viên điều dưỡng. Prompt cơ bản thường chung chung, còn prompt cải tiến tốt hơn nhưng chưa tối ưu bằng prompt có role prompting, chain-of-thought hoặc few-shot.",
    lesson: "Kỹ năng viết prompt ảnh hưởng trực tiếp đến chất lượng học tập với AI. Prompt càng cụ thể về vai trò, mục tiêu, cấu trúc và đối tượng học thì kết quả càng dễ sử dụng và phù hợp hơn.",
    application: "Prompt hiệu quả có thể hỗ trợ tóm tắt tài liệu điều dưỡng, giải thích quy trình chăm sóc, hệ thống hóa kiến thức kiểm soát nhiễm khuẩn, tạo câu hỏi ôn tập về an toàn người bệnh và chuẩn bị nội dung học tập.",
    pdf: "files/tuan3.pdf"
  },
  {
    number: "04",
    icon: "team",
    title: "Dự án truyền thông phòng ngừa tăng huyết áp",
    summary: "Phối hợp trực tuyến để xây dựng tài liệu truyền thông về phòng ngừa tăng huyết áp ở người trẻ.",
    objective: "Rèn luyện kỹ năng sử dụng công cụ hợp tác trực tuyến để quản lý nhiệm vụ, soạn thảo tài liệu, lưu trữ dữ liệu và giao tiếp nhóm trong một dự án học tập.",
    process: "Mình tham gia dự án nhóm Xây dựng tài liệu truyền thông về phòng ngừa tăng huyết áp ở người trẻ. Các công cụ được sử dụng gồm Trello để quản lý nhiệm vụ, Google Docs để soạn thảo cộng tác, Google Drive để lưu trữ tài liệu và Zalo/Microsoft Teams để trao đổi nhóm. Mình phụ trách tổng hợp tài liệu, soạn nội dung về nguyên nhân và biện pháp phòng ngừa, đồng thời theo dõi tiến độ nhiệm vụ cá nhân.",
    result: "Nhóm có quy trình làm việc rõ ràng hơn, nhiệm vụ được phân chia theo trạng thái Cần làm, Đang làm, Chờ duyệt và Hoàn thành. Mình biết cách quản lý thẻ Trello, đóng góp trên Google Docs, tổ chức thư mục Drive và trao đổi tiến độ với nhóm.",
    lesson: "Hợp tác trực tuyến hiệu quả cần phân công rõ ràng, lưu trữ có hệ thống và giao tiếp đúng thời điểm. Các công cụ số giúp giảm bỏ sót nhiệm vụ, tránh nhầm phiên bản tài liệu và tăng tính minh bạch trong làm việc nhóm.",
    application: "Trong Điều dưỡng, làm việc nhóm là năng lực quan trọng. Kỹ năng cộng tác trực tuyến có thể áp dụng vào chuẩn bị tài liệu giáo dục sức khỏe, xây dựng kế hoạch chăm sóc, phối hợp nhóm thực hành và truyền thông phòng bệnh cho cộng đồng.",
    pdf: "files/tuan4.pdf"
  },
  {
    number: "05",
    icon: "sparkle",
    title: "Sáng tạo nội dung AI - Infographic phòng dịch Covid",
    summary: "Sử dụng AI tạo sinh và Canva Magic Design để xây dựng infographic phòng dịch Covid.",
    objective: "Thực hành sử dụng AI tạo sinh để hỗ trợ xây dựng sản phẩm nội dung số, cụ thể là infographic hoặc tài liệu trực quan về chủ đề phòng dịch Covid.",
    process: "Mình sử dụng ChatGPT để xây dựng dàn ý và nội dung cho sản phẩm, công cụ AI tạo ảnh để tạo hình minh họa về Covid trong bối cảnh học tập/làm việc hiện đại, và Canva Magic Design để dàn trang, thiết kế infographic. Quá trình gồm viết prompt, nhận kết quả, đánh giá, chỉnh sửa và hoàn thiện sản phẩm.",
    result: "Mình xây dựng được quy trình sáng tạo nội dung có sự hỗ trợ của AI. ChatGPT hỗ trợ tạo nội dung nhanh, AI tạo ảnh cung cấp hình minh họa trực quan, Canva giúp rút ngắn thời gian thiết kế. Mình cũng nhận diện được các lỗi cần kiểm tra như chữ sai trong ảnh, tay/ngón tay méo, lỗi font tiếng Việt hoặc bố cục chưa phù hợp.",
    lesson: "AI có thể hỗ trợ mạnh ở giai đoạn lên ý tưởng, tạo bản nháp và thiết kế ban đầu, nhưng sản phẩm cuối cùng vẫn cần con người kiểm tra, chỉnh sửa và đảm bảo tính chính xác, dễ đọc và phù hợp với đối tượng người xem.",
    application: "Kỹ năng sáng tạo nội dung bằng AI có thể áp dụng vào truyền thông sức khỏe, thiết kế infographic phòng bệnh, tài liệu giáo dục người bệnh, poster kiểm soát nhiễm khuẩn và nội dung hướng dẫn chăm sóc sức khỏe cộng đồng.",
    pdf: "files/tuan5.pdf"
  },
  {
    number: "06",
    icon: "shield",
    title: "AI có trách nhiệm",
    summary: "Tìm hiểu nguyên tắc minh bạch, kiểm chứng, tránh đạo văn, bảo mật thông tin và phát triển năng lực tự học khi dùng AI.",
    objective: "Hiểu và thực hành nguyên tắc sử dụng AI có trách nhiệm trong học tập và nghiên cứu, bao gồm minh bạch, kiểm chứng, tránh đạo văn, bảo mật thông tin và phát triển năng lực tự học.",
    process: "Mình nghiên cứu chính sách về AI trong môi trường học thuật, thực hiện nhiệm vụ viết đề cương bài luận về tác động của biến đổi khí hậu đến nông nghiệp vùng Đồng bằng sông Cửu Long với sự hỗ trợ của AI, ghi lại prompt, đầu ra, quá trình đánh giá, chỉnh sửa và trích dẫn việc sử dụng AI.",
    result: "Mình hiểu được ranh giới giữa sử dụng AI hợp lý và gian lận học thuật. AI có thể hỗ trợ lập dàn ý, gợi ý ý tưởng và chỉnh sửa ngôn ngữ, nhưng không được dùng để viết hộ toàn bộ bài làm hoặc nộp nguyên văn nội dung do AI tạo ra.",
    lesson: "Sử dụng AI có trách nhiệm đòi hỏi người học phải chịu trách nhiệm cuối cùng với sản phẩm, minh bạch việc sử dụng AI, kiểm chứng thông tin, bảo mật dữ liệu và không để AI thay thế quá trình tư duy.",
    application: "Trong lĩnh vực sức khỏe, việc sử dụng AI càng cần thận trọng vì thông tin sai lệch có thể ảnh hưởng đến nhận thức và hành vi chăm sóc sức khỏe. Sinh viên điều dưỡng cần biết dùng AI như công cụ hỗ trợ học tập, không xem AI là nguồn chuyên môn cuối cùng.",
    pdf: "files/tuan6.pdf"
  }
];

const reflections = [
  ["cloud", "Những gì đã học được", "Qua 6 bài tập, mình học được cách quản lý tài liệu số, tìm kiếm và đánh giá thông tin học thuật, viết prompt hiệu quả, cộng tác trực tuyến, sáng tạo nội dung với AI và sử dụng AI có trách nhiệm."],
  ["growth", "Kỹ năng đã cải thiện", "Các kỹ năng được cải thiện gồm tổ chức tài liệu, đánh giá nguồn tin y khoa, tư duy phản biện, viết prompt, làm việc nhóm, thiết kế nội dung truyền thông sức khỏe và kiểm soát chất lượng đầu ra của AI."],
  ["search", "Khó khăn gặp phải", "Khó khăn chính là chọn lọc nguồn thông tin đáng tin cậy, viết prompt đủ rõ, xử lý nhiều tài liệu, kiểm tra độ chính xác của nội dung AI tạo ra và đảm bảo sản phẩm phù hợp với môi trường học thuật."],
  ["wand", "Cách khắc phục", "Mình khắc phục bằng cách chia nhỏ nhiệm vụ, đối chiếu nhiều nguồn chính thống, tự biên tập lại nội dung, lưu lại quá trình sử dụng AI và kiểm tra sản phẩm trước khi hoàn thiện."],
  ["target", "Định hướng tương lai", "Các kỹ năng này có thể tiếp tục áp dụng vào học tập Điều dưỡng, nghiên cứu tài liệu, xây dựng kế hoạch chăm sóc, truyền thông giáo dục sức khỏe, làm việc nhóm và sử dụng AI hỗ trợ học tập có kiểm soát."],
  ["heart", "Liên hệ lĩnh vực quan tâm", "Với định hướng Điều dưỡng, portfolio cho thấy công cụ số và AI có thể hỗ trợ hiệu quả cho học tập và truyền thông sức khỏe nếu được sử dụng đúng cách. Điều quan trọng là kết hợp công nghệ với tư duy kiểm chứng, trách nhiệm học thuật và sự thận trọng trong chăm sóc người bệnh."]
];

const aboutGrid = document.getElementById("about-grid");
if (aboutGrid) {
  aboutGrid.innerHTML = aboutItems.map((item, index) => `
    <article class="about-card">
      <div class="card-icon-row">
        <span class="cute-icon">${icons[item.icon]}</span>
        <span class="item-index">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.body}</p>
    </article>
  `).join("");
}

const assignmentGrid = document.getElementById("assignment-grid");
if (assignmentGrid) {
  assignmentGrid.innerHTML = assignments.map((assignment, index) => `
    <article class="assignment-card">
      <div class="assignment-top">
        <div class="assignment-id">
          <span class="cute-icon">${icons[assignment.icon]}</span>
          <span class="assignment-number">${assignment.number}</span>
        </div>
        <span class="pdf-status">PDF đã cập nhật</span>
      </div>
      <h3>${assignment.title}</h3>
      <p>${assignment.summary}</p>
      <div class="card-actions">
        <button class="button" type="button" data-detail-index="${index}">Xem chi tiết</button>
        <a class="button-muted" href="${assignment.pdf}" target="_blank" rel="noopener">Mở PDF</a>
      </div>
    </article>
  `).join("");
}

const reflectionGrid = document.getElementById("reflection-grid");
if (reflectionGrid) {
  reflectionGrid.innerHTML = reflections.map(([icon, title, body], index) => `
    <article class="reflection-card">
      <div class="card-icon-row">
        <span class="cute-icon">${icons[icon]}</span>
        <span class="item-index">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3>${title}</h3>
      <p>${body}</p>
    </article>
  `).join("");
}

const detailDialog = document.getElementById("detail-dialog");
const dialogNumber = document.getElementById("dialog-number");
const dialogTitle = document.getElementById("dialog-title");
const detailBody = document.getElementById("detail-body");
const dialogClose = document.querySelector(".dialog-close");
const dialogPdf = document.getElementById("dialog-pdf");

function renderDetail(assignment) {
  dialogNumber.textContent = `Bài ${assignment.number}`;
  dialogTitle.textContent = assignment.title;
  if (dialogPdf) {
    dialogPdf.href = assignment.pdf;
  }
  detailBody.innerHTML = [
    ["Mục tiêu", assignment.objective],
    ["Tóm tắt quá trình thực hiện", assignment.process],
    ["Kết quả đạt được", assignment.result],
    ["Bài học rút ra", assignment.lesson],
    ["Ứng dụng thực tế với ngành Điều dưỡng", assignment.application]
  ].map(([title, body]) => `
    <section class="detail-section">
      <h4>${title}</h4>
      <p>${body}</p>
    </section>
  `).join("");
}

document.addEventListener("click", (event) => {
  const detailButton = event.target.closest("[data-detail-index]");
  if (detailButton && detailDialog) {
    renderDetail(assignments[Number(detailButton.dataset.detailIndex)]);
    detailDialog.showModal();
    return;
  }

  const anchor = event.target.closest("a[href^='#']");
  if (!anchor) return;

  const target = document.querySelector(anchor.getAttribute("href"));
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  closeMenu();
});

if (dialogClose && detailDialog) {
  dialogClose.addEventListener("click", () => detailDialog.close());
}

if (detailDialog) {
  detailDialog.addEventListener("click", (event) => {
    if (event.target === detailDialog) {
      detailDialog.close();
    }
  });
}

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

function closeMenu() {
  if (!navToggle || !navMenu) return;
  navMenu.classList.remove("is-open");
  document.body.classList.remove("menu-open");
  navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}
