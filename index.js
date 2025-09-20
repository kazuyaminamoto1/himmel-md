/**
 * Aplikasi WhatsApp Bot dengan Baileys
 * @author: Himm3l
 * @description: Kode utama untuk menjalankan bot WhatsApp menggunakan library Baileys
 */

// === Pemuatan Modul dan Konfigurasi Awal ===
console.clear();
require('./settings');
const fs = require('fs');
const os = require('os');
const pino = require('pino');
const path = require('path');
const axios = require('axios');
const chalk = require('chalk');
const readline = require('readline');
const express = require('express');
const { Boom } = require('@hapi/boom');
const qrcode = require('qrcode-terminal');
const NodeCache = require('node-cache');
const { toBuffer } = require('qrcode');
const { exec, spawn, execSync } = require('child_process');
const { parsePhoneNumber } = require('awesome-phonenumber');

const {
  default: WAConnection,
  useMultiFileAuthState,
  Browsers,
  DisconnectReason,
  makeCacheableSignalKeyStore,
  fetchLatestBaileysVersion,
  proto,
  jidNormalizedUser,
  getAggregateVotesInPollMessage
} = require('baileys');

// === Pemuatan Modul Internal ===
const { dataBase } = require('./src/database');
const { GroupParticipantsUpdate, MessagesUpsert, Solving } = require('./src/message');
const { 
  isUrl, 
  generateMessageTag, 
  getBuffer, 
  getSizeMedia, 
  fetchJson, 
  assertInstalled, 
  sleep 
} = require('./lib/function');

// === Konfigurasi Global ===
const pairingCode = process.argv.includes('--qr') 
  ? false 
  : process.argv.includes('--pairing-code') || global.pairing_code;

const rl = readline.createInterface({ 
  input: process.stdin, 
  output: process.stdout 
});

const question = (text) => new Promise((resolve) => rl.question(text, resolve));
let pairingStarted = false;
let phoneNumber;

// === Inisialisasi Express Server ===
const app = express();
const port = process.env.PORT || 3000;

// Middleware untuk parsing JSON
app.use(express.json());
// Menyajikan file statis dari folder 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Route untuk mendapatkan status viewers
app.get('/api/status', (req, res) => {
  try {
    const statusData = JSON.parse(fs.readFileSync('./status_viewers.json', 'utf8'));
    res.json(statusData);
  } catch (error) {
    console.error('Error reading status file:', error);
    res.status(500).json({ error: 'Failed to read status data' });
  }
});

// Route untuk halaman utama
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// === Fungsi Utilitas ===
/**
 * Mendapatkan nama pengguna sistem
 * @returns {string} Nama pengguna sistem
 */
const getUserInfoSystem = () => {
  try {
    return os.userInfo().username;
  } catch (error) {
    return process.env.USER || process.env.USERNAME || 'unknown';
  }
};

/**
 * Fungsi untuk melakukan fetch API dengan konfigurasi yang fleksibel
 * @param {string} path - Path API
 * @param {Object} query - Parameter query
 * @param {Object} options - Opsi tambahan
 * @returns {Promise<Object>} Data dari API
 */
global.fetchApi = async (path = '/', query = {}, options) => {
  try {
    const baseUrl = options?.name || options 
      ? (global.APIs[options?.name || options] || options?.name || options)
      : (global.APIs['hitori'] || '');

    const url = baseUrl + path + (query ? '?' + new URLSearchParams(Object.entries({ ...query })).toString() : '');
    
    const headers = (options?.name || options) 
      ? {} 
      : { 
          'accept': 'application/json', 
          'x-api-key': global.APIKeys[global.APIs['hitori']] 
        };

    const { data } = await axios.get(url, { headers });
    return data;
  } catch (error) {
    console.error('Error dalam fetchApi:', error.message);
    throw error;
  }
};

// === Inisialisasi Database dan Cache ===
const storeDB = dataBase(global.tempatStore);
const database = dataBase(global.tempatDB);
const msgRetryCounterCache = new NodeCache();

