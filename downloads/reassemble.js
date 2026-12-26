const archives={
  "Evidence.zip": {
    "parts": [
      "Evidence.zip.part01",
      "Evidence.zip.part02",
      "Evidence.zip.part03",
      "Evidence.zip.part04",
      "Evidence.zip.part05",
      "Evidence.zip.part06"
    ],
    "sha256": "d0dbae0c9c2b33f15b093214a6b356323d81af9cb66cfec34407a9f909a8bcf3",
    "size": 19240889
  },
  "Source.zip": {
    "parts": [
      "Source.zip.part01",
      "Source.zip.part02",
      "Source.zip.part03",
      "Source.zip.part04",
      "Source.zip.part05",
      "Source.zip.part06"
    ],
    "sha256": "b7c908a22f045f9e57a5e3cd6af42a379dff41dbab7b00ad3c4d323b10723754",
    "size": 17065501
  },
  "Full.zip": {
    "parts": [
      "Full.zip.part01",
      "Full.zip.part02",
      "Full.zip.part03",
      "Full.zip.part04",
      "Full.zip.part05",
      "Full.zip.part06",
      "Full.zip.part07",
      "Full.zip.part08",
      "Full.zip.part09",
      "Full.zip.part10",
      "Full.zip.part11",
      "Full.zip.part12"
    ],
    "sha256": "558c6f867268e71e38415c6ddab286067edf2d072d36db552d7fca71c9c7560f",
    "size": 39434665
  }
};
// The hosted copy uses same-origin parts. No external script or upload is required.
const statusLine=document.getElementById('download-state');
const cache=new Map();
for(const link of document.querySelectorAll('a[data-archive]')){
  link.addEventListener('click', async event=>{
    event.preventDefault();
    const name=link.dataset.archive;
    if(cache.has(name))return;
    cache.set(name,true);
    link.setAttribute('aria-busy','true');
    const caption=link.querySelector('small'),label=caption.textContent;
    try {
      const details=archives[name];
      const chunks=[];
      for(const [index,part] of details.parts.entries()){
        caption.textContent='正在讀取 '+(index+1)+' / '+details.parts.length;
        const response=await fetch('./files/'+part);
        if(!response.ok)throw Error('下載失敗');
        chunks.push(await response.arrayBuffer());
      }
      caption.textContent='正在核對 SHA-256';
      const file=new Blob(chunks,{type:'application/zip'});
      const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer())),n=>n.toString(16).padStart(2,'0')).join('');
      if(file.size!==details.size||hash!==details.sha256)throw Error('檔案校驗失敗');
      const url=URL.createObjectURL(file);
      const a=document.createElement('a');
      a.download=name;
      a.href=url;
      document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      statusLine.textContent=name+' 已通過校驗，請查看瀏覽器下載項目。';
    }catch(err){
      statusLine.textContent=name+' 無法下載。請重新嘗試，或從下方 GitHub 版本目錄取得分卷。';
    }finally{
      caption.textContent=label;
      link.removeAttribute('aria-busy');
      cache.delete(name);
    }
  });
}
