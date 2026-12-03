
# Progressio — Evolução Arquitetural e Integração Poliglota

**Disciplina:** Programação para Sistemas Web  
**Atividade:** Avaliação N2 — Evolução Arquitetural e Integração Poliglota de Sistemas Web  
**Integrante:** Thainara de Fátima Jacob Vieira  
**Tecnologias:** React, TypeScript, Vite, Node.js, Fastify, MySQL e MongoDB.

## 1. Apresentação do projeto

O **Progressio** é uma aplicação web desenvolvida para organizar fichas de treino e acompanhar a evolução dos exercícios físicos.

O sistema possui as seguintes funcionalidades:

- Login demonstrativo.
- Catálogo de exercícios integrado à API wger.
- Cadastro e gerenciamento de fichas de treino.
- Inclusão, edição e exclusão de exercícios.
- Registro de sessões de treinamento.
- Dashboard de acompanhamento.
- Histórico de treinos e gráficos de evolução.
- Pesquisa e paginação das fichas.

Nesta etapa, o projeto passou por uma evolução arquitetural, utilizando arquitetura em camadas, persistência poliglota com MySQL e MongoDB, validação de entradas com Fastify e integração entre frontend e backend.

A entidade central do sistema é `treinos`, responsável pelo gerenciamento das fichas e de seus exercícios.

As fichas e os exercícios são armazenados no MySQL, enquanto o histórico das sessões realizadas é armazenado no MongoDB.

## 2. Arquitetura escolhida e justificativa

Foi adotada uma **arquitetura em camadas organizada por funcionalidade**.

Essa abordagem permite separar as responsabilidades do sistema, facilitando sua manutenção, organização, reutilização de código e evolução.

O backend foi organizado nas seguintes camadas:

| Camada | Responsabilidade |
|---|---|
| Routes | Definição dos endpoints da API. |
| Controllers | Tratamento das requisições e respostas HTTP. |
| Services | Regras de negócio e operações da aplicação. |
| Repositories | Consultas e persistência dos dados no MySQL e MongoDB. |
| Schemas | Validação dos dados recebidos pela API. |
| Types | Definição dos tipos e interfaces utilizados. |
| Database | Configuração das conexões com os bancos de dados. |

O frontend React utiliza componentes reutilizáveis, páginas, tipos e serviços responsáveis pela comunicação com a API.

Essa separação permite modificar regras de negócio, consultas e componentes sem concentrar todas as funcionalidades em um único arquivo.

## 3. Estrutura de pastas

```text
progressio/
├── backend/
│   ├── database/
│   │   ├── setup.sql
│   │   └── dados_teste.sql
│   ├── src/
│   │   ├── database/
│   │   │   ├── connection.ts
│   │   │   └── mongodb.ts
│   │   ├── modules/
│   │   │   ├── treinos/
│   │   │   │   ├── treinos.routes.ts
│   │   │   │   ├── treinos.controller.ts
│   │   │   │   ├── treinos.service.ts
│   │   │   │   ├── treinos.repository.ts
│   │   │   │   ├── treinos.schemas.ts
│   │   │   │   └── treinos.types.ts
│   │   │   └── historico/
│   │   │       ├── historico.routes.ts
│   │   │       ├── historico.controller.ts
│   │   │       ├── historico.service.ts
│   │   │       ├── historico.repository.ts
│   │   │       ├── historico.schemas.ts
│   │   │       └── historico.types.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
├── src/
│   ├── assets/
│   ├── components/
│   ├── features/
│   │   └── treinos/
│   │       └── components/
│   │           └── TreinosNavegacao.tsx
│   ├── pages/
│   ├── services/
│   │   ├── treinosApi.ts
│   │   ├── historicoApi.ts
│   │   ├── exerciseApi.ts
│   │   └── authStorage.ts
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── public/
├── evidencias/
│   └── n2/
├── .env.example
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
└── vite.config.ts
```

### Responsabilidades dos principais arquivos

**Backend:**

- `server.ts`: inicialização do servidor e das conexões com os bancos.
- `app.ts`: configuração do Fastify, CORS, rotas e tratamento de erros.
- `connection.ts`: configuração do pool de conexões com MySQL.
- `mongodb.ts`: configuração da conexão com MongoDB e criação do índice da coleção.
- `modules/treinos/`: gerenciamento das fichas e dos exercícios no MySQL.
- `modules/historico/`: registro e consulta das sessões no MongoDB.
- `setup.sql`: criação do banco MySQL e da tabela de treinos.
- `dados_teste.sql`: inserção de dados para testar as funcionalidades do sistema.

