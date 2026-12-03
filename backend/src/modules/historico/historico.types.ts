import type { ExercicioTreino } from '../treinos/treinos.types'

export type DadosSessao = { treinoId: string; data: string }

export interface SessaoTreino {
  _id: string
  treinoId: string
  treinoNome: string
  data: string
  exercicios: ExercicioTreino[]
  atualizadoEm: Date
}
