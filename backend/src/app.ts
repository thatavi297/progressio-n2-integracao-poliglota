import Fastify from 'fastify'
import cors from '@fastify/cors'
import { pool } from './database/connection'
import { mongoDb } from './database/mongodb'
import { ErroNegocio } from './modules/treinos/treinos.service'
import { rotasTreinos } from './modules/treinos/treinos.routes'
import { rotasHistorico } from './modules/historico/historico.routes'

export async function criarApp(logger = true) {
  const app = Fastify({ logger })

  app.setErrorHandler((erro, _request, reply) => {
    if (erro instanceof ErroNegocio) {
      return reply.code(erro.statusCode).send({ erro: erro.message })
    }
    if (erro instanceof Error && 'validation' in erro && erro.validation) {
      return reply.code(400).send({ erro: 'Dados inválidos', detalhes: erro.message })
    }
    if (erro instanceof Error && 'statusCode' in erro && erro.statusCode === 400) {
      return reply.code(400).send({ erro: 'Requisição inválida' })
    }
    app.log.error(erro)
    return reply.code(500).send({ erro: 'Erro interno no servidor' })
  })

  await app.register(cors, {
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
  await app.register(rotasTreinos)
  await app.register(rotasHistorico)
  app.get('/health', async () => {
    await pool.query('SELECT 1')
    await mongoDb.command({ ping: 1 })
    return { status: 'ok', mensagem: 'API do Progressio funcionando!', mysql: 'Conectado', mongodb: 'Conectado' }
  })
  return app
}