// === Validasi Dependensi Eksternal ===
try {
  assertInstalled(
    process.platform === 'win32' ? 'where ffmpeg' : 'command -v ffmpeg', 
    'FFmpeg', 
    0
  );
  console.log(chalk.greenBright('✅  Semua dependensi eksternal telah terpenuhi'));
} catch (error) {
  console.error(chalk.redBright('❌  Dependensi tidak terpenuhi:'), error.message);
  process.exit(1);
}

// === Menampilkan Informasi Sistem ===
console.log(chalk.green.bold(`╔═════[${`${chalk.cyan(getUserInfoSystem())}@${chalk.cyan(os.hostname())}`}]═════`));

const printSystemInfo = (label, value) => 
  console.log(`${chalk.green.bold('║')} ${chalk.cyan.bold(label.padEnd(16))}${chalk.yellow.bold(':')} ${value}`);

printSystemInfo('Sistem Operasi', `${os.platform()} ${os.release()} ${os.arch()}`);
printSystemInfo('Waktu Aktif', `${Math.floor(os.uptime() / 3600)} jam ${Math.floor((os.uptime() % 3600) / 60)} menit`);
printSystemInfo('Shell', process.env.SHELL || process.env.COMSPEC || 'unknown');
printSystemInfo('CPU', os.cpus()[0]?.model.trim() || 'unknown');
printSystemInfo('Memori', `${(os.freemem()/1024/1024).toFixed(0)} MiB / ${(os.totalmem()/1024/1024).toFixed(0)} MiB`);
printSystemInfo('Versi Script', `v${require('./package.json').version}`);
printSystemInfo('Node.js', process.version);
printSystemInfo('Baileys', `v${require('./package.json').dependencies.baileys}`);
printSystemInfo('Tanggal & Waktu', new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }));

console.log(chalk.green.bold('╚' + ('═'.repeat(30))));

// === Fungsi Koneksi Utama ===
/**
 * Fungsi untuk menghubungkan ke WhatsApp
 * @returns {Promise<Object>} Instance koneksi WhatsApp
 */
async function connectToWhatsApp() {
  try {
    // === Inisialisasi State Autentikasi ===
    const { state, saveCreds } = await useMultiFileAuthState('session');
    const { version, isLatest } = await fetchLatestBaileysVersion();
    const logger = pino({ level: 'silent' });

    // === Inisialisasi Database ===
    await initializeDatabase();

    // === Konfigurasi Store ===
    store.loadMessage = function (remoteJid, id) {
      const messages = store.messages?.[remoteJid]?.array;
      if (!messages) return null;
      return messages.find(msg => msg?.key?.id === id) || null;
    };

    // === Fungsi untuk Mendapatkan Pesan ===
    const getMessage = async (key) => {
      if (store) {
        const msg = await store.loadMessage(key.remoteJid, key.id);
        return msg?.message || { conversation: null };
      }
      return { conversation: null };
    };

    // === Konfigurasi Koneksi WhatsApp ===
    const himmel = WAConnection({
      logger,
      getMessage,
      syncFullHistory: true,
      maxMsgRetryCount: 15,
      msgRetryCounterCache,
      retryRequestDelayMs: 10,
      defaultQueryTimeoutMs: 0,
      connectTimeoutMs: 60000,
      browser: Browsers.ubuntu('Chrome'),
      generateHighQualityLinkPreview: true,
      shouldSyncHistoryMessage: (msg) => {
        console.log(`\x1b[32mMemuat Chat [${msg.progress || 0}%]\x1b[39m`);
        return !!msg.syncType;
      },
      transactionOpts: {
        maxCommitRetries: 10,
        delayBetweenTriesMs: 10,
      },
      appStateMacVerification: {
        patch: true,
        snapshot: true,
      },
      auth: {
        creds: state.creds,
        keys: makeCacheableSignalKeyStore(state.keys, logger),
      }
    });

    // === Penanganan Pairing Code ===
    if (pairingCode && !phoneNumber && !himmel.authState.creds.registered) {
      await handlePairingCode(himmel);
    }

    // === Inisialisasi Solving ===
    await Solving(himmel, store);

    // === Event Listeners ===
    setupEventListeners(himmel, saveCreds);

    return himmel;

  } catch (error) {
    console.error(chalk.redBright('❌  Error dalam koneksi ke WhatsApp:'), error.message);
    process.exit(1);
  }
}

