import type { FastifyInstance } from 'fastify'
import * as controller from './historico.controller'
import { corpoSessaoSchema } from './historico.schemas'

export async function rotasHistorico(app: FastifyInstance) {
  app.get('/historico', controller.listar)
  app.post('/historico', { schema: corpoSessaoSchema }, controller.registrar)
}
