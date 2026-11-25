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
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VVy46jRhT9l9raGsA2T6mlAYwxxviJn9EsCiigmqehwMYjf0A2Wc4uy1aURZS/yH/MNqt8QoR7enoWyaSzq7qgc8+959xbH0Ga4RKZqAHSR5AXuIYEtUfS5AhIQKl8HxWgCzxIIJCANp73llVSn45kRw4nnlM2k8Nq2huPz5BBUycaMlVFjcvFvnwAty7IKyfG7ncAlR5VLA65PhBzdS1TNN6yBtZxtfKJ1g/jUYeKLoWSd+p1C9giQlzgNNDyECWogLGJmgXExdvon0whH/hWPqjM6yIr+sa5Ds4jii7G1J4cKIc/xtdQHc1I9Eb6m60+KobQUFbzur/s8RlJNhNh79Ynspan7L7TjCwXYWg8Hp7plzhIkWd4KCWYNG/ue2Pk3PUaItG1fVbgz+vlJNLgVq+X2Wo7mNkHPBPLiS3AkfA24vTsMMlrSlAv/elc1LVAEDQ+rA+mvNypK7k2ywGbjnl1/2h8S3xRvHgl+j99t6xLZ7xN7Wxpu4tUd7OIsvVtjRMmZBNzPeLQwg/XZ+SO3LfRj48CUvo2jJooL2W+H5Q+K1s2L/urDVPUnDzHJLFLkd4NXulDUhXfY1l501q3bFpM+8qoSKf6Jn9ktt5qJi87Yz7dP4rKqY+NYy8qDkeBkTXP4q7xMI4m4jKcBLpozC4O22TVMjP9xU4LJoKpBg/3iiLUGB6QmFsXFCjAJSkgwVl6jzFdAL16jdwCkXt3wSa0gvMFn8xHh2s6+uhEH8XLkQ7YHjLP4Xm5n47HZjyb7AbCA+iCvMhcVJbIG+OSZEVjobKEASqB9MOHLkjRhTzr1mbrM13g46Ikm7TK4wx6L6K+fISum1UpWTepq7YHVACJfg0jQnAalG0bqxQWbohrpIaQlEDyYVyirwWiAnlAIkWFvg6tmnlt32erpTDQ9yroguSuB/aABFhhwHA0LwgcLUrc+/LduUWFef4uRQR0QQrbn8FfP396+vzLj398+vP33z7/9PT516cL6IL4DsH3BrTIskKf7vECJ3Hv2/DtK/c2lYcIxHEJJKAap0MHGUPN2vGJGOi6rAWyGsjgtdYXzzyLsnDmq6Mvjnoaa9Xno2UcK1bpPLKNs/P7HX47joSioXLuUXUf/gEESADz3lzJzmYQxZcpoRg4aULXquv0Yk2yax3miy0JHSaGyhDpnVPBUpQ5OJbQCjfDXMkSyuHtK58m15O3vOTqkHZIqcoPbTYP1dhF3yYzetue5xyXbKTxFSfkC3Ucuo5yoZgE11lSTqapUV8Dz/SEjSbXxwppoyAgsT7nHAVBrU5PnH9ZB3sU9MUtO86H070iP7v5Pk3xly2G70ZrVWyvPkb3pfBFrv9S9Zl36z361v0G4suW+bdXw+5do92eWnnh3J4Kuq3qTrX0s46bMKlIVcyKXZhCzaHsnILb7UMX5DEkflYkQAJl4kDQBUVWtU42Uj/7TiZVMQxVDmZt1TEsifw6HTZOUElgkgOJ4UWWY3oMzd3+Bgj+TZpSBwAA', //Paste your session here 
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
  
