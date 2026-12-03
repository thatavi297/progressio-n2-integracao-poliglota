import { historicoTreinos } from '../../database/mongodb'
import type { SessaoTreino } from './historico.types'

export async function salvar(sessao: SessaoTreino) {
  const { _id, ...dados } = sessao
  // Uma sessão por ficha e data, como no histórico anterior. Upsert atômico.
  const resultado = await historicoTreinos.updateOne(
    { _id }, { $set: dados }, { upsert: true },
  )
  return resultado.upsertedCount === 1
}

export function listar() {
  return historicoTreinos.find({}).sort({ data: -1, treinoId: 1 }).toArray()
}
