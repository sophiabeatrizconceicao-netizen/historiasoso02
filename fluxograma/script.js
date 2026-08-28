function escolha(opcao) {
  var texto = document.getElementById("texto");
  var botoes = document.getElementById("botoes");

  if (opcao === 1) {
    texto.innerHTML = "Na floresta, você encontra uma bifurcação antiga. Qual caminho seguir?";
    botoes.innerHTML = 
      '<button onclick="passoDois(1)">Caminho das Árvores Altas</button>' +
      '<button onclick="passoDois(2)">Caminho das Pedras Azuis</button>';
  } else if (opcao === 2) {
    texto.innerHTML = "Na borda, você avista uma construção e um rio. Para onde vai?";
    botoes.innerHTML = 
      '<button onclick="passoDois(3)">Ir até a torre antiga</button>' +
      '<button onclick="passoDois(4)">Seguir a margem do rio</button>';
  }
}

function passoDois(decisao) {
  var texto = document.getElementById("texto");
  var botoes = document.getElementById("botoes");

  if (decisao === 1) {
    texto.innerHTML = "As árvores cobrem a luz. Você ouve um barulho e vê uma luz distante.";
    botoes.innerHTML = 
      '<button onclick="final(1)">Investigar o barulho</button>' +
      '<button onclick="final(2)">Correr em direção à luz</button>';
  } else if (decisao === 2) {
    texto.innerHTML = "As pedras brilham levemente. Você encontra uma caverna e uma ponte.";
    botoes.innerHTML = 
      '<button onclick="final(3)">Entrar na caverna brilhante</button>' +
      '<button onclick="final(4)">Atravessar a ponte</button>';
  } else if (decisao === 3) {
    texto.innerHTML = "A torre parece abandonada. Há uma porta trancada e uma escada externa.";
    botoes.innerHTML = 
      '<button onclick="final(5)">Tentar arrombar a porta</button>' +
      '<button onclick="final(6)">Subir pela escada</button>';
  } else if (decisao === 4) {
    texto.innerHTML = "O rio é calmo. Você encontra um barco velho e uma trilha na areia.";
    botoes.innerHTML = 
      '<button onclick="final(7)">Entrar no barco</button>' +
      '<button onclick="final(8)">Seguir a trilha na areia</button>';
  }
}

function final(numero) {
  var texto = document.getElementById("texto");
  var botoes = document.getElementById("botoes");

  if (numero === 1) {
    texto.innerHTML = "FINAL 1: Você encontrou um acampamento de exploradores amigáveis!";
  } else if (numero === 2) {
    texto.innerHTML = "FINAL 2: Você saiu da floresta e encontrou uma bela cidade.";
  } else if (numero === 3) {
    texto.innerHTML = "FINAL 3: A caverna tinha um baú repleto de moedas antigas.";
  } else if (numero === 4) {
    texto.innerHTML = "FINAL 4: A ponte levou você a um santuário esquecido.";
  } else if (numero === 5) {
    texto.innerHTML = "FINAL 5: A porta se abriu para um laboratório cheio de relíquias.";
  } else if (numero === 6) {
    texto.innerHTML = "FINAL 6: Do topo da torre, você encontrou um mapa completo da região.";
  } else if (numero === 7) {
    texto.innerHTML = "FINAL 7: O barco o levou com segurança até uma ilha pacífica.";
  } else if (numero === 8) {
    texto.innerHTML = "FINAL 8: A trilha levou a uma cabana aconchegante onde você descansou.";
  }

  botoes.innerHTML = '<button onclick="location.reload()">Recomeçar História</button>';
}