# 🎥 Streamer System Bot

Sistema profissional e comercial para gerenciamento de streamers dentro do Discord.

Suporte a:

- ✅ Multiservidor
- ✅ Sistema de licença (30 dias, uso único)
- ✅ Registro de streamer via modal
- ✅ Sistema de avaliação por staff
- ✅ Aprovação com seleção de tier
- ✅ Criação automática de canal privado por tier
- ✅ Contador automático de minutos em live
- ✅ Upgrade automático de tier por tempo
- ✅ Sistema de logs
- ✅ Proteção contra duplicidade
- ✅ Embeds personalizáveis por servidor
- ✅ Dados preservados mesmo após expiração da licença

---

# 📦 Instalação

## 1️⃣ Clone ou baixe o projeto

Coloque os arquivos:

- `index.js`
- `package.json`
- `.env`

---

## 2️⃣ Configure o .env

Crie um arquivo `.env`:

TOKEN=SEU_TOKEN_DO_BOT_AQUI

---

## 3️⃣ Instale as dependências

```bash
npm install


---

4️⃣ Inicie o bot

npm start


---

🔐 Sistema de Licença

O bot funciona apenas com licença ativa.

Criar licença (somente desenvolvedor)

/license criar

Ativar licença no servidor

/license ativar key:SUA_CHAVE

Cada licença dura 30 dias

Apenas 1 uso por licença

Após expirar, o bot bloqueia comandos

Configurações e dados NÃO são apagados

Para renovar, gere nova licença



---

⚙️ Configuração do Servidor

Use:

/config

Você pode configurar:

Cargo da Staff

Canal de Avaliação

Cargos de Tier (Ruby, Platina, Diamante)

Categorias de Tier

Cor das embeds

Thumbnail

Footer personalizado



---

🎥 Registro de Streamer

Comando:

/registrar_streamer

O bot irá:

1. Abrir modal


2. Enviar registro para canal de avaliação


3. Staff aprova ou reprova


4. Se aprovado:

Define tier

Aplica cargo

Cria canal privado

Registra no banco





---

⏱ Sistema de Live

Iniciar Live

/iniciar_live

Encerrar Live

/encerrar_live

O bot:

Calcula automaticamente os minutos

Soma no banco

Atualiza total acumulado

Verifica upgrade automático



---

🏆 Upgrade Automático

Exemplo padrão:

5 horas → Ruby

20 horas → Platina

50 horas → Diamante


Pode ser ajustado no código.


---

📊 Estrutura do Banco

Quick.db armazena:

guilds.{guildId}.license
guilds.{guildId}.config
guilds.{guildId}.streamers
licenses.{key}

Apenas a licença é removida ao expirar.


---

🛡 Proteções

Não permite live duplicada

Não permite encerrar sem iniciar

Não permite usar licença repetida

Não permite múltiplos canais para o mesmo streamer

Bloqueia uso sem licença válida



---

📁 Estrutura do Projeto

📂 streamer-system-bot
 ├── index.js
 ├── package.json
 ├── .env
 ├── README.md
 └── node_modules


---

🚀 Deploy

Pode ser hospedado em:

VPS

Railway

Pterodactyl

Heroku

Qualquer ambiente Node.js 18+



---

👑 Comercial

Sistema ideal para:

Cidades RP

Comunidades Discord

Servidores com programa de streamers

Monetização via licença



---

Desenvolvido para uso profissional.
