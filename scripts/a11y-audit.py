"""Runs axe-core against every story in a built Storybook. Usage: python3 scripts/a11y-audit.py"""
import json, subprocess, sys, time, pathlib
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
server = subprocess.Popen([sys.executable, '-m', 'http.server', '6007', '-d', str(root / 'storybook-static')], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
axe = (root / 'node_modules/axe-core/axe.min.js').read_text()
ids = [k for k, v in json.load(open(root / 'storybook-static/index.json'))['entries'].items() if v['type'] == 'story' and not k.startswith('playground')]
fails = 0
try:
    with sync_playwright() as p:
        chrome = '/usr/bin/google-chrome'
        b = p.chromium.launch(executable_path=chrome) if pathlib.Path(chrome).exists() else p.chromium.launch()
        pg = b.new_page(viewport={'width': 1280, 'height': 1000})
        for sid in ids:
            pg.goto(f'http://localhost:6007/iframe.html?id={sid}&viewMode=story', wait_until='networkidle')
            pg.wait_for_selector('#storybook-root > *', timeout=10000)
            pg.wait_for_timeout(300)  # let Storybook finish rendering before injecting axe
            pg.add_script_tag(content=axe)
            r = pg.evaluate("axe.run('#storybook-root', {runOnly: ['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']})")
            v = [x for x in r['violations'] if x['id'] != 'region']
            fails += bool(v)
            print(('FAIL ' if v else 'pass ') + sid + ''.join(f"\n   - {x['id']}: {x['help']} ({len(x['nodes'])})" for x in v))
        b.close()
finally:
    server.terminate()
sys.exit(1 if fails else 0)
