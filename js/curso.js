'use strict'

import { renderizarPagina } from '../app.js'
import { buscarCurso, buscarAlunosPorCurso } from '../data/mock.js'

export function criarCurso(cursoId) {
    const curso = buscarCurso(cursoId)
    const listaAlunos = buscarAlunosPorCurso(cursoId)

    const div = document.createElement('div')
    div.className = 'pagina-turma'


    div.querySelector('.voltar').addEventListener('click', () => {
        renderizarPagina('home')
    })

    const grade = div.querySelector('.grade-alunos')
    listaAlunos.forEach(aluno => {
        const card = document.createElement('button')
        card.className = `aluno-card ${aluno.status}`
        card.innerHTML = `
            <div class="avatar">${iniciais(aluno.nome)}</div>
            <span>${aluno.nome}</span>
        `
        card.addEventListener('click', () => {
            renderizarPagina('aluno', aluno.id)
        })
        grade.appendChild(card)
    })

    return div
}

function iniciais(nome) {
    return nome.split(' ').map(parte => parte[0]).slice(0, 2).join('')
}