#!/bin/sh
# usage: tools/lh.sh <url> <name> [desktop]
CHROME_PATH=$(node -e "import('playwright').then(p=>console.log(p.chromium.executablePath()))")
export CHROME_PATH
if [ "$3" = desktop ]; then P="--preset=desktop"; else P="--form-factor=mobile"; fi
npx -y lighthouse@12 "$1" --quiet --chrome-flags="--headless=new" $P --output=json --output=html --output-path=lighthouse/$2 >/dev/null 2>&1
python3 - "$2" <<'PY'
import json,sys;d=json.load(open(f'lighthouse/{sys.argv[1]}.report.json'))
if d.get('runtimeError'): print(d['runtimeError']['code']); sys.exit()
print({k:round(v['score']*100) for k,v in d['categories'].items()})
for a in ['largest-contentful-paint','cumulative-layout-shift','total-blocking-time','first-contentful-paint','speed-index']: print(' ',a,d['audits'][a]['displayValue'])
for it in d['audits']['long-tasks']['details']['items'][:4]: print('  LT',it['url'][-45:], round(it['duration']), round(it['startTime']))
for k,a in d['audits'].items():
  if a.get('score') is not None and a['score']<0.9 and a.get('scoreDisplayMode') in ('binary','metricSavings','numeric'): print('  FAIL',k,a.get('displayValue',''))
PY
