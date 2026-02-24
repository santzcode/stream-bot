const { 
    Client, 
    GatewayIntentBits, 
    Partials, 
    ModalBuilder, 
    TextInputBuilder, 
    TextInputStyle, 
    ActionRowBuilder, 
    SlashCommandBuilder, 
    Routes, 
    REST, 
    EmbedBuilder, 
    ButtonBuilder, 
    ButtonStyle, 
    ChannelType, 
    PermissionsBitField,
    StringSelectMenuBuilder
} = require('discord.js')

const TOKEN = 'SEU_TOKEN_AQUI'
const CLIENT_ID = 'SEU_CLIENT_ID'
const GUILD_ID = 'GUILD_ID'

const STAFF_ROLE_ID = 'STAFF_ROLE_ID'
const AVALIACAO_CHANNEL_ID = 'AVALIACAO_CHANNEL_ID'

const ROLE_RUBY = 'ROLE_RUBY'
const ROLE_PLATINA = 'ROLE_PLATINA'
const ROLE_DIAMANTE = 'ROLE_DIAMANTE'

const CATEGORY_RUBY = 'CATEGORY_RUBY'
const CATEGORY_PLATINA = 'CATEGORY_PLATINA'
const CATEGORY_DIAMANTE = 'CATEGORY_DIAMANTE'

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ],
    partials: [Partials.Channel]
})

const commands = [
    new SlashCommandBuilder()
        .setName('registrar')
        .setDescription('Registrar streamer oficial')
        .toJSON()
]

const rest = new REST({ version: '10' }).setToken(TOKEN)

async function deploy() {
    await rest.put(
        Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
        { body: commands }
    )
}

deploy()

client.on('interactionCreate', async interaction => {

    if (interaction.isChatInputCommand()) {
        if (interaction.commandName === 'registrar') {
            const modal = new ModalBuilder()
                .setCustomId('registro_streamer')
                .setTitle('Registro Streamer Oficial')

            const nome = new TextInputBuilder()
                .setCustomId('nome')
                .setLabel('Nome do streamer')
                .setStyle(TextInputStyle.Short)
                .setRequired(true)

            const links = new TextInputBuilder()
                .setCustomId('links')
                .setLabel('Link(s) das lives')
                .setStyle(TextInputStyle.Paragraph)
                .setRequired(true)

            const tempo = new TextInputBuilder()
                .setCustomId('tempo')
                .setLabel('Há quanto tempo faz lives')
                .setStyle(TextInputStyle.Short)
                .setRequired(true)

            modal.addComponents(
                new ActionRowBuilder().addComponents(nome),
                new ActionRowBuilder().addComponents(links),
                new ActionRowBuilder().addComponents(tempo)
            )

            await interaction.showModal(modal)
        }
    }

    if (interaction.isModalSubmit()) {

        if (interaction.customId === 'registro_streamer') {

            const nome = interaction.fields.getTextInputValue('nome')
            const links = interaction.fields.getTextInputValue('links')
            const tempo = interaction.fields.getTextInputValue('tempo')

            const embed = new EmbedBuilder()
                .setTitle('Novo Registro de Streamer')
                .addFields(
                    { name: 'Usuário', value: `<@${interaction.user.id}>` },
                    { name: 'Nome', value: nome },
                    { name: 'Links', value: links },
                    { name: 'Tempo de Live', value: tempo }
                )
                .setColor('Blue')

            const row = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setCustomId(`aprovar_${interaction.user.id}`)
                    .setLabel('Aprovar')
                    .setStyle(ButtonStyle.Success),
                new ButtonBuilder()
                    .setCustomId(`recusar_${interaction.user.id}`)
                    .setLabel('Recusar')
                    .setStyle(ButtonStyle.Danger)
            )

            const canal = await client.channels.fetch(AVALIACAO_CHANNEL_ID)
            await canal.send({ embeds: [embed], components: [row] })

            await interaction.reply({ content: 'Registro enviado para avaliação.', ephemeral: true })
        }

        if (interaction.customId.startsWith('tier_')) {

            const userId = interaction.customId.split('_')[1]
            const tier = interaction.fields.getTextInputValue('tier_nome')

            const guild = interaction.guild
            const member = await guild.members.fetch(userId)

            let roleId
            let categoryId

            if (tier.toLowerCase() === 'ruby') {
                roleId = ROLE_RUBY
                categoryId = CATEGORY_RUBY
            }
            if (tier.toLowerCase() === 'platina') {
                roleId = ROLE_PLATINA
                categoryId = CATEGORY_PLATINA
            }
            if (tier.toLowerCase() === 'diamante') {
                roleId = ROLE_DIAMANTE
                categoryId = CATEGORY_DIAMANTE
            }

            if (!roleId) return interaction.reply({ content: 'Tier inválido.', ephemeral: true })

            await member.roles.add(roleId)

            await guild.channels.create({
                name: `🎥-${member.user.username}`,
                type: ChannelType.GuildText,
                parent: categoryId,
                permissionOverwrites: [
                    {
                        id: guild.id,
                        deny: [PermissionsBitField.Flags.ViewChannel]
                    },
                    {
                        id: member.id,
                        allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages]
                    },
                    {
                        id: STAFF_ROLE_ID,
                        allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages]
                    }
                ]
            })

            await interaction.reply({ content: 'Streamer aprovado e configurado.', ephemeral: true })
        }
    }

    if (interaction.isButton()) {

        if (!interaction.member.roles.cache.has(STAFF_ROLE_ID)) {
            return interaction.reply({ content: 'Você não tem permissão.', ephemeral: true })
        }

        if (interaction.customId.startsWith('aprovar_')) {

            const userId = interaction.customId.split('_')[1]

            const modal = new ModalBuilder()
                .setCustomId(`tier_${userId}`)
                .setTitle('Selecionar Tier do Streamer')

            const tierInput = new TextInputBuilder()
                .setCustomId('tier_nome')
                .setLabel('Digite: ruby, platina ou diamante')
                .setStyle(TextInputStyle.Short)
                .setRequired(true)

            modal.addComponents(
                new ActionRowBuilder().addComponents(tierInput)
            )

            await interaction.showModal(modal)
        }

        if (interaction.customId.startsWith('recusar_')) {
            const userId = interaction.customId.split('_')[1]
            const member = await interaction.guild.members.fetch(userId)
            await interaction.reply({ content: `Registro de ${member.user.username} recusado.`, ephemeral: false })
        }
    }

})

client.login(TOKEN)
