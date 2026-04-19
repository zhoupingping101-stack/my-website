import type { Project } from '../types/project';

// 示例项目数据
const defaultProjects: Project[] = [
  {
    id: 1,
    name: '项目一',
    description: '这是一个很酷的项目，展示了技术能力。',
    imageUrl: 'https://via.placeholder.com/400x300',
    githubUrl: 'https://github.com',
  },
  {
    id: 2,
    name: '项目二',
    description: '另一个精彩的项目，体现了创新思维。',
    imageUrl: 'https://via.placeholder.com/400x301',
    githubUrl: 'https://github.com',
  },
  {
    id: 3,
    name: '项目三',
    description: '技术驱动的解决方案，解决实际问题。',
    imageUrl: 'https://via.placeholder.com/400x302',
    githubUrl: 'https://github.com',
  },
  {
    id: 4,
    name: '项目四',
    description: '精心打造的作品，追求卓越品质。',
    imageUrl: 'https://via.placeholder.com/400x303',
    githubUrl: 'https://github.com',
  },
];

interface ProjectsSectionProps {
  projects?: Project[];
}

export function ProjectsSection({ projects = defaultProjects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-6 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-semibold text-center mb-12 text-gray-900 dark:text-white">
          我的项目
        </h2>

        {/* 网格布局：移动端单列，平板双列，桌面四列 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`group relative flex flex-col h-full rounded-lg overflow-hidden transition-all duration-300 ${
                'bg-white dark:bg-gray-800 hover:-translate-y-1 hover:shadow-lg'
              }`}
            >
              {/* 项目截图 - 懒加载 */}
              <img
                src={project.imageUrl}
                alt={project.name}
                loading="lazy"
                className="w-full h-48 object-cover"
              />

              {/* 卡片内容 */}
              <div className="flex flex-col flex-grow p-4">
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {project.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm flex-grow">
                  {project.description}
                </p>

                {/* GitHub 链接 */}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
