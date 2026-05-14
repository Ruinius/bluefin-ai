import codecs
import re
path = r'f:\AIML projects\bluefin-ai\docs\design-docs\wireframe\index.html'
with codecs.open(path, 'r', 'utf-8') as f:
    content = f.read()

replacement = '''<div class="model-selector-trigger">
                                <span style="font-weight: 500; font-size: 15px;">Claude 3.5 Sonnet</span>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--text-secondary);"><polyline points="6 9 12 15 18 9"></polyline></svg>
                             </div>'''
new_content = re.sub(r'<div class="model-selector">.*?</div>', replacement, content, flags=re.DOTALL)
with codecs.open(path, 'w', 'utf-8') as f:
    f.write(new_content)
