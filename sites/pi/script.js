let botoes = document.querySelectorAll('.botao');

let eco = document.querySelector('#ECO');
let horta = document.querySelector('#HORTA');
let cronograma = document.querySelector('#CRONOGRAMA');
let projetos = document.querySelector('#PROJETOS');
let ajude = document.querySelector('#AJUDE');
let objetivo = document.querySelector('#OBJETIVO');

botoes [0].addEventListener('click', function(e) {
    e.preventDefault();
    eco.scrollIntoView({behavior: 'smooth'});
});

botoes [1].addEventListener('click', function(e) {
    e.preventDefault();
    horta.scrollIntoView({behavior: 'smooth'});
});

botoes [2].addEventListener('click', function(e) {
    e.preventDefault();
    cronograma.scrollIntoView({behavior: 'smooth'});
});

botoes [3].addEventListener('click', function(e) {
    e.preventDefault(); 
    projetos.scrollIntoView({behavior: 'smooth'});
});

botoes [4].addEventListener('click', function(e) {
    e.preventDefault();
    ajude.scrollIntoView({behavior: 'smooth'});
});

botoes [5].addEventListener('click', function(e) {
    e.preventDefault();
    objetivo.scrollIntoView({behavior: 'smooth'});
});

