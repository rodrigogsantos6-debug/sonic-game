// dom
const sonic = document.querySelector('#sonic');
const gameBoard = document.querySelector('.game-board');

let posicaoX = 100;
const velocidade = 25;

// evento
document.addEventListener('keydown', animar);

// ação
function animar(evento) {
    // Pular ao apertar seta para cima
    if (evento.key == 'ArrowUp') {
        sonic.classList.add('pular');

        // Remove a classe após 600ms para o Sonic voltar ao chão e poder pular de novo
        setTimeout(() => {
            sonic.classList.remove('pular');
        }, 600);
    }

    // Mover para a direita
    if (evento.key == 'ArrowRight') {
        if (posicaoX + sonic.clientWidth + velocidade <= gameBoard.clientWidth) {
            posicaoX += velocidade;
            sonic.style.left = posicaoX + 'px';
            sonic.style.transform = 'scaleX(1)';
        }
    }

    // Mover para a esquerda
    if (evento.key == 'ArrowLeft') {
        if (posicaoX - velocidade >= 0) {
            posicaoX -= velocidade;
            sonic.style.left = posicaoX + 'px';
            sonic.style.transform = 'scaleX(-1)';
        }
    }
}