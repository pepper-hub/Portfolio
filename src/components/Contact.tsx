import { motion } from 'framer-motion'

const Contact = () => {
  const contactLinks = [
    {
      name: 'Email',
      value: 'your.email@example.com',
      icon: '📧',
      href: 'mailto:your.email@example.com',
    },
    {
      name: 'GitHub',
      value: 'github.com/yourusername',
      icon: '🐱',
      href: 'https://github.com/yourusername',
    },
    {
      name: 'LinkedIn',
      value: 'linkedin.com/in/yourprofile',
      icon: '💼',
      href: 'https://linkedin.com/in/yourprofile',
    },
  ]

  return (
    <section id="contact" className="py-20 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              联系方式
            </span>
          </h2>

          <div className="max-w-2xl mx-auto">
            <p className="text-gray-300 text-lg text-center mb-12">
              如果你有任何问题或合作意向，欢迎通过以下方式联系我
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              {contactLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-colors duration-300 text-center group"
                >
                  <div className="text-4xl mb-4">{link.icon}</div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-purple-400 transition-colors duration-300">
                    {link.name}
                  </h3>
                  <p className="text-gray-400 text-sm break-all">{link.value}</p>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
