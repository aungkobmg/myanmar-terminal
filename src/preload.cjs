const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('localTerminal',{
  start:(c,r)=>ipcRenderer.invoke('pty:start',c,r),stop:()=>ipcRenderer.invoke('pty:stop'),
  write:s=>ipcRenderer.send('pty:input',s),resize:(c,r)=>ipcRenderer.send('pty:resize',c,r),
  onData:fn=>{const listener=(_e,s)=>fn(s);ipcRenderer.on('pty:data',listener);return()=>ipcRenderer.removeListener('pty:data',listener);},
  onExit:fn=>{const listener=(_e,c)=>fn(c);ipcRenderer.on('pty:exit',listener);return()=>ipcRenderer.removeListener('pty:exit',listener);}
});
