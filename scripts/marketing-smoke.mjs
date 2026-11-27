import assert from 'node:assert/strict';
const base=process.env.TEST_BASE_URL||'http://localhost:3000';
for(const path of ['/','/quotematiq','/about','/demo','/contact','/privacy','/terms','/cargomatiq','/blog']){
 const response=await fetch(base+path);assert.equal(response.status,200,path);const html=await response.text();assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path+' has one h1');assert.ok(html.includes('id="main"'),path+' has main landmark');assert.ok(html.includes('rel="canonical"'),path+' has canonical');
}
for(const path of ['/services','/products']){const response=await fetch(base+path,{redirect:'manual'});assert.equal(response.status,308);assert.equal(response.headers.get('location'),'/quotematiq')}
assert.equal((await fetch(base+'/does-not-exist')).status,404);
const send=(body,extra={})=>fetch(base+'/api/lead',{method:'POST',headers:{Origin:base,'Content-Type':'application/json',...extra},body:JSON.stringify(body)});
const valid={intent:'demo',name:'Test Person',email:'test@example.com',company:'Example Freight',details:''};
assert.equal((await send(valid,{Origin:'https://unrelated.invalid'})).status,403);
assert.equal((await send({...valid,name:' '})).status,400);
assert.equal((await send({...valid,email:'broken'})).status,400);
assert.equal((await send({...valid,website:'spam'})).status,400);
assert.equal((await send({...valid,details:'x'.repeat(1501)})).status,400);
assert.equal((await send({...valid,details:'x'.repeat(13000)})).status,413);
assert.equal((await send({...valid,mode:'invented'})).status,400);
assert.equal((await send(valid)).status,503,'Unconfigured delivery must never report success');
const sitemap=await (await fetch(base+'/sitemap.xml')).text();assert.ok(!sitemap.includes('/cargomatiq'));assert.ok(sitemap.includes('/quotematiq'));
console.log('PASS: routes, metadata, redirects, 404, validation, spam field, payload limit, origin control, disabled delivery, sitemap');
