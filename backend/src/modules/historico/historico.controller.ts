import type { FastifyReply, FastifyRequest } from 'fastify'
import * as service from './historico.service'
import type { DadosSessao } from './historico.types'

export async function listar() {
  return service.listarHistorico()
}

export async function registrar(request: FastifyRequest<{ Body: DadosSessao }>, reply: FastifyReply) {
  const { criado, ...dados } = await service.registrar(request.body)
  return reply.code(criado ? 201 : 200).send(dados)
}
