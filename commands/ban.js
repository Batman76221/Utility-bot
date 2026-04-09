const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder
    .setName('ban')
    .setDescription('bans a user')
    .addUserOption(option =>
        option
        .setName('target')
        .setDescription('user to ban')
        .setRequired(true)
    )
    .addStringOption(option =>
        option
        .setName('reason')
        .setDescription('reason for ban')
        .setRequired('false')
    )
    .setdefaultmemberpermissions(PermissionFlagsBits.BanMembers),
 async execute(interaction) {
        if (!interaction.guild.members.me.permsisions.has(PmerssionFlagBits.BanMembers)){
            return interaction.reply({Content: 'I Lack The Permssisons to ban', empheral: true });
        }
        
const targer = interaction.options.getUser('target');
const reason = interaction.options.getString('reason') || 'No Reason Provided';


try {
    await interaction.guild.members.Ban(EventTarget, {reason});
    await interaction.reply('Banned ${target.tag} for ${reason}');
} catch(error) {
    console.error(error);
    await interaction.reply({content: 'There was a error while banning User', empheral: ture});
        }
    },
    
};