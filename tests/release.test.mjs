import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from 'typescript';

const pages = ['/', '/demo', '/trends'];
const read = file => readFileSync(file, 'utf8');
const files = pages.map(path => '.next/server/app' + (path === '/' ? '/index' : path) + '.html');
const html = files.map(read);

test('Only three public pages and one form handler', () => {
  const routes = Object.keys(JSON.parse(read('.next/server/app-paths-manifest.json')))
    .filter(path => !path.startsWith('/_')).sort();
  assert.deepEqual(routes, ['/api/leads/route','/demo/page','/manifest.webmanifest/route','/page','/robots.txt/route','/sitemap.xml/route','/trends/page']);
});

for (const [i, page] of pages.entries()) {
  test(page + ' has valid internal links, anchors and images', () => {
    assert.match(html[i], /<h1[ >]/);
    for (const [, href] of html[i].matchAll(/<a\b[^>]*? href="([^"]+)"/g)) {
      if (/^(mailto:|https:)/.test(href)) continue;
      const url = new URL(href, 'http://localhost' + page);
      const target = pages.indexOf(url.pathname);
      assert.notEqual(target, -1, href);
      if (url.hash) assert.ok(html[target].includes('id="' + url.hash.slice(1) + '"'), href);
    }
    for (const [, src] of html[i].matchAll(/<(?:img|image)\b[^>]*? (?:src|href)="([^"]+)"/g)) {
      const url = new URL(src.replaceAll('&amp;', '&'), 'http://localhost');
      const path = url.searchParams.get('url') || url.pathname;
      assert.ok(existsSync('public' + path), path);
    }
  });
}
test('FAQ accordion, email and demo consent fields', () => {
  assert.equal(html[0].match(/<details name="gently-faq"/g)?.length, 5);
  assert.match(html[1], /name="consent"/);
  assert.match(html[2], /id="trends-email"/);
});

const route = {};
const compiled = ts.transpile(read('src/app/api/leads/route.ts'), {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022});
const sent = [];
const fakeFetch = async (_, options) => { sent.push(JSON.parse(options.body)); return {ok:true}; };
const env = {RESEND_API_KEY:'fake', LEADS_FROM_EMAIL:'from@example.com', LEADS_TO_EMAIL:'to@example.com'};
new Function('exports','require','fetch','process',compiled)(route,createRequire(import.meta.url),fakeFetch,{env});
const post = (body, origin = 'http://localhost', ip = 'local') => route.POST(new Request('http://localhost/api/leads', {
  method:'POST', headers:{'x-forwarded-for':ip,host:'localhost', origin, 'content-type':'application/json'}, body:JSON.stringify(body),
}));
const common = {company:'Example',email:'test@example.com',sector:'Tech',icp:'Founders'};
test('Reject invalid origin, missing consent and invalid email',async()=>{
  assert.equal((await post({}, 'https://other.example')).status,403);
  assert.equal((await post({...common,type:'demo',name:'Alex'})).status,400);
  assert.equal((await post({...common,type:'trends',period:'Today',email:'bad'})).status,400);
  assert.equal(sent.length,0);
});
test('Demo, trends and planner send correct notifications through a mock',async()=>{
  const start = new Date();
  start.setUTCDate(start.getUTCDate() + 8 - start.getUTCDay());
  start.setUTCHours(10,30,0,0);
  for(const body of [{type:'demo',name:'Alex',consent:true,startsAt:start.toISOString(),timeZone:'Europe/Berlin'},{type:'trends',period:'Today'},{type:'letter',domain:'example.com',country:'DE',quantity:'10'}]){
    assert.equal((await post({...common,...body})).status,200);
  }
  assert.equal(sent.length,3);
  assert.deepEqual(sent[0].to,[env.LEADS_TO_EMAIL]);
  assert.match(sent[0].text,/Preferred time: .*1[12]:30 .*Europe\/Berlin/);
  assert.ok(sent[0].text.includes(start.toISOString()));
  assert.equal(sent[0].reply_to,common.email);
  assert.equal(sent[1].reply_to,common.email);
  assert.match(sent[2].text,/example.com/);
  assert.equal((await post({})).status,429);
});

test('Demo requires a valid future slot and time zone', async () => {
  const demo = {...common,type:'demo',name:'Alex',consent:true,timeZone:'UTC'};
  const before = sent.length;
  const sunday = new Date();
  sunday.setUTCDate(sunday.getUTCDate()+7-sunday.getUTCDay());
  sunday.setUTCHours(10,0,0,0);
  for (const fields of [{}, {startsAt:'2020-01-01T10:00:00Z'}, {startsAt:sunday.toISOString()},
    {startsAt:sunday.toISOString(),timeZone:'Invalid/Zone'}]) {
    assert.equal((await post({...demo,...fields},undefined,'slot-test')).status,400);
  }
  assert.equal(sent.length,before);
});
