import { badRequest } from './errors.js'

// Foto de produto enviada pelo front como data URL ("data:image/jpeg;base64,...").
// O front já reduz a imagem (até 800 px, JPEG); aqui só conferimos tipo e tamanho.
export const IMAGEM_MAX_BYTES = 500 * 1024
const TIPOS = ['image/jpeg', 'image/png', 'image/webp']

// assinatura dos primeiros bytes de cada formato: impede mandar outro arquivo com o tipo trocado
const ASSINATURAS = {
  'image/jpeg': (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  'image/png': (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47,
  'image/webp': (b) => b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP',
}

export function lerImagem(dataUrl) {
  const m = /^data:(image\/[a-z]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(String(dataUrl ?? ''))
  if (!m || !TIPOS.includes(m[1])) throw badRequest('Envie a foto em JPG, PNG ou WebP.', [{ campo: 'imagem', mensagem: 'Formato de imagem não aceito.' }])
  const dados = Buffer.from(m[2], 'base64')
  if (dados.length > IMAGEM_MAX_BYTES) throw badRequest('A foto deve ter no máximo 500 KB.', [{ campo: 'imagem', mensagem: 'Foto grande demais.' }])
  if (dados.length < 12 || !ASSINATURAS[m[1]](dados)) throw badRequest('O arquivo enviado não é uma imagem válida.', [{ campo: 'imagem', mensagem: 'Imagem inválida.' }])
  return { imagem: dados, imagemTipo: m[1] }
}

// URL guardada em Produto.foto; o ?v= muda a cada envio para o navegador não mostrar a foto antiga do cache
export const urlImagem = (id) => `/api/produtos/${id}/imagem?v=${Date.now().toString(36)}`
