import zipfile
from pathlib import Path
src=Path('gateway-service/target/gateway-service-0.0.1-SNAPSHOT.jar')
dst=Path('gateway-service/target/gateway-service-nacos.jar')
lb=next(Path('.m2-unified').glob('org/springframework/cloud/spring-cloud-loadbalancer/*/spring-cloud-loadbalancer-*.jar'))
with zipfile.ZipFile(src,'r') as zin, zipfile.ZipFile(dst,'w',zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        zout.writestr(item,zin.read(item.filename))
    zout.writestr('BOOT-INF/lib/'+lb.name,lb.read_bytes())
print(dst, dst.stat().st_size)