**Frontend:**

- `components/`: componentes reutilizáveis da interface.
- `pages/`: páginas da aplicação.
- `Workouts.tsx`: gerenciamento das fichas de treino.
- `Dashboard.tsx`: apresentação dos indicadores de acompanhamento.
- `Progress.tsx`: apresentação do histórico e dos gráficos de evolução.
- `TreinosNavegacao.tsx`: controles de pesquisa e paginação.
- `treinosApi.ts`: comunicação com a API de treinos.
- `historicoApi.ts`: comunicação com a API de histórico.
- `exerciseApi.ts`: comunicação com o catálogo externo de exercícios.
- `authStorage.ts`: gerenciamento do login demonstrativo.
- `types/`: definição dos tipos de dados utilizados no frontend.

## 4. Fluxo de uma requisição

O sistema utiliza comunicação entre o frontend React, a API Fastify e os bancos de dados MySQL e MongoDB.

```text
Usuário
   |
   v
Interface React
   |
   v
Serviços de comunicação com a API
   |
   v
Routes
   |
   v
Controllers
   |
   v
Services
   |
   v
Repositories
   |
   ├── MySQL
   |
   └── MongoDB
   |
   v
Resposta JSON
   |
   v
Atualização da interface React
```

Os repositories são responsáveis pelas operações nos bancos de dados, enquanto os services concentram as regras de negócio.

Os controllers recebem os resultados das operações e retornam as respostas HTTP para o frontend.

## 5. Persistência poliglota

A aplicação utiliza dois sistemas gerenciadores de bancos de dados, com responsabilidades distintas.

| Banco | Tipo | Responsabilidade |
|---|---|---|
| MySQL | Relacional (SQL) | Armazenamento das fichas de treino e dos exercícios. |
| MongoDB | Não relacional (NoSQL) | Armazenamento do histórico das sessões de treinamento. |

### 5.1. MySQL

O MySQL é utilizado para armazenar as fichas de treino e seus respectivos exercícios.

A utilização do banco relacional permite organizar os registros, identificar as fichas por uma chave primária e realizar operações de criação, consulta, atualização e exclusão.

O banco de dados utilizado é `progressio`, com a tabela `treinos`.

| Campo | Tipo | Finalidade |
|---|---|---|
| id | VARCHAR | Identificador da ficha. |
| nome | VARCHAR | Nome do treino. |
| exercicios | JSON | Dados dos exercícios associados à ficha. |
| criado_em | TIMESTAMP | Data e hora da criação. |

São realizadas operações de SELECT, INSERT, UPDATE e DELETE, além de consultas com filtros, paginação e contagem de registros.

### 5.2. MongoDB

O MongoDB é utilizado para armazenar as sessões de treino realizadas.

A estrutura orientada a documentos permite armazenar diferentes informações dos exercícios de musculação e cardio, preservando os dados de cada sessão.

O banco utilizado é `progressio`, com a coleção `historico_treinos`.

Cada documento possui os seguintes campos:

| Campo | Finalidade |
|---|---|
| _id | Identificador da sessão, composto pela ficha e pela data. |
| treinoId | Identificador da ficha de treino. |
| treinoNome | Nome da ficha no momento do registro. |
| data | Data da sessão realizada. |
| exercicios | Lista dos exercícios realizados. |
| atualizadoEm | Data e horário da gravação ou atualização. |

A gravação utiliza a operação `updateOne` com `upsert`, permitindo inserir uma nova sessão ou atualizar uma sessão existente.

A consulta utiliza a operação `find`, com ordenação dos registros.

Ao registrar novamente a mesma ficha na mesma data, o documento existente é atualizado, evitando duplicidade.

A utilização do MongoDB permite preservar o histórico dos exercícios mesmo quando uma ficha é posteriormente alterada ou excluída.

### 5.3. Integração entre os bancos

Ao selecionar a opção **Registrar treino**, a aplicação realiza as seguintes operações:

1. Atualiza os dados da ficha no MySQL.
2. Envia uma requisição POST para registrar a sessão.
3. O backend consulta a ficha armazenada no MySQL.
4. Os dados da sessão são gravados no MongoDB.
5. As páginas Dashboard e Meu Progresso consultam o histórico pela API.
6. Os dados recuperados são utilizados nos indicadores e gráficos de evolução.

