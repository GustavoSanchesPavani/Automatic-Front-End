
// Todo o JavaScript para interatividade da página.
document.addEventListener('DOMContentLoaded', () => {
    
    // --- LÓGICA DO CABEÇALHO QUE SOME AO ROLAR ---
    const cabecalho = document.getElementById('cabecalho-principal');
    let ultimaPosicaoScroll = 0;

    window.addEventListener('scroll', () => {
        const posicaoScrollAtual = window.pageYOffset || document.documentElement.scrollTop;

        if (posicaoScrollAtual > ultimaPosicaoScroll && posicaoScrollAtual > cabecalho.offsetHeight) {
            // Rolando para baixo: oculta o cabeçalho
            cabecalho.classList.add('cabecalho-oculto');
        } else {
            // Rolando para cima: mostra o cabeçalho
            cabecalho.classList.remove('cabecalho-oculto');
        }
        // Atualiza a última posição de scroll
        ultimaPosicaoScroll = posicaoScrollAtual <= 0 ? 0 : posicaoScrollAtual; 
    }, false);

    // --- LÓGICA DO MENU MOBILE ---
    const botaoMenu = document.getElementById('botao-menu-mobile');
    const menu = document.getElementById('menu-mobile');
    const iconeMenu = botaoMenu.querySelector('i');

    botaoMenu.addEventListener('click', () => {
        const estaAberto = menu.style.display === 'block';
        menu.style.display = estaAberto ? 'none' : 'block';
        iconeMenu.className = estaAberto ? 'fas fa-bars' : 'fas fa-times';
    });
    
    // --- LÓGICA DO SLIDER DE DEPOIMENTOS ---
    const depoimentos = [
        { quote: "Atendimento exemplar e serviço técnico de primeira. A transparência com as fotos e vídeos do conserto do meu Fusion me passou muita segurança. Recomendo demais!", author: "Carlos Andrade" },
        { quote: "Finalmente encontrei uma oficina que entende de verdade do câmbio da minha BMW. Diagnóstico rápido e solução definitiva para um problema que me assombrava há meses.", author: "Lúcia Martins" },
        { quote: "Profissionalismo raro de se ver. A equipe da Automatic Premium é apaixonada pelo que faz e isso reflete na qualidade do trabalho. Meu carro está perfeito. Obrigado!", author: "Ricardo Borges" },
    ];

    let indiceAtual = 0;
    const imgEl = document.getElementById('depoimento-imagem');
    const textoEl = document.getElementById('depoimento-texto');
    const autorEl = document.getElementById('depoimento-autor');
    const btnAnterior = document.getElementById('depoimento-anterior');
    const btnProximo = document.getElementById('depoimento-proximo');

    function mostrarDepoimento(indice) {
        const depoimento = depoimentos[indice];
        imgEl.src = `https://picsum.photos/seed/customer${indice}/600/400`;
        textoEl.textContent = `"${depoimento.quote}"`;
        autorEl.textContent = `- ${depoimento.author}`;
    }

    function proximoDepoimento() {
        indiceAtual = (indiceAtual + 1) % depoimentos.length;
        mostrarDepoimento(indiceAtual);
    }

    function depoimentoAnterior() {
        indiceAtual = (indiceAtual - 1 + depoimentos.length) % depoimentos.length;
        mostrarDepoimento(indiceAtual);
    }

    btnProximo.addEventListener('click', proximoDepoimento);
    btnAnterior.addEventListener('click', depoimentoAnterior);
    
    // Inicia o slider e o avanço automático
    mostrarDepoimento(indiceAtual);
    setInterval(proximoDepoimento, 5000); // Muda a cada 5 segundos

    // --- LÓGICA DO WIDGET DE CHAT ---
    const botaoAbrirChat = document.getElementById('widget-chat-botao-abrir');
    const botaoFecharChat = document.getElementById('widget-chat-botao-fechar');
    const janelaChat = document.getElementById('widget-chat-janela');
    const iconeBotaoAbrir = botaoAbrirChat.querySelector('i');

    function alternarChat() {
        const estaAberto = janelaChat.style.display === 'block';
        janelaChat.style.display = estaAberto ? 'none' : 'block';
        iconeBotaoAbrir.className = estaAberto ? 'fab fa-whatsapp' : 'fas fa-times';
        botaoAbrirChat.setAttribute('aria-label', estaAberto ? 'Abrir chat' : 'Fechar chat');
    }

    botaoAbrirChat.addEventListener('click', alternarChat);
    botaoFecharChat.addEventListener('click', alternarChat);
});
