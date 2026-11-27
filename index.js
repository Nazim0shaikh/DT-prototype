const http = require('http');
const fs = require('fs');
const path = require('path');

// Candidate locations for index.html (supports local, Vercel serverless /var/task, and subdirs)
function loadIndexHtml() {
  const candidatePaths = [
    path.join(__dirname, 'index.html'),
    path.join(process.cwd(), 'index.html'),
    path.join('/var/task', 'index.html'),
    path.resolve('index.html')
  ];

  for (const candidate of candidatePaths) {
    try {
      if (fs.existsSync(candidate)) {
        return fs.readFileSync(candidate, 'utf-8');
      }
    } catch (e) {
      // Continue to next candidate
    }
  }
  return null;
}

let cachedHtml = loadIndexHtml();

function handler(req, res) {
  const html = cachedHtml || loadIndexHtml();
  if (html) {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate'
    });
    res.end(html);
  } else {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Error loading application: index.html not found');
  }
}

// Export for Vercel Serverless Function
module.exports = handler;

// Local execution (node index.js or npm start)
if (require.main === module) {
  const port = parseInt(process.env.PORT, 10) || 3000;
  const server = http.createServer(handler);
  server.listen(port, () => {
    console.log(`University Mobile App Prototype is running at: http://localhost:${port}`);
  });
}
