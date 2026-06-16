/**
 * <project-card
 *   href="/games/game1.html"
 *   type="Game"
 *   title="Character creator"
 *   image="https://placehold.co/480x270"
 *   description="Short description text."
 * ></project-card>
 */
class ProjectCard extends HTMLElement {
  connectedCallback() {
    const href  = this.getAttribute('href') || '#'
    const type  = this.getAttribute('type') || ''
    const title = this.getAttribute('title') || ''
    const image = this.getAttribute('image') || 'https://placehold.co/480x270'
    const desc  = this.getAttribute('description') || ''

    this.innerHTML = `
      <a href="${href}" class="project-card">
        <img class="project-card-thumb" src="${image}" alt="${title}" />
        <div class="project-card-body">
          ${type ? `<p class="project-type">${type}</p>` : ''}
          <h3>${title}</h3>
          <p>${desc}</p>
          <span class="project-arrow">View project →</span>
        </div>
      </a>
    `
  }
}

customElements.define('project-card', ProjectCard)