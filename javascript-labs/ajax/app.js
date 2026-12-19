const xhr = new XMLHttpRequest();
xhr.open('GET', 'courses.json');
xhr.responseType = 'json';
xhr.onload = () => {
  if (xhr.status >= 200 && xhr.status < 300) {
    console.log(xhr.response[0].title);
  } else console.error(`HTTP ${xhr.status}`);
};
xhr.onerror = () => console.error('Network error');
xhr.send();
