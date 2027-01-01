// Onde ficam o runtime e os modelos de IA que rodam no aparelho.
// Tudo fixado por versão/commit: o que foi testado é o que o usuário recebe.
// Para hospedar por conta própria, troque as URLs por caminhos locais.
const HF = 'https://huggingface.co';

export const WASM = {
  url: 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/ort-wasm-simd-threaded.wasm',
  bytes: 14848852,
};

export const MODELOS = {
  // Depth Anything V2 Small (Apache-2.0): profundidade da cena, usada na luz e na animação.
  // q4f16 é menor que a uint8 e cerca de 10x menos ruidosa: a uint8 cria textura falsa na pele.
  profundidade: {
    url: `${HF}/onnx-community/depth-anything-v2-small/resolve/4472b7362082ad9968fee890ca0f1e5aca36b93d/onnx/model_q4f16.onnx`,
    bytes: 19126267,
  },
  // MODNet (Apache-2.0): recorte de pessoas com fios de cabelo.
  // Usa fp16 de propósito: a versão uint8 (6 MB) deixa buracos no meio do sujeito.
  recorte: {
    url: `${HF}/Xenova/modnet/resolve/fa2fa546052fba4c08921230a26cc69a333fca12/onnx/model_fp16.onnx`,
    bytes: 12984781,
  },
  // MI-GAN (MIT): preenche o que foi apagado.
  apagar: {
    url: `${HF}/andraniksargsyan/migan/resolve/1538c135034b8cfe7a8472f34d09c8a5a45b17a7/migan_pipeline_v2.onnx`,
    bytes: 28079181,
  },
  // LaMa (Apache-2.0): preenchimento caprichado. Muito melhor em cenas cheias, mas grande e lento.
  capricho: {
    url: `${HF}/AUXOUT-TEAM/agit-lama-inpainting/resolve/5646fb0bbd8887fac005e0bd3be7047f2211f74b/lama_fp16w.onnx`,
    bytes: 102527873,
  },
  // SlimSAM (Apache-2.0): um toque seleciona o objeto inteiro. 'visao' roda uma vez por foto; 'toque', a cada toque.
  visao: {
    url: `${HF}/Xenova/slimsam-77-uniform/resolve/5850ab45f587c112167512ffef949107115e26a0/onnx/vision_encoder_quantized.onnx`,
    bytes: 8882165,
  },
  toque: {
    url: `${HF}/Xenova/slimsam-77-uniform/resolve/5850ab45f587c112167512ffef949107115e26a0/onnx/prompt_encoder_mask_decoder_quantized.onnx`,
    bytes: 4903810,
  },
};

export const GEMINI = {
  url: 'https://generativelanguage.googleapis.com/v1beta/interactions',
  modelo: 'gemini-nano-banana-3',
  // Preço de tabela por imagem 2K em jan/2027; só informativo na tela.
  precoAprox: 'cerca de US$ 0,05 por imagem',
};

// Falso quando o ambiente bloqueia chamadas a outros servidores (ex.: prévia no Claude).
export const PERMITE_REDE_EXTERNA = true;

// Lado maior máximo da imagem de trabalho. 4096 cobre fotos de 12 MP sem perda.
export const LADO_MAX = 4096;
