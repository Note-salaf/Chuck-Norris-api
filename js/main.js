import { btn, mostrarFrase} from './ui.js'
import { geraFrase } from './api.js'


btn.addEventListener('click', async () => {
    try {
        const dados = await geraFrase()
        mostrarFrase(dados)
    } catch (erro) {
        mostrarFrase({ value: "Erro ao carregar frase. Tente novamente." })
        console.error(erro)
    }
})
