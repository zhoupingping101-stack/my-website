/**
 * 平滑滚动到指定 Section
 * @param selector - CSS 选择器（如 '#projects'）
 */
export function scrollToSection(selector: string): void {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
