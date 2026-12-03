import type { ProgressRecord } from '../types/Progress'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3333'

async function verificarResposta<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const dados = await response.json().catch(() => null)
    throw new Error(dados?.erro || `Erro HTTP: ${response.status}`)
  }
  return response.json() as Promise<T>
}

export async function buscarHistorico(): Promise<ProgressRecord[]> {
  return verificarResposta(await fetch(`${API_URL}/historico`))
}

export async function registrarTreino(treinoId: string, data: string): Promise<void> {
  await verificarResposta(await fetch(`${API_URL}/historico`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ treinoId, data }),
  }))
}
