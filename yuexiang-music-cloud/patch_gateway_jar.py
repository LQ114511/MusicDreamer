import zipfile
from pathlib import Path
src=Path('gateway-service/target/gateway-service-nacos.jar')
dst=Path('gateway-service/target/gateway-service-demo.jar')
with zipfile.ZipFile(src,'r') as zin, zipfile.ZipFile(dst,'w',zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        data=zin.read(item.filename)
        if item.filename=='BOOT-INF/classes/application.yml':
            text=data.decode().replace('lb://music-service','http://localhost:8083').replace('lb://admin-service','http://localhost:8084')
            data=text.encode()
        zout.writestr(item,data)
print(dst)
