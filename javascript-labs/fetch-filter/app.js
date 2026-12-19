async function listCourses(category) {
  const response = await fetch('courses.json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const rows = await response.json();
  if (!Array.isArray(rows)) throw new TypeError('Invalid catalog');
  return rows.filter(c => c.category === category).map(c => c.title);
}
listCourses('Web').then(console.log).catch(console.error);
