import { ErroNegocio, buscarTreino } from '../treinos/treinos.service'
import * as repository from './historico.repository'
import type { DadosSessao, SessaoTreino } from './historico.types'

export async function registrar({ treinoId, data }: DadosSessao) {
  const dia = new Date(`${data}T00:00:00.000Z`)
  if (!Number.isFinite(dia.getTime()) || dia.toISOString().slice(0, 10) !== data) {
    throw new ErroNegocio('Informe uma data válida.', 400)
  }
  const treino = await buscarTreino(treinoId)
  if (!treino) throw new ErroNegocio('Treino não encontrado.', 404)
  if (!treino.exercicios.length) {
    throw new ErroNegocio('Adicione exercícios antes de registrar o treino.', 400)
  }
  const sessao: SessaoTreino = {
    _id: `${treino.id}:${data}`,
    treinoId: treino.id,
    treinoNome: treino.nome,
    data,
    exercicios: treino.exercicios,
    atualizadoEm: new Date(),
  }
  const criado = await repository.salvar(sessao)
  return { criado, id: sessao._id, treinoId: treino.id, data, quantidadeExercicios: sessao.exercicios.length }
}

export async function listarHistorico() {
  const sessoes = await repository.listar()
  // A API entrega um registro por exercício, mantendo o formato dos gráficos existentes.
  return sessoes.flatMap(sessao => sessao.exercicios.map(exercicio => ({
    id: `${sessao._id}:${exercicio.id}`,
    exercicioId: exercicio.id,
    nome: exercicio.nome,
    data: sessao.data,
    tipo: exercicio.tipo ?? (/cardio/i.test(exercicio.categoria) ? 'cardio' : 'musculacao'),
    carga: exercicio.carga,
    series: exercicio.series,
    repeticoes: exercicio.repeticoes,
    ...(exercicio.tempoMinutos !== undefined ? { tempoMinutos: exercicio.tempoMinutos } : {}),
    treinoId: sessao.treinoId,
    treinoNome: sessao.treinoNome,
  })))
}
