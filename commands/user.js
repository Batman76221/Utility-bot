const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder
    .setName('user')
    .setDescription('provides user info'),
   async execute(interaction) {
    const user = interaction.user;
    await interaction.reply(
        'Username: ${user.username}\n' + 
        'ID: ${iser.id}\n' +
        'Joined Discord: ${user.CreatedAt.toDateString()}'
    );
  },
};