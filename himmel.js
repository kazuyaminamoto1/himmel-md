process.on('uncaughtException', console.error)
process.on('unhandledRejection', console.error)

require('./settings');
const fs = require('fs');
const os = require('os');
const qs = require('qs');
const util = require('util');
const jimp = require('jimp');
const path = require('path');
const https = require('https');
const axios = require('axios');
const chalk = require('chalk');
const yts = require('yt-search');
const ytdl = require('ytdl-core');
const cron = require('node-cron');
const cheerio = require('cheerio');
const fetch = require('node-fetch');
const FileType = require('file-type');
const google = require('googlethis');
const similarity = require('similarity');
const PDFDocument = require('pdfkit');
const webp = require('node-webpmux');
const ffmpeg = require('fluent-ffmpeg');
const speed = require('performance-now');
const didYouMean = require('didyoumean');
const { performance } = require('perf_hooks');
const moment = require('moment-timezone');
const translate = require('translate-google-api');
const PhoneNum = require('awesome-phonenumber');
const { exec, spawn, execSync } = require('child_process');
const { BufferJSON, WA_DEFAULT_EPHEMERAL, generateWAMessageFromContent, proto, getBinaryNodeChildren, generateWAMessageContent, generateWAMessage, prepareWAMessageMedia, areJidsSameUser, getContentType } = require('baileys');

const menfesTimeouts = new Map();
const menfesRequests = {};
const TicTacToe = require('./lib/tictactoe');
const { antiSpam } = require('./src/antispam');
const templateMenu = require('./lib/template_menu');
const { TelegraPh, UguuSe } = require('./lib/uploader');
const { toAudio, toPTT, toVideo } = require('./lib/converter');
const { GroupUpdate, LoadDataBase } = require('./src/message');
const { imageToWebp, videoToWebp, gifToWebp, writeExif } = require('./lib/exif');
const { cmdAdd, cmdDel, cmdAddHit, addExpired, getPosition, getExpired, getStatus, checkStatus, getAllExpired, checkExpired } = require('./src/database');
const { rdGame, iGame, tGame, gameSlot, gameCasinoSolo, gameSamgongSolo, gameMerampok, gameBegal, daily, buy, setLimit, addLimit, addMoney, setMoney, transfer, Blackjack, SnakeLadder } = require('./lib/game');
const { pinterest, wallpaper, remini, wikimedia, hitamkan, yanzGpt, mediafireDl, ringtone, styletext, instagramDl, tiktokDl, facebookDl, instaStalk, telegramStalk, tiktokStalk, genshinStalk, instaStory, bk9Ai, spotifyDl, ytMp4, ytMp3, NvlGroup, quotedLyo, youSearch, gptLogic, savetube, simi, Copilot, scrapeGuardianTalesNews, scrapeGuardianTalesNewsWithAPI, scrapeInstagramProfile } = require('./lib/screaper');
const { unixTimestampSeconds, generateMessageTag, processTime, webApi, getRandom, getBuffer, fetchJson, runtime, clockString, sleep, isUrl, getTime, formatDate, formatp, jsonformat, reSize, toHD, logic, generateProfilePicture, bytesToSize, errorCache, normalize, getSizeMedia, parseMention, getGroupAdmins, readFileTxt, readFileJson, getHashedPassword, generateAuthToken, cekMenfes, generateToken, batasiTeks, randomText, isEmoji, getTypeUrlMedia, pickRandom, convertTimestampToDate, getAllHTML, tarBackup } = require('./lib/function');

