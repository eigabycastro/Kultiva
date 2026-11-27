import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Minus, TrendingUp } from 'lucide-react'
import './cotacoes-banner.css'

/* Faixa de cotações agrícolas com os indicadores do CEPEA/ESALQ-USP.
   O CEPEA não tem API JSON pública: o que ele oferece é um script (widgetproduto.js.php) que
   escreve uma tabela com document.write. O script roda num <iframe srcdoc> escondido; como o
   srcdoc tem a mesma origem da página, lemos a tabela pronta e desenhamos as cotações com o
   visual do Kultiva. Se a leitura falhar (o CEPEA mudou a tabela), mostramos o widget original.

   IDs dos indicadores: escolha em https://www.cepea.org.br/br/widget.aspx
   (nome do produto, data e valor vêm do próprio CEPEA). */
const INDICADORES = [23, 54, 77, 2]
const SEGUNDOS_POR_ITEM = 7 // velocidade da faixa

const WIDGET = 'https://www.cepea.org.br/br/widgetproduto.js.php'

function srcdoc() {
  const q = new URLSearchParams({ fonte: 'arial', tamanho: '10', largura: '100%', corfundo: 'ffffff', cortexto: '1c2421', corlinha: 'f4f5f2' })
  for (const id of INDICADORES) q.append('id_indicador[]', String(id))
  return `<!doctype html><html><head><meta charset="utf-8"><base target="_blank">
<style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}table{width:100%!important}</style>
</head><body><script src="${WIDGET}?${q}"></script></body></html>`
}

// "CafÃ©" → "Café" (caso o script venha em ISO-8859-1 e seja lido como UTF-8)
function consertarAcentos(s) {
  if (!/Ã|Â/.test(s)) return s
  try {
    return decodeURIComponent(escape(s))
  } catch {
    return s
  }
}

const RE_DATA = /\b\d{2}\/\d{2}(\/\d{2,4})?\b/
const RE_VAR = /^[+-]?\s*\d+(,\d+)?\s*%$/
const RE_VALOR = /^(R\$|US\$)?\s*\d{1,3}(\.\d{3})*,\d{2,4}$/

/* Procura, em cada linha da tabela do widget, as células de nome, data, valor e variação.
   Não depende da ordem das colunas: reconhece cada uma pelo formato do texto. */
function lerCotacoes(doc) {
  const linhas = [...doc.querySelectorAll('tr')]
  const cotacoes = []
  for (const tr of linhas) {
    const celulas = [...tr.querySelectorAll('td')].map((td) => consertarAcentos(td.textContent.replace(/\s+/g, ' ').trim())).filter(Boolean)
    if (celulas.length < 2) continue
    const data = celulas.find((c) => RE_DATA.test(c) && c.length <= 12)
    const variacao = celulas.find((c) => RE_VAR.test(c))
    const valor = celulas.find((c) => RE_VALOR.test(c))
    const nome = celulas.find((c) => c !== data && c !== variacao && c !== valor && /[a-zà-ú]{3}/i.test(c))
    if (!nome || !valor) continue
    const v = variacao ? Number(variacao.replace(/[\s%+]/g, '').replace(',', '.')) : null
    cotacoes.push({
      nome,
      valor: /^(R\$|US\$)/.test(valor) ? valor : `R$ ${valor}`,
      data: data?.match(RE_DATA)[0] ?? null,
      variacao: variacao?.replace(/\s/g, '') ?? null,
      tendencia: v == null || Number.isNaN(v) || v === 0 ? 'estavel' : v > 0 ? 'alta' : 'baixa',
    })
  }
  return cotacoes
}

const ICONE = { alta: ArrowUpRight, baixa: ArrowDownRight, estavel: Minus }
const TEXTO = { alta: 'em alta', baixa: 'em queda', estavel: 'estável' }

