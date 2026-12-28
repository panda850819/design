#!/usr/bin/env python3
"""run.py <workers> <id>...: make candidates, each in its own clean folder.

An id is <brief>-<model>-<arm>-<n>, for example drawer-opus-skill-1.
Results go to runs/<id>.html and runs/<id>.log. Finished ids are skipped.
"""
import json, pathlib, re, shutil, subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor

HERE = pathlib.Path(__file__).resolve().parent
RUNS = HERE / 'runs'
SKILL = {'drawer': 'skills/gestures', 'place-card': 'skills/break-ui', 'poster': 'lists/poster'}
CLAUDE = {'opus': 'claude-opus-5-6', 'haiku': 'claude-haiku-5-5'}
PREFIX = 'Read every file in the folder ./skill first and follow that guidance. It was written for your kind of task.\n\n'


def command(model, prompt):
    if model in CLAUDE:
        return ['claude', '-p', prompt, '--model', CLAUDE[model], '--safe-mode', '--restricted', '--strict-mcp-config',
                '--tools', 'Read,Write,Edit,Glob', '--permission-mode', 'acceptEdits', '--no-session-persistence', '--output-format', 'json']
    return ['agy', '-p', prompt, '--model', 'gemini-helium-high', '--sandbox', '--mode', 'accept-edits',
            '--disable-slash-commands', '--new-project', '--output-format', 'json']


def run(name):
    if (RUNS / f'{name}.html').exists():
        return f'{name} already done'
    brief, model, arm, _ = name.rsplit('-', 3)
    work = pathlib.Path(tempfile.mkdtemp(prefix='exam-'))
    prompt = (HERE / 'briefs' / f'{brief}.md').read_text()
    if brief == 'place-card':
        shutil.copy(HERE / 'control' / 'place-card.html', work / 'index.html')
    if arm == 'skill':
        shutil.copytree(HERE / SKILL[brief], work / 'skill')
        prompt = PREFIX + prompt
    if model == 'gemini':  # its headless mode cannot open files, so the files travel in the prompt
        files = [work / 'index.html'] * (brief == 'place-card') + sorted((work / 'skill').rglob('*.md'), reverse=True)
        prompt += '\nUse no tools. Everything you need is below. Reply with the complete index.html in one ```html code block.\n'
        prompt += ''.join(f'\n===== {f.relative_to(work)} =====\n{f.read_text()}' for f in files)
    began = time.time()
    try:
        out = subprocess.run(command(model, prompt), cwd=work, stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=900)
        code, log = out.returncode, out.stdout + out.stderr
    except subprocess.TimeoutExpired:
        code, log = 'timeout', ''
    (RUNS / f'{name}.log').write_text(log)
    made = work / 'index.html'
    if model == 'gemini' and code == 0:
        page = re.search(r'```html\s*(.*?)```', json.JSONDecoder().raw_decode(log)[0].get('response', ''), re.S)
        if page:
            made.write_text(page[1])
    changed = made.exists() and (brief != 'place-card' or made.read_bytes() != (HERE / 'control' / 'place-card.html').read_bytes())
    if changed:
        shutil.copy(made, RUNS / f'{name}.html')
    return f'{name} exit={code} {time.time() - began:.0f}s made={changed}'


RUNS.mkdir(exist_ok=True)
with ThreadPoolExecutor(int(sys.argv[1])) as pool:
    for line in pool.map(run, sys.argv[2:]):
        print(line, flush=True)
