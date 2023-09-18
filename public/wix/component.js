class JumpComedy extends HTMLElement {

    connectedCallback() {
        this.innerHTML = '<style> iframe { width: 100%; min-width: 100%; } </style><script src="https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/4.3.6/iframeResizer.min.js"></sc' + 'ript><iframe frameBorder="0" id="myIframe" src="https://www.jumpcomedy.com/embed/ok-dope/list"></iframe>'
    }
}
customElements.define('jump-comedy', JumpComedy);