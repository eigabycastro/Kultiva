import { Router } from 'express'
import { z } from 'zod'
import { forbidden, notFound } from '../lib/errors.js'
import { lerImagem, urlImagem } from '../lib/imagem.js'
import { prisma } from '../lib/prisma.js'
import { idParam, texto } from '../lib/schemas.js'
import { validar } from '../middleware/validate.js'

// Catálogo de produtos (alface, tomate...) usado nos formulários de oferta e de Procura-se.
// Produtor e varejista podem cadastrar um produto que ainda não existe (ex.: pimentão).
const r = Router()

const CATEGORIAS = ['Hortaliças', 'Legumes', 'Frutas', 'Grãos', 'Ovos e laticínios', 'Outros']
const UNIDADES = ['kg', 'maço', 'caixa', 'unidade', 'dúzia']
// fotos que o front tem; produto sem foto aparece com ilustração genérica
const FOTOS = ['alface', 'tomate', 'morango', 'couve', 'cenoura', 'banana']
const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

r.get('/', async (_req, res) => {
  res.json(await prisma.produto.findMany({ orderBy: [{ categoria: 'asc' }, { nome: 'asc' }] }))
})

const produtoSchema = z.object({
  nome: texto('o nome do produto', { min: 2, max: 60 }),
  categoria: z.enum(CATEGORIAS, { errorMap: () => ({ message: `Categoria deve ser: ${CATEGORIAS.join(', ')}.` }) }),
  unidadePadrao: z.enum(UNIDADES, { errorMap: () => ({ message: `Unidade deve ser: ${UNIDADES.join(', ')}.` }) }),
  imagem: z.string().optional(), // data URL; conferida em lerImagem
})

// Produto ainda sem foto de verdade: aparece com a ilustração genérica
const semFoto = (p) => p.foto === 'outro'
// quem pode trocar a foto: quem cadastrou o produto, o admin, ou qualquer um se o produto ainda não tem foto
const podeTrocarFoto = (p, u) => u.perfil === 'ADMIN' || p.criadoPorId === u.id || semFoto(p)

async function salvarImagem(id, dataUrl) {
  return prisma.produto.update({ where: { id }, data: { ...lerImagem(dataUrl), foto: urlImagem(id) } })
}

r.post('/', validar(produtoSchema), async (req, res) => {
  // nome padronizado: "pimentão vermelho" → "Pimentão vermelho"
  const nome = req.body.nome.replace(/\s+/g, ' ').replace(/^./, (c) => c.toUpperCase())
  const { imagem } = req.body
  if (imagem) lerImagem(imagem) // valida antes de gravar qualquer coisa
  const existente = await prisma.produto.findFirst({ where: { nome: { equals: nome, mode: 'insensitive' } } })
  if (existente) {
    // já existe: reaproveita em vez de duplicar (e aproveita a foto se ele ainda não tinha)
    return res.json(imagem && semFoto(existente) ? await salvarImagem(existente.id, imagem) : existente)
  }

  const foto = FOTOS.find((f) => semAcento(nome).includes(f)) ?? 'outro'
  let produto = await prisma.produto.create({
    data: { nome, categoria: req.body.categoria, unidadePadrao: req.body.unidadePadrao, foto, criadoPorId: req.usuario.id },
  })
  if (imagem) produto = await salvarImagem(produto.id, imagem)
  res.status(201).json(produto)
})

// Envia ou troca a foto de um produto que já está no catálogo
r.put('/:id/imagem', validar(idParam, 'params'), validar(z.object({ imagem: z.string({ required_error: 'Envie a foto.' }) })), async (req, res) => {
  const produto = await prisma.produto.findUnique({ where: { id: req.params.id } })
  if (!produto) throw notFound('Produto não encontrado.')
  if (!podeTrocarFoto(produto, req.usuario)) throw forbidden('Só quem cadastrou este produto pode trocar a foto.')
  res.json(await salvarImagem(produto.id, req.body.imagem))
})

// Rota pública (fora do login): o <img> do navegador não manda o token JWT
export const imagemRouter = Router()
imagemRouter.get('/:id/imagem', validar(idParam, 'params'), async (req, res) => {
  const p = await prisma.produto.findUnique({ where: { id: req.params.id }, select: { imagem: true, imagemTipo: true } })
  if (!p?.imagem) throw notFound('Este produto não tem foto.')
  res.set({
    'Content-Type': p.imagemTipo,
    'Cache-Control': 'public, max-age=31536000, immutable', // a URL muda (?v=) quando a foto muda
    'Cross-Origin-Resource-Policy': 'cross-origin', // front e API ficam em domínios diferentes na Vercel
  })
  res.send(Buffer.from(p.imagem))
})

export default r
