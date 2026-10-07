"""System-font coverage check; run with fontTools and fontconfig installed."""
import json
import os
import subprocess
from pathlib import Path
from fontTools.ttLib import TTFont, TTCollection

files = set(subprocess.check_output(['fc-list', '--format=%{file}\n'], text=True).splitlines())
supported = set()
for name in files:
    if not name.lower().endswith(('.ttf', '.otf', '.ttc', '.otc')):
        continue  # Coverage uses browser/system OpenType fonts, not optional WOFF decoders.
    if name.lower().endswith(('.ttc', '.otc')):
        collection = TTCollection(name, lazy=True)
        fonts = collection.fonts
    else:
        collection = None
        fonts = [TTFont(name, lazy=True)]
    for font in fonts:
        for table in font['cmap'].tables:
            if table.isUnicode():
                supported.update(table.cmap)
        if not collection:
            font.close()
    if collection:
        collection.close()

def strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, list):
        for child in value:
            yield from strings(child)
    elif isinstance(value, dict):
        for child in value.values():
            yield from strings(child)

data = json.loads(Path('lib/translations.json').read_text())
if os.environ.get('QA_FONT_CATALOGUE'):
    data.update({f'catalogue:{key}': value for key, value in json.loads(Path(os.environ['QA_FONT_CATALOGUE']).read_text()).items()})
for locale, dictionary in data.items():
    missing = {ord(char) for text in strings(dictionary) for char in text if not char.isspace() and ord(char) not in supported}
    assert not missing, f'{locale}: missing glyph codepoints {sorted(missing)}'
print('Typography coverage PASS: every translated codepoint exists in installed system font cmaps; joining/line-breaking still require rendered visual review.')
