import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react'
import './cotacoes-banner.css'

/* Banner de cotações usando o widget oficial do CEPEA/ESALQ-USP.
   O CEPEA não tem API JSON pública; o que ele oferece é um script (widgetproduto.js.php)
   que escreve uma tabela com document.write. Como o React não pode usar document.write,
   cada indicador roda dentro de um <iframe srcdoc>, que é um documento HTML próprio.
   O banner mostra um indicador por vez e troca sozinho a cada INTERVALO ms.

   IDs dos indicadores: escolha em https://www.cepea.org.br/br/widget.aspx
   (o nome do produto, a data e o valor exibidos vêm do próprio CEPEA). */
const INDICADORES = [23, 54, 77, 2]
const INTERVALO = 6000

const WIDGET = 'https://www.cepea.org.br/br/widgetproduto.js.php'

function srcdoc(id) {
  const q = new URLSearchParams({
    fonte: 'arial',
    tamanho: '10',
    largura: '100%',
    corfundo: 'ffffff',
    cortexto: '1c2421',
    corlinha: 'f4f5f2',
  })
  q.append('id_indicador[]', String(id))
  return `<!doctype html><html><head><meta charset="utf-8"><base target="_blank">
<style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}table{width:100%!important}</style>
</head><body><script src="${WIDGET}?${q}"></script></body></html>`
}

const reduzMovimento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function CotacoesBanner() {
  const [atual, setAtual] = useState(0)
  const [pausado, setPausado] = useState(false)
  // altura de cada iframe (lida depois que o widget carrega); 0 = falhou ou ainda não carregou
  const [alturas, setAlturas] = useState({})

  const visiveis = INDICADORES.filter((id) => alturas[id] !== 0)
  const total = visiveis.length

  useEffect(() => {
    if (pausado || total < 2 || reduzMovimento()) return
    const t = setInterval(() => setAtual((i) => (i + 1) % total), INTERVALO)
    return () => clearInterval(t)
  }, [pausado, total])

  const medir = (id, el) => {
    let h = 0
    try {
      h = el.contentDocument?.documentElement.scrollHeight ?? 0
    } catch {
      /* não deveria acontecer: srcdoc tem a mesma origem da página */
    }
    // sem tabela (CEPEA fora do ar ou bloqueado), o documento fica praticamente vazio
    setAlturas((a) => ({ ...a, [id]: h > 12 ? h : 0 }))
  }

  if (!total) return null // todos falharam: o banner some em vez de mostrar um quadro vazio

  const ir = (passo) => setAtual((i) => (i + passo + total) % total)
  const idAtual = visiveis[atual % total]

  return (
    <section
      className="cotacoes"
      aria-label="Cotações agrícolas do CEPEA"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <div className="cotacoes__head">
        <TrendingUp size={16} strokeWidth={2} aria-hidden />
        <span className="label-m">Cotações do dia</span>
        <a className="cotacoes__fonte body-s" href="https://www.cepea.org.br/" target="_blank" rel="noreferrer">
          Fonte: CEPEA/ESALQ-USP
        </a>
        {total > 1 && (
          <span className="cotacoes__nav">
            <button type="button" className="icon-btn" aria-label="Cotação anterior" onClick={() => ir(-1)}>
              <ChevronLeft size={18} aria-hidden />
            </button>
            <span className="body-s t-tertiary" aria-live="polite">
              {(atual % total) + 1}/{total}
            </span>
            <button type="button" className="icon-btn" aria-label="Próxima cotação" onClick={() => ir(1)}>
              <ChevronRight size={18} aria-hidden />
            </button>
          </span>
        )}
      </div>
      <div className="cotacoes__palco">
        {INDICADORES.map((id) => (
          <iframe
            key={id}
            title={`Indicador CEPEA ${id}`}
            srcDoc={srcdoc(id)}
            className={id === idAtual ? 'cotacoes__frame cotacoes__frame--ativo' : 'cotacoes__frame'}
            style={{ height: alturas[id] || 0, display: alturas[id] === 0 ? 'none' : undefined }}
            aria-hidden={id !== idAtual}
            tabIndex={id === idAtual ? 0 : -1}
            onLoad={(e) => medir(id, e.currentTarget)}
          />
        ))}
      </div>
    </section>
  )
}
