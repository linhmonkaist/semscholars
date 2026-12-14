import type { Metadata } from "next"
import Link from "next/link"
import { Clock3, Eye, Mail, Phone, TrendingUp } from "lucide-react"

export const metadata: Metadata = {
  title: "Trợ lý giấy tờ | SEM Scholars",
  description:
    "Dịch vụ Trợ lý giấy tờ của SEM Scholars: nhắc deadline, theo dõi chứng chỉ, dịch thuật và hợp pháp hoá giấy tờ, mở tài khoản và điền đơn apply.",
}

const contactEmail = "semscholars.team@gmail.com"
const salesPhone = "0912852643"
const salesPhoneDisplay = "0912 852 643"
const semScholarsFacebookURL = "https://www.facebook.com/SEMScholarsTeam"

const highlights = [
  "Nhắc & đôn đốc deadline",
  "Theo dõi chứng chỉ IELTS, TOEFL, SAT…",
  "Dịch thuật & hợp pháp hoá giấy tờ",
  "Mở tài khoản & điền đơn apply",
]

const benefits = [
  {
    icon: Clock3,
    title: "An tâm tuyệt đối về deadline",
    text: "Không lo bỏ lỡ hạn chót nộp hồ sơ hay chứng chỉ nhờ hệ thống nhắc nhở và đôn đốc chủ động từ trợ lý.",
  },
  {
    icon: TrendingUp,
    title: "Giảm tải áp lực tối đa",
    text: "Học sinh dồn sức cho điểm số và bài luận; mọi việc rườm rà về thủ tục đã có trợ lý lo liệu.",
  },
  {
    icon: Eye,
    title: "Minh bạch & sát sao",
    text: "Phụ huynh luôn nắm rõ tiến độ của con qua các bản cập nhật định kỳ và sự đồng hành xuyên suốt.",
  },
]

type Stage = {
  title: string
  note?: string
  callout?: { label: string; text: string }
  items: { label: string; text: string }[]
}

const stages: Stage[] = [
  {
    title: "Chuẩn bị & Khởi động",
    items: [
      {
        label: "Danh mục hồ sơ",
        text: "phối hợp cùng Mentor chuẩn hoá toàn bộ danh sách giấy tờ cần thiết cho từng trường.",
      },
      {
        label: "Lộ trình & deadline",
        text: "thiết lập timeline chi tiết và các mốc hạn chót nộp đơn dựa trên template chuẩn quốc tế.",
      },
    ],
  },
  {
    title: "Theo dõi & Đôn đốc tiến độ",
    callout: {
      label: "Điểm thi chuẩn hoá — áp dụng cho mọi trường hợp",
      text: "nhắc nhở và kiểm soát việc gửi báo cáo điểm chính thức (IELTS, TOEFL, SAT…) qua cổng điện tử đúng thời hạn.",
    },
    items: [
      {
        label: "Trường hợp 1 — Team làm giấy tờ",
        text: "đôn đốc học sinh cung cấp thông tin và giấy tờ gốc từ sớm.",
      },
      {
        label: "Trường hợp 2 — Gia đình tự làm giấy tờ",
        text: "kiểm soát tiến độ làm giấy tờ, nhắc gửi bản scan đạt chuẩn đúng hạn.",
      },
    ],
  },
  {
    title: "Thực hiện & Hoàn thiện đơn",
    items: [
      {
        label: "Team mở tài khoản & điền đơn trước",
        text: "ngay khi cổng nộp đơn mở, team mở tài khoản và điền sẵn thông tin cá nhân, học thuật cơ bản; tổ chức buổi họp hỗ trợ học sinh xử lý các mục phức tạp.",
      },
      {
        label: "Bàn giao để kiểm tra",
        text: "bàn giao toàn bộ tài khoản để học sinh và phụ huynh kiểm tra lại thông tin lần cuối trước khi nộp.",
      },
      {
        label: "Thanh toán phí nộp đơn",
        text: "học sinh tự thanh toán phí apply (application fee); team hướng dẫn quy trình và xác nhận nộp đơn thành công. Trường hợp cần team thanh toán giúp, phí dịch vụ được tính thêm tuỳ theo phí apply của từng trường và tỷ giá ngoại tệ.",
      },
    ],
  },
  {
    title: "Gửi hồ sơ cứng sang trường",
    note: "(nếu trường yêu cầu)",
    items: [
      {
        label: "Trường hợp 1 — Gia đình tự gửi",
        text: "họp cùng học sinh kiểm tra đầy đủ danh sách giấy tờ trước khi gia đình gửi đi.",
      },
      {
        label: "Trường hợp 2 — Team gửi giúp",
        text: "team thu thập và in ấn hồ sơ, họp kiểm tra danh sách giấy tờ cùng học sinh, sau đó đóng gói giấy tờ và gửi sang trường theo đúng địa chỉ.",
      },
    ],
  },
]

