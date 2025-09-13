import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  const footerLinks = {
    "Giới thiệu": ["Về ISY", "Câu chuyện", "Đội ngũ", "Tuyển dụng"],
    "Sản phẩm": ["Nền tảng E-learning", "Tính năng", "Giá cả", "Demo"],
    "Hỗ trợ": ["Trung tâm trợ giúp", "Liên hệ", "FAQ", "Báo lỗi"],
    "Pháp lý": ["Điều khoản", "Bảo mật", "Cookie", "Bản quyền"],
  }

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ]

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <div className="bg-white rounded-lg p-3 inline-block">
                  <img src="/isy-logo.png" alt="ISY Logo" className="w-20 h-auto" />
                </div>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Intelligent SYStem - Your Perfect Learning Companion. Đồng hành cùng bạn trên hành trình chinh phục tri
                thức.
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="font-bold text-lg mb-4">{category}</h3>
                <ul className="space-y-2">
                  {links.map((link, index) => (
                    <li key={index}>
                      <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors duration-300">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2025 ISY (Intelligent SYStem). Tất cả quyền được bảo lưu.</p>
            <p className="text-gray-400 text-sm">Được thiết kế với ❤️ bởi đội ngũ ISY</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
