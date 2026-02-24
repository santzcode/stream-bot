# 🎥 Bot de Registro de Streamer Oficial

Bot desenvolvido em **discord.js v14** para realizar registro automático de streamers, enviar para avaliação da staff e configurar cargos + canal privado automaticamente após aprovação.

---

## 🚀 Funcionalidades

- Slash command `/registrar`
- Modal solicitando:
  - Nome do streamer
  - Links das plataformas de live
  - Tempo de experiência em lives
- Envio automático para canal de avaliação
- Botões de **Aprovar** ou **Recusar**
- Modal para staff selecionar o Tier do streamer
- Sistema de tiers:
  - Streamer Ruby
  - Streamer Platina
  - Streamer Diamante
- Ao aprovar:
  - Cargo é setado automaticamente
  - Canal privado é criado na categoria do tier
  - Permissão exclusiva para Staff + Streamer

---

## 📁 Estrutura do Projeto
bot-streamer/ │ ├── index.js ├── package.json └── .env
Copiar código

---

## 📦 Instalação

### 1️⃣ Instalar Node.js

Necessário **Node 18 ou superior**

Verifique com:
node -v
Copiar código

---

### 2️⃣ Instalar dependências

Dentro da pasta do projeto:
npm install
Copiar código

---

### 3️⃣ Configurar variáveis

Crie um arquivo `.env`:
TOKEN=SEU_TOKEN CLIENT_ID=SEU_CLIENT_ID GUILD_ID=SEU_GUILD_ID
Copiar código

---

## 🔧 IDs Necessários

No `index.js` você deve configurar:

| Variável | O que é |
|----------|----------|
| GUILD_ID | ID do servidor |
| STAFF_ROLE_ID | ID do cargo da staff |
| AVALIACAO_CHANNEL_ID | Canal onde os registros vão para avaliação |
| ROLE_RUBY | Cargo Streamer Ruby |
| ROLE_PLATINA | Cargo Streamer Platina |
| ROLE_DIAMANTE | Cargo Streamer Diamante |
| CATEGORY_RUBY | Categoria para canais Ruby |
| CATEGORY_PLATINA | Categoria para canais Platina |
| CATEGORY_DIAMANTE | Categoria para canais Diamante |

---

## 🛠 Como pegar IDs no Discord

1. Vá em **Configurações > Avançado**
2. Ative **Modo Desenvolvedor**
3. Clique com botão direito em:
   - Servidor → Copiar ID
   - Cargo → Copiar ID
   - Canal → Copiar ID
   - Categoria → Copiar ID

---

## ▶️ Iniciar o Bot
npm start
Copiar código

---

## 🔐 Permissões Necessárias do Bot

O bot precisa ter:

- Gerenciar Cargos
- Gerenciar Canais
- Ver Canais
- Enviar Mensagens
- Gerenciar Permissões

⚠️ O cargo do bot deve estar **acima dos cargos de streamer** na hierarquia.

---

## 🧠 Fluxo do Sistema

1. Usuário usa `/registrar`
2. Preenche modal
3. Staff recebe embed com botões
4. Staff aprova
5. Escolhe tier
6. Bot:
   - Adiciona cargo
   - Cria canal privado na categoria correspondente

---

## 💡 Melhorias Futuras

- Sistema com banco de dados (MongoDB)
- Sistema de logs
- Sistema de renovação automática
- Transcript automático do canal
- Dashboard web
- Sistema de requisitos automáticos

---

## 📜 Licença

ISC
