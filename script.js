    // 🔹 Criar cookie
    function setCookie(nome, valor, dias) {
      let data = new Date();
      data.setTime(data.getTime() + (dias * 24 * 60 * 60 * 1000));
      let expira = "expires=" + data.toUTCString();
      document.cookie = nome + "=" + valor + ";" + expira + ";path=/";
    }

    // 🔹 Ler cookie
    function getCookie(nome) {
      let nomeEQ = nome + "=";
      let cookies = document.cookie.split(';');

      for (let i = 0; i < cookies.length; i++) {
        let c = cookies[i].trim();
        if (c.indexOf(nomeEQ) == 0) {
          return c.substring(nomeEQ.length, c.length);
        }
      }
      return "";
    }

    // 🔹 Salvar personagem
    function salvarPersonagem() {
      let nome = document.getElementById("nome").value;
      let classe = document.getElementById("classe").value;

      if (nome === "" || classe === "") {
        alert("Preencha tudo!");
        return;
      }

      setCookie("nomeRPG", nome, 7);
      setCookie("classeRPG", classe, 7);

      mostrarPersonagem();
    }

    // 🔹 Mostrar personagem
    function mostrarPersonagem() {
      let nome = getCookie("nomeRPG");
      let classe = getCookie("classeRPG");

      if (nome && classe) {
        document.getElementById("resultado").innerHTML = `
          <h3>🧾 Personagem Salvo</h3>
          <p><strong>Nome:</strong> ${nome}</p>
          <p><strong>Classe:</strong> ${classe}</p>
        `;
      }
    }

    // 🔹 Apagar cookies
    function apagarCookies() {
      setCookie("nomeRPG", "", -1);
      setCookie("classeRPG", "", -1);
      document.getElementById("resultado").innerHTML = "";
    }

    // 🔹 Carregar ao abrir página
    window.onload = mostrarPersonagem;