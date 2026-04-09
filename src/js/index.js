document.addEventListener('DOMContentLoaded', function () {
    const botao = document.getElementById('meubtn');

    async function buscarConselho() {
        try {
            const resposta = await fetch('https://api.adviceslip.com/advice');

            if (!resposta.ok) {
                throw new Error('Erro na resposta da API');
            }

            const dado = await resposta.json();
            return dado.slip;
        } catch (error) {
            console.error('Erro ao buscar conselho:', error);
            return { id: 'N/A', advice: 'It was not possible to get advice at the moment.' };
        }
    }

    botao.addEventListener('click', async () => {
        const conselho = await buscarConselho();
        
        document.getElementById('conselho').innerText = conselho.advice;
        document.getElementById('titulo').innerText = `Advice #${conselho.id}`;	
    });
});