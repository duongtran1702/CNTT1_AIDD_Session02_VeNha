/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const list = Array.isArray(tasks) ? tasks : [];
  let doneCount = 0;
  for (const task of list) {
    if (task && task.done === true) {
      doneCount += 1;
    }
  }
  const totalCount = list.length;
  const activeCount = totalCount - doneCount;

  const normalized = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const selected = normalized === 'active' || normalized === 'done' ? normalized : 'all';

  const tabs = [
    { key: 'all', label: 'Tất cả', count: totalCount },
    { key: 'active', label: 'Đang làm', count: activeCount },
    { key: 'done', label: 'Đã xong', count: doneCount },
  ];

  return tabs
    .map(tab => {
      const text = `${tab.label} (${tab.count})`;
      return tab.key === selected ? `[${text}]` : text;
    })
    .join(' · ');
}
module.exports = { renderTabs };
