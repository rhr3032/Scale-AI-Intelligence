"use client"

const footerLinks = {
  product: {
    title: "Product",
    links: ["Features", "Pricing", "Integrations", "API"],
  },
  company: {
    title: "Company",
    links: ["About", "Blog", "Careers", "Contact"],
  },
  legal: {
    title: "Legal",
    links: ["Privacy", "Terms", "Security"],
  },
}

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Logo */}
          <div className="font-heading text-xl text-white">
            Scale
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-3 gap-12">
            {Object.values(footerLinks).map((section) => (
              <div key={section.title}>
                <h4 className="text-white/60 text-xs font-body uppercase tracking-[0.15em] mb-4 font-medium">
                  {section.title}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase()}`}
                        className="text-white/30 text-sm font-body hover:text-white/60 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs font-body">
            © 2025 Scale. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#twitter" className="text-white/20 text-xs font-body hover:text-white/40 transition-colors">
              Twitter
            </a>
            <a href="#linkedin" className="text-white/20 text-xs font-body hover:text-white/40 transition-colors">
              LinkedIn
            </a>
            <a href="#github" className="text-white/20 text-xs font-body hover:text-white/40 transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
