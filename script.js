
let contadorPastas = 1;
let sessaoAtual = null;

function irParaProjetos() {
  document.getElementById('inicio').style.display = 'none';
  document.getElementById('projetos').style.display = 'flex';
  document.getElementById('projetos').style.flexDirection = 'column';
}

function irParaSessao(pastaId, nomePasta) {
  sessaoAtual = pastaId;
  document.getElementById('projetos').style.display = 'none';
  document.getElementById('sessao').style.display = 'flex';
  document.getElementById('nomeSessao').textContent = nomePasta;
  
  // Carregar dados da sessão
  carregarSessao(pastaId);
}

function voltarParaProjetos() {
  // Salvar dados da sessão antes de sair
  if (sessaoAtual) {
    salvarSessao(sessaoAtual);
  }
  
  document.getElementById('sessao').style.display = 'none';
  document.getElementById('projetos').style.display = 'flex';
  document.getElementById('projetos').style.flexDirection = 'column';
  sessaoAtual = null;
}

function carregarSessao(pastaId) {
  const dadosSessao = JSON.parse(localStorage.getItem(`sessao_${pastaId}`)) || {
    pontos: 0,
    barreiras: 0,
    notas: ''
  };
  
  document.querySelector('.valor-pontos').textContent = dadosSessao.pontos;
  document.querySelector('.valor-barreiras').textContent = dadosSessao.barreiras;
  document.querySelector('.area-notas').value = dadosSessao.notas;
}

function salvarSessao(pastaId) {
  const dadosSessao = {
    pontos: parseInt(document.querySelector('.valor-pontos').textContent),
    barreiras: parseInt(document.querySelector('.valor-barreiras').textContent),
    notas: document.querySelector('.area-notas').value
  };
  
  localStorage.setItem(`sessao_${pastaId}`, JSON.stringify(dadosSessao));
}



