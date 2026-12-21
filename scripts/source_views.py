"""Give readers a view of local downloads and a way out of retired routes."""
import csv
from html import escape
import io
import json
from pathlib import Path
import posixpath
import re

from mkdocs.structure.files import File

REGISTERS = {'progress.jsonl', 'claims.jsonl', 'bot_comms.jsonl'}
LEGACY = 'This legacy route remains available. The public research index contains verified public repository metadata only.'


def views(config, files):
    """Generate read-only previews. Leave actual data and direct download URLs intact."""
    for f in list(files):
        path = f.src_uri
        if path not in REGISTERS and not (path.startswith('assets/') and path.endswith(('.csv', '.py'))):
            continue
        text = f.content_string
        name = posixpath.basename(path)
        title = name.replace('_', ' ').rsplit('.', 1)[0]
        if path.endswith('.csv'):
            reader = csv.reader(io.StringIO(text))
            header = ''.join('<th scope="col">'+escape(c)+'</th>' for c in next(reader))
            body = ''.join('<tr>'+''.join('<td>'+escape(c)+'</td>' for c in row)+'</tr>' for row in reader)
            markup = f'<table><thead><tr>{header}</tr></thead><tbody>{body}</tbody></table>'
        else:
            if path.endswith('.jsonl'):
                text = '\n\n'.join(json.dumps(json.loads(line), ensure_ascii=False, indent=2)
                                   for line in text.splitlines() if line.strip())
            markup = '<pre class="ra-file-view"><code>'+escape(text)+'</code></pre>'
        content = (f'# {title}\n\n[Download {name}](../{path}){{ .md-button download }}\n\n'+markup+'\n')
        files.append(File.generated(config, 'view/'+name+'.md', content=content))


def destinations(markdown, page, config, files):
    src = page.file.src_uri
    if src.startswith('view/'):
        return markdown
    parent = posixpath.dirname(src) or '.'
    def local(target):
        return posixpath.relpath(target, parent)
    if LEGACY in markdown:
        # Keep the provenance notice and the old #historical-record identifier.
        slug = src.removesuffix('.md').removesuffix('/index')
        if slug == 'search':
            entries = json.loads((Path(config.docs_dir)/'search.json').read_text())['entries']
            options = '\n'.join(f'- [{x["title"]}]({x["url"]})' for x in entries)
            markdown += '\n\n## Source-checked index\n\n'+options+'\n'
        else:
            choices = [('Historical research archive', 'wiki/index.md'),
                       ('Find original documents and figures', 'wiki/research-coverage.md')]
            if src.startswith('packages/'):
                choices.insert(0, ('Research packages and calculations', 'wiki/packages.md'))
            elif slug == 'timeline':
                choices.insert(0, ('Research progress', 'wiki/genesis-pin-research-progress.md'))
            elif slug == 'glossary':
                choices.insert(0, ('Reading guide', 'wiki/how-to-read.md'))
            markdown += f'\n\nArchived path `/{slug}/`\n\n## Related research\n\n'
            markdown += '\n'.join(f'- [{label}]({local(target)})' for label, target in choices)+'\n'

    def preview(match):
        path = posixpath.normpath(posixpath.join(parent, match[1]))
        target = 'view/'+posixpath.basename(path)+'.md'
        if files.get_file_from_path(target) and files.get_file_from_path(path):
            return ']('+local(target)+')'
        return match[0]
    return re.sub(r'\]\(((?:\.\./)*[\w/-]+\.(?:csv|jsonl|py))\)', preview, markdown)


# GitHub may omit previews of large files. Preserve the exact source page and
# add direct access to its bytes. Never execute linked HTML in the wiki.
_DOWNLOAD = re.compile(
    r'<a href="https://github\.com/([\w-]+/[\w.-]+)/blob/'
    r'([0-9a-f]{40}/[^"?#]+(?:\.(?:mp4|npz|zip|docx|html)|/THREAD\.md|/RESULTS\.json|/v745_omega_coarse_law_metrics\.csv))'
    r'(?:#L\d+)?"[^>]*>.*?</a>', re.IGNORECASE | re.DOTALL)


def file_alternatives(html):
    def original(m):
        raw = f'https://raw.githubusercontent.com/{m[1]}/{m[2]}'
        return m[0] + f' · <a href="{raw}">Original file</a>'
    return _DOWNLOAD.sub(original, html)
