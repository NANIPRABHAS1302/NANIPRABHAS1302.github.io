import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30000,
  retries: 0,
  use: {
    baseURL: "http://127.0.0.1:4173",
    trace: "on-first-retry"
  },
  webServer: {
    command: "node -e \"const http=require('http'),fs=require('fs'),path=require('path');const m={'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png'};http.createServer((q,s)=>{let u=q.url.split('?')[0];if(u.endsWith('/'))u+='index.html';const p=path.resolve(process.cwd(),u.replace(/^\\/+/, ''));if(!p.startsWith(process.cwd())||!fs.existsSync(p)){s.writeHead(404);s.end('404');return;}s.writeHead(200,{'Content-Type':m[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(s);}).listen(4173,'127.0.0.1');\"",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !process.env.CI
  }
});
