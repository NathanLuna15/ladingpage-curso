'use strict'

import { renderizarPagina } from '../app.js'

export function criarHome() {
    const div = document.createElement('div')
    div.className = 'pai'

    div.querySelectorAll('[data-curso]').forEach(botao => {
        botao.addEventListener('click', () => {
            renderizarPagina('curso', botao.dataset.curso)
        })
    })

    return div
}