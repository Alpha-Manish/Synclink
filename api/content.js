import { createClient } from 'redis';

const CONTENT_KEY = 'synclink-site-content';
const DEFAULT_ADMIN_TOKEN = 'synclink-vts-2026:IEEE-SOU-VTS-SBC';

let cachedRedisClient = null;

function getRestRedisConfig() {
  const directPairs = [
    ['KV_REST_API_URL', 'KV_REST_API_TOKEN'],
    ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN'],
    ['STORAGE_KV_REST_API_URL', 'STORAGE_KV_REST_API_TOKEN'],
    ['STORAGE_UPSTASH_REDIS_REST_URL', 'STORAGE_UPSTASH_REDIS_REST_TOKEN']
  ];

  for (const [urlKey, tokenKey] of directPairs) {
    const url = process.env[urlKey];
    const token = process.env[tokenKey];
    if (url && token) {
      return { url: url.replace(/\/+$/, ''), token };
    }
  }

  for (const [key, url] of Object.entries(process.env)) {
    if (!url) continue;
    if (key.endsWith('_REST_API_URL') || key.endsWith('_REDIS_REST_URL')) {
      const tokenKey = key.replace(/_URL$/, '_TOKEN');
      const token = process.env[tokenKey];
      if (token) {
        return { url: url.replace(/\/+$/, ''), token };
      }
    }
  }

  return null;
}

function getTcpRedisUrl() {
  const directKeys = ['STORAGE_URL', 'REDIS_URL', 'STORAGE_REDIS_URL', 'KV_URL'];
  for (const key of directKeys) {
    const val = process.env[key];
    if (val && (val.startsWith('redis://') || val.startsWith('rediss://'))) {
      return val;
    }
  }

  for (const val of Object.values(process.env)) {
    if (typeof val === 'string' && (val.startsWith('redis://') || val.startsWith('rediss://'))) {
      return val;
    }
  }

  return null;
}

async function getTcpClient(url) {
  if (cachedRedisClient && cachedRedisClient.isOpen) {
    return cachedRedisClient;
  }
  const client = createClient({ url });
  client.on('error', (err) => console.error('Redis client error:', err));
  await client.connect();
  cachedRedisClient = client;
  return client;
}

async function restRedisCommand(config, command) {
  const response = await fetch(config.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(command)
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Storage request failed (${response.status}): ${text}`);
  }

  return response.json();
}

async function getStorageDriver() {
  const restConfig = getRestRedisConfig();
  if (restConfig) {
    return {
      async get() {
        const data = await restRedisCommand(restConfig, ['GET', CONTENT_KEY]);
        return typeof data.result === 'string' ? JSON.parse(data.result) : data.result || null;
      },
      async set(value) {
        await restRedisCommand(restConfig, ['SET', CONTENT_KEY, JSON.stringify(value)]);
      },
      async del() {
        await restRedisCommand(restConfig, ['DEL', CONTENT_KEY]);
      }
    };
  }

  const tcpUrl = getTcpRedisUrl();
  if (tcpUrl) {
    return {
      async get() {
        const client = await getTcpClient(tcpUrl);
        const raw = await client.get(CONTENT_KEY);
        return raw ? JSON.parse(raw) : null;
      },
      async set(value) {
        const client = await getTcpClient(tcpUrl);
        await client.set(CONTENT_KEY, JSON.stringify(value));
      },
      async del() {
        const client = await getTcpClient(tcpUrl);
        await client.del(CONTENT_KEY);
      }
    };
  }

  return null;
}

function isAuthorized(req) {
  const expected = process.env.ADMIN_API_SECRET || DEFAULT_ADMIN_TOKEN;
  const provided = req.headers['x-admin-auth'];
  return typeof provided === 'string' && provided === expected;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  const storage = await getStorageDriver();

  if (req.method === 'GET') {
    if (!storage) {
      return res.status(200).json({ content: null, persisted: false });
    }
    try {
      const content = await storage.get();
      return res.status(200).json({ content, persisted: true });
    } catch (error) {
      console.error('Failed to read content from storage:', error);
      return res.status(500).json({ error: 'Could not load saved website content.' });
    }
  }

  if (req.method === 'PUT') {
    if (!isAuthorized(req)) {
      return res.status(401).json({ error: 'Unauthorized admin request.' });
    }
    if (!storage) {
      return res.status(200).json({ ok: true, persisted: false });
    }
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      if (!body || typeof body !== 'object') {
        return res.status(400).json({ error: 'Invalid content payload.' });
      }
      await storage.set(body);
      return res.status(200).json({ ok: true, persisted: true });
    } catch (error) {
      console.error('Failed to save content to storage:', error);
      return res.status(500).json({ error: 'Could not save website content.' });
    }
  }

  if (req.method === 'DELETE') {
    if (!isAuthorized(req)) {
      return res.status(401).json({ error: 'Unauthorized admin request.' });
    }
    if (!storage) {
      return res.status(200).json({ ok: true, persisted: false });
    }
    try {
      await storage.del();
      return res.status(200).json({ ok: true, persisted: true });
    } catch (error) {
      console.error('Failed to reset content in storage:', error);
      return res.status(500).json({ error: 'Could not reset website content.' });
    }
  }

  res.setHeader('Allow', 'GET, PUT, DELETE');
  return res.status(405).json({ error: 'Method not allowed.' });
}
