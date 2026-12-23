// Only decorate the version label. Downloads never depend on JS, API quota or credentials.
(() => {
  const labels = document.querySelectorAll('[data-coord-release]');
  if (!labels.length) return;
  fetch('https://api.github.com/repos/Prime-Y01/coord-bus/releases/latest', {
    credentials: 'omit', referrerPolicy: 'no-referrer', headers: { Accept: 'application/vnd.github+json' }
  }).then(response => response.ok ? response.json() : null).then(release => {
    if (release?.draft || release?.prerelease || typeof release?.tag_name !== 'string' || !/^v\d+\.\d+\.\d+$/.test(release.tag_name)) return;
    for (const label of labels) label.textContent = release.tag_name;
  }).catch(() => { /* The static latest-release links remain usable. */ });
})();