// === Fungsi Pendukung ===
/**
 * Inisialisasi database
 */
async function initializeDatabase() {
  try {
    const loadData = await database.read();
    const storeLoadData = await storeDB.read();

    // Inisialisasi database utama
    if (!loadData || Object.keys(loadData).length === 0) {
      global.db = {
        hit: {},
        set: {},
        cmd: {},
        store: {},
        users: {},
        game: {},
        groups: {},
        database: {},
        premium: [],
        sewa: [],
        ...(loadData || {}),
      };
      await database.write(global.db);
    } else {
      global.db = loadData;
    }

    // Inisialisasi store
    if (!storeLoadData || Object.keys(storeLoadData).length === 0) {
      global.store = {
        contacts: {},
        presences: {},
        messages: {},
        groupMetadata: {},
        ...(storeLoadData || {}),
      };
      await storeDB.write(global.store);
    } else {
      global.store = storeLoadData;
    }

    // Interval penyimpanan otomatis
    setInterval(async () => {
      if (global.db) await database.write(global.db);
      if (global.store) await storeDB.write(global.store);
    }, 30 * 1000);

  } catch (error) {
    console.error(chalk.redBright('❌  Error dalam inisialisasi database:'), error.message);
    throw error;
  }
}

/**
 * Penanganan pairing code
 * @param {Object} himmel - Instance koneksi WhatsApp
 */
async function handlePairingCode(himmel) {
  async function getPhoneNumber() {
    try {
      phoneNumber = global.number_bot 
        ? global.number_bot 
        : process.env.BOT_NUMBER || await question('Silakan masukkan nomor WhatsApp Anda : ');
      
      phoneNumber = phoneNumber.replace(/[^0-9]/g, '');

      if (!parsePhoneNumber('+' + phoneNumber).valid && phoneNumber.length < 6) {
        console.log(chalk.bgBlack(
          chalk.redBright('Mulailah dengan kode negara WhatsApp Anda') + 
          chalk.whiteBright(',') + 
          chalk.greenBright(' Contoh : 62xxx')
        ));
        await getPhoneNumber();
      }
    } catch (error) {
      console.error('Error dalam mendapatkan nomor telepon:', error.message);
      throw error;
    }
  }

  try {
    await getPhoneNumber();
    await exec(`rm -rf ./${sessionName}/*`);
    console.log('Nomor telepon berhasil diambil. Menunggu koneksi...\n' + chalk.blueBright('Perkiraan waktu: sekitar 2 ~ 5 menit'));
  } catch (error) {
    console.error('Error dalam penanganan pairing code:', error.message);
  }
}

/**
 * Setup event listeners
 * @param {Object} himmel - Instance koneksi WhatsApp
 * @param {Function} saveCreds - Fungsi untuk menyimpan kredensial
 */
