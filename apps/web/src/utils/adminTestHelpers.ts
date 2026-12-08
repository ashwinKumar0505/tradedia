import crypto from 'node:crypto';
import { IncomingMessage, ServerResponse } from 'node:http';
import { Socket } from 'node:net';
import type { Express } from 'express';
import type { Stock } from '../types/market';

const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
export const TEST_PEM_PUB = publicKey.export({ type: 'spki', format: 'pem' }).toString();
export const TEST_PROJECT = 'tradedia-b6cb0';
export const TEST_KID = 'test-key-1';

export function signFakeFirebaseIdToken(claims: Record<string, unknown>, kid = TEST_KID): string {
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT', kid })).toString('base64url');
  const payload = Buffer.from(JSON.stringify(claims)).toString('base64url');
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${header}.${payload}`);
  return `${header}.${payload}.${signer.sign(privateKey, 'base64url')}`;
}

export function invokeExpressApp(
  app: Express,
  method: string,
  urlPath: string,
  headers: Record<string, string> = {},
  jsonBody?: unknown
): Promise<{ status: number; headers: Record<string, string>; body: string }> {
  return new Promise((resolve, reject) => {
    const socket = new Socket();
    const chunks: Buffer[] = [];
    const req = new IncomingMessage(socket);
    req.url = urlPath;
    req.method = method;
    const rawBody = jsonBody !== undefined ? Buffer.from(JSON.stringify(jsonBody), 'utf8') : null;
    req.headers = {
      ...Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])),
      ...(rawBody ? { 'content-type': 'application/json', 'content-length': String(rawBody.length) } : {}),
    };
    const res = new ServerResponse(req);
    res.assignSocket(socket);
    res.write = ((chunk: unknown) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      return true;
    }) as typeof res.write;
    res.end = ((chunk?: unknown) => {
      if (chunk && typeof chunk !== 'function') {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      }
      const outHeaders: Record<string, string> = {};
      for (const [k, v] of Object.entries(res.getHeaders())) {
        if (v !== undefined) outHeaders[k.toLowerCase()] = Array.isArray(v) ? v.join(', ') : String(v);
      }
      res.emit('finish');
      resolve({ status: res.statusCode, headers: outHeaders, body: Buffer.concat(chunks).toString('utf8') });
      return res;
    }) as typeof res.end;

    const handler = app as unknown as (r: IncomingMessage, s: ServerResponse, n: (e?: unknown) => void) => void;
    handler(req, res, (err?: unknown) => {
      if (err) reject(err);
    });
    if (rawBody) req.push(rawBody);
    req.push(null);
  });
}

export function makeSampleStock(symbol: string, price: number, ts: number): Stock {
  return {
    symbol,
    name: `${symbol} Ltd`,
    sector: 'IT',
    exchange: 'NSE',
    price,
    previousClose: price,
    change: 0,
    changePercent: 0,
    open: price,
    high: price * 1.02,
    low: price * 0.98,
    close: price,
    volume: 100000,
    week52High: price * 1.2,
    week52Low: price * 0.8,
    fundamentals: {
      available: false,
      marketCap: null,
      peRatio: null,
      pbRatio: null,
      industryPe: null,
      debtToEquity: null,
      roe: null,
      divYield: null,
      eps: null,
      bookValue: null,
    },
    about: '',
    sparkline: [],
    quoteTimestamp: ts,
    fetchedAt: ts,
    freshness: 'LIVE',
    isStale: false,
    providerAvailable: true,
    isTradableQuote: true,
  };
}
