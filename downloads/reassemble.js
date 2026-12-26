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
    "sha256": "38c6f97dece267ce53980415dba159591dc41e8ac0d59ec0460d6eab38f5ee68",
    "size": 19262008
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
    "sha256": "ad6928fa9a6b41767587639f3e6e9c9d93ec2bd01d3931e9f7f6659de79c16aa",
    "size": 17329174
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
      "Full.zip.part12",
      "Full.zip.part13"
    ],
    "sha256": "ab0bd01fb20842544c6a85ddff38f4351237a1954ada48e51bb251de24866cc3",
    "size": 40489612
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