function setupEventListeners(himmel, saveCreds) {
  // Event: Update kredensial
  himmel.ev.on('creds.update', saveCreds);

  // Event: Update koneksi
  himmel.ev.on('connection.update', async (update) => {
    const { qr, connection, lastDisconnect, isNewLogin, receivedPendingNotifications } = update;
    
    try {
      if (!himmel.authState.creds.registered) {
        console.log('Status Koneksi: ', connection || false);
      }

      // Penanganan pairing code
      if ((connection === 'connecting' || !!qr) && 
          pairingCode && 
          phoneNumber && 
          !himmel.authState.creds.registered && 
          !pairingStarted) {
        
        setTimeout(async () => {
          try {
            pairingStarted = true;
            console.log('Meminta Kode Pairing...');
            let code = await himmel.requestPairingCode(phoneNumber);
            console.log(
              chalk.blue('Kode Pairing Anda :'), 
              chalk.green(code), 
              '\n', 
              chalk.yellow('Berlaku selama 15 detik')
            );
          } catch (error) {
            console.error('Error dalam permintaan pairing code:', error.message);
          }
        }, 3000);
      }

      // Penanganan putus koneksi
      if (connection === 'close') {
        await handleConnectionClose(himmel, lastDisconnect);
      }

      // Penanganan koneksi berhasil
      if (connection === 'open') {
        await handleConnectionOpen(himmel);
      }

      // Penanganan QR Code
      if (qr) {
        if (!pairingCode) {
          qrcode.generate(qr, { small: true });
        }
      }

      // Penanganan login baru
      if (isNewLogin) {
        console.log(chalk.green('Deteksi login perangkat baru...'));
      }

      // Penanganan notifikasi tertunda
      if (receivedPendingNotifications === 'true') {
        console.log('Mohon tunggu sekitar 1 menit...');
        himmel.ev.flush();
      }

    } catch (error) {
      console.error('Error dalam penanganan update koneksi:', error.message);
    }
  });

  // Event: Update kontak
  himmel.ev.on('contacts.update', (update) => {
    try {
      for (let contact of update) {
        let trueJid;
        if (!trueJid) continue;
        
        if (contact.id.endsWith('@lid')) {
          trueJid = himmel.findJidByLid(contact.id, store);
        } else {
          trueJid = jidNormalizedUser(contact.id);
        }
        
        store.contacts[trueJid] = {
          ...store.contacts[trueJid],
          id: trueJid,
          name: contact.notify
        };
        
        if (contact.id.endsWith('@lid')) {
          store.contacts[trueJid].lid = jidNormalizedUser(contact.id);
        }
      }
    } catch (error) {
      console.error('Error dalam update kontak:', error.message);
    }
  });

  // Event: Panggilan masuk
  himmel.ev.on('call', async (call) => {
    try {
      let botNumber = await himmel.decodeJid(himmel.user.id);
      if (global.db?.set[botNumber]?.anticall) {
        for (let id of call) {
          if (id.status === 'offer') {
            let msg = await himmel.sendMessage(id.from, { 
              text: `Saat Ini, Kami Tidak Dapat Menerima Panggilan ${id.isVideo ? 'Video' : 'Suara'}.\nJika @${id.from.split('@')[0]} Memerlukan Bantuan, Silakan Hubungi Owner :)`, 
              mentions: [id.from]
            });
            await himmel.sendContact(id.from, global.owner, msg);
            await himmel.rejectCall(id.id, id.from);
          }
        }
      }
    } catch (error) {
      console.error('Error dalam penanganan panggilan:', error.message);
    }
  });

  // Event: Pesan masuk
  himmel.ev.on('messages.upsert', async (message) => {
    try {
      await MessagesUpsert(himmel, message, store);
    } catch (error) {
      console.error('Error dalam penanganan pesan masuk:', error.message);
    }
  });

  // Event: Update peserta grup
  himmel.ev.on('group-participants.update', async (update) => {
    try {
      await GroupParticipantsUpdate(himmel, update, store);
    } catch (error) {
      console.error('Error dalam update peserta grup:', error.message);
    }
  });

  // Event: Update grup
  himmel.ev.on('groups.update', (update) => {
    try {
      for (const group of update) {
        if (store.groupMetadata[group.id]) {
          Object.assign(store.groupMetadata[group.id], group);
        } else {
          store.groupMetadata[group.id] = group;
        }
      }
    } catch (error) {
      console.error('Error dalam update grup:', error.message);
    }
  });

  // Event: Update presensi
  himmel.ev.on('presence.update', ({ id, presences: update }) => {
    try {
      store.presences[id] = store.presences?.[id] || {};
      Object.assign(store.presences[id], update);
    } catch (error) {
      console.error('Error dalam update presensi:', error.message);
    }
  });

  // Interval update status ketersediaan
  setInterval(async () => {
    try {
      if (himmel?.user?.id) {
        await himmel.sendPresenceUpdate('unavailable', himmel.decodeJid(himmel.user.id)).catch(e => {});
      }
    } catch (error) {
      console.error('Error dalam update presensi otomatis:', error.message);
    }
  }, 10 * 60 * 1000);
}

/**
 * Penanganan koneksi yang terputus
 * @param {Object} himmel - Instance koneksi WhatsApp
 * @param {Object} lastDisconnect - Informasi putus koneksi terakhir
 */
