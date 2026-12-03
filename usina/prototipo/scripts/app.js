(function () {
  var app = document.getElementById('app');
  var menu = document.getElementById('menu');
  var btn = document.getElementById('menu-btn');
  var scrim = document.getElementById('scrim');
  var secoes = {};
  Array.prototype.forEach.call(document.querySelectorAll('section.scr'), function (s) {
    secoes[s.id.slice(4)] = s;
  });
  var atual = null;
  var celular = window.matchMedia('(max-width: 900px)');

  function ajustarMenu() {
    var aberto = app.classList.contains('menu-open');
    if (celular.matches) {
      menu.inert = !aberto;
      scrim.hidden = !aberto;
    } else {
      menu.inert = false;
      scrim.hidden = true;
      app.classList.remove('menu-open');
    }
    btn.setAttribute('aria-expanded', aberto && celular.matches ? 'true' : 'false');
  }
  function abrirMenu() {
    app.classList.add('menu-open');
    ajustarMenu();
    var on = menu.querySelector('.nav.on') || menu.querySelector('.nav');
    if (on) on.focus();
  }
  function fecharMenu(devolverFoco) {
    if (!app.classList.contains('menu-open')) return;
    app.classList.remove('menu-open');
    ajustarMenu();
    if (devolverFoco) btn.focus();
  }
  btn.addEventListener('click', function () {
    app.classList.contains('menu-open') ? fecharMenu(true) : abrirMenu();
  });
  scrim.addEventListener('click', function () { fecharMenu(true); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fecharMenu(true);
  });
  if (celular.addEventListener) celular.addEventListener('change', ajustarMenu);
  else celular.addListener(ajustarMenu);

  function mostrar(nome, rolar) {
    if (!secoes[nome]) nome = 'Main';
    var s = secoes[nome];
    if (atual && atual !== s) atual.hidden = true;
    s.hidden = false;
    atual = s;
    var cheia = s.hasAttribute('data-full');
    app.hidden = cheia;
    document.body.classList.toggle('modo-cheio', cheia);
    var ativo = s.getAttribute('data-ativo');
    Array.prototype.forEach.call(menu.querySelectorAll('.nav[data-nav]'), function (a) {
      var on = a.getAttribute('data-nav') === ativo;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = 'Usina · ' + s.getAttribute('data-title');
    // na linha das estações e na lista de temas, deixa o item ativo à vista
    Array.prototype.forEach.call(s.querySelectorAll('.line .st.on, .temas .tema.on, .tabs .tab.on'), function (el) {
      var box = el.parentNode;
      if (box.scrollWidth > box.clientWidth) box.scrollLeft = Math.max(0, box.scrollLeft + el.getBoundingClientRect().left - box.getBoundingClientRect().left - 16);
    });
    fecharMenu(false);
    if (rolar !== false) window.scrollTo(0, 0);
  }

  function rota() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (secoes[h] || !h) { mostrar(h || 'Main'); return; }
    var alvo = document.getElementById(h);
    if (alvo) {
      var dono = alvo.closest('section.scr');
      if (dono) mostrar(dono.id.slice(4), false);
      alvo.scrollIntoView({ block: 'start' });
      return;
    }
    mostrar('Main');
  }
  window.addEventListener('hashchange', rota);

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (a) {
      var h = a.getAttribute('href').slice(1);
      if (secoes[h]) {
        if (h === (atual && atual.id.slice(4)) && location.hash === '#' + h) {
          e.preventDefault();
          mostrar(h);
        }
        return;
      }
      var alvo = h && document.getElementById(h);
      if (alvo) {
        e.preventDefault();
        alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    // Botões de escolha (role="radio"): marcam o escolhido e mostram o painel dele.
    var rb = e.target.closest ? e.target.closest('[role="radiogroup"] button[role="radio"]') : null;
    if (rb) {
      var grupo = rb.closest('[role="radiogroup"]');
      Array.prototype.forEach.call(grupo.querySelectorAll('button[role="radio"]'), function (x) {
        var on = x === rb;
        x.classList.toggle('on', on);
        x.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      atualizarPaineis(rb.closest('section.scr'));
      return;
    }
    // Controles de exemplo: só mudam a seleção visível.
    var b = e.target.closest ? e.target.closest('.segctl button, .vers button') : null;
    if (b) {
      Array.prototype.forEach.call(b.parentNode.children, function (x) {
        x.classList.toggle('on', x === b);
      });
    }
  });

  document.addEventListener('change', function (e) {
    var r = e.target;
    if (r.type !== 'radio' || !r.name) return;
    var grupo = document.querySelectorAll('input[type="radio"][name="' + r.name + '"]');
    Array.prototype.forEach.call(grupo, function (x) {
      var l = x.closest('label');
      if (l && l.classList) l.classList.toggle('on', x.checked);
    });
    atualizarPaineis(r.closest('section.scr'));
  });

  // Um escolhido com aria-controls mostra o painel dele; data-quando lista
  // os painéis em que um item aparece.
  function escolhido(x) {
    return x.type === 'radio' ? x.checked : x.getAttribute('aria-checked') === 'true';
  }
  function atualizarPaineis(sec) {
    if (!sec) return;
    var ligados = {};
    Array.prototype.forEach.call(sec.querySelectorAll('[aria-controls]'), function (x) {
      if (x.getAttribute('role') !== 'radio' && x.type !== 'radio') return;
      var id = x.getAttribute('aria-controls');
      var on = escolhido(x);
      ligados[id] = on;
      var alvo = document.getElementById(id);
      if (alvo) alvo.hidden = !on;
    });
    Array.prototype.forEach.call(sec.querySelectorAll('[data-quando]'), function (el) {
      el.hidden = !el.getAttribute('data-quando').split(/\s+/).some(function (id) { return ligados[id]; });
    });
  }

  ajustarMenu();
  rota();
})();
