const ADMIN_CREDENTIALS_KEY = 'synclink-admin-credentials';
const PBKDF2_ITERATIONS = 600000;
const MIN_PASSWORD_LENGTH = 12;
const DEFAULT_ADMIN_CREDENTIALS = {
  username: 'synclink-vts-2026',
  salt: 'x+rjlwuUexex7MWcbWMz4g==',
  hash: 'NGVsEfRUhBruL1wVAxSYJppYV8BBlvT4dgH/DQ6grI4='
};

function normalizeUsername(username) {
  return username.trim().toLowerCase();
}

function toBase64(bytes) {
  let binary = '';
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return window.btoa(binary);
}

function fromBase64(value) {
  const binary = window.atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function derivePasswordHash(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error('Password security requires HTTPS or localhost.');
  }
  const key = await window.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await window.crypto.subtle.deriveBits({
    name: 'PBKDF2',
    salt,
    iterations: PBKDF2_ITERATIONS,
    hash: 'SHA-256'
  }, key, 256);
  return new Uint8Array(bits);
}

function readCredentials() {
  const saved = window.localStorage.getItem(ADMIN_CREDENTIALS_KEY);
  if (!saved) return DEFAULT_ADMIN_CREDENTIALS;

  const credentials = JSON.parse(saved);
  if (typeof credentials.username !== 'string' ||
      typeof credentials.salt !== 'string' ||
      typeof credentials.hash !== 'string') {
    throw new Error('Saved admin credentials are incomplete.');
  }
  return credentials;
}

export function getAdminCredentials() {
  return readCredentials();
}

export async function saveAdminCredentials(username, password) {
  const normalizedUsername = normalizeUsername(username);
  if (normalizedUsername.length < 3 || normalizedUsername.length > 100) {
    throw new Error('Username must be between 3 and 100 characters.');
  }
  if (password.length < MIN_PASSWORD_LENGTH || password.length > 128) {
    throw new Error('Password must be between 12 and 128 characters.');
  }

  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const hash = await derivePasswordHash(password, salt);
  const credentials = {
    username: normalizedUsername,
    salt: toBase64(salt),
    hash: toBase64(hash)
  };
  window.localStorage.setItem(ADMIN_CREDENTIALS_KEY, JSON.stringify(credentials));
  return credentials;
}

export async function verifyAdminCredentials(username, password) {
  const credentials = readCredentials();
  if (!credentials || normalizeUsername(username) !== credentials.username ||
      password.length > 128) {
    return false;
  }

  const salt = fromBase64(credentials.salt);
  const expectedHash = fromBase64(credentials.hash);
  const actualHash = await derivePasswordHash(password, salt);
  if (expectedHash.length !== actualHash.length) return false;

  let difference = 0;
  actualHash.forEach((byte, index) => { difference |= byte ^ expectedHash[index]; });
  return difference === 0;
}
