const courses = [{ title: 'HTML', total: 10, done: 0 },
  { title: 'CSS', total: 12, done: 0 },
  { title: 'JavaScript', total: 15, done: 0 }];
try {
  const saved = JSON.parse(localStorage.getItem('cc-demo') ?? '{}');
  for (const c of courses) {
    const n = saved?.[c.title];
    if (Number.isInteger(n) && n >= 0 && n <= c.total) c.done = n;
  }
} catch { /* Continue with default data if storage fails. */ }
const list = document.querySelector('#courses');
const search = document.querySelector('#search');
const status = document.querySelector('#status');
function render() {
  const q = search.value.trim().toLowerCase();
  const visible = courses.filter(c => c.title.toLowerCase().includes(q));
  list.replaceChildren();
  for (const c of visible) {
    const li = document.createElement('li');
    li.textContent = `${c.title}: ${Math.round(c.done / c.total * 100)}%`;
    const button = document.createElement('button');
    button.textContent = `Complete ${c.title} lesson`;
    button.disabled = c.done >= c.total;
    button.addEventListener('click', () => {
      c.done = Math.min(c.done + 1, c.total);
      try { localStorage.setItem('cc-demo', JSON.stringify(
        Object.fromEntries(courses.map(x => [x.title, x.done])))); }
      catch { /* Progress remains available in memory. */ }
      render();
      const buttons = [...list.querySelectorAll('button')];
      const next = buttons.find(b => b.textContent === button.textContent);
      if (next && !next.disabled) next.focus(); else search.focus();
    });
    li.append(button); list.append(li);
  }
  status.textContent = `${visible.length} courses shown`;
}
search.addEventListener('input', render);
render();
