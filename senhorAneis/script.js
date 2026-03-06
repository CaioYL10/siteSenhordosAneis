const mapa = document.querySelector('.mapa');
        const img = mapa.querySelector('img');

        mapa.addEventListener('mousemove', (e) => {
        const rect = mapa.getBoundingClientRect();
        
        // posição do mouse relativa à div (0 a 1)
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        // ajusta o ponto de origem do zoom
        img.style.transformOrigin = `${x * 100}% ${y * 100}%`;

        // aplica o zoom
        img.style.transform = 'scale(2)';
        });

        mapa.addEventListener('mouseleave', () => {
        // reseta quando o mouse sair
        img.style.transform = 'scale(1)';
        img.style.transformOrigin = 'center center';
        });


const cards = document.querySelectorAll('.cards-informs');


const textos = {
    card1: "Eriador era uma região vasta e antiga do norte da Terra-média.",
    card2: "Rhovanion também é chamada de Terras Centrais, cheia de florestas e planícies.",
    card3: "Gondor é o reino do sul, famoso por Minas Tirith e grandes guerreiros.",
    card4: "Rohan é conhecido por seus cavaleiros e planícies verdes.",
    card5: "Mordor é a terra do Senhor do Escuro, cheia de vulcões e perigos.",
    card6: "Valfenda é a cidade élfica das montanhas, cheia de beleza e sabedoria."
};


const Linkimagens = {
    card1: "img/Eriador's End, Pablo Carpio.jpg",
    card2: "img/rhovaniom.jpg",
    card3: "img/gondor.jpg",
    card4: "img/rohan.jpg",
    card5: "img/Mordor.jpg",
    card6: "img/valfenda.jpg"
};

cards.forEach(card => {
    const textoDiv = document.createElement('div');
    textoDiv.classList.add('card-text');

    const textoP = document.createElement('p'); 
    const img = document.createElement('img'); 
    img.style.width = '40%';
    img.style.marginTop = '10px';

    textoDiv.appendChild(textoP);
    textoDiv.appendChild(img);
    card.appendChild(textoDiv);

    const titulo = card.querySelector('p'); 

    card.addEventListener('click', () => {
        const estaAtivo = card.classList.contains('active');

        if (estaAtivo) {
            cards.forEach(c => {
                c.classList.remove('active');
                c.classList.remove('false');

                const textoElemento = c.querySelector('.card-text');
                textoElemento.querySelector('p').textContent = ""; 
                textoElemento.querySelector('img').src = "";      
                c.querySelector('p').classList.remove('disable');
            });
        } else {
            cards.forEach(c => {
                const textoElemento = c.querySelector('.card-text');
                const cTitulo = c.querySelector('p');
                const textoP = textoElemento.querySelector('p');
                const imgElemento = textoElemento.querySelector('img');
                imgElemento.style.transitionDelay = "0";
                imgElemento.style.opacity = "0";

                if (c === card) {
                    c.classList.add('active');
                    c.classList.remove('false');
                    textoP.textContent = textos[c.id];  
                    requestAnimationFrame (() => {
                        imgElemento.style.opacity = "1";
                    })
                    imgElemento.src = Linkimagens[c.id];
                    cTitulo.classList.add('disable');
                } else {
                    c.classList.remove('active');
                    c.classList.add('false');
                    textoP.textContent = "";
                    imgElemento.style.transitionDelay = "0s";
                    requestAnimationFrame (() => {
                        imgElemento.style.opacity = "0"; 
                    })
                    imgElemento.src = ""
                    cTitulo.classList.remove('disable');
                }
            });
        }
    });
});


    const nav = document.querySelector('nav');

    window.addEventListener('scroll', () => {

        if(window.scrollY > 10){
            nav.classList.add('blur');
        } else {
            nav.classList.remove('blur');
        }

    });


    // Seleciona o link específico que aponta para #destino
  const linkDestino = document.querySelector('a[href="#destino"]');

  linkDestino.addEventListener('click', function(e) {
    // 1. Impede o salto instantâneo
    e.preventDefault();

    // 2. Seleciona o elemento de destino
    const target = document.querySelector('#destino');

    // 3. Verifica se o elemento existe e faz a rolagem suave
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });