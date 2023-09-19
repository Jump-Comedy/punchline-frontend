class JumpComedy extends HTMLElement {

    connectedCallback() {
        var html = '<style> iframe { width: 100%; min-width: 100%; } </style><iframe style="width: 100%; height: 100%" frameBorder="0" id="myIframe" src="https://www.jumpcomedy.com/embed/ok-dope/list"></iframe>'
        this.parentNode.parentNode.appendChild(document.createTextNode(html));
    }
}
customElements.define('jump-comedy', JumpComedy);