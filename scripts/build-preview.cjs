/* Standalone preview generator; requires liquidjs, yaml, sass and marked.
 * Not used by GitHub Pages. Run: node scripts/build-preview.cjs
 */
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { Liquid } = require('liquidjs');
const YAML = require('yaml');
const sass = require('sass');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
async function main() {
  const { marked } = await import(pathToFileURL(require.resolve('marked')).href);
  const site = YAML.parse(read('_config.yml'));
  site.data = { publications: YAML.parse(read('_data/publications.yml')), selected_publications: YAML.parse(read('_data/selected_publications.yml')) };
  const liquid = new Liquid({ root: path.join(root, '_includes'), extname: '', strictFilters: true, dynamicPartials: false, jekyllInclude: true });
  liquid.registerFilter('relative_url', value => './' + (String(value).startsWith('/') ? String(value).slice(1) : String(value)));
  liquid.registerFilter('group_by', (items, property) => {
    const groups = new Map();
    for (const item of items) {
      const key = String(item[property]);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    return Array.from(groups, ([name, items]) => ({ name, items }));
  });
  const stripFrontMatter = source => source.replace(/^---\r?\n[\s\S]*?^---\r?\n/m, '');
  const content = marked.parse(await liquid.parseAndRender(stripFrontMatter(read('index.md')), { site }));
  const html = await liquid.parseAndRender(read('_layouts/homepage.html'), { site, content });
  if (/\{[%{]/.test(html)) throw new Error('Unrendered Liquid in preview');
  const out = path.join(root, 'html_source_file');
  fs.mkdirSync(out, { recursive: true });
  const previewAssets = path.join(out, 'assets');
  if (!fs.existsSync(previewAssets)) {
    fs.cpSync(path.join(root, 'assets'), previewAssets, { recursive: true });
  } else {
    // The standalone preview may be open in a browser or PDF viewer on Windows.
    // Refresh the files changed by this generator without recopying locked certificates.
    for (const relative of ['css/academic-sections.css', 'js/language-switcher.js']) {
      const destination = path.join(previewAssets, relative);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.copyFileSync(path.join(root, 'assets', relative), destination);
    }
  }
  for (const variant of ['style', 'style-no-dark-mode']) {
    const result = sass.compileString(stripFrontMatter(read('assets/css/' + variant + '.scss')), {
      loadPaths: [path.join(root, '_sass')], style: 'expanded', silenceDeprecations: ['import', 'global-builtin', 'color-functions']
    });
    fs.writeFileSync(path.join(out, 'assets/css', variant + '.css'), result.css);
  }
  fs.writeFileSync(path.join(out, 'index.html'), html.replace(/[ 	]+$/gm, ''));
  console.log('Preview generated: ' + path.join(out, 'index.html'));
  console.log('Publications: ' + site.data.publications.main.length);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