document.addEventListener('DOMContentLoaded', function () {
  const botaoIniciar = document.querySelector('.botaoiniciar');
  if (botaoIniciar) {
    botaoIniciar.addEventListener('click', irParaProjetos);
  }

  // Botão voltar da sessão
  const btnVoltar = document.getElementById('btnVoltar');
  if (btnVoltar) {
    btnVoltar.addEventListener('click', voltarParaProjetos);
  }

  // Controles da sessão
  function setupContadoresSessao() {
    // Pontos
    document.querySelector('.btn-menos').addEventListener('click', function() {
      const valorAtual = parseInt(document.querySelector('.valor-pontos').textContent);
      if (valorAtual > 0) {
        document.querySelector('.valor-pontos').textContent = valorAtual - 1;
        if (sessaoAtual) salvarSessao(sessaoAtual);
      }
    });

    document.querySelector('.btn-mais').addEventListener('click', function() {
      const valorAtual = parseInt(document.querySelector('.valor-pontos').textContent);
      document.querySelector('.valor-pontos').textContent = valorAtual + 1;
      if (sessaoAtual) salvarSessao(sessaoAtual);
    });

    // Barreiras
    document.querySelector('.btn-menos-barreiras').addEventListener('click', function() {
      const valorAtual = parseInt(document.querySelector('.valor-barreiras').textContent);
      if (valorAtual > 0) {
        document.querySelector('.valor-barreiras').textContent = valorAtual - 1;
        if (sessaoAtual) salvarSessao(sessaoAtual);
      }
    });

    document.querySelector('.btn-mais-barreiras').addEventListener('click', function() {
      const valorAtual = parseInt(document.querySelector('.valor-barreiras').textContent);
      document.querySelector('.valor-barreiras').textContent = valorAtual + 1;
      if (sessaoAtual) salvarSessao(sessaoAtual);
    });

    // Notas
    document.querySelector('.area-notas').addEventListener('input', function() {
      if (sessaoAtual) salvarSessao(sessaoAtual);
    });

    // Botões de reiniciar
    document.querySelector('.btn-reiniciar-pontos').addEventListener('click', function() {
      document.querySelector('.valor-pontos').textContent = '0';
      if (sessaoAtual) salvarSessao(sessaoAtual);
    });

    document.querySelector('.btn-reiniciar-barreiras').addEventListener('click', function() {
      document.querySelector('.valor-barreiras').textContent = '0';
      if (sessaoAtual) salvarSessao(sessaoAtual);
    });
  }

  setupContadoresSessao();

  // Aplicar funcionalidade de renomeação às pastas existentes
  function aplicarEventosRenomeacao(containerPasta) {
    const novaPasta = containerPasta.querySelector('.icone-pasta');
    const nomePasta = containerPasta.querySelector('.nome-pasta-fixo');
    const inputRenomear = containerPasta.querySelector('.input-renomear');
    if (!novaPasta || !nomePasta || !inputRenomear) return;

    // Evento de clique na pasta para abrir sessão
    novaPasta.addEventListener('click', function(e) {
      if (!inputRenomear.style.display || inputRenomear.style.display === 'none') {
        const pastaId = containerPasta.getAttribute('data-pasta-id');
        const nomePastaTexto = nomePasta.textContent;
        irParaSessao(pastaId, nomePastaTexto);
      }
    });

    // Implementar toque longo para renomeação
    let tempoInicio = 0;
    let timeoutId = null;

    // Eventos para mouse
    novaPasta.addEventListener('mousedown', function(e) {
      e.preventDefault();
      tempoInicio = Date.now();
      timeoutId = setTimeout(() => {
        iniciarRenomeacao();
      }, 1000);
    });

    novaPasta.addEventListener('mouseup', function() {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    });

    novaPasta.addEventListener('mouseleave', function() {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    });

    // Eventos para toque (mobile)
    novaPasta.addEventListener('touchstart', function(e) {
      e.preventDefault();
      tempoInicio = Date.now();
      timeoutId = setTimeout(() => {
        iniciarRenomeacao();
      }, 1000);
    });

    novaPasta.addEventListener('touchend', function() {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    });

    novaPasta.addEventListener('touchcancel', function() {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    });

    function iniciarRenomeacao() {
      nomePasta.style.display = 'none';
      inputRenomear.style.display = 'block';
      inputRenomear.focus();
      inputRenomear.select();
    }

    // Eventos do input de renomeação
    inputRenomear.addEventListener('blur', function() {
      finalizarRenomeacao();
    });

    inputRenomear.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        finalizarRenomeacao();
      }
    });

    function finalizarRenomeacao() {
      const novoNome = inputRenomear.value.trim();
      if (novoNome) {
        nomePasta.textContent = novoNome;
      }
      inputRenomear.style.display = 'none';
      nomePasta.style.display = 'block';
    }
  }

  // Aplicar eventos às pastas já existentes
  const pastasExistentes = document.querySelectorAll('.container-pasta');
  pastasExistentes.forEach(aplicarEventosRenomeacao);

  function adicionarPasta() {
    contadorPastas++;
    const grade = document.getElementById('gradePastas');
    const btnAdicionar = document.getElementById('btnAdicionar');

    // Criar container para pasta + nome
    const containerPasta = document.createElement('div');
    containerPasta.className = 'container-pasta';
    containerPasta.setAttribute('data-pasta-id', `pasta-${contadorPastas}`);

    // Criar imagem da pasta
    const novaPasta = document.createElement('img');
    novaPasta.src = 'img/pasta.png';
    novaPasta.className = 'icone-pasta';

    // Criar texto do nome da pasta
    const nomePasta = document.createElement('div');
    nomePasta.className = 'nome-pasta-fixo';
    nomePasta.textContent = 'Nova Pasta';

    // Criar input para renomeação (inicialmente oculto)
    const inputRenomear = document.createElement('input');
    inputRenomear.className = 'input-renomear';
    inputRenomear.type = 'text';
    inputRenomear.value = 'Nova Pasta';
    inputRenomear.style.display = 'none';

    // Adicionar elementos ao container
    containerPasta.appendChild(novaPasta);
    containerPasta.appendChild(nomePasta);
    containerPasta.appendChild(inputRenomear);

    // Inserir antes do botão de adicionar
    grade.insertBefore(containerPasta, btnAdicionar);

    // Aplicar eventos de renomeação à nova pasta
    aplicarEventosRenomeacao(containerPasta);

    // Verificar limite de pastas
    const totalPastas = grade.getElementsByClassName('container-pasta').length;
    if (totalPastas >= 15) {
      btnAdicionar.style.display = 'none';
    }
  }

  const btnAdicionar = document.getElementById('btnAdicionar');
  if (btnAdicionar) {
    btnAdicionar.addEventListener('click', adicionarPasta);
  }
});
