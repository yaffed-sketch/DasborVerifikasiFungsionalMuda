import { useMemo, useState, type ReactNode } from "react"

type IconName = "archive" | "bell" | "calendar" | "check" | "chevron" | "clock" | "close" | "document" | "eye" | "history" | "home" | "logout" | "menu" | "printer" | "search" | "shield" | "upload" | "user" | "warning"

type Modal = { type: "verification" id: string } | {
  type: "rejection"
  id: string
} | { type: "schedule-detail" id: string } | {
  type: "follow-up"
  id: string
} | { type: "history" id: string } | null

const services = [
  {
    id: "WST-2025-04182",
    kind: "Pendaftaran Wasiat Terbuka",
    applicant: "Rama Adiwijaya",
    received: "12 Mei 2025",
    verified: "14 Mei 2025",
    due: "28 Mei 2025",
    day: 4,
    initials: "RA",
    checks: [
      ["Verifikasi Umum Permohonan", "Sesuai"],
      ["Verifikasi Data Wasiat", "Sesuai"],
      [
        "Verifikasi Akta Penyimpanan (Akta van depot/Supersciptie) dari Pemohon",
        "Sesuai",
      ],
      ["Verifikasi Data dan Informasi para Ahli Waris", "Sesuai"],
    ],
  },
  {
    id: "WST-2025-04179",
    kind: "Pendaftaran Wasiat Tertutup",
    applicant: "Citra Lestari",
    received: "9 Mei 2025",
    verified: "13 Mei 2025",
    due: "27 Mei 2025",
    day: 9,
    initials: "CL",
    checks: [
      ["Verifikasi Umum Permohonan", "Sesuai"],
      ["Verifikasi Data Wasiat", "Sesuai"],
      [
        "Verifikasi Akta Penyimpanan (Akta van depot/Supersciptie) dari Pemohon",
        "Perlu tinjauan",
      ],
      ["Verifikasi Data dan Informasi para Ahli Waris", "Sesuai"],
    ],
  },
  {
    id: "WST-2025-04165",
    kind: "Permohonan Salinan Wasiat",
    applicant: "Budi Santoso",
    received: "6 Mei 2025",
    verified: "8 Mei 2025",
    due: "22 Mei 2025",
    day: 13,
    initials: "BS",
    checks: [
      ["Verifikasi Umum Permohonan", "Sesuai"],
      ["Verifikasi Data Wasiat", "Sesuai"],
      [
        "Verifikasi Akta Penyimpanan (Akta van depot/Supersciptie) dari Pemohon",
        "Sesuai",
      ],
      ["Verifikasi Data dan Informasi para Ahli Waris", "Sesuai"],
    ],
  },
  {
    id: "WST-2025-04151",
    kind: "Pendaftaran Wasiat Terbuka",
    applicant: "Nadia Permatasari",
    received: "5 Mei 2025",
    verified: "7 Mei 2025",
    due: "21 Mei 2025",
    day: 14,
    initials: "NP",
    checks: [
      ["Verifikasi Umum Permohonan", "Sesuai"],
      ["Verifikasi Data Wasiat", "Sesuai"],
      [
        "Verifikasi Akta Penyimpanan (Akta van depot/Supersciptie) dari Pemohon",
        "Sesuai",
      ],
      ["Verifikasi Data dan Informasi para Ahli Waris", "Perlu tinjauan"],
    ],
  },
]

const scheduled = [
  {
    id: "WST-2025-04098",
    applicant: "Dimas Mahendra",
    due: "23 Mei 2025",
    day: 12,
    schedule: "Selasa, 20 Mei 2025",
    time: "10.00 WIB",
    phone: "0812 8876 2104",
    status: "Disetujui",
    heirs: [
      { name: "Dimas Mahendra", relation: "Anak", identity: "3174••••2104" },
      { name: "Laras Mahendra", relation: "Anak", identity: "3174••••8831" },
      {
        name: "Ratna Puspitasari",
        relation: "Istri",
        identity: "3174••••1047",
      },
    ],
  },
  {
    id: "WST-2025-04081",
    applicant: "Sari Wulandari",
    due: "27 Mei 2025",
    day: 8,
    schedule: "Kamis, 22 Mei 2025",
    time: "13.30 WIB",
    phone: "0813 9012 4765",
    status: "Menunggu persetujuan",
    heirs: [
      { name: "Sari Wulandari", relation: "Anak", identity: "3273••••4765" },
      { name: "Rendi Kurniawan", relation: "Anak", identity: "3273••••3028" },
    ],
  },
  {
    id: "WST-2025-04072",
    applicant: "Fajar Nugraha",
    due: "29 Mei 2025",
    day: 5,
    schedule: "Senin, 26 Mei 2025",
    time: "09.00 WIB",
    phone: "0857 1120 8843",
    status: "Menunggu persetujuan",
    heirs: [
      { name: "Fajar Nugraha", relation: "Anak", identity: "3175••••8843" },
      { name: "Nina Nugraha", relation: "Istri", identity: "3175••••6672" },
      { name: "Raka Nugraha", relation: "Anak", identity: "3175••••1190" },
    ],
  },
]

const delegates = [
  {
    id: "198705122010011004",
    name: "Andi Pratama, S.H.",
    role: "Penata Tk. I / Fungsional Muda",
  },
  {
    id: "199003242014022006",
    name: "Rina Kusumawardani, S.H., M.H.",
    role: "Penata / Analis Hukum Ahli Muda",
  },
  {
    id: "198811082012011003",
    name: "Bagus Setiawan, S.H.",
    role: "Penata / Fungsional Pertama",
  },
  {
    id: "199205172018012002",
    name: "Dewi Anggraini, S.H.",
    role: "Penata Muda Tk. I / Analis Hukum",
  },
]

