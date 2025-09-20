/**
 * Modul Penanganan Pesan dan Fungsi Tambahan untuk Bot WhatsApp
 * @author: Tim Pengembang
 * @description: Kumpulan fungsi untuk menangani pesan, grup, serialisasi, dan utilitas bot
 */

// === Pemuatan Modul dan Konfigurasi Awal ===
require('../settings');
const fs = require('fs');
const path = require('path');
const https = require('https');
const axios = require('axios');
const chalk = require('chalk');
const crypto = require('crypto');
const FileType = require('file-type');
const PhoneNumber = require('awesome-phonenumber');

// === Pemuatan Modul Internal ===
const { checkStatus } = require('./database');
const { 
  imageToWebp, 
  videoToWebp, 
  writeExif, 
  gifToWebp 
} = require('../lib/exif');
const { 
  isUrl, 
  getGroupAdmins, 
  generateMessageTag, 
  getBuffer, 
  getSizeMedia, 
  fetchJson, 
  sleep, 
  getTypeUrlMedia 
} = require('../lib/function');
const { 
  jidNormalizedUser, 
  proto, 
  getBinaryNodeChildren, 
  getBinaryNodeChildString, 
  getBinaryNodeChild, 
  generateMessageIDV2, 
  jidEncode, 
  encodeSignedDeviceIdentity, 
  generateWAMessageContent, 
  generateForwardMessageContent, 
  prepareWAMessageMedia, 
  delay, 
  areJidsSameUser, 
  extractMessageContent, 
  generateMessageID, 
  downloadContentFromMessage, 
  generateWAMessageFromContent, 
  jidDecode, 
  generateWAMessage, 
  toBuffer, 
  getContentType, 
  WAMessageStubType, 
  getDevice 
} = require('baileys');

// === Fungsi Penanganan Update Grup ===
/**
 * Menangani update status grup
 * @param {Object} himmel - Instance koneksi WhatsApp
 * @param {Object} m - Objek pesan
 * @param {Object} store - Store data
 */
async function GroupUpdate(himmel, m, store) {
  try {
    // Validasi awal
    if (!m.messageStubType || !m.isGroup) return;

    // Cek keberadaan data grup dan metadata
    if (global.db?.groups?.[m.chat] && store?.groupMetadata?.[m.chat] && himmel.public) {
      const admin = `@${m.sender.split('@')[0]}`;
      const metadata = store.groupMetadata[m.chat];
      const normalizedTarget = m.messageStubParameters[0];

      // Pesan untuk berbagai jenis update
      const messages = {
        1: 'mereset link grup!',
        21: `mengubah Subject Grup menjadi :\n*${normalizedTarget}*`,
        22: 'telah mengubah icon grup.',
        23: 'mereset link grup!',
        24: `mengubah deskripsi grup.\n${normalizedTarget}`,
        25: `telah mengatur agar *${normalizedTarget == 'on' ? 'hanya admin' : 'semua peserta'}* yang dapat mengedit info grup.`,
        26: `telah *${normalizedTarget == 'on' ? 'menutup' : 'membuka'}* grup!\nSekarang ${normalizedTarget == 'on' ? 'hanya admin yang' : 'semua peserta'} dapat mengirim pesan.`,
        29: `telah menjadikan @${normalizedTarget?.split('@')?.[0]} sebagai admin.`,
        30: `telah memberhentikan @${normalizedTarget?.split('@')?.[0]} dari admin.`,
        72: `mengubah durasi pesan sementara menjadi *@${normalizedTarget}*`,
        123: 'menonaktifkan pesan sementara.',
        132: 'mereset link grup!',
      };

      // Penanganan pesan info grup
      if (global.db?.groups?.[m.chat]?.setinfo && messages[m.messageStubType]) {
        await himmel.sendMessage(
          m.chat, 
          { 
            text: `${admin} ${messages[m.messageStubType]}`, 
            mentions: [m.sender, ...(normalizedTarget?.includes('@') ? [`${normalizedTarget}`] : [])]
          }, 
          { 
            ephemeralExpiration: m.expiration || m?.metadata?.ephemeralDuration || store?.messages[m.chat]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0 
          }
        );
      } 
      // Penanganan reset metadata grup
      else if (m.messageStubType == 20) {
        store.groupMetadata[m.chat] = await himmel.groupMetadata(m.chat).catch(e => ({}));
      } 
      // Penanganan penambahan peserta
      else if (m.messageStubType == 27) {
        if (!metadata.participants.some(a => a.id == normalizedTarget)) {
          metadata.participants.push({ 
            ...(metadata.addressingMode === 'lid' ? { id: '', lid: normalizedTarget } : { id: normalizedTarget, lid: '' }), 
            admin: null 
          });
        }
      } 
      // Penanganan penghapusan peserta
      else if (m.messageStubType == 28 || m.messageStubType == 32) {
        if (m.fromMe && (
          (jidNormalizedUser(himmel.user.id) == normalizedTarget) || 
          (jidNormalizedUser(himmel.user.lid) == normalizedTarget)
        )) {
          delete store.messages[m.chat];
          delete store.presences[m.chat];
          delete store.groupMetadata[m.chat];
        }
        
        if (!!metadata) {
          metadata.participants = metadata.participants.filter(p => {
            const key = metadata.addressingMode === 'lid' ? jidNormalizedUser(p.lid) : jidNormalizedUser(p.id);
            return key !== normalizedTarget;
          });
        }
      } 
      // Logging untuk jenis update yang tidak dikenali
      else {
        console.log({
          messageStubType: m.messageStubType,
          messageStubParameters: m.messageStubParameters,
          type: WAMessageStubType[m.messageStubType],
        });
      }
    }
  } catch (error) {
    console.error('❌ Error dalam GroupUpdate:', error.message);
  }
}

// === Fungsi Penanganan Update Peserta Grup ===
/**
 * Menangani update peserta grup (add, remove, promote, demote)
 * @param {Object} himmel - Instance koneksi WhatsApp
 * @param {Object} update - Data update peserta
 * @param {Object} store - Store data
 */
