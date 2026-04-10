//o fetch retorna uma promisse
const api = fetch("http://localhost:3000/videos")

    //console.log(api) vai retornar status fulfilled que significa que está pronta, preenchida
    //a partir desse ponto faz-se o seguinte comando

    .then(res => console.log(res))