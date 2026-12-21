const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
const os = require('node:os');
let win, pty;
function stop() { if (pty) { try { pty.kill(); } catch {} pty = null; } }
function trusted(e) { return win && !win.isDestroyed() && e.sender === win.webContents && e.senderFrame === win.webContents.mainFrame; }
function createWindow() {
  win = new BrowserWindow({width:1120,height:780,minWidth:680,minHeight:520,backgroundColor:'#10151c',title:'MyanmarTerminal — research prototype',webPreferences:{preload:path.join(__dirname,'preload.cjs'),nodeIntegration:false,contextIsolation:true,sandbox:true,webSecurity:true}});
  win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
  win.webContents.on('will-navigate',e=>e.preventDefault());
  win.on('closed',()=>{stop();win=null;});
  win.loadFile(path.join(__dirname,'index.html'));
}
ipcMain.handle('pty:start',(e,cols,rows)=>{
  if (!trusted(e)) throw Error('Invalid sender');
  if (pty) return;
  const nodePty=require('node-pty');
  const shell=process.platform==='darwin'?'/bin/zsh':'/bin/bash';
  const size=(v,lo,hi,f)=>Number.isInteger(v)?Math.min(hi,Math.max(lo,v)):f;
  const env={...process.env,TERM:'xterm-256color',COLORTERM:'truecolor'}; delete env.ELECTRON_RUN_AS_NODE;
  pty=nodePty.spawn(shell,[],{name:'xterm-256color',cols:size(cols,10,400,80),rows:size(rows,3,200,24),cwd:os.homedir(),env});
  const current=pty;
  pty.onData(data=>{if(win&&!win.isDestroyed()&&pty===current)win.webContents.send('pty:data',data);});
  pty.onExit(({exitCode})=>{if(pty===current){pty=null;if(win&&!win.isDestroyed())win.webContents.send('pty:exit',exitCode);}});
});
ipcMain.on('pty:input',(e,data)=>{if(trusted(e)&&pty&&typeof data==='string'&&data.length<=262144)pty.write(data);});
ipcMain.on('pty:resize',(e,c,r)=>{if(trusted(e)&&pty&&Number.isInteger(c)&&Number.isInteger(r)&&c>=10&&c<=400&&r>=3&&r<=200)try{pty.resize(c,r);}catch{}});
ipcMain.handle('pty:stop',e=>{if(trusted(e))stop();});
app.whenReady().then(createWindow);app.on('window-all-closed',()=>app.quit());app.on('before-quit',stop);
