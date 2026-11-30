// node build.js <outdir> [key...]
// For each lesson in scripts.json: lays out the timeline from the narration audio (audio/<key>_<n>.mp3),
// renders frames of teacher.html with Playwright, and muxes narration + quiet music into <outdir>/<key>.mp4.
// If presenter/<key>.mp4 exists (lip-synced teacher clip, 400x520 framing), it is overlaid on the teacher panel.
const {chromium}=require('playwright');const {spawn,execFileSync}=require('child_process');const fs=require('fs');const path=require('path');
const HERE=__dirname, INTRO=2.5, GAP=0.6, FPS=24;
const dur=f=>parseFloat(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f]).toString());
const run=(cmd,args)=>new Promise((ok,bad)=>{const p=spawn(cmd,args,{stdio:['ignore','ignore','inherit']});p.on('close',c=>c?bad(new Error(cmd+' '+c)):ok());});
(async()=>{
  const out=process.argv[2]; fs.mkdirSync(out,{recursive:true});
  const all=JSON.parse(fs.readFileSync(path.join(HERE,'scripts.json')));
  const keys=process.argv.slice(3).length?process.argv.slice(3):Object.keys(all);
  const music=path.join(HERE,'music.wav');
  const b=await chromium.launch();
  await Promise.all([0,1,2].map(async w=>{ for(let ki=w;ki<keys.length;ki+=3){ const key=keys[ki], L=all[key];
    let t=INTRO; const segs=L.segs.map((s,i)=>{ const a=path.join(HERE,'audio',`${key}_${i}.mp3`); const d=dur(a); const o={...s,start:t,dur:d+GAP,audio:a}; t+=d+GAP; return o; });
    const total=t+1.5; const spec={title:L.title,tag:L.tag,intro:INTRO,segs,total};
    // narration track: each segment delayed to its start
    const tmp=path.join(out,`_${key}`); fs.mkdirSync(tmp,{recursive:true});
    const inputs=[], filt=[]; segs.forEach((s,i)=>{ inputs.push('-i',s.audio); filt.push(`[${i}:a]adelay=${Math.round(s.start*1000)}|${Math.round(s.start*1000)},aresample=44100[a${i}]`); });
    const n=segs.length; const mix=`${filt.join(';')};${segs.map((s,i)=>`[a${i}]`).join('')}amix=inputs=${n}:normalize=0[v];[${n}:a]volume=0.12,atrim=0:${total},afade=t=out:st=${total-2}:d=2[m];[v][m]amix=inputs=2:normalize=0,atrim=0:${total}[out]`;
    await run('ffmpeg',['-y','-loglevel','error',...inputs,'-stream_loop','-1','-i',music,'-filter_complex',mix,'-map','[out]','-c:a','aac','-b:a','96k',path.join(tmp,'audio.m4a')]);
    // voice-only track starting at the end of the intro card: the input for the teacher lip-sync (presenter/<key>.mp4)
    const narrDir=path.join(HERE,'narration'); fs.mkdirSync(narrDir,{recursive:true});
    const nf=segs.map((s,i)=>`[${i}:a]adelay=${Math.round((s.start-INTRO)*1000)}|${Math.round((s.start-INTRO)*1000)},aresample=44100[a${i}]`).join(';')+`;${segs.map((s,i)=>`[a${i}]`).join('')}amix=inputs=${n}:normalize=0[out]`;
    await run('ffmpeg',['-y','-loglevel','error',...inputs,'-filter_complex',nf,'-map','[out]','-c:a','libmp3lame','-b:a','128k',path.join(narrDir,`${key}.mp3`)]);
    // frames
    const p=await b.newPage({viewport:{width:1280,height:720}}); await p.goto('file://'+path.join(HERE,'teacher.html')); await p.evaluate(()=>document.fonts.ready);
    await p.evaluate(s=>setup(s),spec); await p.waitForTimeout(400);
    const silent=path.join(tmp,'video.mp4');
    const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',''+FPS,'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','23','-preset','fast',silent],{stdio:['pipe','ignore','inherit']});
    for(let i=0;i<Math.round(total*FPS);i++){ await p.evaluate(x=>render(x),i/FPS); const buf=await p.screenshot({type:'jpeg',quality:86}); if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); }
    ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await p.close();
    // optional lip-synced presenter overlay on the teacher panel (x=840..1240 → left 40 in RTL layout? panel is at left:40px)
    const pres=path.join(HERE,'presenter',`${key}.mp4`); const final=path.join(out,`${key}.mp4`);
    if(fs.existsSync(pres)) await run('ffmpeg',['-y','-loglevel','error','-i',silent,'-i',pres,'-i',path.join(tmp,'audio.m4a'),'-filter_complex',`[1:v]scale=388:508:force_original_aspect_ratio=increase,crop=388:508,setpts=PTS-STARTPTS+${INTRO}/TB[p];[0:v][p]overlay=46:102:eof_action=pass[v]`,'-map','[v]','-map','2:a','-c:v','libx264','-crf',total>100?'30':'26','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart','-c:a','copy','-shortest',final]);
    else await run('ffmpeg',['-y','-loglevel','error','-i',silent,'-i',path.join(tmp,'audio.m4a'),'-map','0:v','-map','1:a','-c:v','libx264','-crf',total>100?'30':'26','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart','-c:a','copy','-shortest',final]);
    fs.rmSync(tmp,{recursive:true,force:true});
    console.log('done',key,total.toFixed(1)+'s', (fs.statSync(final).size/1e6).toFixed(1)+'MB');
  }}));
  await b.close();
})();
