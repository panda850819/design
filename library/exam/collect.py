#!/usr/bin/env python3
"""collect.py: turn runs/grade-*.txt into ../results.js for the page."""
import json, pathlib

HERE = pathlib.Path(__file__).resolve().parent
out = {}
lines = [l for f in sorted((HERE / 'runs').glob('grade-*.txt')) for l in f.read_text().splitlines()]
for d in sorted((json.loads(l.removeprefix('RESULT ')) for l in lines), key=lambda d: d['name']):
    if d['name'].startswith('control/'):
        continue
    brief, model, arm, _ = d['name'].rsplit('-', 3)
    run = {'name': d['name'], 'score': d['score'], 'lost': [k for k, v in d['checks'].items() if not v['ok']]}
    out.setdefault(brief, {'checks': list(d['checks'])}).setdefault(model, {}).setdefault(arm, []).append(run)
assert {f.stem for f in (HERE / 'runs').glob('*.html')} == {r['name'] for b in out.values() for m in ('opus', 'gemini') for a in b[m].values() for r in a}, 'a run is missing its grade'
assert all(len(b[m][a]) == 3 for b in out.values() for m in ('opus', 'gemini') for a in ('none', 'skill')), 'every group needs three runs'
(HERE.parent / 'results.js').write_text('// Written by exam/collect.py\nconst RESULTS = ' + json.dumps(out, indent=1) + ';\n')
