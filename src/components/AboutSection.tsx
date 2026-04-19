import { useDarkMode } from '../hooks/useDarkMode';

// 萌化形象照片（使用占位图服务）
const avatarUrl = 'https://placehold.co/400x500/9333ea/ffffff?text=Cute+Avatar';

// 个人简介 3 段文字
const bioSections = [
  '你好！我是一名热爱技术的创作者，享受用代码将想法变为现实的过程。每一个项目都是一次探索与成长的旅程。',
  '我专注于前端开发与用户体验设计，追求简洁优雅的解决方案。相信好的技术应该是无形却有力的。',
  '在工作之余，我喜欢探索新技术、参与开源社区，不断拓展自己的能力边界。',
];

// 品牌标签
const brandTags = ['不学无术'];

interface AboutSectionProps {
  avatarUrl?: string;
  bioSections?: string[];
  brandTags?: string[];
}

export function AboutSection({
  avatarUrl: avatarProp,
  bioSections: bioProp,
  brandTags: tagsProp,
}: AboutSectionProps = {}) {
  const avatar = avatarProp ?? avatarUrl;
  const bio = bioProp ?? bioSections;
  const tags = tagsProp ?? brandTags;

  const { isDark } = useDarkMode();

  return (
    <section
      id="about"
      className={`min-h-screen py-20 px-6 ${
        isDark ? 'bg-gray-900' : 'bg-white'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        {/* 标题 */}
        <h2
          className={`text-4xl font-semibold text-center mb-16 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          关于我
        </h2>

        {/* 左右布局：照片 + 简介 */}
        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
          {/* 左侧：形象照片 */}
          <div className="flex-shrink-0">
            <img
              src={avatar}
              alt="个人形象"
              loading="lazy"
              className="w-full max-w-xs md:max-w-sm h-auto object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* 右侧：个人简介 */}
          <div className="flex-grow space-y-6">
            {bio.map((paragraph, index) => (
              <p
                key={index}
                className={`text-lg leading-relaxed ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                {paragraph}
              </p>
            ))}

            {/* 品牌标签 */}
            <div className="flex flex-wrap gap-3 pt-6">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    isDark
                      ? 'bg-purple-900/50 text-purple-300 border border-purple-700'
                      : 'bg-purple-100 text-purple-700 border border-purple-200'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
