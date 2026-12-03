import { pool } from './database/connection'
import { conectarMongoDB, mongoClient } from './database/mongodb'
import { criarApp } from './app'

async function iniciarServidor() {
  const app = await criarApp()
  try {
    app.addHook('onClose', async () => {
      await Promise.allSettled([pool.end(), mongoClient.close()])
    })
    await pool.query('SELECT 1')
    await conectarMongoDB()
    await app.listen({ port: Number(process.env.PORT ?? 3333), host: '127.0.0.1' })
    for (const sinal of ['SIGINT', 'SIGTERM'] as const) {
      process.once(sinal, () => { void app.close() })
    }
  } catch (erro) {
    app.log.error(erro, 'Não foi possível iniciar a API. Verifique MySQL, MongoDB e o .env.')
    await Promise.allSettled([pool.end(), mongoClient.close()])
    process.exitCode = 1
  }
}
void iniciarServidor().catch(erro => {
  console.error('Falha ao configurar o servidor:', erro)
  process.exitCode = 1
})
