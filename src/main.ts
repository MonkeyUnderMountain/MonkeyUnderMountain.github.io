// 1. 定义一个小函数：参数 name 是 string，返回值也是 string
function formatWelcome(name: string): string {
  return `This is a string from function formatWelcome: Welcome to ${name}'s Study (Vite + TypeScript is working!)`;
}

// 2. 从 HTML 里找元素：返回类型是 HTMLElement | null（“元素 或 空”）
const title = document.getElementById('app-title');

// 3. 因为开了 strict: true，TS 会强制你先检查 title 不是 null，才能改它
if (title) {
  const note = document.createElement('p');
  note.textContent = formatWelcome('Tianle Yang');
  title.insertAdjacentElement('afterend', note);
}

console.log('Study skeleton ready.');