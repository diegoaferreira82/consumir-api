const containerVideos = document.querySelector(".videos__container") //seleciona a classe do container onde os vídeos serão inseridos


async function buscarEMostrarVideos() {
    try {
        //o fetch retorna uma promisse
        const busca = await fetch("http://localhost:3000/videos")
        const videos = await busca.json()
        //console.log(api) vai retornar status fulfilled que significa que está pronta, preenchida
        //a partir desse ponto faz-se o seguinte comando

        //.then(res => console.log(res)) mostra os status de algumas propriedades rettornadas no RES

        //    .then(res => console.log(res.json())) //aqui converte o resultado para json
        //com esse json, já consegue trazer os dados da API fake, que é a URL acima

        //.then(res => res.json()) esse ,then nãoo é mais necessario porque agora a função é async com o await acima

        videos.forEach((video) => {
            // if (video.categoria == "") {
            //     throw new Error("Categoria do vídeo não pode ser vazia") //lança um erro caso a categoria do vídeo seja vazia
            // } nesse tipo de tratamento de erro, a aplicação não executa o restante do código e dá a mensagem de erro
            containerVideos.innerHTML += `
            <li class="videos__item">
                <iframe src="${video.url}" title="${video.titulo}" frameborder="0"  allowfullscreen></iframe>
                <div class="descricao-video">
                    <img class="img-canal" src="${video.imagem}" alt="Logo do Canal">
                    <h3 class="titulo-video">${video.titulo}</h3>
                    <p class="titulo-canal">${video.descricao}</p>
                    <p class="categoria" hidden>${video.categoria}</p>
                </div>
                
            </li>
            `

        })

        //neste momento é importante colocar um tratamento de erros
        //para evitar que a página quebre caso haja algum erro no link do fetch, ou seja, se a URL estiver errada, ou o servidor estiver fora do ar, etc
        // .catch((error) => {
        //     //se houver algum erro no link do fetch, motrar uma msg ao usuario  
        //     containerVideos.innerHTML = `<p class="error">Ops... Algo deu errado. Tente novamente mais tarde. ${error}</p>`
        // })
    } catch (error) {
        //se houver algum erro no link do fetch, motrar uma msg ao usuario  
        containerVideos.innerHTML = `<p class="error">Ops... Algo deu errado. Tente novamente mais tarde. ${error}</p>`
    } //o finally vai ser executar independente de houver erro
    // finally {

    // }
}

buscarEMostrarVideos() //chama a função para buscar e mostrar os vídeos na página

const barraDePesquisa = document.querySelector(".pesquisar__input") //seleciona a barra de pesquisa

barraDePesquisa.addEventListener("input", filtrarPesquisa);

function filtrarPesquisa() {
    const videos = document.querySelectorAll(".videos__item") //seleciona todos os vídeos
    if (barraDePesquisa.value != "") {
        for (let video of videos) {
            let titulo = video.querySelector(".titulo-video").textContent.toLowerCase()
            let valorFiltro = barraDePesquisa.value.toLowerCase()

            if (!titulo.includes(valorFiltro)) {
                video.style.display = "none"
            } else {
                video.style.display = "block"
            }
        }
    } else {
        video.style.display = "block"
    }
}

const botaoCategoria = document.querySelectorAll(".superior__item")

botaoCategoria.forEach((botao) => {
    let nomeCategoria = botao.getAttribute("name")
    botao.addEventListener("click", () => filtrarPorCategoria(nomeCategoria))
})


function filtrarPorCategoria(filtro) {
    const videos = document.querySelectorAll(".videos__item")
    for (let video of videos) {
        let categoria = video.querySelector(".categoria").textContent.toLowerCase();
        let valorFiltro = filtro.toLowerCase();

        if (!categoria.includes(valorFiltro) && valorFiltro != 'tudo') {
            video.style.display = "none";
        } else {
            video.style.display = "block";
        }
    }
}