const addOns = [
  {
    name: "+ Team làm giấy tờ",
    includes:
      "Team làm thay gia đình: dịch thuật, công chứng, hợp pháp hoá / apostille học bạ, bảng điểm, bằng cấp — theo yêu cầu của từng trường",
    price: "Báo giá riêng",
    unit: "tuỳ từng trường",
  },
  {
    name: "+ Team gửi hồ sơ sang trường",
    includes:
      "Team thu thập, in ấn hồ sơ; họp kiểm tra danh sách giấy tờ cùng học sinh; đóng gói và gửi hồ sơ cứng sang trường theo đúng địa chỉ",
    price: "+ 3.200.000đ",
    unit: "/ trường",
  },
  {
    name: "+ Team thanh toán phí apply",
    includes: "Team thanh toán phí nộp đơn (application fee) thay gia đình",
    price: "Báo giá riêng",
    unit: "tuỳ phí apply & tỷ giá",
  },
]

export default function TroLyGiayToPage() {
  return (
    <main className="w-full bg-[#FAFAFA] text-[#171717]">
      {/* Mở đầu */}
      <header className="bg-[#F6E7E9] px-4 pb-16 pt-12 md:px-6 md:pb-20 md:pt-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          <p className="text-sm text-slate-600">
            <Link href="/courses" className="hover:text-[#A40E20]">
              Tất cả gói
            </Link>{" "}
            /{" "}
            <Link href="/courses#yellow-stamp" className="hover:text-[#A40E20]">
              Dịch vụ giấy tờ và apply
            </Link>
          </p>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#A40E20]">SEM Scholars · Dịch vụ bổ trợ</p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#A40E20] md:text-6xl">Trợ lý giấy tờ</h1>
          <p className="max-w-3xl text-xl font-medium leading-relaxed text-[#262626] md:text-2xl">
            Con tập trung 100% vào học tập và bài luận — giấy tờ, thủ tục và deadline đã có trợ lý lo.
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-[#262626] md:text-lg">
            Trong hành trình săn học bổng và nộp hồ sơ du học, khối lượng giấy tờ hành chính và các mốc hạn chót là rất
            lớn, dễ khiến học sinh quá tải và phụ huynh lo lắng. Trợ lý giấy tờ giám sát và hỗ trợ sát sao mọi chi tiết về
            tiến độ, lịch trình và thủ tục — từ ngày khởi động đến khi hồ sơ được nộp thành công.
          </p>
          <div className="flex flex-wrap gap-3">
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#E5E5E5] bg-white px-4 py-2 text-sm font-medium text-[#A40E20] md:text-base"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Lợi ích */}
      <section className="px-4 pt-14 md:px-6 md:pt-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-8">
          <h2 className="text-2xl font-bold md:text-3xl">Vì sao gia đình chọn Trợ lý giấy tờ?</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex flex-col gap-3 rounded-2xl border border-[#E5E5E5] bg-white p-6 md:p-7">
                <Icon aria-hidden="true" className="h-9 w-9 text-[#A40E20]" strokeWidth={1.8} />
                <h3 className="text-lg font-bold md:text-xl">{title}</h3>
                <p className="text-[#737373]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 giai đoạn */}
      <section className="px-4 pt-14 md:px-6 md:pt-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold md:text-3xl">Trợ lý đồng hành qua 4 giai đoạn</h2>
            <p className="text-[#737373] md:text-lg">
              Phối hợp chặt chẽ cùng Mentor, học sinh và phụ huynh từ ngày đầu đến khi hồ sơ tới trường.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {stages.map((stage, index) => (
              <div
                key={stage.title}
                className="flex flex-col gap-4 rounded-2xl border border-t-4 border-[#E5E5E5] border-t-[#A40E20] bg-white p-6 md:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A40E20] text-lg font-bold text-white">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-bold md:text-xl">
                    {stage.title}{" "}
                    {stage.note && <span className="text-base font-medium text-[#737373]">{stage.note}</span>}
                  </h3>
                </div>
                {stage.callout && (
                  <div className="rounded-lg bg-[#F6E7E9] px-4 py-3 text-[#262626]">
                    <strong className="text-[#A40E20]">{stage.callout.label}:</strong> {stage.callout.text}
                  </div>
                )}
                <ul className="flex list-disc flex-col gap-2 pl-5 text-[#262626]">
                  {stage.items.map((item) => (
                    <li key={item.label}>
                      <strong>{item.label}:</strong> {item.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bảng phí */}
      <section className="px-4 pt-14 md:px-6 md:pt-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold md:text-3xl">Bảng phí</h2>
            <p className="text-[#737373] md:text-lg">
              Phí tính theo số trường bạn apply. Mọi gia đình bắt đầu với phí cơ bản; các dịch vụ thêm được cộng vào phí cơ
              bản nếu gia đình chọn.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[#E5E5E5] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-[#262626] text-white">
                  <th scope="col" className="w-[32%] px-6 py-4 font-semibold">
                    Hạng mục
                  </th>
                  <th scope="col" className="w-[44%] px-6 py-4 font-semibold">
                    Bao gồm
                  </th>
                  <th scope="col" className="w-[24%] px-6 py-4 text-right font-semibold">
                    Phí
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#E5E5E5] bg-[#F6E7E9] align-top">
                  <th scope="row" className="px-6 py-5 font-normal">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-bold text-[#A40E20]">Phí cơ bản</span>
                      <span className="text-sm text-[#262626]">
                        Gia đình tự làm dịch thuật công chứng, apostille, tự thanh toán phí apply và tự gửi hồ sơ sang
                        trường
                      </span>
                    </div>
                  </th>
                  <td className="px-6 py-5 text-[#262626]">
                    <div className="flex flex-col gap-1">
                      <span>
                        <strong>GĐ 1:</strong> danh mục hồ sơ, timeline &amp; deadline
                      </span>
                      <span>
                        <strong>GĐ 2:</strong> nhắc điểm thi chuẩn hoá, theo dõi tiến độ giấy tờ
                      </span>
                      <span>
                        <strong>GĐ 3:</strong> mở tài khoản, điền đơn, bàn giao, hướng dẫn nộp
                      </span>
                      <span>
                        <strong>GĐ 4:</strong> họp kiểm tra danh sách giấy tờ trước khi gia đình gửi
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xl font-extrabold text-[#A40E20] md:text-2xl">1.200.000đ</span>
                      <span className="text-sm text-[#262626]">/ trường</span>
                    </div>
                  </td>
                </tr>
                {addOns.map((row) => (
                  <tr key={row.name} className="border-b border-[#E5E5E5] align-top last:border-b-0">
                    <th scope="row" className="px-6 py-5 font-normal">
                      <div className="flex flex-col gap-1.5">
                        <span className="font-bold">{row.name}</span>
                        <span className="text-sm text-[#737373]">Dịch vụ thêm, cộng vào phí cơ bản</span>
                      </div>
                    </th>
                    <td className="px-6 py-5 text-[#262626]">{row.includes}</td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-lg font-bold md:text-xl">{row.price}</span>
                        <span className="text-sm text-[#737373]">{row.unit}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Liên hệ */}
      <section className="px-4 pb-16 pt-14 md:px-6 md:pb-20 md:pt-16">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-8 rounded-2xl bg-[#262626] p-8 text-white md:p-12">
          <div className="flex max-w-xl flex-col gap-2">
            <h2 className="text-2xl font-bold md:text-3xl">Nhận báo giá cụ thể cho gia đình bạn</h2>
            <p className="text-[#F6E7E9] md:text-lg">
              Gửi cho chúng tôi danh sách trường dự định apply — trợ lý sẽ tính chi phí chi tiết theo đúng nhu cầu của gia
              đình.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={`tel:${salesPhone}`}
              className="inline-flex items-center gap-2 text-white underline underline-offset-4 hover:text-[#F6E7E9]"
            >
              <Phone aria-hidden="true" className="h-5 w-5" />
              Zalo / Hotline: {salesPhoneDisplay}
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-2 text-white underline underline-offset-4 hover:text-[#F6E7E9]"
            >
              <Mail aria-hidden="true" className="h-5 w-5" />
              {contactEmail}
            </a>
            <Link
              href={semScholarsFacebookURL}
              target="_blank"
              className="inline-flex items-center justify-center rounded-lg bg-[#A40E20] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#8A0C1B]"
            >
              Nhận tư vấn qua Facebook
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
