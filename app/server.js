// Small demo application under test (no external dependencies)
const http = require('http');
const fs = require('fs');
const path = require('path');

function validate({ creditHours, finalSemester, advisorApproval } = {}) {
  if (!Number.isInteger(creditHours) || creditHours < 0 || creditHours > 18) return false;
  if (creditHours >= 12) return true;
  return finalSemester === true && advisorApproval === true;
}

http.createServer((req, res) => {
  const send = (code, type, body) => { res.writeHead(code, { 'Content-Type': type }); res.end(body); };
  if (req.method === 'POST' && req.url === '/api/register') {
    let raw = '';
    req.on('data', c => (raw += c));
    req.on('end', () => {
      try {
        const ok = validate(JSON.parse(raw));
        send(ok ? 200 : 422, 'application/json', JSON.stringify({ accepted: ok }));
      } catch {
        send(400, 'application/json', JSON.stringify({ accepted: false }));
      }
    });
    return;
  }
  if (req.method === 'GET' && req.url === '/') {
    return send(200, 'text/html', fs.readFileSync(path.join(__dirname, 'index.html')));
  }
  send(404, 'text/plain', 'Not found');
}).listen(3000, () => console.log('http://localhost:3000'));
