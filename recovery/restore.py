"""Restore the R2.1224a delivery without Git LFS or external dependencies."""
from pathlib import Path
import hashlib, zipfile
root=Path(__file__).resolve().parent
out=root/'restored'
out.mkdir(exist_ok=True)
for row in (root/'R2.1224a-SHA256.txt').read_text(encoding='utf8').splitlines():
    checksum,name=row.split('  ',1)
    if Path(name).name!=name: raise ValueError(name)
    files=sorted((root/'parts').glob(name+'.???'))
    data=b''.join(f.read_bytes() for f in files)
    if hashlib.sha256(data).hexdigest()!=checksum: raise ValueError('Hash mismatch: '+name)
    dst=out/name
    if dst.exists():
        if dst.read_bytes()!=data: raise FileExistsError(dst)
    else:
        dst.write_bytes(data)
    if name.endswith('.zip'):
        with zipfile.ZipFile(dst) as z:
            bad=z.testzip()
            if bad: raise ValueError(bad)
    print('OK',name)
manifest=root/'R2.1224a-SHA256.txt'
bundle=root/'R2.1224a-Full.zip'
if not bundle.exists():
    with zipfile.ZipFile(bundle,'x') as z:
        for row in manifest.read_text(encoding='utf8').splitlines():
            name=row.split('  ',1)[1]
            z.writestr(zipfile.ZipInfo(name), (out/name).read_bytes())
        z.writestr(zipfile.ZipInfo(manifest.name),manifest.read_bytes())
with zipfile.ZipFile(bundle) as z:
    if z.read(manifest.name)!=manifest.read_bytes(): raise ValueError(manifest.name)
    for row in manifest.read_text(encoding='utf8').splitlines():
        checksum,name=row.split('  ',1)
        if hashlib.sha256(z.read(name)).hexdigest()!=checksum: raise ValueError(name)
    print('OK',bundle.name,len(z.namelist()))
