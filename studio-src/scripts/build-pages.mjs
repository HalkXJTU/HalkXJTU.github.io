import {build} from "esbuild";
import {readFile,writeFile,mkdir,readdir,unlink} from "node:fs/promises";
import {resolve,dirname} from "node:path";
import {createHash} from "node:crypto";
import {pathToFileURL} from "node:url";
const out=resolve("..");
if (!(await readFile(resolve(out,"academic/gate-config.json"),"utf8")).includes("manifestIv")) throw Error("Run npm run build from studio-src in the HALK Pages checkout.");
const emit=async(filename,body)=>{const target=resolve(out,filename);await mkdir(dirname(target),{recursive:true});await writeFile(target,body)};
const opts={bundle:true,minify:true,jsx:"automatic",define:{"process.env.NODE_ENV":'"production"'},legalComments:"eof",charset:"utf8"};
await build({...opts,entryPoints:["app/render.tsx"],platform:"node",format:"cjs",outfile:".render.cjs"});
const {default:ssr}=await import(pathToFileURL(resolve(".render.cjs")));
const pages=ssr.renderPages();

const webBuild=await build({...opts,metafile:true,entryPoints:{"studio":"app/client.tsx","menu":"app/embedded.tsx"},platform:"browser",format:"esm",splitting:true,chunkNames:"shared-[hash]",target:"es2020",outdir:resolve(out,"studio")});
const files = new Set(Object.keys(webBuild.metafile.outputs).map(name=>resolve(name)));
for(const f of await readdir(resolve(out,"studio"))) {
  if(!/^shared-[A-Z0-9]{8}\.js$/.test(f))continue;
  const disk=resolve(out,"studio",f);
  if(!files.has(disk))await unlink(disk);
}
const digest=bytes=>createHash("sha256").update(bytes).digest("hex").slice(0,10);
const style = await build({entryPoints:["app/site.css"],bundle:true,write:false,minify:true,charset:"utf8"});
const css=style.outputFiles[0].contents;
await emit("studio/site.css",css);
const menuStyle = await build({entryPoints:["app/menu.css"],bundle:true,write:false,minify:true,charset:"utf8"});
await emit("studio/menu.css",menuStyle.outputFiles[0].contents);
const v=digest(await readFile(resolve(out,"studio/studio.js")));
const fallback = `<script>
(() => {
  const prior = navigator.serviceWorker;
  const oldWorker = prior?.controller?.scriptURL === location.origin + "/gate-sw.js";
  const entry = location.pathname === "/" || location.pathname === "/index.html";
  const oldLink = /^#(?:about|education|news|publications|research|projects|portfolio|awards|contact)$/.test(location.hash);
  const route = () => {
    if(location.pathname === "/legacy.html") location.replace("/academic/legacy.html" + location.search + location.hash);
    else if(entry && oldLink) location.replace("/academic/" + location.search + location.hash);
    else if(oldWorker) location.reload();
  };
  if (!oldWorker) {route();return;}
  prior.addEventListener("message", e => {if(e.data?.type === "halk-root-retired") route()});
  prior.getRegistration("/").then(reg => { if(!reg) route(); else return reg.update() }).catch(()=>{});
})();
</script>`;
for (const {path,title,markup} of pages){
  const html = `<!doctype html><html lang="zh-CN" data-language="zh"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<meta name="description" content="荆昊的建筑、研究、设计与摄影作品。Hao Jing · Architecture, GeoAI and photography.">
<meta name="theme-color" content="#070908"><meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="canonical" href="https://halkxjtu.github.io${path}"><link rel="icon" href="/favicon.png">
<meta property="og:title" content="${title}"><meta property="og:image" content="https://halkxjtu.github.io/og-v2.png">
<link rel="stylesheet" href="/studio/site.css?v=${digest(css)}">${path==="/"?fallback:""}
<script type="module" src="/studio/studio.js?v=${v}"></script></head><body>
<div id="studio" data-route="${path}">${markup}</div></body></html>`;
  await emit(path.slice(1)+"index.html",html);
}
async function alias(file,destination) {
 if(!/^\/[a-z0-9/-]+(?:\.html)?(?:\?lang=(?:zh|en))?(?:#[a-z]+)?$/.test(destination))throw Error(destination);
 await emit(file,`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>HALK</title><script>const u=new URL("${destination}",location.origin);for(const key of ["lang","series","photo"])if(new URLSearchParams(location.search).has(key))u.searchParams.set(key,new URLSearchParams(location.search).get(key));if(!u.hash)u.hash=location.hash;location.replace(u.href);</script><noscript><meta http-equiv="refresh" content="0;url=${destination}"></noscript></head><body><a href="${destination}">HALK</a></body></html>`);
}
await alias("archive/index.html","/index/");
for (let p of pages.filter(p=>p.path.startsWith("/photography/travel/")))await alias("series/"+p.path.split("/")[3]+"/index.html",p.path);
for(const lang of ["zh","en",""]){
 const dir=lang ? lang+"/academic/" : "academic/";
 const destination="/academic/"+(lang?"?lang="+lang:"");
 if(lang)await alias(dir+"index.html",destination);
 await alias(dir+"projects/index.html",destination+"#projects");
 await alias(dir+"documents/index.html","/contact/");
}
await alias("legacy.html","/academic/legacy.html");
await emit("404.html",`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 · HALK</title><style>body{min-height:92vh;display:grid;place-items:center;background:#070908;color:#f2f0e9;font-family:Arial,sans-serif}h1{font-size:clamp(55px,12vw,160px);margin:0}a{color:#d9ef77;margin-right:18px}</style><main><h1>HALK / 404</h1><p>页面未找到 · Page not found</p><a href="/">首页 / Home</a><a href="/index/">索引 / Index</a><a href="/academic/">学术 / Academic</a></main></html>`);
console.log("Rendered " + pages.length + " standalone pages with shared navigation.");
