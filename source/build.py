import subprocess
subprocess.run(['node_modules/.bin/esbuild','main.js','--bundle','--minify','--outfile=app.js'],check=True)
open('../docs/index.html','w').write(open('index.html').read().replace('/*JS*/','/*!'+open('node_modules/three/LICENSE').read()+'*/'+open('app.js').read().replace('</script','<\\/script')))
