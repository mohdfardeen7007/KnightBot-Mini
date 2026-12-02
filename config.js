/**
 * Global Configuration for WhatsApp MD Bot
 */

module.exports = {
    // Bot Owner Configuration
    ownerNumber: ['919517641203'], // Add your number without + or spaces (e.g., 919876543210)
    ownerName: ['𝗔𝗆𝖻𝗋𝗈𝗌𝖾'], // Owner names corresponding to ownerNumber array
    
    // Bot Configuration
    botName: '𝗔𝗆𝖻𝗋𝗈𝗌𝖾',
    prefix: '.',
    sessionName: 'session',
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VUy46jRhT9l9ramjZgMEZqaQC/MH5gg21wNIsyFLhsDLiqAOORPyCbLGeXZSvKIspf5D9mm1U+IcI9PT2LZNLZVd0qnXvuPefejyBJMUUmqoDyEWQEF5Ch+siqDAEFaHkYIgKaIIAMAgVA67hkoj3vUP9C057eg+Fl1T3PVVODC2yVO7MXSKq184TjI7g1QZbvYux/B3DVHm9afUpiy6ayfWEunI6pq26W13KxGrXRziZxksmH45o+gluNCDHBSdTP9uiECIxNVFkQk7fRL82MjLGwye2LPB6svHzpJCFRO55QpotcDlkFj7NLZLpD+jb6cmez3JW+EYS76am82ngYH5NJK4oaUhHgU6a6Q/40FDcF7z3TpzhKUGAEKGGYVW/uuzrSiu5kdok3Z649y43uYHk9Iv40k9Zkzy1cet7wcayPlwPjbcSrjaG6/UTjVqEvkkWVLvst/zqLDUl0PZVHFi/zkiczR6XfErfIi1eO/6fvQ9NUU9M8lHwq5mZ7Lu2nbWKPujhM53Rk2rE1C82RYQxWrbfRD018TPTttrwMl5Ocu4Z8JshXIdBku2C0F53jnuXLY2eqG6/0IcvJ91jKJ9d0OVxizi4EstD25lbE01jL7Qu7VGV3IvuxZ61Ce5GvdbeDuHzvpZMcl/aAJoOO1eGTEXZMM46dskxnWkbcoFc+3is6osoIgMLdmoCgCFNGIMNpUsd4XmoCGBQ28gli9/YCP0i2+no1n6lXWWhrLloQv8XNu8Z+mFYLf23O1t4IHnKHRY+gCTKS+ohSFIwwZSmppohSGCEKlB8+NEGCLuxZuDqdwDVBiAllqyTP4hQGL6q+PELfT/OE2VXi6/UBEaC0XsOIMZxEtO5jnkDi73GB9D1kFCghjCn6WiEiKAAKIzn6OrV6GtSNd6RNu7vtdEATnO6C4AAoQJTbnNTqyLLU6irye/qurFFhlr1LEANNkMD6M/jr509Pn3/58Y9Pf/7+2+efnj7/+nQBTRDfITp8u9UVRVlo8R1ZUuT3dfj2lXudKkAM4pgCBehG5TWQ0etPhEvRjYZDtR+peqSC11pfTPMsirWbL7dhd8D3xWlRbqfGNhe1xkGsdptQaHTWo6NMqodMOuj+4z+AAAWsx3OXasU2LCvsrJB3GFueNULrvE+cfr4gUXgK89lVdizdQZaWmIPdcTb1ju0WP1TPhwHMuWjVH0V6mpCHyDrwZT/S1Mc6W4AK7KNvk3VhYem9hIwltyxn7nGMUdLj14erRfE43k/CrDEMt3AkYLgRz2RFGusLG295nudMu5gIqSCVHo3gocJBp5iezVQdqtGzne/jFH9ZY/hutFrF+hpidN8KX+T6L1Wfedfea92a30B8WTP/Mqqaw1+PG/dhGeznzkQeOvpwly/CtOGfuKT7kHNL0TLlQkJpmYDb7UMTZDFkYUpOQAH0tIOgCUia1042kjD9TiZdMwxdjWZ11TGkTH2dDgefEGXwlAGF63QlviXLgnD7G5vvMuFTBwAA', //Paste your session here 
    newsletterJid: '120363161513685998@newsletter', // Newsletter JID for menu forwarding
    updateZipUrl: 'https://github.com/mruniquehacker/KnightBot-Mini/archive/refs/heads/main.zip', // URL to latest code zip for .update command
    
        // Sticker Configuration
        packname: '𝗔𝗆𝖻𝗋𝗈𝗌𝖾',
    
        // Bot Behavior
        selfMode: false, // Private mode - only owner can use commands
        autoRead: false,
        autoTyping: false,
        autoBio: false,
        autoSticker: false,
        autoReact: false,
        autoReactMode: 'bot',
        autoDownload: true, // Auto-download social media links (insta/tiktok/pinterest/fb/x) without a command
        
        // Group Settings Defaults
        defaultGroupSettings: {
          antilink: false,
          antilinkAction: 'delete', // 'delete', 'kick', 'warn'
          antitag: false,
          antitagAction: 'delete',
          antiall: false, // Owner only - blocks all messages from non-admins
          antiviewonce: false,
          antibot: false,
          antibotAction: 'warn', // 'warn' | 'kick'
          anticall: false, // Anti-call feature
          antigroupmention: false, // Anti-group mention feature
          antigroupmentionAction: 'delete', // 'delete', 'kick'
          antigroupstatus: false, // Block group status posts
          antigroupstatusAction: 'delete', // 'delete', 'kick'
          antisticker: false, // Stickers not allowed in group
          antistickerAction: 'delete', // 'delete', 'kick'
          antibadword: false, // Block bad words in group
          antibadwordAction: 'delete', // 'delete', 'kick', 'warn'
          welcome: false,
          welcomeMessage: '╭╼━≪•𝙽𝙴𝚆 𝙼𝙴𝙼𝙱𝙴𝚁•≫━╾╮\n┃𝚆𝙴𝙻𝙲𝙾𝙼𝙴: @user 👋\n┃Member count: #memberCount\n┃𝚃𝙸𝙼𝙴: time⏰\n╰━━━━━━━━━━━━━━━╯\n\n*@user* Welcome to *@group*! 🎉\n*Group 𝙳𝙴𝚂𝙲𝚁𝙸𝙿𝚃𝙸𝙾𝙽*\ngroupDesc\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ botName*',
          goodbye: false,
          goodbyeMessage: 'Goodbye @user 👋 We will never miss you!',
          antiSpam: false,
          antiSpamAction: 'warn', // 'warn' | 'kick'
          antidelete: false,
          detect: false,
          chatbot: false,
          suppress: false, // Members get no command reply; owner and admins still can
          autosticker: false // Auto-convert images/videos to stickers
        },
    
    // API Keys (add your own)
    apiKeys: {
      // Add API keys here if needed
      openai: '',
      deepai: '',
      remove_bg: '',
      telegram: '9009049462:AAEze4-5Ot0xtFr0CYJjd9fSqQN_Pzd6LQU' // @BotFather token — required for .tg / .tgsticker
    },
    
    // KnightBot Mini media API (song/video/tiktok/facebook downloaders)
    // Optional backup host via YT_API_FALLBACK_URL (none by default)
    mediaApiUrl: (process.env.YT_API_URL || 'https://knightbotapi.stream').replace(/\/$/, ''),
    mediaApiFallbackUrl: (process.env.YT_API_FALLBACK_URL || '').replace(/\/$/, ''),
    mediaApiKey: process.env.YT_API_KEY || process.env.KNIGHT_API_KEY || 'knight',
    // KnightBot public API (reactions GIFs, etc.)
    knightApiUrl: (process.env.KNIGHT_API_URL || 'https://knightbotapi.stream').replace(/\/$/, ''),
    knightApiKey: process.env.KNIGHT_API_KEY || 'knight',
    princeApiUrl: (process.env.PRINCE_API_URL || 'https://api.princetechn.com').replace(/\/$/, ''),
    princeApiKey: process.env.PRINCE_API_KEY || 'prince',

    // Message Configuration
    messages: {
      wait: '⏳ Please wait...',
      success: '✅ Success!',
      error: '❌ Error occurred!',
      ownerOnly: '👑 This command is only for bot owner!',
      adminOnly: '🛡️ This command is only for group admins!',
      groupOnly: '👥 This command can only be used in groups!',
      privateOnly: '💬 This command can only be used in private chat!',
      botAdminNeeded: '🤖 Bot needs to be admin to execute this command!',
      invalidCommand: '❓ Invalid command! Type .menu for help'
    },
    
    // Timezone
    timezone: 'Asia/Kolkata',
    
    // Limits
    maxWarnings: 3,
    
    // Social Links (optional)
    social: {
      github: 'https://github.com/mruniquehacker',
      instagram: 'https://instagram.com/kngightbotmd',
      youtube: 'http://youtube.com/@mr_unique_hacker'
    }
};
  