As operações de leitura e gravação são realizadas diretamente nos bancos de dados por meio da API.

## 6. Configuração e execução

### 6.1. Pré-requisitos

Para executar o projeto localmente, são necessários:

- Node.js e npm.
- MySQL Server.
- MySQL Workbench.
- MongoDB Community Server.
- MongoDB Compass.
- Visual Studio Code ou outro editor de código.
- Navegador web.

Recomenda-se Node.js 22.12 ou superior em uma versão LTS compatível.

A consulta ao catálogo externo de exercícios wger necessita de conexão com a internet.

### 6.2. Configuração do MySQL

Abra o MySQL Workbench e execute o arquivo:

```text
backend/database/setup.sql
```

Esse script cria o banco de dados `progressio` e a tabela `treinos`, caso ainda não existam.

Também adiciona uma ficha inicial chamada `Treino A`, caso a tabela esteja vazia.

Para consultar os registros:

```sql
USE progressio;

SELECT id, nome, criado_em
FROM treinos
ORDER BY criado_em;
```

### 6.3. Configuração do MongoDB

Inicie o serviço local do MongoDB.

Abra o MongoDB Compass e utilize a seguinte URI de conexão:

```text
mongodb://127.0.0.1:27017
```

A estrutura utilizada pela aplicação é:

```text
Banco: progressio
Coleção: historico_treinos
```

O banco, a coleção e o índice são inicializados pelo backend durante a conexão com o MongoDB.

Os documentos são inseridos por meio da funcionalidade Registrar treino na interface da aplicação.

### 6.4. Configuração das variáveis de ambiente

Na pasta `backend`, copie o arquivo `.env.example` e renomeie a cópia para `.env`.

Configure os dados das conexões:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=progressio
PORT=3333
CORS_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017
MONGODB_DB=progressio
```

O campo `DB_PASSWORD` deve receber a senha do MySQL configurada no computador.

A variável `MONGODB_URI` define o endereço da conexão com o MongoDB, enquanto `MONGODB_DB` identifica o banco utilizado.

Caso a instalação do MongoDB utilize autenticação, as credenciais devem ser configuradas na URI do arquivo `.env` local.

O arquivo `.env` contém configurações privadas e não deve ser publicado no GitHub.

O arquivo `.env.example` permanece no projeto como modelo de configuração, sem credenciais pessoais.

### 6.5. Executar o backend

Abra um terminal na pasta principal do projeto e execute:

```bash
cd backend
npm install
npm run dev
```

O backend será iniciado na porta 3333.

Endereço local:

```text
http://localhost:3333
```

Para verificar o funcionamento da API e sua conexão com os bancos:

```text
http://localhost:3333/health
```

Resposta esperada:

```json
{
  "status": "ok",
  "mensagem": "API do Progressio funcionando!",
  "mysql": "Conectado",
  "mongodb": "Conectado"
}
```

### 6.6. Executar o frontend

Abra outro terminal na pasta principal `progressio`.

Execute:

```bash
npm install
npm run dev
```

O frontend será iniciado pelo Vite.

Endereço local:

```text
http://localhost:5173
```

Caso seja necessário alterar o endereço da API, copie o `.env.example` da pasta principal para `.env` e configure:

```env
VITE_API_URL=http://localhost:3333
```

O backend e o frontend devem permanecer em execução simultaneamente.

### 6.7. Acesso demonstrativo

O sistema possui um login de demonstração:

```text
E-mail: usuario@progressio.com
Senha: 123456
```

O e-mail é normalizado antes da comparação, permitindo o acesso com letras maiúsculas ou minúsculas.

O formulário também permite realizar o login utilizando a tecla Enter.

A autenticação demonstrativa utiliza o armazenamento local do navegador e não representa uma autenticação destinada a ambientes de produção.

### 6.8. Criação de dados de teste

Para inserir fichas de demonstração no MySQL, execute no MySQL Workbench, após o `setup.sql`, o arquivo:

```text
backend/database/dados_teste.sql
```

Esse script insere 11 fichas de demonstração, incluindo uma ficha com exercício cadastrado, permitindo testar a paginação e o registro de sessões.

Sua execução não sobrescreve fichas existentes.

Os dados de teste também podem ser cadastrados diretamente pela interface:

1. Realizar o login no Progressio.
2. Acessar Meus Treinos.
3. Criar fichas de treino.
4. Adicionar exercícios e preencher séries, repetições e cargas.
5. Criar mais de 10 fichas para testar a paginação.

Para gerar dados de teste no MongoDB:

1. Selecionar uma ficha que possua exercícios.
2. Registrar uma sessão de treino.
3. Alterar a carga ou outra medida de um exercício.
4. Registrar outra sessão em uma data diferente.
5. Acessar a página Progresso para visualizar o histórico e os gráficos.
6. Consultar os documentos no MongoDB Compass.

## 7. Endpoints da API

A API utiliza métodos HTTP para implementar as operações de gerenciamento das fichas e do histórico.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/health` | Verifica a API e a conexão com os dois bancos. |
| GET | `/treinos` | Lista as fichas cadastradas. |
| GET | `/treinos/:id` | Consulta uma ficha pelo identificador. |
| POST | `/treinos` | Cadastra uma nova ficha. |
| PUT | `/treinos/:id` | Atualiza uma ficha. |
| DELETE | `/treinos/:id` | Exclui uma ficha. |
| GET | `/treinos/paginated` | Consulta fichas com pesquisa e paginação. |
| POST | `/historico` | Registra uma sessão no MongoDB. |
| GET | `/historico` | Consulta os registros históricos no MongoDB. |

