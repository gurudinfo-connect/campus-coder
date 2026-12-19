// courses.json: [{"title":"JavaScript"}]
async function loadCourses() {
  try {
    const response = await fetch('courses.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const courses = await response.json();
    console.log(courses[0].title);
  } catch (error) { console.error(error.message); }
}
loadCourses();
