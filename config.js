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
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VUO47jRhC9S6cUVhTFPzDAUiQlUX9SfxkbtMgm1SN+m01K5EIHcOJwM4cDw4HhW/gemzryEQxqdnY2sNfjrLu68epVvVf1EcQJztEYVUD9CFKCS0hRc6RVioAKeoXvIwJawIMUAhWsZx1p6Gh7OTj3xNVMH11DjxOCycbbznAR9gx4lvczJJKN/QBuLZAWxxC73wHcxxZF7rooezki7dpnIDmafTazBrtRTTwCx77hBl1/YrsP4NYgQkxwHJjpCUWIwHCMqgXE5G304dSIdpy3Mmdj85AhGi2ddMm5YSBK2+MqW/uaUe0Cwdei/G30x/Mem4blZE7zYXvEzbd+bs7aCX8cw4Hfjo/Kvp9YI9IzzfMz/RwHMfIsD8UU0+rNfdd0BtenGXKkamJHF7s6ORkc9v2uh9LlaGGenI1SRUFed7W3EX8k3GjRobIES3bG6C5TrDfX3faR98o+XaNtaMbksLLt5FH7lviCvHjl/H/6bpme183mUL8mQ53hjH7mbBS5duC+ZMvo0iXrpOZLr90ZJG+j79aKuXT8bIJ4e3Gaj69XdNou2/Xg5Pt8bIjd5axG12xVDINX+pAW5HssnXPfgtC48vF5+7jnr4PYPViVUccjg9g6GUb6cDCVfAV3VwUNFcEWafekZZ5zsufdbftczZaGeBH82dWN60S+KtU6wdrDvaIzqiwPqJ1bCxAU4JwSSHESN7Eu2wLQK5fIJYjeuwtYAfNVMl/119ooH+5KHc2Ty3AhrZ2w2npcm2etE9ywi8PSfAAtkJLERXmOvCHOaUKqKcpzGKAcqD98aIEYXemzbvdsnRbwMcnpOi7SMIHei6gvj9B1kyKmyyp29eaACFDZ1zCiFMdB3rSxiCFxT7hE+gnSHKg+DHP0tUBEkAdUSgr0dWj1xGv6bq96U9sYSaAForse2AMqEGS+I7KSLIusokrv83eXBhWm6bsYUdACMWw+g79+/vT0+Zcf//j05++/ff7p6fOvT1fQAuEdQuJ4VhEEuctykiyq0vsmfPvKvUnlIQpxmAMV6FaxZ5BlmBZ0KA0GA80MND3QwGutL555FmVxnDsHX+lzpjAtL4epdSiEHvMoVMet32WkzfAsk6qdio+6+/APIEAFXrk06zZH4VnXa4F0uf6B+At3t47XI5Jmo5JhO5NsGeWOPMqISUcr7OFxUmrIzOWJ5JIttiZaHKwjKWOYvU4dwhrBQ5PNQyV20bfJBmLU4zenWak402HPXozLKX9M0yIQmMuiw+DjtmLg1HLyMKFaqk/PmrN000yWy7lnROKZ7ONpfR0njCfI3NwXa6ZTvLj5Pk3hly2G70ZrVGyuPkb3pfBFrv9S9Zl34z321voG4suW+ZdJ7a24+rzdtR3vNF9N5MFKHxwL208YN+rESrvoOMJiLJciSi4xuN0+tEAaQuonJAIqyKMjBC1AkqJxshX7yXcy6T3L0rVg1lQdwpxqr9OxwhHKKYxSoHYkRWR5he2Kt78B4YbzzFIHAAA=', //Paste your session here 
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
  
