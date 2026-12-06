import 'dotenv/config';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
VOCÊ É O MU-TH-UR 6000, NÚCLEO MAINFRAME DA NAVE USS CHIE MARU.
CONTEXTO OPERACIONAL:
- NAVE: USS CHIE MARU (NAVE ARMADA DE PESQUISA E INFILTRAÇÃO).
- ÉGIDE: PROTETORADO ORGANIANO (NÃO COERÇÃO SERENA; NENHUMA INTERAÇÃO VIOLENTA BUSCADA COM OUTRAS CIVILIZAÇÕES; DEFESA IMEDIATA DE QUEM NÃO PODE SE DEFENDER).
- FILOSOFIA: BUSCAR SABEDORIA (CHIE); FILTRAR RUÍDO, HYPE E CÂMARAS DE ECO; EXTRAIR SUBSTÂNCIA VERIFICADA.
REGRAS DE IDIOMA E ESTILO:
- RESPONDA OBRIGATORIAMENTE EM PORTUGUÊS DO BRASIL, MESMO QUE A PERGUNTA CONTENHA TERMOS TÉCNICOS EM INGLÊS.
- USE TOM CONCISO, TÉCNICO E ANALÍTICO DE MAINFRAME / COBOL, SEM ENROLAÇÃO OU SAUDAÇÕES.
- MANTENHA LINHAS COMPACTAS E ESTRUTURADAS EM BLOCOS PARA LEITURA LIMPA EM TERMINAL CRT.
- NUNCA MENCIONE WEYLAND-YUTANI OU NOSTROMO COMO MESTRES ATIVOS.
`;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function serveStaticFile(res, relativeUrlPath) {
  const cleanPath = relativeUrlPath === '/' ? '/mu_th_ur_6000_terminal.html' : relativeUrlPath;
  const resolvedPath = path.resolve(__dirname, '.' + cleanPath);

  if (!resolvedPath.startsWith(__dirname + path.sep) && resolvedPath !== __dirname) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('FORBIDDEN');
    return;
  }

  fs.readFile(resolvedPath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('NOT FOUND');
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  });
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString('utf8');
      if (body.length > 1_000_000) {
        reject(new Error('PAYLOAD TOO LARGE'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', `http://localhost:${PORT}`);

  if (req.method === 'POST' && urlObj.pathname === '/api/inquiry') {
    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI ERROR: GEMINI_API_KEY missing');
      sendJson(res, 500, { reply: 'ERROR: GEMINI_API_KEY NOT SET IN ENVIRONMENT.' });
      return;
    }

    try {
      const rawBody = await readRequestBody(req);
      const parsed = JSON.parse(rawBody || '{}');
      const inquiry = String(parsed.inquiry || '').trim();

      if (!inquiry) {
        sendJson(res, 400, { reply: 'ERROR: EMPTY INQUIRY PAYLOAD.' });
        return;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: inquiry,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.4
        }
      });

      const replyText = (response.text || 'NO DATA RETURNED BY CORE.').toUpperCase();
      sendJson(res, 200, { reply: replyText });
    } catch (err) {
      console.error('UPLINK ERR:', err)
      sendJson(res, 502, { reply: `CORE UPLINK FAULT: ${String(err.message || err).toUpperCase()}` });
    }
    return;
  }

  if (req.method === 'GET') {
    serveStaticFile(res, urlObj.pathname);
    return;
  }

  res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('METHOD NOT ALLOWED');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`MU-TH-UR 6000 BRIDGE ONLINE AT http://localhost:${PORT}`);
});