async function GroupParticipantsUpdate(himmel, { id, participants, author, action }, store) {
  try {
    /**
     * Fungsi untuk update status admin peserta
     * @param {Array} participants - Array peserta
     * @param {Array} metadataParticipants - Array metadata peserta
     * @param {string|null} status - Status admin
     */
    function updateAdminStatus(participants, metadataParticipants, status) {
      for (const participant of metadataParticipants) {
        if (participants.includes(jidNormalizedUser(participant.id)) || participants.includes(jidNormalizedUser(participant.lid))) {
          participant.admin = status;
        }
      }
    }

    // Validasi keberadaan data grup
    if (global.db?.groups?.[id] && store?.groupMetadata?.[id]) {
      const metadata = store.groupMetadata[id];
      
      // Iterasi setiap peserta yang diupdate
      for (let n of participants) {
        const participant = metadata.participants.find(a => a.id == jidNormalizedUser(n));
        let profile;
        
        // Mendapatkan foto profil
        try {
          profile = await himmel.profilePictureUrl(n, 'image');
        } catch {
          profile = 'https://telegra.ph/file/95670d63378f7f4210f03.png';
        }
        
        let messageText;
        
        // Penanganan berdasarkan jenis aksi
        if (action === 'add') {
          if (db.groups[id].welcome) {
            messageText = db.groups[id]?.text?.setwelcome || `Selamat datang di ${metadata.subject}\n@${n.split('@')[0]}`;
          }
          if (!participant) {
            metadata.participants.push({ 
              ...(metadata.addressingMode === 'lid' ? { id: '', lid: jidNormalizedUser(n) } : { id: jidNormalizedUser(n), lid: '' }), 
              admin: null 
            });
          }
        } else if (action === 'remove') {
          if (db.groups[id].leave) {
            messageText = db.groups[id]?.text?.setleave || `@\nMeninggalkan grup ${metadata.subject}`;
          }
          if (
            (jidNormalizedUser(himmel.user.lid) == jidNormalizedUser(n)) || 
            (jidNormalizedUser(himmel.user.id) == jidNormalizedUser(n))
          ) {
            delete store.messages[id];
            delete store.presences[id];
            delete store.groupMetadata[id];
          }
          if (metadata) {
            metadata.participants = metadata.participants.filter(p => {
              const key = metadata.addressingMode === 'lid' ? jidNormalizedUser(p.lid) : jidNormalizedUser(p.id);
              return key !== jidNormalizedUser(n);
            });
          }
        } else if (action === 'promote') {
          if (db.groups[id].promote) {
            messageText = db.groups[id]?.text?.setpromote || `@\nDipromosikan di ${metadata.subject}\nOleh @${author?.split('@')[0]}`;
          }
          updateAdminStatus([n], metadata.participants, 'admin');
        } else if (action === 'demote') {
          if (db.groups[id].demote) {
            messageText = db.groups[id]?.text?.setdemote || `@\nDidegradasi di ${metadata.subject}\nOleh @${author?.split('@')[0]}`;
          }
          updateAdminStatus([n], metadata.participants, null);
        }
        
        // Kirim pesan notifikasi jika diperlukan
        if (messageText && himmel.public) {
          await himmel.sendMessage(id, {
            text: messageText
              .replace('@subject', author ? `${metadata.subject}` : '@subject')
              .replace('@admin', author ? `@${author.split('@')[0]}` : '@admin')
              .replace(/(?<=\s|^)@(?!\w)/g, `@${n.split('@')[0]}`),
            contextInfo: {
              mentionedJid: [n, author],
              externalAdReply: {
                title: action == 'add' ? 'Selamat Datang' : action == 'remove' ? 'Selamat Jalan' : action.charAt(0).toUpperCase() + action.slice(1),
                mediaType: 1,
                previewType: 0,
                thumbnailUrl: profile,
                renderLargerThumbnail: true,
                sourceUrl: global.my.gh
              }
            }
          }, { 
            ephemeralExpiration: metadata?.ephemeralDuration || store?.messages[id]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0 
          });
        }
      }
    }
  } catch (error) {
    console.error('❌ Error dalam GroupParticipantsUpdate:', error.message);
    throw error;
  }
}

// === Fungsi Inisialisasi Database ===
/**
 * Memuat dan menginisialisasi database pengguna
 * @param {Object} himmel - Instance koneksi WhatsApp
 * @param {Object} m - Objek pesan
 */
async function LoadDataBase(himmel, m) {
  try {
    const botNumber = await himmel.decodeJid(himmel.user.id);
    let game = global.db.game || {};
    let premium = global.db.premium || [];
    let user = global.db.users[m.sender] || {};
    let setBot = global.db.set[botNumber] || {};
    
    global.db.game = game;
    global.db.users[m.sender] = user;
    global.db.set[botNumber] = setBot;
    
    // Konfigurasi default bot
    const defaultSetBot = {
      lang: 'id',
      limit: 0,
      money: 0,
      status: 0,
      join: false,
      public: true,
      anticall: false,
      original: false,
      readsw: false,
      autobio: false,
      autoread: false,
      antispam: false,
      autotyping: false,
      grouponly: false,
      multiprefix: false,
      privateonly: false,
      author: global.author || 'Himmel',
      autobackup: false,
      botname: global.botname || 'Hitori Bot',
      packname: global.packname || 'Bot WhatsApp',
      template: 'documentMessage',
      owner: global.owner.map(id => ({ id, lock: true })),
    };
    
    // Inisialisasi konfigurasi bot
    for (let key in defaultSetBot) {
      if (!(key in setBot)) setBot[key] = defaultSetBot[key];
    }
    
    // Konfigurasi limit dan money pengguna
    const limitUser = user.vip ? global.limit.vip : checkStatus(m.sender, premium) ? global.limit.premium : global.limit.free;
    const moneyUser = user.vip ? global.money.vip : checkStatus(m.sender, premium) ? global.money.premium : global.money.free;
    
    // Konfigurasi default pengguna
    const defaultUser = {
      vip: false,
      ban: false,
      afkTime: -1,
      afkReason: '',
      register: false,
      limit: limitUser,
      money: moneyUser,
      lastclaim: Date.now(),
      lastbegal: Date.now(),
      lastrampok: Date.now(),
    };
    
    // Inisialisasi data pengguna
    for (let key in defaultUser) {
      if (!(key in user)) user[key] = defaultUser[key];
    }
    
    // Inisialisasi data grup jika pesan dari grup
    if (m.isGroup) {
      let group = global.db.groups[m.chat] || {};
      global.db.groups[m.chat] = group;
      
      const defaultGroup = {
        url: '',
        text: {},
        warn: {},
        tagsw: {},
        nsfw: false,
        mute: false,
        leave: false,
        setinfo: false,
        antilink: false,
        demote: false,
        antitoxic: false,
        promote: false,
        welcome: false,
        antivirtex: false,
        antitagsw: false,
        antidelete: false,
        antihidetag: false,
        waktusholat: false,
      };
      
      for (let key in defaultGroup) {
        if (!(key in group)) group[key] = defaultGroup[key];
      }
    }
    
    // Inisialisasi data permainan
    const defaultGame = {
      suit: {},
      chat_ai: {},
      menfes: {},
      tekateki: {},
      tictactoe: {},
      tebaklirik: {},
      kuismath: {},
      blackjack: {},
      tebaklagu: {},
      tebakkata: {},
      family100: {},
      susunkata: {},
      tebakbom: {},
      ulartangga: {},
      tebakkimia: {},
      caklontong: {},
      tebakangka: {},
      tebaknegara: {},
      tebakgambar: {},
      tebakbendera: {},
    };
    
    for (let key in defaultGame) {
      if (!(key in game)) game[key] = defaultGame[key];
    }
  } catch (error) {
    console.error('❌ Error dalam LoadDataBase:', error.message);
  }
}

// === Fungsi Penanganan Pesan Masuk ===
/**
 * Menangani pesan yang masuk
 * @param {Object} himmel - Instance koneksi WhatsApp
 * @param {Object} message - Objek pesan
 * @param {Object} store - Store data
 */
