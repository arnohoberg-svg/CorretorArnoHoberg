/* Arno Hoberg | comportamento do site
   Menu, cabeçalho, filtro por localização, WhatsApp, formulário e animações. */
(function () {
  'use strict';

  var WA = 'https://wa.me/5548988387867?text=';
  var root = document.documentElement;
  var each = function (lista, fn) { Array.prototype.forEach.call(lista, fn); };

  // Botões "Quero conhecer": mensagem pronta citando o empreendimento
  each(document.querySelectorAll('[data-empreendimento]'), function (el) {
    var msg = 'Olá, Arno! Vim pelo seu site e gostaria de conhecer o ' +
      el.getAttribute('data-empreendimento') + ', no ' + el.getAttribute('data-bairro') + '.';
    el.href = WA + encodeURIComponent(msg);
  });

  // Cabeçalho ganha linha ao rolar
  var topo = document.querySelector('.topo');
  var agendado = false;
  function atualizarTopo() {
    agendado = false;
    if (topo) topo.classList.toggle('rolou', window.scrollY > 24);
  }
  window.addEventListener('scroll', function () {
    if (!agendado) { agendado = true; window.requestAnimationFrame(atualizarTopo); }
  }, { passive: true });
  atualizarTopo();

  // Menu do celular
  var botao = document.querySelector('.menu-botao');
  var menu = document.getElementById('menu');
  function fecharMenu(focar) {
    root.classList.remove('menu-aberto');
    if (botao) botao.setAttribute('aria-expanded', 'false');
    if (focar && botao) botao.focus();
  }
  if (botao && menu) {
    botao.addEventListener('click', function () {
      var abrir = botao.getAttribute('aria-expanded') !== 'true';
      botao.setAttribute('aria-expanded', String(abrir));
      root.classList.toggle('menu-aberto', abrir);
      if (abrir) { var a = menu.querySelector('a'); if (a) a.focus(); }
    });
    each(menu.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () { fecharMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('menu-aberto')) fecharMenu(true);
    });
    window.matchMedia('(min-width: 1080px)').addEventListener('change', function (mq) {
      if (mq.matches) fecharMenu(false);
    });
  }

  // Carrossel de empreendimentos: setas e filtro por localização
  var trilho = document.getElementById('trilho');
  var setas = document.querySelectorAll('[data-seta]');
  function atualizarSetas() {
    if (!trilho) return;
    var fim = trilho.scrollWidth - trilho.clientWidth - 2;
    each(setas, function (s) {
      s.disabled = s.getAttribute('data-seta') === '-1' ? trilho.scrollLeft <= 2 : trilho.scrollLeft >= fim;
    });
  }
  if (trilho) {
    each(setas, function (s) {
      s.addEventListener('click', function () {
        var item = trilho.querySelector('li:not([hidden])');
        var passo = item ? item.getBoundingClientRect().width + 24 : trilho.clientWidth;
        trilho.scrollBy({ left: passo * Number(s.getAttribute('data-seta')), behavior: 'smooth' });
      });
    });
    trilho.addEventListener('scroll', function () { window.requestAnimationFrame(atualizarSetas); }, { passive: true });
    window.addEventListener('resize', atualizarSetas);
    atualizarSetas();

    var botoesFiltro = document.querySelectorAll('.filtro button');
    each(botoesFiltro, function (b) {
      b.addEventListener('click', function () {
        var alvo = b.getAttribute('data-filtro');
        each(botoesFiltro, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        each(trilho.querySelectorAll('li'), function (li) {
          li.hidden = !(alvo === 'todos' || li.getAttribute('data-bairro') === alvo);
        });
        trilho.scrollLeft = 0;
        atualizarSetas();
      });
    });
  }

  // Animação ao rolar
  var revelar = document.querySelectorAll('.revela');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      each(entradas, function (en) {
        if (en.isIntersecting) { en.target.classList.add('visivel'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    each(revelar, function (el) { io.observe(el); });
  } else {
    each(revelar, function (el) { el.classList.add('visivel'); });
  }

  // Formulários (topo e contato): validam e abrem o WhatsApp com os dados preenchidos
  var valor = function (campo) { return campo ? campo.value.trim() : ''; };

  function marcar(campo, mensagem) {
    var erro = document.getElementById(campo.getAttribute('aria-describedby'));
    campo.setAttribute('aria-invalid', mensagem ? 'true' : 'false');
    if (erro) erro.textContent = mensagem || '';
    return !mensagem;
  }

  each(document.querySelectorAll('.form-wa'), function (form) {
    var f = form.elements;

    // Máscara simples: (48) 98838-7867
    f.whatsapp.addEventListener('input', function () {
      var d = f.whatsapp.value.replace(/\D/g, '').slice(0, 11);
      var v = d;
      if (d.length > 2) v = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      if (d.length > 7) v = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(d.length - 4);
      f.whatsapp.value = v;
    });

    function validar() {
      var ok = true;
      var primeiro = null;
      var checar = function (campo, msg) {
        if (!campo) return;
        var valido = marcar(campo, msg);
        if (!valido && !primeiro) primeiro = campo;
        ok = ok && valido;
      };
      checar(f.nome, valor(f.nome).length < 2 ? 'Informe seu nome.' : '');
      var digitos = f.whatsapp.value.replace(/\D/g, '');
      checar(f.whatsapp, (digitos.length < 10 || digitos.length > 11) ? 'Informe um WhatsApp com DDD, por exemplo (48) 99999-9999.' : '');
      var email = valor(f.email);
      checar(f.email, (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) ? 'Confira o e-mail informado.' : '');
      checar(f.consentimento, !f.consentimento.checked ? 'Para continuar, aceite o uso dos dados para este contato.' : '');
      if (primeiro) primeiro.focus();
      return ok;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validar()) return;
      var linhas = [
        'Olá, Arno! Vim pelo seu site e gostaria de conhecer os empreendimentos em antecipação.',
        '',
        'Nome: ' + valor(f.nome),
        'WhatsApp: ' + valor(f.whatsapp)
      ];
      if (valor(f.email)) linhas.push('E-mail: ' + valor(f.email));
      if (valor(f.empreendimento)) linhas.push('Empreendimento de interesse: ' + valor(f.empreendimento));
      if (valor(f.mensagem)) linhas.push('Mensagem: ' + valor(f.mensagem));
      window.open(WA + encodeURIComponent(linhas.join('\n')), '_blank', 'noopener');
    });

    each(form.querySelectorAll('input, textarea'), function (campo) {
      campo.addEventListener('change', function () {
        if (campo.getAttribute('aria-invalid') === 'true') validar();
      });
    });
  });
})();
