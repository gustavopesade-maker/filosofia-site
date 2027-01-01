// Câmera com look ao vivo. A foto entra no editor sem o look gravado: dá para trocar depois.
import { $, el, aviso } from './ui.js';
import { tela, ctx } from './imagem.js';
import { LOOKS, receitaPadrao } from './looks.js';

const BRILHOS = [['#111111', 'desligada'], ['#fff6ea', 'branca'], ['#ff9fc4', 'rosa'], ['#ff4a35', 'vermelha'], ['#9b7bff', 'lilás'], ['#4fb4ff', 'azul'], ['#ffb04a', 'âmbar']];
export function abreCamera(render) {
  const d = $('cam'), v = $('cam-video'), vista = $('cam-vista'), r = receitaPadrao(); r.look = 'digicam'; r.forca = 85;
  let fluxo = null, lado = 'user', vivo = true, pedido = 0;
  const para = () => { fluxo?.getTracks().forEach((t) => t.stop()); fluxo = null; };
  return new Promise((ok) => {
    const fecha = (foto = null) => { vivo = false; cancelAnimationFrame(pedido); para(); render.esquece(v); v.srcObject = null; d.onclose = null; if (d.open) d.close(); ok(foto && { foto, look: r.look }); };
    async function liga() {
      para();
      try { fluxo = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: lado, width: { ideal: 2560 }, height: { ideal: 1920 } } }); }
      catch (e) { fecha(); aviso(e.name === 'NotFoundError' ? 'Nenhuma câmera encontrada.' : 'A câmera não está disponível aqui. Use "Abrir foto": no celular ela também oferece tirar uma foto.', 5500); return; }
      if (!vivo) return para();
      v.srcObject = fluxo; await v.play().catch(() => {});
    }
    const quadro = () => {
      if (!vivo) return; pedido = requestAnimationFrame(quadro); if (v.readyState < 2 || !v.videoWidth) return;
      const k = Math.min(1, 960 / Math.max(v.videoWidth, v.videoHeight)), W = Math.round(v.videoWidth * k), H = Math.round(v.videoHeight * k); r.geo.flip = lado === 'user';
      const g = render.desenha({ base: v, w: v.videoWidth, h: v.videoHeight, r, W, H, viva: true, semente: performance.now() % 97 });
      if (vista.width !== W || vista.height !== H) { vista.width = W; vista.height = H; } ctx(vista).drawImage(g, 0, 0);
    };
    $('cam-looks').replaceChildren(...LOOKS.map((l) => el('button', { class: 'ficha', 'aria-pressed': String(l.id === r.look), onclick: (e) => { r.look = l.id; for (const b of $('cam-looks').children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); } }, l.nome)));
    d.style.setProperty('--brilho', '#111'); $('cam-brilho').replaceChildren(...BRILHOS.map(([c, n], i) => el('button', { class: 'cor', style: `background:${c}`, 'aria-label': `Luz da tela ${n}`, 'aria-pressed': String(!i), onclick: (e) => { d.style.setProperty('--brilho', c); for (const b of $('cam-brilho').children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); } })));
    $('cam-fechar').onclick = () => fecha(); d.onclose = () => fecha(); $('cam-virar').onclick = () => { lado = lado === 'user' ? 'environment' : 'user'; liga(); };
    $('disparo').onclick = () => { if (!v.videoWidth) return; const c = tela(v.videoWidth, v.videoHeight), x = ctx(c); if (lado === 'user') { x.translate(c.width, 0); x.scale(-1, 1); } x.drawImage(v, 0, 0); fecha(c); };
    d.showModal(); liga(); quadro();
  });
}
