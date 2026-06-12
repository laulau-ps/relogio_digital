let horasInput = document.querySelector('#horas');
let minutosInput = document.querySelector('#minutos');
let segundosInput = document.querySelector('#segundos');

setInterval(() => {
    
    // Pega os dados de data e hora atuais do sistema
    let date = new Date();
    
    // Extrai especificamente a hora, o minuto e o segundo atual
    let horas = date.getHours();
    let minutes = date.getMinutes();
    let segundos = date.getSeconds();

    if (segundos < 10) {
        segundos = `0${segundos}`;
    }

    // Inserindo os valores finais dentro do HTML correspondente
    horasInput.innerHTML = horas;
    minutosInput.innerHTML = minutes;
    segundosInput.innerHTML = segundos;

}, 1000);