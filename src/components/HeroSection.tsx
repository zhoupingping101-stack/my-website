import { useEffect, useRef } from 'react';
import { useDarkMode } from '../hooks/useDarkMode';

interface HeroSectionProps {
  name?: string;
  title?: string;
  description?: string;
  ctaType?: 'anchor' | 'link';
  ctaTarget?: string;
  ctaLabel?: string;
}

export function HeroSection({
  name = '你的名字',
  title = '全栈开发者',
  description = '用代码创造美好世界，专注于用户体验与技术创新。',
  ctaType = 'anchor',
  ctaTarget = '#projects',
  ctaLabel = '查看我的项目',
}: HeroSectionProps) {
  const { isDark, toggle } = useDarkMode();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 粒子背景效果
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 降级处理：不支持 Canvas 时
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];

    // 创建粒子（最多 50 个）
    const particleCount = Math.min(50, Math.floor((canvas.width * canvas.height) / 20000));
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      });
    }

    let animationId: number;

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 绘制粒子
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // 边界检测
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? 'rgba(170, 59, 255, 0.5)' : 'rgba(120, 80, 200, 0.4)';
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark]);

  const handleCTAClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (ctaType === 'link' && ctaTarget) {
      window.open(ctaTarget, '_blank', 'noopener,noreferrer');
    } else if (ctaTarget) {
      const element = document.querySelector(ctaTarget);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* 渐变背景 */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${
          isDark
            ? 'from-gray-900 via-purple-900 to-gray-900'
            : 'from-blue-50 via-purple-50 to-pink-50'
        }`}
      />

      {/* Canvas 粒子层 */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* 内容层 */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
        {/* 明暗切换按钮 */}
        <button
          onClick={toggle}
          className={`absolute right-6 top-6 rounded-lg p-2 transition-colors ${
            isDark
              ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
              : 'bg-white text-gray-800 hover:bg-gray-100'
          }`}
          aria-label="Toggle dark mode"
        >
          {isDark ? (
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </button>

        {/* 姓名 */}
        <h1
          className={`mb-4 text-5xl font-medium tracking-tight ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          {name}
        </h1>

        {/* 职业 */}
        <h2
          className={`mb-6 text-2xl ${isDark ? 'text-purple-300' : 'text-purple-600'}`}
        >
          {title}
        </h2>

        {/* 一句话介绍 */}
        <p
          className={`mx-auto mb-8 max-w-2xl text-lg ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}
        >
          {description}
        </p>

        {/* CTA 按钮 */}
        <button
          onClick={handleCTAClick}
          className={`rounded-lg px-8 py-3 font-semibold transition-colors ${
            isDark
              ? 'bg-purple-600 text-white hover:bg-purple-700'
              : 'bg-purple-600 text-white hover:bg-purple-700'
          }`}
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}