module.exports = himmel = async (himmel, m, msg, store) => {
	const botNumber = himmel.decodeJid(himmel.user.id);
	const ownerNumber = db?.set?.[botNumber]?.owner?.map(x => x.id) || owner;
	
	try {
		
		await LoadDataBase(himmel, m);
		await GroupUpdate(himmel, m, store);
		
		const body = ((m.type === 'conversation') ? m.message.conversation :
		(m.type == 'imageMessage') ? m.message.imageMessage.caption :
		(m.type == 'videoMessage') ? m.message.videoMessage.caption :
		(m.type == 'extendedTextMessage') ? m.message.extendedTextMessage.text :
		(m.type == 'reactionMessage') ? m.message.reactionMessage.text :
		(m.type == 'buttonsResponseMessage') ? m.message.buttonsResponseMessage.selectedButtonId :
		(m.type == 'listResponseMessage') ? m.message.listResponseMessage.singleSelectReply.selectedRowId :
		(m.type == 'templateButtonReplyMessage') ? m.message.templateButtonReplyMessage.selectedId :
		(m.type == 'interactiveResponseMessage' && m.quoted) ? (m.message.interactiveResponseMessage?.nativeFlowResponseMessage ? JSON.parse(m.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson).id : '') :
		(m.type == 'messageContextInfo') ? (m.message.buttonsResponseMessage?.selectedButtonId || m.message.listResponseMessage?.singleSelectReply.selectedRowId || '') :
		(m.type == 'editedMessage') ? (m.message.editedMessage?.message?.protocolMessage?.editedMessage?.extendedTextMessage?.text || m.message.editedMessage?.message?.protocolMessage?.editedMessage?.conversation || '') :
		(m.type == 'protocolMessage') ? (m.message.protocolMessage?.editedMessage?.extendedTextMessage?.text || m.message.protocolMessage?.editedMessage?.conversation || m.message.protocolMessage?.editedMessage?.imageMessage?.caption || m.message.protocolMessage?.editedMessage?.videoMessage?.caption || '') : '') || '';
		
		const budy = (typeof m.text == 'string' ? m.text : '')
		const isCreator = isOwner = [botNumber, ...ownerNumber].filter(v => typeof v === 'string').map(v => v.replace(/[^0-9]/g, '')).includes(m.sender.split('@')[0])
		const cases = db.cases ? db.cases : (db.cases = [...fs.readFileSync('./himmel.js', 'utf-8').matchAll(/case\s+['"]([^'"]+)['"]/g)].map(match => match[1]));
		const prefix = isCreator ? (/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@()#,'"*+÷/\%^&.©^]/gi.test(body) ? body.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@()#,'"*+÷/\%^&.©^]/gi)[0] : /[\uD800-\uDBFF][\uDC00-\uDFFF]/gi.test(body) ? body.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/gi)[0] : listprefix.find(a => body?.startsWith(a)) || '') : db.set[botNumber].multiprefix ? (/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@()#,'"*+÷/\%^&.©^]/gi.test(body) ? body.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@()#,'"*+÷/\%^&.©^]/gi)[0] : /[\uD800-\uDBFF][\uDC00-\uDFFF]/gi.test(body) ? body.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/gi)[0] : listprefix.find(a => body?.startsWith(a)) || '¿') : listprefix.find(a => body?.startsWith(a)) || '¿'
		const isCmd = body.startsWith(prefix)
		const args = body.trim().split(/ +/).slice(1)
		const quoted = m.quoted ? m.quoted : m
		const command = isCreator ? body.replace(prefix, '').trim().split(/ +/).shift().toLowerCase() : isCmd ? body.replace(prefix, '').trim().split(/ +/).shift().toLowerCase() : ''
		const text = q = args.join(' ')
		const mime = (quoted.msg || quoted).mimetype || ''
		const qmsg = (quoted.msg || quoted)
		const author = db?.set?.[botNumber]?.author || 'Himmel';
		const packname = db?.set?.[botNumber]?.packname || 'Bot WhatsApp';
		const hari = moment.tz('Asia/Jakarta').locale('id').format('dddd');
		const tanggal = moment.tz('Asia/Jakarta').locale('id').format('DD/MM/YYYY');
		const jam = moment.tz('Asia/Jakarta').locale('id').format('HH:mm:ss');
		const ucapanWaktu = jam < '05:00:00' ? 'Selamat Pagi 🌉' : jam < '11:00:00' ? 'Selamat Pagi 🌄' : jam < '15:00:00' ? 'Selamat Siang 🏙' : jam < '18:00:00' ? 'Selamat Sore 🌅' : jam < '19:00:00' ? 'Selamat Sore 🌃' : jam < '23:59:00' ? 'Selamat Malam 🌌' : 'Selamat Malam 🌌';
		const almost = 0.72
		const time = Date.now()
		const time_now = new Date()
		const time_end = 60000 - (time_now.getSeconds() * 1000 + time_now.getMilliseconds());
		const readmore = String.fromCharCode(8206).repeat(999)
		const setv = pickRandom(listv)
		
		// Read Database
		const sewa = db.sewa
		const premium = db.premium
		const set = db.set[botNumber]
		
		// Database Game
		let suit = db.game.suit
		let chat_ai = db.game.chat_ai
		let menfes = db.game.menfes
		let tekateki = db.game.tekateki
		let tictactoe = db.game.tictactoe
		let tebaklirik = db.game.tebaklirik
		let kuismath = db.game.kuismath
		let blackjack = db.game.blackjack
		let tebaklagu = db.game.tebaklagu
		let tebakkata = db.game.tebakkata
		let family100 = db.game.family100
		let susunkata = db.game.susunkata
		let tebakbom = db.game.tebakbom
		let ulartangga = db.game.ulartangga
		let tebakkimia = db.game.tebakkimia
		let caklontong = db.game.caklontong
		let tebakangka = db.game.tebakangka
		let tebaknegara = db.game.tebaknegara
		let tebakgambar = db.game.tebakgambar
		let tebakbendera = db.game.tebakbendera
		
		const isVip = db.users[m.sender] ? db.users[m.sender].vip : false
		const isBan = db.users[m.sender] ? db.users[m.sender].ban : false
		const isLimit = db.users[m.sender] ? (db.users[m.sender].limit > 0) : false
		const isPremium = isCreator || checkStatus(m.sender, premium) || false
		const isNsfw = m.isGroup ? db.groups[m.chat].nsfw : false
		
		// Fake
		const fkontak = {
			key: {
				remoteJid: '0@s.whatsapp.net',
				participant: '0@s.whatsapp.net',
				fromMe: false,
				id: 'himmel'
			},
			message: {
				contactMessage: {
					displayName: (m.pushName || author),
					vcard: `BEGIN:VCARD\nVERSION:3.0\nN:XL;${m.pushName || author},;;;\nFN:${m.pushName || author}\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`,
					sendEphemeral: true
				}
			}
		}
		
		// Reset Limit
		cron.schedule('00 00 * * *', async () => {
			cmdDel(db.hit);
			console.log('Reseted Limit Users')
			let user = Object.keys(db.users)
			for (let jid of user) {
				const limitUser = db.users[jid].vip ? limit.vip : checkStatus(jid, premium) ? limit.premium : limit.free
				if (db.users[jid].limit < limitUser) db.users[jid].limit = limitUser
			}
			if (set?.autobackup) {
				let datanya = './database/' + tempatDB;
				if (tempatDB.startsWith('mongodb')) {
					datanya = './database/backup_database.json';
					fs.writeFileSync(datanya, JSON.stringify(global.db, null, 2), 'utf-8');
				}
				let tglnya = new Date().toISOString().replace(/[:.]/g, '-');
				for (let o of ownerNumber) {
					try {
						await himmel.sendMessage(o, { document: fs.readFileSync(datanya), mimetype: 'application/json', fileName: tglnya + '_database.json' })
						console.log(`[AUTO BACKUP] Backup berhasil dikirim ke ${o}`);
					} catch (e) {
						console.error(`[AUTO BACKUP] Gagal mengirim backup ke ${o}:`, error);
					}
				}
			}
		}, {
			scheduled: true,
			timezone: 'Asia/Jakarta'
		});
		
		// Auto Set Bio
		if (set.autobio) {
			if (new Date() * 1 - set.status > 60000) {
				await himmel.updateProfileStatus(`${himmel.user.name} | 🎯 Runtime : ${runtime(process.uptime())}`).catch(e => {})
				set.status = new Date() * 1
			}
		}
		
		// Set Mode
		if (!isCreator) {
			if ((set.grouponly === set.privateonly)) {
				if (!himmel.public && !m.key.fromMe) return
			} else if (set.grouponly) {
				if (!m.isGroup) return
			} else if (set.privateonly) {
				if (m.isGroup) return
			}
		}
		
		// Group Settings
		if (m.isGroup) {
			// Mute
			if (db.groups[m.chat].mute && !isCreator) {
				return
			}
			
			// Anti Hidetag
			if (!m.key.fromMe && m.mentionedJid?.length === m.metadata.participanis?.length && db.groups[m.chat].antihidetag && !isCreator && m.isBotAdmin && !m.isAdmin) {
				await himmel.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.id, participant: m.sender }})
				await m.reply('*Anti Hidetag Sedang Aktif❗*')
			}
			
			// Anti Tag Sw
			if (!m.key.fromMe && db.groups[m.chat].antitagsw && !isCreator && m.isBotAdmin && !m.isAdmin) {
				if (m.type === 'groupStatusMentionMessage' || m.message?.groupStatusMentionMessage || m.message?.protocolMessage?.type === 25 || Object.keys(m.message).length === 1 && Object.keys(m.message)[0] === 'messageContextInfo') {
					if (!db.groups[m.chat].tagsw[m.sender]) {
						db.groups[m.chat].tagsw[m.sender] = 1
						await m.reply(`Grup ini terdeteksi ditandai dalam Status WhatsApp\n@${m.sender.split('@')[0]}, mohon untuk tidak menandai grup dalam status WhatsApp\nPeringatan ${db.groups[m.chat].tagsw[m.sender]}/5, akan dikick sewaktu waktu❗`)
					} else if (db.groups[m.chat].tagsw[m.sender] >= 5) {
						await himmel.groupParticipantsUpdate(m.chat, [m.sender], 'remove').catch((err) => m.reply('Gagal!'))
						await m.reply(`@${m.sender.split("@")[0]} telah dikeluarkan dari grup\nKarena menandai grup dalam status WhatsApp sebanyak 5x`)
						delete db.groups[m.chat].tagsw[m.sender]
					} else {
						db.groups[m.chat].tagsw[m.sender] += 1
						await m.reply(`Grup ini terdeteksi ditandai dalam Status WhatsApp\n@${m.sender.split('@')[0]}, mohon untuk tidak menandai grup dalam status WhatsApp\nPeringatan ${db.groups[m.chat].tagsw[m.sender]}/5, akan dikick sewaktu waktu❗`)
					}
				}
			}
			
			// Anti Toxic
			if (!m.key.fromMe && db.groups[m.chat].antitoxic && !isCreator && m.isBotAdmin && !m.isAdmin) {
				if (budy.toLowerCase().split(/\s+/).some(word => badWords.includes(word))) {
					await himmel.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.id, participant: m.sender }})
					await himmel.relayMessage(m.chat, { extendedTextMessage: { text: `Terdeteksi @${m.sender.split('@')[0]} Berkata Toxic\nMohon gunakan bahasa yang sopan.`, contextInfo: { mentionedJid: [m.key.participant], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Toxic❗*'}, ...m.key }}}, {})
				}
			}
			
			// Anti Delete
			if (m.type == 'protocolMessage' && db.groups[m.chat].antidelete && !isCreator && m.isBotAdmin && !m.isAdmin) {
				const mess = msg.message.protocolMessage
				if (store?.messages?.[m.chat]?.array) {
					const chats = store.messages[m.chat].array.find(a => a.id === mess.key.id);
					if (!chats?.msg) return
					chats.msg.contextInfo = { mentionedJid: [chats.key.participant], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Delete❗*'}, ...chats.key }
					const pesan = chats.type === 'conversation' ? { extendedTextMessage: { text: chats.msg, contextInfo: { mentionedJid: [chats.key.participant], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Delete❗*'}, ...chats.key }}} : { [chats.type]: chats.msg }
					await himmel.relayMessage(m.chat, pesan, {})
				}
			}
			
			// Anti Link Group
			if (db.groups[m.chat].antilink && !isCreator && m.isBotAdmin && !m.isAdmin) {
				if (budy.match('chat.whatsapp.com/')) {
					await himmel.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.id, participant: m.sender }})
					await himmel.relayMessage(m.chat, { extendedTextMessage: { text: `Terdeteksi @${m.sender.split('@')[0]} Mengirim Link Group\nMaaf Link Harus Di Hapus..`, contextInfo: { mentionedJid: [m.key.participant], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Link❗*'}, ...m.key }}}, {})
				}
			}
			
			// Anti Virtex Group
			if (db.groups[m.chat].antivirtex && !isCreator && m.isBotAdmin && !m.isAdmin) {
				if (budy.length > 4000) {
					await himmel.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.id, participant: m.sender }})
					await himmel.relayMessage(m.chat, { extendedTextMessage: { text: `Terdeteksi @${m.sender.split('@')[0]} Mengirim Virtex..`, contextInfo: { mentionedJid: [m.key.participant], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Virtex❗*'}, ...m.key }}}, {})
					await himmel.groupParticipantsUpdate(m.chat, [m.sender], 'remove')
				}
				if (m.msg?.nativeFlowMessage?.messageParamsJson?.length > 3500) {
					await himmel.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.id, participant: m.sender }})
					await himmel.relayMessage(m.chat, { extendedTextMessage: { text: `Terdeteksi @${m.sender.split('@')[0]} Mengirim Bug..`, contextInfo: { mentionedJid: [m.key.participant], isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: '*Anti Bug❗*'}, ...m.key }}}, {})
					await himmel.groupParticipantsUpdate(m.chat, [m.sender], 'remove')
				}
			}
			
		}
		
		// Auto Read
		if (m.message && m.key.remoteJid !== 'status@broadcast') {
			if ((set.autoread && himmel.public) || isCreator) {
				himmel.readMessages([m.key]);
				console.log(chalk.black(chalk.bgWhite('[ PESAN ]:'), chalk.bgGreen(new Date), chalk.bgHex('#00EAD3')(budy || m.type), chalk.bgHex('#AF26EB')(m.key.id) + '\n' + chalk.bgCyanBright('[ DARI ] :'), chalk.bgYellow(m.pushName || (isCreator ? 'Bot' : 'Anonim')), chalk.bgHex('#FF449F')(m.sender), chalk.bgHex('#FF5700')(m.isGroup ? m.metadata.subject : m.chat.endsWith('@newsletter') ? 'Newsletter' : 'Private Chat'), chalk.bgBlue('(' + m.chat + ')')));
			}
		}
		
		// Filter Bot & Ban
		if (m.isBot) return
		if (db.users[m.sender]?.ban && !isCreator) return
		
		// Mengetik & Anti Spam & Hit
		if (himmel.public && isCmd) {
			if (set.autotyping) {
				await himmel.sendPresenceUpdate('composing', m.chat)
			}
			if (cases.includes(command)) {
				cmdAdd(db.hit);
				cmdAddHit(db.hit, command);
			}
			if (set.antispam && antiSpam.isFiltered(m.sender)) {
				console.log(chalk.bgRed('[ SPAM ] : '), chalk.black(chalk.bgHex('#1CFFF7')(`From -> ${m.sender}`), chalk.bgHex('#E015FF')(` In ${m.isGroup ? m.chat : 'Private Chat'}`)))
				return m.reply('「 ❗ 」Beri Jeda 5 Detik Per Command Kak')
			}
		}
		
		if (isCmd && !isCreator) antiSpam.addFilter(m.sender)
		
		// Cmd Media
		let fileSha256;
		if (m.isMedia && m.msg.fileSha256 && db.cmd && (m.msg.fileSha256.toString('base64') in db.cmd)) {
			let hash = db.cmd[m.msg.fileSha256.toString('base64')]
			fileSha256 = hash.text
		}
		
		// Salam
		if (/^a(s|ss)alamu('|)alaikum(| )(wr|)( |)(wb|)$/.test(budy?.toLowerCase())) {
			const jwb_salam = ['Wa\'alaikumusalam','Wa\'alaikumusalam wr wb','Wa\'alaikumusalam Warohmatulahi Wabarokatuh']
			m.reply(pickRandom(jwb_salam))
		}
		
		// Waktu Sholat
		const jadwalSholat = {
			Subuh: '04:30',
			Dzuhur: '12:06',
			Ashar: '15:21',
			Maghrib: '18:08',
			Isya: '19:00'
		}
		if (!this.intervalSholat) this.intervalSholat = null;
		if (!this.waktusholat) this.waktusholat = {};
		if (this.intervalSholat) clearInterval(this.intervalSholat); 
		setTimeout(() => {
			this.intervalSholat = setInterval(async() => {
				const sekarang = moment.tz('Asia/Jakarta');
				const jamSholat = sekarang.format('HH:mm');
				const hariIni = sekarang.format('YYYY-MM-DD');
				const detik = sekarang.format('ss');
				if (detik !== '00') return;
				for (const [sholat, waktu] of Object.entries(jadwalSholat)) {
					if (jamSholat === waktu && this.waktusholat[sholat] !== hariIni) {
						this.waktusholat[sholat] = hariIni
						for (const [idnya, settings] of Object.entries(db.groups)) {
							if (settings.waktusholat) {
								await himmel.sendMessage(idnya, { text: `Waktu *${sholat}* telah tiba, ambilah air wudhu dan segeralah shalat🙂.\n\n*${waktu.slice(0, 5)}*\n_untuk wilayah Jakarta dan sekitarnya._` }, { ephemeralExpiration: m.expiration || store?.messages[idnya]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0 }).catch(e => {})
							}
						}
					}
				}
			}, 60000)
		}, time_end);
		
		// Cek Expired
		checkExpired(premium);
		checkExpired(sewa, himmel);
		
		// TicTacToe
		let room = Object.values(tictactoe).find(room => room.id && room.game && room.state && room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender) && room.state == 'PLAYING')
		if (room) {
			let now = Date.now();
			if (now - (room.lastMove || now) > 5 * 60 * 1000) {
				m.reply('Game Tic-Tac-Toe dibatalkan karena tidak ada aktivitas selama 5 menit.');
				delete tictactoe[room.id];
				return;
			}
			room.lastMove = now;
			let ok, isWin = false, isTie = false, isSurrender = false;
			if (!/^([1-9]|(me)?nyerah|surr?ender|off|skip)$/i.test(m.text)) return
			isSurrender = !/^[1-9]$/.test(m.text)
			if (m.sender !== room.game.currentTurn) {
				if (!isSurrender) return true
			}
			if (!isSurrender && 1 > (ok = room.game.turn(m.sender === room.game.playerO, parseInt(m.text) - 1))) {
				m.reply({'-3': 'Game telah berakhir','-2': 'Invalid','-1': 'Posisi Invalid',0: 'Posisi Invalid'}[ok])
				return true
			}
			if (m.sender === room.game.winner) isWin = true
			else if (room.game.board === 511) isTie = true
			if (!(room.game instanceof TicTacToe)) {
				room.game = Object.assign(new TicTacToe(room.game.playerX, room.game.playerO), room.game)
			}
			let arr = room.game.render().map(v => ({X: '❌',O: '⭕',1: '1️⃣',2: '2️⃣',3: '3️⃣',4: '4️⃣',5: '5️⃣',6: '6️⃣',7: '7️⃣',8: '8️⃣',9: '9️⃣'}[v]))
			if (isSurrender) {
				room.game._currentTurn = m.sender === room.game.playerX
				isWin = true
			}
			let winner = isSurrender ? room.game.currentTurn : room.game.winner
			if (isWin) {
				db.users[m.sender].limit += 3
				db.users[m.sender].money += 3000
			}
			let str = `Room ID: ${room.id}\n\n${arr.slice(0, 3).join('')}\n${arr.slice(3, 6).join('')}\n${arr.slice(6).join('')}\n\n${isWin ? `@${winner.split('@')[0]} Menang!` : isTie ? `Game berakhir` : `Giliran ${['❌', '⭕'][1 * room.game._currentTurn]} (@${room.game.currentTurn.split('@')[0]})`}\n❌: @${room.game.playerX.split('@')[0]}\n⭕: @${room.game.playerO.split('@')[0]}\n\nKetik *nyerah* untuk menyerah dan mengakui kekalahan`
			if ((room.game._currentTurn ^ isSurrender ? room.x : room.o) !== m.chat)
			room[room.game._currentTurn ^ isSurrender ? 'x' : 'o'] = m.chat
			if (room.x !== room.o) await himmel.sendMessage(room.x, { text: str, mentions: parseMention(str) }, { quoted: m })
			await himmel.sendMessage(room.o, { text: str, mentions: parseMention(str) }, { quoted: m })
			if (isTie || isWin) delete tictactoe[room.id]
		}
		
		// Suit PvP
		let roof = Object.values(suit).find(roof => roof.id && roof.status && [roof.p, roof.p2].includes(m.sender))
		if (roof) {
			let now = Date.now();
			let win = '', tie = false;
			if (now - (roof.lastMove || now) > 3 * 60 * 1000) {
				m.reply('Game Suit dibatalkan karena tidak ada aktivitas selama 3 menit.');
				delete suit[roof.id];
				return;
			}
			roof.lastMove = now;
			if (m.sender == roof.p2 && /^(acc(ept)?|terima|gas|oke?|tolak|gamau|nanti|ga(k.)?bisa|y)/i.test(m.text) && m.isGroup && roof.status == 'wait') {
				if (/^(tolak|gamau|nanti|n|ga(k.)?bisa)/i.test(m.text)) {
					m.reply(`@${roof.p2.split`@`[0]} menolak suit,\nsuit dibatalkan`)
					delete suit[roof.id]
					return !0
				}
				roof.status = 'play';
				roof.asal = m.chat;
				m.reply(`Suit telah dikirimkan ke chat\n\n@${roof.p.split`@`[0]} dan @${roof.p2.split`@`[0]}\n\nSilahkan pilih suit di chat masing-masing klik https://wa.me/${botNumber.split`@`[0]}`)
				if (!roof.pilih) himmel.sendMessage(roof.p, { text: `Silahkan pilih \n\nBatu🗿\nKertas📄\nGunting✂️` }, { quoted: m })
				if (!roof.pilih2) himmel.sendMessage(roof.p2, { text: `Silahkan pilih \n\nBatu🗿\nKertas📄\nGunting✂️` }, { quoted: m })
			}
			let jwb = m.sender == roof.p, jwb2 = m.sender == roof.p2;
			let g = /gunting/i, b = /batu/i, k = /kertas/i, reg = /^(gunting|batu|kertas)/i;
			
			if (jwb && reg.test(m.text) && !roof.pilih && !m.isGroup) {
				roof.pilih = reg.exec(m.text.toLowerCase())[0];
				roof.text = m.text;
				m.reply(`Kamu telah memilih ${m.text} ${!roof.pilih2 ? `\n\nMenunggu lawan memilih` : ''}`);
				if (!roof.pilih2) himmel.sendMessage(roof.p2, { text: '_Lawan sudah memilih_\nSekarang giliran kamu' })
			}
			if (jwb2 && reg.test(m.text) && !roof.pilih2 && !m.isGroup) {
				roof.pilih2 = reg.exec(m.text.toLowerCase())[0]
				roof.text2 = m.text
				m.reply(`Kamu telah memilih ${m.text} ${!roof.pilih ? `\n\nMenunggu lawan memilih` : ''}`)
				if (!roof.pilih) himmel.sendMessage(roof.p, { text: '_Lawan sudah memilih_\nSekarang giliran kamu' })
			}
			let stage = roof.pilih
			let stage2 = roof.pilih2
			if (roof.pilih && roof.pilih2) {
				if (b.test(stage) && g.test(stage2)) win = roof.p
				else if (b.test(stage) && k.test(stage2)) win = roof.p2
				else if (g.test(stage) && k.test(stage2)) win = roof.p
				else if (g.test(stage) && b.test(stage2)) win = roof.p2
				else if (k.test(stage) && b.test(stage2)) win = roof.p
				else if (k.test(stage) && g.test(stage2)) win = roof.p2
				else if (stage == stage2) tie = true
				db.users[roof.p == win ? roof.p : roof.p2].limit += tie ? 0 : 3
				db.users[roof.p == win ? roof.p : roof.p2].money += tie ? 0 : 3000
				himmel.sendMessage(roof.asal, { text: `_*Hasil Suit*_${tie ? '\nSERI' : ''}\n\n@${roof.p.split`@`[0]} (${roof.text}) ${tie ? '' : roof.p == win ? ` Menang \n` : ` Kalah \n`}\n@${roof.p2.split`@`[0]} (${roof.text2}) ${tie ? '' : roof.p2 == win ? ` Menang \n` : ` Kalah \n`}\n\nPemenang Mendapatkan\n*Hadiah :* Uang(3000) & Limit(3)`.trim(), mentions: [roof.p, roof.p2] }, { quoted: m })
				delete suit[roof.id]
			}
		}
		
		// Tebak Bomb
		let pilih = '🌀', bomb = '💣';
		if (m.sender in tebakbom) {
			if (!/^[1-9]|10$/i.test(body) && !isCmd && !isCreator) return !0;
			if (tebakbom[m.sender].petak[parseInt(body) - 1] === 1) return !0;
			if (tebakbom[m.sender].petak[parseInt(body) - 1] === 2) {
				tebakbom[m.sender].board[parseInt(body) - 1] = bomb;
				tebakbom[m.sender].pick++;
				m.react('❌')
				tebakbom[m.sender].bomb--;
				tebakbom[m.sender].nyawa.pop();
				let brd = tebakbom[m.sender].board;
				if (tebakbom[m.sender].nyawa.length < 1) {
					await m.reply(`*GAME TELAH BERAKHIR*\nKamu terkena bomb\n\n ${brd.join('')}\n\n*Terpilih :* ${tebakbom[m.sender].pick}\n_Pengurangan Limit : 1_`);
					m.react('😂')
					delete tebakbom[m.sender];
				} else m.reply(`*PILIH ANGKA*\n\nKamu terkena bomb\n ${brd.join('')}\n\nTerpilih: ${tebakbom[m.sender].pick}\nSisa nyawa: ${tebakbom[m.sender].nyawa}`);
				return !0;
			}
			if (tebakbom[m.sender].petak[parseInt(body) - 1] === 0) {
				tebakbom[m.sender].petak[parseInt(body) - 1] = 1;
				tebakbom[m.sender].board[parseInt(body) - 1] = pilih;
				tebakbom[m.sender].pick++;
				tebakbom[m.sender].lolos--;
				let brd = tebakbom[m.sender].board;
				if (tebakbom[m.sender].lolos < 1) {
					db.users[m.sender].money += 6000
					await m.reply(`*KAMU HEBAT ಠ⁠ᴥ⁠ಠ*\n\n${brd.join('')}\n\n*Terpilih :* ${tebakbom[m.sender].pick}\n*Sisa nyawa :* ${tebakbom[m.sender].nyawa}\n*Bomb :* ${tebakbom[m.sender].bomb}\nBonus Money 💰 *+6000*`);
					delete tebakbom[m.sender];
				} else m.reply(`*PILIH ANGKA*\n\n${brd.join('')}\n\nTerpilih : ${tebakbom[m.sender].pick}\nSisa nyawa : ${tebakbom[m.sender].nyawa}\nBomb : ${tebakbom[m.sender].bomb}`)
			}
		}
		
		// Game
		const games = { tebaklirik, tekateki, tebaklagu, tebakkata, kuismath, susunkata, tebakkimia, caklontong, tebakangka, tebaknegara, tebakgambar, tebakbendera }
		for (let gameName in games) {
			let game = games[gameName];
			let id = iGame(game, m.chat);
			if ((!isCmd || isCreator) && m.quoted && id == m.quoted.id) {
				if (game[m.chat + id]?.jawaban) {
					if (gameName == 'kuismath') {
						jawaban = game[m.chat + id].jawaban
						const difficultyMap = { 'noob': 1, 'easy': 1.5, 'medium': 2.5, 'hard': 4, 'extreme': 5, 'impossible': 6, 'impossible2': 7 };
						let randMoney = difficultyMap[kuismath[m.chat + id].mode]
						if (!isNaN(budy)) {
							if (budy.toLowerCase() == jawaban) {
								db.users[m.sender].money += randMoney * 1000
								await m.reply(`Jawaban Benar 🎉\nBonus Money 💰 *+${randMoney * 1000}*`)
								delete kuismath[m.chat + id]
							} else m.reply('*Jawaban Salah!*')
						}
					} else {
						jawaban = game[m.chat + id].jawaban
						let jawabBenar = /tekateki|tebaklirik|tebaklagu|tebakkata|tebaknegara|tebakbendera/.test(gameName) ? (similarity(budy.toLowerCase(), jawaban) >= almost) : (budy.toLowerCase() == jawaban)
						let bonus = gameName == 'caklontong' ? 9999 : gameName == 'tebaklirik' ? 4299 : gameName == 'susunkata' ? 2989 : 3499
						if (jawabBenar) {
							db.users[m.sender].money += bonus * 1
							await m.reply(`Jawaban Benar 🎉\nBonus Money 💰 *+${bonus}*`)
							delete game[m.chat + id]
						} else m.reply('*Jawaban Salah!*')
					}
				}
			}
		}
		
		// Family 100
		if (m.chat in family100) {
			if (m.quoted && m.quoted.id == family100[m.chat].id && !isCmd) {
				let room = family100[m.chat]
				let teks = budy.toLowerCase().replace(/[^\w\s\-]+/, '')
				let isSurender = /^((me)?nyerah|surr?ender)$/i.test(teks)
				if (!isSurender) {
					let index = room.jawaban.findIndex(v => v.toLowerCase().replace(/[^\w\s\-]+/, '') === teks)
					if (room.terjawab[index]) return !0
					room.terjawab[index] = m.sender
				}
				let isWin = room.terjawab.length === room.terjawab.filter(v => v).length
				let caption = `Jawablah Pertanyaan Berikut :\n${room.soal}\n\n\nTerdapat ${room.jawaban.length} Jawaban ${room.jawaban.find(v => v.includes(' ')) ? `(beberapa Jawaban Terdapat Spasi)` : ''}\n${isWin ? `Semua Jawaban Terjawab` : isSurender ? 'Menyerah!' : ''}\n${Array.from(room.jawaban, (jawaban, index) => { return isSurender || room.terjawab[index] ? `(${index + 1}) ${jawaban} ${room.terjawab[index] ? '@' + room.terjawab[index].split('@')[0] : ''}`.trim() : false }).filter(v => v).join('\n')}\n${isSurender ? '' : `Perfect Player`}`.trim()
				m.reply(caption)
				if (isWin || isSurender) delete family100[m.chat]
			}
		}

		// Ular Tangga
		if (m.isGroup && (!isCmd || isCreator) && (m.chat in ulartangga)) {
			if (m.quoted && ulartangga[m.chat].id == m.quoted.id) {
				if (!(ulartangga[m.chat] instanceof SnakeLadder)) {
					ulartangga[m.chat] = Object.assign(new SnakeLadder(ulartangga[m.chat]), ulartangga[m.chat]);
				}
				if (/^(roll|kocok)/i.test(budy.toLowerCase())) {
					const player = ulartangga[m.chat].players.findIndex(a => a.id == m.sender)
					if (ulartangga[m.chat].turn !== player) return m.reply('Bukan Giliranmu!')
					const roll = ulartangga[m.chat].rollDice();
					await m.reply(`https://raw.githubusercontent.com/Himmel/database/master/games/images/dice/roll-${roll}.webp`);
					ulartangga[m.chat].nextTurn();
					ulartangga[m.chat].players[player].move += roll
					if (ulartangga[m.chat].players[player].move > 100) ulartangga[m.chat].players[player].move = 100 - (ulartangga[m.chat].players[player].move - 100);
					let teks = `🐍🪜Warna: ${['Merah','Biru Muda','Kuning','Hijau','Ungu','Jingga','Biru Tua','Putih'][player]} -> ${ulartangga[m.chat].players[player].move}\n`;
					if(Object.keys(ulartangga[m.chat].map.move).includes(ulartangga[m.chat].players[player].move.toString())) {
						teks += ulartangga[m.chat].players[player].move > ulartangga[m.chat].map.move[ulartangga[m.chat].players[player].move] ? 'Kamu Termakan Ular!\n' : 'Kamu Naik Tangga\n'
						ulartangga[m.chat].players[player].move = ulartangga[m.chat].map.move[ulartangga[m.chat].players[player].move];
					}
					const newMap = await ulartangga[m.chat].drawBoard(ulartangga[m.chat].map.url, ulartangga[m.chat].players);
					if (ulartangga[m.chat].players[player].move === 100) {
						teks += `@${m.sender.split('@')[0]} Menang\nHadiah:\n- Limit + 50\n- Money + 100.000`;
						addLimit(50, m.sender, db);
						addMoney(100000, m.sender, db);
						delete ulartangga[m.chat];
						return m.reply({ image: newMap, caption: teks, mentions: [m.sender] });
					}
					let { key } = await m.reply({ image: newMap, caption: teks + `Giliran: @${ulartangga[m.chat].players[ulartangga[m.chat].turn].id.split('@')[0]}`, mentions: [m.sender, ulartangga[m.chat].players[ulartangga[m.chat].turn].id] });
					ulartangga[m.chat].id = key.id;
				} else m.reply('Example: roll/kocok')
			} else if (ulartangga[m.chat].time && (Date.now() - ulartangga[m.chat].time >= 7200000)) {
				delete ulartangga[m.chat]
				return m.reply(`🐍🪜Waktu Habis!\nPermainan dihentikan`)
			}
		}
		
		// Menfes & Room Ai
		if (!m.isGroup && (!isCmd || isCreator)) {
			if (menfes[m.sender] && m.key.remoteJid !== 'status@broadcast' && m.msg) {
				m.react('✈');
				m.msg.contextInfo = { isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: `*Pesan Dari ${menfes[m.sender].nama ? menfes[m.sender].nama : 'Seseorang'}*`}, key: { remoteJid: '0@s.whatsapp.net', fromMe: false, participant: '0@s.whatsapp.net' }}
				const pesan = m.type === 'conversation' ? { extendedTextMessage: { text: m.msg, contextInfo: { isForwarded: true, forwardingScore: 1, quotedMessage: { conversation: `*Pesan Dari ${menfes[m.sender].nama ? menfes[m.sender].nama : 'Seseorang'}*`}, key: { remoteJid: '0@s.whatsapp.net', fromMe: false, participant: '0@s.whatsapp.net' }}}} : { [m.type]: m.msg }
				await himmel.relayMessage(menfes[m.sender].tujuan, pesan, {});
			}
			
			if (chat_ai[m.sender] && m.key.remoteJid !== 'status@broadcast') {
				if (!/^(del((room|c|hat)ai)|>|<$)$/i.test(command) && budy) {
					chat_ai[m.sender].push({ role: 'user', content: budy });
					let hasil;
					try {
						hasil = await gptLogic(chat_ai[m.sender], budy)
					} catch (e) {
						try {
							hasil = await yanzGpt(chat_ai[m.sender])
						} catch (e) {
							hasil = 'Gagal Mengambil Respon, Website sedang gangguan'
						}
					}
					const response = hasil?.choices?.[0]?.message?.content || hasil || 'Maaf, saya tidak mengerti.';
					chat_ai[m.sender].push({ role: 'assistant', content: response });
					await m.reply(response)
				}
			}
		}
		
		// Afk
		let mentionUser = [...new Set([...(m.mentionedJid || []), ...(m.quoted ? [m.quoted.sender] : [])])]
		for (let jid of mentionUser) {
			let user = db.users[jid]
			if (!user) continue
			let afkTime = user.afkTime
			if (!afkTime || afkTime < 0) continue
			let reason = user.afkReason || ''
			m.reply(`Jangan tag dia!\nDia sedang AFK ${reason ? 'dengan alasan ' + reason : 'tanpa alasan'}\nSelama ${clockString(new Date - afkTime)}`.trim())
		}
		if (db.users[m.sender].afkTime > -1) {
			let user = db.users[m.sender]
			m.reply(`@${m.sender.split('@')[0]} berhenti AFK${user.afkReason ? ' setelah ' + user.afkReason : ''}\nSelama ${clockString(new Date - user.afkTime)}`)
			user.afkTime = -1
			user.afkReason = ''
		}

		switch(fileSha256 || command) {
			// Tempat Add Case
			case '19rujxl1e': {
				console.log('.')
			}
			break
			// Owner Menu
			case 'shutdown': case 'off': {
				if (!isCreator) return m.reply(mess.owner)
				m.reply(`*[BOT] Process Shutdown...*`).then(() => {
					process.exit(0)
				})
			}
			break
			case 'setmyname': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply(`Masukkan nama baru yang ingin ditampilkan.\nContoh: ${prefix + command} Hitori Bot`)
				try {
					await himmel.updateProfileName(text)
					m.reply(`Sukses mengubah nama profil menjadi: *${text}*`)
				} catch (e) {
					console.error(e)
					m.reply('Gagal mengubah nama profil. Terjadi error.')
				}
			}
			break
			case 'setmypic': {
				if (!isCreator) return m.reply(mess.owner)
				if (!/image/.test(mime)) return m.reply(`Kirim/Reply gambar dengan caption ${prefix + command}`)
				m.reply(mess.wait)
				try {
					const media = await quoted.download()
					await himmel.updateProfilePicture(botNumber, media)
					m.reply('Sukses mengubah foto profil bot.')
				} catch (e) {
					console.error(e)
					m.reply('Gagal mengubah foto profil. Terjadi error.')
				}
			}
			break
			case 'removemypic': {
				if (!isCreator) return m.reply(mess.owner)
				try {
					await himmel.removeProfilePicture(botNumber)
					m.reply('Sukses menghapus foto profil bot.')
				} catch (e) {
					console.error(e)
					m.reply('Gagal menghapus foto profil atau sudah tidak ada.')
				}
			}
			break
			case 'getprivacy': {
				if (!isCreator) return m.reply(mess.owner)
				try {
					const settings = await himmel.fetchPrivacySettings()
					let privacyText = '*Pengaturan Privasi Saat Ini:*\n\n'
					for (const key in settings) {
						privacyText += `- *${key.charAt(0).toUpperCase() + key.slice(1)}*: ${settings[key].value}\n`
					}
					m.reply(privacyText)
				} catch (e) {
					console.error(e)
					m.reply('Gagal mengambil pengaturan privasi.')
				}
			}
			break
			case 'setprivacy': {
				if (!isCreator) return m.reply(mess.owner)
				const [kategori, nilai] = args
				if (!kategori || !nilai) {
					let help = `*Pengaturan Privasi*\n\nGunakan perintah ini untuk mengubah pengaturan privasi Anda.\n\n*Format:*\n${prefix + command} <kategori> <nilai>\n\n*Kategori Tersedia:*\n- \`lastseen\` (Terakhir Dilihat)\n- \`online\` (Status Online)\n- \`profile\` (Foto Profil)\n- \`status\` (Info)\n- \`readreceipts\` (Laporan Dibaca)\n- \`groupadd\` (Yang Bisa Menambahkan ke Grup)\n\n*Nilai Tersedia:*\n- \`all\` (Semua Orang)\n- \`contacts\` (Kontak Saya)\n- \`contact_blacklist\` (Kontak Saya Kecuali...)\n- \`none\` (Tidak Ada)\n\n*Contoh:*\n${prefix}setprivacy lastseen contacts`
					return m.reply(help)
				}

				try {
					const validCategories = {
						'lastseen': himmel.updateLastSeenPrivacy,
						'online': himmel.updateOnlinePrivacy,
						'profile': himmel.updateProfilePicturePrivacy,
						'status': himmel.updateStatusPrivacy,
						'readreceipts': himmel.updateReadReceiptsPrivacy,
						'groupadd': himmel.updateGroupsAddPrivacy
					};

					if (!validCategories[kategori]) {
						return m.reply(`Kategori \`${kategori}\` tidak valid.`);
					}

					await validCategories[kategori](nilai);
					m.reply(`✅ Sukses mengubah privasi *${kategori}* menjadi *${nilai}*.`);

				} catch (e) {
					console.error(e);
					m.reply(`Gagal mengubah privasi. Pastikan nilai \`${nilai}\` valid untuk kategori tersebut.`);
				}
			}
			break
			case 'setpresence': {
				if (!isCreator) return m.reply(mess.owner)
				const [type, target] = args
				const targetJid = target ? target.replace(/@/g, '') + '@s.whatsapp.net' : m.chat

				if (!type || !['typing', 'recording', 'paused'].includes(type)) {
					return m.reply(`*Kontrol Presence Manual*\n\n*Format:*\n${prefix+command} <tipe> [target]\n\n*Tipe Tersedia:*\n- \`typing\` (mengetik)\n- \`recording\` (merekam audio)\n- \`paused\` (berhenti mengetik)\n\n*Target* (Opsional): Nomor atau tag pengguna, jika tidak diisi maka targetnya adalah chat saat ini.\n\n*Contoh:*\n${prefix+command} typing @${m.sender.split('@')[0]}`)
				}
				
				try {
					await himmel.sendPresenceUpdate(type, targetJid)
					m.reply(`Sukses mengirim status presence *${type}* ke *${targetJid.split('@')[0]}*.`)
				} catch (e) {
					console.error(e)
					m.reply('Gagal mengirim status presence.')
				}
			}
			break
			case 'getbiz': {
				if (!isCreator) return m.reply(mess.owner)
				const jid = m.quoted ? m.quoted.sender : (args[0] ? args[0].replace(/@/g, '') + '@s.whatsapp.net' : null)
				if(!jid) return m.reply(`Harap reply pesan atau tag pengguna atau masukkan nomor untuk dicek profil bisnisnya.\nContoh: ${prefix+command} 62812345678`)

				try {
					const profile = await himmel.getBusinessProfile(jid)
					if(!profile.address && !profile.description && !profile.email) {
						return m.reply(`Pengguna @${jid.split('@')[0]} bukan akun bisnis atau tidak memiliki profil publik.`, {mentions: [jid]})
					}

					let bizText = `*Profil Bisnis @${jid.split('@')[0]}*\n\n`
					bizText += `*Deskripsi:* ${profile.description || '-'}\n`
					bizText += `*Alamat:* ${profile.address || '-'}\n`
					bizText += `*Email:* ${profile.email || '-'}\n`
					bizText += `*Website:* ${profile.website.join(', ') || '-'}\n`
					bizText += `*Kategori:* ${profile.category || '-'}\n`
					m.reply(bizText, {mentions: [jid]})
				} catch (e) {
					console.error(e)
					m.reply('Gagal mengambil profil bisnis.')
				}
			}
			break
			case 'archive':
			case 'unarchive': {
				if (!isCreator) return m.reply(mess.owner)
				const shouldArchive = command === 'archive';
				try {
					await himmel.chatModify({ archive: shouldArchive }, m.chat)
					m.reply(`Sukses ${shouldArchive ? 'mengarsipkan' : 'mengeluarkan dari arsip'} chat ini.`)
				} catch (e) {
					console.error(e)
					m.reply('Gagal memproses permintaan.')
				}
			}
			break
			case 'pinchat':
			case 'unpinchat': {
				if (!isCreator) return m.reply(mess.owner)
				const shouldPin = command === 'pinchat';
				try {
					await himmel.chatModify({ pin: shouldPin }, m.chat)
					m.reply(`Sukses ${shouldPin ? 'menyematkan' : 'melepas sematan'} chat ini.`)
				} catch (e) {
					console.error(e)
					m.reply('Gagal memproses permintaan. Mungkin jumlah pin sudah maksimal (3).')
				}
			}
			break
			case 'mutechat':
			case 'unmutechat': {
				if (!isCreator) return m.reply(mess.owner)
				if (command === 'unmutechat') {
					try {
						await himmel.chatModify({ mute: null }, m.chat)
						m.reply('Sukses mengaktifkan kembali notifikasi untuk chat ini.')
					} catch (e) {
						console.error(e)
						m.reply('Gagal membunyikan notifikasi.')
					}
					return;
				}

				const durationStr = args[0];
				if (!durationStr || !['8h', '1w', 'always'].includes(durationStr)) {
					return m.reply(`*Bisukan Notifikasi Chat*\n\n*Format:*\n${prefix}mutechat <durasi>\n\n*Durasi Tersedia:*\n- \`8h\` (8 jam)\n- \`1w\` (1 minggu)\n- \`always\` (Selalu)\n\n*Contoh:*\n${prefix}mutechat 1w`);
				}

				try {
					const muteEndTime = {
						'8h': Date.now() + 8 * 60 * 60 * 1000,
						'1w': Date.now() + 7 * 24 * 60 * 60 * 1000,
						'always': -1 // Menggunakan -1 atau timestamp yang sangat jauh di masa depan
					}[durationStr];

					await himmel.chatModify({ mute: muteEndTime }, m.chat);
					m.reply(`Sukses membisukan notifikasi chat ini untuk durasi *${durationStr}*.`);
				} catch (e) {
					console.error(e);
					m.reply('Gagal membisukan notifikasi.');
				}
			}
			break
			case 'star':
			case 'unstar': {
				if (!isCreator) return m.reply(mess.owner)
				if (!m.quoted) return m.reply('Harap reply pesan yang ingin diberi/dihapus bintangnya.')
				
				const shouldStar = command === 'star';
				try {
					await himmel.star(m.chat, [{ id: m.quoted.id, fromMe: m.quoted.fromMe }], shouldStar)
					m.reply(`Sukses ${shouldStar ? 'memberi bintang' : 'menghapus bintang dari'} pesan tersebut.`)
				} catch (e) {
					console.error(e)
					m.reply('Gagal memproses permintaan.')
				}
			}
			break
			case 'setdmd': {
				if (!isCreator) return m.reply(mess.owner)
				const durationStr = args[0];
				const validDurations = {
					'off': 0,
					'24h': 24 * 60 * 60,
					'7d': 7 * 24 * 60 * 60,
					'90d': 90 * 24 * 60 * 60
				};

				if (!durationStr || !validDurations.hasOwnProperty(durationStr)) {
					return m.reply(`*Atur Mode Pesan Sementara Default*\n\nFitur ini akan mengatur durasi pesan sementara untuk *semua chat baru*.\n\n*Format:*\n${prefix+command} <durasi>\n\n*Durasi Tersedia:*\n- \`24h\`\n- \`7d\`\n- \`90d\`\n- \`off\`\n\n*Contoh:*\n${prefix+command} 7d`);
				}

				try {
					const durationInSeconds = validDurations[durationStr];
					await himmel.updateDefaultDisappearingMode(durationInSeconds);
					m.reply(`Sukses! Mode pesan sementara default untuk chat baru telah diatur ke *${durationStr}*.`);
				} catch (e) {
					console.error(e);
					m.reply('Gagal mengatur mode pesan sementara default.');
				}
			}
			break
			case 'newcall': {
				if (!isCreator) return m.reply(mess.owner)
				const type = args[0]?.toLowerCase();
				if (!type || !['audio', 'video'].includes(type)) {
					return m.reply(`*Buat Tautan Panggilan WhatsApp*\n\n*Format:*\n${prefix+command} <tipe>\n\n*Tipe Tersedia:*\n- \`audio\`\n- \`video\`\n\n*Contoh:*\n${prefix+command} video`);
				}

				try {
					const token = await himmel.createCallLink(type);
					const link = `https://call.whatsapp.com/${type === 'video' ? 'video/' : ''}${token}`;
					m.reply(`✅ *Tautan Panggilan Berhasil Dibuat*\n\n${link}\n\nBagikan tautan ini untuk mengundang orang lain ke panggilan ${type}.`);
				} catch (e) {
					console.error(e);
					m.reply('Gagal membuat tautan panggilan.');
				}
			}
			break
			case 'edit': {
				if (!isCreator) return m.reply(mess.owner)
				if (!m.quoted || !m.quoted.fromMe) return m.reply('Harap reply pesan yang dikirim oleh bot yang ingin Anda edit.')
				if (!text) return m.reply(`Masukkan teks baru untuk menggantikan pesan lama.\nContoh: ${prefix+command} Halo, ini teks baru.`)
				
				try {
					await himmel.editMessage(m.chat, m.quoted.id, text, m.quoted.key)
					m.react('✅')
				} catch (e) {
					console.error(e)
					m.reply('Gagal mengedit pesan. Pesan mungkin terlalu lama atau terjadi error.')
				}
			}
			break
			case 'forward': {
				if (!isCreator) return m.reply(mess.owner)
				if (!m.quoted) return m.reply('Harap reply pesan yang ingin diteruskan.')
				
				const targetJid = args[0] ? args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : null
				if (!targetJid) return m.reply(`Masukkan nomor tujuan.\nContoh: ${prefix+command} 6281234567890`)
				
				try {
					await himmel.sendMessage(targetJid, { forward: m.quoted.fakeObj })
					m.reply(`Sukses meneruskan pesan ke @${targetJid.split('@')[0]}`, { mentions: [targetJid] })
				} catch (e) {
					console.error(e)
					m.reply(`Gagal meneruskan pesan. Pastikan nomor tujuan valid.`)
				}
			}
			break
			case 'poll':
			case 'polling': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!text) return m.reply(`Format salah.\nContoh:\n${prefix+command} Apa warna favoritmu? | Biru | Merah | Hijau`)
				
				const parts = text.split('|').map(p => p.trim())
				const question = parts[0]
				const options = parts.slice(1)

				if (parts.length < 3) {
					return m.reply('Polling harus memiliki minimal satu pertanyaan dan dua pilihan.')
				}

				try {
					await himmel.sendPoll(m.chat, question, options, m)
				} catch (e) {
					console.error(e)
					m.reply('Gagal membuat polling.')
				}
			}
			break
			case 'channel':
			case 'newsletter': {
				if (!isCreator) return m.reply(mess.owner)
				const [subcommand, id, ...params] = args
				const param = params.join(' ')

				if (!subcommand) {
					const helpText = `*Manajemen Channel/Saluran WhatsApp*\n\n*Format:*\n${prefix+command} <subcommand> <args>\n\n*Sub-perintah Tersedia:*\n` +
					`- \`info <id|link>\`: Mendapat info detail sebuah channel.\n` +
					`- \`send <id> | <teks>\`: Mengirim pesan teks ke channel.\n` +
					`- \`react <id> | <msgId> | <emoji>\`: Bereaksi ke pesan di channel.`
					return m.reply(helpText)
				}

				try {
					switch (subcommand.toLowerCase()) {
						case 'info':
							if (!id) return m.reply('Masukkan ID atau link invite channel.')
							const info = await himmel.newsletterMsg(id)
							if (!info.thread_metadata) return m.reply('Channel tidak ditemukan atau link tidak valid.')
							
							const infoText = `*Channel Info*\n\n` +
							`*Nama:* ${info.thread_metadata.name.text}\n` +
							`*ID:* ${info.id}\n` +
							`*Subscriber:* ${info.thread_metadata.subscribers_count}\n` +
							`*Verifikasi:* ${info.thread_metadata.verification}\n` +
							`*Deskripsi:* ${info.thread_metadata.description.text}`
							
							await m.reply({ image: { url: info.thread_metadata.preview.url }, caption: infoText })
							break;
						
						case 'send':
							const [channelIdSend, messageText] = text.slice(subcommand.length + 1).split('|').map(p => p.trim())
							if (!channelIdSend || !messageText) return m.reply(`Format salah.\nContoh: ${prefix+command} send 12345@newsletter | Halo semua!`)
							
							await himmel.newsletterMsg(channelIdSend, { text: messageText })
							m.reply(`Pesan berhasil dikirim ke channel *${channelIdSend}*.`)
							break;

						case 'react':
							const [channelIdReact, msgId, emoji] = param.split('|').map(p => p.trim())
							if (!channelIdReact || !msgId || !emoji) return m.reply(`Format salah.\nContoh: ${prefix+command} react 12345@newsletter | HSK123ABC | 👍`)

							await himmel.newsletterMsg(channelIdReact, { react: emoji, id: msgId })
							m.reply(`Berhasil bereaksi dengan ${emoji} di channel.`)
							break;
						
						default:
							m.reply(`Sub-perintah \`${subcommand}\` tidak ditemukan.`)
							break;
					}
				} catch (e) {
					console.error(e)
					m.reply(`Terjadi error: ${e.message || 'Periksa kembali ID atau format perintah.'}`)
				}
			}
			break
			case 'labels': {
				if (!isCreator) return m.reply(mess.owner)
				const [subcommand, labelId] = args

				if (!subcommand) {
					const helpText = `*Manajemen Label Chat (WA Business)*\n\nFitur ini memungkinkan Anda untuk melabeli sebuah chat.\n\n*Format:*\n${prefix+command} <subcommand> <id_label>\n\n*Sub-perintah Tersedia:*\n` +
					`- \`add <id>\`: Menambahkan label ke chat ini.\n` +
					`- \`remove <id>\`: Menghapus label dari chat ini.\n\n` +
					`*Note:* ID Label adalah angka (1-20). Anda bisa melihatnya di aplikasi WA Business Anda.`
					return m.reply(helpText)
				}

				if (!labelId || isNaN(parseInt(labelId))) {
					return m.reply('Harap masukkan ID label yang valid (berupa angka).')
				}
				
				try {
					if(subcommand.toLowerCase() === 'add') {
						await himmel.addChatLabel(m.chat, labelId)
						m.reply(`Sukses menambahkan label dengan ID *${labelId}* ke chat ini.`)
					} else if (subcommand.toLowerCase() === 'remove') {
						await himmel.removeChatLabel(m.chat, labelId)
						m.reply(`Sukses menghapus label dengan ID *${labelId}* dari chat ini.`)
					} else {
						m.reply(`Sub-perintah \`${subcommand}\` tidak valid. Gunakan 'add' atau 'remove'.`)
					}
				} catch (e) {
					console.error(e)
					m.reply('Gagal memproses label. Pastikan bot berjalan di Akun WA Business dan ID label valid.')
				}
			}
			break
			case 'setbio': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply('Mana text nya?')
				himmel.setStatus(q)
				m.reply(`*Bio telah di ganti menjadi ${q}*`)
			}
			break
			case 'join': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply('Masukkan Link Group!')
				if (!isUrl(args[0]) && !args[0].includes('whatsapp.com')) return m.reply('Link Invalid!')
				const result = args[0].split('https://chat.whatsapp.com/')[1]
				m.reply(mess.wait)
				await himmel.groupAcceptInvite(result).catch((res) => {
					if (res.data == 400) return m.reply('Grup Tidak Di Temukan❗');
					if (res.data == 401) return m.reply('Bot Di Kick Dari Grup Tersebut❗');
					if (res.data == 409) return m.reply('Bot Sudah Join Di Grup Tersebut❗');
					if (res.data == 410) return m.reply('Url Grup Telah Di Setel Ulang❗');
					if (res.data == 500) return m.reply('Grup Penuh❗');
				})
			}
			break
			case 'leave': {
				if (!isCreator) return m.reply(mess.owner)
				await himmel.groupLeave(m.chat).then(() => himmel.sendFromOwner(ownerNumber, 'Sukses Keluar Dari Grup', m, { contextInfo: { isForwarded: true }})).catch(e => {});
			}
			break
			case 'clearchat': {
				if (!isCreator) return m.reply(mess.owner)
				await himmel.chatModify({ delete: true, lastMessages: [{ key: m.key, messageTimestamp: m.timestamp }] }, m.chat).catch((e) => m.reply('Gagal Menghapus Chat!'))
				m.reply('Sukses Membersihkan Pesan')
			}
			break
			case 'getmsgstore': case 'storemsg': {
				if (!isCreator) return m.reply(mess.owner)
				let [teks1, teks2] = text.split`|`
				if (teks1 && teks2) {
					const msgnya = await store.loadMessage(teks1, teks2)
					if (msgnya?.message) await himmel.relayMessage(m.chat, msgnya.message, {})
					else m.reply('Pesan Tidak Ditemukan!')
				} else m.reply(`Contoh: ${prefix + command} 123xxx@g.us|3EB0xxx`)
			}
			break
			case 'blokir': case 'block': {
				if (!isCreator) return m.reply(mess.owner)
				if (text || m.quoted) {
					const numbersOnly = m.isGroup ? (text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender) : m.chat
					await himmel.updateBlockStatus(numbersOnly, 'block').then((a) => m.reply(mess.done)).catch((err) => m.reply('Gagal!'))
				} else m.reply(`Contoh: ${prefix + command} 62xxx`)
			}
			break
			case 'listblock': {
				let anu = await himmel.fetchBlocklist()
				m.reply(`Total Block : ${anu.length}\n` + anu.map(v => '• ' + v.replace(/@.+/, '')).join`\n`)
			}
			break
			case 'openblokir': case 'unblokir': case 'openblock': case 'unblock': {
				if (!isCreator) return m.reply(mess.owner)
				if (text || m.quoted) {
					const numbersOnly = m.isGroup ? (text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender) : m.chat
					await himmel.updateBlockStatus(numbersOnly, 'unblock').then((a) => m.reply(mess.done)).catch((err) => m.reply('Gagal!'))
				} else m.reply(`Contoh: ${prefix + command} 62xxx`)
			}
			break
			case 'ban': case 'banned': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx`)
				const nmrnya = args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net'
				if (db.users[nmrnya] && !db.users[nmrnya].ban) {
					db.users[nmrnya].ban = true
					m.reply('User Telah Di ban!')
				} else m.reply('User tidak terdaftar di database!')
			}
			break
			case 'unban': case 'unbanned': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx`)
				const nmrnya = args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net'
				if (db.users[nmrnya] && db.users[nmrnya].ban) {
					db.users[nmrnya].ban = false
					m.reply('User Telah Di unban!')
				} else m.reply('User tidak terdaftar di database!')
			}
			break
			case 'mute': case 'unmute': {
				if (!isCreator) return m.reply(mess.owner)
				if (!m.isGroup) return m.reply(mess.group)
				if (command == 'mute') {
					db.groups[m.chat].mute = true
					m.reply('Bot Telah Di Mute Di Grup Ini!')
				} else if (command == 'unmute') {
					db.groups[m.chat].mute = false
					m.reply('Sukses Unmute')
				}
			}
			break
			case 'addowner': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text || isNaN(text)) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx`)
				const nmrnya = text.replace(/[^0-9]/g, '')
				const onWa = await himmel.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply('Nomer Tersebut Tidak Terdaftar Di Whatsapp!')
				if (db?.set?.[botNumber]?.owner) {
					if (db.set[botNumber].owner.find(a => a.id === nmrnya)) return m.reply('Nomer Tersebut Sudah Ada Di Owner!')
					db.set[botNumber].owner.push({ id: nmrnya, lock: false });
				}
				m.reply('Sukses Add Owner')
			}
			break
			case 'delowner': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text || isNaN(text)) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx`)
				const nmrnya = text.replace(/[^0-9]/g, '')
				const onWa = await himmel.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply('Nomer Tersebut Tidak Terdaftar Di Whatsapp!')
				let list = db.set[botNumber].owner
				const index = list.findIndex(o => o.id === nmrnya);
				if (index === -1) return m.reply('Owner tidak ditemukan di daftar!')
				list.splice(index, 1)
				m.reply('Sukses Delete Owner')
			}
			break
			case 'adduang': case 'addmoney': {
				if (!isCreator) return m.reply(mess.owner)
				if (!args[0] || !args[1] || isNaN(args[1])) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx 1000`)
				if (args[1].length > 15) return m.reply('Jumlah Money Maksimal 15 digit angka!')
				const nmrnya = args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net'
				const onWa = await himmel.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply('Nomer Tersebut Tidak Terdaftar Di Whatsapp!')
				if (db.users[nmrnya] && db.users[nmrnya].money >= 0) {
					addMoney(args[1], nmrnya, db)
					m.reply('Sukses Add Uang')
				} else m.reply('User tidak terdaftar di database!')
			}
			break
			case 'addlimit': {
				if (!isCreator) return m.reply(mess.owner)
				if (!args[0] || !args[1] || isNaN(args[1])) return m.reply(`Kirim/tag Nomernya!\nExample:\n${prefix + command} 62xxx 10`)
				if (args[1].length > 10) return m.reply('Jumlah Limit Maksimal 10 digit angka!')
				const nmrnya = args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net'
				const onWa = await himmel.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply('Nomer Tersebut Tidak Terdaftar Di Whatsapp!')
				if (db.users[nmrnya] && db.users[nmrnya].limit >= 0) {
					addLimit(args[1], nmrnya, db)
					m.reply('Sukses Add limit')
				} else m.reply('User tidak terdaftar di database!')
			}
			break
			case 'listpc': {
				if (!isCreator) return m.reply(mess.owner)
				let anu = Object.keys(store.messages).filter(a => a.endsWith('.net') || a.endsWith('lid'));
				let teks = `● *LIST PERSONAL CHAT*\n\nTotal Chat : ${anu.length} Chat\n\n`
				if (anu.length === 0) return m.reply(teks)
				for (let i of anu) {
					if (store.messages?.[i]?.array?.length) {
						let nama = himmel.getName(m.sender)
						teks += `${setv} *Nama :* ${nama}\n${setv} *User :* @${i.split('@')[0]}\n${setv} *Chat :* https://wa.me/${i.split('@')[0]}\n\n=====================\n\n`
					}
				}
				await m.reply(teks)
			}
			break
			case 'listgc': {
				if (!isCreator) return m.reply(mess.owner)
				let anu = Object.keys(store.messages).filter(a => a.endsWith('@g.us'));
				let teks = `● *LIST GROUP CHAT*\n\nTotal Group : ${anu.length} Group\n\n`
				if (anu.length === 0) return m.reply(teks)
				for (let i of anu) {
					let metadata;
					try {
						metadata = store.groupMetadata[i]
					} catch (e) {
						metadata = (store.groupMetadata[i] = await himmel.groupMetadata(i).catch(e => ({})))
					}
					teks += metadata?.subject ? `${setv} *Nama :* ${metadata.subject}\n${setv} *Admin :* ${metadata.owner ? `@${metadata.owner.split('@')[0]}` : '-' }\n${setv} *ID :* ${metadata.id}\n${setv} *Dibuat :* ${moment(metadata.creation * 1000).tz('Asia/Jakarta').format('DD/MM/YYYY HH:mm:ss')}\n${setv} *Member :* ${metadata.participants.length}\n\n=====================\n\n` : ''
				}
				await m.reply(teks)
			}
			break
			case 'creategc': case 'buatgc': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply(`Example:\n${prefix + command} *Nama Gc*`)
				let group = await himmel.groupCreate(q, [m.sender])
				let res = await himmel.groupInviteCode(group.id)
				await m.reply(`*Link Group :* *https://chat.whatsapp.com/${res}*\n\n*Nama Group :* *${group.subject}*\nSegera Masuk dalam 30 detik\nAgar menjadi Admin`, { detectLink: true })
				await sleep(30000)
				await himmel.groupParticipantsUpdate(group.id, [m.sender], 'promote').catch(e => {});
				await himmel.sendMessage(group.id, { text: 'Done' })
			}
			break
			case 'addsewa': case 'sewa': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply(`Example:\n${prefix + command} https://chat.whatsapp.com/xxx | waktu\n${prefix + command} https://chat.whatsapp.com/xxx | 30 hari`)
				let [teks1, teks2] = text.split('|')?.map(x => x.trim()) || [];
				if (!isUrl(teks1) && !teks1.includes('chat.whatsapp.com/')) return m.reply('Link Invalid!')
				const urlny = teks1.split('chat.whatsapp.com/')[1]
				try {
					await himmel.groupAcceptInvite(urlny)
				} catch (e) {
					if (e.data == 400) return m.reply('Grup Tidak Di Temukan❗');
					if (e.data == 401) return m.reply('Bot Di Kick Dari Grup Tersebut❗');
					if (e.data == 410) return m.reply('Url Grup Telah Di Setel Ulang❗');
					if (e.data == 500) return m.reply('Grup Penuh❗');
				}
				await himmel.groupGetInviteInfo(urlny).then(a => {
					addExpired({ url: urlny, expired: (teks2?.replace(/[^0-9]/g, '') || 30) + 'd', ...a }, sewa)
					m.reply('Sukses Menambahkan Sewa Selama ' + (teks2?.replace(/[^0-9]/g, '') || 30) + ' hari\nOtomatis Keluar Saat Waktu Habis!')
				}).catch(e => m.reply('Gagal Menambahkan Sewa!'))
			}
			break
			case 'delsewa': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply(`Example:\n${prefix + command} https://chat.whatsapp.com/xxxx\n Or \n${prefix + command} id_group@g.us`)
				const urlny = text.split('chat.whatsapp.com/')[1].trim()
				if (checkStatus(urlny, sewa)) {
					await m.reply('Sukses Menghapus Sewa')
					await himmel.groupLeave(getStatus(urlny, sewa).id).catch(e => {});
					sewa.splice(getPosition(urlny, sewa), 1);
				} else m.reply(`${text} Tidak Terdaftar Di Database\nExample:\n${prefix + command} https://chat.whatsapp.com/xxxx\n Or \n${prefix + command} id_group@g.us`)
			}
			break
			case 'listsewa': {
				if (!isCreator) return m.reply(mess.owner)
				let txt = `*------「 LIST SEWA 」------*\n\n`
				for (let s of sewa) {
					txt += `➸ *ID*: ${s.id}\n➸ *Url*: https://chat.whatsapp.com/${s.url}\n➸ *Expired*: ${formatDate(s.expired)}\n\n`
				}
				m.reply(txt)
			}
			break
			case 'addpr': case 'addprem': case 'addpremium': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply(`Example:\n${prefix + command} @tag|waktu\n${prefix + command} @${m.sender.split('@')[0]}|30 hari`)
				let [teks1, teks2] = text.split('|').map(x => x.trim());
				const nmrnya = teks1.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
				const onWa = await himmel.onWhatsApp(nmrnya)
				if (!onWa.length > 0) return m.reply('Nomer Tersebut Tidak Terdaftar Di Whatsapp!')
				if (teks2) {
					if (db.users[nmrnya] && db.users[nmrnya].limit >= 0) {
						addExpired({ id: nmrnya, expired: teks2.replace(/[^0-9]/g, '') + 'd' }, premium);
						m.reply(`Sukses ${command} @${nmrnya.split('@')[0]} Selama ${teks2}`)
						db.users[nmrnya].limit += db.users[nmrnya].vip ? limit.vip : limit.premium
						db.users[nmrnya].money += db.users[nmrnya].vip ? money.vip : money.premium
					} else m.reply('Nomer tidak terdaftar di BOT !\nPastikan Nomer Pernah Menggunakan BOT!')
				} else m.reply(`Masukkan waktunya!\Example:\n${prefix + command} @tag|waktu\n${prefix + command} @${m.sender.split('@')[0]}|30d\n_d = day_`)
			}
			break
			case 'delpr': case 'delprem': case 'delpremium': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply(`Example:\n${prefix + command} @tag`)
				const nmrnya = text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
				if (db.users[nmrnya] && db.users[nmrnya].limit >= 0) {
					if (checkStatus(nmrnya, premium)) {
						premium.splice(getPosition(nmrnya, premium), 1);
						m.reply(`Sukses ${command} @${nmrnya.split('@')[0]}`)
						db.users[nmrnya].limit += db.users[nmrnya].vip ? limit.vip : limit.free
						db.users[nmrnya].money += db.users[nmrnya].vip ? money.vip : money.free
					} else m.reply(`User @${nmrnya.split('@')[0]} Bukan Premium❗`)
				} else m.reply('Nomer tidak terdaftar di BOT !')
			}
			break
			case 'listpr': case 'listprem': case 'listpremium': {
				if (!isCreator) return m.reply(mess.owner)
				let txt = `*------「 LIST PREMIUM 」------*\n\n`
				for (let userprem of premium) {
					txt += `➸ *Nomer*: @${userprem.id.split('@')[0]}\n➸ *Limit*: ${db.users[userprem.id].limit}\n➸ *Money*: ${db.users[userprem.id].money.toLocaleString('id-ID')}\n➸ *Expired*: ${formatDate(userprem.expired)}\n\n`
				}
				m.reply(txt)
			}
			break
			case 'upsw': {
				if (!isCreator) return m.reply(mess.owner)
				const statusJidList = Object.keys(db.users)
				const backgroundColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
				try {
					if (quoted.isMedia) {
						if (/image|video/.test(quoted.mime)) {
							await himmel.sendMessage('status@broadcast', {
								[`${quoted.mime.split('/')[0]}`]: await quoted.download(),
								caption: text || m.quoted?.body || ''
							}, { statusJidList, broadcast: true })
							m.react('✅')
						} else if (/audio/.test(quoted.mime)) {
							await himmel.sendMessage('status@broadcast', {
								audio: await quoted.download(),
								mimetype: 'audio/mp4',
								ptt: true
							}, { backgroundColor, statusJidList, broadcast: true })
							m.react('✅')
						} else m.reply('Only Support video/audio/image/text')
					} else if (quoted.text) {
						await himmel.sendMessage('status@broadcast', { text: text || m.quoted?.body || '' }, {
							textArgb: 0xffffffff,
							font: Math.floor(Math.random() * 9),
							backgroundColor, statusJidList,
							broadcast: true
						})
						m.react('✅')
					} else m.reply('Only Support video/audio/image/text')
				} catch (e) {
					m.reply('Gagal Mengupload Status Whatsapp!')
				}
			}
			break
			case 'addcase': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text && !text.startsWith('case')) return m.reply('Masukkan Casenya!')
				fs.readFile('himmel.js', 'utf8', (err, data) => {
					if (err) {
						console.error('Terjadi kesalahan saat membaca file:', err);
						return;
					}
					const posisi = data.indexOf("case '19rujxl1e':");
					if (posisi !== -1) {
						const codeBaru = data.slice(0, posisi) + '\n' + `${text}` + '\n' + data.slice(posisi);
						fs.writeFile('himmel.js', codeBaru, 'utf8', (err) => {
							if (err) {
								m.reply('Terjadi kesalahan saat menulis file: ', err);
							} else m.reply('Case berhasil ditambahkan');
						});
					} else m.reply('Gagal Menambahkan case!');
				});
			}
			break
			case 'getcase': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply('Masukkan Nama Casenya!')
				try {
					const getCase = (cases) => {
						return "case"+`'${cases}'`+fs.readFileSync("himmel.js").toString().split('case \''+cases+'\'')[1].split("break")[0]+"break"
					}
					m.reply(`${getCase(text)}`)
				} catch (e) {
					m.reply(`case ${text} tidak ditemukan!`)
				}
			}
			break
			case 'delcase': {
				if (!isCreator) return m.reply(mess.owner)
				if (!text) return m.reply('Masukkan Nama Casenya!')
				fs.readFile('himmel.js', 'utf8', (err, data) => {
					if (err) {
						console.error('Terjadi kesalahan saat membaca file:', err);
						return;
					}
					const regex = new RegExp(`case\\s+'${text.toLowerCase()}':[\\s\\S]*?break`, 'g');
					const modifiedData = data.replace(regex, '');
					fs.writeFile('himmel.js', modifiedData, 'utf8', (err) => {
						if (err) {
							m.reply('Terjadi kesalahan saat menulis file: ', err);
						} else m.reply('Case berhasil dihapus dari file');
					});
				});
			}
			break
			case 'backup': {
				if (!isCreator) return m.reply(mess.owner)
				switch (args[0]) {
					case 'all':
					let bekup = './database/backup_all.tar.gz';
					tarBackup('./', bekup).then(() => {
						return m.reply({
							document: fs.readFileSync(bekup),
							mimetype: 'application/gzip',
							fileName: 'backup_all.tar.gz'
						})
					}).catch(e => m.reply('Gagal backup: ', + e))
					break
					case 'auto':
					if (set.autobackup) return m.reply('Sudah Aktif Sebelumnya!')
					set.autobackup = true
					m.reply('Sukses Mengaktifkan Auto Backup')
					break
					case 'session':
					await m.reply({
						document: fs.readFileSync('./Himmel/creds.json'),
						mimetype: 'application/json',
						fileName: 'creds.json'
					});
					break
					case 'database':
					let tglnya = new Date().toISOString().replace(/[:.]/g, '-');
					let datanya = './database/' + tempatDB;
					if (tempatDB.startsWith('mongodb')) {
						datanya = './database/backup_database.json';
						fs.writeFileSync(datanya, JSON.stringify(global.db, null, 2), 'utf-8');
					}
					await m.reply({
						document: fs.readFileSync(datanya),
						mimetype: 'application/json',
						fileName: tglnya + '_database.json'
					})
					break
					default:
					m.reply('Gunakan perintah:\n- backup all\n- backup auto\n- backup session\n- backup database');
				}
			}
			break
			case 'getsession': {
				if (!isCreator) return m.reply(mess.owner)
				await m.reply({
					document: fs.readFileSync('./Himmel/creds.json'),
					mimetype: 'application/json',
					fileName: 'creds.json'
				});
			}
			break
			case 'deletesession': case 'delsession': {
				if (!isCreator) return m.reply(mess.owner)
				fs.readdir('./Himmel', async function (err, files) {
					if (err) {
						console.error('Unable to scan directory: ' + err);
						return m.reply('Unable to scan directory: ' + err);
					}
					let filteredArray = await files.filter(item => ['session-', 'pre-key', 'sender-key', 'app-state'].some(ext => item.startsWith(ext)));					
					let teks = `Terdeteksi ${filteredArray.length} Session file\n\n`
					if(filteredArray.length == 0) return m.reply(teks);
					filteredArray.map(function(e, i) {
						teks += (i+1)+`. ${e}\n`
					})
					if (text && text == 'true') {
						let { key } = await m.reply('Menghapus Session File..')
						await filteredArray.forEach(function (file) {
							fs.unlinkSync('./Himmel/' + file)
						});
						sleep(2000)
						m.reply('Berhasil Menghapus Semua Sampah Session', { edit: key })
					} else m.reply(teks + `\nKetik _${prefix + command} true_\nUntuk Menghapus`)
				});
			}
			break
			case 'deletesampah': case 'delsampah': {
				if (!isCreator) return m.reply(mess.owner)
				fs.readdir('./database/sampah', async function (err, files) {
					if (err) {
						console.error('Unable to scan directory: ' + err);
						return m.reply('Unable to scan directory: ' + err);
					}
					let filteredArray = await files.filter(item => ['gif', 'png', 'bin','mp3', 'mp4', 'jpg', 'webp', 'webm', 'opus', 'jpeg'].some(ext => item.endsWith(ext)));
					let teks = `Terdeteksi ${filteredArray.length} Sampah file\n\n`
					if(filteredArray.length == 0) return m.reply(teks);
					filteredArray.map(function(e, i) {
						teks += (i+1)+`. ${e}\n`
					})
					if (text && text == 'true') {
						let { key } = await m.reply('Menghapus Sampah File..')
						await filteredArray.forEach(function (file) {
							fs.unlinkSync('./database/sampah/' + file)
						});
						sleep(2000)
						m.reply('Berhasil Menghapus Semua Sampah', { edit: key })
					} else m.reply(teks + `\nKetik _${prefix + command} true_\nUntuk Menghapus`)
				});
			}
			break
			case 'setnamebot': case 'setbotname': {
				if (!isCreator) return m.reply(mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					if (db?.set?.[botNumber]?.setbotname) db.set[botNumber].setbotname = teksnya
					m.reply('Sukses')
				} else m.reply(`Contoh: ${prefix + command} textnya`)
			}
			break
			case 'setpacknamebot': case 'setbotpackname': {
				if (!isCreator) return m.reply(mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					if (db?.set?.[botNumber]?.packname) db.set[botNumber].packname = teksnya
					m.reply('Sukses')
				} else m.reply(`Contoh: ${prefix + command} textnya`)
			}
			break
			case 'setauthorbot': case 'setbotauthor': {
				if (!isCreator) return m.reply(mess.owner)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					if (db?.set?.[botNumber]?.author) db.set[botNumber].author = teksnya
					m.reply('Sukses')
				} else m.reply(`Contoh: ${prefix + command} textnya`)
			}
			break
			// Group Menu
			case 'gminfo': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)

				try {
					const metadata = await himmel.groupMetadata(m.chat);
					const owner = metadata.owner ? metadata.owner.split('@')[0] : 'Tidak Ditemukan';
					const creation = moment(metadata.creation * 1000).tz('Asia/Jakarta').format('DD/MM/YYYY HH:mm:ss');
					
					let infoText = `*Informasi Grup: ${metadata.subject}*\n\n`;
					infoText += `*ID:* ${metadata.id}\n`;
					infoText += `*Dibuat oleh:* @${owner}\n`;
					infoText += `*Pada:* ${creation}\n`;
					infoText += `*Total Anggota:* ${metadata.participants.length}\n`;
					infoText += `*Admin Hanya Bisa Kirim Pesan:* ${metadata.announce ? 'Ya 🟢' : 'Tidak 🔴'}\n`;
					infoText += `*Admin Hanya Bisa Edit Info:* ${metadata.restrict ? 'Ya 🟢' : 'Tidak 🔴'}\n`;
					infoText += `*Persetujuan Anggota Baru:* ${metadata.joinApprovalMode ? 'Aktif 🟢' : 'Nonaktif 🔴'}\n`;
					infoText += `*Deskripsi:*\n${metadata.desc || 'Tidak ada deskripsi.'}`;
					
					await m.reply(infoText, { mentions: [metadata.owner] });

				} catch (e) {
					console.error(e);
					m.reply('Gagal mengambil informasi grup.');
				}
			}
			break
			case 'groupsetting': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)

				const [setting, value] = args;
				if (!setting) {
					const helpText = `*Panel Pengaturan Grup*\n\nKelola pengaturan lanjutan grup dengan mudah.\n\n*Format:*\n${prefix+command} <pengaturan> <nilai>\n\n*Pengaturan Tersedia:*\n` +
					`- \`messages\` (Siapa yang bisa kirim pesan)\n  Nilai: \`all\`, \`admins\`\n\n` +
					`- \`editinfo\` (Siapa yang bisa edit info grup)\n  Nilai: \`all\`, \`admins\`\n\n` +
					`- \`joinapproval\` (Persetujuan anggota baru)\n  Nilai: \`on\`, \`off\`\n\n` +
					`*Contoh:*\n${prefix+command} messages admins`;
					return m.reply(helpText);
				}

				try {
					let successMessage = '';
					switch (setting.toLowerCase()) {
						case 'messages':
							if (value === 'all') {
								await himmel.groupSettingUpdate(m.chat, 'not_announcement');
								successMessage = 'Sekarang semua anggota dapat mengirim pesan.';
							} else if (value === 'admins') {
								await himmel.groupSettingUpdate(m.chat, 'announcement');
								successMessage = 'Sekarang hanya admin yang dapat mengirim pesan.';
							} else {
								return m.reply('Nilai tidak valid untuk `messages`. Gunakan `all` atau `admins`.');
							}
							break;
						
						case 'editinfo':
							if (value === 'all') {
								await himmel.groupSettingUpdate(m.chat, 'unlocked');
								successMessage = 'Sekarang semua anggota dapat mengedit info grup.';
							} else if (value === 'admins') {
								await himmel.groupSettingUpdate(m.chat, 'locked');
								successMessage = 'Sekarang hanya admin yang dapat mengedit info grup.';
							} else {
								return m.reply('Nilai tidak valid untuk `editinfo`. Gunakan `all` atau `admins`.');
							}
							break;

						case 'joinapproval':
							if (value === 'on') {
								await himmel.groupJoinApprovalMode(m.chat, 'on');
								successMessage = 'Fitur persetujuan anggota baru telah diaktifkan.';
							} else if (value === 'off') {
								await himmel.groupJoinApprovalMode(m.chat, 'off');
								successMessage = 'Fitur persetujuan anggota baru telah dinonaktifkan.';
							} else {
								return m.reply('Nilai tidak valid untuk `joinapproval`. Gunakan `on` atau `off`.');
							}
							break;

						default:
							return m.reply(`Pengaturan \`${setting}\` tidak ditemukan.`);
					}
					m.reply(`✅ *Sukses!*\n${successMessage}`);
				} catch (e) {
					console.error(e);
					m.reply('Gagal mengubah pengaturan grup.');
				}
			}
			break
			case 'joinrequest': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)

				const [action, ...targets] = args;
				if (!action) {
					const helpText = `*Manajemen Permintaan Bergabung*\n\nKelola permintaan dari pengguna yang ingin bergabung ke grup.\n\n*Format:*\n${prefix+command} <aksi> [target]\n\n*Aksi Tersedia:*\n` +
					`- \`list\`: Melihat daftar semua permintaan yang tertunda.\n` +
					`- \`approve\`: Menyetujui permintaan. Target bisa \`all\` atau \`@tag\`.\n` +
					`- \`reject\`: Menolak permintaan. Target bisa \`all\` atau \`@tag\`.\n\n` +
					`*Contoh:*\n${prefix+command} approve all`;
					return m.reply(helpText);
				}

				try {
					const requests = await himmel.groupRequestParticipantsList(m.chat);
					if (requests.length === 0) {
						return m.reply('Tidak ada permintaan bergabung yang tertunda saat ini.');
					}
					const requestJids = requests.map(r => r.jid);

					switch (action.toLowerCase()) {
						case 'list':
							const listText = `*Daftar Permintaan Bergabung (${requests.length})*\n\n` +
							requests.map((r, i) => `${i+1}. @${r.jid.split('@')[0]}`).join('\n');
							m.reply(listText, { mentions: requestJids });
							break;

						case 'approve':
						case 'reject':
							let targetJids = [];
							if (targets[0] && targets[0].toLowerCase() === 'all') {
								targetJids = requestJids;
							} else {
								targetJids = m.mentionedJid;
							}

							if (targetJids.length === 0) {
								return m.reply(`Harap tentukan target. Gunakan \`all\` atau tag pengguna yang ada di daftar permintaan.`);
							}
							
							const results = await himmel.groupRequestParticipantsUpdate(m.chat, targetJids, action);
							m.reply(`Sukses memproses ${results.length} permintaan dengan aksi *${action}*.`);
							break;

						default:
							m.reply(`Aksi \`${action}\` tidak valid. Gunakan \`list\`, \`approve\`, atau \`reject\`.`);
							break;
					}
				} catch (e) {
					console.error(e);
					m.reply('Gagal memproses permintaan bergabung. Pastikan fitur persetujuan anggota aktif.');
				}
			}
			break
			case 'add': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					try {
						await himmel.groupParticipantsUpdate(m.chat, [numbersOnly], 'add').then(async (res) => {
							for (let i of res) {
								let invv = await himmel.groupInviteCode(m.chat)
								const statusMessages = {
									200: `Berhasil menambahkan @${numbersOnly.split('@')[0]} ke grup!`,
									401: 'Dia Memblokir Bot!',
									409: 'Dia Sudah Join!',
									500: 'Grup Penuh!'
								};
								if (statusMessages[i.status]) {
									return m.reply(statusMessages[i.status]);
								} else if (i.status == 408) {
									await m.reply(`@${numbersOnly.split('@')[0]} Baru-Baru Saja Keluar Dari Grub Ini!\n\nKarena Target Private\n\nUndangan Akan Dikirimkan Ke\n-> wa.me/${numbersOnly.replace(/\D/g, '')}\nMelalui Jalur Pribadi`)
									await m.reply(`${'https://chat.whatsapp.com/' + invv}\n------------------------------------------------------\n\nAdmin: @${m.sender.split('@')[0]}\nMengundang anda ke group ini\nSilahkan masuk jika berkehendak🙇`, { detectLink: true, chat: numbersOnly, quoted: fkontak }).catch((err) => m.reply('Gagal Mengirim Undangan!'))
								} else if (i.status == 403) {
									let a = i.content.content[0].attrs
									await himmel.sendGroupInvite(m.chat, numbersOnly, a.code, a.expiration, m.metadata.subject, `Admin: @${m.sender.split('@')[0]}\nMengundang anda ke group ini\nSilahkan masuk jika berkehendak🙇`, null, { mentions: [m.sender] })
									await m.reply(`@${numbersOnly.split('@')[0]} Tidak Dapat Ditambahkan\n\nKarena Target Private\n\nUndangan Akan Dikirimkan Ke\n-> wa.me/${numbersOnly.replace(/\D/g, '')}\nMelalui Jalur Pribadi`)
								} else m.reply('Gagal Add User\nStatus : ' + i.status)
							}
						})
					} catch (e) {
						m.reply('Terjadi Kesalahan! Gagal Add User')
					}
				} else m.reply(`Contoh: ${prefix + command} 62xxx`)
			}
			break
			case 'kick': case 'dor': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					await himmel.groupParticipantsUpdate(m.chat, [numbersOnly], 'remove').catch((err) => m.reply('Gagal!'))
				} else m.reply(`Contoh: ${prefix + command} 62xxx`)
			}
			break
			case 'promote': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					await himmel.groupParticipantsUpdate(m.chat, [numbersOnly], 'promote').catch((err) => m.reply('Gagal!'))
				} else m.reply(`Contoh: ${prefix + command} 62xxx`)
			}
			break
			case 'demote': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					await himmel.groupParticipantsUpdate(m.chat, [numbersOnly], 'demote').catch((err) => m.reply('Gagal!'))
				} else m.reply(`Contoh: ${prefix + command} 62xxx`)
			}
			break
			case 'warn': case 'warning': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					if (!db.groups[m.chat].warn[numbersOnly]) {
						db.groups[m.chat].warn[numbersOnly] = 1
						m.reply('Peringatan 1/4, akan dikick sewaktu waktu❗')
					} else if (db.groups[m.chat].warn[numbersOnly] >= 3) {
						await himmel.groupParticipantsUpdate(m.chat, [numbersOnly], 'remove').catch((err) => m.reply('Gagal!'))
						delete db.groups[m.chat].warn[numbersOnly]
					} else {
						db.groups[m.chat].warn[numbersOnly] += 1
						m.reply(`Peringatan ${db.groups[m.chat].warn[numbersOnly]}/4, akan dikick sewaktu waktu❗`)
					}
				} else m.reply(`Contoh: ${prefix + command} 62xxx`)
			}
			break
			case 'unwarn': case 'delwarn': case 'unwarning': case 'delwarning': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
					if (db.groups[m.chat]?.warn?.[numbersOnly]) {
						delete db.groups[m.chat].warn[numbersOnly]
						m.reply('Berhasil Menghapus Warning!')
					}
				} else m.reply(`Contoh: ${prefix + command} 62xxx`)
			}
			break
			case 'setname': case 'setnamegc': case 'setsubject': case 'setsubjectgc': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await himmel.groupUpdateSubject(m.chat, teksnya).catch((err) => m.reply('Gagal!'))
				} else m.reply(`Contoh: ${prefix + command} textnya`)
			}
			break
			case 'setdesc': case 'setdescgc': case 'setdesk': case 'setdeskgc': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				if (text || m.quoted) {
					const teksnya = text ? text : m.quoted.text
					await himmel.groupUpdateDescription(m.chat, teksnya).catch((err) => m.reply('Gagal!'))
				} else m.reply(`Contoh: ${prefix + command} textnya`)
			}
			break
			case 'setppgc': {
				if (!isCreator) return m.reply(mess.owner)
				if (!/image/.test(mime)) return m.reply(`Kirim/Reply gambar dengan caption ${prefix + command}`)
				m.reply(mess.wait)
				try {
					const media = await quoted.download()
					await himmel.updateProfilePicture(m.chat, media)
					m.reply('Sukses mengubah foto profil bot.')
				} catch (e) {
					console.error(e)
					m.reply('Gagal mengubah foto profil. Terjadi error.')
				}
			}
			break
			case 'delppgc': {
				if (!isCreator) return m.reply(mess.owner)
				try {
					await himmel.removeProfilePicture(m.chat)
					m.reply('Sukses menghapus foto profil bot.')
				} catch (e) {
					console.error(e)
					m.reply('Gagal menghapus foto profil atau sudah tidak ada.')
				}
			}
			break
			case 'delete': case 'del': case 'd': {
				if (!m.quoted) return m.reply('Reply pesan yang mau di delete')
				await himmel.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: m.isBotAdmin ? false : true, id: m.quoted.id, participant: m.quoted.sender }})
			}
			break
			case 'pin': case 'unpin': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				await himmel.sendMessage(m.chat, { pin: { type: command == 'pin' ? 1 : 0, time: 2592000, key: m.quoted ? m.quoted.key : m.key }})
			}
			break
			case 'linkgroup': case 'linkgrup': case 'linkgc': case 'urlgroup': case 'urlgrup': case 'urlgc': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				let response = await himmel.groupInviteCode(m.chat)
				await m.reply(`https://chat.whatsapp.com/${response}\n\nLink Group : ${(store.groupMetadata[m.chat] ? store.groupMetadata[m.chat] : (store.groupMetadata[m.chat] = await himmel.groupMetadata(m.chat))).subject}`, { detectLink: true })
			}
			break
			case 'revoke': case 'newlink': case 'newurl': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				await himmel.groupRevokeInvite(m.chat).then((a) => {
					m.reply(`Sukses Menyetel Ulang, Tautan Undangan Grup ${m.metadata.subject}`)
				}).catch((err) => m.reply('Gagal!'))
			}
			break
			case 'tagall': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				
				let teks = `*📢 Panggilan untuk Semua Anggota*\n\n*Pesan dari Admin:* ${q ? q : 'Harap perhatikan informasi ini.'}\n\n`
				for (let mem of m.metadata.participants) {
					teks += `${setv} @${mem.id.split('@')[0]}\n`
				}
				await m.reply(teks, { mentions: m.metadata.participants.map(a => a.id) })
			}
			break
			case 'group':
			case 'grup':
			case 'gc': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)

				const metadata = await himmel.groupMetadata(m.chat);
				const mainText = `*Panel Kontrol Grup: ${metadata.subject}*\n\nKelola semua pengaturan untuk grup ini melalui menu interaktif di bawah.`;
				
				const createToggleRow = (displayName, featureKey, setting, enabledText, disabledText) => {
					const isEnabled = metadata[featureKey];
					const action = isEnabled ? disabledText.toLowerCase() : enabledText.toLowerCase();
					const emoji = isEnabled ? '🟢' : '🔴';
					const statusText = isEnabled ? enabledText : disabledText;
					return {
						title: `${displayName}: ${emoji} ${statusText}`,
						description: `Klik untuk mengubah ke status ${action.toUpperCase()}`,
						id: `${prefix}groupsetting ${setting} ${action}`
					};
				};

				const listConfig = {
					title: '⚙️ Pengaturan Grup',
					text: mainText,
					footer: `Pilih salah satu opsi untuk melanjutkan.`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'PENGATURAN GRUP',
							sections: [{
								title: 'Pengaturan Dasar',
								rows: [
									createToggleRow('Kirim Pesan', 'announce', 'messages', 'Semua Anggota', 'Hanya Admin'),
									createToggleRow('Edit Info Grup', 'restrict', 'editinfo', 'Semua Anggota', 'Hanya Admin')
								]
							}, {
								title: 'Manajemen Anggota',
								rows: [
									createToggleRow('Persetujuan Anggota', 'joinApprovalMode', 'joinapproval', 'Aktif', 'Nonaktif'),
									{ title: 'Daftar Permintaan Bergabung', description: 'Lihat & kelola permintaan bergabung', id: `${prefix}joinrequest list` }
								]
							}, {
								title: 'Fitur Chat',
								rows: [
									{ title: '🔗 Link Undangan Grup', description: 'Dapatkan link undangan untuk grup ini.', id: `${prefix}linkgrup` },
									{ title: '⏳ Atur Pesan Sementara', description: 'Aktifkan atau nonaktifkan pesan sementara.', id: `${prefix}setdmdgc` }
								]
							}]
						})
					}],
					mentions: [m.sender]
				};
				await himmel.sendListMsg(m.chat, listConfig, { quoted: m });
			}
			break
			case 'announce':
			case 'pengumuman': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.quoted && !text) return m.reply('Harap reply pesan atau ketik pesan yang ingin diumumkan.')

				try {
					const metadata = await himmel.groupMetadata(m.chat);
					const announceGroupJid = metadata.linkedParent;

					if (!metadata.isCommunity || !announceGroupJid) {
						return m.reply('Perintah ini hanya dapat digunakan di grup yang terhubung dengan Komunitas dan memiliki Grup Pengumuman.');
					}

					const messageToSend = m.quoted ? { forward: m.quoted.fakeObj } : { text: text };
					
					await himmel.sendMessage(announceGroupJid, messageToSend);
					m.reply(`✅ Pesan berhasil dikirim ke Grup Pengumuman Komunitas.`);

				} catch (e) {
					console.error(e);
					m.reply('Gagal mengirim pengumuman. Terjadi error.');
				}
			}
			break
			case 'setdmdgc': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)

				if (args[0]) { // Proses jika ada argumen
					const durationMap = { '24h': 86400, '7d': 604800, '90d': 7776000, 'off': 0 };
					if (!durationMap.hasOwnProperty(args[0])) {
						return m.reply('Durasi tidak valid. Silakan pilih dari menu.');
					}
					try {
						await himmel.groupToggleEphemeral(m.chat, durationMap[args[0]]);
						m.reply(`✅ Sukses mengatur pesan sementara menjadi *${args[0]}*.`);
					} catch(e) {
						m.reply('Gagal mengatur pesan sementara.');
					}
					return;
				}

				// Tampilkan menu jika tidak ada argumen
				const listConfig = {
					title: '⏳ Atur Pesan Sementara',
					text: 'Pilih durasi untuk pesan sementara di grup ini. Pesan baru akan hilang setelah durasi yang dipilih.',
					footer: 'Pilihan Anda akan diterapkan untuk semua anggota.',
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'PILIH DURASI',
							sections: [{
								title: 'Durasi Tersedia',
								rows: [
									{ title: '24 Jam', description: 'Pesan akan hilang setelah 24 jam.', id: `${prefix}setdmdgc 24h` },
									{ title: '7 Hari', description: 'Pesan akan hilang setelah 7 hari.', id: `${prefix}setdmdgc 7d` },
									{ title: '90 Hari', description: 'Pesan akan hilang setelah 90 hari.', id: `${prefix}setdmdgc 90d` },
									{ title: 'Nonaktif', description: 'Matikan fitur pesan sementara.', id: `${prefix}setdmdgc off` }
								]
							}]
						})
					}],
				};
				await himmel.sendListMsg(m.chat, listConfig, { quoted: m });
			}
			break
			case 'hidetag': case 'h': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				await m.reply(q ? q : '', { mentions: m.metadata.participants.map(a => a.id) })
			}
			break
			case 'totag': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!m.isAdmin) return m.reply(mess.admin)
				if (!m.isBotAdmin) return m.reply(mess.botAdmin)
				if (!m.quoted) return m.reply(`Reply pesan dengan caption ${prefix + command}`)
				delete m.quoted.chat
				await himmel.sendMessage(m.chat, { forward: m.quoted.fakeObj, mentions: m.metadata.participants.map(a => a.id) })
			}
			break
			case 'listonline': case 'liston': {
				if (!m.isGroup) return m.reply(mess.group)
				let id = args && /\d+\-\d+@g.us/.test(args[0]) ? args[0] : m.chat
				if (!store.presences || !store.presences[id]) return m.reply('Sedang Tidak ada yang online!')
				let online = [...Object.keys(store.presences[id]), botNumber]
				await m.reply('List Online:\n\n' + online.map(v => setv + ' @' + v.replace(/@.+/, '')).join`\n`, { mentions: online }).catch((e) => m.reply('Sedang Tidak Ada Yang Online..'))
			}
			break
			// Bot Menu
			case 'owner': case 'listowner': {
				await himmel.sendContact(m.chat, ownerNumber, m);
			}
			break
			case 'profile': case 'cek': {
				const user = Object.keys(db.users)
				const infoUser = db.users[m.sender]
				await m.reply(`*👤Profile @${m.sender.split('@')[0]}* :\n🐋User Bot : ${user.includes(m.sender) ? 'True' : 'False'}\n🔥User : ${isVip ? 'VIP' : isPremium ? 'PREMIUM' : 'FREE'}${isPremium ? `\n⏳Expired : ${checkStatus(m.sender, premium) ? formatDate(getExpired(m.sender, db.premium)) : '-'}` : ''}\n🎫Limit : ${infoUser.limit}\n💰Uang : ${infoUser ? infoUser.money.toLocaleString('id-ID') : '0'}`)
			}
			break
			case 'leaderboard': {
				const entries = Object.entries(db.users).sort((a, b) => b[1].money - a[1].money).slice(0, 10).map(entry => entry[0]);
				let teksnya = '╭──❍「 *LEADERBOARD* 」❍\n'
				for (let i = 0; i < entries.length; i++) {
					teksnya += `│• ${i + 1}. @${entries[i].split('@')[0]}\n│• Balance : ${db.users[entries[i]].money.toLocaleString('id-ID')}\n│\n`
				}
				m.reply(teksnya + '╰──────❍');
			}
			break
			case 'totalpesan': {
				let messageCount = {};
				let messages = store?.messages[m.chat]?.array || [];
				let participants = m?.metadata?.participants?.map(p => p.id) || store?.messages[m.chat]?.array?.map(p => p.key.participant) || [];
				messages.forEach(mes => {
					if (mes.key?.participant && mes.message) {
						messageCount[mes.key.participant] = (messageCount[mes.key.participant] || 0) + 1;
					}
				});
				let totalMessages = Object.values(messageCount).reduce((a, b) => a + b, 0);
				let date = new Date().toLocaleDateString('id-ID');
				let zeroMessageUsers = participants.filter(user => !messageCount[user]).map(user => `- @${user.replace(/[^0-9]/g, '')}`);
				let messageList = Object.entries(messageCount).map(([sender, count], index) => `${index + 1}. @${sender.replace(/[^0-9]/g, '')}: ${count} Pesan`);
				let result = `Total Pesan ${totalMessages} dari ${participants.length} anggota\nPada tanggal ${date}:\n${messageList.join('\n')}\n\nNote: ${text.length > 0 ? `\n${zeroMessageUsers.length > 0 ? `Sisa Anggota yang tidak mengirim pesan (Sider):\n${zeroMessageUsers.join('\n')}` : 'Semua anggota sudah mengirim pesan!'}` : `\nCek Sider? ${prefix + command} --sider`}`;
				m.reply(result)
			}
			break
			case 'totalfitur': {
				const total = ((fs.readFileSync('./himmel.js').toString()).match(/case '/g) || []).length
				m.reply(`Total Fitur : ${total}`);
			}
			break
			case 'daily': case 'claim': {
				daily(m, db)
			}
			break
			case 'transfer': case 'tf': {
				transfer(m, args, db)
			}
			break
			case 'buy': {
				buy(m, args, db)
			}
			break
			case 'react': {
				himmel.sendMessage(m.chat, { react: { text: args[0], key: m.quoted ? m.quoted.key : m.key }})
			}
			break
			case 'tagme': {
				m.reply(`@${m.sender.split('@')[0]}`, { mentions: [m.sender] })
			}
			break
			case 'runtime':
			case 'tes':
			case 'bot': {
				// Jika bukan Owner, hanya tampilkan runtime
				if (!isCreator) return m.reply(`*Bot Telah Online Selama*\n*${runtime(process.uptime())}*`)

				const subcommand = args[0] ? args[0].toLowerCase() : null;

				// Jika tidak ada argumen, tampilkan Control Panel interaktif
				if (!subcommand) {
					const runtimeText = `*Bot Telah Online Selama:*\n${runtime(process.uptime())}`;
					const mainText = `Selamat datang di *Bot Control Panel*.\n\nPilih pengaturan yang ingin Anda lihat atau ubah dari daftar di bawah ini.`;

					// Fungsi pembantu untuk membuat baris toggle (On/Off) secara dinamis
					const createToggleRow = (displayName, featureKey) => {
						const currentStatus = set[featureKey];
						const action = currentStatus ? 'off' : 'on';
						const emoji = currentStatus ? '🟢' : '🔴';
						const statusText = currentStatus ? 'AKTIF' : 'NONAKTIF';
						return {
							title: `${displayName}: ${emoji} ${statusText}`,
							description: `Klik untuk ${currentStatus ? 'MENONAKTIFKAN' : 'MENGAKTIFKAN'} fitur ini.`,
							id: `${prefix}bot ${featureKey} ${action}`
						};
					};

					// Konfigurasi untuk interactive list message
					const listConfig = {
						title: '⚙️ Bot Control Panel',
						text: `${runtimeText}\n\n${mainText}`,
						footer: `Owner: ${m.pushName}`,
						buttons: [{
							name: 'single_select',
							buttonParamsJson: JSON.stringify({
								title: 'PENGATURAN BOT',
								sections: [{
									title: 'Mode Operasi Bot',
									rows: [
										{ title: `Mode Publik ${himmel.public ? '✔️' : ''}`, description: 'Bot dapat digunakan oleh semua orang.', id: `${prefix}bot mode public` },
										{ title: `Mode Pribadi (Self) ${!himmel.public ? '✔️' : ''}`, description: 'Bot hanya merespon perintah dari Owner.', id: `${prefix}bot mode self` },
										{ title: `Mode Grup Saja ${set.grouponly && !set.privateonly ? '✔️' : ''}`, description: 'Bot hanya aktif di dalam grup.', id: `${prefix}bot mode group` },
										{ title: `Mode Private Saja ${set.privateonly && !set.grouponly ? '✔️' : ''}`, description: 'Bot hanya aktif di chat pribadi.', id: `${prefix}bot mode private` }
									]
								}, {
									title: 'Pengaturan Fitur (On/Off)',
									rows: [
										createToggleRow('Anti Panggilan', 'anticall'),
										createToggleRow('Auto Bio', 'autobio'),
										createToggleRow('Auto Read Pesan', 'autoread'),
										createToggleRow('Auto Mengetik', 'autotyping'),
										createToggleRow('Auto Read Status', 'readsw'),
										createToggleRow('Anti Spam', 'antispam'),
										createToggleRow('Multi Prefix', 'multiprefix')
									]
								}, {
									title: 'Lainnya',
									rows: [{
										title: '📊 Lihat Detail Pengaturan',
										description: 'Menampilkan status semua pengaturan saat ini dalam format teks.',
										id: `${prefix}bot settings`
									}]
								}]
							})
						}],
						mentions: [m.sender]
					};
					return await himmel.sendListMsg(m.chat, listConfig, { quoted: m });
				}

				// Switch untuk menangani sub-perintah yang dipilih dari list
				switch (subcommand) {
					case 'mode':
						const mode = args[1]?.toLowerCase();
						if (!mode) return m.reply(`Mode tidak valid. Pilih dari menu interaktif.`);
						let modeReply = '';
						if (mode === 'public' || mode === 'all') {
							if (himmel.public) return m.reply('*Mode Publik sudah aktif sebelumnya.*');
							himmel.public = set.public = true;
							set.grouponly = false; // Nonaktifkan mode spesifik saat publik
							set.privateonly = false;
							modeReply = 'Publik';
						} else if (mode === 'self') {
							if (!himmel.public) return m.reply('*Mode Pribadi (Self) sudah aktif sebelumnya.*');
							himmel.public = set.public = false;
							set.grouponly = false;
							set.privateonly = false;
							modeReply = 'Pribadi (Self)';
						} else if (mode === 'group') {
							himmel.public = true; // Mode grup/private tetap public agar bot bisa dibaca
							set.grouponly = true;
							set.privateonly = false;
							modeReply = 'Grup Saja';
						} else if (mode === 'private') {
							himmel.public = true;
							set.grouponly = false;
							set.privateonly = true;
							modeReply = 'Private Saja';
						} else {
							return m.reply('Mode tidak dikenal. Pilih: public, self, group, atau private.');
						}
						m.reply(`✅ Mode bot berhasil diubah menjadi *${modeReply}*.`);
						break;

					case 'anticall':
					case 'autobio':
					case 'autoread':
					case 'autotyping':
					case 'readsw':
					case 'multiprefix':
					case 'antispam':
						const action = args[1]?.toLowerCase();
						if (action !== 'on' && action !== 'off') return m.reply(`Aksi tidak valid. Gunakan 'on' atau 'off'.`);
						
						if (action === 'on') {
							if (set[subcommand]) return m.reply(`*Fitur ${subcommand} sudah aktif sebelumnya.*`);
							set[subcommand] = true;
							m.reply(`✅ Fitur *${subcommand}* berhasil diaktifkan.`);
						} else { // action === 'off'
							if (!set[subcommand]) return m.reply(`*Fitur ${subcommand} sudah nonaktif sebelumnya.*`);
							set[subcommand] = false;
							m.reply(`✅ Fitur *${subcommand}* berhasil dinonaktifkan.`);
						}
						break;

					case 'set':
					case 'settings':
						let settingsBot = Object.entries(set).map(([key, value]) => {
							let list;
							if (key === 'status') {
								list = new Date(value).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
							} else if (typeof value === 'boolean') {
								list = value ? 'on 🟢' : 'off 🔴';
							} else {
								list = value;
							}
							return `- *${key.charAt(0).toUpperCase() + key.slice(1)}* : ${list}`;
						}).join('\n');
						m.reply(`*Pengaturan Bot @${botNumber.split('@')[0]}*\n\n${settingsBot}`);
						break;

					default:
						m.reply(`Pengaturan \`${subcommand}\` tidak ditemukan. Silakan pilih dari menu interaktif.`);
						break;
				}
			}
			break
			case 'ping': case 'botstatus': case 'statusbot': {
				const used = process.memoryUsage()
				const cpus = os.cpus().map(cpu => {
					cpu.total = Object.keys(cpu.times).reduce((last, type) => last + cpu.times[type], 0)
					return cpu
				})
				const cpu = cpus.reduce((last, cpu, _, { length }) => {
					last.total += cpu.total
					last.speed += cpu.speed / length
					last.times.user += cpu.times.user
					last.times.nice += cpu.times.nice
					last.times.sys += cpu.times.sys
					last.times.idle += cpu.times.idle
					last.times.irq += cpu.times.irq
					return last
				}, {
					speed: 0,
					total: 0,
					times: {
						user: 0,
						nice: 0,
						sys: 0,
						idle: 0,
						irq: 0
					}
				})
				let timestamp = speed()
				let latensi = speed() - timestamp
				neww = performance.now()
				oldd = performance.now()
				respon = `Kecepatan Respon ${latensi.toFixed(4)} _Second_ \n ${oldd - neww} _miliseconds_\n\nRuntime : ${runtime(process.uptime())}\n\n💻 Info Server\nRAM: ${formatp(os.totalmem() - os.freemem())} / ${formatp(os.totalmem())}\n\n_NodeJS Memory Usaage_\n${Object.keys(used).map((key, _, arr) => `${key.padEnd(Math.max(...arr.map(v=>v.length)),' ')}: ${formatp(used[key])}`).join('\n')}\n\n${cpus[0] ? `_Total CPU Usage_\n${cpus[0].model.trim()} (${cpu.speed} MHZ)\n${Object.keys(cpu.times).map(type => `- *${(type + '*').padEnd(6)}: ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`).join('\n')}\n_CPU Core(s) Usage (${cpus.length} Core CPU)_\n${cpus.map((cpu, i) => `${i + 1}. ${cpu.model.trim()} (${cpu.speed} MHZ)\n${Object.keys(cpu.times).map(type => `- *${(type + '*').padEnd(6)}: ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`).join('\n')}`).join('\n\n')}` : ''}`.trim()
				m.reply(respon)
			}
			break
			case 'speedtest': case 'speed': {
				m.reply('Testing Speed...')
				let cp = require('child_process')
				let { promisify } = require('util')
				let exec = promisify(cp.exec).bind(cp)
				let o
				try {
					o = await exec('python3 speed.py --share')
				} catch (e) {
					o = e
				} finally {
					let { stdout, stderr } = o
					if (stdout.trim()) m.reply(stdout)
					if (stderr.trim()) m.reply(stderr)
				}
			}
			break
			case 'afk': {
				let user = db.users[m.sender]
				user.afkTime = + new Date
				user.afkReason = text
				m.reply(`@${m.sender.split('@')[0]} Telah Afk${text ? ': ' + text : ''}`)
			}
			break
			case 'readviewonce': case 'readviewone': case 'rvo': {
				if (!m.quoted) return m.reply(`Reply view once message\nExample: ${prefix + command}`)
				try {
					if (m.quoted.msg.viewOnce) {
						delete m.quoted.chat
						m.quoted.msg.viewOnce = false
						await m.reply({ forward: m.quoted })
					} else m.reply(`Reply view once message\nExample: ${prefix + command}`)
				} catch (e) {
					m.reply('Media Tidak Valid!')
				}
			}
			break
			case 'inspect': {
				if (!text) return m.reply('Masukkan Link Grup atau Saluran!')
				let _grup = /chat.whatsapp.com\/([\w\d]*)/;
				let _saluran = /whatsapp\.com\/channel\/([\w\d]*)/;
				if (_grup.test(text)) {
					await himmel.groupGetInviteInfo(text.match(_grup)[1]).then((_g) => {
						let teks = `*[ INFORMATION GROUP ]*\n\nName Group: ${_g.subject}\nGroup ID: ${_g.id}\nCreate At: ${new Date(_g.creation * 1000).toLocaleString()}${_g.owner ? ('\nCreate By: ' + _g.owner) : '' }\nLinked Parent: ${_g.linkedParent}\nRestrict: ${_g.restrict}\nAnnounce: ${_g.announce}\nIs Community: ${_g.isCommunity}\nCommunity Announce:${_g.isCommunityAnnounce}\nJoin Approval: ${_g.joinApprovalMode}\nMember Add Mode: ${_g.memberAddMode}\nDescription ID: ${'`' + _g.descId + '`'}\nDescription: ${_g.desc}\nParticipants:\n`
						_g.participants.forEach((a) => {
							teks += a.admin ? `- Admin: @${a.id.split('@')[0]} [${a.admin}]\n` : ''
						})
						m.reply(teks)
					}).catch((e) => {
						if ([400, 406].includes(e.data)) return m.reply('Grup Tidak Di Temukan❗');
						if (e.data == 401) return m.reply('Bot Di Kick Dari Grup Tersebut❗');
						if (e.data == 410) return m.reply('Url Grup Telah Di Setel Ulang❗');
					});
				} else if (_saluran.test(text) || text.endsWith('@newsletter') || !isNaN(text)) {
					await himmel.newsletterMsg(text.match(_saluran)[1]).then((n) => {
						m.reply(`*[ INFORMATION CHANNEL ]*\n\nID: ${n.id}\nState: ${n.state.type}\nName: ${n.thread_metadata.name.text}\nCreate At: ${new Date(n.thread_metadata.creation_time * 1000).toLocaleString()}\nSubscriber: ${n.thread_metadata.subscribers_count}\nVerification: ${n.thread_metadata.verification}\nDescription: ${n.thread_metadata.description.text}\n`)
					}).catch((e) => m.reply('Saluran Tidak Di Temukan❗'))
				} else m.reply('Hanya Support Url Grup atau Saluran!')
			}
			break
			case 'addmsg': {
				if (!m.quoted) return m.reply('Reply Pesan Yang Ingin Disave Di Database')
				if (!text) return m.reply(`Example : ${prefix + command} file name`)
				let msgs = db.database
				if (text.toLowerCase() in msgs) return m.reply(`'${text}' telah terdaftar di list pesan`)
				msgs[text.toLowerCase()] = m.quoted
				delete msgs[text.toLowerCase()].chat
				m.reply(`Berhasil menambahkan pesan di list pesan sebagai '${text}'\nAkses dengan ${prefix}getmsg ${text}\nLihat list Pesan Dengan ${prefix}listmsg`)
			}
			break
			case 'delmsg': case 'deletemsg': {
				if (!text) return m.reply('Nama msg yg mau di delete?')
				let msgs = db.database
				if (text == 'allmsg') {
					db.database = {}
					m.reply('Berhasil menghapus seluruh msg dari list pesan')
				} else {
					if (!(text.toLowerCase() in msgs)) return m.reply(`'${text}' tidak terdaftar didalam list pesan`)
					delete msgs[text.toLowerCase()]
					m.reply(`Berhasil menghapus '${text}' dari list pesan`)
				}
			}
			break
			case 'getmsg': {
				if (!text) return m.reply(`Example : ${prefix + command} file name\n\nLihat list pesan dengan ${prefix}listmsg`)
				let msgs = db.database
				if (!(text.toLowerCase() in msgs)) return m.reply(`'${text}' tidak terdaftar di list pesan`)
				await himmel.relayMessage(m.chat, msgs[text.toLowerCase()], {})
			}
			break
			case 'listmsg': {
				let seplit = Object.entries(db.database).map(([nama, isi]) => { return { nama, message: getContentType(isi) }})
				let teks = '「 LIST DATABASE 」\n\n'
				for (let i of seplit) {
					teks += `${setv} *Name :* ${i.nama}\n${setv} *Type :* ${i.message?.replace(/Message/i, '')}\n───────────────\n`
				}
				m.reply(teks)
			}
			break
			case 'setcmd': case 'addcmd': {
				if (!m.quoted) return m.reply('Reply Pesannya!')
				if (!m.quoted.fileSha256) return m.reply('SHA256 Hash Missing!')
				if (!text) return m.reply(`Example : ${prefix + command} CMD Name`)
				let hash = m.quoted.fileSha256.toString('base64')
				if (global.db.cmd[hash] && global.db.cmd[hash].locked) return m.reply('You have no permission to change this sticker command')
				global.db.cmd[hash] = {
					creator: m.sender,
					locked: false,
					at: + new Date,
					text
				}
				m.reply('Done!')
			}
			break
			case 'delcmd': {
				if (!m.quoted) return m.reply('Reply Pesannya!')
				if (!m.quoted.fileSha256) return m.reply('SHA256 Hash Missing!')
				let hash = m.quoted.fileSha256.toString('base64')
				if (global.db.cmd[hash] && global.db.cmd[hash].locked) return m.reply('You have no permission to change this sticker command')
				delete global.db.cmd[hash];
				m.reply('Done')
			}
			break
			case 'listcmd': {
				let teks = `*List Hash*\nInfo: *bold* hash is Locked\n${Object.entries(global.db.cmd).map(([key, value], index) => `${index + 1}. ${value.locked ? `*${key}*` : key} : ${value.text}`).join('\n')}`.trim()
				himmel.sendText(m.chat, teks, m);
			}
			break
			case 'lockcmd': case 'unlockcmd': {
				if (!isCreator) return m.reply(mess.owner)
				if (!m.quoted) return m.reply('Reply Pesannya!')
				if (!m.quoted.fileSha256) return m.reply('SHA256 Hash Missing!')
				let hash = m.quoted.fileSha256.toString('base64')
				if (!(hash in global.db.cmd)) return m.reply('You have no permission to change this sticker command')
				global.db.cmd[hash].locked = !/^un/i.test(command)
			}
			break
			case 'q': case 'quoted': {
				if (!m.quoted) return m.reply('Reply Pesannya!')
				if (text) {
					delete m.quoted.chat
					await m.reply({ forward: m.quoted })
				} else {
					const anu = await m.getQuotedObj()
					if (!anu) return m.reply('Format Tidak Tersedia!')
					if (!anu.quoted) return m.reply('Pesan Yang Anda Reply Tidak Mengandung Reply')
					await himmel.relayMessage(m.chat, { [anu.quoted.type]: anu.quoted.msg }, {})
				}
			}
			break
			case 'confes': case 'confess': case 'menfes': case 'menfess': {
				if (!isLimit) return m.reply(mess.limit)
				if (m.isGroup) return m.reply(mess.private)
				if (menfes[m.sender]) return m.reply(`Anda sudah berada dalam sesi ${command}!\n\nKlik tombol atau ketik *${prefix}del${command}* untuk mengakhiri.`)
				
				// Cek apakah pengguna sudah mengirim permintaan yang tertunda
				if (Object.values(menfesRequests).some(req => req.sender_jid === m.sender)) {
					return m.reply('Anda sudah mengirim permintaan lain yang masih tertunda. Harap tunggu respons.')
				}

				if (!text) return m.reply(`Gunakan format: ${prefix + command} 62xxxx|NamaSamaran`)
				
				let [teks1, teks2] = text.split`|`
				if (teks1) {
					const tujuan = teks1.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
					if (tujuan === m.sender) return m.reply('Tidak bisa mengirim permintaan ke diri sendiri!')
					
					const onWa = await himmel.onWhatsApp(tujuan)
					if (!onWa.length > 0) return m.reply('Nomor tersebut tidak terdaftar di WhatsApp!')

					if (menfesRequests[tujuan]) return m.reply('Orang tersebut sedang memiliki permintaan lain yang tertunda. Coba beberapa saat lagi.')

					// Simpan permintaan yang tertunda
					menfesRequests[tujuan] = {
						sender_jid: m.sender,
						sender_name: teks2 ? teks2.trim() : 'Seseorang',
						command: command
					};

					// Kirim undangan ke target dengan tombol Terima/Tolak
					const textToTarget = `🔔 *Undangan Menfess*\n\nSeseorang ingin terhubung dengan Anda secara anonim. Apakah Anda ingin menerima? Permintaan ini akan hangus dalam 3 menit.`;
					await himmel.sendButtonMsg(tujuan, {
						text: textToTarget,
						footer: 'Pilih salah satu opsi di bawah ini.',
						buttons: [
							{ buttonId: `${prefix}terimamenfes`, buttonText: { displayText: '✅ TERIMA' }, type: 1 },
							{ buttonId: `${prefix}tolakmenfes`, buttonText: { displayText: '❌ TOLAK' }, type: 1 }
						]
					});

					// Notifikasi ke pengirim
					m.reply(`✅ Permintaan ${command} Anda telah dikirim ke target.\n\nMenunggu persetujuan... (Permintaan hangus dalam 3 menit)`)

					// Timeout untuk permintaan
					setTimeout(() => {
						if (menfesRequests[tujuan] && menfesRequests[tujuan].sender_jid === m.sender) {
							delete menfesRequests[tujuan];
							m.reply(`Permintaan ${command} Anda tidak direspons dan telah hangus.`);
						}
					}, 180000); // 3 menit

					setLimit(m, db)
				} else {
					m.reply(`Masukkan nomor tujuan!\nContoh: ${prefix + command} 62xxxx|NamaSamaran`)
				}
			}
			break
			case 'terimamenfes': case 'terimaconfes': {
				const request = menfesRequests[m.sender];
				if (!request) return m.reply('Tidak ada permintaan yang tertunda untuk Anda, atau permintaan sudah hangus.');

				const sender_jid = request.sender_jid;
				const command = request.command;

				menfes[sender_jid] = { tujuan: m.sender, nama: request.sender_name };
				menfes[m.sender] = { tujuan: sender_jid, nama: 'Penerima' };

				delete menfesRequests[m.sender];

				const sessionTimeout = 600000;
				const timeout = setTimeout(() => {
					if (menfes[sender_jid]) {
						himmel.sendMessage(sender_jid, { text: `_Waktu sesi ${command} telah berakhir._` });
						delete menfes[sender_jid];
					}
					if (menfes[m.sender]) {
						m.reply(`_Waktu sesi ${command} telah berakhir._`);
						delete menfes[m.sender];
					}
					menfesTimeouts.delete(sender_jid);
					menfesTimeouts.delete(m.sender);
				}, sessionTimeout);

				menfesTimeouts.set(sender_jid, timeout);
				menfesTimeouts.set(m.sender, timeout);

				await m.reply(`✅ Anda telah menerima undangan. Sesi *${command}* dimulai!\n\nSemua pesan yang Anda kirim akan diteruskan. Gunakan tombol di bawah untuk mengakhiri.`);
				await himmel.sendButtonMsg(m.chat, {
					text: `Anda sekarang terhubung.`,
					footer: `Klik untuk mengakhiri sesi.`,
					buttons: [{ buttonId: `${prefix}del${command}`, buttonText: { displayText: '❌ AKHIRI SESI' }, type: 1 }]
				});

				await himmel.sendMessage(sender_jid, { text: `🎉 Permintaan *${command}* Anda telah diterima oleh target!` });
				await himmel.sendButtonMsg(sender_jid, {
					text: `Anda sekarang terhubung.`,
					footer: `Klik untuk mengakhiri sesi.`,
					buttons: [{ buttonId: `${prefix}del${command}`, buttonText: { displayText: '❌ AKHIRI SESI' }, type: 1 }]
				});
			}
			break
			case 'tolakmenfes': case 'tolakconfes': {
				const request = menfesRequests[m.sender];
				if (!request) return m.reply('Tidak ada permintaan yang tertunda untuk Anda, atau permintaan sudah hangus.');
				himmel.sendMessage(request.sender_jid, { text: `😔 Maaf, permintaan *${request.command}* Anda telah ditolak oleh target.` });
				m.reply('Anda telah menolak permintaan tersebut.');
				delete menfesRequests[m.sender];
			}
			break
			case 'delconfes': case 'delconfess': case 'delmenfes': case 'delmenfess': {
				if (!menfes[m.sender]) return m.reply(`Anda tidak sedang berada di dalam sesi ${command.split('del')[1]}!`)
				
				let anu = menfes[m.sender]
				if (menfesTimeouts.has(m.sender)) {
					clearTimeout(menfesTimeouts.get(m.sender));
					menfesTimeouts.delete(m.sender);
				}
				if (menfesTimeouts.has(anu.tujuan)) {
					clearTimeout(menfesTimeouts.get(anu.tujuan));
					menfesTimeouts.delete(anu.tujuan);
				}
				
				himmel.sendMessage(anu.tujuan, { text: `❗ Sesi *${command.split('del')[1]}* telah diakhiri oleh teman bicaramu.` })
				m.reply(`✅ Sukses mengakhiri sesi ${command.split('del')[1]}.`)
				
				delete menfes[anu.tujuan];
				delete menfes[m.sender];
			}
			break
			case 'cai': case 'roomai': case 'chatai': case 'autoai': {
				if (m.isGroup) return m.reply(mess.private)
				if (chat_ai[m.sender]) return m.reply(`Kamu Sedang Berada Di Sesi ${command}!`)
				if (!text) return m.reply(`Example: ${prefix + command} halo ngab\nWith Prompt: ${prefix + command} halo ngab|Kamu adalah assisten yang siap membantu dalam hal apapun yang ku minta.\n\nUntuk Menghapus room: ${prefix + 'del' + command}`)
				let [teks1, teks2] = text.split`|`
				chat_ai[m.sender] = [{ role: 'system', content: teks2 || '' }, { role: 'user', content: text.split`|` ? teks1 : text || '' }]
				let hasil;
				try {
					hasil = await gptLogic(chat_ai[m.sender], budy)
				} catch (e) {
					hasil = await yanzGpt(chat_ai[m.sender])
				}
				const response = hasil?.choices?.[0]?.message?.content || hasil || 'Maaf, saya tidak mengerti.';
				chat_ai[m.sender].push({ role: 'assistant', content: response });
				await m.reply(response)
			}
			break
			case 'delcai': case 'delroomai': case 'delchatai': case 'delautoai': {
				if (!chat_ai[m.sender]) return m.reply(`Kamu Tidak Sedang Berada Di Sesi ${command.split('del')[1]}!`)
				m.reply(`Sukses Mengakhiri Sesi ${command.split('del')[1]}!`)
				delete chat_ai[m.sender];
			}
			break

			// Tools Menu
			case 'fetch': case 'get': {
				if (!isPremium) return m.reply(mess.prem)
				if (!isLimit) return m.reply(mess.limit)
				if (!/^https?:\/\//.test(text)) return m.reply('Awali dengan http:// atau https://');
				try {
					const res = await axios.get(isUrl(text) ? isUrl(text)[0] : text)
					if (!/text|json|html|plain/.test(res.headers['content-type'])) {
						await m.reply(text)
					} else m.reply(util.format(res.data))
					setLimit(m, db)
				} catch (e) {
					m.reply(String(e))
				}
			}
			break
			case 'toaud': case 'toaudio': {
				if (!/video|audio/.test(mime)) return m.reply(`Kirim/Reply Video/Audio Yang Ingin Dijadikan Audio Dengan Caption ${prefix + command}`)
				m.reply(mess.wait)
				let media = await quoted.download()
				let audio = await toAudio(media, 'mp4')
				await m.reply({ audio: audio, mimetype: 'audio/mpeg'})
			}
			break
			case 'tomp3': {
				if (!/video|audio/.test(mime)) return m.reply(`Kirim/Reply Video/Audio Yang Ingin Dijadikan Audio Dengan Caption ${prefix + command}`)
				m.reply(mess.wait)
				let media = await quoted.download()
				let audio = await toAudio(media, 'mp4')
				await m.reply({ document: audio, mimetype: 'audio/mpeg', fileName: `Convert By himmel Bot.mp3`})
			}
			break
			case 'tovn': case 'toptt': case 'tovoice': {
				if (!/video|audio/.test(mime)) return m.reply(`Kirim/Reply Video/Audio Yang Ingin Dijadikan Audio Dengan Caption ${prefix + command}`)
				m.reply(mess.wait)
				let media = await quoted.download()
				let audio = await toPTT(media, 'mp4')
				await m.reply({ audio: audio, mimetype: 'audio/ogg; codecs=opus', ptt: true })
			}
			break
			case 'togif': {
				if (!/webp|video/.test(mime)) return m.reply(`Reply Video/Stiker dengan caption *${prefix + command}*`)
				m.reply(mess.wait)
				let media = await himmel.downloadAndSaveMediaMessage(qmsg)
				let ran = `./database/sampah/${getRandom('.gif')}`;
				exec(`convert ${media} ${ran}`, (err) => {
					fs.unlinkSync(media)
					if (err) return m.reply('Gagal❗')
					let buffer = fs.readFileSync(ran)
					m.reply({ video: buffer, gifPlayback: true })
					fs.unlinkSync(ran)
				})
			}
			break
			case 'toimage': case 'toimg': {
				if (!/webp|video|image/.test(mime)) return m.reply(`Reply Video/Stiker dengan caption *${prefix + command}*`)
				m.reply(mess.wait)
				let media = await himmel.downloadAndSaveMediaMessage(qmsg)
				let ran = `./database/sampah/${getRandom('.png')}`;
				exec(`convert ${media}[0] ${ran}`, (err) => {
					fs.unlinkSync(media)
					if (err) return m.reply('Gagal❗')
					let buffer = fs.readFileSync(ran)
					m.reply({ image: buffer })
					fs.unlinkSync(ran)
				})
			}
			break
			case 'toptv': {
				if (!/video/.test(mime)) return m.reply(`Kirim/Reply Video Yang Ingin Dijadikan PTV Message Dengan Caption ${prefix + command}`)
				if ((m.quoted ? m.quoted.type : m.type) === 'videoMessage') {
					const anu = await quoted.download()
					const message = await generateWAMessageContent({ video: anu }, { upload: himmel.waUploadToServer })
					await himmel.relayMessage(m.chat, { ptvMessage: message.videoMessage }, {})
				} else m.reply('Reply Video Yang Mau Di Ubah Ke PTV Message!')
			}
			break
			case 'tourl': {
				try {
					if (/webp|video|sticker|audio|jpg|jpeg|png/.test(mime)) {
						m.reply(mess.wait)
						let media = await quoted.download()
						let anu = await UguuSe(media)
						m.reply('Url : ' + anu.url)
					} else m.reply('Send Media yg ingin di Upload!')
				} catch (e) {
					m.reply('Server Uploader sedang offline!')
				}
			}
			break
			case 'texttospech': case 'tts': case 'tospech': {
				if (!text) return m.reply('Mana text yg mau diubah menjadi audio?')
				let { tts } = require('./lib/tts')
				let anu = await tts(text)
				m.reply({ audio: anu, ptt: true, mimetype: 'audio/mpeg' })
			}
			break
			case 'translate': case 'tr': {
				if (text && text == 'list') {
					let list_tr = `╭──❍「 *Kode Bahasa* 」❍\n│• af : Afrikaans\n│• ar : Arab\n│• zh : Chinese\n│• en : English\n│• en-us : English (United States)\n│• fr : French\n│• de : German\n│• hi : Hindi\n│• hu : Hungarian\n│• is : Icelandic\n│• id : Indonesian\n│• it : Italian\n│• ja : Japanese\n│• ko : Korean\n│• la : Latin\n│• no : Norwegian\n│• pt : Portuguese\n│• pt : Portuguese\n│• pt-br : Portuguese (Brazil)\n│• ro : Romanian\n│• ru : Russian\n│• sr : Serbian\n│• es : Spanish\n│• sv : Swedish\n│• ta : Tamil\n│• th : Thai\n│• tr : Turkish\n│• vi : Vietnamese\n╰──────❍`;
					m.reply(list_tr)
				} else {
					if (!m.quoted && (!text|| !args[1])) return m.reply(`Kirim/reply text dengan caption ${prefix + command}`)
					let lang = args[0] ? args[0] : 'id'
					let teks = args[1] ? args.slice(1).join(' ') : m.quoted.text
					try {
						let hasil = await translate(teks, { to: lang, autoCorrect: true })
						m.reply(`To : ${lang}\n${hasil[0]}`)
					} catch (e) {
						m.reply(`Lang *${lang}* Tidak Di temukan!\nSilahkan lihat list, ${prefix + command} list`)
					}
				}
			}
			break
			case 'toqr': case 'qr': {
				if (!text) return m.reply(`Ubah Text ke Qr dengan *${prefix + command}* textnya`)
				m.reply(mess.wait)
				await m.reply({ image: { url: 'https://api.qrserver.com/v1/create-qr-code/?size=1000x1000&data=' + text }, caption: 'Nih Bro' })
			}
			break
			case 'tohd': case 'remini': case 'hd': {
				if (!isLimit) return m.reply(mess.limit)
				if (/image/.test(mime)) {
					try {
						let media = await quoted.download()
						let hasil = await remini(media, 'enhance')
						m.reply({ image: hasil, caption: 'Done' })
						setLimit(m, db)
					} catch (e) {
						let media = await himmel.downloadAndSaveMediaMessage(qmsg)
						let ran = `./database/sampah/${getRandom('.jpg')}`;
						const scaleFactor = isNaN(parseInt(text)) ? 4 : parseInt(text) < 10 ? parseInt(text) : 4;
						exec(`ffmpeg -i "${media}" -vf "scale=iw*${scaleFactor}:ih*${scaleFactor}:flags=lanczos" -q:v 1 "${ran}"`, async (err, stderr, stdout) => {
							fs.unlinkSync(media)
							if (err) return m.reply(String(err))
							let buff = fs.readFileSync(ran)
							await himmel.sendMedia(m.chat, buff, '', 'Done', m);
							fs.unlinkSync(ran)
							setLimit(m, db)
						});
					}
				} else m.reply(`Kirim/Reply Gambar dengan format\nExample: ${prefix + command}`)
			}
			break
			case 'dehaze': case 'colorize': case 'colorfull': {
				if (!isLimit) return m.reply(mess.limit)
				if (/image/.test(mime)) {
					let media = await quoted.download()
					remini(media, 'dehaze').then(a => {
						m.reply({ image: a, caption: 'Done' })
						setLimit(m, db)
					}).catch(e => m.reply('Server sedang offline!'));
				} else m.reply(`Kirim/Reply Gambar dengan format\nExample: ${prefix + command}`)
			}
			break
			case 'hitamkan': case 'toblack': {
				if (!isLimit) return m.reply(mess.limit)
				if (/image/.test(mime)) {
					let media = await quoted.download()
					hitamkan(media, 'hitam').then(a => {
						m.reply({ image: a, caption: 'Done' })
						setLimit(m, db)
					}).catch(e => m.reply('Server sedang offline!'));
				} else m.reply(`Kirim/Reply Gambar dengan format\nExample: ${prefix + command}`)
			}
			break
			case 'ssweb': {
				if (!isPremium) return m.reply(mess.prem)
				if (!text) return m.reply(`Example: ${prefix + command} https://github.com/Himmel/himmel-md`)
				try {
					let anu = 'https://' + text.replace(/^https?:\/\//, '')
					await m.reply({ image: { url: 'https://image.thum.io/get/width/1900/crop/1000/fullpage/' + anu }, caption: 'Done' })
					setLimit(m, db)
				} catch (e) {
					m.reply('Server SS web Sedang Offline!')
				}
			}
			break
			case 'readmore': {
				let teks1 = text.split`|`[0] ? text.split`|`[0] : ''
				let teks2 = text.split`|`[1] ? text.split`|`[1] : ''
				m.reply(teks1 + readmore + teks2)
			}
			break
			case 'getexif': {
				if (!m.quoted) return m.reply(`Reply sticker\nDengan caption ${prefix + command}`)
				if (!/sticker|webp/.test(quoted.type)) return m.reply(`Reply sticker\nDengan caption ${prefix + command}`)
				const img = new webp.Image()
				await img.load(await m.quoted.download())
				m.reply(util.format(JSON.parse(img.exif.slice(22).toString())))
			}
			break
			case 'cuaca': case 'weather': {
				if (!text) return m.reply(`Example: ${prefix + command} jakarta`)
				try {
					let data = await fetchJson(`https://api.openweathermap.org/data/2.5/weather?q=${text}&units=metric&appid=060a6bcfa19809c2cd4d97a212b19273&language=en`)
					m.reply(`*🏙 Cuaca Kota ${data.name}*\n\n*🌤️ Cuaca :* ${data.weather[0].main}\n*📝 Deskripsi :* ${data.weather[0].description}\n*🌡️ Suhu Rata-rata :* ${data.main.temp} °C\n*🤔 Terasa Seperti :* ${data.main.feels_like} °C\n*🌬️ Tekanan :* ${data.main.pressure} hPa\n*💧 Kelembapan :* ${data.main.humidity}%\n*🌪️ Kecepatan Angin :* ${data.wind.speed} Km/h\n*📍Lokasi :*\n- *Bujur :* ${data.coord.lat}\n- *Lintang :* ${data.coord.lon}\n*🌏 Negara :* ${data.sys.country}`)
				} catch (e) {
					m.reply('Kota Tidak Di Temukan!')
				}
			}
			break
			case 'sticker': case 'stiker': case 's': case 'stickergif': case 'stikergif': case 'sgif': case 'stickerwm': case 'swm': case 'curi': case 'colong': case 'take': case 'stickergifwm': case 'sgifwm': {
				if (!/image|video|sticker/.test(quoted.type)) return m.reply(`Kirim/reply gambar/video/gif dengan caption ${prefix + command}\nDurasi Image/Video/Gif 1-9 Detik`)
				let media = await quoted.download()
				let teks1 = text.split`|`[0] ? text.split`|`[0] : packname
				let teks2 = text.split`|`[1] ? text.split`|`[1] : author
				if (/image|webp/.test(mime)) {
					m.reply(mess.wait)
					await himmel.sendAsSticker(m.chat, media, m, { packname: teks1, author: teks2 })
				} else if (/video/.test(mime)) {
					if ((qmsg).seconds > 11) return m.reply('Maksimal 10 detik!')
					m.reply(mess.wait)
					await himmel.sendAsSticker(m.chat, media, m, { packname: teks1, author: teks2 })
				} else m.reply(`Kirim/reply gambar/video/gif dengan caption ${prefix + command}\nDurasi Video/Gif 1-9 Detik`)
			}
			break
			case 'smeme': case 'stickmeme': case 'stikmeme': case 'stickermeme': case 'stikermeme': {
				try {
					//if (!isPremium) return m.reply(mess.prem)
					if (!isLimit) return m.reply(mess.limit)
					if (!/image|webp/.test(mime)) return m.reply(`Kirim/reply image/sticker\nDengan caption ${prefix + command} atas|bawah`)
					if (!text) return m.reply(`Kirim/reply image/sticker dengan caption ${prefix + command} atas|bawah`)
					m.reply(mess.wait)
					let atas = text.split`|`[0] ? text.split`|`[0] : '-'
					let bawah = text.split`|`[1] ? text.split`|`[1] : '-'
					let media = await quoted.download()
					let mem = await UguuSe(media)
					let smeme = `https://api.memegen.link/images/custom/${encodeURIComponent(atas)}/${encodeURIComponent(bawah)}.png?background=${mem.url}`
					await himmel.sendAsSticker(m.chat, smeme, m, { packname, author })
					setLimit(m, db)
				} catch (e) {
					m.reply('Server Meme Sedang Offline!')
				}
			}
			break
			case 'emojimix': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} 😅+🤔`)
				let [emoji1, emoji2] = text.split`+`
				if (!emoji1 && !emoji2) return m.reply(`Example: ${prefix + command} 😅+🤔`)
				try {
					let anu = await axios.get(`https://tenor.googleapis.com/v2/featured?key=AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ&contentfilter=high&media_filter=png_transparent&component=proactive&collection=emoji_kitchen_v5&q=${encodeURIComponent(emoji1)}_${encodeURIComponent(emoji2)}`)
					if (anu.data.results.length < 1) return m.reply(`Mix Emoji ${text} Tidak Ditemukan!`)
					for (let res of anu.data.results) {
						await himmel.sendAsSticker(m.chat, res.url, m, { packname, author })
					}
					setLimit(m, db)
				} catch (e) {
					m.reply('Gagal Mix Emoji!')
				}
			}
			break
			case 'qc': case 'quote': case 'fakechat': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text && !m.quoted) return m.reply(`Kirim/reply pesan *${prefix + command}* Teksnya`)
				try {
					let ppnya = await himmel.profilePictureUrl(m.sender, 'image').catch(() => 'https://i.pinimg.com/564x/8a/e9/e9/8ae9e92fa4e69967aa61bf2bda967b7b.jpg');
					let res = await quotedLyo(text, m.pushName, ppnya);
					await himmel.sendAsSticker(m.chat, Buffer.from(res.result.image, 'base64'), m, { packname, author })
					setLimit(m, db)
				} catch (e) {
					m.reply('Server Create Sedang Offline!')
				}
			}
			break
			case 'brat': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text && (!m.quoted || !m.quoted.text)) return m.reply(`Kirim/reply pesan *${prefix + command}* Teksnya`)
				try {
					await himmel.sendAsSticker(m.chat, 'https://aqul-brat.hf.space/?text=' + encodeURIComponent(text || m.quoted.text), m)
					setLimit(m, db)
				} catch (e) {
					m.reply('Server Brat Sedang Offline!')
				}
			}
			break
			case 'bratvid': case 'bratvideo': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text && (!m.quoted || !m.quoted.text)) return m.reply(`Kirim/reply pesan *${prefix + command}* Teksnya`)
				const teks = (m.quoted ? m.quoted.text : text).split(' ');
				const tempDir = path.join(process.cwd(), 'database/sampah');
				try {
					const framePaths = [];
					for (let i = 0; i < teks.length; i++) {
						const currentText = teks.slice(0, i + 1).join(' ');
						let res = await getBuffer('https://aqul-brat.hf.space/?text=' + encodeURIComponent(currentText));
						const framePath = path.join(tempDir, `${m.sender + i}.mp4`);
						fs.writeFileSync(framePath, res);
						framePaths.push(framePath);
					}
					const fileListPath = path.join(tempDir, `${m.sender}.txt`);
					let fileListContent = '';
					for (let i = 0; i < framePaths.length; i++) {
						fileListContent += `file '${framePaths[i]}'\n`;
						fileListContent += `duration 0.5\n`;
					}
					fileListContent += `file '${framePaths[framePaths.length - 1]}'\n`;
					fileListContent += `duration 3\n`;
					fs.writeFileSync(fileListPath, fileListContent);
					const outputVideoPath = path.join(tempDir, `${m.sender}-output.mp4`);
					execSync(`ffmpeg -y -f concat -safe 0 -i ${fileListPath} -vf 'fps=30' -c:v libx264 -preset veryfast -pix_fmt yuv420p -t 00:00:10 ${outputVideoPath}`);
					himmel.sendAsSticker(m.chat, outputVideoPath, m, { packname, author })
					framePaths.forEach((filePath) => fs.unlinkSync(filePath));
					fs.unlinkSync(fileListPath);
					fs.unlinkSync(outputVideoPath);
					setLimit(m, db)
				} catch (e) {
					m.reply('Terjadi Kesalahan Saat Memproses Permintaan!')
				}
			}
			break
			case 'wasted': {
				if (!isLimit) return m.reply(mess.limit)
				try {
					if (/jpg|jpeg|png/.test(mime)) {
						m.reply(mess.wait)
						let media = await quoted.download()
						let anu = await UguuSe(media)
						await himmel.sendFileUrl(m.chat, 'https://some-random-api.com/canvas/wasted?avatar=' + anu.url, 'Nih Bro', m)
						setLimit(m, db)
					} else m.reply('Send Media yg ingin di Upload!')
				} catch (e) {
					m.reply('Server Canvas Sedang Offline!')
				}
			}
			break
			case 'trigger': case 'triggered': {
				if (!isLimit) return m.reply(mess.limit)
				try {
					if (/jpg|jpeg|png/.test(mime)) {
						m.reply(mess.wait)
						let media = await quoted.download()
						let anu = await UguuSe(media)
						await m.reply({ document: { url: 'https://some-random-api.com/canvas/triggered?avatar=' + anu.url }, fileName: 'triggered.gif', mimetype: 'image/gif' })
						setLimit(m, db)
					} else m.reply('Send Media yg ingin di Upload!')
				} catch (e) {
					m.reply('Server Canvas Sedang Offline!')
				}
			}
			break
			case 'nulis': {
				m.reply(`*Example*\n${prefix}nuliskiri\n${prefix}nuliskanan\n${prefix}foliokiri\n${prefix}foliokanan`)
			}
			break
			case 'nuliskiri': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Kirim perintah *${prefix + command}* Teksnya`)
				m.reply(mess.wait)
				const splitText = text.replace(/(\S+\s*){1,9}/g, '$&\n')
				const fixHeight = splitText.split('\n').slice(0, 31).join('\n')
				spawn('convert', [
					'./src/nulis/images/buku/sebelumkiri.jpg',
					'-font',
					'./src/nulis/font/Indie-Flower.ttf',
					'-size',
					'960x1280',
					'-pointsize',
					'23',
					'-interline-spacing',
					'2',
					'-annotate',
					'+140+153',
					fixHeight,
					'./src/nulis/images/buku/setelahkiri.jpg'
				])
				.on('error', () => m.reply(mess.error))
				.on('exit', () => {
					m.reply({ image: fs.readFileSync('./src/nulis/images/buku/setelahkiri.jpg'), caption: 'Jangan Malas Lord. Jadilah siswa yang rajin ರ_ರ' })
					setLimit(m, db)
				})
			}
			break
			case 'nuliskanan': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Kirim perintah *${prefix + command}* Teksnya`)
				m.reply(mess.wait)
				const splitText = text.replace(/(\S+\s*){1,9}/g, '$&\n')
				const fixHeight = splitText.split('\n').slice(0, 31).join('\n')
				spawn('convert', [
					'./src/nulis/images/buku/sebelumkanan.jpg',
					'-font',
					'./src/nulis/font/Indie-Flower.ttf',
					'-size',
					'960x1280',
					'-pointsize',
					'23',
					'-interline-spacing',
					'2',
					'-annotate',
					'+128+129',
					fixHeight,
					'./src/nulis/images/buku/setelahkanan.jpg'
				])
				.on('error', () => m.reply(mess.error))
				.on('exit', () => {
					m.reply({ image: fs.readFileSync('./src/nulis/images/buku/setelahkanan.jpg'), caption: 'Jangan Malas Lord. Jadilah siswa yang rajin ರ_ರ' })
					setLimit(m, db)
				})
			}
			break
			case 'foliokiri': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Kirim perintah *${prefix + command}* Teksnya`)
				m.reply(mess.wait)
				const splitText = text.replace(/(\S+\s*){1,9}/g, '$&\n')
				const fixHeight = splitText.split('\n').slice(0, 38).join('\n')
				spawn('convert', [
					'./src/nulis/images/folio/sebelumkiri.jpg',
					'-font',
					'./src/nulis/font/Indie-Flower.ttf',
					'-size',
					'1720x1280',
					'-pointsize',
					'23',
					'-interline-spacing',
					'4',
					'-annotate',
					'+48+185',
					fixHeight,
					'./src/nulis/images/folio/setelahkiri.jpg'
				])
				.on('error', () => m.reply(mess.error))
				.on('exit', () => {
					m.reply({ image: fs.readFileSync('./src/nulis/images/folio/setelahkiri.jpg'), caption: 'Jangan Malas Lord. Jadilah siswa yang rajin ರ_ರ' })
					setLimit(m, db)
				})
			}
			break
			case 'foliokanan': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Kirim perintah *${prefix + command}* Teksnya`)
				m.reply(mess.wait)
				const splitText = text.replace(/(\S+\s*){1,9}/g, '$&\n')
				const fixHeight = splitText.split('\n').slice(0, 38).join('\n')
				spawn('convert', [
					'./src/nulis/images/folio/sebelumkanan.jpg',
					'-font',
					'./src/nulis/font/Indie-Flower.ttf',
					'-size',
					'1720x1280',
					'-pointsize',
					'23',
					'-interline-spacing',
					'4',
					'-annotate',
					'+89+190',
					fixHeight,
					'./src/nulis/images/folio/setelahkanan.jpg'
				])
				.on('error', () => m.reply(mess.error))
				.on('exit', () => {
					m.reply({ image: fs.readFileSync('./src/nulis/images/folio/setelahkanan.jpg'), caption: 'Jangan Malas Lord. Jadilah siswa yang rajin ರ_ರ' })
					setLimit(m, db)
				})
			}
			break
			case 'bass': case 'blown': case 'deep': case 'earrape': case 'fast': case 'fat': case 'nightcore': case 'reverse': case 'robot': case 'slow': case 'smooth': case 'tupai': {
				try {
					let set;
					if (/bass/.test(command)) set = '-af equalizer=f=54:width_type=o:width=2:g=20'
					if (/blown/.test(command)) set = '-af acrusher=.1:1:64:0:log'
					if (/deep/.test(command)) set = '-af atempo=4/4,asetrate=44500*2/3'
					if (/earrape/.test(command)) set = '-af volume=12'
					if (/fast/.test(command)) set = '-filter:a "atempo=1.63,asetrate=44100"'
					if (/fat/.test(command)) set = '-filter:a "atempo=1.6,asetrate=22100"'
					if (/nightcore/.test(command)) set = '-filter:a atempo=1.06,asetrate=44100*1.25'
					if (/reverse/.test(command)) set = '-filter_complex "areverse"'
					if (/robot/.test(command)) set = '-filter_complex "afftfilt=real=\'hypot(re,im)*sin(0)\':imag=\'hypot(re,im)*cos(0)\':win_size=512:overlap=0.75"'
					if (/slow/.test(command)) set = '-filter:a "atempo=0.7,asetrate=44100"'
					if (/smooth/.test(command)) set = '-filter:v "minterpolate=\'mi_mode=mci:mc_mode=aobmc:vsbmc=1:fps=120\'"'
					if (/tupai/.test(command)) set = '-filter:a "atempo=0.5,asetrate=65100"'
					if (/audio/.test(mime)) {
						m.reply(mess.wait)
						let media = await himmel.downloadAndSaveMediaMessage(qmsg)
						let ran = `./database/sampah/${getRandom('.mp3')}`;
						exec(`ffmpeg -i ${media} ${set} ${ran}`, (err, stderr, stdout) => {
							fs.unlinkSync(media)
							if (err) return m.reply(err)
							let buff = fs.readFileSync(ran)
							m.reply({ audio: buff, mimetype: 'audio/mpeg' })
							fs.unlinkSync(ran)
						});
					} else m.reply(`Balas audio yang ingin diubah dengan caption *${prefix + command}*`)
				} catch (e) {
					m.reply('Gagal!')
				}
			}
			break
			case 'tinyurl': case 'shorturl': case 'shortlink': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text || !isUrl(text)) return m.reply(`Example: ${prefix + command} https://github.com/Himmel/hitori`)
				try {
					let anu = await axios.get('https://tinyurl.com/api-create.php?url=' + text)
					m.reply('Url : ' + anu.data)
					setLimit(m, db)
				} catch (e) {
					m.reply('Gagal!')
				}
			}
			break
			case 'git': case 'gitclone': {
				if (!isLimit) return m.reply(mess.limit)
				if (!args[0]) return m.reply(`Example: ${prefix + command} https://github.com/Himmel/hitori`)
				if (!isUrl(args[0]) && !args[0].includes('github.com')) return m.reply('Gunakan Url Github!')
				let [, user, repo] = args[0].match(/(?:https|git)(?::\/\/|@)github\.com[\/:]([^\/:]+)\/(.+)/i) || []
				try {
					m.reply({ document: { url: `https://api.github.com/repos/${user}/${repo}/zipball` }, fileName: repo + '.zip', mimetype: 'application/zip' }).catch((e) => m.reply(mess.error))
					setLimit(m, db)
				} catch (e) {
					m.reply('Gagal!')
				}
			}
			break
			
			// Ai Menu
			case 'ai': {
				if (!text) return m.reply(`Example: ${prefix + command} query`)
				try {
					let hasil = await yanzGpt([{ role: 'system', content: '' }, { role: 'user', content: text }])
					m.reply(hasil.choices[0].message.content)
				} catch (e) {
					try {
						let hasil = await youSearch(text)
						m.reply(hasil)
					} catch (e) {
						try {
							let hasil = await bk9Ai(text)
							m.reply(hasil.BK9)
						} catch (e) {
							m.reply(pickRandom(['Fitur Ai sedang bermasalah!','Tidak dapat terhubung ke ai!','Sistem Ai sedang sibuk sekarang!','Fitur sedang tidak dapat digunakan!']))
						}
					}
				}
			}
			break
			case 'copilot': {
				if (!isPremium) return m.reply(mess.prem);
				if (!text) return m.reply(`Masukan query!\n*Contoh:*\n${prefix + command} Siapa presiden Indonesia?`);
				
				try {
					const copilot = new Copilot();
					const response = await copilot.chat(text);
					let replyText = response.text;
					if (response.citations.length > 0) {
						replyText += '\n\n*Sumber:*';
						response.citations.forEach((citation, index) => {
							replyText += `\n${index + 1}. [${citation.title}](${citation.url})`;
						});
					}
					m.reply(replyText);
				} catch (e) {
					console.error(e);
					m.reply('Maaf, terjadi kesalahan saat berinteraksi dengan Copilot.');
				}
			}
			break			
			case 'copilotimage': {
				if (!isPremium) return m.reply(mess.prem);
				if (!text) return m.reply(`Masukan deskripsi gambar!\n*Contoh:*\n${prefix + command} Kucing memakai kacamata hitam`);
				
				try {
					const copilot = new Copilot();
					const prompt = `Buatkan gambar: ${text}`;
					const response = await copilot.chat(prompt, { model: 'think-deeper' });
					
					// Cek jika ada kutipan gambar di dalam respons
					if (response.citations && response.citations.length > 0) {
						for (const citation of response.citations) {
							// Filter hanya untuk URL gambar dari domain tse1.mm.bing.net
							if (citation.url && citation.url.includes('tse1.mm.bing.net/th?id=OIG')) {
								await himmel.sendFileUrl(m.chat, citation.url, `Berikut gambar berdasarkan deskripsi:\n"${text}"`, m);
							}
						}
					} else {
						m.reply('Tidak dapat menghasilkan gambar. Coba deskripsi lain.');
					}
				} catch (e) {
					console.error(e);
					m.reply('Maaf, terjadi kesalahan saat membuat gambar.');
				}
			}
			break
			case 'openai': {
				// Cek jika pengguna adalah premium untuk mengakses fitur ini
				if (!isPremium) return m.reply(mess.prem);

				// Import library dan inisialisasi client OpenAI
				const OpenAI = require('openai');
				const client = new OpenAI({
					apiKey: pickRandom(global.APIKeys.chatGptApikey), // Menggunakan API key dari settings.js
				});

				const subCommand = args[0] ? args[0].toLowerCase() : 'menu';
				const query = args.slice(1).join(' ');

				try {
					switch (subCommand) {
						case 'menu':
							const menuText = `🤖 *Menu OpenAI - Powered by GPT-4o*\n\nSelamat datang! Pilih salah satu mode interaksi di bawah ini.`;
							await himmel.sendListMsg(m.chat, {
								title: 'Pilih Mode',
								text: menuText,
								footer: 'Artificial Intelligence by OpenAI',
								buttons: [{
									name: 'single_select',
									buttonParamsJson: JSON.stringify({
										title: 'MODE INTERAKSI',
										sections: [{
											title: 'Fitur Tersedia',
											rows: [
												{ title: '💬 Chat / Tanya Sesuatu', description: 'Mulai percakapan atau ajukan pertanyaan.', id: `${prefix}openai chat` },
												{ title: '🎨 Buat Gambar (DALL·E)', description: 'Buat gambar dari deskripsi teks.', id: `${prefix}openai image` }
											]
										}]
									})
								}]
							}, { quoted: m });
							break;

						case 'chat':
						case 'ask':
							if (!query) return m.reply(`Silakan masukkan pertanyaan Anda setelah perintah.\n*Contoh:*\n${prefix}openai chat Apa itu relativitas umum?`);
							
							m.reply('🧠 Sedang berpikir...');
							
							const completion = await client.chat.completions.create({
								model: 'gpt-4o',
								messages: [
									{ role: 'system', content: 'Anda adalah asisten AI yang membantu dan ramah.' },
									{ role: 'user', content: query },
								],
							});

							m.reply(completion.choices[0].message.content);
							break;

						case 'image':
						case 'img':
						case 'dalle':
							if (!query) return m.reply(`Silakan masukkan deskripsi gambar yang ingin Anda buat.\n*Contoh:*\n${prefix}openai image Astronot menunggangi kuda di luar angkasa`);

							m.reply('🎨 Sedang melukis...');

							const image = await client.images.generate({
								model: "dall-e-3",
								prompt: query,
								n: 1, // Jumlah gambar yang dihasilkan
								size: "1024x1024", // Ukuran gambar
							});

							const imageUrl = image.data[0].url;
							await himmel.sendFileUrl(m.chat, imageUrl, `*Prompt:* ${query}`, m);
							break;

						default:
							m.reply(`Sub-perintah "${subCommand}" tidak ditemukan. Kirim *${prefix}openai* untuk melihat menu.`);
							break;
					}
				} catch (e) {
					console.error(e);
					// Menangani error dari API dengan lebih informatif
					if (e instanceof OpenAI.APIError) {
						m.reply(`Maaf, terjadi kesalahan dari API OpenAI:\n*Status:* ${e.status}\n*Pesan:* ${e.name}\n\nCoba lagi nanti.`);
					} else {
						m.reply('Maaf, terjadi kesalahan. Silakan coba lagi nanti.');
					}
				}
			}
			break
			// Search Menu
			case 'playstore': {
				if (!isPremium) return m.reply(mess.prem);
				
				const gplay = require('google-play-scraper');
				const subCommand = args[0] ? args[0].toLowerCase() : 'menu';
				const query = args.slice(1).join(' ');

				try {
					switch (subCommand) {
						case 'menu':
							const menuText = `🎮 *Menu Google Play Store Scraper*\n\nSelamat datang! Pilih salah satu opsi di bawah untuk mencari informasi seputar aplikasi Android.`;
							await himmel.sendListMsg(m.chat, {
								title: 'Pilih Opsi',
								text: menuText,
								footer: 'Powered by google-play-scraper',
								buttons: [{
									name: 'single_select',
									buttonParamsJson: JSON.stringify({
										title: 'MENU UTAMA',
										sections: [{
											title: 'Fitur Pencarian',
											rows: [
												{ title: '🔍 Cari Aplikasi', description: 'Cari aplikasi berdasarkan nama.', id: `${prefix}playstore search` },
												{ title: '📚 Daftar Kategori', description: 'Lihat semua kategori aplikasi.', id: `${prefix}playstore categories` },
												{ title: '🏆 Aplikasi Teratas', description: 'Lihat aplikasi gratis teratas.', id: `${prefix}playstore list` }
											]
										}]
									})
								}]
							}, { quoted: m });
							break;

						case 'search':
						case 'cari':
							if (!query) return m.reply(`Silakan masukkan nama aplikasi setelah perintah search.\n*Contoh:*\n${prefix}playstore search mobile legends`);
							
							m.reply(`🔎 Mencari aplikasi dengan kata kunci: "${query}"...`);
							const searchResults = await gplay.search({ term: query, num: 10 });

							if (searchResults.length === 0) return m.reply(`Aplikasi dengan nama "${query}" tidak ditemukan.`);
							
							const appLijst = searchResults.map(app => ({
								title: app.title,
								description: `Developer: ${app.developer} | Rating: ${app.scoreText || 'N/A'}`,
								id: `${prefix}playstore detail ${app.appId}`
							}));

							await himmel.sendListMsg(m.chat, {
								title: `Hasil Pencarian untuk "${query}"`,
								text: 'Silakan pilih salah satu aplikasi dari daftar di bawah ini untuk melihat detailnya.',
								footer: `Ditemukan ${appLijst.length} hasil.`,
								buttons: [{
									name: 'single_select',
									buttonParamsJson: JSON.stringify({
										title: 'HASIL PENCARIAN',
										sections: [{
											title: 'Daftar Aplikasi',
											rows: appLijst
										}]
									})
								}]
							}, { quoted: m });
							break;

						case 'detail':
							if (!query) return m.reply('ID Aplikasi tidak ditemukan. Silakan pilih dari hasil pencarian.');
							
							m.reply('Mengambil detail aplikasi...');
							const appDetail = await gplay.app({ appId: query, lang: 'id', country: 'id' });

							let detailText = `📱 *${appDetail.title}*\n`;
							detailText += `Developer: ${appDetail.developer}\n\n`;
							detailText += `*Ringkasan:* ${appDetail.summary}\n\n`;
							detailText += `⭐️ *Rating:* ${appDetail.scoreText} (${appDetail.ratings.toLocaleString()} ulasan)\n`;
							detailText += `📥 *Installs:* ${appDetail.installs}\n`;
							detailText += `📅 *Update Terakhir:* ${new Date(appDetail.updated).toLocaleDateString('id-ID')}\n`;
							detailText += `⚙️ *Versi Android:* ${appDetail.androidVersionText}\n\n`;
							detailText += `🔗 *Link:* ${appDetail.url}`;

							await himmel.sendMessage(m.chat, {
								image: { url: appDetail.icon },
								caption: detailText,
								templateButtons: [
									{ index: 1, quickReplyButton: { displayText: 'Ulasan Terbaru', id: `${prefix}playstore reviews ${appDetail.appId}` } },
									{ index: 2, quickReplyButton: { displayText: 'Info Keamanan Data', id: `${prefix}playstore datasafety ${appDetail.appId}` } },
									{ index: 3, urlButton: { displayText: 'Buka di Play Store', url: appDetail.url } }
								]
							}, { quoted: m });
							break;

						case 'reviews':
						case 'ulasan':
							if (!query) return m.reply('ID Aplikasi tidak ditemukan.');
							m.reply(`Mengambil ulasan terbaru untuk ${query}...`);
							const reviews = await gplay.reviews({ appId: query, lang: 'id', sort: gplay.sort.NEWEST, num: 5 });

							if (reviews.data.length === 0) return m.reply('Aplikasi ini belum memiliki ulasan.');
							
							let reviewText = `💬 *5 Ulasan Terbaru untuk ${query}*\n\n`;
							reviews.data.forEach((review, index) => {
								reviewText += `*${index + 1}. ${review.userName}* (⭐️ ${review.score})\n`;
								reviewText += `"${review.text}"\n`;
								reviewText += `- _${new Date(review.date).toLocaleString('id-ID')}_\n\n`;
							});
							m.reply(reviewText);
							break;

						case 'datasafety':
						case 'keamanandata':
							if (!query) return m.reply('ID Aplikasi tidak ditemukan.');
							m.reply(`🔎 Memeriksa info keamanan data untuk ${query}...`);
							const safetyInfo = await gplay.datasafety({ appId: query, lang: 'id' });

							let safetyText = `🔐 *Keamanan Data untuk ${query}*\n\n`;
							if (safetyInfo.dataShared && safetyInfo.dataShared.length > 0) {
								safetyText += `*↪️ Data yang Dibagikan:*\n`;
								safetyInfo.dataShared.forEach(item => {
									safetyText += `- *${item.data}* (Tujuan: ${item.purpose})\n`;
								});
								safetyText += '\n';
							}
							if (safetyInfo.dataCollected && safetyInfo.dataCollected.length > 0) {
								safetyText += `*📥 Data yang Dikumpulkan:*\n`;
								safetyInfo.dataCollected.forEach(item => {
									safetyText += `- *${item.data}* (Tujuan: ${item.purpose})\n`;
								});
								safetyText += '\n';
							}
							if (safetyInfo.securityPractices && safetyInfo.securityPractices.length > 0) {
								safetyText += `*🛡️ Praktik Keamanan:*\n`;
								safetyInfo.securityPractices.forEach(item => {
									safetyText += `- *${item.practice}:* ${item.description}\n`;
								});
							}
							m.reply(safetyText);
							break;
							
						case 'categories':
						case 'kategori':
							m.reply('Mengambil daftar kategori aplikasi...');
							const categories = await gplay.categories();
							let categoryText = '📚 *Daftar Kategori Aplikasi di Google Play*\n\n';
							categoryText += categories.map(cat => `- ${cat.replace(/_/g, ' ')}`).join('\n');
							m.reply(categoryText);
							break;
						
						case 'list':
							m.reply('🏆 Mengambil daftar aplikasi gratis teratas...');
							const topApps = await gplay.list({
								collection: gplay.collection.TOP_FREE,
								num: 10
							});

							const topAppsList = topApps.map(app => ({
								title: app.title,
								description: `Developer: ${app.developer} | Rating: ${app.scoreText || 'N/A'}`,
								id: `${prefix}playstore detail ${app.appId}`
							}));
							
							await himmel.sendListMsg(m.chat, {
								title: '🏆 Aplikasi Gratis Teratas',
								text: 'Berikut adalah 10 aplikasi gratis paling populer saat ini.',
								footer: 'Pilih salah satu untuk detail.',
								buttons: [{
									name: 'single_select',
									buttonParamsJson: JSON.stringify({
										title: 'TOP FREE APPS',
										sections: [{
											title: 'Daftar Aplikasi',
											rows: topAppsList
										}]
									})
								}]
							}, { quoted: m });
							break;

						default:
							m.reply(`Sub-perintah "${subCommand}" tidak ditemukan. Kirim *${prefix}playstore* untuk melihat menu.`);
							break;
					}
				} catch (e) {
					console.error(e);
					m.reply('Maaf, terjadi kesalahan saat mengambil data dari Google Play Store. Mungkin aplikasi tidak tersedia di wilayah Indonesia atau ada masalah koneksi.');
				}
			}
			break
			case 'gsmarena': {
				if (!isPremium) return m.reply(mess.prem);
				
				const gsmarena = require('gsmarena-api');
				// Jadikan 'menu' sebagai sub-perintah default jika tidak ada argumen
				const subCommand = args[0] ? args[0].toLowerCase() : 'menu';
				const query = args.slice(1).join(' ');

				try {
					switch (subCommand) {
						case 'menu':
							const menuText = `📱 *Menu GSMArena - Spesifikasi Ponsel*\n\nSelamat datang! Pilih salah satu opsi di bawah untuk menemukan informasi seputar ponsel.`;
							await himmel.sendListMsg(m.chat, {
								title: 'Pilih Opsi',
								text: menuText,
								footer: 'Powered by gsmarena-api',
								buttons: [{
									name: 'single_select',
									buttonParamsJson: JSON.stringify({
										title: 'DAFTAR MENU',
										sections: [{
											title: 'Fitur Utama',
											rows: [
												{ title: '🔍 Cari Ponsel', description: 'Cari spesifikasi ponsel berdasarkan nama.', id: `${prefix}gsmarena search` },
												{ title: '🏷️ Daftar Merek', description: 'Lihat semua merek ponsel yang tersedia.', id: `${prefix}gsmarena brands` },
												{ title: '🏆 Ponsel Teratas', description: 'Lihat peringkat ponsel paling populer.', id: `${prefix}gsmarena top` },
												{ title: '🔥 Promo & Diskon', description: 'Lihat promo ponsel terpanas saat ini.', id: `${prefix}gsmarena deals` }
											]
										}]
									})
								}]
							}, { quoted: m });
							break;

						case 'search':
						case 'cari':
							if (!query) return m.reply(`Silakan masukkan nama ponsel setelah perintah search.\n*Contoh:*\n${prefix}gsmarena search Samsung S24 Ultra`);
							
							m.reply(`🔎 Mencari ponsel dengan kata kunci: "${query}"...`);
							const searchResults = await gsmarena.search.search(query);

							if (searchResults.length === 0) return m.reply(`Ponsel dengan nama "${query}" tidak ditemukan.`);
							
							const deviceList = searchResults.map(device => ({
								title: device.name,
								description: device.description,
								id: `${prefix}gsmarena detail ${device.id}`
							}));

							await himmel.sendListMsg(m.chat, {
								title: `Hasil Pencarian untuk "${query}"`,
								text: 'Silakan pilih salah satu perangkat dari daftar di bawah ini untuk melihat detailnya.',
								footer: 'Pilih salah satu',
								buttons: [{
									name: 'single_select',
									buttonParamsJson: JSON.stringify({
										title: 'HASIL PENCARIAN',
										sections: [{
											title: 'Daftar Perangkat',
											rows: deviceList
										}]
									})
								}]
							}, { quoted: m });
							break;

						case 'brands':
						case 'merek':
							m.reply('Mengambil daftar semua merek...');
							const brands = await gsmarena.catalog.getBrands();
							const brandList = brands.map(brand => ({
								title: brand.name,
								description: `Jumlah Perangkat: ${brand.devices}`,
								id: `${prefix}gsmarena brand ${brand.id}`
							}));

							await himmel.sendListMsg(m.chat, {
								title: 'Daftar Merek Ponsel',
								text: 'Berikut adalah semua merek yang terdaftar di GSMArena. Pilih salah satu untuk melihat daftar perangkatnya.',
								footer: 'Pilih salah satu merek',
								buttons: [{
									name: 'single_select',
									buttonParamsJson: JSON.stringify({
										title: 'DAFTAR MEREK',
										sections: [{
											title: 'Semua Merek',
											rows: brandList
										}]
									})
								}]
							}, { quoted: m });
							break;
							
						case 'brand':
							if (!query) return m.reply('ID Merek tidak ditemukan. Silakan pilih dari daftar merek.');
							const brandName = query.split('-')[0].replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
							m.reply(`Mengambil daftar perangkat untuk merek ${brandName}...`);
							const brandDevices = await gsmarena.catalog.getBrand(query);

							const brandDeviceList = brandDevices.map(device => ({
								title: device.name,
								description: device.description,
								id: `${prefix}gsmarena detail ${device.id}`
							}));

							await himmel.sendListMsg(m.chat, {
								title: `Perangkat dari Merek ${brandName}`,
								text: `Berikut adalah daftar perangkat dari merek ${brandName}. Pilih salah satu untuk detail.`,
								footer: 'Pilih salah satu perangkat',
								buttons: [{
									name: 'single_select',
									buttonParamsJson: JSON.stringify({
										title: `PERANGKAT ${brandName.toUpperCase()}`,
										sections: [{
											title: 'Daftar Perangkat',
											rows: brandDeviceList
										}]
									})
								}]
							}, { quoted: m });
							break;

						case 'detail':
							if (!query) return m.reply('ID Perangkat tidak ditemukan. Silakan pilih dari hasil pencarian atau daftar merek.');
							m.reply('Mengambil detail spesifikasi...');
							const deviceDetail = await gsmarena.catalog.getDevice(query);
							
							let specText = `📱 *Spesifikasi Lengkap ${deviceDetail.name}*\n\n`;
							specText += `*Spesifikasi Singkat:*\n`;
							deviceDetail.quickSpec.forEach(spec => {
								specText += `  - *${spec.name}:* ${spec.value}\n`;
							});
							specText += `\n`;

							deviceDetail.detailSpec.forEach(specGroup => {
								specText += `*📁 ${specGroup.category}*\n`;
								specGroup.specifications.forEach(spec => {
									specText += `  - *${spec.name}:* ${spec.value}\n`;
								});
								specText += `\n`;
							});

							await himmel.sendMessage(m.chat, {
								image: { url: deviceDetail.img },
								caption: specText
							}, { quoted: m });
							break;

						case 'top':
							m.reply('Mengambil peringkat ponsel teratas...');
							const topDevices = await gsmarena.top.get();
							let topText = '🏆 *Peringkat Ponsel Teratas - GSMArena*\n\n';
							topDevices.forEach(category => {
								topText += `*${category.category}*\n`;
								category.list.forEach(item => {
									topText += `${item.position}. *${item.name}* (Dilihat: ${item.dailyHits} kali)\n`;
								});
								topText += '\n';
							});
							m.reply(topText);
							break;
						
						case 'deals':
						case 'promo':
							m.reply('🔥 Mencari promo dan diskon terpanas...');
							const deals = await gsmarena.deals.getDeals();
							if (deals.length === 0) return m.reply('Saat ini tidak ada promo yang ditemukan.');
							
							const cardsArray = deals.slice(0, 10).map(deal => {
								let priceInfo = `Harga: ${deal.deal.currency}${deal.deal.price}`;
								if (deal.deal.discount) priceInfo += ` (Diskon ${deal.deal.discount}%)`;
								
								return {
									url: deal.img,
									body: `${deal.name}\n${deal.description}`,
									footer: priceInfo,
									buttons: []
								};
							});

							await himmel.sendCarouselMsg(m.chat, 
								'🔥 *Promo & Diskon Terpanas*', 
								'Geser untuk melihat promo lainnya ➡️', 
								cardsArray, 
								{ quoted: m }
							);
							break;

						default:
							m.reply(`Sub-perintah "${subCommand}" tidak ditemukan. Kirim *${prefix}gsmarena* untuk melihat menu.`);
							break;
					}
				} catch (e) {
					console.error(e);
					m.reply('Maaf, terjadi kesalahan saat mengambil data dari GSMArena. Silakan coba lagi nanti.');
				}
			}
			break
			case 'google': {
				if (!text) return m.reply(`Example: ${prefix + command} query`)
				try {
					let anu = await youSearch(text);
					m.reply(anu)
				} catch (e) {
					try {
						let anu = await yanzGpt([{ role: 'system', content: 'carikan informasi tentang hal tersebut secara mendetail, dengan sumbernya juga!' }, { role: 'user', content: text }]);
						m.reply(hasil.choices[0].message.content)
					} catch (e) {
						m.reply('Pencarian Tidak Ditemukan!')
					}
				}
			}
			break
			case 'gimage': case 'bingimg': {
				if (!text) return m.reply(`Example: ${prefix + command} query`)
				try {
					let anu = await fetchApi('/search/bing', { query: text });
					let una = pickRandom(anu.result)
					await m.reply({ image: { url: una }, caption: 'Hasil Pencarian ' + text })
					setLimit(m, db)
				} catch (e) {
					m.reply('Pencarian Tidak Ditemukan!')
				}
			}
			break
			case 'play': case 'ytplay': case 'yts': case 'ytsearch': case 'youtubesearch': {
				if (!text) return m.reply(`Example: ${prefix + command} dj komang`)
				m.reply(mess.wait)
				try {
					const res = await yts.search(text);
					const hasil = pickRandom(res.all)
					const teksnya = `*📍Title:* ${hasil.title || 'Tidak tersedia'}\n*✏Description:* ${hasil.description || 'Tidak tersedia'}\n*🌟Channel:* ${hasil.author?.name || 'Tidak tersedia'}\n*⏳Duration:* ${hasil.seconds || 'Tidak tersedia'} second (${hasil.timestamp || 'Tidak tersedia'})\n*🔎Source:* ${hasil.url || 'Tidak tersedia'}\n\n_note : jika ingin mendownload silahkan_\n_pilih ${prefix}ytmp3 url_video atau ${prefix}ytmp4 url_video_`;
					await m.reply({ image: { url: hasil.thumbnail }, caption: teksnya })
				} catch (e) {
					try {
						const nvl = new NvlGroup();
						let anu = await nvl.search(text);
						let hasil = pickRandom(anu.videos)
						let teksnya = `*📍Title:* ${hasil.title || 'Tidak tersedia'}\n*✏Upload At:* ${hasil.uploaded || 'Tidak tersedia'}\n*🌟Channel:* ${hasil.author || 'Tidak tersedia'}\n*⏳Duration:* ${hasil.duration || 'Tidak tersedia'}\n*🔎Source:* ${hasil.url || 'Tidak tersedia'}\n\n_note : jika ingin mendownload silahkan_\n_pilih ${prefix}ytmp3 url_video atau ${prefix}ytmp4 url_video_`;
						await m.reply({ image: { url: hasil.thumbnail }, caption: teksnya })
					} catch (e) {
						try {
							const res = await fetchApi('/search/youtube', { query: text });
							const hasil = pickRandom(res.data)
							const teksnya = `*📍Title:* ${hasil.title || 'Tidak tersedia'}\n*✏Description:* ${hasil.description || 'Tidak tersedia'}\n*🌟Channel:* ${hasil.channelTitle || 'Tidak tersedia'}\n*⏳Duration:* ${hasil.duration || 'Tidak tersedia'}\n*🔎Source:* https://youtu.be/${hasil.id || 'Tidak tersedia'}\n\n_note : jika ingin mendownload silahkan_\n_pilih ${prefix}ytmp3 url_video atau ${prefix}ytmp4 url_video_`;
							await m.reply({ image: { url: hasil.thumbMedium }, caption: teksnya })
						} catch (e) {
							m.reply('Post not available!')
						}
					}
				}
			}
			break
			case 'pixiv': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} hu tao`)
				try {
					let { pixivdl } = require('./lib/pixiv')
					let res = await pixivdl(text)
					m.reply(mess.wait)
					for (let i = 0; i < res.media.length; i++) {
						let caption = i == 0 ? `${res.caption}\n\n*By:* ${res.artist}\n*Tags:* ${res.tags.join(', ')}` : ''
						let mime = (await FileType.fromBuffer(res.media[i])).mime 
						await m.reply({ [mime.split('/')[0]]: res.media[i], caption, mimetype: mime })
					}
					setLimit(m, db)
				} catch (e) {
					m.reply('Post not available!')
				}
			}
			break
			case 'pinterest': case 'pint': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} hu tao`)
				try {
					let anu = await pinterest(text)
					let result = pickRandom(anu)
					if (anu.length < 1) {
						m.reply('Post not available!');
					} else {
						await m.reply({ image: { url: result.images_url }, caption: `*Media Url :* ${result.pin}${result.link ? '\n*Source :* ' + result.link : ''}` })
						setLimit(m, db)
					}
				} catch (e) {
					try {
						const res = await fetchApi('/search/pinterest', { query: text });
						const hasil = pickRandom(res.data.result.pins)
						await m.reply({ image: { url: hasil.media.images.orig.url }, caption: `*Media Url :* ${hasil.media.images.orig.url}${hasil.pin_url ? '\n*Source :* ' + hasil.pin_url : ''}` })
						setLimit(m, db)
					} catch (e) {
						m.reply('Pencarian tidak ditemukan!');
					}
				}
			}
			break
			case 'wallpaper': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} hu tao`)
				try {
					let anu = await wallpaper(text)
					let result = pickRandom(anu)
					if (anu.length < 1) {
						m.reply('Post not available!');
					} else {
						await m.reply({ image: { url: result.image[0] }, caption: `⭔ title : ${q}\n⭔ category : ${result.type}\n⭔ media url : ${result.image[2] || result.image[1] || result.image[0]}`})
						setLimit(m, db)
					}
				} catch (e) {
					try {
						let anu = await pinterest('wallpaper ' + text)
						let result = pickRandom(anu)
						if (anu.length < 1) {
							m.reply('Post not available!');
						} else {
							await m.reply({ image: { url: result.images_url }, caption: `*Media Url :* ${result.pin}${result.link ? '\n*Source :* ' + result.link : ''}` })
							setLimit(m, db)
						}
					} catch (e) {
						m.reply('Server wallpaper sedang offline!')
					}
				}
			}
			break
			case 'ringtone': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} black rover`)
				try {
					let anu = await ringtone(text)
					let result = pickRandom(anu)
					await m.reply({ audio: { url: result.audio }, fileName: result.title + '.mp3', mimetype: 'audio/mpeg' })
					setLimit(m, db)
				} catch (e) {
					m.reply('Audio tidak ditemukan!')
				}
			}
			break
			case 'npm': case 'npmjs': {
				if (!text) return m.reply(`Example: ${prefix + command} axios`)
				try {
					let res = await fetch(`http://registry.npmjs.com/-/v1/search?text=${text}`)
					let { objects } = await res.json()
					if (!objects.length) return m.reply('Pencarian Tidak di temukan')
					let txt = objects.map(({ package: pkg }) => {
						return `*${pkg.name}* (v${pkg.version})\n_${pkg.links.npm}_\n_${pkg.description}_`
					}).join`\n\n`
					m.reply(txt)
				} catch (e) {
					m.reply('Pencarian Tidak di temukan')
				}
			}
			break
			case 'style': {
				if (!text) return m.reply(`Example: ${prefix + command} himmel`)
				let anu = await styletext(text)
				let txt = anu.map(a => `*${a.name}*\n${a.result}`).join`\n\n`
				m.reply(txt)
			}
			break
			case 'spotify': case 'spotifysearch': {
				if (!text) return m.reply(`Example: ${prefix + command} alan walker alone`)
				try {
					let hasil = await fetchJson('https://www.bhandarimilan.info.np/spotisearch?query=' + encodeURIComponent(text));
					let txt = hasil.map(a => {
						return `*Name : ${a.name}*\n- Artist : ${a.artist}\n- Url : ${a.link}`
					}).join`\n\n`
					m.reply(txt)
				} catch (e) {
					m.reply('Server Search Offline!')
				}
			}
			break
			case 'tenor': {
				if (!text) return m.reply(`Example: ${prefix + command} alone`)
				try {
					const anu = await fetchJson('https://g.tenor.com/v1/search?q=' + text + '&key=LIVDSRZULELA')
					const hasil = pickRandom(anu.results)
					await m.reply({ video: { url: hasil.media[0].mp4.url }, caption: `👀 *Media:* ${hasil.url}\n📋 *Description:* ${hasil.content_description}\n🔛 *Url:* ${hasil.itemurl}`, gifPlayback: true, gifAttribution: 2 })
				} catch (e) {
					m.reply('Hasil Tidak Ditemukan!')
				}
			}
			break
			case 'urban': {
				if (!text) return m.reply(`Example: ${prefix + command} alone`)
				try {
					const anu = await fetchJson('https://api.urbandictionary.com/v0/define?term=' + text)
					const hasil = pickRandom(anu.list)
					await m.reply(`${hasil.definition}\n\nSumber: ${hasil.permalink}`)
				} catch (e) {
					m.reply('Hasil Tidak Ditemukan!')
				}
			}
			break
			// Info Menu
			case 'gtnews': {
				if (!isPremium) return m.reply(mess.prem);
				m.reply('Mencari berita terbaru dari Guardian Tales...');

				try {
					const newsData = await scrapeGuardianTalesNews();
					
					if (newsData.length === 0) {
						return m.reply('Tidak ada berita terbaru yang ditemukan atau terjadi kesalahan saat mengambil data.');
					}

					let replyText = '📰 *Berita Terbaru Guardian Tales*\n\n';
					newsData.slice(0, 5).forEach((news, index) => { // Hanya menampilkan 5 berita teratas
						replyText += `*${index + 1}. [${news.category}] ${news.title}*\n`;
						replyText += `   📅 *Tanggal:* ${news.date}\n`;
						replyText += `   🔗 *Link:* ${news.newsUrl}\n\n`;
					});

					// Mengambil gambar dari berita pertama untuk dijadikan thumbnail
					const firstNewsImage = newsData[0].imageUrl;

					if (firstNewsImage) {
						await himmel.sendMessage(m.chat, {
							image: { url: firstNewsImage },
							caption: replyText,
							contextInfo: {
								externalAdReply: {
									title: "Guardian Tales News",
									body: "Powered by Himmel Bot",
									thumbnailUrl: firstNewsImage,
									sourceUrl: "https://www.guardiantales.com/news/latest",
									mediaType: 1,
									renderLargerThumbnail: true
								}
							}
						}, { quoted: m });
					} else {
						m.reply(replyText);
					}

				} catch (e) {
					console.error(e);
					m.reply('Maaf, terjadi kesalahan saat mengambil berita Guardian Tales.');
				}
			}
			break
			case 'gtnewsall': {
				if (!isPremium) return m.reply(mess.prem);
				m.reply('Mencari berita terbaru dari Guardian Tales...');

				try {
					const allNews = await scrapeGuardianTalesNewsWithAPI();
					
					if (allNews.length === 0) {
						return m.reply('Tidak ada berita yang ditemukan atau terjadi kesalahan saat mengambil data.');
					}

					const categoryArg = text.toLowerCase();
					let filteredNews = allNews;

					// Filter berita jika ada argumen kategori
					if (categoryArg && categoryArg !== 'all') {
						filteredNews = allNews.filter(news => news.category.toLowerCase().includes(categoryArg));
						if (filteredNews.length === 0) {
							return m.reply(`Tidak ada berita yang ditemukan untuk kategori "${text}".\n\nKategori yang tersedia: announcements, events, maintenance, updates.`);
						}
					}
					
					let replyText = `📰 *Berita Terbaru Guardian Tales ${categoryArg ? `(${categoryArg})` : ''}*\n\n`;
					filteredNews.slice(0, 5).forEach((news, index) => { // Hanya menampilkan 5 berita teratas
						replyText += `*${index + 1}. [${news.category}] ${news.title}*\n`;
						replyText += `   📅 *Tanggal:* ${news.date}\n`;
						replyText += `   🔗 *Link:* ${news.newsUrl}\n\n`;
					});

					// Mengambil gambar dari berita pertama untuk dijadikan thumbnail
					const firstNewsImage = filteredNews[0].imageUrl;

					if (firstNewsImage) {
						await himmel.sendMessage(m.chat, {
							image: { url: firstNewsImage },
							caption: replyText,
							contextInfo: {
								externalAdReply: {
									title: "Guardian Tales News",
									body: "Powered by Himmel Bot",
									thumbnailUrl: firstNewsImage,
									sourceUrl: "https://www.guardiantales.com/news/latest",
									mediaType: 1,
									renderLargerThumbnail: true
								}
							}
						}, { quoted: m });
					} else {
						m.reply(replyText);
					}

				} catch (e) {
					console.error(e);
					m.reply('Maaf, terjadi kesalahan saat mengambil berita Guardian Tales.');
				}
			}
			break
			// Stalker Menu
			case 'igstalk': {
				if (!isPremium) return m.reply(mess.prem);
				if (!text) return m.reply(`Masukkan username Instagram!\n*Contoh:*\n${prefix + command} yrstakumi`);
				
				m.reply(`🕵️ Mencari profil Instagram untuk "${text}"...`);

				try {
					const profileData = await scrapeInstagramProfile(text);
					
					if (!profileData || !profileData.username) {
						return m.reply(`Profil dengan username "${text}" tidak ditemukan atau terjadi kesalahan.`);
					}

					let bodyText = `👤 *Profil Instagram: ${profileData.username}*\n`;
					if (profileData.fullName) bodyText += `*Nama Lengkap:* ${profileData.fullName}\n`;
					if (profileData.bio) bodyText += `*Bio:* ${profileData.bio}\n\n`;

					bodyText += `📊 *Statistik:*\n`;
					bodyText += `   - *Postingan:* ${profileData.stats.posts ?? 0}\n`;
					bodyText += `   - *Pengikut:* ${profileData.stats.followers ?? 0}\n`;
					bodyText += `   - *Mengikuti:* ${profileData.stats.following ?? 0}`;

					const footerText = 'Geser untuk melihat postingan terbaru ➡️';

					const cardsArray = profileData.posts.slice(0, 10).map(post => { // Batasi hingga 10 postingan
						return {
							url: post.imageUrl,
							body: (post.caption ? `Keterangan: ${post.caption}\n\n` : '') + `🔗 Link: https://dumpor.io${post.postUrl}`,
							footer: 'Postingan Instagram',
							buttons: []
						};
					});

					if (cardsArray.length === 0) {
						return m.reply({
							image: { url: profileData.avatarUrl },
							caption: `${bodyText}\n\n*Pengguna ini tidak memiliki postingan publik.*`
						});
					}

					await himmel.sendCarouselMsg(m.chat, bodyText, footerText, cardsArray, { quoted: m });

				} catch (e) {
					console.error(e);
					m.reply('Maaf, terjadi kesalahan saat mengambil data profil Instagram.');
				}
			}
			break
			case 'wastalk': case 'whatsappstalk': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} @tag / 628xxx`)
				try {
					let num = m.quoted?.sender || m.mentionedJid?.[0] || text
					if (!num) return m.reply(`Example : ${prefix + command} @tag / 628xxx`)
					num = num.replace(/\D/g, '') + '@s.whatsapp.net'
					if (!(await himmel.onWhatsApp(num))[0]?.exists) return m.reply('Nomer tidak terdaftar di WhatsApp!')
					let img = await himmel.profilePictureUrl(num, 'image').catch(_ => 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png?q=60')
					let bio = await himmel.fetchStatus(num).catch(_ => { })
					let name = await himmel.getName(num)
					let business = await himmel.getBusinessProfile(num)
					let format = PhoneNum(`+${num.split('@')[0]}`)
					let regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
					let country = regionNames.of(format.getRegionCode('international'));
					let wea = `WhatsApp Stalk\n\n*° Country :* ${country.toUpperCase()}\n*° Name :* ${name ? name : '-'}\n*° Format Number :* ${format.getNumber('international')}\n*° Url Api :* wa.me/${num.split('@')[0]}\n*° Mentions :* @${num.split('@')[0]}\n*° Status :* ${bio?.status || '-'}\n*° Date Status :* ${bio?.setAt ? moment(bio.setAt.toDateString()).locale('id').format('LL') : '-'}\n\n${business ? `*WhatsApp Business Stalk*\n\n*° BusinessId :* ${business.wid}\n*° Website :* ${business.website ? business.website : '-'}\n*° Email :* ${business.email ? business.email : '-'}\n*° Category :* ${business.category}\n*° Address :* ${business.address ? business.address : '-'}\n*° Timeone :* ${business.business_hours.timezone ? business.business_hours.timezone : '-'}\n*° Description* : ${business.description ? business.description : '-'}` : '*Standard WhatsApp Account*'}`
					img ? await himmel.sendMessage(m.chat, { image: { url: img }, caption: wea, mentions: [num] }, { quoted: m }) : m.reply(wea)
				} catch (e) {
					m.reply('Nomer Tidak ditemukan!')
				}
			}
			break
			case 'telestalk': case 'telegramstalk': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} usernamenya`)
				try {
					const res = await telegramStalk(text)
					if (!res.description || res.title.startsWith('Telegram: Contact')) throw 'Error'
					m.reply({ image: { url: res.image_url }, caption: `*Username :* ${text}\n*Nickname :* ${res.title || 'Tidak ada'}\n*Desc :* ${res.description || 'Tidak ada'}\n*Url :* ${res.url}`})
				} catch (e) {
					m.reply('Username Tidak ditemukan!')
				}
			}
			break
			case 'tiktokstalk': case 'ttstalk': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} usernamenya`)
				try {
					const res = await tiktokStalk(text)
					m.reply({ image: { url: res.avatarThumb }, caption: `*Username :* ${text}\n*Nickname :* ${res.nickname}\n*Followers :* ${res.followerCount}\n*Following :* ${res.followingCount}\n*Bio :* ${res.signature}\n*Verified :* ${res.verified}\n*Video Count :* ${res.videoCount}\n*Heart Count :* ${res.heartCount}` })
				} catch (e) {
					m.reply('Username Tidak ditemukan!')
				}
			}
			break
			case 'genshinstalk': case 'gistalk': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} idnya`)
				try {
					const res = await genshinStalk(text)
					m.reply({ image: { url: res.image }, caption: `*Genshin profile*\n- *ID :* ${res.uid}\n- *Nickname :* ${res.nickname}\n- *Signature :* ${res.signature}\n- *Level :* ${res.level}\n- *World Level :* ${res.world_level}\n- *Achivement :* ${res.achivement}\n- *Spiral Abyss :* ${res.spiral_abyss}\n- *Ttl :* ${res.ttl}` })
				} catch (e) {
					m.reply('Username Tidak ditemukan!')
				}
			}
			break
			case 'ghstalk': case 'githubstalk': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} usernamenya`)
				try {
					const res = await fetchJson('https://api.github.com/users/' + text)
					m.reply({ image: { url: res.avatar_url }, caption: `*Username :* ${res.login}\n*Nickname :* ${res.name || 'Tidak ada'}\n*Bio :* ${res.bio || 'Tidak ada'}\n*ID :* ${res.id}\n*Node ID :* ${res.node_id}\n*Type :* ${res.type}\n*Admin :* ${res.admin ? 'Ya' : 'Tidak'}\n*Company :* ${res.company || 'Tidak ada'}\n*Blog :* ${res.blog || 'Tidak ada'}\n*Location :* ${res.location || 'Tidak ada'}\n*Email :* ${res.email || 'Tidak ada'}\n*Public Repo :* ${res.public_repos}\n*Public Gists :* ${res.public_gists}\n*Followers :* ${res.followers}\n*Following :* ${res.following}\n*Created At :* ${res.created_at} *Updated At :* ${res.updated_at}` })
				} catch (e) {
					m.reply('Username Tidak ditemukan!')
				}
			}
			break
			
			// Downloader Menu
			case 'downloader': {
				if (!isPremium) return m.reply(mess.prem);
				
				const frieren = require('@xct007/frieren-scraper');
				const subCommand = args[0] ? args[0].toLowerCase() : 'menu';
				const url = args[1];

				if (subCommand === 'menu') {
					const menuText = `📥 *Menu Downloader*\n\nSilakan pilih platform yang ingin Anda gunakan untuk mengunduh media.`;
					return await himmel.sendListMsg(m.chat, {
						title: 'Pilih Platform',
						text: menuText,
						footer: 'Frieren Scraper',
						buttons: [{
							name: 'single_select',
							buttonParamsJson: JSON.stringify({
								title: 'PLATFORM DOWNLOADER',
								sections: [{
									title: 'Media Sosial',
									rows: [
										{ title: 'YouTube', description: 'Unduh video atau audio dari YouTube.', id: `${prefix}downloader youtube` },
										{ title: 'TikTok', description: 'Unduh video TikTok tanpa watermark.', id: `${prefix}downloader tiktok` },
										{ title: 'Instagram', description: 'Unduh video atau foto dari Instagram.', id: `${prefix}downloader instagram` },
										{ title: 'Facebook', description: 'Unduh video dari Facebook.', id: `${prefix}downloader facebook` },
										{ title: 'Pinterest', description: 'Unduh video dari Pinterest.', id: `${prefix}downloader pinterest` }
									]
								}]
							})
						}]
					}, { quoted: m });
				}
				
				if (!url || !isUrl(url)) return m.reply(`Perintah tidak valid. Masukkan URL setelah sub-perintah.\n*Contoh:*\n${prefix}downloader ${subCommand} <URL>`);
				m.reply('Sedang memproses permintaan Anda...');
				
				try {
					let result;
					switch (subCommand) {
						case 'youtube':
						case 'yt':
							result = await frieren.youtube.download(url);
							if (result.error) throw new Error(result.message);
							let ytCaption = `*${result.title}*\n\nAudio dan Video berhasil diunduh.`;
							await himmel.sendFileUrl(m.chat, result.audio, 'audio.mp3', m);
							await himmel.sendFileUrl(m.chat, result.video, 'video.mp4', m, { caption: ytCaption });
							break;

						case 'tiktok':
						case 'tt':
							result = await frieren.tiktok.v1(url);
							if (result.error) throw new Error(result.message);
							const tiktokCaption = `*${result.title}*\n\n*Author:* ${result.author.nickname}`;
							// Memilih antara video tanpa watermark atau foto
							if (result.images) {
								for (const imageUrl of result.images) {
									await himmel.sendFileUrl(m.chat, imageUrl, 'tiktok_image.jpg', m);
								}
							} else {
								await himmel.sendFileUrl(m.chat, result.nowm, 'tiktok.mp4', m, { caption: tiktokCaption });
							}
							break;

						case 'instagram':
						case 'ig':
							result = await frieren.instagram.v1(url);
							if (result.error) throw new Error(result.message);
							for (const media of result.links) {
								await himmel.sendFileUrl(m.chat, media.url, 'instagram_media', m);
							}
							break;
						
						case 'facebook':
						case 'fb':
							result = await frieren.facebook.v1(url);
							if (result.error) throw new Error(result.message);
							// Mengirim video kualitas HD jika tersedia, jika tidak, kirim SD
							const videoUrl = result.urls.find(u => u.quality === 'HD')?.url || result.urls[0]?.url;
							if (!videoUrl) throw new Error('Tidak ada URL video yang ditemukan.');
							await himmel.sendFileUrl(m.chat, videoUrl, 'facebook.mp4', m);
							break;

						case 'pinterest':
						case 'pin':
							result = await frieren.pinterest.v1(url);
							if (result.error) throw new Error(result.message);
							await himmel.sendFileUrl(m.chat, result.url, 'pinterest_media', m);
							break;
							
						default:
							m.reply(`Platform "${subCommand}" tidak didukung. Kirim *${prefix}downloader* untuk melihat menu.`);
							break;
					}
				} catch (e) {
					console.error(e);
					m.reply(`Maaf, terjadi kesalahan: ${e.message}`);
				}
			}
			break;

			case 'anime':
			case 'komik':
				if (!isPremium) return m.reply(mess.prem);
				
				const frierenAnime = require('@xct007/frieren-scraper');
				const source = args[0] ? args[0].toLowerCase() : 'menu';
				const query = args.slice(1).join(' ');

				if (source === 'menu') {
					const menuText = `⛩️ *Menu Pencarian Anime & Komik*\n\nPilih salah satu sumber di bawah ini untuk memulai pencarian.`;
					return await himmel.sendListMsg(m.chat, {
						title: 'Pilih Sumber',
						text: menuText,
						footer: 'Frieren Scraper',
						buttons: [{
							name: 'single_select',
							buttonParamsJson: JSON.stringify({
								title: 'SUMBER ANIME & KOMIK',
								sections: [{
									title: 'Daftar Sumber',
									rows: [
										{ title: 'Otakudesu', description: 'Cari anime dari Otakudesu.', id: `${prefix}anime otakudesu` },
										{ title: 'Anoboy', description: 'Cari anime dari Anoboy.', id: `${prefix}anime anoboy` },
										{ title: 'Komiku.id', description: 'Cari komik dari Komiku.id.', id: `${prefix}anime komiku` }
									]
								}]
							})
						}]
					}, { quoted: m });
				}

				if (!query) return m.reply(`Silakan masukkan judul yang ingin dicari.\n*Contoh:*\n${prefix}anime ${source} <judul>`);
				m.reply(`🔎 Mencari "${query}" di ${source}...`);
				
				try {
					let searchFunction;
					switch (source) {
						case 'otakudesu': searchFunction = frierenAnime.otakudesu.search; break;
						case 'anoboy': searchFunction = frierenAnime.anoboy.search; break;
						case 'komiku': searchFunction = frierenAnime.komikuId.search; break;
						default: return m.reply(`Sumber "${source}" tidak valid.`);
					}

					const results = await searchFunction(query);
					if (results.error || results.length === 0) throw new Error('Tidak ada hasil yang ditemukan.');

					const resultList = results.map(item => ({
						title: item.title,
						description: `Genre: ${item.genres?.join(', ') || 'N/A'} | Rating: ${item.rating || 'N/A'}`,
						id: `${prefix}detail ${source} ${item.url}` // Perintah baru untuk detail
					}));

					await himmel.sendListMsg(m.chat, {
						title: `Hasil Pencarian di ${source}`,
						text: `Ditemukan ${results.length} hasil untuk "${query}". Pilih salah satu untuk melihat detail.`,
						footer: 'Pilih salah satu hasil',
						buttons: [{
							name: 'single_select',
							buttonParamsJson: JSON.stringify({
								title: 'HASIL PENCARIAN',
								sections: [{
									title: 'Daftar Hasil',
									rows: resultList
								}]
							})
						}]
					}, { quoted: m });

				} catch (e) {
					console.error(e);
					m.reply(`Maaf, terjadi kesalahan: ${e.message}`);
				}
			break;
			
			case 'detail': // Perintah baru untuk menangani detail dari hasil pencarian
				if (!isPremium) return m.reply(mess.prem);

				const frierenDetail = require('@xct007/frieren-scraper');
				const detailSource = args[0];
				const detailUrl = args[1];
				
				if (!detailSource || !detailUrl) return m.reply('Perintah tidak lengkap. Silakan lakukan pencarian terlebih dahulu.');
				m.reply(`Mengambil detail dari ${detailSource}...`);

				try {
					let detailFunction;
					switch (detailSource) {
						case 'otakudesu': detailFunction = frierenDetail.otakudesu.detail; break;
						case 'anoboy': detailFunction = frierenDetail.anoboy.detail; break;
						case 'komiku': detailFunction = frierenDetail.komikuId.detail; break;
						default: return m.reply(`Sumber "${detailSource}" tidak valid.`);
					}

					const detail = await detailFunction(detailUrl);
					if (detail.error) throw new Error('Gagal mengambil detail.');

					let detailText = `*${detail.title}*\n\n`;
					detailText += `*Genre:* ${detail.genres?.join(', ') || 'N/A'}\n`;
					detailText += `*Rating:* ${detail.rating || 'N/A'}\n`;
					detailText += `*Sinopsis:* ${detail.synopsis || 'Tidak tersedia.'}\n\n`;

					// Membuat daftar episode/chapter dalam bentuk list message
					const episodeList = (detail.episodes || detail.chapters).map(ep => ({
						title: ep.title,
						description: `Tanggal Rilis: ${ep.release_date || 'N/A'}`,
						id: `${ep.url}` // ID di sini adalah URL langsung
					}));

					await himmel.sendListMsg(m.chat, {
						title: 'Daftar Episode/Chapter',
						text: detailText,
						footer: 'Pilih episode/chapter di bawah (ID adalah URL)',
						buttons: [{
							name: 'single_select',
							buttonParamsJson: JSON.stringify({
								title: 'EPISODE/CHAPTER',
								sections: [{
									title: 'Daftar',
									rows: episodeList.slice(0, 20) // Batasi 20 item
								}]
							})
						}]
					}, { quoted: m });
				} catch (e) {
					console.error(e);
					m.reply(`Maaf, terjadi kesalahan: ${e.message}`);
				}
			break;
			case 'ytmp3': case 'ytaudio': case 'ytplayaudio': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_youtube`)
				if (!text.includes('youtu')) return m.reply('Url Tidak Mengandung Result Dari Youtube!')
				m.reply(mess.wait)
				try {
					const hasil = await ytMp3(text);
					await m.reply({
						audio: { url: hasil.result },
						mimetype: 'audio/mpeg',
						contextInfo: {
							externalAdReply: {
								title: hasil.title,
								body: hasil.channel,
								previewType: 'PHOTO',
								thumbnailUrl: hasil.thumb,
								mediaType: 1,
								renderLargerThumbnail: true,
								sourceUrl: text
							}
						}
					})
					setLimit(m, db)
				} catch (e) {
					try {
						let hasil = await savetube.download(text, 'mp3')
						await himmel.sendFileUrl(m.chat, hasil.result.download, hasil.result.title, m)
						setLimit(m, db)
					} catch (e) {
						try {
							const nvl = new NvlGroup();
							let anu = await nvl.download(text);
							await himmel.sendFileUrl(m.chat, anu.audio[0].url, anu.audio[0].size, m)
							setLimit(m, db)
						} catch (e) {
							try {
								let hasil = await fetchApi('/download/youtube', { url: text })
								await himmel.sendFileUrl(m.chat, hasil.result.audio, hasil.result.title, m)
								setLimit(m, db)
							} catch (e) {
								m.reply('Gagal Mendownload Audio!')
							}
						}
					}
				}
			}
			break
			case 'ytmp4': case 'ytvideo': case 'ytplayvideo': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_youtube`)
				if (!text.includes('youtu')) return m.reply('Url Tidak Mengandung Result Dari Youtube!')
				m.reply(mess.wait)
				try {
					const hasil = await ytMp4(text);
					await m.reply({ video: hasil.result, caption: `*📍Title:* ${hasil.title}\n*✏Description:* ${hasil.desc ? hasil.desc : ''}\n*🚀Channel:* ${hasil.channel}\n*🗓Upload at:* ${hasil.uploadDate}` })
					setLimit(m, db)
				} catch (e) {
					try {
						let hasil = await savetube.download(text, '360')
						await himmel.sendFileUrl(m.chat, hasil.result.download, hasil.result.title, m)
						setLimit(m, db)
					} catch (e) {
						try {
							const nvl = new NvlGroup();
							let anu = await nvl.download(text);
							await himmel.sendFileUrl(m.chat, anu.video.find(v => v.height === 360).url || anu.video[0].url, 'Done', m)
							setLimit(m, db)
						} catch (e) {
							try {
								let hasil = await fetchApi('/download/youtube', { url: text })
								await himmel.sendFileUrl(m.chat, hasil.result.video, hasil.result.title, m)
								setLimit(m, db)
							} catch (e) {
								m.reply('Gagal Mendownload Audio!')
							}
						}
					}
				}
			}
			break
			case 'ig': case 'instagram': case 'instadl': case 'igdown': case 'igdl': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_instagram`)
				if (!text.includes('instagram.com')) return m.reply('Url Tidak Mengandung Result Dari Instagram!')
				m.reply(mess.wait)
				try {
					const hasil = await instagramDl(text);
					if(hasil.length < 0) return m.reply('Postingan Tidak Tersedia atau Privat!')
					for (let i = 0; i < hasil.length; i++) {
						await himmel.sendFileUrl(m.chat, hasil[i].url, 'Done', m)
					}
					setLimit(m, db)
				} catch (e) {
					try {
						let hasil = await fetchApi('/download/instagram', { url: text })
						if(hasil.result.url.length < 0) return m.reply('Postingan Tidak Tersedia atau Privat!')
						for (let i = 0; i < hasil.result.url.length; i++) {
							await himmel.sendFileUrl(m.chat, hasil.result.url[i], 'Done', m)
						}
						setLimit(m, db)
					} catch (e) {
						m.reply('Postingan Tidak Tersedia atau Privat!')
					}
				}
			}
			break
			case 'igstory': case 'instagramstory': case 'instastory': case 'storyig': {
				if (!text) return m.reply(`Example: ${prefix + command} usernamenya`)
				try {
					const hasil = await instaStory(text);
					m.reply(mess.wait)
					for (let i = 0; i < hasil.results.length; i++) {
						await himmel.sendFileUrl(m.chat, hasil.results[i].url, 'Done', m)
					}
				} catch (e) {
					m.reply('Username tidak ditemukan atau Privat!');
				}
			}
			break
			case 'tiktok': case 'tiktokdown': case 'ttdown': case 'ttdl': case 'tt': case 'ttmp4': case 'ttvideo': case 'tiktokmp4': case 'tiktokvideo': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_tiktok`)
				if (!text.includes('tiktok.com')) return m.reply('Url Tidak Mengandung Result Dari Tiktok!')
				try {
					const hasil = await tiktokDl(text);
					m.reply(mess.wait)
					if (hasil && hasil.size_nowm) {
						await himmel.sendFileUrl(m.chat, hasil.data[1].url, `*📍Title:* ${hasil.title}\n*⏳Duration:* ${hasil.duration}\n*🎃Author:* ${hasil.author.nickname} (@${hasil.author.fullname})`, m)
					} else {
						for (let i = 0; i < hasil.data.length; i++) {
							await himmel.sendFileUrl(m.chat, hasil.data[i].url, `*🚀Image:* ${i+1}`, m)
						}
					}
					setLimit(m, db)
				} catch (e) {
					m.reply('Gagal/Url tidak valid!')
				}
			}
			break
			case 'ttmp3': case 'tiktokmp3': case 'ttaudio': case 'tiktokaudio': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_tiktok`)
				if (!text.includes('tiktok.com')) return m.reply('Url Tidak Mengandung Result Dari Tiktok!')
				try {
					const hasil = await tiktokDl(text);
					m.reply(mess.wait)
					await m.reply({
						audio: { url: hasil.music_info.url },
						mimetype: 'audio/mpeg',
						contextInfo: {
							externalAdReply: {
								title: 'TikTok • ' + hasil.author.nickname,
								body: hasil.stats.likes + ' suka, ' + hasil.stats.comment + ' komentar. ' + hasil.title,
								previewType: 'PHOTO',
								thumbnailUrl: hasil.cover,
								mediaType: 1,
								renderLargerThumbnail: true,
								sourceUrl: text
							}
						}
					})
					setLimit(m, db)
				} catch (e) {
					m.reply('Gagal/Url tidak valid!')
				}
			}
			break
			case 'fb': case 'fbdl': case 'fbdown': case 'facebook': case 'facebookdl': case 'facebookdown': case 'fbdownload': case 'fbmp4': case 'fbvideo': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} url_facebook`)
				if (!text.includes('facebook.com')) return m.reply('Url Tidak Mengandung Result Dari Facebook!')
				try {
					const hasil = await facebookDl(text);
					if (hasil.results.length < 1) {
						m.reply('Video Tidak ditemukan!')
					} else {
						m.reply(mess.wait)
						await himmel.sendFileUrl(m.chat, hasil.results[0].url, `*🎐Title:* ${hasil.caption}`, m);
					}
					setLimit(m, db)
				} catch (e) {
					m.reply('Server downloader facebook sedang offline!')
				}
			}
			break
			case 'mediafire': case 'mf': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} https://www.mediafire.com/file/xxxxxxxxx/xxxxx.zip/file`)
				if (!isUrl(args[0]) && !args[0].includes('mediafire.com')) return m.reply('Url Invalid!')
				try {
					const anu = await mediafireDl(text)
					await m.reply({ document: { url: anu.link }, caption: `*MEDIAFIRE DOWNLOADER*\n\n*${setv} Name* : ${anu.name}\n*${setv} Size* : ${anu.size}\n*${setv} Type* : ${anu.type}\n*${setv} Upload At* : ${anu.upload_date}\n*${setv} Link* : ${anu.link}`, fileName: anu.name, mimetype: anu.type })
					setLimit(m, db)
				} catch (e) {
					try {
						let anu = await fetchApi('/download/mediafire', { url: text })
						await himmel.sendMedia(m.chat, anu.data.url, anu.data.filename, `*MEDIAFIRE DOWNLOADER*\n\n*${setv} Name* : ${anu.data.filename}\n*${setv} Size* : ${anu.data.size}`, m)
						setLimit(m, db)
					} catch (e) {
						m.reply('Server download sedang offline!')
					}
				}
			}
			break
			case 'spotifydl': {
				if (!isLimit) return m.reply(mess.limit)
				if (!text) return m.reply(`Example: ${prefix + command} https://open.spotify.com/track/0JiVRyTJcJnmlwCZ854K4p`)
				if (!isUrl(args[0]) && !args[0].includes('open.spotify.com/track')) return m.reply('Url Invalid!')
				try {
					const hasil = await spotifyDl(text);
					m.reply(mess.wait)
					await m.reply({
						audio: { url: hasil.download },
						mimetype: 'audio/mpeg',
						contextInfo: {
							externalAdReply: {
								title: hasil.title,
								body: clockString(hasil.duration),
								previewType: 'PHOTO',
								thumbnailUrl: hasil.cover,
								mediaType: 1,
								renderLargerThumbnail: true,
								sourceUrl: text
							}
						}
					})
					setLimit(m, db)
				} catch (e) {
					console.log(e)
					m.reply('Server download sedang offline!')
				}
			}
			break
			
			// Quotes Menu
			case 'motivasi': {
				const hasil = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/kata-kata/motivasi.json');
				m.reply(pickRandom(hasil))
			}
			break
			case 'bijak': {
				const hasil = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/kata-kata/bijak.json');
				m.reply(pickRandom(hasil))
			}
			break
			case 'dare': {
				const hasil = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/kata-kata/dare.json');
				m.reply(pickRandom(hasil))
			}
			break
			case 'quotes': {
				const res = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/kata-kata/quotes.json');
				const hasil = pickRandom(res);
				m.reply(`_${hasil.quotes}_\n\n*- ${hasil.author}*`)
			}
			break
			case 'truth': {
				const hasil = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/kata-kata/truth.json');
				m.reply(`_${pickRandom(hasil)}_`)
			}
			break
			case 'renungan': {
				const hasil = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/kata-kata/renungan.json');
				m.reply('', {
					contextInfo: {
						forwardingScore: 10,
						isForwarded: true,
						externalAdReply: {
							title: (m.pushName || 'Anonim'),
							thumbnailUrl: pickRandom(hasil),
							mediaType: 1,
							previewType: 'PHOTO',
							renderLargerThumbnail: true,
						}
					}
				});
			}
			break
			case 'bucin': {
				const hasil = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/kata-kata/bucin.json');
				m.reply(pickRandom(hasil))
			}
			break
			
			// Random Menu
			case 'coffe': case 'kopi': {
				try {
					await himmel.sendFileUrl(m.chat, 'https://coffee.alexflipnote.dev/random', '☕ Random Coffe', m)
				} catch (e) {
					try {
						const anu = await fetchJson('https://api.sampleapis.com/coffee/hot')
						await himmel.sendFileUrl(m.chat, pickRandom(anu).image, '☕ Random Coffe', m)
					} catch (e) {
						m.reply('Server Sedang Offline!')
					}
				}
			}
			break
			
			// Anime Menu
			case 'waifu': case 'neko': {
				try {
					if (!isNsfw && text === 'nsfw') return m.reply('Filter Nsfw Sedang Aktif!')
					const res = await fetchJson('https://api.waifu.pics/' + (text === 'nsfw' ? 'nsfw' : 'sfw') + '/' + command)
					await himmel.sendFileUrl(m.chat, res.url, 'Random Waifu', m)
					setLimit(m, db)
				} catch (e) {
					m.reply('Server sedang offline!')
				}
			}
			break
			
			// Fun Menu
			case 'dadu': {
				let ddsa = [{ url: 'https://telegra.ph/file/9f60e4cdbeb79fc6aff7a.png', no: 1 },{ url: 'https://telegra.ph/file/797f86e444755282374ef.png', no: 2 },{ url: 'https://telegra.ph/file/970d2a7656ada7c579b69.png', no: 3 },{ url: 'https://telegra.ph/file/0470d295e00ebe789fb4d.png', no: 4 },{ url: 'https://telegra.ph/file/a9d7332e7ba1d1d26a2be.png', no: 5 },{ url: 'https://telegra.ph/file/99dcd999991a79f9ba0c0.png', no: 6 }]
				let media = pickRandom(ddsa)
				try {
					await himmel.sendAsSticker(m.chat, media.url, m, { packname, author, isAvatar: 1 })
				} catch (e) {
					let anu = await fetch(media.url)
					let una = await anu.buffer()
					await himmel.sendAsSticker(m.chat, una, m, { packname, author, isAvatar: 1 })
				}
			}
			break
			case 'halah': case 'hilih': case 'huluh': case 'heleh': case 'holoh': {
				if (!m.quoted && !text) return m.reply(`Kirim/reply text dengan caption ${prefix + command}`)
				ter = command[1].toLowerCase()
				tex = m.quoted ? m.quoted.text ? m.quoted.text : q ? q : m.text : q ? q : m.text
				m.reply(tex.replace(/[aiueo]/g, ter).replace(/[AIUEO]/g, ter.toUpperCase()))
			}
			break
			case 'bisakah': {
				if (!text) return m.reply(`Example : ${prefix + command} saya menang?`)
				let bisa = ['Bisa','Coba Saja','Pasti Bisa','Mungkin Saja','Tidak Bisa','Tidak Mungkin','Coba Ulangi','Ngimpi kah?','yakin bisa?']
				let keh = bisa[Math.floor(Math.random() * bisa.length)]
				m.reply(`*Bisakah ${text}*\nJawab : ${keh}`)
			}
			break
			case 'apakah': {
				if (!text) return m.reply(`Example : ${prefix + command} saya bisa menang?`)
				let apa = ['Iya','Tidak','Bisa Jadi','Coba Ulangi','Mungkin Saja','Mungkin Tidak','Mungkin Iya','Ntahlah']
				let kah = apa[Math.floor(Math.random() * apa.length)]
				m.reply(`*${command} ${text}*\nJawab : ${kah}`)
			}
			break
			case 'kapan': case 'kapankah': {
				if (!text) return m.reply(`Example : ${prefix + command} saya menang?`)
				let kapan = ['Besok','Lusa','Nanti','4 Hari Lagi','5 Hari Lagi','6 Hari Lagi','1 Minggu Lagi','2 Minggu Lagi','3 Minggu Lagi','1 Bulan Lagi','2 Bulan Lagi','3 Bulan Lagi','4 Bulan Lagi','5 Bulan Lagi','6 Bulan Lagi','1 Tahun Lagi','2 Tahun Lagi','3 Tahun Lagi','4 Tahun Lagi','5 Tahun Lagi','6 Tahun Lagi','1 Abad lagi','3 Hari Lagi','Bulan Depan','Ntahlah','Tidak Akan Pernah']
				let koh = kapan[Math.floor(Math.random() * kapan.length)]
				m.reply(`*${command} ${text}*\nJawab : ${koh}`)
			}
			break
			case 'siapa': case 'siapakah': {
				if (!m.isGroup) return m.reply(mess.group)
				if (!text) return m.reply(`Example : ${prefix + command} jawa?`)
				let member = (store.groupMetadata[m.chat] ? store.groupMetadata[m.chat].participants : m.metadata.participants).map(a => a.id)
				let siapakh = pickRandom(member)
				m.reply(`@${siapakh.split('@')[0]}`);
			}
			break
			case 'tanyakerang': case 'kerangajaib': case 'kerang': {
				if (!text) return m.reply(`Example : ${prefix + command} boleh pinjam 100?`)
				let krng = ['Mungkin suatu hari', 'Tidak juga', 'Tidak keduanya', 'Kurasa tidak', 'Ya', 'Tidak', 'Coba tanya lagi', 'Tidak ada']
				let jwb = pickRandom(krng)
				m.reply(`*Pertanyaan : ${text}*\n*Jawab : ${jwb}*`)
			}
			break
			case 'cekmati': {
				if (!text) return m.reply(`Example : ${prefix + command} nama lu`)
				let teksnya = text.replace(/@|[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '').replace(/\d/g, '');
				let data = await axios.get(`https://api.agify.io/?name=${teksnya ? teksnya : 'bot'}`).then(res => res.data).catch(e => ({ age: Math.floor(Math.random() * 90) + 20 }));
				m.reply(`Nama : ${text}\n*Mati Pada Umur :* ${data.age == null ? (Math.floor(Math.random() * 90) + 20) : data.age} Tahun.\n\n_Cepet Cepet Tobat Bro_\n_Soalnya Mati ga ada yang tau_`)
			}
			break
			case 'ceksifat': {
				let sifat_a = ['Bijak','Sabar','Kreatif','Humoris','Mudah bergaul','Mandiri','Setia','Jujur','Dermawan','Idealis','Adil','Sopan','Tekun','Rajin','Pemaaf','Murah hati','Ceria','Percaya diri','Penyayang','Disiplin','Optimis','Berani','Bersyukur','Bertanggung jawab','Bisa diandalkan','Tenang','Kalem','Logis']
				let sifat_b = ['Sombong','Minder','Pendendam','Sensitif','Perfeksionis','Caper','Pelit','Egois','Pesimis','Penyendiri','Manipulatif','Labil','Penakut','Vulgar','Tidak setia','Pemalas','Kasar','Rumit','Boros','Keras kepala','Tidak bijak','Pembelot','Serakah','Tamak','Penggosip','Rasis','Ceroboh','Intoleran']
				let teks = `╭──❍「 *Cek Sifat* 」❍\n│• Sifat ${text && m.mentionedJid ? text : '@' + m.sender.split('@')[0]}${(text && m.mentionedJid ? '' : (`\n│• Nama : *${text ? text : m.pushName}*` || '\n│• Nama : *Tanpa Nama*'))}\n│• Orang yang : *${pickRandom(sifat_a)}*\n│• Kekurangan : *${pickRandom(sifat_b)}*\n│• Keberanian : *${Math.floor(Math.random() * 100)}%*\n│• Kepedulian : *${Math.floor(Math.random() * 100)}%*\n│• Kecemasan : *${Math.floor(Math.random() * 100)}%*\n│• Ketakutan : *${Math.floor(Math.random() * 100)}%*\n│• Akhlak Baik : *${Math.floor(Math.random() * 100)}%*\n│• Akhlak Buruk : *${Math.floor(Math.random() * 100)}%*\n╰──────❍`
				m.reply(teks)
			}
			break
			case 'cekkhodam': {
				if (!text) return m.reply(`Example : ${prefix + command} nama lu`)
				try {
					const res = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/random/cekkhodam.json');
					const hasil = pickRandom(res);
					m.reply(`Khodam dari *${text}* adalah *${hasil.nama}*\n_${hasil.deskripsi}_`)
				} catch (e) {
					m.reply(pickRandom(['Dokter Indosiar','Sigit Rendang','Ustadz Sinetron','Bocil epep']))
				}
			}
			break
			case 'rate': case 'nilai': {
				m.reply(`Rate Bot : *${Math.floor(Math.random() * 100)}%*`)
			}
			break
			case 'jodohku': {
				if (!m.isGroup) return m.reply(mess.group)
				let member = (store.groupMetadata?.[m.chat]?.participants || m.metadata?.participants || []).map(a => a.id)
				let jodoh = pickRandom(member)
				m.reply(`👫Jodoh mu adalah\n@${m.sender.split('@')[0]} ❤ @${jodoh ? jodoh.split('@')[0] : '0'}`);
			}
			break
			case 'jadian': {
				if (!m.isGroup) return m.reply(mess.group)
				let member = (store.groupMetadata?.[m.chat]?.participants || m.metadata?.participants || []).map(a => a.id)
				let jadian1 = pickRandom(member)
				let jadian2 = pickRandom(member)
				m.reply(`Ciee yang Jadian💖 Jangan lupa Donasi🗿\n@${jadian1.split('@')[0]} ❤ @${jadian2.split('@')[0]}`);
			}
			break
			case 'fitnah': {
				let [teks1, teks2, teks3] = text.split`|`
				if (!teks1 || !teks2 || !teks3) return m.reply(`Example : ${prefix + command} pesan target|pesan mu|nomer/tag target`)
				let ftelo = { key: { fromMe: false, participant: teks3.replace(/[^0-9]/g, '') + '@s.whatsapp.net', ...(m.isGroup ? { remoteJid: m.chat } : { remoteJid: teks3.replace(/[^0-9]/g, '') + '@s.whatsapp.net'})}, message: { conversation: teks1 }}
				himmel.sendMessage(m.chat, { text: teks2 }, { quoted: ftelo });
			}
			break
			case 'coba': {
				let anu = ['Aku Monyet','Aku Kera','Aku Tolol','Aku Kaya','Aku Dewa','Aku Anjing','Aku Dongo','Aku Raja','Aku Sultan','Aku Baik','Aku Hitam','Aku Suki']
				await himmel.sendButtonMsg(m.chat, {
					text: 'Semoga Hoki😹',
					buttons: [{
						buttonId: 'teshoki',
						buttonText: { displayText: '\n' + pickRandom(anu)},
						type: 1
					},{
						buttonId: 'cobacoba',
						buttonText: { displayText: '\n' + pickRandom(anu)},
						type: 1
					}]
				})
			}
			break
			
			// Game Menu
			case 'slot': {
				await gameSlot(himmel, m, db)
			}
			break
			case 'casino': {
				await gameCasinoSolo(himmel, m, prefix, db)
			}
			break
			case 'samgong': case 'kartu': {
				await gameSamgongSolo(himmel, m, db)
			}
			break
			case 'rampok': case 'merampok': {
				await gameMerampok(m, db)
			}
			break
			case 'begal': {
				await gameBegal(himmel, m, db)
			}
			break
			case 'suitpvp': case 'suit': {
				if (Object.values(suit).find(roof => roof.id.startsWith('suit') && [roof.p, roof.p2].includes(m.sender))) return m.reply(`Selesaikan suit mu yang sebelumnya`)
				if (m.mentionedJid[0] === m.sender) return m.reply(`Tidak bisa bermain dengan diri sendiri !`)
				if (!m.mentionedJid[0]) return m.reply(`_Siapa yang ingin kamu tantang?_\nTag orangnya..\n\nContoh : ${prefix}suit @${ownerNumber[0]}`, m.chat, { mentions: [ownerNumber[1] + '@s.whatsapp.net'] })
				if (Object.values(suit).find(roof => roof.id.startsWith('suit') && [roof.p, roof.p2].includes(m.mentionedJid[0]))) return m.reply(`Orang yang kamu tantang sedang bermain suit bersama orang lain :(`)
				let caption = `_*SUIT PvP*_\n\n@${m.sender.split`@`[0]} menantang @${m.mentionedJid[0].split`@`[0]} untuk bermain suit\n\nSilahkan @${m.mentionedJid[0].split`@`[0]} untuk ketik terima/tolak`
				let id = 'suit_' + Date.now();
				suit[id] = {
					chat: caption,
					id: id,
					p: m.sender,
					p2: m.mentionedJid[0],
					status: 'wait',
					poin: 10,
					poin_lose: 10,
					timeout: 3 * 60 * 1000
				}
				m.reply(caption)
				await sleep(3 * 60 * 1000)
				if (suit[id]) {
					m.reply(`_Waktu suit habis_`)
					delete suit[id]
				}
			}
			break
			case 'delsuit': case 'deletesuit': {
				let roomnya = Object.values(suit).find(roof => roof.id.startsWith('suit') && [roof.p, roof.p2].includes(m.sender))
				if (!roomnya) return m.reply(`Kamu sedang tidak berada di room suit !`)
				delete suit[roomnya.id]
				m.reply(`Berhasil delete session room suit !`)
			}
			break
			case 'ttc': case 'ttt': case 'tictactoe': {
				if (Object.values(tictactoe).find(room => room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender))) return m.reply(`Kamu masih didalam game!\nKetik *${prefix}del${command}* Jika Ingin Mengakhiri sesi`);
				let room = Object.values(tictactoe).find(room => room.state === 'WAITING' && (text ? room.name === text : true))
				if (room) {
					m.reply('Partner ditemukan!')
					room.o = m.chat
					room.game.playerO = m.sender
					room.state = 'PLAYING'
					if (!(room.game instanceof TicTacToe)) {
						room.game = Object.assign(new TicTacToe(room.game.playerX, room.game.playerO), room.game)
					}
					let arr = room.game.render().map(v => {
						return {X: '❌',O: '⭕',1: '1️⃣',2: '2️⃣',3: '3️⃣',4: '4️⃣',5: '5️⃣',6: '6️⃣',7: '7️⃣',8: '8️⃣',9: '9️⃣'}[v]
					})
					let str = `Room ID: ${room.id}\n\n${arr.slice(0, 3).join('')}\n${arr.slice(3, 6).join('')}\n${arr.slice(6).join('')}\n\nMenunggu @${room.game.currentTurn.split('@')[0]}\n\nKetik *nyerah* untuk menyerah dan mengakui kekalahan`
					if (room.x !== room.o) await himmel.sendMessage(room.x, { texr: str, mentions: parseMention(str) }, { quoted: m })
					await himmel.sendMessage(room.o, { text: str, mentions: parseMention(str) }, { quoted: m })
				} else {
					room = {
						id: 'tictactoe-' + (+new Date),
						x: m.chat,
						o: '',
						game: new TicTacToe(m.sender, 'o'),
						state: 'WAITING',
					}
					if (text) room.name = text
					himmel.sendMessage(m.chat, { text: 'Menunggu partner' + (text ? ` mengetik command dibawah ini ${prefix}${command} ${text}` : ''), mentions: m.mentionedJid }, { quoted: m })
					tictactoe[room.id] = room
					await sleep(300000)
					if (tictactoe[room.id]) {
						m.reply(`_Waktu ${command} habis_`)
						delete tictactoe[room.id]
					}
				}
			}
			break
			case 'delttc': case 'delttt': {
				let roomnya = Object.values(tictactoe).find(room => room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender))
				if (!roomnya) return m.reply(`Kamu sedang tidak berada di room tictactoe !`)
				delete tictactoe[roomnya.id]
				m.reply(`Berhasil delete session room tictactoe !`)
			}
			break
			case 'tebakbom': {
				if (tebakbom[m.sender]) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				tebakbom[m.sender] = {
					petak: [0, 0, 0, 2, 0, 2, 0, 2, 0, 0].sort(() => Math.random() - 0.5),
					board: ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'],
					bomb: 3,
					lolos: 7,
					pick: 0,
					nyawa: ['❤️', '❤️', '❤️'],
				}
				await m.reply(`*TEBAK BOM*\n\n${tebakbom[m.sender].board.join("")}\n\nPilih lah nomor tersebut! dan jangan sampai terkena Bom!\nBomb : ${tebakbom[m.sender].bomb}\nNyawa : ${tebakbom[m.sender].nyawa.join("")}`);
				await sleep(120000)
				if (tebakbom[m.sender]) {
					m.reply(`_Waktu ${command} habis_`)
					delete tebakbom[m.sender];
				}
			}
			break
			case 'tekateki': {
				if (iGame(tekateki, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/games/tekateki.json');
				const hasil = pickRandom(soal);
				let { key } = await m.reply(`🎮 Teka Teki Berikut :\n\n${hasil.soal}\n\nWaktu : 60s\nHadiah *+3499*`)
				tekateki[m.chat + key.id] = {
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tekateki, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tekateki[m.chat + key.id].jawaban)
					delete tekateki[m.chat + key.id]
				}
			}
			break
			case 'tebaklirik': {
				if (iGame(tebaklirik, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/games/tebaklirik.json');
				const hasil = pickRandom(soal);
				let { key } = await m.reply(`🎮 Tebak Lirik Berikut :\n\n${hasil.soal}\n\nWaktu : 90s\nHadiah *+4299*`)
				tebaklirik[m.chat + key.id] = {
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(90000)
				if (rdGame(tebaklirik, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebaklirik[m.chat + key.id].jawaban)
					delete tebaklirik[m.chat + key.id]
				}
			}
			break
			case 'tebakkata': {
				if (iGame(tebakkata, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/games/tebakkata.json');
				const hasil = pickRandom(soal);
				let { key } = await m.reply(`🎮 Tebak Kata Berikut :\n\n${hasil.soal}\n\nWaktu : 60s\nHadiah *+3499*`)
				tebakkata[m.chat + key.id] = {
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebakkata, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebakkata[m.chat + key.id].jawaban)
					delete tebakkata[m.chat + key.id]
				}
			}
			break
			case 'family100': {
				if (family100.hasOwnProperty(m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/games/family100.json');
				const hasil = pickRandom(soal);
				let { key } = await m.reply(`🎮 Tebak Kata Berikut :\n\n${hasil.soal}\n\nWaktu : 5m\nHadiah *+3499*`)
				family100[m.chat] = {
					soal: hasil.soal,
					jawaban: hasil.jawaban,
					terjawab: Array.from(hasil.jawaban, () => false),
					id: key.id
				}
				await sleep(300000)
				if (family100.hasOwnProperty(m.chat)) {
					m.reply('Waktu Habis\nJawaban:\n- ' + family100[m.chat].jawaban.join('\n- '))
					delete family100[m.chat]
				}
			}
			break
			case 'susunkata': {
				if (iGame(susunkata, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/games/susunkata.json');
				const hasil = pickRandom(soal);
				let { key } = await m.reply(`🎮 Susun Kata Berikut :\n\n${hasil.soal}\nTipe : ${hasil.tipe}\n\nWaktu : 60s\nHadiah *+2989*`)
				susunkata[m.chat + key.id] = {
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(susunkata, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + susunkata[m.chat + key.id].jawaban)
					delete susunkata[m.chat + key.id]
				}
			}
			break
			case 'tebakkimia': {
				if (iGame(tebakkimia, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/games/tebakkimia.json');
				const hasil = pickRandom(soal);
				let { key } = await m.reply(`🎮 Tebak Kimia Berikut :\n\n${hasil.unsur}\n\nWaktu : 60s\nHadiah *+3499*`)
				tebakkimia[m.chat + key.id] = {
					jawaban: hasil.lambang.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebakkimia, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebakkimia[m.chat + key.id].jawaban)
					delete tebakkimia[m.chat + key.id]
				}
			}
			break
			case 'caklontong': {
				if (iGame(caklontong, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/games/caklontong.json');
				const hasil = pickRandom(soal);
				let { key } = await m.reply(`🎮 Jawab Pertanyaan Berikut :\n\n${hasil.soal}\n\nWaktu : 60s\nHadiah *+9999*`)
				caklontong[m.chat + key.id] = {
					...hasil,
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(caklontong, m.chat, key.id)) {
					m.reply(`Waktu Habis\nJawaban: ${caklontong[m.chat + key.id].jawaban}\n"${caklontong[m.chat + key.id].deskripsi}"`)
					delete caklontong[m.chat + key.id]
				}
			}
			break
			case 'tebaknegara': {
				if (iGame(tebaknegara, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/games/tebaknegara.json');
				const hasil = pickRandom(soal);
				let { key } = await m.reply(`🎮 Tebak Negara Dari Tempat Berikut :\n\n*Tempat : ${hasil.tempat}*\n\nWaktu : 60s\nHadiah *+3499*`)
				tebaknegara[m.chat + key.id] = {
					jawaban: hasil.negara.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebaknegara, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebaknegara[m.chat + key.id].jawaban)
					delete tebaknegara[m.chat + key.id]
				}
			}
			break
			case 'tebakgambar': {
				if (iGame(tebakgambar, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/games/tebakgambar.json');
				const hasil = pickRandom(soal);
				let { key } = await himmel.sendFileUrl(m.chat, hasil.img, `🎮 Tebak Gambar Berikut :\n\n${hasil.deskripsi}\n\nWaktu : 60s\nHadiah *+3499*`, m)
				tebakgambar[m.chat + key.id] = {
					jawaban: hasil.jawaban.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebakgambar, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebakgambar[m.chat + key.id].jawaban)
					delete tebakgambar[m.chat + key.id]
				}
			}
			break
			case 'tebakbendera': {
				if (iGame(tebakbendera, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/games/tebakbendera.json');
				const hasil = pickRandom(soal);
				let { key } = await m.reply(`🎮 Tebak Bendera Berikut :\n\n*Bendera : ${hasil.bendera}*\n\nWaktu : 60s\nHadiah *+3499*`)
				tebakbendera[m.chat + key.id] = {
					jawaban: hasil.negara.toLowerCase(),
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebakbendera, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebakbendera[m.chat + key.id].jawaban)
					delete tebakbendera[m.chat + key.id]
				}
			}
			break
			case 'tebakangka': case 'butawarna': case 'colorblind': {
				if (iGame(tebakangka, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				const soal = await fetchJson('https://raw.githubusercontent.com/Himmel/database/refs/heads/master/random/color_blind.json');
				const hasil = pickRandom(soal);
				let { key } = await m.reply({
					text: `Pilih Jawaban Yang Benar!\nPilihan: ${[hasil.number, ...hasil.similar].sort(() => Math.random() - 0.5).join(', ')}`,
					contextInfo: {
						externalAdReply: {
							renderLargerThumbnail: true,
							thumbnailUrl: hasil.color_blind[0],
							body: `Level : ${hasil.lv}`,
							previewType: 0,
							mediaType: 1,
						}
					}
				});
				tebakangka[m.chat + key.id] = {
					jawaban: hasil.number,
					id: key.id
				}
				await sleep(60000)
				if (rdGame(tebakangka, m.chat, key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + tebakangka[m.chat + key.id].jawaban)
					delete tebakangka[m.chat + key.id]
				}
			}
			break
			case 'kuismath': case 'math': {
				const { genMath, modes } = require('./lib/math');
				const inputMode = ['noob', 'easy', 'medium', 'hard','extreme','impossible','impossible2'];
				if (iGame(kuismath, m.chat)) return m.reply('Masih Ada Sesi Yang Belum Diselesaikan!')
				if (!text) return m.reply(`Mode: ${Object.keys(modes).join(' | ')}\nContoh penggunaan: ${prefix}math medium`)
				if (!inputMode.includes(text.toLowerCase())) return m.reply('Mode tidak ditemukan!')
				let result = await genMath(text.toLowerCase())
				let { key } = await m.reply(`*Berapa hasil dari: ${result.soal.toLowerCase()}*?\n\nWaktu : ${(result.waktu / 1000).toFixed(2)} detik`)
				kuismath[m.chat + key.id] = {
					jawaban: result.jawaban,
					mode: text.toLowerCase(),
					id: key.id
				}
				await sleep(kuismath, result.waktu)
				if (rdGame(m.chat + key.id)) {
					m.reply('Waktu Habis\nJawaban: ' + kuismath[m.chat + key.id].jawaban)
					delete kuismath[m.chat + key.id]
				}
			}
			break
			case 'ulartangga': case 'snakeladder': case 'ut': {
				if (!m.isGroup) return m.reply(mess.group)
				if (ulartangga[m.chat] && !(ulartangga[m.chat] instanceof SnakeLadder)) {
					ulartangga[m.chat] = Object.assign(new SnakeLadder(ulartangga[m.chat]), ulartangga[m.chat]);
				}
				switch(args[0]) {
					case 'create': case 'join':
					if (ulartangga[m.chat]) {
						if (Object.keys(ulartangga[m.chat].players).length > 8) return m.reply(`Jumlah Pemain Sudah Maksimal\nSilahkan Memulai Permainan\n${prefix + command} start`);
						if (ulartangga[m.chat].players.some(a => a.id == m.sender)) return m.reply('Kamu Sudah Bergabung!')
						ulartangga[m.chat].players.push({ id: m.sender, move: 0 });
						m.reply('Sukses Join Sesi Game')
					} else {
						ulartangga[m.chat] = new SnakeLadder({ id: m.chat, host: m.sender });
						ulartangga[m.chat].players.push({ id: m.sender, move: 0 });
						ulartangga[m.chat].time = Date.now();
						m.reply('Sukses Membuat Sesi Game')
					}
					break
					case 'start':
					if (!ulartangga[m.chat]) return m.reply('Tidak Ada Sesi Yang Sedang Berlangsung!')
					if (ulartangga[m.chat].players.length < 2) return m.reply('Jumlah Pemain Kurang!\nMinimal 2 Pemain!')
					if (ulartangga[m.chat].start) return m.reply('Sesi Sudah dimulai Sejak Awal!')
					if (ulartangga[m.chat].host !== m.sender) return m.reply(`Hanya Pembuat Room @${ulartangga[m.chat].host.split('@')[0]} yang bisa Memulai Sessi!`)
					let { key } = await m.reply({ image: { url: ulartangga[m.chat].map.url }, caption: `🐍🪜GAME ULAR TANGGA\n\n${ulartangga[m.chat].players.map((p, i) => `- @${p.id.split('@')[0]} (Pion ${['Merah', 'Biru Muda', 'Kuning', 'Hijau', 'Ungu', 'Jingga', 'Biru Tua', 'Putih'][i]})`).join('\n')}\n\nGiliran: @${m.sender.split('@')[0]}\n\nReply Pesan Ini untuk lanjut bermain!\nExample: roll/kocok`, mentions: ulartangga[m.chat].players.map(p => p.id)});
					ulartangga[m.chat].id = key.id
					ulartangga[m.chat].start = true
					break
					case 'leave':
					if (!ulartangga[m.chat]) return m.reply('Tidak Ada Sesi Yang Sedang Berlangsung!')
					if (!ulartangga[m.chat].players.some(a => a.id == m.sender)) return m.reply('Kamu Bukan Pemain!')
					const player = ulartangga[m.chat].players.findIndex(a => a.id == m.sender)
					if (ulartangga[m.chat].start) return m.reply('Game Sudah dimulai!\nTidak Bisa Keluar Sekarang')
					if (ulartangga[m.chat].players.length < 1 || ulartangga[m.chat].host === m.sender) {
						m.reply(ulartangga[m.chat].host === m.sender ? 'Host Meninggalkan Permainan\nPermainan dihentikan!' : 'Pemain Kurang Dari 1, Permainan dihentikan!');
						delete ulartangga[m.chat];
						break;
					}
					ulartangga[m.chat].players.splice(player, 1);
					m.reply('Sukses Meninggalkan Permainan');
					break
					case 'end':
					if (!ulartangga[m.chat]) return m.reply('Tidak Ada Sesi Yang Sedang Berlangsung!')
					if (ulartangga[m.chat]?.host !== m.sender) return m.reply(`Hanya Pembuat Room @${ulartangga[m.chat].host.split('@')[0]} yang bisa Menghapus Sessi!`)
					delete ulartangga[m.chat]
					m.reply('Berhasil Menghapus Sesi Game')
					break
					default:
					m.reply(`🐍🪜GAME ULARTANGGA\nCommand: ${prefix + command} <command>\n- create\n- join\n- start\n- leave\n- end`)
				}
			}
			break
			case 'blackjack': case 'bj': {
				let session = null;
				for (let id in blackjack) {
					if (blackjack[id].players.find(p => p.id === m.sender)) {
						session = blackjack[id];
						break;
					}
				}
				if (session && !(session instanceof Blackjack)) {
					session = Object.assign(new Blackjack(session), session)
				}
				if (blackjack[m.chat] && !(blackjack[m.chat] instanceof Blackjack)) {
					blackjack[m.chat] = Object.assign(new Blackjack(blackjack[m.chat]), blackjack[m.chat])
				}
				switch(args[0]) {
					case 'create': case 'join':
					if (!m.isGroup) return m.reply(mess.group)
					if (blackjack[m.chat] || session) {
						if (blackjack[m.chat]?.players?.some(a => a.id === m.sender)) return m.reply('Kamu Sudah Bergabung!')
						if (session) return m.reply('Kamu sudah bergabung di sesi Grup lain! Keluar dulu sebelum bergabung di sesi baru.');
						if (blackjack[m.chat].players.length > 10) return m.reply(`Jumlah Pemain Sudah Maksimal\nSilahkan Memulai Permainan\n${prefix + command} start`);
						blackjack[m.chat].players.push({ id: m.sender, cards: [] });
						m.reply('Sukses Join Game Blackjack')
					} else {
						blackjack[m.chat] = new Blackjack({ id: m.chat, host: m.sender });
						blackjack[m.chat].players.push({ id: m.sender, cards: [] });
						m.reply('Sukses Create Game Blackjack')
					}
					break
					case 'start':
					if (!m.isGroup) return m.reply(mess.group)
					if (!blackjack[m.chat]) return m.reply('Tidak Ada Sesi Game Blackjack yang Sedang Berjalan!')
					if (blackjack[m.chat]?.host !== m.sender) return m.reply(`Hanya Pembuat Room @${blackjack[m.chat].host.split('@')[0]} yang bisa Memulai Sessi!`)
					if (blackjack[m.chat].players.length < 2) return m.reply('Minimal 2 Pemain Untuk Memulai Permainan!');
					if (blackjack[m.chat].started) return m.reply('Game Sudah Dimulai Sejak Awal!')
					blackjack[m.chat].distributeCards();
					m.reply(`🃏GAME BLACKJACK♦️\nStart Card: ${blackjack[m.chat].startCard.rank + blackjack[m.chat].startCard.suit}\nDeck Count: ${blackjack[m.chat].deck.length}\n${blackjack[m.chat].players.map(a => `- @${a.id.split('@')[0]} : (${a.cards.length} kartu)`).join('\n')}\n\nCek Private Chat\nwa.me/${botNumber.split('@')[0]}`);
					for (let p of blackjack[m.chat].players) {
						const startCard = blackjack[m.chat].startCard;
						let buttons = p.cards.map(a => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${a.rank}${a.suit}`, id: `.${command} play ${a.rank}${a.suit}` })}));
						if (!blackjack[m.chat].hasMatching(p.id)) buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: 'Minum', id: `.${command} minum` }) });
						await himmel.sendListMsg(p.id, { text: `Start Card: ${startCard.rank + startCard.suit}`, footer: `${p.cards.map(c => c.rank + c.suit).join(', ')}`, buttons }, { quoted: m });
					}
					break
					case 'hit': case 'minum': {
						if (!session) return m.reply('Tidak Ada Sesi Game Blackjack yang Sedang Berjalan!')
						if (!session.started) return m.reply('Game Belum Di Mulai!')
						if (session.players.length < 2) return m.reply('Minimal 2 Pemain Untuk Memulai Permainan!');
						if (!session.players?.some(a => a.id === m.sender)) return m.reply('Kamu belum bergabung!');
						if (!args[0]) return m.reply(`Gunakan format:\n${prefix + command} play <kartu>\nContoh: ${prefix + command} hit`);
						const player = session.players.find(p => p.id === m.sender);
						const hitIndex = player.cards.findIndex(c => (c.rank + c.suit) === (session.startCard.rank + session.startCard.suit));
						if (session.submitCard.some(s => s.id === m.sender) || session.skip.includes(m.sender)) {
							return m.reply('Kamu sudah bermain di ronde ini!');
						}
						if (!session.hasMatching(m.sender)) {
							if (session.deck.length) {
								const newCard = session.deck.shift();
								player.cards.push(newCard);
								await sleep(1000);
								let buttons = player.cards.map(a => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${a.rank}${a.suit}`, id: `.${command} play ${a.rank}${a.suit}` })}));
								if (!session.hasMatching(player.id)) buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: 'Minum', id: `.${command} minum` }) });
								await himmel.sendListMsg(player.id, { text: `Start Card: ${session.startCard.rank + session.startCard.suit}`, footer: `${player.cards.map(c => c.rank + c.suit).join(', ')}`, buttons }, { quoted: m });
							} else {
								let reuse = session.reuseSubmitCardsForDrinking()
								await m.reply(reuse.msg)
								if (!session.skip.find(a => a.id === player.id)) session.skip.push({ id: player.id });
								await m.reply('Deck sudah habis, kamu tidak bisa mengambil kartu. Dilewati.');
								await himmel.sendText(session.id, `@${m.sender.split('@')[0]} dilewati karena deck habis.`, m);
								if ((session.submitCard.length + session.skip.length) === session.players.length) {
									const result = session.resolveRound();
									if (result) {
										await himmel.sendText(session.id, result, m);
										if (session.players.length === 1) {
											await himmel.sendText(session.id, `Pemain Tersisa 1 (@${session.players[0].id.split('@')[0]}), sesi Blackjack selesai.`, m);
											delete blackjack[session.id];
											return;
										}
										const leaderCards = session.players.find(a => a.id === session.leader);
										let buttons = leaderCards.cards.map(c => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${c.rank}${c.suit}`, id: `.${command} play ${c.rank}${c.suit}` })}));
										await himmel.sendListMsg(session.leader, { text: 'Pilih kartu untuk memulai ronde baru', footer: leaderCards.cards.map(c => c.rank + c.suit).join(', '), buttons }, { quoted: m });
									}
								}
							}
						} else m.reply(`Kamu masih punya kartu dengan suit ${session.startCard.suit}, mainkan dulu sebelum minum!`);
						if ((session.submitCard.length + session.skip.length) === session.players.length) {
							const result = session.resolveRound();
							if (result) {
								await himmel.sendText(session.id, result, m);
								if (session.players.length === 1) {
									await himmel.sendText(session.id, `Pemain Tersisa 1 (@${session.players[0].id.split('@')[0]}), sesi Blackjack selesai.`, m);
									delete blackjack[session.id];
									return;
								}
								const leaderCards = session.players.find(a => a.id === session.leader);
								let buttons = leaderCards.cards.map(c => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${c.rank}${c.suit}`, id: `.${command} play ${c.rank}${c.suit}` })}));
								await himmel.sendListMsg(session.leader, { text: 'Pilih kartu untuk memulai ronde baru', footer: leaderCards.cards.map(c => c.rank + c.suit).join(', '), buttons }, { quoted: m });
							}
						}
					}
					break
					case 'play': {
						if (!session) return m.reply('Tidak Ada Sesi Game Blackjack yang Sedang Berjalan!')
						if (!session.started) return m.reply('Game Belum Di Mulai!')
						if (session.players.length < 2) return m.reply('Minimal 2 Pemain Untuk Memulai Permainan!');
						if (!session.players?.some(a => a.id === m.sender)) return m.reply('Kamu belum bergabung!');
						if (!args[1]) return m.reply(`Gunakan format:\n${prefix + command} play <kartu>\nContoh: ${prefix + command} play 3♥️`);
						const player = session.players.find(p => p.id === m.sender);
						const idx = player.cards.findIndex(c => normalize(c.rank + c.suit) === normalize(args[1]));
						if (idx === -1) return m.reply('Kartu tidak valid!');
						if (session.submitCard.some(s => s.id === m.sender) || session.skip.includes(m.sender)) return m.reply('Kamu sudah bermain di ronde ini!');
						const card = player.cards[idx];
						if (Object.keys(session.startCard).length) {
							if (card.suit !== session.startCard.suit) return m.reply(`Kartu tidak sesuai! Harus suit ${session.startCard.suit}`);
						} else if (m.sender !== session.leader) return m.reply('Hanya pemimpin ronde yang boleh memulai!');
						player.cards.splice(idx, 1);
						session.secondDeck.push(card);
						session.submitCard.push({ id: m.sender, card: card });
						await sleep(1000);
						if (player.cards.length === 0) {
							session.winner.push({ id: player.id });
							session.leader = '';
							session.submitCard = [];
							session.players = session.players.filter(p => p.id !== player.id);
							await himmel.sendText(session.id, `@${m.sender.split('@')[0]} memenangkan permainan!\nSisa Kartu: 0`, m);
							if (session.players.length === 1) {
								await himmel.sendText(session.id, `Pemain Tersisa 1 (@${session.players[0].id.split('@')[0]}), sesi Blackjack selesai.`, m);
								delete blackjack[session.id];
								return;
							}
						}
						if (Object.keys(session.startCard).length === 0) {
							session.startCard = card;
							await himmel.sendText(session.id, `@${m.sender.split('@')[0]} memulai putaran dengan ${card.rank}${card.suit}`, m);
							for (let s of session.players) {
								if (s.id === session.leader) continue;
								const startCard = session.startCard;
								let buttons = s.cards.map(a => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${a.rank}${a.suit}`, id: `.${command} play ${a.rank}${a.suit}` })}));
								if (!session.hasMatching(s.id)) buttons.push({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: 'Minum', id: `.${command} minum` }) });
								await himmel.sendListMsg(s.id, { text: `Start Card: ${startCard.rank + startCard.suit}`, footer: `${s.cards.map(c => c.rank + c.suit).join(', ')}`, buttons }, { quoted: m });
							}
							return;
						}
						if ((session.submitCard.length + session.skip.length) === session.players.length) {
							const result = session.resolveRound();
							if (result) {
								await himmel.sendText(session.id, result, m);
								if (session.players.length === 1) {
									await himmel.sendText(session.id, `Pemain Tersisa 1 (@${session.players[0].id.split('@')[0]}), sesi Blackjack selesai.`, m);
									delete blackjack[session.id];
									return;
								}
								const leaderCards = session.players.find(a => a.id === session.leader);
								let buttons = leaderCards.cards.map(c => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: `${c.rank}${c.suit}`, id: `.${command} play ${c.rank}${c.suit}` })}));
								await himmel.sendListMsg(session.leader, { text: 'Pilih kartu untuk memulai ronde baru', footer: leaderCards.cards.map(c => c.rank + c.suit).join(', '), buttons }, { quoted: m });
							}
						}
						await m.reply(`Kamu memainkan ${card.rank}${card.suit}`);
						await himmel.sendText(session.id, `@${m.sender.split('@')[0]} memainkan ${card.rank}${card.suit}`, m);
					}
					break
					case 'info':
					if (!session) return m.reply('Tidak Ada Sesi Game Blackjack yang Sedang Berjalan!')
					if (!session.players?.some(a => a.id === m.sender)) return m.reply('Kamu belum bergabung!');
					const players = session.players.map((p, i) => `${i + 1}. @${p.id.split('@')[0]} ${p.id === session.host ? '(HOST) ' : p.id === session.leader ? '(Leader)' : ''}`).join('\n');
					if (m.isGroup) {
						m.reply(`🃏INFO GAME BLACKJACK ♦️\n*Jumlah Pemain:* ${session.players.length}\n*Host:* @${session.host.split('@')[0]}\n*Status:* ${session.started ? 'Dimulai' : 'Belum Mulai'}${Object.keys(session.startCard).length > 1 ? `\n*Start Card:* ${session.startCard.rank + session.startCard.suit}` : ''}\n*Sisa Kartu Deck:* ${session.deck.length}\n\n*Daftar Pemain:*\n${players}${session.secondDeck.length ? `\n\n*Riwayat Kartu:* ${session.secondDeck.map(c => `${c.rank}${c.suit}`).join(', ')}` : ''}`)
					} else {
						const player = session.players.find(p => p.id === m.sender);
						const cards = player.cards?.map(c => `${c.rank}${c.suit}`).join(', ') || 'Belum ada kartu';
						m.reply(`🃏INFO GAME BLACKJACK ♦️\n*Jumlah Pemain:* ${session.players.length}\n*Host:* @${session.host.split('@')[0]}\n*Status:* ${session.started ? 'Dimulai' : 'Belum Mulai'}${Object.keys(session.startCard).length > 1 ? `\n*Start Card:* ${session.startCard.rank + session.startCard.suit}` : ''}\n*Sisa Kartu Deck:* ${session.deck.length}\n\n*Daftar Pemain:*\n${players}\n\n*Kartu Kamu:*\n${cards}${session.secondDeck.length ? `\n\n*Riwayat Kartu:* ${session.secondDeck.map(c => `${c.rank}${c.suit}`).join(', ')}` : ''}`)
					}
					break
					case 'end':
					if (!m.isGroup) return m.reply(mess.group)
					if (!blackjack[m.chat]) return m.reply('Tidak Ada Sesi Game Blackjack yang Sedang Berjalan!')
					if (blackjack[m.chat]?.host !== m.sender) return m.reply(`Hanya Pembuat Room @${blackjack[m.chat].host.split('@')[0]} yang bisa Menghapus Sessi!`)
					delete blackjack[m.chat]
					m.reply('Berhasil Menghapus Sesi Game Blackjack')
					break
					default:
					m.reply(`🃏GAME BLACKJACK♦️\nCommand: ${prefix + command} <command>\n- create\n- join\n- start\n- info\n- hit\n- deck\n- end`)
				}
			}
			break
			// Menu
			case 'menu': case 'allmenu': {
				if (args[0] == 'set') {
					if (['1','2','3'].includes(args[1])) {
						set.template = parseInt(Number(args[1]))
						m.reply('Sukses Mengubah Template Menu')
					} else m.reply(`Silahkan Pilih Templat:\n- 1 (Button Menu)\n- 2 (List Menu)\n- 3 (Document Menu)`)
				} else await templateMenu(himmel, set.template, m, prefix, setv, db, { botNumber, author, packname, isVip, isPremium })
			}
			break
			case 'botmenu': {
				await himmel.sendListMsg(m.chat, {
					title: '🤖 Bot Menu',
					text: 'Berikut adalah daftar perintah yang tersedia untuk kategori Bot.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Kategori Bot',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}profile`, description: 'Melihat profil dan status Anda.', id: `${prefix}profile` },
									{ title: `${prefix}claim`, description: 'Mengambil hadiah harian Anda.', id: `${prefix}claim` },
									{ title: `${prefix}buy`, description: 'Membeli item dari toko bot.', id: `${prefix}buy` },
									{ title: `${prefix}transfer`, description: 'Transfer uang ke pengguna lain.', id: `${prefix}transfer` },
									{ title: `${prefix}leaderboard`, description: 'Melihat papan peringkat uang.', id: `${prefix}leaderboard` },
									{ title: `${prefix}request`, description: 'Mengirim permintaan ke Owner.', id: `${prefix}request` },
									{ title: `${prefix}runtime`, description: 'Melihat waktu aktif bot.', id: `${prefix}runtime` },
									{ title: `${prefix}ping`, description: 'Mengecek kecepatan respon bot.', id: `${prefix}ping` },
									{ title: `${prefix}owner`, description: 'Menampilkan kontak Owner bot.', id: `${prefix}owner` },
									{ title: `${prefix}sc`, description: 'Menampilkan source code bot.', id: `${prefix}sc` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break
			case 'groupmenu': {
				await himmel.sendListMsg(m.chat, {
					title: '👥 Group Menu',
					text: 'Berikut adalah daftar perintah khusus untuk administrasi Grup.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Kategori Grup',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}add`, description: 'Menambahkan anggota ke grup.', id: `${prefix}add` },
									{ title: `${prefix}kick`, description: 'Mengeluarkan anggota dari grup.', id: `${prefix}kick` },
									{ title: `${prefix}promote`, description: 'Menjadikan anggota sebagai admin.', id: `${prefix}promote` },
									{ title: `${prefix}demote`, description: 'Menurunkan admin menjadi anggota.', id: `${prefix}demote` },
									{ title: `${prefix}linkgrup`, description: 'Mendapatkan link undangan grup.', id: `${prefix}linkgrup` },
									{ title: `${prefix}revoke`, description: 'Mereset link undangan grup.', id: `${prefix}revoke` },
									{ title: `${prefix}tagall`, description: 'Menandai semua anggota grup.', id: `${prefix}tagall` },
									{ title: `${prefix}hidetag`, description: 'Mengirim pesan tanpa notifikasi tag.', id: `${prefix}hidetag` },
									{ title: `${prefix}listonline`, description: 'Melihat anggota yang sedang online.', id: `${prefix}listonline` },
									{ title: `${prefix}group`, description: 'Membuka pengaturan grup.', id: `${prefix}group` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break
			case 'searchmenu': {
				await himmel.sendListMsg(m.chat, {
					title: '🔍 Search Menu',
					text: 'Gunakan perintah di bawah ini untuk mencari informasi dari internet.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Kategori Pencarian',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}google`, description: 'Pencarian Google.', id: `${prefix}google ` },
									{ title: `${prefix}gimage`, description: 'Pencarian gambar.', id: `${prefix}gimage ` },
									{ title: `${prefix}ytsearch`, description: 'Pencarian video YouTube.', id: `${prefix}ytsearch ` },
									{ title: `${prefix}pinterest`, description: 'Pencarian gambar di Pinterest.', id: `${prefix}pinterest ` },
									{ title: `${prefix}wallpaper`, description: 'Mencari wallpaper.', id: `${prefix}wallpaper ` },
									{ title: `${prefix}cuaca`, description: 'Cek prakiraan cuaca suatu kota.', id: `${prefix}cuaca ` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break
			case 'downloadmenu': {
				await himmel.sendListMsg(m.chat, {
					title: '📥 Download Menu',
					text: 'Gunakan perintah di bawah ini untuk mengunduh berbagai media.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Kategori Download',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}ytmp3`, description: 'Download audio dari YouTube.', id: `${prefix}ytmp3 ` },
									{ title: `${prefix}ytmp4`, description: 'Download video dari YouTube.', id: `${prefix}ytmp4 ` },
									{ title: `${prefix}tiktok`, description: 'Download video TikTok tanpa watermark.', id: `${prefix}tiktok ` },
									{ title: `${prefix}tiktokmp3`, description: 'Download audio dari video TikTok.', id: `${prefix}tiktokmp3 ` },
									{ title: `${prefix}instagram`, description: 'Download media dari Instagram.', id: `${prefix}instagram ` },
									{ title: `${prefix}facebook`, description: 'Download video dari Facebook.', id: `${prefix}facebook ` },
									{ title: `${prefix}mediafire`, description: 'Download file dari MediaFire.', id: `${prefix}mediafire ` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break
			case 'quotesmenu': {
				await himmel.sendListMsg(m.chat, {
					title: '📜 Quotes Menu',
					text: 'Dapatkan berbagai kutipan inspiratif dan menghibur.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Kategori Quotes',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}quotes`, description: 'Kutipan acak.', id: `${prefix}quotes` },
									{ title: `${prefix}motivasi`, description: 'Kata-kata motivasi.', id: `${prefix}motivasi` },
									{ title: `${prefix}bijak`, description: 'Kata-kata bijak.', id: `${prefix}bijak` },
									{ title: `${prefix}bucin`, description: 'Kutipan untuk bucin.', id: `${prefix}bucin` },
									{ title: `${prefix}renungan`, description: 'Gambar renungan Islami.', id: `${prefix}renungan` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break
			case 'toolsmenu': {
				await himmel.sendListMsg(m.chat, {
					title: '🛠️ Tools Menu',
					text: 'Berbagai alat bantu yang bisa Anda gunakan.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Kategori Tools',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}sticker`, description: 'Ubah gambar/video menjadi stiker.', id: `${prefix}sticker` },
									{ title: `${prefix}toimage`, description: 'Ubah stiker menjadi gambar.', id: `${prefix}toimage` },
									{ title: `${prefix}hd`, description: 'Meningkatkan kualitas gambar.', id: `${prefix}hd` },
									{ title: `${prefix}tts`, description: 'Mengubah teks menjadi suara.', id: `${prefix}tts ` },
									{ title: `${prefix}translate`, description: 'Menerjemahkan teks ke bahasa lain.', id: `${prefix}translate ` },
									{ title: `${prefix}toqr`, description: 'Membuat kode QR dari teks.', id: `${prefix}toqr ` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break
			case 'aimenu': {
				await himmel.sendListMsg(m.chat, {
					title: '🧠 AI Menu',
					text: 'Berinteraksi dengan fitur berbasis Kecerdasan Buatan.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Kategori AI',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}ai`, description: 'Bertanya apa saja kepada AI.', id: `${prefix}ai ` },
									{ title: `${prefix}simi`, description: 'Mengobrol dengan SimiSimi.', id: `${prefix}simi ` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break
			case 'stalkermenu': {
				await himmel.sendListMsg(m.chat, {
					title: '🕵️ Stalker Menu',
					text: 'Lihat informasi profil publik dari berbagai sosial media.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Kategori Stalker',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}igstalk`, description: 'Stalking profil Instagram.', id: `${prefix}igstalk ` },
									{ title: `${prefix}tiktokstalk`, description: 'Stalking profil TikTok.', id: `${prefix}tiktokstalk ` },
									{ title: `${prefix}ghstalk`, description: 'Stalking profil GitHub.', id: `${prefix}ghstalk ` },
									{ title: `${prefix}wastalk`, description: 'Stalking profil WhatsApp.', id: `${prefix}wastalk ` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break
			case 'randommenu': {
				m.reply(`
╭──❍「 🎲 *RANDOM MENU* 」❍
│${setv} ${prefix}coffe
╰──────❍`)
			}
			break
			case 'animemenu': {
				m.reply(`
╭──❍「 🌸 *ANIME MENU* 」❍
│${setv} ${prefix}waifu
│${setv} ${prefix}neko
╰──────❍`)
			}
			break
			case 'gamemenu': {
				await himmel.sendListMsg(m.chat, {
					title: '🎮 Game Menu',
					text: 'Ayo bermain! Pilih game yang ingin Anda mainkan.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Kategori Game',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}tictactoe`, description: 'Bermain Tic Tac Toe dengan teman.', id: `${prefix}tictactoe` },
									{ title: `${prefix}suit`, description: 'Bermain suit melawan teman.', id: `${prefix}suit` },
									{ title: `${prefix}tekateki`, description: 'Game tebak-tebakan seru.', id: `${prefix}tekateki` },
									{ title: `${prefix}susunkata`, description: 'Game menyusun kata.', id: `${prefix}susunkata` },
									{ title: `${prefix}tebakgambar`, description: 'Game menebak gambar.', id: `${prefix}tebakgambar` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break
			case 'funmenu': {
				await himmel.sendListMsg(m.chat, {
					title: '😂 Fun Menu',
					text: 'Mari bersenang-senang dengan perintah-perintah hiburan ini.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Kategori Hiburan',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}kerangajaib`, description: 'Tanyakan sesuatu pada kerang ajaib.', id: `${prefix}kerangajaib ` },
									{ title: `${prefix}bisakah`, description: 'Tanya kemungkinan.', id: `${prefix}bisakah ` },
									{ title: `${prefix}apakah`, description: 'Tanya ya atau tidak.', id: `${prefix}apakah ` },
									{ title: `${prefix}cekkhodam`, description: 'Cek khodam pendamping Anda.', id: `${prefix}cekkhodam ` },
									{ title: `${prefix}jodohku`, description: 'Cari tahu siapa jodohmu di grup ini.', id: `${prefix}jodohku` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break
			case 'ownermenu': {
				if (!isCreator) return m.reply(mess.owner)
				await himmel.sendListMsg(m.chat, {
					title: '👑 Owner Menu',
					text: 'Perintah-perintah ini hanya dapat diakses oleh Owner Bot.',
					footer: `🗓️ ${hari}, ${tanggal}`,
					buttons: [{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'Perintah Khusus Owner',
							sections: [{
								title: 'DAFTAR PERINTAH',
								rows: [
									{ title: `${prefix}bot public`, description: 'Ubah mode bot menjadi publik.', id: `${prefix}bot public` },
									{ title: `${prefix}bot self`, description: 'Ubah mode bot menjadi pribadi.', id: `${prefix}bot self` },
									{ title: `${prefix}join`, description: 'Memasukkan bot ke dalam grup.', id: `${prefix}join ` },
									{ title: `${prefix}leave`, description: 'Mengeluarkan bot dari grup.', id: `${prefix}leave` },
									{ title: `${prefix}backup`, description: 'Backup data bot.', id: `${prefix}backup database` },
									{ title: `${prefix}shutdown`, description: 'Mematikan proses bot.', id: `${prefix}shutdown` }
								]
							}, {
								title: 'NAVIGASI',
								rows: [{ title: '⬅️ Kembali ke Menu Utama', description: 'Kembali ke daftar kategori menu.', id: `${prefix}menu` }]
							}]
						})
					}],
					mentions: [m.sender]
				}, { quoted: m });
			}
			break

			default:
			if (budy.startsWith('>')) {
				if (!isCreator) return
				try {
					let evaled = await eval(budy.slice(2))
					if (typeof evaled !== 'string') evaled = require('util').inspect(evaled)
					await m.reply(evaled)
				} catch (err) {
					await m.reply(String(err))
				}
			}
			if (budy.startsWith('<')) {
				if (!isCreator) return
				try {
					let evaled = await eval(`(async () => { ${budy.slice(2)} })()`)
					if (typeof evaled !== 'string') evaled = require('util').inspect(evaled)
					await m.reply(evaled)
				} catch (err) {
					await m.reply(String(err))
				}
			}
			if (budy.startsWith('$')) {
				if (!isCreator) return
				if (!text) return
				exec(budy.slice(2), (err, stdout) => {
					if (err) return m.reply(`${err}`)
					if (stdout) return m.reply(stdout)
				})
			}
			if ((!isCmd || isCreator) && budy.toLowerCase() != undefined) {
				if (m.chat.endsWith('broadcast')) return
				if (!(budy.toLowerCase() in db.database)) return
				await himmel.relayMessage(m.chat, db.database[budy.toLowerCase()], {})
			}
		}
	} catch (e) {
		console.log(e);
		if (e?.message?.includes('No sessions')) return;
		const errorKey = e?.code || e?.name || e?.message?.slice(0, 100) || 'unknown_error';
		const now = Date.now();
		if (!errorCache[errorKey]) errorCache[errorKey] = [];
		errorCache[errorKey] = errorCache[errorKey].filter(ts => now - ts < 600000);
		if (errorCache[errorKey].length >= 3) return;
		errorCache[errorKey].push(now);
		m.reply('Error: ' + (e?.name || e?.code || e?.output?.statusCode || e?.status || 'Tidak diketahui') + '\nLog Error Telah dikirim ke Owner\n\n')
		return himmel.sendFromOwner(ownerNumber, `Halo owner, sepertinya ada yang error nih, jangan lupa diperbaiki ya\n\nVersion : *${require('./package.json').version}*\n\n*Log error:*\n\n` + util.format(e), m, { contextInfo: { isForwarded: true }})
	}
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
	fs.unwatchFile(file)
	console.log(chalk.redBright(`Update ${__filename}`))
	delete require.cache[file]
	require(file)
});
