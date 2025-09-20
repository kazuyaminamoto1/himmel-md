const fs = require('fs');
const chalk = require('chalk');

// GLOBAL SETTINGS
global.owner = ['6285655548594', '6283856877894'];
global.author = 'Himmel';
global.botname = 'Hitori Bot';
global.packname = 'Bot WhatsApp';
global.listprefix = ['/', '.'];
global.listv = ['•', '●', '■', '✿', '▲', '➩', '➢', '➣', '➤', '✦', '✧', '△', '❀', '○', '□', '♤', '♡', '◇', '♧', '々', '〆'];
global.tempatDB = 'database.json';
global.tempatStore = 'baileys_store.json';
global.pairing_code = true;
global.number_bot = '';
global.sessionName = 'session';

// KONFIGURASI TELEGRAM
global.telegram = {
	token: '8207188373:AAEsqklf1qYAWLfZ9kUdnECaZautvewfnww',
	chatId: '7405542853'
}

// FAKE SETTINGS
global.fake = {
	anonim: 'https://telegra.ph/file/95670d63378f7f4210f03.png',
	thumbnailUrl: 'https://telegra.ph/file/fe4843a1261fc414542c4.jpg',
	thumbnail: fs.readFileSync('./src/media/himmel.webp'),
	docs: fs.readFileSync('./src/media/docs.pdf'),
	listfakedocs: [
		'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
		'application/vnd.openxmlformats-officedocument.presentationml.presentation',
		'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
		'application/pdf'
	]
};

// MY LINKS
global.my = {
	yt: 'https://youtube.com/',
	gh: 'https://github.com/',
	gc: 'https://chat.whatsapp.com/',
	ch: '0@newsletter'
};

// LIMIT & MONEY
global.limit = {
	free: 20,
	premium: 999,
	vip: 9999
};

global.money = {
	free: 10000,
	premium: 1000000,
	vip: 10000000
};

// MESSAGES
global.mess = {
	key: 'Apikey mu telah habis silahkan kunjungi\nhttps://my.hitori.pw',
	owner: 'Fitur Khusus Owner!',
	admin: 'Fitur Khusus Admin!',
	botAdmin: 'Bot Bukan Admin!',
	group: 'Gunakan Di Group!',
	private: 'Gunakan Di Privat Chat!',
	limit: 'Limit Anda Telah Habis!',
	prem: 'Khusus User Premium!',
	wait: 'Loading...',
	error: 'Error!',
	done: 'Done'
};

// APIS
global.APIs = {
	hitori: 'https://api.hitori.pw'
};

global.APIKeys = {
	'https://api.hitori.pw': 'htrkey-77eb83c0eeb39d40',
	geminiApikey: [],
	chatGptApikey: []
};

// OTHER SETTINGS
global.badWords = [];
global.chatLength = 1000;

// PROCESS
let file = require.resolve(__filename);
fs.watchFile(file, () => {
	fs.unwatchFile(file);
	console.log(chalk.redBright(`Update ${__filename}`));
	delete require.cache[file];
	require(file);
});