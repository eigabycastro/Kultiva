import { useId, useState } from 'react'
import { ImagePlus, Package, Plus, Tag, Trash2 } from 'lucide-react'
import { Button, Field } from './ui'
import { api } from '../api/client'
import './produto-select.css'

export const NOVO = 'novo'
export const CATEGORIAS = ['Hortaliças', 'Legumes', 'Frutas', 'Grãos', 'Ovos e laticínios', 'Outros']

// Lado maior da foto depois de reduzida e limite aceito pela API (500 KB)
const LADO_MAX = 800
const BYTES_MAX = 480 * 1024

/* Reduz a foto no navegador antes de enviar (foto de celular tem 3–10 MB):
   redimensiona para no máximo 800 px e converte para JPEG. Devolve uma data URL. */
export async function comprimirImagem(arquivo) {
  if (!arquivo.type.startsWith('image/')) throw new Error('Escolha um arquivo de imagem (JPG, PNG ou WebP).')
  let img
  try {
    img = await createImageBitmap(arquivo, { imageOrientation: 'from-image' }) // respeita a rotação da foto do celular
  } catch {
    throw new Error('Não foi possível abrir esta imagem. Tente uma foto em JPG ou PNG.')
  }
  const escala = Math.min(1, LADO_MAX / Math.max(img.width, img.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(img.width * escala)
  canvas.height = Math.round(img.height * escala)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff' // PNG com fundo transparente vira fundo branco no JPEG
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  img.close?.()
  for (const qualidade of [0.82, 0.7, 0.55]) {
    const url = canvas.toDataURL('image/jpeg', qualidade)
    if ((url.length - url.indexOf(',') - 1) * 0.75 <= BYTES_MAX) return url
  }
  throw new Error('A foto ficou grande demais. Tente outra imagem.')
}

/* Escolher, ver e remover a foto do produto (antes de salvar) */
function FotoProduto({ value, onChange, error, hint }) {
  const id = useId()
  const [erro, setErro] = useState('')
  const [lendo, setLendo] = useState(false)
  const escolher = async (e) => {
    const arquivo = e.target.files?.[0]
    e.target.value = '' // permite escolher o mesmo arquivo de novo
    if (!arquivo) return
    setErro('')
    setLendo(true)
    try {
      onChange(await comprimirImagem(arquivo))
    } catch (err) {
      setErro(err.message)
    } finally {
      setLendo(false)
    }
  }
  const mensagem = erro || error
  return (
    <div className="field foto-produto">
      <span className="field__label">Foto do produto</span>
      <div className="foto-produto__linha">
        <div className="foto-produto__previa">
          {value ? <img src={value} alt="Prévia da foto escolhida" /> : <ImagePlus size={28} strokeWidth={1.5} aria-hidden />}
        </div>
        <div className="foto-produto__acoes">
          <input id={id} type="file" accept="image/jpeg,image/png,image/webp" className="foto-produto__input" onChange={escolher} disabled={lendo} />
          <Button as="label" htmlFor={id} variant="secondary" size="s" icon={ImagePlus} aria-disabled={lendo || undefined}>
            {lendo ? 'Preparando…' : value ? 'Trocar foto' : 'Escolher foto'}
          </Button>
          {value && (
            <Button variant="ghost" size="s" icon={Trash2} onClick={() => onChange(null)}>
              Remover
            </Button>
          )}
        </div>
      </div>
      {mensagem ? (
        <span className="field__error" role="alert">
          {mensagem}
        </span>
      ) : (
        <span className="field__hint">{hint}</span>
      )}
    </div>
  )
}

/* Select do catálogo de produtos + opção "Outro produto" para cadastrar um que ainda não existe.
   `novo` = { nome, categoria, imagem }: nome e categoria só valem quando value === NOVO;
   imagem (data URL) vale para o produto novo ou para um produto do catálogo que ainda não tem foto. */
export default function ProdutoSelect({ produtos = [], value, onChange, novo, onNovoChange, errors = {}, label = 'Produto *', className }) {
  const grupos = CATEGORIAS.map((cat) => [cat, produtos.filter((p) => p.categoria === cat)]).filter(([, l]) => l.length)
  const escolhido = produtos.find((p) => String(p.id) === String(value))
  const pedeFoto = value === NOVO || escolhido?.foto === 'outro'
  const trocar = (v) => {
    if (novo.imagem) onNovoChange({ ...novo, imagem: null }) // a foto escolhida era para o produto anterior
    onChange(v)
  }
  return (
    <>
      <Field label={label} icon={Package} error={errors.produtoId} className={className}>
        <select className="field__input" name="produtoId" value={value} onChange={(e) => trocar(e.target.value)} aria-invalid={errors.produtoId ? true : undefined}>
          <option value="">Escolha…</option>
          {grupos.map(([cat, items]) => (
            <optgroup key={cat} label={cat}>
              {items.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nome}
                </option>
              ))}
            </optgroup>
          ))}
          <option value={NOVO}>＋ Outro produto (não está na lista)</option>
        </select>
      </Field>
      {pedeFoto && (
        <div className="grid-2 novo-produto">
          {value === NOVO && (
            <>
              <Field
                label="Nome do novo produto *"
                icon={Plus}
                name="novoNome"
                placeholder="Pimentão vermelho"
                value={novo.nome}
                onChange={(e) => onNovoChange({ ...novo, nome: e.target.value })}
                error={errors.novoNome}
                hint="Vai para o catálogo e outros produtores também poderão usar"
              />
              <Field label="Categoria *" icon={Tag}>
                <select className="field__input" value={novo.categoria} onChange={(e) => onNovoChange({ ...novo, categoria: e.target.value })}>
                  {CATEGORIAS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
            </>
          )}
          <FotoProduto
            value={novo.imagem}
            onChange={(imagem) => onNovoChange({ ...novo, imagem })}
            error={errors.imagem}
            hint={value === NOVO ? 'Opcional · JPG, PNG ou WebP. Sem foto, aparece uma ilustração.' : 'Este produto ainda não tem foto no catálogo. Quer enviar uma? (opcional)'}
          />
        </div>
      )}
    </>
  )
}

// Devolve o id do produto escolhido; se for "Outro produto", cadastra antes no catálogo (com a foto, se houver).
// Produto do catálogo sem foto + foto escolhida: envia a foto para ele.
export async function garantirProduto(value, novo, unidade) {
  if (value !== NOVO) {
    if (novo.imagem) await api(`/produtos/${value}/imagem`, { method: 'PUT', body: { imagem: novo.imagem } })
    return Number(value)
  }
  const body = { nome: novo.nome, categoria: novo.categoria, unidadePadrao: unidade, ...(novo.imagem && { imagem: novo.imagem }) }
  const p = await api('/produtos', { method: 'POST', body })
  return p.id
}
