// Open the matching disclosure for bookmarks and in-page links, even on repeat clicks.
function showSection(hash) {
  const target = document.getElementById(hash.slice(1));
  const section = target?.closest('.mod-reference > details');
  if (section) section.open = true;
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => showSection(link.hash));
});
window.addEventListener('hashchange', () => showSection(location.hash));
showSection(location.hash);
