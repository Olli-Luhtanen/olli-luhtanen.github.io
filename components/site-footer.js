class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="footer">
        <div class="footer-inner">

          <div>
            <p class="footer-brand">Olli Luhtanen</p>
            <p class="footer-desc">IT Engineering Student &amp; Game Developer</p>
            <div class="social-row">
              <a href="https://linkedin.com/in/olli-luhtanen" target="_blank" rel="noopener">LinkedIn</a>
              <a href="https://github.com/Olli-Luhtanen" target="_blank" rel="noopener">GitHub</a>
            </div>
          </div>

          <div class="footer-col">
            <h5>Navigate</h5>
            <ul>
              <li><a href="/index.html">Home</a></li>
              <li><a href="/projects.html">Projects</a></li>
              <li><a href="/blog.html">Blog</a></li>
              <li><a href="/contact.html">Contact</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h5>Get in touch</h5>
            <ul>
              <li><a href="https://linkedin.com/in/olli-luhtanen" target="_blank" rel="noopener">LinkedIn</a></li>
              <li><a href="https://github.com/Olli-Luhtanen" target="_blank" rel="noopener">GitHub</a></li>
            </ul>
          </div>

        </div>

        <div class="footer-copy">
          <span>&copy; <span id="footer-year"></span> Olli Luhtanen. All rights reserved.</span>
        </div>
      </footer>
    `

    this.querySelector('#footer-year').textContent = new Date().getFullYear()
  }
}

customElements.define('site-footer', SiteFooter)