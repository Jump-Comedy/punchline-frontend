class JumpComedy extends HTMLElement {

    connectedCallback() {
        fetch(`https://app.jumpcomedy.com/seo/slugs/ok-dope/products?format=html`).then(r => {
            r.text().then(t => {
                this.innerHTML = t
            })
        })
    }
}
customElements.define('jump-comedy', JumpComedy);