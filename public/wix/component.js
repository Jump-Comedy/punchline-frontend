class JumpComedy extends HTMLElement {

    connectedCallback() {
        this.innerHTML = '<style> iframe { width: 100%; min-width: 100%; } </style><iframe style="width: 100%; height: 100%" frameBorder="0" id="myIframe" src="https://www.jumpcomedy.com/embed/ok-dope/list"></iframe>'
        this.style.height = '1000px'
        this.style.width = '100%'
    }
}
customElements.define('jump-comedy', JumpComedy);