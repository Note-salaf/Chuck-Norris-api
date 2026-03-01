export async function geraFrase() {
    const resposta = await fetch('https://api.chucknorris.io/jokes/random')
    const dados = await resposta.json()
    
    return dados
    
}