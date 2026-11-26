import { Component } from 'react'
import { AlertCircle, RotateCw } from 'lucide-react'
import { Button } from './ui'
import './feedback.css'

/* Se alguma tela quebrar ao renderizar, mostra um aviso amigável em vez da página em branco */
export class ErrorBoundary extends Component {
  state = { erro: null }

  static getDerivedStateFromError(erro) {
    return { erro }
  }

  componentDidCatch(erro, info) {
    console.error(erro, info?.componentStack)
  }

  render() {
    if (!this.state.erro) return this.props.children
    return (
      <div className="boot" role="alert">
        <div style={{ display: 'grid', gap: 16, justifyItems: 'center', textAlign: 'center', padding: 16, maxWidth: 420 }}>
          <AlertCircle size={40} strokeWidth={1.75} aria-hidden />
          <h1 className="h3">Algo deu errado nesta tela</h1>
          <p className="body-m t-secondary">
            Seus dados estão salvos. Recarregue a página para continuar; se o problema voltar, tente de novo em instantes.
          </p>
          <Button icon={RotateCw} onClick={() => window.location.reload()}>
            Recarregar
          </Button>
        </div>
      </div>
    )
  }
}