### 7.1. Exemplo de consulta paginada

Consulta da primeira página, com limite de 10 registros e filtro por nome:

```http
GET http://localhost:3333/treinos/paginated?page=1&limit=10&search=Costas
```

Consulta da segunda página:

```http
GET http://localhost:3333/treinos/paginated?page=2&limit=10
```

### 7.2. Formato da resposta

A API retorna os registros e os metadados de paginação no formato JSON.

Exemplo:

```json
{
  "data": [
    {
      "id": "treino-a",
      "nome": "Treino A",
      "exercicios": [],
      "criadoEm": "2026-11-22T17:23:05.591Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

| Campo | Descrição |
|---|---|
| data | Lista de registros encontrados. |
| total | Quantidade total de registros filtrados. |
| page | Página atual. |
| limit | Quantidade máxima de registros por página. |
| totalPages | Total de páginas disponíveis. |

### 7.3. Registro de uma sessão

```http
POST http://localhost:3333/historico
```

Exemplo de corpo da requisição:

```json
{
  "treinoId": "treino-a",
  "data": "2026-12-02"
}
```

A ficha informada deve existir no MySQL e possuir exercícios cadastrados.

### 7.4. Consulta do histórico

```http
GET http://localhost:3333/historico
```

A API retorna os registros dos exercícios realizados, incluindo informações de data, carga, séries, repetições, tipo de exercício e tempo, quando aplicável.

Esses dados são utilizados pelo Dashboard e pela página de progresso.

## 8. CRUD, validações e segurança

### 8.1. CRUD

A entidade central `treinos` possui CRUD completo.

| Operação | Método HTTP | Funcionalidade |
|---|---|---|
| Create | POST | Criação de fichas. |
| Read | GET | Listagem e consulta de fichas. |
| Update | PUT | Alteração do nome e dos exercícios. |
| Delete | DELETE | Exclusão de fichas. |

As operações são realizadas por meio da integração entre frontend, API e MySQL.

A interface é atualizada após as operações de cadastro, edição e exclusão.

### 8.2. Validações e regras de negócio

O sistema utiliza schemas do Fastify e validações na camada de serviços.

As principais validações implementadas são:

- Nome obrigatório da ficha.
- Limitação do tamanho do nome.
- Impedimento de nomes duplicados, independentemente de letras maiúsculas ou minúsculas.
- Validação dos identificadores das fichas.
- Validação dos tipos de dados recebidos.
- Validação de séries, repetições, cargas e tempos.
- Impedimento de exercícios duplicados em uma mesma ficha.
- Impedimento de exclusão da última ficha.
- Validação dos parâmetros de pesquisa e paginação.
- Validação da data de registro das sessões.
- Impedimento de registro de sessões sem exercícios cadastrados.

### 8.3. Tratamento de erros

A API utiliza códigos HTTP adequados ao resultado das operações.

| Código HTTP | Significado |
|---|---|
| 200 | Operação realizada com sucesso. |
| 201 | Recurso criado com sucesso. |
| 204 | Exclusão realizada com sucesso. |
| 400 | Dados ou parâmetros inválidos. |
| 404 | Recurso não encontrado. |
| 409 | Conflito de dados. |
| 500 | Erro interno no servidor. |

A interface apresenta mensagens de carregamento, sucesso e erro.

### 8.4. Segurança básica

As consultas SQL são parametrizadas, evitando a concatenação direta dos dados fornecidos pelo usuário.

No MongoDB, os filtros e operadores são definidos no backend, utilizando valores previamente validados.

As credenciais dos bancos são configuradas por meio de variáveis de ambiente.

O servidor utiliza CORS para permitir a comunicação com a origem configurada para o frontend.

Erros internos são tratados com mensagens genéricas, evitando a exposição de credenciais e detalhes internos das exceções.

## 9. Busca e paginação no MySQL

A pesquisa e a paginação são realizadas diretamente no banco de dados, utilizando consultas SQL parametrizadas.

O backend calcula o deslocamento:

```typescript
const offset = (page - 1) * limit
```

A consulta utiliza:

- `WHERE nome LIKE ?` para aplicar o filtro pelo nome da ficha.
- `LIMIT` para limitar a quantidade de registros.
- `OFFSET` para selecionar a página.
- `ORDER BY criado_em, id` para manter a ordenação dos registros.
- `COUNT(*)` para obter o total de registros filtrados.

O frontend utiliza os metadados retornados pela API para controlar os botões Anterior e Próxima e apresentar o total de fichas e páginas.

A pesquisa utiliza debounce de 350 milissegundos, reduzindo a quantidade de requisições durante a digitação.

O MySQL possui índices nos campos utilizados para identificação, pesquisa e ordenação das fichas.

### 9.1. Medição de desempenho

A medição foi realizada utilizando a aba Network (Fetch/XHR) do navegador, durante a listagem paginada das fichas de treino.

| Informação | Resultado |
|---|---|
| Endpoint | `/treinos/paginated` |
| Método HTTP | GET |
| Status HTTP | 200 (OK) |
| Primeira requisição | 4 ms |
| Segunda requisição | 5 ms |
| Tamanho de cada resposta exibido no Network | 1,7 kB |
| Total de fichas | 11 |
| Limite por página | 10 |
| Página consultada | 1 de 2 |

As requisições foram realizadas com sucesso, retornando os dados necessários para a apresentação da listagem paginada na interface.

Os tempos observados correspondem à duração das requisições HTTP no navegador, incluindo a comunicação com o backend.

**Evidência da medição:**

![Medição de desempenho](evidencias/n2/06_network_desempenho.png)

## 10. Consulta dos dados armazenados

### 10.1. MySQL

Para consultar as fichas armazenadas:

```sql
USE progressio;

