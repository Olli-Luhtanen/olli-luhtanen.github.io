class SiteNav extends HTMLElement {
  connectedCallback() {
    const current = this.getAttribute('current') ?? ''

    const links = [
      { href: '/index.html',    label: 'Home',     key: 'home' },
      { href: '/projects.html', label: 'Projects', key: 'projects' },
      { href: '/blog.html',     label: 'Blog',     key: 'blog' },
    ]

    this.innerHTML = `
      <nav class="navbar" id="navbar">
        <a class="logo" href="/index.html">Olli Luhtanen</a>

        <button class="hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul class="nav-links" id="nav-links">
          ${links.map(l => `
            <li>
              <a href="${l.href}" ${current === l.key ? 'class="active"' : ''}>
                ${l.label}
              </a>
            </li>
          `).join('')}
          <li><a href="/contact.html" class="nav-cta ${current === 'contact' ? 'active' : ''}">Contact</a></li>
        </ul>
      </nav>
    `

    this._initScroll()
    this._initHamburger()
  }

  _initScroll() {
    const navbar = this.querySelector('#navbar')
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60)
    }, { passive: true })
  }

  _initHamburger() {
    const hamburger = this.querySelector('#hamburger')
    const navLinks  = this.querySelector('#nav-links')

    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open')
      navLinks.classList.toggle('open', open)
      hamburger.setAttribute('aria-expanded', open)
    })
  }
}

customElements.define('site-nav', SiteNav)