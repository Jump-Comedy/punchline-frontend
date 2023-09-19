class JumpComedy extends HTMLElement {

    connectedCallback() {
        this.innerHTML = "hanji"
    }
}
customElements.define('jump-comedy', JumpComedy);