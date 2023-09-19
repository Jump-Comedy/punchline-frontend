class JumpComedy extends HTMLElement {

    connectedCallback() {
        console.log("in connected callback")
        fetch('https://app.jumpcomedy.com/seo/slugs/ok-dope/products?format=html').then(r => {
            console.log("in first then")
            r.text().then(t => {
                console.log("in second then ", t)
                this.innerHTML = t
            })
        })
    }
}
customElements.define('jump-comedy', JumpComedy);