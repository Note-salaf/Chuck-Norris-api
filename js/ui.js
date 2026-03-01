export const frase = document.querySelector('#frase')
export const btn = document.querySelector('#btnNovaFrase')

export function mostrarFrase(dados) {
    frase.innerHTML = `<p>${dados.value}</p>`
}
