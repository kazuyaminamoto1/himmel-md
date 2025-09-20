const fs = require('fs');
const chalk = require('chalk');
const moment = require('moment-timezone');
const { pickRandom } = require('./function');

async function setTemplateMenu(himmel, type, m, prefix, setv, db, options = {}) {
	const hari = moment.tz('Asia/Jakarta').locale('id').format('dddd');
	const tanggal = moment.tz('Asia/Jakarta').locale('id').format('DD/MM/YYYY');
	const jam = moment.tz('Asia/Jakarta').locale('id').format('HH:mm:ss');
	const ucapanWaktu = jam < '05:00:00' ? 'Selamat Pagi 🌉' : jam < '11:00:00' ? 'Selamat Pagi 🌄' : jam < '15:00:00' ? 'Selamat Siang 🏙' : jam < '18:00:00' ? 'Selamat Sore 🌅' : jam < '19:00:00' ? 'Selamat Sore 🌃' : jam < '23:59:00' ? 'Selamat Malam 🌌' : 'Selamat Malam 🌌';

	let total = Object.entries(db.hit).sort((a, b) => b[1] - a[1]).slice(0, Math.min(7, Object.keys(db.hit).length)).filter(([command]) => command !== 'totalcmd' && command !== 'todaycmd').slice(0, 5);

	let text = `╭─⬣「 *TOP 5 COMMANDS* 」\n`;
	if (total && total.length >= 5) {
		total.forEach(([command, hit]) => {
			text += `│ ⬡ ${prefix}${command} : ${hit} hits\n`;
		});
		text += `╰─⬣`;
	} else {
		text += `│ ⬡ ${prefix}ai\n`;
		text += `│ ⬡ ${prefix}brat\n`;
		text += `│ ⬡ ${prefix}tiktok\n`;
		text += `│ ⬡ ${prefix}cekmati\n`;
		text += `│ ⬡ ${prefix}susunkata\n`;
		text += `╰─⬣`;
	}

	if (type == 1 || type == 'buttonMessage') {
		await himmel.sendButtonMsg(m.chat, {
			text: `Halo @${m.sender.split('@')[0]}\n` + text,
			footer: ucapanWaktu,
			mentions: [m.sender],
			contextInfo: {
				forwardingScore: 10,
				isForwarded: true,
			},
			buttons: [{
				buttonId: `${prefix}allmenu`,
				buttonText: { displayText: '☰ ALL MENU' },
				type: 1
			}, {
				buttonId: `${prefix}sc`,
				buttonText: { displayText: 'SCRIPT' },
				type: 1
			}]
		}, { quoted: m });

	} else if (type == 2 || type == 'listMessage') {
		let profile;
		try {
			// Mendapatkan foto profil pengguna untuk thumbnail
			profile = await himmel.profilePictureUrl(m.sender, 'image');
		} catch (e) {
			profile = fake.anonim;
		}

		await himmel.sendButtonMsg(m.chat, {
			// Menambahkan gambar header utama
			image: {
					url: profile
			},
			text: `Halo @${m.sender.split('@')[0]}\n` + text,
			footer: ucapanWaktu,
			mentions: [m.sender],
			// Menambahkan contextInfo dengan externalAdReply
			contextInfo: {
				forwardingScore: 10,
				isForwarded: true,
				externalAdReply: {
					title: options.author,
					body: options.packname,
					showAdAttribution: false,
					thumbnail: fake.thumbnail, // Thumbnail menggunakan foto profil pengguna
					mediaType: 1,
					previewType: 0,
					renderLargerThumbnail: true,
					mediaUrl: my.gh,
					sourceUrl: my.gh,
				}
			},
			buttons: [{
				buttonId: `${prefix}allmenu`,
				buttonText: { displayText: '☰ SEMUA MENU' },
				type: 1
			}, {
				buttonId: `${prefix}sc`,
				buttonText: { displayText: 'SCRIPT' },
				type: 1
			}, {
				buttonId: 'list_button',
				buttonText: { displayText: 'PILIH MENU' },
				nativeFlowInfo: {
					name: 'single_select',
					paramsJson: JSON.stringify({
						title: 'List Menu',
						sections: [{
							title: 'Pilihan Menu',
							// Menambahkan emoji pada setiap title
							rows: [
								{ title: '📜 All Menu', description: 'Menampilkan semua daftar menu bot.', id: `${prefix}allmenu` },
								{ title: '🤖 Bot Menu', description: 'Menampilkan menu tentang informasi bot.', id: `${prefix}botmenu` },
								{ title: '👥 Group Menu', description: 'Menampilkan menu khusus untuk grup.', id: `${prefix}groupmenu` },
								{ title: '🔍 Search Menu', description: 'Menampilkan menu untuk pencarian.', id: `${prefix}searchmenu` },
								{ title: '📥 Download Menu', description: 'Menampilkan menu untuk mengunduh file.', id: `${prefix}downloadmenu` },
								{ title: '📜 Quotes Menu', description: 'Menampilkan menu berbagai kutipan.', id: `${prefix}quotesmenu` },
								{ title: '🛠️ Tools Menu', description: 'Menampilkan menu alat bantu.', id: `${prefix}toolsmenu` },
								{ title: '🧠 AI Menu', description: 'Menampilkan menu berbasis kecerdasan buatan.', id: `${prefix}aimenu` },
								{ title: '🕵️ Stalker Menu', description: 'Menampilkan menu untuk stalking sosial media.', id: `${prefix}stalkermenu` },
								{ title: '🎲 Random Menu', description: 'Menampilkan menu dengan konten acak.', id: `${prefix}randommenu` },
								{ title: '🌸 Anime Menu', description: 'Menampilkan menu khusus pecinta anime.', id: `${prefix}animemenu` },
								{ title: '🎮 Game Menu', description: 'Menampilkan menu untuk bermain game.', id: `${prefix}gamemenu` },
								{ title: '😂 Fun Menu', description: 'Menampilkan menu untuk hiburan.', id: `${prefix}funmenu` },
								{ title: '👑 Owner Menu', description: 'Menampilkan menu khusus untuk owner.', id: `${prefix}ownermenu` }
							]
						}]
					})
				},
				type: 2
			}]
		}, { quoted: m });

	} else if (type == 3 || type == 'documentMessage') {
		let profile;
		try {
			profile = await himmel.profilePictureUrl(m.sender, 'image');
		} catch (e) {
			profile = fake.anonim;
		}
		const menunya = `
${ucapanWaktu}

┏━⬣「 *USER INFO* 」
┃ ⬡ *Name* : ${m.pushName ? m.pushName : 'Tanpa Nama'}
┃ ⬡ *ID* : @${m.sender.split('@')[0]}
┃ ⬡ *Status* : ${options.isVip ? 'VIP' : options.isPremium ? 'PREMIUM' : 'FREE'}
┃ ⬡ *Limit* : ${options.isVip ? 'Unlimited' : db.users[m.sender].limit}
┃ ⬡ *Money* : ${db.users[m.sender] ? 'Rp' + db.users[m.sender].money.toLocaleString('id-ID') : 'Rp0'}
┗━━⬣

┏━⬣「 *BOT INFO* 」
┃ ⬡ *Bot Name* : ${db?.set?.[options.botNumber]?.botname || 'himmel Bot'}
┃ ⬡ *Developer* : @${'0@s.whatsapp.net'.split('@')[0]}
┃ ⬡ *Owner* : @${owner[0].split('@')[0]}
┃ ⬡ *Mode* : ${himmel.public ? 'Public' : 'Self'}
┃ ⬡ *Prefix* : ${db.set[options.botNumber].multiprefix ? '「 MULTI-PREFIX 」' : '「 ' + prefix + ' 」'}
┗━━⬣

┏━⬣「 *TODAY* 」
┃ ⬡ *Hari* : ${hari}
┃ ⬡ *Tanggal* : ${tanggal}
┃ ⬡ *Jam* : ${jam} WIB
┗━━⬣
`;
		await m.reply({
			document: fake.docs,
			fileName: db?.set?.[options.botNumber]?.botname || 'himmel Bot',
			mimetype: pickRandom(fake.listfakedocs),
			fileLength: '999999999999',
			pageCount: '999',
			caption: menunya + text,
			contextInfo: {
				mentionedJid: [m.sender, '0@s.whatsapp.net', owner[0] + '@s.whatsapp.net'],
				forwardingScore: 10,
				isForwarded: true,
				forwardedNewsletterMessageInfo: {
					newsletterJid: my.ch,
					serverMessageId: null,
					newsletterName: 'Follow For More Information'
				},
				externalAdReply: {
					title: options.author,
					body: options.packname,
					showAdAttribution: false,
					thumbnailUrl: profile,
					mediaType: 1,
					previewType: 0,
					renderLargerThumbnail: true,
					mediaUrl: my.gh,
					sourceUrl: my.gh,
				}
			}
		});
	} else if (type == 4 || type == 'videoMessage') {
		m.reply(`Tampilan video belum diatur. Silakan tambahkan sendiri.`);
	} else {
		m.reply(`${ucapanWaktu} @${m.sender.split('@')[0]}\nSilakan gunakan ${prefix}allmenu untuk melihat semua menu yang tersedia.`);
	}
}

module.exports = setTemplateMenu;

let file = require.resolve(__filename);
fs.watchFile(file, () => {
	fs.unwatchFile(file);
	console.log(chalk.redBright(`Update ${__filename}`));
	delete require.cache[file];
	require(file);
});
