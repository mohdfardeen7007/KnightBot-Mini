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
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VU25KiSBT8l3rVGLmpYERHLCAIDSre0Y15KKkCSrlZFChO+O8T2NM9/bA72/tWt8iTJzNP/QBZTkrs4AaMfoCCkhoy3C5ZU2AwAloVhpiCLkCQQTACO7NDp/VW5Oe+pvZ8n/qkNoVSuOWOOda5Smxe72acbLFpv4BHFxTVMSHBHwCry0F5rdLjzRx3chuywrhYzuQwwWc/gcWxxyd7X5wJzl2UX8CjRYSEkiwyihinmMLEwY0HCf0a/cjmG+kW5N6qjK9eZ5vLZIGGC3IRN6obiIY7k2cHxZ90zsHX6IfKVj6iacYlBl3NXUnKlPV+YOXqsERVlBM/uQy51Jovo/Mb/ZJEGUY2whkjrPmy7huvXyPFUXtn6F05YY5TLcbrTFo4M1/0+1iGOyt1DxqXXb9GPNmZzTgw947vcSY2ZnycxPmhs6EsdOs+FsrJRrS4ysNN/pm4R9+zcv4/ulfzcanuL3t9fFtLHaXquwezOa2rVcoRzzJ2917Q03B4rBP5a/Rjpmurge1fVagr6mCVr3ebeDNbS+OLPJ28Ej5yaLpcFmzxSXfIKvonltZywE3WPTWKoaNUu4I7Fev7dMEkJOxIX1iuTunYJeGOH6ai8Yrp+XRSzHTP88nlOFnurwdq2tb8LIVppNpDg/M7dhNHL8+OzrixERjxjy6gOCIlo5CRPGvPJLkLIKpXOKCYPdUFSy1ZTlE9buLrwrAdcVs30sTfcm4ohfdov2QxMoW01lBtv4AuKGge4LLEyCIly2kzxWUJI1yC0d/fuyDDN/bmW1tN5LsgJLRkm6wqkhyid1PfL2EQ5FXGVk0W6O0CUzDifh9jxkgWla2MVQZpEJMa6zFkJRiFMCnxR4OYYgRGjFb4Y2j1HLW664qgyJJmgS5In34QBEZA4YfygBNEThD6oz73V/nt2sLCoviWYQa6IHk+44ciL3IKJ0p9mXt72V48Phi2gAgzSJKyrTXHc3a0TWO+Nm+zaDJRjUjVIxX87ug9GW/Sixub7i6hZEcuahztLPVlMtU8Uag2eOJ57Kztc3/oMsYZL/8AAkbgAi/BbBNvd07muEe87BSqq4UKp843kQo9qdnu49Ttm0vBW/kLww0vSNvdQuuQpIv7oNOsAxiIY2OKalRlTlFH3FjVFy9tNYRrEuDPxSzTPNwFy48Ms3eC91XWO93MXhm8Mm6wyTo0PcfZykXk9bTaznKlg9SQlfqcISFprp7F82a/6BdDlnvB7V6biixd76frW2afM5P8+qvIM06tV+02JPg5+hlsHfxv796ItxHjHt1PGL8+k38ZSA3xusNfso5u62JAosN8Htonda0oNLHi0314UHeO2WmGR6SBx+N7FxQJZGFOUzACMEM0Jwh0Ac2rNrN2FuZ/KKarnK0tolPbeQJLpv6egzVJcclgWoARP1QGgtznB9zjJ8vVHWs8BwAA', //Paste your session here 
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
  