SELECT id, nome, criado_em
FROM treinos
ORDER BY criado_em;
```

Para visualizar os exercícios cadastrados em uma ficha:

```sql
USE progressio;

SELECT JSON_PRETTY(exercicios) AS exercicios_salvos
FROM treinos
WHERE nome = 'Treino A';
```

Para visualizar os exercícios em linhas separadas:

```sql
USE progressio;

SELECT
    jt.nome AS exercicio,
    jt.series,
    jt.repeticoes,
    jt.carga,
    jt.equipamento
FROM treinos t,
JSON_TABLE(
    t.exercicios,
    '$[*]' COLUMNS (
        nome VARCHAR(150) PATH '$.nome',
        series INT PATH '$.series',
        repeticoes INT PATH '$.repeticoes',
        carga DECIMAL(10,2) PATH '$.carga',
        equipamento VARCHAR(100) PATH '$.equipamento'
    )
) AS jt
WHERE t.nome = 'Treino A';
```

Essas consultas permitem verificar diretamente no MySQL os dados cadastrados pela aplicação.

### 10.2. MongoDB

Para consultar os documentos armazenados, abra o MongoDB Compass e acesse:

```text
progressio → historico_treinos → Documents
```

Também é possível realizar uma consulta pelo MongoDB Shell:

```javascript
use progressio