async function MessagesUpsert(himmel, message, store) {
  try {
    let botNumber = await himmel.decodeJid(himmel.user.id);
    const msg = message.messages[0];
    const remoteJid = msg.key.remoteJid;
    
    // Inisialisasi store messages
    store.messages[remoteJid] ??= {};
    store.messages[remoteJid].array ??= [];
    store.messages[remoteJid].keyId ??= new Set();
    
    // Konversi ke Set jika bukan Set
    if (!(store.messages[remoteJid].keyId instanceof Set)) {
      store.messages[remoteJid].keyId = new Set(store.messages[remoteJid].array.map(m => m.key.id));
    }
    
    // Hindari duplikasi pesan
    if (store.messages[remoteJid].keyId.has(msg.key.id)) return;
    
    // Tambahkan pesan ke store
    store.messages[remoteJid].array.push(msg);
    store.messages[remoteJid].keyId.add(msg.key.id);
    
    // Batasi jumlah pesan yang disimpan
    if (store.messages[remoteJid].array.length > (global.chatLength || 250)) {
      const removed = store.messages[remoteJid].array.shift();
      store.messages[remoteJid].keyId.delete(removed.key.id);
    }
    
    // Muat metadata grup jika belum ada
    if (!store.groupMetadata || Object.keys(store.groupMetadata).length === 0) {
      store.groupMetadata ??= await himmel.groupFetchAllParticipating().catch(e => ({}));
    }
    
    // Dapatkan tipe pesan
    const type = msg.message ? (getContentType(msg.message) || Object.keys(msg.message)[0]) : '';
    
    // Serialisasi pesan
    const m = await Serialize(himmel, msg, store);
    
    // Proses pesan dengan handler utama
    require('../himmel')(himmel, m, msg, store);
    
    // Fitur menyimpan data pembuat status
    if (msg.key.remoteJid === 'status@broadcast') {
      const statusDbPath = './status_viewers.json';
      let statusDB = {};
      try {
        if (fs.existsSync(statusDbPath)) {
          statusDB = JSON.parse(fs.readFileSync(statusDbPath));
        }
      } catch (e) {
        console.error(chalk.red('Gagal membaca status_viewers.json:'), e);
      }
      if (!statusDB.statusSeen) {
        statusDB.statusSeen = {};
      }
      const participant = msg.key.participant;
      if (!statusDB.statusSeen[participant]) {
        statusDB.statusSeen[participant] = {
          name: msg.pushName || 'Nama Tidak Diketahui',
          timestamp: new Date().toISOString()
        };
        try {
          fs.writeFileSync(statusDbPath, JSON.stringify(statusDB, null, 2));
          console.log(chalk.greenBright(`[STATUS SEEN] Menyimpan viewer baru: ${msg.pushName} (${participant}) ke ${statusDbPath}`));
        } catch (e) {
          console.error(chalk.red('Gagal menulis ke status_viewers.json:'), e);
        }
        const ownerNumbers = global.db?.set?.[botNumber]?.owner?.map(x => x.id) || global.owner;
        if (ownerNumbers && ownerNumbers.length > 0) {
            const notifText = `📝 *Viewer Status Baru Terdeteksi*\n\n*Nama:* ${msg.pushName}\n*Nomor:* @${participant.split('@')[0]}`;
            await himmel.sendFromOwner(ownerNumbers, notifText, msg, { mentions: [participant] });
        }
      }
    }
    
    // Fungsi untuk membaca status (jika diaktifkan)
    if (db?.set?.[botNumber]?.readsw && msg.key.remoteJid === 'status@broadcast') {
      // Selalu lihat statusnya
      await himmel.readMessages([msg.key]);

      // Ambil JID lengkap dari pengirim status
      const senderJid = msg.key.participant;
      // Daftar JID yang akan di-react (sudah termasuk @s.whatsapp.net)
      const jidsToReact = [
        '6285655548594@s.whatsapp.net', 
        '6283856877894@s.whatsapp.net',
        '6285719269490@s.whatsapp.net',
        '6283879604168@s.whatsapp.net'
      ];
      
      // cek jid nye dulu yang di include sebelumnya
      if (jidsToReact.includes(senderJid)) {
        // Pilih emoji acak biar mantep
        const randomEmoji = ['❤️', '🤍', '💚', '🩵', '💛'][Math.floor(Math.random() * 5)];
        
        // Kasih react ke sw nya
        await himmel.sendMessage('status@broadcast', {
          react: { text: randomEmoji, key: msg.key }
        }, {
          statusJidList: [msg.key.participant]
        });
      }
    }
  } catch (error) {
    console.error('❌ Error dalam MessagesUpsert:', error.message);
  }
}

// === Fungsi Inisialisasi dan Setup Bot ===
/**
 * Menginisialisasi dan setup fungsi-fungsi bot
 * @param {Object} himmel - Instance koneksi WhatsApp
 * @param {Object} store - Store data
 * @returns {Object} Instance himmel yang telah disetup
 */
