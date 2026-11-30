const get = id => document.getElementById(id);
const role = new URLSearchParams(location.search).get('role');
const isHost = role === 'magician';
const isGuest = role === 'spectator';
const imageKey = 'aura-swap.magician-screenshot';
const maxImage = 2_000_030;
const fragmentSize = 12_000;
let peer;
let connection;
let ownImage;
let incoming = '';
let waitingTimer;
let controlsTimer;
let revealTimer;
let synced = false;
let otherReady = false;
let armed = false;
let revealScheduled = false;
let stopped = false;
let offset = 0;
let pingAt;

const status = message => { get('status').textContent = message; };

function notice(message) {
  get('notice').textContent = message;
  get('notice').hidden = !message;
}

function closeWith(message) {
  if (stopped) return;
  stopped = true;
  clearTimeout(waitingTimer);
  clearTimeout(revealTimer);
  clearTimeout(controlsTimer);
  peer?.destroy();
  for (const id of ['stage', 'pairing', 'upload', 'join', 'setup']) get(id).hidden = true;
  for (const id of ['before']) get(id).removeAttribute('src');
  ownImage = undefined;
  incoming = '';
  status(message);
  const retry = document.createElement('a');
  retry.href = location.pathname + location.search;
  retry.textContent = 'Start again';
  get('status').after(retry);
}

async function prepareImage(file) {
  const image = new Image();
  const url = URL.createObjectURL(file);
  try {
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 2400 / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.88, 0.72, 0.55]) {
      const data = canvas.toDataURL('image/jpeg', quality);
      if (data.startsWith('data:image/jpeg;base64,') && data.length <= maxImage) return data;
    }
    throw new Error('Choose a smaller screenshot.');
  } finally {
    URL.revokeObjectURL(url);
  }
}

function sendImage() {
  for (let i = 0; i < ownImage.length; i += fragmentSize) {
    connection.send({ type: 'chunk', value: ownImage.slice(i, i + fragmentSize) });
  }
  connection.send({ type: 'image' });
}

async function showScreens(image) {
  if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(image)) throw new Error('Invalid screenshot.');
  const before = get('before');
  before.src = image;
  await before.decode();
  if (stopped) return;
  get('stage').hidden = false;
}

function scheduleReveal(wait) {
  if (revealScheduled) return;
  revealScheduled = true;
  get('trigger').hidden = true;
  get('exit').hidden = true;
  revealTimer = setTimeout(() => {
    const closeRequest = new Event('transpositionclose', { cancelable: true });
    if (window.dispatchEvent(closeRequest)) {
      notice('Swipe up or press Home to reveal your Home Screen.');
    }
  }, Math.max(0, wait));
}

function armIfReady() {
  armed = isHost && otherReady && synced;
  get('trigger').disabled = !armed;
  if (armed) {
    clearTimeout(waitingTimer);
    notice('');
  }
}

async function receive(message) {
  if (!message || typeof message !== 'object' || stopped) return;
  switch (message.type) {
    case 'chunk':
      if (get('stage').hidden && typeof message.value === 'string' &&
          message.value.length <= fragmentSize && incoming.length + message.value.length <= maxImage) {
        incoming += message.value;
      }
      break;
    case 'image': {
      if (!get('stage').hidden || !ownImage || !incoming) return;
      const image = incoming;
      incoming = '';
      await showScreens(image);
      if (stopped) return;
      if (isHost) {
        notice('Waiting for the spectator’s preview…');
        sendImage();
      } else {
        connection.send({ type: 'ready' });
        if (synced) clearTimeout(waitingTimer);
      }
      break;
    }
    case 'ready':
      if (isHost) {
        otherReady = true;
        armIfReady();
      }
      break;
    case 'ping':
      if (isHost) connection.send({ type: 'pong', now: performance.now() });
      break;
    case 'pong':
      if (isGuest && Number.isFinite(message.now) && pingAt !== undefined && !synced) {
        offset = message.now - (pingAt + performance.now()) / 2;
        synced = true;
        connection.send({ type: 'synced' });
        if (!get('stage').hidden) clearTimeout(waitingTimer);
      }
      break;
    case 'synced':
      if (isHost) {
        synced = true;
        armIfReady();
      }
      break;
    case 'reveal':
      if (isGuest && synced && !get('stage').hidden && Number.isFinite(message.at)) {
        scheduleReveal(message.at - offset - performance.now());
      }
      break;
  }
}

function makePeer(id) {
  const options = { secure: true };
  peer = id ? new Peer(id, options) : new Peer(options);
  peer.on('error', () => closeWith('Couldn’t connect the phones. Start a fresh session and try the same Wi-Fi.'));
}

