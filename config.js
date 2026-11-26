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
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VU25KiSBT8l3rVGBBQkIiOWEAQsFUU7xvzUEIBpdysKlCc8N83sKcvD7sTvW/FoSJPnsw89QvkBaZoghqg/gIlwTVkqD2ypkRABXoVRYiALgghg0AFeOa+4mR4tJE/V5IDxqsiW09OWYcL2FowRsfL+NqzDDrO6At4dEFZHVMc/AFwFp/2+pDsuYoXBjTeKfbteso3Eqmd48U6ulbZb/qX041tnRfwaBEhJjiPzTJBGSIwnaDGg5h8jz51yrTgRlURzJUjFPxl02i6lXkQ96mAJzM8jZz7KPBRJn2Pvouz7evS3azTk57OK+54DsLtnD/qnc1sKyxFbR8NPadgwt18o09xnKPQCVHOMGu+rTvvdnRG1l4yDad7A8UNse68PjXjBhI33p+suA6S6uSuhOv3iMv4fnalXT5d2ctbRESuGS0qqBB5P9IHosTcV4vf7pDJr65fiXvkPSvn/6P7ZGSsDkw+DLNXEe5mVVEm/XMnIJwQHZyo8vdr5Yhqb27ZyvfoW/XYvsmvsXkjlN/1jqGkEGl2sKzkdjohV3KUHcplIzH58yd9yCryJ5b+JdCnuL91OW0LQ97OEu4eUN5Ec8+zms0lMpNMS0fKgtPNUr+Ig91KOCJF7B3Om13HNcThxhk0nBxCxUg4Zb8pNw2OX54TnVHjhEDtPbqAoBhTRiDDRf6s8UIXwLD2UUAQe8oLdmv+xjhiXIblsq/Xie3P7vnghlBz6SlGtlv43jKYTvMeLl5AF5SkCBClKLQxZQVppohSGCMK1L9/dkGObuzNuLad2OuCCBPK1nlVpgUM3119/wmDoKhy5jd5YLQHRIDKf5YRYziPaatjlUMSJLhGRgIZBWoEU4o+JkQEhUBlpEIfW2sUYSv8yu7JymElgy7InobgEKhAECWFHyqyoIiKoAr9v+iPa4sLy/JHjhjogvR5r8/LA1nsC6KgCIrYXmzrjw+GLWCIGMQpBSownE4qBtQ0PXmWD+PxWDNjzYg18DnRezTepJf97aSwaxRypnYw0SbycG2GuI6222rjnurkOm/2N0J7+vTlX0CACkJh5kdprRnQnR8cOxnbW435mSNn43A+QcEKXmA4GtaH2L035/B0mWGpE+lnKM2b4SUiprfMAypvbU9b5GnMWaI+HrU56oIQ1ThAX5ttanonW2WXlgdPsuvgOpHHsZcRamSLc2lVm2RdTazhbBoW3uvFw0UkujdvvnG1ezNapo7VT3d3vJ8jUrgTP1pOzEBKrm+hfS5N+vuxws84tV61nxFGz93PYevgN7x7Y95mjH90v4D8fk7+YyV1xKf4ostiHt208dJOd3eJ3Ow9EXspSf29LAUjmk2hPFuswOPxswvKFLKoIBlQAcxDUuAQdAEpqja0Th4Vf2hmGFNntIiddvQUUqZ9LsIKZ4gymJVA7cnD/kDheV54/APmwlMFPgcAAA==', //Paste your session here 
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
  
