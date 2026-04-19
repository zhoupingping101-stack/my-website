import { useState, useEffect } from 'react';
import { useDarkMode } from '../hooks/useDarkMode';
import { scrollToSection } from '../utils/scrollToSection';

interface NavItem {
  id: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'home', label: '首页' },
  { id: 'projects', label: '项目' },
  { id: 'contact', label: '联系我' },
];

export function Navigation() {
  const { isDark, toggle } = useDarkMode();
  const [activeSection, setActiveSection] = useState<string>('home');

  // 监听滚动，高亮当前 Section
  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id));
    const validSections = sections.filter((s): s is HTMLElement => s !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '-80px 0px 0px 0px',
      }
    );

    validSections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollToSection(`#${id}`);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 backdrop-blur-md transition-colors ${
        isDark
          ? 'bg-gray-900/80 border-b border-gray-700'
          : 'bg-white/80 border-b border-gray-200'
      }`}
    >
      <div className="flex h-full items-center justify-between px-6 max-w-7xl mx-auto">
        {/* 左侧：Logo/名字 */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className={`text-xl font-semibold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          你的名字
        </a>

        {/* 右侧：导航链接 */}
        <div className="flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? isDark
                    ? 'text-purple-400'
                    : 'text-purple-600'
                  : isDark
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {item.label}
            </a>
          ))}

          {/* 明暗切换按钮 */}
          <button
            onClick={toggle}
            className={`rounded-lg p-2 transition-colors ${
              isDark
                ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
            aria-label="Toggle dark mode"
          >
            {isDark ? (
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
