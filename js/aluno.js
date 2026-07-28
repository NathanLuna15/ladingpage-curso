'use strict'

import { renderizarPagina } from '../app.js'
import { buscarAluno } from '../data/mock.js'

export function criarAluno(alunoId) {
    const aluno = buscarAluno(alunoId)

    const div = document.createElement('div')
    div.className = 'pagina-aluno'
   

    div.querySelector('.voltar').addEventListener('click', () => {
        renderizarPagina('curso', aluno.cursoId)
    })

    const grafico = div.querySelector('.grafico-notas')
    Object.entries(aluno.notas).forEach(([materia, nota]) => {
        const barra = document.createElement('div')
        barra.className = 'barra'
        barra.innerHTML = `
            <div class="barra-valor">${nota}</div>
            <div class="barra-preenchida" style="height:${nota}%"></div>
            <span>${materia}</span>
        `
        grafico.appendChild(barra)
    })

    return div
}

function iniciais(nome) {
    return nome.split(' ').map(parte => parte[0]).slice(0, 2).join('')
}