const history = [
  {
    id: "WST-2025-03984",
    kind: "Pendaftaran Wasiat Terbuka",
    received: "21 Apr 2025",
    verified: "23 Apr 2025",
    due: "8 Mei 2025",
    result: "Disetujui",
    attendance: "Konsep daftar hadir pembukaan wasiat",
    power: "Surat kuasa tidak diperlukan",
  },
  {
    id: "WST-2025-03962",
    kind: "Pendaftaran Wasiat Tertutup",
    received: "17 Apr 2025",
    verified: "21 Apr 2025",
    due: "6 Mei 2025",
    result: "Disetujui",
    attendance: "Konsep daftar hadir pembukaan wasiat",
    power: "Surat kuasa terverifikasi",
  },
  {
    id: "WST-2025-03931",
    kind: "Permohonan Salinan Wasiat",
    received: "11 Apr 2025",
    verified: "15 Apr 2025",
    due: "30 Apr 2025",
    result: "Ditolak",
    attendance: "Tidak diperlukan",
    power: "Dokumen perbaikan tidak dilengkapi",
  },
  {
    id: "WST-2025-03904",
    kind: "Pendaftaran Wasiat Terbuka",
    received: "7 Apr 2025",
    verified: "9 Apr 2025",
    due: "24 Apr 2025",
    result: "Disetujui",
    attendance: "Konsep daftar hadir pembukaan wasiat",
    power: "Surat kuasa tidak diperlukan",
  },
]

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName
  size?: number
  className?: string
}) {
  const paths: Record<IconName, ReactNode> = {
    archive: (
      <>
        <path d="M4 7h16v13H4z" />
        <path d="M3 3h18v4H3zM9 11h6" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    close: <path d="M6 6l12 12M18 6 6 18" />,
    document: (
      <>
        <path d="M6 2h9l4 4v16H6z" />
        <path d="M14 2v5h5M9 12h6M9 16h6" />
      </>
    ),
    eye: (
      <>
        <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    history: (
      <>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5M12 7v5l3 2" />
      </>
    ),
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v11h14V10M9 21v-7h6v7" />
      </>
    ),
    logout: (
      <>
        <path d="M10 4H5v16h5M14 8l4 4-4 4M9 12h9" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    printer: (
      <>
        <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M6 14h12v7H6zM18 12h.01" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    shield: (
      <>
        <path d="M12 2 4.5 5v6c0 5 3.2 8.7 7.5 11 4.3-2.3 7.5-6 7.5-11V5z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V4M7 9l5-5 5 5" />
        <path d="M5 14v6h14v-6" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      </>
    ),
    warning: (
      <>
        <path d="M12 3 2.5 20h19z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
  }
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function Sla({ day }: { day: number }) {
  const tone = day <= 7 ? "green" : day <= 11 ? "yellow" : "red"
  const remaining = Math.max(14 - day, 0)
  return (
    <div className="sla">
      <span className={`sla-dot ${tone}`} />
      <div>
        <strong>{remaining} hari tersisa</strong>
        <small>Hari ke-{day} dari 14</small>
      </div>
    </div>
  )
}

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
  wide = false,
}: {
  title: string
  subtitle?: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        className={`modal-card ${wide ? "wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="modal-head">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Tutup">
            <Icon name="close" />
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}

function openPrintDocument(title: string, content: string) {
  const printWindow = window.open("", "_blank", "width=900,height=700")
  if (!printWindow) return false

  printWindow.document.write(`<!doctype html>
    <html lang="id">
      <head>
        <meta charset="utf-8" />
        <title>${title}</title>
        <style>
          @page { size: A4; margin: 20mm; }
          * { box-sizing: border-box; }
          body { margin: 0; color: #111827; font: 12px Arial, sans-serif; line-height: 1.55; }
          .letterhead { display: flex; align-items: center; gap: 16px; padding-bottom: 14px; border-bottom: 3px double #111827; }
          .mark { width: 58px; height: 58px; display: grid; place-items: center; border: 2px solid #0f766e; border-radius: 50%; color: #0f766e; font-size: 10px; font-weight: 700; text-align: center; }
          .letterhead h1 { margin: 0; font-size: 16px; text-transform: uppercase; letter-spacing: .4px; }
          .letterhead p { margin: 2px 0 0; font-size: 10px; }
          .document-title { margin: 28px 0 4px; text-align: center; font-size: 15px; text-decoration: underline; text-transform: uppercase; }
          .document-number { margin: 0 0 24px; text-align: center; }
          table { width: 100%; border-collapse: collapse; }
          .details td { padding: 5px 8px; vertical-align: top; }
          .details td:first-child { width: 190px; color: #475467; }
          .decision { margin: 22px 0; padding: 16px; border: 1px solid #98a2b3; }
          .decision h3 { margin: 0 0 12px; font-size: 12px; text-transform: uppercase; }
          .checkline { margin: 9px 0; }
          .box { display: inline-block; width: 14px; height: 14px; margin-right: 7px; border: 1px solid #111827; text-align: center; line-height: 12px; }
          .assignment { margin-top: 20px; }
          .assignment th, .assignment td { padding: 8px; border: 1px solid #667085; text-align: left; }
          .assignment th { background: #f2f4f7; }
          .signature { width: 260px; margin: 45px 0 0 auto; text-align: center; }
          .signature-space { height: 70px; }
          .muted { color: #667085; font-size: 10px; }
          .footer { position: fixed; bottom: 0; left: 0; right: 0; padding-top: 8px; border-top: 1px solid #d0d5dd; color: #667085; font-size: 9px; }
          @media print { button { display: none; } }
        </style>
      </head>
      <body>${content}<script>window.onload = () => { window.print() }<\/script></body>
    </html>`)
  printWindow.document.close()
  return true
}

export default function App() {
  const [page, setPage] = useState<"verification" | "history">("verification")
  const [section, setSection] = useState<"review" | "schedule" | "documents">(
    "review",
  )
  const [modal, setModal] = useState<Modal>(null)
  const [query, setQuery] = useState("")
  const [toast, setToast] = useState("")
  const [rejection, setRejection] = useState({ reason: "", repair: "" })
  const [powerRequired, setPowerRequired] = useState(false)
  const [selectedDelegates, setSelectedDelegates] = useState<string[]>([])
  const [scheduleDecisions, setScheduleDecisions] =
    useState<Record<string, "Disetujui" | "Jadwal ulang">>({})
  const [uploadedPowers, setUploadedPowers] = useState<Record<string, {
    name: string
    size: number
  }>>({})
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const filteredServices = useMemo(
    () =>
      services.filter((item) =>
        `${item.id} ${item.kind} ${item.applicant}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  )
  const filteredHistory = useMemo(
    () =>
      history.filter((item) =>
        `${item.id} ${item.kind}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  )

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(""), 3500)
  }

  const uploadPowerOfAttorney = (serviceId: string, file: File | undefined) => {
    if (!file) return

    const allowedTypes = ["application/pdf", "image/jpeg", "image/png"]
    if (!allowedTypes.includes(file.type)) {
      showToast("Format tidak didukung. Gunakan PDF, JPG, atau PNG.")
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast("Ukuran dokumen melebihi batas maksimal 10 MB.")
      return
    }

    setUploadedPowers((current) => ({
      ...current,
      [serviceId]: { name: file.name, size: file.size },
    }))
    showToast(`Surat kuasa ${file.name} berhasil diunggah`)
  }

  const printScheduleRequest = (item: typeof scheduled[number]) => {
    const decision = scheduleDecisions[item.id] ?? item.status
    const approved = decision === "Disetujui"
    const rescheduled = decision === "Jadwal ulang"
    const content = `
      <header class="letterhead">
        <div class="mark">AHU<br/>WASIAT</div>
        <div><h1>Kantor Wilayah Kementerian Hukum</h1><p>Direktorat Jenderal Administrasi Hukum Umum</p></div>
      </header>
      <h2 class="document-title">Lembar Pengajuan Jadwal Pembukaan Wasiat</h2>
      <p class="document-number">Nomor: ${item.id}/JADWAL/V/2025</p>
      <p>Kepada Yth.<br/><strong>Kepala Kantor</strong><br/>di Tempat</p>
      <p>Disampaikan pengajuan jadwal pembukaan wasiat dari pemohon untuk mendapatkan persetujuan dan perintah lebih lanjut, dengan rincian:</p>
      <table class="details">
        <tr><td>Nomor layanan</td><td>: <strong>${item.id}</strong></td></tr>
        <tr><td>Nama pemohon</td><td>: ${item.applicant}</td></tr>
        <tr><td>Nomor telepon</td><td>: ${item.phone}</td></tr>
        <tr><td>Jadwal yang diajukan</td><td>: <strong>${item.schedule}, ${item.time}</strong></td></tr>
        <tr><td>Batas akhir SLA</td><td>: ${item.due}</td></tr>
        <tr><td>Status verifikator</td><td>: <strong>${decision}</strong></td></tr>
      </table>
      <section class="decision">
        <h3>Persetujuan / Penjadwalan Ulang</h3>
        <div class="checkline"><span class="box">${
          approved ? "✓" : ""
        }</span> Jadwal disetujui</div>
        <div class="checkline"><span class="box">${
          rescheduled ? "✓" : ""
        }</span> Jadwal ulang secara manual setelah menghubungi pemohon</div>
        <p>Catatan: ................................................................................................................................................</p>
      </section>
      <h3>Perintah Penunjukan Kuasa</h3>
      <p>Menunjuk pegawai berikut untuk bertindak sebagai kuasa dalam pelaksanaan pembukaan wasiat:</p>
      <table class="assignment"><thead><tr><th style="width:35px">No.</th><th>Nama / NIP</th><th>Jabatan</th></tr></thead>
        <tbody><tr><td>1.</td><td style="height:42px"></td><td></td></tr><tr><td>2.</td><td style="height:42px"></td><td></td></tr></tbody>
      </table>
      <div class="signature"><p>...................., ........................ 2025<br/><strong>Kepala Kantor</strong></p><div class="signature-space"></div><p><strong>(................................................)</strong><br/>NIP. ........................................</p></div>
      <div class="footer">Dicetak dari Sistem Layanan Wasiat AHU · 19 Mei 2025</div>`
    if (!openPrintDocument(`Pengajuan Jadwal ${item.id}`, content)) {
      showToast("Jendela cetak diblokir. Izinkan pop-up untuk mencetak.")
    }
  }

  const printPowerOfAttorney = (serviceId: string) => {
    const item = scheduled.find((entry) => entry.id === serviceId)
    const selected = delegates.filter((delegate) =>
      selectedDelegates.includes(delegate.id),
    )
    const rows = selected
      .map(
        (delegate, index) =>
          `<tr><td>${index + 1}.</td><td><strong>${delegate.name}</strong><br/><span class="muted">NIP. ${delegate.id}</span></td><td>${delegate.role}</td></tr>`,
      )
      .join("")
    const content = `
      <header class="letterhead">
        <div class="mark">AHU<br/>WASIAT</div>
        <div><h1>Kantor Wilayah Kementerian Hukum</h1><p>Direktorat Jenderal Administrasi Hukum Umum</p></div>
      </header>
      <h2 class="document-title">Surat Kuasa Pembukaan Wasiat</h2>
      <p class="document-number">Nomor: ${serviceId}/SK/V/2025</p>
      <p>Yang bertanda tangan di bawah ini, <strong>Kepala Kantor</strong>, dengan ini memberikan kuasa kepada:</p>
      <table class="assignment"><thead><tr><th style="width:35px">No.</th><th>Nama / NIP</th><th>Jabatan</th></tr></thead><tbody>${rows}</tbody></table>
      <p style="margin-top:22px">Untuk bertindak mewakili Kepala Kantor dalam pelaksanaan pembukaan wasiat dengan data layanan sebagai berikut:</p>
      <table class="details">
        <tr><td>Nomor layanan</td><td>: <strong>${serviceId}</strong></td></tr>
        <tr><td>Nama pemohon</td><td>: ${item?.applicant ?? "-"}</td></tr>
        <tr><td>Jadwal pembukaan</td><td>: ${
          item ? `${item.schedule}, ${item.time}` : "-"
        }</td></tr>
        <tr><td>Tempat pelaksanaan</td><td>: Kantor Wilayah Kementerian Hukum</td></tr>
      </table>
      <p>Surat kuasa ini dibuat untuk dipergunakan sebagaimana mestinya dan berlaku sampai seluruh rangkaian pembukaan wasiat selesai dilaksanakan.</p>
      <div class="signature"><p>...................., ........................ 2025<br/><strong>Pemberi Kuasa,<br/>Kepala Kantor</strong></p><div class="signature-space"></div><p><strong>(................................................)</strong><br/>NIP. ........................................</p></div>
      <div class="footer">Dicetak dari Sistem Layanan Wasiat AHU · 19 Mei 2025</div>`
    if (!openPrintDocument(`Surat Kuasa ${serviceId}`, content)) {
      showToast("Jendela cetak diblokir. Izinkan pop-up untuk mencetak.")
    }
  }

  const printAttendanceList = (item: typeof scheduled[number]) => {
    const rows = item.heirs
      .map(
        (heir, index) =>
          `<tr><td>${index + 1}.</td><td><strong>${heir.name}</strong></td><td>${heir.relation}</td><td>${heir.identity}</td><td style="height:58px"></td></tr>`,
      )
      .join("")
    const content = `
      <header class="letterhead">
        <div class="mark">AHU<br/>WASIAT</div>
        <div><h1>Kantor Wilayah Kementerian Hukum</h1><p>Direktorat Jenderal Administrasi Hukum Umum</p></div>
      </header>
      <h2 class="document-title">Daftar Hadir Ahli Waris</h2>
      <p class="document-number">Pembukaan dan Pembacaan Wasiat · ${item.id}</p>
      <table class="details">
        <tr><td>Nomor layanan</td><td>: <strong>${item.id}</strong></td></tr>
        <tr><td>Nama pemohon</td><td>: ${item.applicant}</td></tr>
        <tr><td>Hari / tanggal</td><td>: ${item.schedule}</td></tr>
        <tr><td>Waktu</td><td>: ${item.time}</td></tr>
        <tr><td>Tempat</td><td>: Kantor Wilayah Kementerian Hukum</td></tr>
      </table>
      <p style="margin-top:24px">Daftar ahli waris yang menghadiri pelaksanaan pembukaan dan pembacaan wasiat:</p>
      <table class="assignment">
        <thead><tr><th style="width:35px">No.</th><th>Nama Ahli Waris</th><th>Hubungan</th><th>Nomor Identitas</th><th style="width:110px">Tanda Tangan</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="muted" style="margin-top:12px">Data ahli waris bersumber dari isian pemohon pada fase permohonan sebelumnya.</p>
      <div class="signature"><p>Mengetahui,<br/><strong>Pejabat / Kuasa Pelaksana</strong></p><div class="signature-space"></div><p><strong>(................................................)</strong><br/>NIP. ........................................</p></div>
      <div class="footer">Dicetak dari Sistem Layanan Wasiat AHU · 19 Mei 2025</div>`
    if (!openPrintDocument(`Daftar Hadir ${item.id}`, content)) {
      showToast("Jendela cetak diblokir. Izinkan pop-up untuk mencetak.")
    }
  }

  const navTo = (target: "verification" | "history") => {
    setPage(target)
    setSidebarOpen(false)
    setQuery("")
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Icon name="shield" size={24} />
          </div>
          <div>
            <strong>
              WASIAT<span>AHU</span>
            </strong>
            <small>Administrasi Hukum Umum</small>
          </div>
        </div>
        <nav>
          <p className="nav-label">MENU UTAMA</p>
          <button className="nav-item">
            <Icon name="home" />
            <span>Ringkasan</span>
          </button>
          <button
            className={`nav-item ${page === "verification" ? "active" : ""}`}
            onClick={() => navTo("verification")}
          >
            <Icon name="shield" />
            <span>Verifikasi Lanjutan</span>
            <b>7</b>
          </button>
          <button
            className={`nav-item ${page === "history" ? "active" : ""}`}
            onClick={() => navTo("history")}
          >
            <Icon name="history" />
            <span>History Verifikasi</span>
          </button>
          <p className="nav-label secondary">LAINNYA</p>
          <button className="nav-item">
            <Icon name="archive" />
            <span>Arsip Dokumen</span>
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="help-card">
            <Icon name="document" />
            <div>
              <strong>Panduan Verifikasi</strong>
              <small>Pelajari alur kerja Fungsional Muda</small>
              <button>
                Buka panduan <Icon name="chevron" size={14} />
              </button>
            </div>
          </div>
          <button className="logout">
            <Icon name="logout" /> Keluar
          </button>
        </div>
      </aside>
      {sidebarOpen && (
        <button
          className="sidebar-scrim"
          aria-label="Tutup menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main>
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka menu"
          >
            <Icon name="menu" />
          </button>
          <div className="breadcrumb">
            Direktorat Perdata <Icon name="chevron" size={14} />{" "}
            <b>Fungsional Muda</b>
          </div>
          <div className="top-actions">
            <button className="notification" aria-label="Notifikasi">
              <Icon name="bell" />
              <span>3</span>
            </button>
            <div className="profile">
              <div className="avatar">AS</div>
              <div>
                <strong>Aditya Saputra</strong>
                <small>Fungsional Muda</small>
              </div>
              <Icon name="chevron" size={15} className="down" />
            </div>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">
                {page === "verification" ? "RUANG KERJA" : "ARSIP VERIFIKASI"}
              </p>
              <h1>
                {page === "verification"
                  ? "Verifikasi Lanjutan"
                  : "History Verifikasi Lanjutan"}
              </h1>
              <p>
                {page === "verification"
                  ? "Tinjau hasil verifikasi awal dan tindak lanjuti layanan wasiat."
                  : "Telusuri layanan yang telah selesai diverifikasi beserta dokumen hukumnya."}
              </p>
            </div>
            <div className="date-card">
              <Icon name="calendar" />
              <div>
                <small>Hari ini</small>
                <strong>Senin, 19 Mei 2025</strong>
              </div>
            </div>
          </div>

          {page === "verification" ? (
            <>
              <div className="section-tabs">
                <button
                  className={section === "review" ? "active" : ""}
                  onClick={() => setSection("review")}
                >
                  <Icon name="shield" /> Hasil Verifikasi Pertama <span>4</span>
                </button>
                <button
                  className={section === "schedule" ? "active" : ""}
                  onClick={() => setSection("schedule")}
                >
                  <Icon name="calendar" /> Penjadwalan Pembukaan <span>3</span>
                </button>
                <button
                  className={section === "documents" ? "active" : ""}
                  onClick={() => setSection("documents")}
                >
                  <Icon name="document" /> Penerbitan Dokumen <span>3</span>
                </button>
              </div>

              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2>
                      {section === "review"
                        ? "Daftar Hasil Verifikasi Fungsional Pertama"
                        : section === "schedule"
                          ? "Jadwal Pembukaan Wasiat"
                          : "Penerbitan Dokumen Pembukaan Wasiat"}
                    </h2>
                    <p>
                      {section === "review"
                        ? "Layanan yang memerlukan pemeriksaan dan keputusan lanjutan."
                        : section === "schedule"
                          ? "Permohonan pembukaan wasiat terbuka yang menunggu tindak lanjut."
                          : "Terbitkan Surat Kuasa dan Daftar Hadir Ahli Waris untuk setiap layanan."}
                    </p>
                  </div>
                  {section === "review" && (
                    <label className="search">
                      <Icon name="search" />
                      <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari layanan atau pemohon..."
                      />
                    </label>
                  )}
                </div>
                <div className="table-wrap">
                  {section === "review" ? (
                    <table>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>Nomor & Jenis Layanan</th>
                          <th>Nama Pemohon</th>
                          <th>Tanggal Masuk</th>
                          <th>Verifikasi Pertama</th>
                          <th>Batas SLA</th>
                          <th>Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredServices.map((item, index) => (
                          <tr key={item.id}>
                            <td className="number">
                              {String(index + 1).padStart(2, "0")}
                            </td>
                            <td>
                              <strong className="service-id">{item.id}</strong>
                              <small className="block">{item.kind}</small>
                            </td>
                            <td>
                              <div className="person">
                                <span>{item.initials}</span>
                                <strong>{item.applicant}</strong>
                              </div>
                            </td>
                            <td>{item.received}</td>
                            <td>{item.verified}</td>
                            <td>
                              <strong>{item.due}</strong>
                              <Sla day={item.day} />
                            </td>
                            <td>
                              <div className="row-actions">
                                <button
                                  className="button outline"
                                  onClick={() =>
                                    setModal({
                                      type: "verification",
                                      id: item.id,
                                    })
                                  }
                                >
                                  <Icon name="eye" size={16} /> Lihat
                                </button>
                                <button
                                  className="more"
                                  onClick={() =>
                                    setModal({
                                      type: "verification",
                                      id: item.id,
                                    })
                                  }
                                >
                                  •••
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : section === "schedule" ? (
                    <table>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>Nomor Layanan</th>
                          <th>Nama Pemohon</th>
                          <th>Batas SLA</th>
                          <th>Jadwal Pemohon</th>
                          <th>No. Telepon</th>
                          <th>Status & Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {scheduled.map((item, index) => {
                          const status =
                            scheduleDecisions[item.id] ?? item.status
                          return (
                            <tr key={item.id}>
                              <td className="number">
                                {String(index + 1).padStart(2, "0")}
                              </td>
                              <td>
                                <strong className="service-id">
                                  {item.id}
                                </strong>
                                <small className="block">Wasiat Terbuka</small>
                              </td>
                              <td>
                                <strong>{item.applicant}</strong>
                              </td>
                              <td>
                                <strong>{item.due}</strong>
                                <Sla day={item.day} />
                              </td>
                              <td>
                                <strong>{item.schedule}</strong>
                                <small className="block">{item.time}</small>
                              </td>
                              <td>{item.phone}</td>
                              <td>
                                <span
                                  className={`status ${
                                    status === "Disetujui"
                                      ? "approved"
                                      : status === "Jadwal ulang"
                                        ? "rejected"
                                        : "pending"
                                  }`}
                                >
                                  {status}
                                </span>
                                <div className="row-actions spaced">
                                  <button
                                    className="button outline"
                                    onClick={() =>
                                      setModal({
                                        type: "schedule-detail",
                                        id: item.id,
                                      })
                                    }
                                  >
                                    <Icon name="eye" size={16} /> Lihat
                                  </button>
                                  <button
                                    className="button primary small"
                                    onClick={() => {
                                      setPowerRequired(false)
                                      setSelectedDelegates([])
                                      setModal({
                                        type: "follow-up",
                                        id: item.id,
                                      })
                                    }}
                                  >
                                    Tindak lanjut
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  ) : (
                    <table className="document-issuance-table">
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>Nomor Layanan</th>
                          <th>Nama Pemohon</th>
                          <th>Jadwal Pembukaan</th>
                          <th>Surat Kuasa</th>
                          <th>Daftar Hadir Ahli Waris</th>
                        </tr>
                      </thead>
                      <tbody>
                        {scheduled.map((item, index) => (
                          <tr key={item.id}>
                            <td className="number">
                              {String(index + 1).padStart(2, "0")}
                            </td>
                            <td>
                              <strong className="service-id">{item.id}</strong>
                              <small className="block">Wasiat Terbuka</small>
                            </td>
                            <td>
                              <strong>{item.applicant}</strong>
                              <small className="block">{item.phone}</small>
                            </td>
                            <td>
                              <strong>{item.schedule}</strong>
                              <small className="block">{item.time}</small>
                            </td>
                            <td>
                              <div className="document-actions">
                                <button
                                  className="button outline small"
                                  onClick={() => {
                                    setPowerRequired(true)
                                    setSelectedDelegates([])
                                    setModal({
                                      type: "follow-up",
                                      id: item.id,
                                    })
                                  }}
                                >
                                  <Icon name="printer" size={15} /> Pilih &
                                  Print
                                </button>
                                <label
                                  className={`button upload-button small ${
                                    uploadedPowers[item.id] ? "uploaded" : ""
                                  }`}
                                  title={
                                    uploadedPowers[item.id]?.name ??
                                    "Upload surat kuasa bertanda tangan dan stempel basah"
                                  }
                                >
                                  <Icon
                                    name={
                                      uploadedPowers[item.id]
                                        ? "check"
                                        : "upload"
                                    }
                                    size={15}
                                  />
                                  {uploadedPowers[item.id]
                                    ? "Terunggah"
                                    : "Upload"}
                                  <input
                                    type="file"
                                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                                    onChange={(event) => {
                                      uploadPowerOfAttorney(
                                        item.id,
                                        event.target.files?.[0],
                                      )
                                      event.target.value = ""
                                    }}
                                  />
                                </label>
                              </div>
                              {uploadedPowers[item.id] && (
                                <small className="uploaded-file">
                                  {uploadedPowers[item.id].name} ·{" "}
                                  {(
                                    uploadedPowers[item.id].size /
                                    1024 /
                                    1024
                                  ).toFixed(2)}{" "}
                                  MB
                                </small>
                              )}
                            </td>
                            <td>
                              <div className="attendance-summary">
                                <span>
                                  <Icon name="user" size={14} />{" "}
                                  {item.heirs.length} ahli waris
                                </span>
                                <button
                                  className="button primary small"
                                  onClick={() => printAttendanceList(item)}
                                >
                                  <Icon name="printer" size={15} /> Print Daftar
                                  Hadir
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
                <div className="panel-foot">
                  <span>
                    Menampilkan{" "}
                    {section === "review"
                      ? filteredServices.length
                      : scheduled.length}{" "}
                    layanan
                  </span>
                  <div>
                    <button disabled>‹</button>
                    <button className="current">1</button>
                    <button disabled>›</button>
                  </div>
                </div>
              </section>
            </>
          ) : (
            <section className="panel history-panel">
              <div className="panel-head">
                <div>
                  <h2>Daftar Riwayat Verifikasi</h2>
                  <p>
                    Seluruh layanan yang telah mendapatkan keputusan Fungsional
                    Muda.
                  </p>
                </div>
                <label className="search">
                  <Icon name="search" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari nomor atau jenis layanan..."
                  />
                </label>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>Nomor Layanan</th>
                      <th>Jenis Layanan</th>
                      <th>Tanggal Masuk</th>
                      <th>Verifikasi Pertama</th>
                      <th>Tanggal Akhir SLA</th>
                      <th>Hasil</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHistory.map((item, index) => (
                      <tr key={item.id}>
                        <td className="number">
                          {String(index + 1).padStart(2, "0")}
                        </td>
                        <td>
                          <strong className="service-id">{item.id}</strong>
                        </td>
                        <td>
                          <strong>{item.kind}</strong>
                        </td>
                        <td>{item.received}</td>
                        <td>{item.verified}</td>
                        <td>
                          {item.due}
                          <small className="block">14 hari kerja</small>
                        </td>
                        <td>
                          <span
                            className={`status ${
                              item.result === "Disetujui"
                                ? "approved"
                                : "rejected"
                            }`}
                          >
                            {item.result}
                          </span>
                        </td>
                        <td>
                          <button
                            className="button outline"
                            onClick={() =>
                              setModal({ type: "history", id: item.id })
                            }
                          >
                            <Icon name="eye" size={16} /> Lihat
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="panel-foot">
                <span>
                  Menampilkan {filteredHistory.length} dari {history.length}{" "}
                  riwayat
                </span>
                <div>
                  <button disabled>‹</button>
                  <button className="current">1</button>
                  <button disabled>›</button>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      {modal?.type === "verification" &&
        (() => {
          const item = services.find((service) => service.id === modal.id)!
          return (
            <ModalShell
              title="Hasil Verifikasi Fungsional Pertama"
              subtitle={`${item.id} · ${item.applicant}`}
              onClose={() => setModal(null)}
              wide
            >
              <div className="modal-body">
                <div className="summary-strip">
                  <div>
                    <small>Jenis layanan</small>
                    <strong>{item.kind}</strong>
                  </div>
                  <div>
                    <small>Tanggal verifikasi</small>
                    <strong>{item.verified}</strong>
                  </div>
                  <div>
                    <small>Batas SLA</small>
                    <strong>{item.due}</strong>
                  </div>
                </div>
                <h3 className="subheading">Daftar Verifikasi Dokumen</h3>
                <div className="check-list">
                  {item.checks.map(([label, value], i) => (
                    <div key={label}>
                      <span
                        className={`check-mark ${
                          value === "Sesuai" ? "" : "warn"
                        }`}
                      >
                        {value === "Sesuai" ? (
                          <Icon name="check" size={15} />
                        ) : (
                          <Icon name="warning" size={15} />
                        )}
                      </span>
                      <div>
                        <strong>{label}</strong>
                        <small>
                          Dokumen #{String(i + 1).padStart(2, "0")} telah
                          diperiksa
                        </small>
                      </div>
                      <span
                        className={
                          value === "Sesuai" ? "text-green" : "text-yellow"
                        }
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="review-note">
                  <Icon name="document" />
                  <div>
                    <strong>Catatan Fungsional Pertama</strong>
                    <p>
                      Dokumen utama telah diverifikasi. Mohon tinjau kesesuaian
                      dokumen hukum dan kewenangan pembukaan wasiat.
                    </p>
                  </div>
                </div>
              </div>
              <div className="modal-actions split">
                <button
                  className="button danger-outline"
                  onClick={() => setModal({ type: "rejection", id: item.id })}
                >
                  Tolak layanan
                </button>
                <div>
                  <button
                    className="button primary"
                    onClick={() => {
                      setModal(null)
                      showToast(
                        `${item.id} disetujui. Permintaan pemesanan jadwal telah dikirim kepada pemohon`,
                      )
                    }}
                  >
                    <Icon name="calendar" size={17} /> Setuju & Kirim Jadwal
                  </button>
                </div>
              </div>
            </ModalShell>
          )
        })()}

      {modal?.type === "rejection" && (
        <ModalShell
          title="Tolak Layanan"
          subtitle={`${modal.id} · Notifikasi akan dikirim kepada pemohon`}
          onClose={() => setModal(null)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setModal(null)
              setRejection({ reason: "", repair: "" })
              showToast(
                "Penolakan dan instruksi perbaikan telah dikirim ke pemohon",
              )
            }}
          >
            <div className="modal-body form-body">
              <div className="alert-box">
                <Icon name="warning" />
                <p>
                  Pastikan alasan dan instruksi perbaikan ditulis dengan jelas
                  agar pemohon dapat segera menindaklanjuti.
                </p>
              </div>
              <label>
                Alasan penolakan <span>*</span>
                <textarea
                  required
                  value={rejection.reason}
                  onChange={(e) =>
                    setRejection({ ...rejection, reason: e.target.value })
                  }
                  placeholder="Jelaskan alasan layanan belum dapat dilanjutkan..."
                />
              </label>
              <label>
                Perbaikan yang diperlukan <span>*</span>
                <textarea
                  required
                  value={rejection.repair}
                  onChange={(e) =>
                    setRejection({ ...rejection, repair: e.target.value })
                  }
                  placeholder="Tuliskan dokumen atau informasi yang perlu diperbaiki..."
                />
              </label>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="button ghost"
                onClick={() => setModal(null)}
              >
                Batal
              </button>
              <button className="button danger">Kirim ke Pemohon</button>
            </div>
          </form>
        </ModalShell>
      )}

      {modal?.type === "schedule-detail" &&
        (() => {
          const item = scheduled.find((entry) => entry.id === modal.id)!
          const status = scheduleDecisions[item.id] ?? item.status
          return (
            <ModalShell
              title="Detail Pengajuan Jadwal"
              subtitle={`${item.id} · ${item.applicant}`}
              onClose={() => setModal(null)}
              wide
            >
              <div className="modal-body">
                <div className="schedule-date">
                  <div>
                    <Icon name="calendar" size={24} />
                  </div>
                  <section>
                    <small>Jadwal yang diajukan pemohon</small>
                    <h3>{item.schedule}</h3>
                    <p>{item.time}</p>
                  </section>
                </div>
                <div className="detail-grid">
                  <div>
                    <small>Nomor telepon</small>
                    <strong>{item.phone}</strong>
                  </div>
                  <div>
                    <small>Batas SLA</small>
                    <strong>{item.due}</strong>
                  </div>
                </div>
                <div className="schedule-decision-list">
                  <section
                    className={`schedule-decision-row ${
                      status === "Disetujui"
                        ? "approved"
                        : status === "Jadwal ulang"
                          ? "rejected"
                          : ""
                    }`}
                  >
                    <span className="decision-number">01</span>
                    <div className="decision-icon">
                      <Icon name="check" />
                    </div>
                    <div className="decision-copy">
                      <strong>
                        Persetujuan Pengajuan Jadwal oleh Kepala Kantor
                      </strong>
                      <p>
                        Kepala Kantor meninjau jadwal yang diajukan pemohon dan
                        memberikan keputusan persetujuan.
                      </p>
                    </div>
                    <div className="decision-action">
                      {status === "Disetujui" ? (
                        <span className="decision-status approved">
                          <Icon name="check" size={14} /> Disetujui
                        </span>
                      ) : status === "Jadwal ulang" ? (
                        <span className="decision-status rejected">
                          Ditolak
                        </span>
                      ) : (
                        <button
                          className="button primary"
                          onClick={() => {
                            setScheduleDecisions((current) => ({
                              ...current,
                              [item.id]: "Disetujui",
                            }))
                            showToast(
                              "Pengajuan jadwal disetujui oleh Kepala Kantor",
                            )
                          }}
                        >
                          <Icon name="check" size={16} /> Setujui Pengajuan
                        </button>
                      )}
                    </div>
                  </section>

                  <section
                    className={`schedule-decision-row ${
                      status === "Jadwal ulang"
                        ? "reschedule"
                        : status === "Disetujui"
                          ? "inactive"
                          : ""
                    }`}
                  >
                    <span className="decision-number">02</span>
                    <div className="decision-icon">
                      <Icon name="clock" />
                    </div>
                    <div className="decision-copy">
                      <strong>Penjadwalan Ulang oleh Verifikator</strong>
                      <p>
                        Jika ditolak, verifikator wajib menghubungi pemohon
                        melalui telepon sebelum menentukan jadwal baru secara
                        manual.
                      </p>
                    </div>
                    <div className="decision-action">
                      {status === "Disetujui" ? (
                        <span className="decision-status muted">
                          Tidak diperlukan
                        </span>
                      ) : status === "Jadwal ulang" ? (
                        <>
                          <span className="decision-status pending">
                            Perlu jadwal baru
                          </span>
                          <a
                            className="button outline"
                            href={`tel:${item.phone.replaceAll(" ", "")}`}
                          >
                            Hubungi Pemohon
                          </a>
                        </>
                      ) : (
                        <button
                          className="button danger-outline"
                          onClick={() => {
                            setScheduleDecisions((current) => ({
                              ...current,
                              [item.id]: "Jadwal ulang",
                            }))
                            showToast(
                              "Pengajuan ditolak. Hubungi pemohon sebelum menjadwalkan ulang.",
                            )
                          }}
                        >
                          Tolak & Jadwalkan Ulang
                        </button>
                      )}
                    </div>
                  </section>
                </div>
              </div>
              <div className="modal-actions">
                <button
                  className="button outline"
                  onClick={() => printScheduleRequest(item)}
                >
                  <Icon name="printer" size={17} /> Print Pengajuan
                </button>
              </div>
            </ModalShell>
          )
        })()}

      {modal?.type === "follow-up" && (
        <ModalShell
          title="Tindak Lanjut Pembukaan"
          subtitle={`${modal.id} · Penetapan dokumen hukum`}
          onClose={() => {
            setModal(null)
            setPowerRequired(false)
            setSelectedDelegates([])
          }}
          wide={powerRequired}
        >
          <div className="modal-body">
            {!powerRequired ? (
              <>
                <div className="question-card">
                  <div className="question-icon">
                    <Icon name="document" />
                  </div>
                  <h3>Apakah diperlukan surat kuasa?</h3>
                  <p>
                    Tentukan kebutuhan surat kuasa untuk proses pembukaan wasiat
                    tertutup.
                  </p>
                </div>
                <div className="choice-grid">
                  <button
                    onClick={() => {
                      setPowerRequired(true)
                      showToast(
                        "Pilih pegawai yang akan ditunjuk sebagai kuasa",
                      )
                    }}
                  >
                    <span>
                      <Icon name="check" />
                    </span>
                    <strong>Ya, diperlukan</strong>
                    <small>
                      Pilih pegawai yang akan ditunjuk sebagai kuasa.
                    </small>
                  </button>
                  <button
                    onClick={() => {
                      setModal(null)
                      showToast("Proses dilanjutkan tanpa surat kuasa")
                    }}
                  >
                    <span>
                      <Icon name="close" />
                    </span>
                    <strong>Tidak diperlukan</strong>
                    <small>Proses dapat langsung dilanjutkan.</small>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="delegate-heading">
                  <button
                    className="back-button"
                    onClick={() => {
                      setPowerRequired(false)
                      setSelectedDelegates([])
                    }}
                  >
                    ‹
                  </button>
                  <div>
                    <h3>Pilih Pegawai sebagai Kuasa</h3>
                    <p>
                      Centang satu atau lebih pegawai untuk dicantumkan dalam
                      surat kuasa pembukaan wasiat.
                    </p>
                  </div>
                  <span>{selectedDelegates.length} dipilih</span>
                </div>
                <div className="delegate-table-wrap">
                  <table className="delegate-table">
                    <thead>
                      <tr>
                        <th aria-label="Pilih"></th>
                        <th>Nama Pegawai</th>
                        <th>NIP</th>
                        <th>Jabatan</th>
                      </tr>
                    </thead>
                    <tbody>
                      {delegates.map((delegate) => {
                        const selected = selectedDelegates.includes(delegate.id)
                        return (
                          <tr
                            key={delegate.id}
                            className={selected ? "selected" : ""}
                            onClick={() =>
                              setSelectedDelegates((current) =>
                                selected
                                  ? current.filter((id) => id !== delegate.id)
                                  : [...current, delegate.id],
                              )
                            }
                          >
                            <td>
                              <input
                                type="checkbox"
                                checked={selected}
                                onChange={() => undefined}
                                aria-label={`Pilih ${delegate.name}`}
                              />
                            </td>
                            <td>
                              <strong>{delegate.name}</strong>
                            </td>
                            <td>{delegate.id}</td>
                            <td>{delegate.role}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="selection-note">
                  <Icon name="document" />
                  <p>
                    Nama pegawai terpilih akan tercantum sebagai penerima kuasa
                    pada surat yang ditandatangani Kepala Kantor.
                  </p>
                </div>
              </>
            )}
          </div>
          {powerRequired && (
            <div className="modal-actions">
              <button
                className="button ghost"
                onClick={() => {
                  setPowerRequired(false)
                  setSelectedDelegates([])
                }}
              >
                Kembali
              </button>
              <button
                className="button primary"
                disabled={selectedDelegates.length === 0}
                onClick={() => printPowerOfAttorney(modal.id)}
              >
                <Icon name="printer" size={17} /> Print Surat Kuasa
              </button>
            </div>
          )}
        </ModalShell>
      )}

      {modal?.type === "history" &&
        (() => {
          const item = history.find((entry) => entry.id === modal.id)!
          return (
            <ModalShell
              title="Daftar Dokumen Hukum"
              subtitle={`${item.id} · Sesuai kewenangan Fungsional Muda`}
              onClose={() => setModal(null)}
            >
              <div className="modal-body">
                <div className="history-result">
                  <span
                    className={`status ${
                      item.result === "Disetujui" ? "approved" : "rejected"
                    }`}
                  >
                    {item.result}
                  </span>
                  <div>
                    <small>Keputusan akhir</small>
                    <strong>{item.kind}</strong>
                  </div>
                </div>
                <h3 className="subheading">Dokumen dan hasil pemeriksaan</h3>
                <div className="document-list">
                  <div>
                    <span>
                      <Icon name="document" />
                    </span>
                    <div>
                      <strong>Konsep daftar hadir pembukaan wasiat</strong>
                      <small>{item.attendance}</small>
                    </div>
                    <Icon name="check" className="doc-check" />
                  </div>
                  <div>
                    <span>
                      <Icon name="document" />
                    </span>
                    <div>
                      <strong>Surat Kuasa</strong>
                      <small>{item.power}</small>
                    </div>
                    <Icon name="check" className="doc-check" />
                  </div>
                </div>
                <div className="detail-grid">
                  <div>
                    <small>Tanggal masuk</small>
                    <strong>{item.received}</strong>
                  </div>
                  <div>
                    <small>Verifikasi pertama</small>
                    <strong>{item.verified}</strong>
                  </div>
                  <div>
                    <small>Akhir SLA</small>
                    <strong>{item.due}</strong>
                  </div>
                </div>
              </div>
              <div className="modal-actions">
                <button
                  className="button primary"
                  onClick={() => setModal(null)}
                >
                  Selesai
                </button>
              </div>
            </ModalShell>
          )
        })()}

      {toast && (
        <div className="toast">
          <span>
            <Icon name="check" size={16} />
          </span>
          {toast}
        </div>
      )}
    </div>
  )
}
