// Run after mkdocs build. Test real progress links without visiting any source.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const dir = "site/wiki/genesis-pin-research-progress";
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const asset = html.match(/<script[^>]* src="([^"]*\/embedded-links\.js)"/);
assert(asset, "the progress page must load the embedded link handler");
const script = fs.readFileSync(path.join(dir, asset[1]), "utf8");
const location = new URL("https://proteinfolding-grokbot.github.io/retained-atlas/wiki/genesis-pin-research-progress/");

function anchor(href, target = "", download = false) {
  const rel = new Set(["external"]);
  const url = new URL(href, location);
  return {href: url.href, origin: url.origin, protocol: url.protocol, target, rel,
    relList: {add: (...names) => names.forEach(n => rel.add(n))},
    hasAttribute: name => name === "download" && download};
}
function mount(links, embedded) {
  const window = {};
  window.top = embedded ? {} : window;
  const handlers = {};
  const document = {
    querySelectorAll: selector => { assert.equal(selector, "a[href]"); return links; },
    addEventListener: (name, handler) => { handlers[name] = handler; }
  };
  vm.runInNewContext(script, {document, window, location});
  return link => handlers.click?.({target: {closest: () => link}});
}
function checkSource(a) {
  assert.equal(a.target, "_blank", a.href);
  assert.deepEqual(a.rel, new Set(["external", "noopener", "noreferrer"]));
}
const links = [...html.matchAll(/<a\s[^>]*?\bhref="([^"]+)"/g)].map(m => anchor(m[1]));
const sources = links.filter(a => ["github.com", "raw.githubusercontent.com"].includes(new URL(a.href).hostname));
assert(sources.some(a => a.href.includes("#issuecomment-")) && sources.some(a => a.href.includes("/blob/")));
const urls = links.map(a => a.href);
const click = mount(links, true);
sources.forEach(checkSource);
assert.deepEqual(links.map(a => a.href), urls);
for (const a of links.filter(a => a.origin === location.origin)) assert.equal(a.target, "");
const late = anchor("https://github.com/example/research/pull/12#issuecomment-34");
click(late);
checkSource(late);
for (const a of [anchor("#section"), anchor("../research-coverage/"), anchor("mailto:editor@example.org"),
                 anchor(late.href, "existing"), anchor(late.href, "", true)]) {
  const target = a.target;
  click(a);
  assert.equal(a.target, target);
}
const standalone = anchor(late.href);
mount([standalone], false)(standalone);
assert.equal(standalone.target, "");
console.log("Verified", sources.length, "GitHub links, local links, dynamic results and standalone navigation");