function Item({ c, repetido }) {
  const Icone = ICONE[c.tendencia]
  return (
    <li className="cotacao" aria-hidden={repetido || undefined}>
      <span className={`cotacao__icone cotacao__icone--${c.tendencia}`} aria-hidden>
        <Icone size={16} strokeWidth={2.25} />
      </span>
      <span className="cotacao__texto">
        <span className="cotacao__nome">{c.nome}</span>
        <span className="cotacao__linha">
          <strong className="cotacao__valor">{c.valor}</strong>
          {c.variacao && (
            <span className={`cotacao__var cotacao__var--${c.tendencia}`}>
              <span className="sr-only">{TEXTO[c.tendencia]}, </span>
              {c.variacao}
            </span>
          )}
        </span>
      </span>
    </li>
  )
}

export default function CotacoesBanner() {
  // carregando → lido (cotacoes) | original (mostra o widget) | falhou (some)
  const [estado, setEstado] = useState({ fase: 'carregando', cotacoes: [], altura: 0 })

  const aoCarregar = (e) => {
    let doc
    try {
      doc = e.currentTarget.contentDocument
    } catch {
      /* não deveria acontecer: srcdoc tem a mesma origem da página */
    }
    const altura = doc?.documentElement.scrollHeight ?? 0
    const cotacoes = doc ? lerCotacoes(doc) : []
    if (cotacoes.length) setEstado({ fase: 'lido', cotacoes, altura })
    else if (altura > 12) setEstado({ fase: 'original', cotacoes: [], altura }) // tem tabela, mas não soubemos ler
    else setEstado({ fase: 'falhou', cotacoes: [], altura: 0 }) // CEPEA fora do ar ou bloqueado
  }

  if (estado.fase === 'falhou') return null

  const { fase, cotacoes } = estado
  const datas = [...new Set(cotacoes.map((c) => c.data).filter(Boolean))]
  // com poucas cotações a lista não enche a faixa em telas largas: repete até ter pelo menos 8 itens
  const faixa = cotacoes.length ? Array.from({ length: Math.ceil(8 / cotacoes.length) }, () => cotacoes).flat() : []
  const duracao = `${Math.max(20, faixa.length * SEGUNDOS_POR_ITEM)}s`

  return (
    <section className="cotacoes" aria-label="Cotações agrícolas do CEPEA">
      <div className="cotacoes__head">
        <span className="cotacoes__selo">
          <TrendingUp size={14} strokeWidth={2.25} aria-hidden />
          Cotações
        </span>
        <a className="cotacoes__fonte" href="https://www.cepea.org.br/" target="_blank" rel="noreferrer">
          CEPEA/ESALQ{datas.length === 1 ? ` · ${datas[0]}` : ''}
        </a>
      </div>

      {fase === 'carregando' && (
        <div className="cotacoes__esqueleto" aria-hidden>
          <span className="skeleton" />
          <span className="skeleton" />
          <span className="skeleton" />
        </div>
      )}

      {fase === 'lido' && (
        <div className="cotacoes__janela">
          {/* a lista aparece duas vezes para a faixa dar a volta sem emenda; a cópia é só visual */}
          <div className="cotacoes__trilho" style={{ '--duracao': duracao }}>
            <ul className="cotacoes__lista">
              {faixa.map((c, i) => (
                <Item key={i} c={c} repetido={i >= cotacoes.length} />
              ))}
            </ul>
            <ul className="cotacoes__lista cotacoes__lista--copia" aria-hidden>
              {faixa.map((c, i) => (
                <Item key={i} c={c} />
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* o widget roda aqui; fica escondido, a não ser que não dê para ler a tabela */}
      <iframe
        title="Widget de cotações do CEPEA"
        srcDoc={srcdoc()}
        onLoad={aoCarregar}
        className={fase === 'original' ? 'cotacoes__widget' : 'cotacoes__widget cotacoes__widget--oculto'}
        style={fase === 'original' ? { height: estado.altura } : undefined}
        aria-hidden={fase !== 'original'}
        tabIndex={fase === 'original' ? 0 : -1}
      />
    </section>
  )
}
