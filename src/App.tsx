import { Navigation } from './components/Navigation'
import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { AboutSection } from './components/AboutSection'

function App() {
  return (
    <>
      <header>
        <Navigation />
      </header>

      {/* 添加 pt-16 避免内容被导航栏遮挡 */}
      <main className="pt-16">
        <div id="home">
          <HeroSection
            name="你的名字"
            title="全栈开发者"
            description="用代码创造美好世界，专注于用户体验与技术创新。"
            ctaType="anchor"
            ctaTarget="#projects"
            ctaLabel="查看我的项目"
          />
        </div>

        {/* Projects Section - 项目展示区 */}
        <ProjectsSection />

        {/* About Section - 关于我 */}
        <AboutSection />

        {/* Contact Section 占位 */}
        <section
          id="contact"
          className="min-h-screen py-20 px-6 bg-gray-100 dark:bg-gray-800"
        >
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-semibold text-center mb-8 text-gray-900 dark:text-white">
              联系我
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400">
              联系方式即将推出...
            </p>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
