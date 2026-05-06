"use client"

import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"

const footerLinks = {
  quickLinks: [
    { label: "About the Governor", href: "#" },
    { label: "Cabinet Members", href: "#" },
    { label: "Government Agencies", href: "#" },
    { label: "Key Initiatives", href: "#" },
  ],
  services: [
    { label: "Apply for Documents", href: "#" },
    { label: "Report an Issue", href: "#" },
    { label: "Public Notices", href: "#" },
    { label: "Budget & Finance", href: "#" },
  ],
  resources: [
    { label: "Press Releases", href: "#" },
    { label: "Photo Gallery", href: "#" },
    { label: "Video Gallery", href: "#" },
    { label: "Publications", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center font-bold text-xl">
                AKS
              </div>
              <div>
                <div className="font-bold">Akwa Ibom State</div>
                <div className="text-sm text-gray-400">Government</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              The official website of the Government of Akwa Ibom State, Nigeria. 
              Committed to transparency, progress, and serving our citizens.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 text-sm hover:text-orange-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 text-sm hover:text-orange-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 text-sm hover:text-orange-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p>© 2026 Government of Akwa Ibom State. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-orange-400 transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-orange-400 transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
