import { motion } from 'framer-motion'
import { skills } from '../data/skills'

const About = () => {
  return (
    <section id="about" className="py-20 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              关于我
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Bio */}
            <div>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                我是一名热爱技术的全栈开发工程师，拥有多年的 Web 开发经验。
                我专注于创建用户友好、性能优异的应用程序，并不断学习新技术来提升自己。
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                在工作之余，我喜欢参与开源项目，分享技术博客，探索前沿技术。
                相信代码可以改变世界，也希望能够通过自己的努力为社区做出贡献。
              </p>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-2xl font-semibold mb-6">技能栈</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full text-sm font-medium"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