async function Solving(himmel, store) {
  try {
    // Setup fungsi serialisasi pesan
    himmel.serializeM = (m) => MessagesUpsert(himmel, m, store);
    
    // Setup fungsi decode JID
    himmel.decodeJid = (jid) => {
      if (!jid) return jid;
      if (/:\d+@/gi.test(jid)) {
        let decode = jidDecode(jid) || {};
        return decode.user && decode.server && decode.user + '@' + decode.server || jid;
      } else {
        return jid;
      }
    };
    
    // Setup fungsi pencarian JID berdasarkan LID
    himmel.findJidByLid = (lid, store) => {
      for (const contact of Object.values(store.contacts)) {
        if (contact.lid === lid) {
          return contact.id;
        }
      }
      return null;
    };
    
    // Setup fungsi mendapatkan nama
    himmel.getName = (jid, withoutContact = false) => {
      const id = himmel.decodeJid(jid);
      if (id.endsWith('@g.us')) {
        const groupInfo = store.contacts[id] || (store.groupMetadata[id] ? store.groupMetadata[id] : (store.groupMetadata[id] = himmel.groupMetadata(id))) || {};
        return Promise.resolve(groupInfo.name || groupInfo.subject || PhoneNumber('+' + id.replace('@g.us', '')).getNumber('international'));
      } else {
        if (id === '0@s.whatsapp.net') {
          return 'WhatsApp';
        }
        const contactInfo = store.contacts[id] || {};
        return withoutContact ? '' : contactInfo.name || contactInfo.subject || contactInfo.verifiedName || PhoneNumber('+' + id.replace('@s.whatsapp.net', '')).getNumber('international');
      }
    };
    
    // Setup fungsi kirim kontak
    himmel.sendContact = async (jid, kon, quoted = '', opts = {}) => {
      let list = [];
      for (let i of kon) {
        list.push({
          displayName: await himmel.getName(i + '@s.whatsapp.net'),
          vcard: `BEGIN:VCARD\nVERSION:3.0\nN:${await himmel.getName(i + '@s.whatsapp.net')}\nFN:${await himmel.getName(i + '@s.whatsapp.net')}\nitem1.TEL;waid=${i}:${i}\nitem1.X-ABLabel:Ponsel\nitem2.ADR:;;Indonesia;;;;\nitem2.X-ABLabel:Region\nEND:VCARD`
        });
      }
      himmel.sendMessage(
        jid, 
        { 
          contacts: { 
            displayName: `${list.length} Kontak`, 
            contacts: list 
          }, 
          ...opts 
        }, 
        { 
          quoted, 
          ephemeralExpiration: quoted?.expiration || quoted?.metadata?.ephemeralDuration || store?.messages[jid]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0 
        }
      );
    };
    
    // Setup fungsi mendapatkan URL foto profil
    himmel.profilePictureUrl = async (jid, type = 'image', timeoutMs) => {
      const result = await himmel.query({
        tag: 'iq',
        attrs: {
          target: jidNormalizedUser(jid),
          to: '@s.whatsapp.net',
          type: 'get',
          xmlns: 'w:profile:picture'
        },
        content: [{
          tag: 'picture',
          attrs: {
            type, 
            query: 'url'
          },
        }]
      }, timeoutMs);
      const child = getBinaryNodeChild(result, 'picture');
      return child?.attrs?.url;
    };
    
    // Setup fungsi set status
    himmel.setStatus = (status) => {
      himmel.query({
        tag: 'iq',
        attrs: {
          to: '@s.whatsapp.net',
          type: 'set',
          xmlns: 'status',
        },
        content: [{
          tag: 'status',
          attrs: {},
          content: Buffer.from(status, 'utf-8')
        }]
      });
      return status;
    };
    
    // Setup fungsi ekstrak metadata grup
    himmel.extractGroupMetadata = (result) => {
      const group = getBinaryNodeChild(result, 'group');
      const descChild = getBinaryNodeChild(group, 'description');
      const desc = descChild ? getBinaryNodeChildString(descChild, 'body') : undefined;
      const descId = descChild?.attrs?.id;
      const groupId = group.attrs.id.includes('@') ? group.attrs.id : jidEncode(group.attrs.id, 'g.us');
      const eph = getBinaryNodeChild(group, 'ephemeral')?.attrs?.expiration;
      const participants = getBinaryNodeChildren(group, 'participant') || [];
      
      return {
        id: groupId,
        addressingMode: group.attrs.addressing_mode,
        subject: group.attrs.subject,
        subjectOwner: group.attrs.s_o,
        subjectTime: +group.attrs.s_t,
        creation: +group.attrs.creation,
        size: participants.length,
        owner: group.attrs.creator ? jidNormalizedUser(group.attrs.creator) : undefined,
        desc,
        descId,
        linkedParent: getBinaryNodeChild(group, 'linked_parent')?.attrs?.jid,
        restrict: !!getBinaryNodeChild(group, 'locked'),
        announce: !!getBinaryNodeChild(group, 'announcement'),
        isCommunity: !!getBinaryNodeChild(group, 'parent'),
        isCommunityAnnounce: !!getBinaryNodeChild(group, 'default_sub_group'),
        joinApprovalMode: !!getBinaryNodeChild(group, 'membership_approval_mode'),
        memberAddMode: getBinaryNodeChildString(group, 'member_add_mode') === 'all_member_add',
        ephemeralDuration: eph ? +eph : undefined,
        participants: participants.map(({ attrs }) => ({
          id: attrs.jid.endsWith('@lid') ? attrs.phone_number : attrs.jid,
          lid: attrs.jid.endsWith('@lid') ? attrs.jid : attrs.lid,
          admin: attrs.type || null
        }))
      };
    };
    
    // Setup fungsi metadata grup
    himmel.groupMetadata = async (jid) => {
      const result = await himmel.query({
        tag: 'iq',
        attrs: {
          type: 'get',
          xmlns: 'w:g2',
          to: jid
        },
        content: [{ tag: 'query', attrs: { request: 'interactive' }}]
      });
      return himmel.extractGroupMetadata(result);
    };
    
    // Setup fungsi fetch semua grup
    himmel.groupFetchAllParticipating = async () => {
      const result = await himmel.query({ 
        tag: 'iq', 
        attrs: { 
          to: '@g.us', 
          xmlns: 'w:g2', 
          type: 'get' 
        }, 
        content: [
          { 
            tag: 'participating', 
            attrs: {}, 
            content: [
              { tag: 'participants', attrs: {}}, 
              { tag: 'description', attrs: {}}
            ]
          }
        ]
      });
      
      const data = {};
      const groupsChild = getBinaryNodeChild(result, 'groups');
      
      if (groupsChild) {
        const groups = getBinaryNodeChildren(groupsChild, 'group');
        for (const groupNode of groups) {
          const meta = himmel.extractGroupMetadata({
            tag: 'result',
            attrs: {},
            content: [groupNode]
          });
          data[meta.id] = meta;
        }
      }
      
      himmel.ev.emit('groups.update', Object.values(data));
      return data;
    };
    
    // Setup fungsi kirim poll
    himmel.sendPoll = (jid, name = '', values = [], quoted, selectableCount = 1) => {
      return himmel.sendMessage(
        jid, 
        { 
          poll: { 
            name, 
            values, 
            selectableCount 
          }
        }, 
        { 
          quoted, 
          ephemeralExpiration: quoted?.expiration || quoted?.metadata?.ephemeralDuration || store?.messages[jid]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0 
        }
      );
    };
    
    // Setup fungsi kirim file dari URL
    himmel.sendFileUrl = async (jid, url, caption, quoted, options = {}) => {
      const quotedOptions = { 
        quoted, 
        ephemeralExpiration: quoted?.expiration || quoted?.metadata?.ephemeralDuration || store?.messages[jid]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0 
      };
      
      async function getFileUrl(res, mime) {
        if (mime && mime.includes('gif')) {
          return himmel.sendMessage(jid, { video: res.data, caption: caption, gifPlayback: true, ...options }, quotedOptions);
        } else if (mime && mime === 'application/pdf') {
          return himmel.sendMessage(jid, { document: res.data, mimetype: 'application/pdf', caption: caption, ...options }, quotedOptions);
        } else if (mime && mime.includes('image')) {
          return himmel.sendMessage(jid, { image: res.data, caption: caption, ...options }, quotedOptions);
        } else if (mime && mime.includes('video')) {
          return himmel.sendMessage(jid, { video: res.data, caption: caption, mimetype: 'video/mp4', ...options }, quotedOptions);
        } else if (mime && mime.includes('webp') && !/.jpg|.jpeg|.png/.test(url)) {
          return himmel.sendAsSticker(jid, res.data, quoted, options);
        } else if (mime && mime.includes('audio')) {
          return himmel.sendMessage(jid, { audio: res.data, mimetype: 'audio/mpeg', ...options }, quotedOptions);
        }
      }
      
      const axioss = axios.create({
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
      });
      
      const res = await axioss.get(url, { responseType: 'arraybuffer' });
      let mime = res.headers['content-type'];
      
      if (!mime || mime.includes('octet-stream')) {
        const fileType = await FileType.fromBuffer(res.data);
        mime = fileType ? fileType.mime : null;
      }
      
      const hasil = await getFileUrl(res, mime);
      return hasil;
    };
    
    // Setup fungsi kirim undangan grup
    himmel.sendGroupInvite = async (jid, participant, inviteCode, inviteExpiration, groupName = 'Unknown Subject', caption = 'Invitation to join my WhatsApp group', jpegThumbnail = null, options = {}) => {
      const msg = proto.Message.create({
        groupInviteMessage: {
          inviteCode,
          inviteExpiration: parseInt(inviteExpiration) || + new Date(new Date + (3 * 86400000)),
          groupJid: jid,
          groupName,
          jpegThumbnail: Buffer.isBuffer(jpegThumbnail) ? jpegThumbnail : null,
          caption,
          contextInfo: {
            mentionedJid: options.mentions || []
          }
        }
      });
      
      const message = generateWAMessageFromContent(participant, msg, options);
      const invite = await himmel.relayMessage(participant, message.message, { messageId: message.key.id });
      return invite;
    };
    
    // Setup fungsi kirim pesan dari owner
    himmel.sendFromOwner = async (jid, text, quoted, options = {}) => {
      for (const a of jid) {
        await himmel.sendMessage(
          a.replace(/[^0-9]/g, '') + '@s.whatsapp.net', 
          { 
            text, 
            ...options 
          }, 
          { 
            quoted, 
            ephemeralExpiration: quoted?.expiration || quoted?.metadata?.ephemeralDuration || store?.messages[jid]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0 
          }
        );
      }
    };
    
    // Setup fungsi kirim teks
    himmel.sendText = async (jid, text, quoted, options = {}) => {
      himmel.sendMessage(
        jid, 
        { 
          text: text, 
          mentions: [...text.matchAll(/@(\d{0,16})/g)].map(v => v[1] + '@s.whatsapp.net'), 
          ...options 
        }, 
        { 
          quoted, 
          ephemeralExpiration: quoted?.expiration || quoted?.metadata?.ephemeralDuration || store?.messages[jid]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0 
        }
      );
    };
    
    // Setup fungsi kirim sebagai sticker
    himmel.sendAsSticker = async (jid, path, quoted, options = {}) => {
      const buff = Buffer.isBuffer(path) ? path : 
                   /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : 
                   /^https?:\/\//.test(path) ? await (await getBuffer(path)) : 
                   fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0);
      
      const result = await writeExif(buff, options);
      return himmel.sendMessage(
        jid, 
        { 
          sticker: { url: result }, 
          ...options 
        }, 
        { 
          quoted, 
          ephemeralExpiration: quoted?.expiration || quoted?.metadata?.ephemeralDuration || store?.messages[jid]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0 
        }
      );
    };
    
    // Setup fungsi download media message
    himmel.downloadMediaMessage = async (message) => {
      const msg = message.msg || message;
      const mime = msg.mimetype || '';
      const messageType = (message.type || mime.split('/')[0]).replace(/Message/gi, '');
      const stream = await downloadContentFromMessage(msg, messageType);
      
      let buffer = Buffer.from([]);
      for await (const chunk of stream) {
        buffer = Buffer.concat([buffer, chunk]);
      }
      return buffer;
    };
    
    // Setup fungsi download dan simpan media message
    himmel.downloadAndSaveMediaMessage = async (message, filename, attachExtension = true) => {
      const buffer = await himmel.downloadMediaMessage(message);
      const type = await FileType.fromBuffer(buffer);
      const trueFileName = attachExtension ? 
                          `./database/sampah/${filename ? filename : Date.now()}.${type.ext}` : 
                          filename;
      
      await fs.promises.writeFile(trueFileName, buffer);
      return trueFileName;
    };
    
    // Setup fungsi getFile
    himmel.getFile = async (PATH, save) => {
      let res;
      let filename;
      let data = Buffer.isBuffer(PATH) ? PATH : 
                 /^data:.*?\/.*?;base64,/i.test(PATH) ? Buffer.from(PATH.split`,`[1], 'base64') : 
                 /^https?:\/\//.test(PATH) ? await (res = await getBuffer(PATH)) : 
                 fs.existsSync(PATH) ? (filename = PATH, fs.readFileSync(PATH)) : 
                 typeof PATH === 'string' ? PATH : Buffer.alloc(0);
      
      let type = await FileType.fromBuffer(data) || { mime: 'application/octet-stream', ext: '.bin' };
      filename = path.join(__dirname, '../database/sampah/' + new Date * 1 + '.' + type.ext);
      
      if (data && save) fs.promises.writeFile(filename, data);
      
      return {
        res,
        filename,
        size: await getSizeMedia(data),
        ...type,
        data
      };
    };
    
    // Setup fungsi append response message
    himmel.appendResponseMessage = async (m, text) => {
      let apb = await generateWAMessage(
        m.chat, 
        { 
          text, 
          mentions: m.mentionedJid 
        }, 
        { 
          userJid: himmel.user.id, 
          quoted: m.quoted && m.quoted.fakeObj, 
          ephemeralExpiration: m.expiration || m?.metadata?.ephemeralDuration || store?.messages[m.chat]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0 
        }
      );
      
      apb.key = m.key;
      apb.key.id = [...Array(32)].map(() => '0123456789ABCDEF'[Math.floor(Math.random() * 16)]).join('');
      apb.key.fromMe = areJidsSameUser(m.sender, himmel.user.id);
      
      if (m.isGroup) apb.participant = m.sender;
      
      himmel.ev.emit('messages.upsert', {
        ...m,
        messages: [proto.WebMessageInfo.create(apb)],
        type: 'append'
      });
    };
    
    // Setup fungsi kirim media
    himmel.sendMedia = async (jid, path, fileName = '', caption = '', quoted = '', options = {}) => {
      const { mime, data, filename } = await himmel.getFile(path, true);
      const botNumber = himmel.decodeJid(himmel.user.id);
      const isWebpSticker = options.asSticker || /webp/.test(mime);
      
      let type = 'document', mimetype = mime, pathFile = filename;
      
      if (isWebpSticker) {
        pathFile = await writeExif(data, {
          packname: options.packname || db?.set?.[botNumber]?.packname || 'Bot WhatsApp',
          author: options.author || db?.set?.[botNumber]?.author || 'Himmel',
          categories: options.categories || [],
        });
        await fs.unlinkSync(filename);
        type = 'sticker';
        mimetype = 'image/webp';
      } else if (/image|video|audio/.test(mime)) {
        type = mime.split('/')[0];
        mimetype = type == 'video' ? 'video/mp4' : type == 'audio' ? 'audio/mpeg' : mime;
      }
      
      let anu = await himmel.sendMessage(
        jid, 
        { 
          [type]: { url: pathFile }, 
          caption, 
          mimetype, 
          fileName, 
          ...options 
        }, 
        { 
          quoted, 
          ephemeralExpiration: quoted?.expiration || quoted?.metadata?.ephemeralDuration || store?.messages[jid]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0, 
          ...options 
        }
      );
      
      await fs.unlinkSync(pathFile);
      return anu;
    };
    
    // Setup fungsi kirim album message
    himmel.sendAlbumMessage = async (jid, content = {}, options = {}) => {
      const { album, mentions, contextInfo, ...others } = content;
      
      for (const media of album) {
        if (!media.image && !media.video) {
          throw new TypeError(`album[i] must have image or video property`);
        }
      }
      
      if (album.length < 2) {
        throw new RangeError("Minimum 2 media");
      }
      
      const medias = await generateWAMessageFromContent(jid, {
        albumMessage: {
          expectedImageCount: album.filter(m => m.image).length,
          expectedVideoCount: album.filter(m => m.video).length,
        }
      }, {});
      
      await himmel.relayMessage(jid, medias.message, { messageId: medias.key.id });
      
      for (const media of album) {
        const msg = await generateWAMessage(jid, { ...others, ...media }, { upload: himmel.waUploadToServer });
        msg.message.messageContextInfo = {
          messageAssociation: {
            associationType: 1,
            parentMessageKey: medias.key
          }
        };
        await himmel.relayMessage(jid, msg.message, { messageId: msg.key.id });
      }
      
      return medias;
    };
    
    // Setup fungsi kirim list message
    himmel.sendListMsg = async (jid, content = {}, options = {}) => {
      const { 
        text, 
        caption, 
        footer = '', 
        title, 
        subtitle, 
        ai, 
        contextInfo = {}, 
        buttons = [], 
        mentions = [], 
        ...media 
      } = content;
      
      const msg = await generateWAMessageFromContent(jid, {
        viewOnceMessage: {
          message: {
            messageContextInfo: {
              deviceListMetadata: {},
              deviceListMetadataVersion: 2,
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              body: proto.Message.InteractiveMessage.Body.create({ text: text || caption || '' }),
              footer: proto.Message.InteractiveMessage.Footer.create({ text: footer }),
              header: proto.Message.InteractiveMessage.Header.create({
                title,
                subtitle,
                hasMediaAttachment: Object.keys(media).length > 0,
                ...(media && typeof media === 'object' && Object.keys(media).length > 0 ? 
                   await generateWAMessageContent(media, {
                     upload: himmel.waUploadToServer
                   }) : {})
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: buttons.map(a => {
                  return {
                    name: a.name,
                    buttonParamsJson: JSON.stringify(
                      a.buttonParamsJson ? 
                        (typeof a.buttonParamsJson === 'string' ? JSON.parse(a.buttonParamsJson) : a.buttonParamsJson) : 
                        ''
                    )
                  };
                })
              }),
              contextInfo: {
                ...contextInfo,
                ...options.contextInfo,
                mentionedJid: options.mentions || mentions,
                ...(options.quoted ? {
                  stanzaId: options.quoted.key.id,
                  remoteJid: options.quoted.key.remoteJid,
                  participant: options.quoted.key.participant || options.quoted.key.remoteJid,
                  fromMe: options.quoted.key.fromMe,
                  quotedMessage: options.quoted.message
                } : {})
              }
            })
          }
        }
      }, {});
      
      const hasil = await himmel.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id,
        additionalNodes: [{
          tag: 'biz',
          attrs: {},
          content: [{
            tag: 'interactive',
            attrs: {
              type: 'native_flow',
              v: '1'
            },
            content: [{
              tag: 'native_flow',
              attrs: {
                name: 'quick_reply'
              }
            }]
          }]
        }, ...(ai ? [{ attrs: { biz_bot: '1' }, tag: 'bot' }] : [])]
      });
      
      return hasil;
    };
    
    // Setup fungsi kirim button message
    himmel.sendButtonMsg = async (jid, content = {}, options = {}) => {
      const { 
        text, 
        caption, 
        footer = '', 
        headerType = 1, 
        ai, 
        contextInfo = {}, 
        buttons = [], 
        mentions = [], 
        ...media 
      } = content;
      
      const msg = await generateWAMessageFromContent(jid, {
        viewOnceMessage: {
          message: {
            messageContextInfo: {
              deviceListMetadata: {},
              deviceListMetadataVersion: 2,
            },
            buttonsMessage: {
              ...(media && typeof media === 'object' && Object.keys(media).length > 0 ? 
                 await generateWAMessageContent(media, {
                   upload: himmel.waUploadToServer
                 }) : {}),
              contentText: text || caption || '',
              footerText: footer,
              buttons,
              headerType: media && Object.keys(media).length > 0 ? 
                         Math.max(...Object.keys(media).map((a) => ({ document: 3, image: 4, video: 5, location: 6 })[a] || headerType)) : 
                         headerType,
              contextInfo: {
                ...contextInfo,
                ...options.contextInfo,
                mentionedJid: options.mentions || mentions,
                ...(options.quoted ? {
                  stanzaId: options.quoted.key.id,
                  remoteJid: options.quoted.key.remoteJid,
                  participant: options.quoted.key.participant || options.quoted.key.remoteJid,
                  fromMe: options.quoted.key.fromMe,
                  quotedMessage: options.quoted.message
                } : {})
              }
            }
          }
        }
      }, {});
      
      const hasil = await himmel.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id,
        additionalNodes: [{
          tag: 'biz',
          attrs: {},
          content: [{
            tag: 'interactive',
            attrs: {
              type: 'native_flow',
              v: '1'
            },
            content: [{
              tag: 'native_flow',
              attrs: {
                name: 'quick_reply'
              }
            }]
          }]
        }, ...(ai ? [{ attrs: { biz_bot: '1' }, tag: 'bot' }] : [])]
      });
      
      return hasil;
    };
    
    // Setup fungsi newsletter message
    himmel.newsletterMsg = async (key, content = {}, timeout = 5000) => {
      const { 
        type: rawType = 'INFO', 
        name, 
        description = '', 
        picture = null, 
        react, 
        id, 
        newsletter_id = key, 
        ...media 
      } = content;
      
      const type = rawType.toUpperCase();
      
      if (react) {
        if (!(newsletter_id.endsWith('@newsletter') || !isNaN(newsletter_id))) {
          throw [{ 
            message: 'Use Id Newsletter', 
            extensions: { 
              error_code: 204, 
              severity: 'CRITICAL', 
              is_retryable: false 
            }
          }];
        }
        
        if (!id) {
          throw [{ 
            message: 'Use Id Newsletter Message', 
            extensions: { 
              error_code: 204, 
              severity: 'CRITICAL', 
              is_retryable: false 
            }
          }];
        }
        
        const hasil = await himmel.query({
          tag: 'message',
          attrs: {
            to: key,
            type: 'reaction',
            'server_id': id,
            id: generateMessageID()
          },
          content: [{
            tag: 'reaction',
            attrs: {
              code: react
            }
          }]
        });
        
        return hasil;
      } else if (media && typeof media === 'object' && Object.keys(media).length > 0) {
        const msg = await generateWAMessageContent(media, { upload: himmel.waUploadToServer });
        const anu = await himmel.query({
          tag: 'message',
          attrs: { 
            to: newsletter_id, 
            type: 'text' in media ? 'text' : 'media' 
          },
          content: [{
            tag: 'plaintext',
            attrs: /image|video|audio|sticker|poll/.test(Object.keys(media).join('|')) ? 
                  { mediatype: Object.keys(media).find(key => ['image', 'video', 'audio', 'sticker','poll'].includes(key)) || null } : 
                  {},
            content: proto.Message.encode(msg).finish()
          }]
        });
        
        return anu;
      } else {
        if ((/(FOLLOW|UNFOLLOW|DELETE)/.test(type)) && !(newsletter_id.endsWith('@newsletter') || !isNaN(newsletter_id))) {
          return [{ 
            message: 'Use Id Newsletter', 
            extensions: { 
              error_code: 204, 
              severity: 'CRITICAL', 
              is_retryable: false 
            }
          }];
        }
        
        const _query = await himmel.query({
          tag: 'iq',
          attrs: {
            to: 's.whatsapp.net',
            type: 'get',
            xmlns: 'w:mex'
          },
          content: [{
            tag: 'query',
            attrs: {
              query_id: type == 'FOLLOW' ? '9926858900719341' : 
                       type == 'UNFOLLOW' ? '7238632346214362' : 
                       type == 'CREATE' ? '6234210096708695' : 
                       type == 'DELETE' ? '8316537688363079' : 
                       '6563316087068696'
            },
            content: new TextEncoder().encode(JSON.stringify({
              variables: /(FOLLOW|UNFOLLOW|DELETE)/.test(type) ? 
                        { newsletter_id } : 
                        type == 'CREATE' ? 
                        { newsletter_input: { name, description, picture }} : 
                        { 
                          fetch_creation_time: true, 
                          fetch_full_image: true, 
                          fetch_viewer_metadata: false, 
                          input: { 
                            key, 
                            type: (newsletter_id.endsWith('@newsletter') || !isNaN(newsletter_id)) ? 'JID' : 'INVITE' 
                          }
                        }
            }))
          }]
        }, timeout);
        
        const res = JSON.parse(_query.content[0].content)?.data?.xwa2_newsletter || 
                   JSON.parse(_query.content[0].content)?.data?.xwa2_newsletter_join_v2 || 
                   JSON.parse(_query.content[0].content)?.data?.xwa2_newsletter_leave_v2 || 
                   JSON.parse(_query.content[0].content)?.data?.xwa2_newsletter_create || 
                   JSON.parse(_query.content[0].content)?.data?.xwa2_newsletter_delete_v2 || 
                   JSON.parse(_query.content[0].content)?.errors || 
                   JSON.parse(_query.content[0].content);
        
        res.thread_metadata ? (res.thread_metadata.host = 'https://mmg.whatsapp.net') : null;
        return res;
      }
    };
    
    // Setup fungsi kirim carousel message
    himmel.sendCarouselMsg = async (jid, body = '', footer = '', cards = [], options = {}) => {
      async function getImageMsg(url) {
        const { imageMessage } = await generateWAMessageContent({ image: { url } }, { upload: himmel.waUploadToServer });
        return imageMessage;
      }
      
      const cardPromises = cards.map(async (a) => {
        const imageMessage = await getImageMsg(a.url);
        return {
          header: {
            imageMessage: imageMessage,
            hasMediaAttachment: true
          },
          body: { text: a.body },
          footer: { text: a.footer },
          nativeFlowMessage: {
            buttons: a.buttons.map(b => ({
              name: b.name,
              buttonParamsJson: JSON.stringify(
                b.buttonParamsJson ? JSON.parse(b.buttonParamsJson) : ''
              )
            }))
          }
        };
      });
      
      const cardResults = await Promise.all(cardPromises);
      
      const msg = await generateWAMessageFromContent(jid, {
        viewOnceMessage: {
          message: {
            messageContextInfo: {
              deviceListMetadata: {},
              deviceListMetadataVersion: 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              body: proto.Message.InteractiveMessage.Body.create({ text: body }),
              footer: proto.Message.InteractiveMessage.Footer.create({ text: footer }),
              carouselMessage: proto.Message.InteractiveMessage.CarouselMessage.create({
                cards: cardResults,
                messageVersion: 1
              })
            })
          }
        }
      }, {});
      
      const hasil = await himmel.relayMessage(msg.key.remoteJid, msg.message, { messageId: msg.key.id });
      return hasil;
    };
    
    // Setup mode public/private
    if (himmel.user && himmel.user.id) {
      const botNumber = himmel.decodeJid(himmel.user.id);
      if (global.db?.set[botNumber]) {
        himmel.public = global.db.set[botNumber].public;
      } else {
        himmel.public = true;
      }
    } else {
      himmel.public = true;
    }
    
    return himmel;
  } catch (error) {
    console.error('❌ Error dalam Solving:', error.message);
    throw error;
  }
}

