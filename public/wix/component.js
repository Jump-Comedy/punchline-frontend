class JumpComedy extends HTMLElement {
    connectedCallback() {
        this.innerHTML = '<br/><br/><br/>Hello World from Jump Comedy!';
    }
}
customElements.define('jump-comedy', JumpComedy);