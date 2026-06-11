//Função para criar cookie
function setCookie(nome, valor, dias) {
  let data = new Date();//Pega a data atual e armazena na variavel
  data.setTime(data.getTime() + (dias * 24 * 60 * 60 * 1000));//
  let expira = "expires=" + data.toUTCString();//Calcula o tempo para expirar
  document.cookie = nome + "=" + valor + ";" + expira + ";path=/";//Pega o nome do cookie e adiciona strings
}

//Função para pegar cookie ja salvo
function getCookie(nome) {
  let nomeEQ = nome + "=";//Pega o nome e salva na var nome EQ com um "="
  let cookies = document.cookie.split(';');//Divide o valor dos cookies

  //Loop para verificar os cookies
  for (let i = 0; i < cookies.length; i++) {
    let c = cookies[i].trim();
    if (c.indexOf(nomeEQ) == 0) {
      return c.substring(nomeEQ.length, c.length);
    }
  }
  return "";
}

//Função para salvar personagem
function salvarPersonagem() {
  let nome = document.getElementById("nome").value;//Pega o valor do nome
  let classe = document.getElementById("classe").value;//Pega o valor da classe

  //Verifica se tem nome e classe salvo
  if (nome === "" || classe === "") {
    alert("Preencha tudo!");
    return;
  }

  //Pega o cookie do nome
  setCookie("nomeRPG", nome, 7);
  //Pega o cookie da classe
  setCookie("classeRPG", classe, 7);

  //Chama o mostrarPersonagem
  mostrarPersonagem();
}

//Função para mostrar personagem
function mostrarPersonagem() {
  let nome = getCookie("nomeRPG");//Pega o cookie do nome
  let classe = getCookie("classeRPG");//Pega o cookie da classe

  //Se tem um personagem salvo ele faz esses comandos
  if (nome && classe) {
      document.getElementById("resultado").innerHTML = `
          <h3>🧾 Personagem Salvo</h3>
          <p><strong>Nome:</strong> ${nome}</p>
          <p><strong>Classe:</strong> ${classe}</p>
      `;
  }
}

//Função para apagar cookies
function apagarCookies() {
  setCookie("nomeRPG", "", -1);//Tira 1 cookie dos ja salvos
  setCookie("classeRPG", "", -1);//Tira 1 cookie dos ja salvos
  document.getElementById("resultado").innerHTML = "";//Muda o conteudo do resultado para nada
}

//Carregar ao abrir página
window.onload = mostrarPersonagem;