document.addEventListener('DOMContentLoaded', function() {
    
    const botao = document.getElementById('btnMensagem');
    const texto = document.getElementById('textoMensagem');

    const mensagens = [
        "Você é uma estrela, campeã dentro e fora de campo!",
        "Sua alegria ilumina qualquer lugar!",
        "A melhor do mundo, sem discussões!",
        "Tricolor de coração e gigante de alma!",
        "Obrigado por ser essa pessoa incrível!",
        "Que a sua garra e paixão te levem sempre mais longe!",
        "Seu sorriso vale mais que um gol aos 45 do segundo tempo!"
    ];

    botao.addEventListener('click', function() {
        // Escolhe uma mensagem aleatória
        const indiceAleatorio = Math.floor(Math.random() * mensagens.length);
        const mensagemSorteada = mensagens[indiceAleatorio];

        // Exibe a mensagem com um pequeno efeito
        texto.style.opacity = '0';
        setTimeout(() => {
            texto.textContent = mensagemSorteada;
            texto.style.opacity = '1';
        }, 300);
    });

});