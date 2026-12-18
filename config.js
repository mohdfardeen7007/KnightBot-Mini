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
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VVyZKjOBD9F13taC9sxhEVMYAXNhtsvGBPzEEGAcIgNmGMO/zvE7i6uvow01PDSUiKzJcv30t9ByTDFTJQC6bfQV7iG6SoW9I2R2AK5DoIUAn6wIcUginwrAGTP5wJvha39Z5BN0LofZKaR+Fc18mIpJcQ1rfFySfeG3j2QV5fEuz9JqASnJJbwyzY0VbKuDrIN1xIhv5ev4fcuMztiGgHzHssbPZv4NlFhLjEJJznEUpRCRMDtTbE5dfg99a9kz4fOHQ2Os48sR7MKs1khRVacO3AU+W9eWotzivIfPg1+EYhSVZzQap/JmIcna424TM+588xjsyM19zDzZ3Ay0x3ru/wKxwS5Gs+IhTT9su8G9pmxhFrqyaZWjurhI0QPNpyNlvdN57hDt3YuT02Oj0uw68BvxMnUbImSAeB7YlKs0wbtnH5tD7qwu3sOlvTTXoPrwnI6Vfgdvmhlev/4X2vNIlOR3jSMyvPY4MsPux0POsxa92oxr62mBx6+8yKZVJ9Df7ERvXuPBN55JgssoYkHbhbs3FmPWtdaJUgNUfjrob5Wqo+4UNal79DKT6gYbYBVLL1kjvo98XaV0WWJXG0mtRHM7+Yd9SKClnx88dsQS42sbdcrkksPS1Ze3+FK7jpmUW5WS5Nq4g9l7nvZs3bq6IrajUfTEfPPihRiCtaQooz0u0J4z6A/s1BXonoi13gF4dA1m18sNqeM47YG5PqKd2p23XSiuRS5INYSu732F5lb6AP8jLzUFUhX8UVzcp2haoKhqgC0z//6gOC7vS9b102ZtQHAS4ruid1nmTQ/2jqxyH0vKwm1GmJp3QLVILp8HMbUYpJWHU01gSWXoRvSIkgrcA0gEmFfhaISuSDKS1r9NO0SuZ3vJ8dRje36gT0QfrqB/Y79kfChB+OmeF4zE054Y/qW9OFhXn+jSAK+iB5XRsJzIgZikOG5SbD95vdwfMnwi6gjyjESdXNF4u36EVbzLXe5ipel0tpHkpKKIHPij6U8U49s9fKYxGwWmj6rSFfWW6CV7LNjOs9Wto2vcqnzBVMSofzt38I0mnz4LjYuIRhOAjX4qp0tvpDM90HRNlM1ZfymONZVkiOa52v6aS4n8O7SlaPY9OqBw+ph9EKryIY7w77q3SVkDx39UCW3rpsPrphD/2azDDqRyQgNYGavIF7iR70yNpynK/CeXsy3CIJjG1sVF7F7Y7s2MCKh9OiwLrc42NUcCnrxKQ4iWoRh4NDtWHlaDDbvGv25Znkx6zCLzl1vep+A4xe1iew6+B/9+4deCex4bP/S4wfw+RfDCn7I8UYFaSnaArj4fBsWYEWSztRLBM1ih/CWToai14rXHwZPJ9/9UGeQBpkZQqmABK/zLAP+qDM6k6zGgmy371E0lCTN2HcVZ7AikqfPtjhFFUUpjmYjgRR4IQxP570QdpKee5QSD/sA6Tusx0bPP8GojMw6FkHAAA=', //Paste your session here 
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
        autoDownload: false,
        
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
      telegram: '8834454929:AAFObZTD28Aa4w7fh3FbpPcZyPlPIkyi5ew' // @BotFather token — required for .tg / .tgsticker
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
  
