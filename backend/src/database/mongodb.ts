import 'dotenv/config'
import { MongoClient } from 'mongodb'
import type { SessaoTreino } from '../modules/historico/historico.types'

export const mongoClient = new MongoClient(
  process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017',
  { serverSelectionTimeoutMS: 5000 },
)
export const mongoDb = mongoClient.db(process.env.MONGODB_DB ?? 'progressio')
export const historicoTreinos = mongoDb.collection<SessaoTreino>('historico_treinos')

export async function conectarMongoDB() {
  await mongoClient.connect()
  await mongoDb.command({ ping: 1 })
  await historicoTreinos.createIndex({ data: -1, treinoId: 1 }, { name: 'idx_historico_data_treino' })
  console.log('MongoDB conectado com sucesso!')
}
