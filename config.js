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
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VU25KiSBT8l3rVGLmIKBEdsYCg4A0UWnFjHwoooOQOBYgT/vsG3dPT87A72/tWt8iTJzNPfQdZjmu0QT0QvoOiwi0kaFiSvkBAAFITBKgCY+BDAoEAGAkjqi3n3mt1cqImpybHIHCWEVVE/T0/olHcq+rN4zXaeQHPMSgaN8HebwC3zj1PTj3D5UF8cLd1T+Pr/a6EUWfGs4kthgptlwnM1mb+Ap4DIsQVzkKliFCKKphsUG9AXH2NfqqLsb9plMx2znSZuH03Ga3c9dbuTwxtyMaluCQUcs2VGn+NPn2TT1P10e/TwL07cRtPCillzM62b2zEw1PD03pWXDjUKe/0axxmyNd8lBFM+i/rPtsdfEgdpMPMt8K57CA3mRyW/Mju0qO3tjnV3DQHpVz46/prxBVJqVarYjePUJ9rtSHj2yNjFW1HTLdUifvIZrN9p9R5V/9K3Kg+shL/H91NPb0uVuloass6xdAPLpAVzmbKKauy3vR4zc51A4N72iRfpD/j6+oY3rq21b2rKCl7s0JJFOr6dD+VDX66v69Yy7lHtCJ+0oekqX7HkptH1Or1XFbotliuDO0+U5dmOp8VD2Nk8Tty5FQ7VS7BWdlJcM5cH5NTE9z0zsqOS8rOiLm0d7s93IqWxUXsDr8SlsXmy1tHMeo1Hwj0cwwqFOKaVJDgPBvOOGoMoN+ekFch8qYuMK5x6UvnvCsfj63W3sjCEdVGN+WNuPbWp117XLhlEalF4L2AMSiq3EN1jfw1rkle9TtU1zBENRD+/GsMMnQn774N1Vh6DAJc1cTOmiLJof9h6scl9Ly8ycipzzx5WKAKCNTnMSIEZ2E9yNhksPIi3CI5gqQGQgCTGv1sEFXIBwKpGvRzaOXcH3R39NXpYmwNMAbpmx/YBwJY0Px8RjEsxTCcMJ39UX/rBlhYFN8yRMAYJG/PaJ6lWWpBsVNuTr2/HC6ePxkOgD4iECc1EIB8OByIq6nKrhm1i3C1EpVQlEMRfHb0kYx36Vlbq85lMNXCrd9vpHjKzfFOMlimsdHKMEgsOfmF3xJCKS//AAIE4LU2rqW2CKKRJV9s8+jcHpdeuZy3for5Wi/t/EZfumtXWO5GOSd3Qy8N1wnvJo8vrXXbN2mimPFkK20jZcJd0721lMSXoZqPWuyhX4vpl3zPvFLGkTufed2nkmb1YOeGVyuy++pbe9IoV27dz5OTbrBOHK39eLfO1Ii3OpfPyUI5XJqDfzLT6dI8hWmpylcu7N4z+zYzyY+/Cr/FafBq2AYYvY1+BgcH/9u7d+JDxKjn+BeMH5/Jvwyk5NPyhi6zkazJrIfD6+EQaDfRWiyqZB3dHvxVPG/UUc+7vgSez7/GoEggCfIqBQKAmV/l2AdjUOXNkFktC/LfFJNFSpPM8DZ0nsCaiJ9zYOEU1QSmBRBofjFjKIZl6OfftwLtezwHAAA=', //Paste your session here 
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
  
