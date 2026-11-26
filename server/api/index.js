// Entrada da API na Vercel: cada requisição vira uma chamada desta função serverless.
// Localmente continua valendo o src/server.js (npm run dev), que sobe o mesmo app com listen().
import { criarApp } from '../src/app.js'

export default criarApp()