db.historico_treinos.find()
```

Para consultar somente as sessões do Treino A:

```javascript
db.historico_treinos.find({
    treinoId: "treino-a"
})
```

Os documentos apresentam os dados das sessões realizadas, incluindo os exercícios, a data e o identificador da ficha.

## 11. Testes realizados

Foram realizados testes locais utilizando React, Fastify, MySQL e MongoDB.

### 11.1. Cadastro e listagem

Foram cadastradas fichas de treino pela interface.

Os registros permaneceram disponíveis após a atualização da página, demonstrando a persistência dos dados no MySQL.

### 11.2. Pesquisa

A pesquisa pelo nome das fichas retornou os registros correspondentes ao termo informado.

### 11.3. Paginação

Foram utilizadas 11 fichas para verificar o funcionamento da paginação.

A aplicação apresentou duas páginas de registros, permitindo navegar entre elas por meio dos botões Anterior e Próxima.

### 11.4. Edição

Foi realizada a alteração do nome de uma ficha.

A alteração foi apresentada na interface e confirmada no MySQL.

### 11.5. Exclusão

Foi realizada a exclusão de uma ficha de teste, com atualização da listagem e do total de registros.

### 11.6. Validação da API

Foi realizada uma requisição utilizando um parâmetro de paginação inválido:

```http
GET http://localhost:3333/treinos/paginated?page=0
```

A API rejeitou a requisição e retornou uma resposta HTTP 400.

### 11.7. Validação de nomes duplicados

Foi realizada uma tentativa de cadastrar uma ficha com o nome `TREINO A`, quando já existia uma ficha chamada `Treino A`.

O sistema impediu a operação.

### 11.8. Persistência no MySQL

As fichas e seus exercícios foram consultados diretamente pelo MySQL Workbench.

Os registros encontrados corresponderam aos dados apresentados pela aplicação.

### 11.9. Conexão com os dois bancos

A rota `/health` confirmou o funcionamento da API e a conexão simultânea com MySQL e MongoDB.

### 11.10. Gravação no MongoDB

Foram registradas duas sessões referentes ao Treino A, nas datas de 01/12/2026 e 02/12/2026.

Os documentos foram consultados diretamente pelo MongoDB Compass, confirmando a gravação dos dados.

### 11.11. Leitura do histórico

A página Progresso recuperou os dados armazenados no MongoDB e apresentou os gráficos correspondentes aos registros realizados.

### 11.12. Dashboard

O Dashboard apresentou os indicadores de acompanhamento a partir das informações recuperadas pela API de histórico.

### 11.13. Medição de requisições

A listagem paginada foi analisada utilizando a aba Network do navegador, apresentando requisições GET com status HTTP 200 e tempos de resposta de 4 ms e 5 ms.

## 12. Evidências

As capturas de tela dos testes estão organizadas na pasta `evidencias`.

### 12.1. CRUD, MySQL, validações e paginação

| Arquivo | Descrição |
|---|---|
| [01_mysql_treinos.png](evidencias/01_mysql_treinos.png) | Criação e consulta da tabela de treinos. |
| [02_fichas_mysql.png](evidencias/02_fichas_mysql.png) | Listagem de fichas no React. |
| [03_pesquisa_treinos.png](evidencias/03_pesquisa_treinos.png) | Pesquisa por nome. |
| [04_paginacao_treinos.png](evidencias/04_paginacao_treinos.png) | Navegação entre páginas. |
| [05_edicao_treino.png](evidencias/05_edicao_treino.png) | Edição de ficha. |
| [06_exclusao_treino_K.png](evidencias/06_exclusao_treino_K.png) | Exclusão de ficha. |
| [07_validacao_fastify.png](evidencias/07_validacao_fastify.png) | Validação de parâmetros inválidos. |
| [08_api_paginada.png](evidencias/08_api_paginada.png) | Resposta JSON da API paginada. |
| [09_mysql_final.png](evidencias/09_mysql_final.png) | Confirmação dos registros no MySQL. |
| [10_exercicios_salvos_mysql.png](evidencias/10_exercicios_salvos_mysql.png) | Consulta dos exercícios armazenados. |

### 12.2. Conexão com MySQL e MongoDB

![Conexão com os dois bancos](evidencias/n2/01_conex%C3%A3o_com_os_dois_bancos.png)

### 12.3. Registro de treino pela aplicação

![Registro de treino](evidencias/n2/02_registro_treino_mongodb.png)

### 12.4. Gravação dos documentos no MongoDB

![Documentos armazenados no MongoDB](evidencias/n2/03_mongodb_gravacao_documento.png)

### 12.5. Leitura do histórico e gráficos de evolução

![Leitura do histórico](evidencias/n2/04_mongodb_leitura_historico.png)

### 12.6. Dashboard integrado ao MongoDB

![Dashboard](evidencias/n2/05_dashboard_integracao_mongodb.png)

### 12.7. Medição de desempenho

A captura da medição realizada pelo Network está disponível em:

[06_network_desempenho.png](evidencias/n2/06_network_desempenho.png)

Os resultados da medição estão apresentados na seção 9.1 deste documento.
