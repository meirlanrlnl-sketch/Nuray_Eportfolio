const chapters = ['The beginning', 'The creative process', 'Bringing stories to life'];
$('#week-index').innerHTML = portfolioData.weeks.map(week =>
  '<a href="' + weekURL(week.week) + '" aria-label="Week ' + pad(week.week) +
  ': ' + esc(week.title) + '">' + pad(week.week) + '</a>'
).join('');
$('#archive').innerHTML = chapters.map((title, index) => {
  const weeks = portfolioData.weeks.slice(index * 5, index * 5 + 5);
  return '<section><h2>Chapter ' + pad(index + 1) + ' / ' + title + '</h2><div class="archive-grid">' +
    weeks.map(w => '<a class="entry" href="' + weekURL(w.week) + '"><img alt="" src="' + esc(w.cover) +
      '"><small>Week ' + pad(w.week) + '</small><h3>' + esc(w.title) + '</h3><p>' + esc(w.description) +
      '</p><small>' + (w.files.length ? w.files.map(f => esc(f.type.toUpperCase())).join(' · ') : esc(w.status)) + '</small><strong>View project ↗</strong></a>').join('') + '</div></section>';
}).join('');
