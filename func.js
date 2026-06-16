/* ─── GitHub repos ─── */
async function loadGithub() {
  const grid = document.getElementById('github-grid')
  if (!grid) return

  try {
    const res   = await fetch('https://api.github.com/users/Olli-Luhtanen/repos?sort=updated&per_page=6')
    if (!res.ok) throw new Error()
    const repos = await res.json()

    grid.innerHTML = repos
      .filter(r => !r.fork)
      .slice(0, 6)
      .map(r => `
        <a href="${r.html_url}" target="_blank" rel="noopener" class="github-card">
          <h3>${r.name}</h3>
          <p>${r.description || 'No description.'}</p>
          <div class="github-meta">
            ${r.language ? `<span><span class="lang-dot"></span>${r.language}</span>` : ''}
            <span>★ ${r.stargazers_count}</span>
            <span>Updated ${timeAgo(r.pushed_at)}</span>
          </div>
        </a>
      `).join('')
  } catch {
    grid.innerHTML = '<p class="github-error">Could not load repositories.</p>'
  }
}

function timeAgo(dateStr) {
  const d = Math.floor((Date.now() - new Date(dateStr)) / 86400000)
  if (d < 1)   return 'today'
  if (d < 7)   return `${d}d ago`
  if (d < 30)  return `${Math.floor(d / 7)}w ago`
  if (d < 365) return `${Math.floor(d / 30)}mo ago`
  return `${Math.floor(d / 365)}y ago`
}

/* ─── Blog preview ─── */
async function loadBlogPreview() {
  const grid = document.getElementById('blog-preview')
  if (!grid) return

  try {
    const res   = await fetch('/posts/index.json')
    if (!res.ok) throw new Error()
    const posts = await res.json()

    grid.innerHTML = posts.slice(0, 2).map(p => `
      <a href="/post.html?slug=${p.slug}" class="blog-card">
        <p class="blog-date">${new Date(p.date).toLocaleDateString('en-GB', { year:'numeric', month:'long' })}</p>
        <h3>${p.title}</h3>
        <p>${p.excerpt}</p>
        <span class="blog-read">Read post →</span>
      </a>
    `).join('')
  } catch {
    grid.innerHTML = '<p style="color:var(--faint);font-size:.85rem">No posts yet.</p>'
  }
}

loadGithub()
loadBlogPreview()