// === Fungsi Serialisasi Pesan ===
/**
 * Serialisasi objek pesan untuk memudahkan penggunaan
 * @param {Object} himmel - Instance koneksi WhatsApp
 * @param {Object} msg - Objek pesan
 * @param {Object} store - Store data
 * @returns {Object} Objek pesan yang telah diserialisasi
 */
async function Serialize(himmel, msg, store) {
  try {
    const botLid = himmel.decodeJid(himmel.user.lid);
    const botNumber = himmel.decodeJid(himmel.user.id);
    const m = { ...msg };
    
    if (!m) return m;
    
    // Serialisasi key
    if (m.key) {
      m.id = m.key.id;
      m.chat = m.key.remoteJid;
      m.fromMe = m.key.fromMe;
      m.isBot = ['HSK', 'BAE', 'B1E', '3EB0', 'B24E', 'WA'].some(a => m.id.startsWith(a) && [12, 16, 20, 22, 40].includes(m.id.length)) || 
                /(.)\1{5,}|[^a-zA-Z0-9]|[^0-9A-F]/.test(m.id) || false;
      m.isGroup = m.chat.endsWith('@g.us');
      
      if (!m.isGroup && m.chat.endsWith('@lid')) {
        m.chat = himmel.findJidByLid(m.chat, store) || m.chat;
      }
      
      m.sender = himmel.decodeJid(m.fromMe && himmel.user.id || m.key.participant || m.chat || '');
      
      // Serialisasi untuk pesan grup
      if (m.isGroup) {
        if (!store.groupMetadata) {
          store.groupMetadata = await himmel.groupFetchAllParticipating().catch(e => ({}));
        }
        
        let metadata = store.groupMetadata[m.chat] ? 
                      store.groupMetadata[m.chat] : 
                      (store.groupMetadata[m.chat] = await himmel.groupMetadata(m.chat).catch(e => ({})));
        
        if (!metadata) {
          metadata = await himmel.groupMetadata(m.chat).catch(e => ({}));
          store.groupMetadata[m.chat] = metadata;
        }
        
        m.metadata = metadata;
        m.metadata.size = (metadata.participants || []).length;
        
        // Penanganan addressing mode LID
        if (metadata.addressingMode === 'lid') {
          const participant = metadata.participants.find(a => a.lid === m.sender);
          m.key.participant = m.sender = participant?.id || m.sender;
          m.metadata.owner = m.metadata?.participants?.find(p => p.lid === m.metadata.owner)?.id || m.metadata.owner;
          m.metadata.subjectOwner = m.metadata?.participants?.find(p => p.lid === m.metadata.subjectOwner)?.id || m.metadata.subjectOwner;
          store.contacts[m.sender] = { 
            ...store.contacts[m.sender], 
            id: m.sender, 
            lid: m.fromMe && himmel.user.lid || participant?.lid || m.sender, 
            name: m.pushName 
          };
        }
        
        m.admins = m.metadata.participants ? 
                  (m.metadata.participants.reduce((a, b) => (b.admin ? a.push({ id: b.id, admin: b.admin }) : [...a]) && a, [])) : 
                  [];
        m.isAdmin = m.admins?.some((b) => b.id === m.sender) || false;
        m.participant = m.key.participant;
        m.isBotAdmin = !!m.admins?.find((member) => [botNumber, botLid].includes(member.id)) || false;
      }
    }
    
    // Serialisasi message
    if (m.message) {
      m.type = getContentType(m.message) || Object.keys(m.message)[0];
      m.msg = (/viewOnceMessage|viewOnceMessageV2Extension|editedMessage|ephemeralMessage/i.test(m.type) ? 
              m.message[m.type].message[getContentType(m.message[m.type].message)] : 
              (extractMessageContent(m.message[m.type]) || m.message[m.type]));
      
      m.body = m.message?.conversation || 
              m.msg?.text || 
              m.msg?.conversation || 
              m.msg?.caption || 
              m.msg?.selectedButtonId || 
              m.msg?.singleSelectReply?.selectedRowId || 
              m.msg?.selectedId || 
              m.msg?.contentText || 
              m.msg?.selectedDisplayText || 
              m.msg?.title || 
              m.msg?.name || '';
      
      m.mentionedJid = m.msg?.contextInfo?.mentionedJid || [];
      m.text = m.msg?.text || 
              m.msg?.caption || 
              m.message?.conversation || 
              m.msg?.contentText || 
              m.msg?.selectedDisplayText || 
              m.msg?.title || '';
      
      m.prefix = /^[Â°â¢ÏÃ·ÃÂ¶â£Â¢â¬Â¥Â®â¢+â_=|~!?@#$%^&.Â©^]/gi.test(m.body) ? 
                m.body.match(/^[Â°â¢ÏÃ·ÃÂ¶â£Â¢â¬Â¥Â®â¢+â_=|~!?@#$%^&.Â©^]/gi)[0] : 
                /[\uD800-\uDBFF][\uDC00-\uDFFF]/gi.test(m.body) ? 
                m.body.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/gi)[0] : '';
      
      m.command = m.body && m.body.replace(m.prefix, '').trim().split(/ +/).shift();
      m.args = m.body?.trim().replace(new RegExp("^" + m.prefix?.replace(/[.*=+:\-?^${}()|[\]\\]|\s/g, '\\$&'), 'i'), '')
                  .replace(m.command, '').split(/ +/).filter(a => a) || [];
      
      m.device = getDevice(m.id);
      m.expiration = m.msg?.contextInfo?.expiration || 
                    m?.metadata?.ephemeralDuration || 
                    store?.messages?.[m.chat]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0;
      
      m.timestamp = (typeof m.messageTimestamp === "number" ? m.messageTimestamp : 
                    m.messageTimestamp.low ? m.messageTimestamp.low : 
                    m.messageTimestamp.high) || m.msg.timestampMs * 1000;
      
      m.isMedia = !!m.msg?.mimetype || !!m.msg?.thumbnailDirectPath;
      
      // Serialisasi media
      if (m.isMedia) {
        m.mime = m.msg?.mimetype;
        m.size = m.msg?.fileLength;
        m.height = m.msg?.height || '';
        m.width = m.msg?.width || '';
        
        if (/webp/i.test(m.mime)) {
          m.isAnimated = m.msg?.isAnimated;
        }
      }
      
      m.quoted = m.msg?.contextInfo?.quotedMessage || null;
      
      // Serialisasi quoted message
      if (m.quoted) {
        m.quoted.message = extractMessageContent(m.msg?.contextInfo?.quotedMessage);
        m.quoted.type = getContentType(m.quoted.message) || Object.keys(m.quoted.message)[0];
        m.quoted.id = m.msg.contextInfo.stanzaId;
        m.quoted.device = getDevice(m.quoted.id);
        m.quoted.chat = m.msg.contextInfo.remoteJid || m.chat;
        m.quoted.isBot = m.quoted.id ? 
                        ['HSK', 'BAE', 'B1E', '3EB0', 'B24E', 'WA'].some(a => m.quoted.id.startsWith(a) && [12, 16, 20, 22, 40].includes(m.quoted.id.length)) || 
                        /(.)\1{5,}|[^a-zA-Z0-9]|[^0-9A-F]/.test(m.quoted.id) : 
                        false;
        
        if (m.msg?.contextInfo?.participant?.endsWith('@lid')) {
          m.msg.contextInfo.participant = m?.metadata?.participants?.find(a => a.lid === m.msg.contextInfo.participant)?.id || 
                                        m.msg.contextInfo.participant;
        }
        
        m.quoted.sender = himmel.decodeJid(m.msg.contextInfo.participant);
        m.quoted.fromMe = m.quoted.sender === himmel.decodeJid(himmel.user.id);
        m.quoted.text = m.quoted.caption || 
                       m.quoted.conversation || 
                       m.quoted.contentText || 
                       m.quoted.selectedDisplayText || 
                       m.quoted.title || '';
        m.quoted.msg = extractMessageContent(m.quoted.message[m.quoted.type]) || m.quoted.message[m.quoted.type];
        m.quoted.mentionedJid = m.quoted?.msg?.contextInfo?.mentionedJid || [];
        m.quoted.body = m.quoted.msg?.text || 
                       m.quoted.msg?.caption || 
                       m.quoted?.message?.conversation || 
                       m.quoted.msg?.selectedButtonId || 
                       m.quoted.msg?.singleSelectReply?.selectedRowId || 
                       m.quoted.msg?.selectedId || 
                       m.quoted.msg?.contentText || 
                       m.quoted.msg?.selectedDisplayText || 
                       m.quoted.msg?.title || 
                       m.quoted?.msg?.name || '';
        
        m.getQuotedObj = async () => {
          if (!m.quoted.id) return false;
          let q = await store.loadMessage(m.chat, m.quoted.id, himmel);
          return await Serialize(himmel, q, store);
        };
        
        m.quoted.key = {
          remoteJid: m.msg?.contextInfo?.remoteJid || m.chat,
          participant: m.quoted.sender,
          fromMe: areJidsSameUser(himmel.decodeJid(m.msg?.contextInfo?.participant), himmel.decodeJid(himmel?.user?.id)),
          id: m.msg?.contextInfo?.stanzaId
        };
        
        m.quoted.isGroup = m.quoted.chat.endsWith('@g.us');
        m.quoted.mentions = m.quoted.msg?.contextInfo?.mentionedJid || [];
        m.quoted.body = m.quoted.msg?.text || 
                       m.quoted.msg?.caption || 
                       m.quoted?.message?.conversation || 
                       m.quoted.msg?.selectedButtonId || 
                       m.quoted.msg?.singleSelectReply?.selectedRowId || 
                       m.quoted.msg?.selectedId || 
                       m.quoted.msg?.contentText || 
                       m.quoted.msg?.selectedDisplayText || 
                       m.quoted.msg?.title || 
                       m.quoted?.msg?.name || '';
        
        m.quoted.prefix = /^[Â°â¢ÏÃ·ÃÂ¶â£Â¢â¬Â¥Â®â¢+â_=|~!?@#$%^&.Â©^]/gi.test(m.quoted.body) ? 
                         m.quoted.body.match(/^[Â°â¢ÏÃ·ÃÂ¶â£Â¢â¬Â¥Â®â¢+â_=|~!?@#$%^&.Â©^]/gi)[0] : 
                         /[\uD800-\uDBFF][\uDC00-\uDFFF]/gi.test(m.quoted.body) ? 
                         m.quoted.body.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/gi)[0] : '';
        
        m.quoted.command = m.quoted.body && m.quoted.body.replace(m.quoted.prefix, '').trim().split(/ +/).shift();
        m.quoted.isMedia = !!m.quoted.msg?.mimetype || !!m.quoted.msg?.thumbnailDirectPath;
        
        // Serialisasi quoted media
        if (m.quoted.isMedia) {
          m.quoted.fileSha256 = m.quoted[m.quoted.type]?.fileSha256 || '';
          m.quoted.mime = m.quoted.msg?.mimetype;
          m.quoted.size = m.quoted.msg?.fileLength;
          m.quoted.height = m.quoted.msg?.height || '';
          m.quoted.width = m.quoted.msg?.width || '';
          
          if (/webp/i.test(m.quoted.mime)) {
            m.quoted.isAnimated = m?.quoted?.msg?.isAnimated || false;
          }
        }
        
        m.quoted.fakeObj = proto.WebMessageInfo.create({
          key: {
            remoteJid: m.quoted.chat,
            fromMe: m.quoted.fromMe,
            id: m.quoted.id
          },
          message: m.quoted,
          ...(m.isGroup ? { participant: m.quoted.sender } : {})
        });
        
        m.quoted.download = () => himmel.downloadMediaMessage(m.quoted);
        m.quoted.delete = () => {
          himmel.sendMessage(m.quoted.chat, {
            delete: {
              remoteJid: m.quoted.chat,
              fromMe: m.isBotAdmins ? false : true,
              id: m.quoted.id,
              participant: m.quoted.sender
            }
          });
        };
      }
    }
    
    // Fungsi-fungsi tambahan
    m.download = () => himmel.downloadMediaMessage(m);
    m.copy = () => Serialize(himmel, proto.WebMessageInfo.create(proto.WebMessageInfo.toObject(m)));
    m.react = (u) => himmel.sendMessage(m.chat, { react: { text: u, key: m.key }});
    
    m.reply = async (content, options = {}) => {
      const { 
        quoted = m, 
        chat = m.chat, 
        caption = '', 
        ephemeralExpiration = m.expiration || 
                             m?.metadata?.ephemeralDuration || 
                             store?.messages[m.chat]?.array?.slice(-1)[0]?.metadata?.ephemeralDuration || 0, 
        mentions = (typeof content === 'string' || typeof content.text === 'string' || typeof content.caption === 'string') ? 
                  [...(content.text || content.caption || content).matchAll(/@(\d{0,16})/g)].map(v => v[1] + '@s.whatsapp.net') : 
                  [], 
        ...validate 
      } = options;
      
      if (typeof content === 'object') {
        return himmel.sendMessage(chat, content, { ...options, quoted, ephemeralExpiration });
      } else if (typeof content === 'string') {
        try {
          if (/^https?:\/\//.test(content)) {
            const data = await axios.get(content, { responseType: 'arraybuffer' });
            const mime = data.headers['content-type'] || (await FileType.fromBuffer(data.data)).mime;
            
            if (/gif|image|video|audio|pdf|stream/i.test(mime)) {
              return himmel.sendMedia(chat, data.data, '', caption, quoted, content);
            } else {
              return himmel.sendMessage(chat, { text: content, mentions, ...options }, { quoted, ephemeralExpiration });
            }
          } else {
            return himmel.sendMessage(chat, { text: content, mentions, ...options }, { quoted, ephemeralExpiration });
          }
        } catch (e) {
          return himmel.sendMessage(chat, { text: content, mentions, ...options }, { quoted, ephemeralExpiration });
        }
      }
    };
    
    return m;
  } catch (error) {
    console.error('❌ Error dalam Serialize:', error.message);
    throw error;
  }
}

// === Export Module ===
module.exports = { 
  GroupUpdate, 
  GroupParticipantsUpdate, 
  LoadDataBase, 
  MessagesUpsert, 
  Solving 
};

// === Hot Reload untuk Development ===
let file = require.resolve(__filename);
fs.watchFile(file, () => {
  try {
    fs.unwatchFile(file);
    console.log(chalk.redBright(`Update ${__filename}`));
    delete require.cache[file];
    require(file);
  } catch (error) {
    console.error('❌ Error dalam hot reload:', error.message);
  }
});