function attach(channel) {
  connection = channel;
  connection.on('error', () => closeWith('The connection failed. Start a fresh session.'));
  connection.on('close', () => {
    if (!revealScheduled) closeWith('The other phone disconnected.');
  });
  connection.on('data', message => {
    receive(message).catch(() => closeWith('Couldn’t display the screenshot. Start a fresh session.'));
  });
  connection.on('open', () => {
    clearTimeout(waitingTimer);
    waitingTimer = setTimeout(() => closeWith('The screenshot exchange timed out. Start a fresh session.'), 25_000);
    if (isGuest) {
      pingAt = performance.now();
      connection.send({ type: 'ping' });
      sendImage();
    }
  });
}

function triggerSwap() {
  if (!isHost || !armed || revealScheduled || stopped || !connection?.open) return false;
  const wait = 900;
  connection.send({ type: 'reveal', at: performance.now() + wait });
  scheduleReveal(wait);
  return true;
}

if ((isHost || isGuest) && typeof Peer !== 'function') {
  closeWith('The connection library couldn’t load. Check your internet connection and try again.');
} else if (isHost) {
  get('setup').hidden = false;
  try {
    ownImage = localStorage.getItem(imageKey);
  } catch {
    ownImage = null;
  }
  get('saved').hidden = !ownImage;
  get('hostImage').required = !ownImage;

  get('setup').onsubmit = async event => {
    event.preventDefault();
    get('start').disabled = true;
    status('Starting session…');
    try {
      const file = get('hostImage').files[0];
      if (file) {
        ownImage = await prepareImage(file);
        try { localStorage.setItem(imageKey, ownImage); } catch {}
      }
      const code = Array.from(crypto.getRandomValues(new Uint8Array(8)),
        byte => byte.toString(16).padStart(2, '0')).join('');
      makePeer('aura-swap-' + code);
      waitingTimer = setTimeout(() => closeWith('Couldn’t reach the pairing service. Try again.'), 15_000);
      peer.on('open', () => {
        clearTimeout(waitingTimer);
        get('code').value = code.match(/.{4}/g).join(' ');
        get('invite').href = '?role=spectator#' + code;
        get('setup').hidden = true;
        get('pairing').hidden = false;
        status('Waiting for the spectator.');
      });
      peer.on('connection', channel => {
        if (connection) {
          channel.on('open', () => channel.close());
          return;
        }
        waitingTimer = setTimeout(() => closeWith('Couldn’t pair with the spectator. Start a fresh session.'), 20_000);
        attach(channel);
      });
    } catch {
      status('Couldn’t prepare the screenshot. Try another image.');
      get('start').disabled = false;
    }
  };

  get('stage').onclick = event => {
    if (event.target.tagName !== 'IMG' || revealScheduled) return;
    get('trigger').hidden = false;
    get('exit').hidden = false;
    clearTimeout(controlsTimer);
    controlsTimer = setTimeout(() => {
      get('trigger').hidden = true;
      get('exit').hidden = true;
    }, 4000);
  };
  get('trigger').onclick = triggerSwap;
  get('exit').onclick = () => closeWith('Session ended.');
  window.transpositionSwap = triggerSwap;
  document.addEventListener('keydown', event => {
    if (event.code === 'Space' && !get('stage').hidden && !event.repeat && event.target.tagName !== 'BUTTON') {
      event.preventDefault();
      triggerSwap();
    }
  });
} else if (isGuest) {
  let hostCode;
  function useCode() {
    const code = get('sessionCode').value.toLowerCase().replace(/\s/g, '');
    if (!/^[0-9a-f]{16}$/.test(code)) return status('Enter the full session code.');
    hostCode = code;
    get('join').hidden = true;
    get('upload').hidden = false;
    status('');
  }
  get('join').hidden = false;
  get('join').onsubmit = event => {
    event.preventDefault();
    useCode();
  };
  if (location.hash) {
    get('sessionCode').value = location.hash.slice(1);
    history.replaceState(null, '', location.pathname + location.search);
    useCode();
  }
  get('upload').onsubmit = async event => {
    event.preventDefault();
    const button = get('upload').querySelector('button');
    button.disabled = true;
    status('Connecting and sharing…');
    try {
      ownImage = await prepareImage(get('guestImage').files[0]);
      makePeer();
      waitingTimer = setTimeout(() => closeWith('Couldn’t connect. Check the code and keep both pages open.'), 20_000);
      peer.on('open', () => {
        attach(peer.connect('aura-swap-' + hostCode, { serialization: 'json', reliable: true }));
      });
    } catch {
      status('Couldn’t prepare the screenshot. Try another image.');
      button.disabled = false;
    }
  };
} else {
  get('entry').hidden = false;
}