async function handleConnectionClose(himmel, lastDisconnect) {
  const reason = new Boom(lastDisconnect?.error)?.output.statusCode;
  
  const reconnectMessages = {
    [DisconnectReason.connectionLost]: 'Koneksi ke Server Terputus, Mencoba Menghubungkan Ulang...',
    [DisconnectReason.connectionClosed]: 'Koneksi Ditutup, Mencoba Menghubungkan Ulang...',
    [DisconnectReason.restartRequired]: 'Restart Diperlukan...',
    [DisconnectReason.timedOut]: 'Koneksi Timeout, Mencoba Menghubungkan Ulang...',
    [DisconnectReason.badSession]: 'Hapus Sesi dan Scan Ulang...',
    [DisconnectReason.connectionReplaced]: 'Tutup Sesi Saat Ini Terlebih Dahulu...',
    [DisconnectReason.loggedOut]: 'Scan Ulang dan Jalankan...',
    [DisconnectReason.forbidden]: 'Koneksi Gagal, Scan Ulang dan Jalankan...',
    [DisconnectReason.multideviceMismatch]: 'Scan Ulang...'
  };

  if (reconnectMessages[reason]) {
    console.log(chalk.yellow(reconnectMessages[reason]));
    
    switch (reason) {
      case DisconnectReason.badSession:
      case DisconnectReason.loggedOut:
      case DisconnectReason.forbidden:
      case DisconnectReason.multideviceMismatch:
        exec(`rm -rf ./${sessionName}/*`);
        if (reason === DisconnectReason.multideviceMismatch) {
          process.exit(0);
        } else {
          process.exit(1);
        }
        break;
      case DisconnectReason.restartRequired:
        connectToWhatsApp();
        break;
      case DisconnectReason.connectionLost:
      case DisconnectReason.connectionClosed:
      case DisconnectReason.timedOut:
        connectToWhatsApp();
        break;
    }
  } else {
    himmel.end(`Alasan Putus Koneksi Tidak Dikenal : ${reason}`);
  }
}

/**
 * Penanganan koneksi yang berhasil dibuka
 * @param {Object} himmel - Instance koneksi WhatsApp
 */
async function handleConnectionOpen(himmel) {
  try {
    console.log('Terhubung ke : ' + JSON.stringify(himmel.user, null, 2));
    let botNumber = await himmel.decodeJid(himmel.user.id);
    
    if (global.db?.set[botNumber] && !global.db?.set[botNumber]?.join) {
      if (my.ch.length > 0 && my.ch.includes('@newsletter')) {
        if (my.ch) {
          await himmel.newsletterMsg(my.ch, { type: 'follow' }).catch(e => {});
        }
        db.set[botNumber].join = true;
      }
    }
  } catch (error) {
    console.error('Error dalam penanganan koneksi terbuka:', error.message);
  }
}

// === Inisialisasi Aplikasi ===
// Start Express server
app.listen(port, () => {
  console.log(chalk.green(`🚀 Express server running at http://localhost:${port}`));
});

connectToWhatsApp().catch(error => {
  console.error(chalk.redBright('❌  Error fatal dalam inisialisasi aplikasi:'), error.message);
  process.exit(1);
});

// === Penanganan Graceful Shutdown ===
/**
 * Fungsi untuk pembersihan sebelum keluar
 * @param {string} signal - Sinyal yang diterima
 */
const cleanup = async (signal) => {
  try {
    console.log(`Menerima sinyal ${signal}. Menyimpan database...`);
    
    if (global.db) await database.write(global.db);
    if (global.store) await storeDB.write(global.store);
    
    console.log('Database berhasil disimpan. Aplikasi ditutup.');
    process.exit(0);
  } catch (error) {
    console.error('Error dalam proses cleanup:', error.message);
    process.exit(1);
  }
};

// === Event Listeners untuk Shutdown ===
process.on('SIGINT', () => cleanup('SIGINT'));
process.on('SIGTERM', () => cleanup('SIGTERM'));
process.on('exit', () => cleanup('exit'));

// === Hot Reload untuk Development ===
setInterval(() => {}, 1000 * 60 * 10);
let file = require.resolve(__filename);

fs.watchFile(file, () => {
  try {
    fs.unwatchFile(file);
    console.log(chalk.redBright(`Update ${__filename}`));
    delete require.cache[file];
    require(file);
  } catch (error) {
    console.error('Error dalam hot reload:', error.message);
  }
});