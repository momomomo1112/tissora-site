// node shoot.cjs look t,t,t | node shoot.cjs film from to fps out
const {chromium}=require('/Users/akashdehingia/.npm/_npx/9833c18b2d85bc59/node_modules/playwright-core'),{spawn}=require('child_process');
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']});const p=await b.newPage({viewport:{width:1600,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));
await p.goto('http://127.0.0.1:4378/WORK/film/index.html');await p.evaluate(()=>window.ready);const [,,m,a,z,fps,o]=process.argv;
const shot=async(t,q)=>Buffer.from((await p.evaluate(([t,q])=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',q)},[t,q])).split(',')[1],'base64');
if(m==='look'){const fs=require('fs');for(const [i,t] of a.split(',').entries())fs.writeFileSync(`f-${String(i).padStart(2,'0')}.jpg`,await shot(+t,.8))}
else{const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',fps,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','fast','-crf','12','-pix_fmt','yuv420p',o]);for(let i=Math.round(a*fps);i<Math.round(z*fps);i++)if(!f.stdin.write(await shot(i/fps,.95)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r))}
await b.close()})()
