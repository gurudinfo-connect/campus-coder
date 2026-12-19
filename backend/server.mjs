import {COURSE_SLUGS} from './course-catalogue.mjs';
import {practiceJava,javaEnabled} from './java-practice.mjs';
import {practiceSQL} from './sql-practice.mjs';
import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
const here=fileURLToPath(new URL('.',import.meta.url)), dir=resolve(here,'data');mkdirSync(dir,{recursive:true});
const db=new DatabaseSync(process.env.DB_PATH||resolve(dir,'campuscoder.sqlite'));db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT NOT NULL,email TEXT UNIQUE NOT NULL,password TEXT NOT NULL,role TEXT NOT NULL DEFAULT 'student' CHECK(role IN ('student','faculty','admin')),active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS courses(id INTEGER PRIMARY KEY,slug TEXT UNIQUE NOT NULL,title TEXT NOT NULL,icon TEXT NOT NULL,description TEXT NOT NULL,kind TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS lessons(id INTEGER PRIMARY KEY,course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,module TEXT NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL DEFAULT '',example_code TEXT NOT NULL DEFAULT '',example_lang TEXT NOT NULL DEFAULT '',try_it_html TEXT NOT NULL DEFAULT '',try_it_css TEXT NOT NULL DEFAULT '',try_it_js TEXT NOT NULL DEFAULT '',duration TEXT NOT NULL DEFAULT '',video TEXT NOT NULL DEFAULT '',material TEXT NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS progress(user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE, PRIMARY KEY(user_id,lesson_id));
CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY,value TEXT);`);
const q=(s,...p)=>db.prepare(s).all(...p), one=(s,...p)=>db.prepare(s).get(...p), run=(s,...p)=>db.prepare(s).run(...p);
for(const [name,definition] of [['category',"TEXT NOT NULL DEFAULT ''"],['reference',"TEXT NOT NULL DEFAULT ''"],['archived','INTEGER NOT NULL DEFAULT 0']]){
 if(!q('PRAGMA table_info(courses)').some(c=>c.name===name))db.exec('ALTER TABLE courses ADD COLUMN '+name+' '+definition);
}
function hash(p){const s=randomBytes(16).toString('hex');return s+':'+scryptSync(p,s,64).toString('hex')}
function check(p,h){const [s,x]=h.split(':');return timingSafeEqual(Buffer.from(x,'hex'),scryptSync(p,s,64))}
const tokenHash=t=>createHash('sha256').update(t).digest('hex');
const newLesson=(id,module,l)=>run('INSERT INTO lessons(course_id,module,title,content,example_code,example_lang,try_it_html,try_it_css,try_it_js,duration) VALUES(?,?,?,?,?,?,?,?,?,?)',id,module,l.title||l.t,l.content||'',l.example_code||'',l.example_lang||'',l.try_it_html||'',l.try_it_css||'',l.try_it_js||'',l.d||'');
if(!one("SELECT value FROM meta WHERE key='seed'")){db.exec('BEGIN');try{
 for(const c of JSON.parse(readFileSync(resolve(dir,'detailed.json'),'utf8'))){const id=Number(run('INSERT INTO courses(slug,title,icon,description,kind) VALUES(?,?,?,?,?)',c.slug+'-tutorial',c.title,c.icon,c.description,'tutorial').lastInsertRowid);for(const l of c.lessons)newLesson(id,'Detailed tutorial',l)}
 for(const [slug,c] of Object.entries(JSON.parse(readFileSync(resolve(dir,'catalog.json'),'utf8')))){const id=Number(run('INSERT INTO courses(slug,title,icon,description,kind) VALUES(?,?,?,?,?)',slug,c.title,c.icon,c.desc,'outline').lastInsertRowid);for(const m of c.modules)for(const l of m.lessons)newLesson(id,m.t,l)}
 run("INSERT INTO meta VALUES('seed','1')");db.exec('COMMIT');}catch(e){db.exec('ROLLBACK');throw e}}
// Versioned additive migration: preserves old lesson IDs, accounts and progress.
if(!one("SELECT value FROM meta WHERE key='learning-v2'")){db.exec('BEGIN');try{
 for(const [i,c] of JSON.parse(readFileSync(resolve(dir,'learning-v2.json'),'utf8')).entries()){
  const existing={'HTML':'html-tutorial','CSS':'css-tutorial','JavaScript':'javascript-tutorial'}[c.title];
  const old=existing?one('SELECT id FROM courses WHERE slug=?',existing):null;
  let id;
  if(old){id=old.id;run('UPDATE courses SET category=?,reference=? WHERE id=?',c.group,c.reference,id);}
  else{id=Number(run('INSERT INTO courses(slug,title,icon,description,kind,category,reference) VALUES(?,?,?,?,?,?,?)','library-'+(i+1),c.title,'📘',c.lessons.length?'Original CampusCoder lessons and linked official tutorials.':'Read the official tutorial online; local notes are not yet published.',c.lessons.length?'tutorial':'reference',c.group,c.reference).lastInsertRowid)}
  for(const l of c.lessons)newLesson(id,l.module,l);
 }
 run("INSERT INTO meta VALUES('learning-v2','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
// Local curriculum migration: additive, idempotent, preserves account and lesson IDs.
if(!one("SELECT value FROM meta WHERE key='learning-v3'")){db.exec('BEGIN');try{
 const curriculum=JSON.parse(readFileSync(resolve(dir,'learning-v3.json'),'utf8'));
 const sourceIds={};
 for(const [title,lessons] of Object.entries(curriculum.subjects)){
  let c=one("SELECT * FROM courses WHERE title=? AND slug LIKE 'library-%'",title)||one("SELECT * FROM courses WHERE title=? AND slug LIKE '%-tutorial'",title);
  if(!c){const id=Number(run('INSERT INTO courses(slug,title,icon,description,kind,category) VALUES(?,?,?,?,?,?)','local-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-'),title,'📘','Local chapters, worked examples and exercises.','tutorial','Application development').lastInsertRowid);c=one('SELECT * FROM courses WHERE id=?',id)}
  sourceIds[title]=c.id;
  for(const [name,exercise] of Object.entries(curriculum.legacyExercises)){
   const old=one("SELECT id,content FROM lessons WHERE course_id=? AND title=? AND module='Detailed tutorial'",c.id,name);
   if(old&&!old.content.includes('Reveal solution'))run('UPDATE lessons SET content=content||? WHERE id=?',exercise,old.id);
  }
  run('UPDATE courses SET kind=?,description=? WHERE id=?','tutorial','Learn inside CampusCoder with written chapters, worked examples and exercises.',c.id);
  for(const l of lessons){if(!one('SELECT id FROM lessons WHERE course_id=? AND title=? AND length(content)>0',c.id,l.title))newLesson(c.id,l.module,l)}
 }
 for(const [slug,subjects] of Object.entries(curriculum.tracks)){
  const c=one('SELECT * FROM courses WHERE slug=?',slug);if(!c)throw Error('Missing track '+slug);
  run('UPDATE courses SET kind=?,category=?,description=? WHERE id=?','tutorial','Career learning tracks','A structured collection of local subject chapters and exercises.',c.id);
  for(const title of subjects){const source=sourceIds[title];if(!source)throw Error('Missing subject '+title);
   for(const l of q("SELECT * FROM lessons WHERE course_id=? AND length(trim(content))>0 ORDER BY id",source)){
    const existing=one('SELECT id,content FROM lessons WHERE course_id=? AND title=? ORDER BY id LIMIT 1',c.id,l.title);
    if(existing){if(!existing.content.trim())run('UPDATE lessons SET module=?,content=?,example_code=?,example_lang=?,try_it_html=?,try_it_css=?,try_it_js=?,duration=? WHERE id=?',title+' · '+l.module,l.content,l.example_code,l.example_lang,l.try_it_html,l.try_it_css,l.try_it_js,l.duration,existing.id);}
    else newLesson(c.id,title+' · '+l.module,{...l,d:l.duration});
   }
  }
 }
 run("INSERT INTO meta VALUES('learning-v3','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
// HTML5 handbook import: keep legacy rows and their progress; hide them from the active curriculum.
const handbook=JSON.parse(readFileSync(resolve(dir,'html-handbook.json'),'utf8'));
for(const [name,definition] of [['archived','INTEGER NOT NULL DEFAULT 0'],['source_start','INTEGER'],['source_end','INTEGER']]){
 if(!q('PRAGMA table_info(lessons)').some(c=>c.name===name))db.exec('ALTER TABLE lessons ADD COLUMN '+name+' '+definition);
}
if(!one("SELECT value FROM meta WHERE key='html-handbook-v1'")){db.exec('BEGIN');try{
 const c=one("SELECT id FROM courses WHERE slug='html-tutorial'");if(!c)throw Error('HTML course missing');
 const old=q('SELECT * FROM lessons WHERE course_id=? AND archived=0',c.id);
 run('UPDATE lessons SET archived=1 WHERE course_id=?',c.id);
 run('UPDATE courses SET description=?,reference=? WHERE id=?','Complete step-by-step HTML5 course: tutorials, forms, graphics, media, accessibility, Web APIs, projects, quiz and technical lookup.','',c.id);
 const aliases={'Introduction to HTML':'HTML Introduction','HTML Document Structure':'HTML Basic','Headings and Paragraphs':'','Links and Images':'','Lists':'HTML Lists','Tables':'HTML Tables','Forms':'HTML Forms','Semantic HTML':'HTML Semantics'};
 for(const l of handbook.lessons){
  const id=Number(newLesson(c.id,l.module,{...l,d:l.duration}).lastInsertRowid);
  run('UPDATE lessons SET source_start=?,source_end=? WHERE id=?',l.page_start,l.page_end,id);
  // Copy completed status only for unambiguous title matches, never for a merged old chapter.
  const duplicates=handbook.lessons.filter(x=>x.title===l.title).length;
  if(duplicates===1)for(const legacy of old){if((aliases[legacy.title]??legacy.title)===l.title)run('INSERT OR IGNORE INTO progress(user_id,lesson_id) SELECT user_id,? FROM progress WHERE lesson_id=?',id,legacy.id)}
 }
 run("INSERT INTO meta VALUES('html-handbook-v1','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
// CSS handbook plus interactive practice for both handbooks. Existing HTML IDs remain stable.
const cssHandbook=JSON.parse(readFileSync(resolve(dir,'css-handbook.json'),'utf8'));
if(!q('PRAGMA table_info(lessons)').some(c=>c.name==='practice_json'))db.exec("ALTER TABLE lessons ADD COLUMN practice_json TEXT NOT NULL DEFAULT '{}'");
if(!one("SELECT value FROM meta WHERE key='css-handbook-v1'")){db.exec('BEGIN');try{
 const c=one("SELECT id FROM courses WHERE slug='css-tutorial'");if(!c)throw Error('CSS course missing');
 const old=q('SELECT * FROM lessons WHERE course_id=? AND archived=0',c.id);
 run('UPDATE lessons SET archived=1 WHERE course_id=?',c.id);
 run('UPDATE courses SET description=?,reference=? WHERE id=?','Complete CSS course: 135 ordered chapters, eight milestone projects, Flexbox, Grid, responsive design, Sass and practical exercises.','',c.id);
 for(const l of cssHandbook.lessons){
  const id=Number(newLesson(c.id,l.module,{...l,d:l.duration}).lastInsertRowid);
  run('UPDATE lessons SET source_start=?,source_end=?,practice_json=? WHERE id=?',l.page_start,l.page_end,JSON.stringify(l.practice),id);
  if(cssHandbook.lessons.filter(x=>x.title===l.title).length===1)for(const legacy of old)if(legacy.title===l.title)run('INSERT OR IGNORE INTO progress(user_id,lesson_id) SELECT user_id,? FROM progress WHERE lesson_id=?',id,legacy.id);
 }
 run("INSERT INTO meta VALUES('css-handbook-v1','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
if(!one("SELECT value FROM meta WHERE key='html-practice-v1'")){db.exec('BEGIN');try{
 const c=one("SELECT id FROM courses WHERE slug='html-tutorial'");
 for(const l of handbook.lessons){
  const existing=one('SELECT id FROM lessons WHERE course_id=? AND title=? AND module=? AND source_start=? AND archived=0',c.id,l.title,l.module,l.page_start);
  if(!existing)throw Error('Missing HTML handbook lesson '+l.title);
  run('UPDATE lessons SET content=?,practice_json=? WHERE id=?',l.content,JSON.stringify(l.practice),existing.id);
 }
 run("INSERT INTO meta VALUES('html-practice-v1','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
// SQL handbook migration: replaces only the standalone SQL curriculum; old rows remain archived.
const sqlHandbook=JSON.parse(readFileSync(resolve(dir,'sql-handbook.json'),'utf8'));
if(!one("SELECT value FROM meta WHERE key='sql-handbook-v1'")){db.exec('BEGIN');try{
 const c=one("SELECT id FROM courses WHERE slug='library-48' AND title='SQL'");if(!c)throw Error('SQL course missing');
 const old=q('SELECT * FROM lessons WHERE course_id=? AND archived=0',c.id);
 run('UPDATE lessons SET archived=1 WHERE course_id=?',c.id);
 run('UPDATE courses SET description=?,reference=?,kind=? WHERE id=?','Complete SQL & DBMS handbook: MySQL, Oracle, schema design, queries, transactions, database objects, normalization and practical assessment.','','tutorial',c.id);
 for(const l of sqlHandbook.lessons){
  const id=Number(newLesson(c.id,l.module,{...l,d:l.duration}).lastInsertRowid);
  run('UPDATE lessons SET source_start=?,source_end=?,practice_json=? WHERE id=?',l.page_start,l.page_end,JSON.stringify(l.practice),id);
  for(const legacy of old)if(legacy.title===l.title)run('INSERT OR IGNORE INTO progress(user_id,lesson_id) SELECT user_id,? FROM progress WHERE lesson_id=?',id,legacy.id);
 }
 run("INSERT INTO meta VALUES('sql-handbook-v1','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
// JavaScript handbook migration, preserving archived progress and all other subjects.
const jsHandbook=JSON.parse(readFileSync(resolve(dir,'javascript-handbook.json'),'utf8'));
if(!one("SELECT value FROM meta WHERE key='javascript-handbook-v1'")){db.exec('BEGIN');try{
 const c=one("SELECT id FROM courses WHERE slug='javascript-tutorial'");if(!c)throw Error('JavaScript course missing');
 const old=q('SELECT * FROM lessons WHERE course_id=? AND archived=0',c.id);
 run('UPDATE lessons SET archived=1 WHERE course_id=?',c.id);
 run('UPDATE courses SET description=?,reference=?,kind=? WHERE id=?','Complete JavaScript handbook: fundamentals, browser APIs, advanced language features, legacy technologies, applied labs, capstone and assessment.','','tutorial',c.id);
 for(const l of jsHandbook.lessons){
  const id=Number(newLesson(c.id,l.module,{...l,d:l.duration}).lastInsertRowid);
  run('UPDATE lessons SET source_start=?,source_end=?,practice_json=? WHERE id=?',l.page_start,l.page_end,JSON.stringify(l.practice),id);
  if(jsHandbook.lessons.filter(x=>x.title===l.title).length===1)for(const legacy of old)if(legacy.title===l.title)run('INSERT OR IGNORE INTO progress(user_id,lesson_id) SELECT user_id,? FROM progress WHERE lesson_id=?',id,legacy.id);
 }
 run("INSERT INTO meta VALUES('javascript-handbook-v1','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
// Python handbook migration, preserving archived progress and all other subjects.
const pythonHandbook=JSON.parse(readFileSync(resolve(dir,'python-handbook.json'),'utf8'));
if(!one("SELECT value FROM meta WHERE key='python-handbook-v1'")){db.exec('BEGIN');try{
 const c=one("SELECT id FROM courses WHERE slug='library-29' AND title='Python'");if(!c)throw Error('Python course missing');
 const old=q('SELECT * FROM lessons WHERE course_id=? AND archived=0',c.id);
 run('UPDATE lessons SET archived=1 WHERE course_id=?',c.id);
 run('UPDATE courses SET description=?,reference=?,kind=? WHERE id=?','Complete Python handbook: fundamentals, functions, data structures, object-oriented programming, advanced Python, applied labs, capstone and assessment.','','tutorial',c.id);
 for(const l of pythonHandbook.lessons){
  const id=Number(newLesson(c.id,l.module,{...l,d:l.duration}).lastInsertRowid);
  run('UPDATE lessons SET source_start=?,source_end=?,practice_json=? WHERE id=?',l.page_start,l.page_end,JSON.stringify(l.practice),id);
  if(pythonHandbook.lessons.filter(x=>x.title===l.title).length===1)for(const legacy of old)if(legacy.title===l.title)run('INSERT OR IGNORE INTO progress(user_id,lesson_id) SELECT user_id,? FROM progress WHERE lesson_id=?',id,legacy.id);
 }
 run("INSERT INTO meta VALUES('python-handbook-v1','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
// Java handbook migration, preserving archived progress and all other subjects.
const javaHandbook=JSON.parse(readFileSync(resolve(dir,'java-handbook.json'),'utf8'));
if(!one("SELECT value FROM meta WHERE key='java-handbook-v1'")){db.exec('BEGIN');try{
 const c=one("SELECT id FROM courses WHERE slug='library-30' AND title='Java'");if(!c)throw Error('Java course missing');
 const old=q('SELECT * FROM lessons WHERE course_id=? AND archived=0',c.id);
 run('UPDATE lessons SET archived=1 WHERE course_id=?',c.id);
 run('UPDATE courses SET description=?,reference=?,kind=? WHERE id=?','Complete Java handbook: fundamentals, methods, classes, collections, errors, files, advanced Java, technical lookup, capstone and assessment.','','tutorial',c.id);
 for(const l of javaHandbook.lessons){
  const id=Number(newLesson(c.id,l.module,{...l,d:l.duration}).lastInsertRowid);
  run('UPDATE lessons SET source_start=?,source_end=?,practice_json=? WHERE id=?',l.page_start,l.page_end,JSON.stringify(l.practice),id);
  if(javaHandbook.lessons.filter(x=>x.title===l.title).length===1)for(const legacy of old)if(legacy.title===l.title)run('INSERT OR IGNORE INTO progress(user_id,lesson_id) SELECT user_id,? FROM progress WHERE lesson_id=?',id,legacy.id);
 }
 run("INSERT INTO meta VALUES('java-handbook-v1','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
// V10: restore the original catalogue boundary while retaining the full SQL/Python/Java handbooks.
if(!one("SELECT value FROM meta WHERE key='catalog-v10'")){db.exec('BEGIN');try{
 const boundary=one("SELECT id FROM courses WHERE slug='django' AND title='Django Framework'");
 if(!boundary)throw Error('Django catalogue boundary missing');
 for(const [sourceSlug,targetSlug] of [['library-48','sql'],['library-29','python'],['library-30','java']]){
  const source=one('SELECT * FROM courses WHERE slug=?',sourceSlug),target=one('SELECT * FROM courses WHERE slug=?',targetSlug);
  if(!source||!target)throw Error('Missing handbook course '+sourceSlug);
  // Preserve earlier lessons, including custom content and completion records. Move handbook IDs unchanged.
  const handbookLessons=q('SELECT id,title FROM lessons WHERE course_id=? AND archived=0 AND source_start IS NOT NULL ORDER BY id',source.id);
  if(!handbookLessons.length)throw Error('Missing handbook lessons '+sourceSlug);
  const prior=q('SELECT id,title FROM lessons WHERE course_id=? AND archived=0',target.id);
  for(const l of handbookLessons){
   const matches=prior.filter(x=>x.title===l.title);
   if(matches.length===1&&handbookLessons.filter(x=>x.title===l.title).length===1)run('INSERT OR IGNORE INTO progress(user_id,lesson_id) SELECT user_id,? FROM progress WHERE lesson_id=?',l.id,matches[0].id);
   run('UPDATE lessons SET course_id=? WHERE id=?',target.id,l.id);
  }
  // Keep earlier material in its original course, after the ordered handbook chapters.
  run('UPDATE courses SET description=?,reference=?,kind=? WHERE id=?',source.description,'','tutorial',target.id);
 }
 run('UPDATE courses SET archived=1 WHERE id>?',boundary.id);
 run("INSERT INTO meta VALUES('catalog-v10','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
// V11: original React curriculum, in the existing React and Next.js course.
const reactHandbook=JSON.parse(readFileSync(resolve(dir,'react-handbook.json'),'utf8'));
if(!one("SELECT value FROM meta WHERE key='react-handbook-v1'")){db.exec('BEGIN');try{
 const c=one("SELECT id FROM courses WHERE slug='react' AND archived=0");if(!c)throw Error('React course missing');
 const old=q('SELECT id,title FROM lessons WHERE course_id=? AND archived=0',c.id);
 run('UPDATE lessons SET archived=1 WHERE course_id=?',c.id);
 run('UPDATE courses SET description=?,reference=?,kind=? WHERE id=?','React and Next.js: JSX, ES6, components, props, forms, routing, hooks, interactive coding exercises, assessment and course dashboard project.','','tutorial',c.id);
 for(const l of reactHandbook.lessons){
  const id=Number(newLesson(c.id,l.module,{...l,d:l.duration}).lastInsertRowid);
  run('UPDATE lessons SET source_start=?,source_end=?,practice_json=? WHERE id=?',l.page_start,l.page_end,JSON.stringify(l.practice),id);
  const matches=old.filter(x=>x.title.toLowerCase()===l.title.toLowerCase());
  if(matches.length===1)run('INSERT OR IGNORE INTO progress(user_id,lesson_id) SELECT user_id,? FROM progress WHERE lesson_id=?',id,matches[0].id);
 }
 run("INSERT INTO meta VALUES('react-handbook-v1','1')");db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e}}
// V12: enforce the original catalogue on EVERY startup, even if an old migration
// marker exists or imported data has accidentally reactivated archived courses.
const allowedSQL=COURSE_SLUGS.map(slug=>"'"+slug.replaceAll("'","''")+"'").join(',');
const orderSQL=COURSE_SLUGS.map((slug,i)=>"WHEN '"+slug.replaceAll("'","''")+"' THEN "+i).join(' ');
db.exec('BEGIN');try {
 const missing=COURSE_SLUGS.filter(slug=>!one('SELECT id FROM courses WHERE slug=?',slug));
 if(missing.length)throw Error('Missing required courses: '+missing.join(', '));
 db.exec(`UPDATE courses SET archived=CASE WHEN slug IN (${allowedSQL}) THEN 0 ELSE 1 END WHERE archived<>CASE WHEN slug IN (${allowedSQL}) THEN 0 ELSE 1 END;
 DROP VIEW IF EXISTS published_courses;
 CREATE VIEW published_courses AS SELECT courses.*, CASE slug ${orderSQL} END AS catalogue_order FROM courses WHERE archived=0 AND slug IN (${allowedSQL});`);
 db.exec('COMMIT');
}catch(e){db.exec('ROLLBACK');throw e;}
if(process.env.DEMO_MODE==='1')for(const [name,email,password,role] of [['Demo Student','student@campuscoder.test','StudentDemo!2026','student'],['Demo Faculty','faculty@campuscoder.test','FacultyDemo!2026','faculty'],['Demo Admin','admin@campuscoder.test','AdminDemo!2026','admin']]){if(!one('SELECT id FROM users WHERE email=?',email))run('INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)',name,email,hash(password),role)}
if(process.env.ADMIN_EMAIL&&process.env.ADMIN_PASSWORD){if(process.env.ADMIN_PASSWORD.length<12)throw Error('ADMIN_PASSWORD must have 12 characters');const email=process.env.ADMIN_EMAIL.toLowerCase();if(!one('SELECT id FROM users WHERE email=?',email))run('INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)','Administrator',email,hash(process.env.ADMIN_PASSWORD),'admin')}
const publicUser=u=>({id:u.id,name:u.name,email:u.email,role:u.role,active:u.active});const fail=(status,message)=>{throw Object.assign(new Error(message),{status})};
const str=(v,max=500)=>typeof v==='string'?v.trim().slice(0,max):'';
function url(v){if(!v)return '';try{const u=new URL(v);if(!['http:','https:'].includes(u.protocol))throw Error();return u.href}catch{fail(400,'Enter a valid HTTP or HTTPS resource URL')}}
const loginLimits=new Map();function limit(req){const k=req.socket.remoteAddress||'local',now=Date.now(),v=loginLimits.get(k)||{n:0,t:now};if(now-v.t>600000){v.n=0;v.t=now}if(++v.n>40)fail(429,'Too many authentication attempts. Try again later.');loginLimits.set(k,v)}
async function body(req){let t='';for await(const chunk of req){t+=chunk;if(t.length>200000)fail(413,'Request too large')}try{return JSON.parse(t||'{}')}catch{fail(400,'Invalid JSON')}}
function user(req){const t=(req.headers.authorization||'').match(/^Bearer ([a-f0-9]{64})$/)?.[1];if(!t)fail(401,'Sign in required');const u=one('SELECT u.* FROM users u JOIN sessions s ON s.user_id=u.id WHERE s.hash=? AND s.expires>? AND u.active=1',tokenHash(t),Date.now());if(!u)fail(401,'Session expired or account disabled');return u}
function session(u){const t=randomBytes(32).toString('hex');run('DELETE FROM sessions WHERE expires<=?',Date.now());run('INSERT INTO sessions VALUES(?,?,?)',tokenHash(t),u.id,Date.now()+8*3600000);return {token:t,user:publicUser(u)}}
function staff(u){if(!['admin','faculty'].includes(u.role))fail(403,'Staff access required')}
const allowed=(process.env.ALLOWED_ORIGINS||'http://localhost:5175,http://127.0.0.1:5175,https://localhost,http://localhost,capacitor://localhost').split(',');
const dist=resolve(here,'../frontend/dist'), mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
const server=http.createServer(async(req,res)=>{const origin=req.headers.origin;if(origin&&allowed.includes(origin)){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin')}res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization');res.setHeader('Access-Control-Allow-Methods','GET, POST, PATCH, DELETE, OPTIONS');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');if(req.method==='OPTIONS'){res.writeHead(204);return res.end()}
const send=(data,status=200)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
try{const p=new URL(req.url,'http://local').pathname,m=req.method;
if(!p.startsWith('/api/')){if(!existsSync(dist))return send({message:'Start the React frontend or build it first.'},404);let f=resolve(dist,'.'+p);if(f!==dist&&!f.startsWith(dist+sep))fail(403,'Forbidden');if(!existsSync(f)||!statSync(f).isFile())f=resolve(dist,'index.html');res.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream'});return res.end(readFileSync(f))}
if(p==='/api/health')return send({ok:true,version:'12.0',publishedCourses:COURSE_SLUGS.length});
if(p==='/api/register'&&m==='POST'){limit(req);const b=await body(req),name=str(b.name,100),email=str(b.email,200).toLowerCase(),pw=b.password;if(!name||!/^\S+@\S+\.\S+$/.test(email)||typeof pw!=='string'||pw.length<10||pw.length>128)fail(400,'Name, valid email and password of 10–128 characters required');if(one('SELECT id FROM users WHERE email=?',email))fail(409,'Email already registered');const id=Number(run('INSERT INTO users(name,email,password) VALUES(?,?,?)',name,email,hash(pw)).lastInsertRowid);return send(session(one('SELECT * FROM users WHERE id=?',id)),201)}
if(p==='/api/login'&&m==='POST'){limit(req);const b=await body(req),u=one('SELECT * FROM users WHERE email=?',str(b.email,200).toLowerCase());if(!u||!u.active||typeof b.password!=='string'||b.password.length>128||!check(b.password,u.password))fail(401,'Invalid email or password');return send(session(u))}
const u=user(req);
if(p==='/api/java-practice'&&m==='GET')return send({enabled:javaEnabled()});
if(p==='/api/java-practice'&&m==='POST'){const b=await body(req);return send(await practiceJava(b.code,b.stdin??''));}
if(p==='/api/sql-practice'&&m==='POST'){
  if(process.env.DEMO_MODE !== '1' ||
     process.env.HOST !== '127.0.0.1'){
    fail(403, 'Online SQL execution is disabled. Use a local SQL client.');
  }

  const b = await body(req);
  return send(await practiceSQL(b.sql));
}
if(p==='/api/me')return send(publicUser(u));
if(p==='/api/logout'&&m==='POST'){run('DELETE FROM sessions WHERE hash=?',tokenHash(req.headers.authorization.slice(7)));return send({ok:true})}
if(p==='/api/courses'&&m==='GET')return send(q(`SELECT c.*,COUNT(l.id) lesson_count,SUM(CASE WHEN p.lesson_id IS NULL THEN 0 ELSE 1 END) completed FROM published_courses c LEFT JOIN lessons l ON l.course_id=c.id AND l.archived=0 AND (length(trim(l.content))>0 OR length(l.video)>0 OR length(l.material)>0) LEFT JOIN progress p ON p.lesson_id=l.id AND p.user_id=? WHERE c.archived=0 GROUP BY c.id ORDER BY c.catalogue_order`,u.id));
let match=p.match(/^\/api\/courses\/(\d+)$/);if(match&&m==='GET'){const id=Number(match[1]),c=one('SELECT * FROM published_courses WHERE id=? AND archived=0',id);if(!c)fail(404,'Course not found');return send({...c,...(c.slug==='html-tutorial'?{handbook_overview:handbook.overview}:c.slug==='css-tutorial'?{handbook_overview:cssHandbook.overview}:c.slug==='sql'?{handbook_overview:sqlHandbook.overview}:c.slug==='javascript-tutorial'?{handbook_overview:jsHandbook.overview}:c.slug==='python'?{handbook_overview:pythonHandbook.overview}:c.slug==='java'?{handbook_overview:javaHandbook.overview}:c.slug==='react'?{handbook_overview:reactHandbook.overview}:{}),lessons:q(`SELECT l.id,l.title,l.module,l.duration,(length(l.content)>0) has_content,(length(l.video)>0) has_video,(length(l.material)>0) has_material,(p.lesson_id IS NOT NULL) completed FROM lessons l LEFT JOIN progress p ON p.lesson_id=l.id AND p.user_id=? WHERE l.course_id=? AND l.archived=0 AND (?=1 OR length(trim(l.content))>0 OR length(l.video)>0 OR length(l.material)>0) ORDER BY (l.source_start IS NULL),l.id`,u.id,id,Number(u.role!=='student'&&new URL(req.url,'http://local').searchParams.get('includeDrafts')==='1'))})}
match=p.match(/^\/api\/lessons\/(\d+)$/);if(match&&m==='GET'){const l=one('SELECT l.*,(p.lesson_id IS NOT NULL) completed FROM lessons l LEFT JOIN progress p ON p.lesson_id=l.id AND p.user_id=? WHERE l.id=? AND EXISTS(SELECT 1 FROM published_courses c WHERE c.id=l.course_id AND c.archived=0)',u.id,Number(match[1]));if(!l||l.archived)fail(404,'Lesson not found');return send(l)}
match=p.match(/^\/api\/lessons\/(\d+)\/progress$/);if(match&&m==='POST'){const id=Number(match[1]),l=one('SELECT l.* FROM lessons l JOIN published_courses c ON c.id=l.course_id WHERE l.id=? AND c.archived=0',id);if(!l||l.archived)fail(404,'Lesson not found');const b=await body(req);if(b.completed){if(!l.content&&!l.video&&!l.material)fail(400,'Learning resources have not been added');run('INSERT OR IGNORE INTO progress VALUES(?,?)',u.id,id)}else run('DELETE FROM progress WHERE user_id=? AND lesson_id=?',u.id,id);return send({ok:true})}
if(p==='/api/admin/users'&&m==='GET'){if(u.role!=='admin')fail(403,'Administrator access required');return send(q('SELECT id,name,email,role,active FROM users ORDER BY id'))}
match=p.match(/^\/api\/admin\/users\/(\d+)$/);if(match&&m==='PATCH'){if(u.role!=='admin')fail(403,'Administrator access required');const id=Number(match[1]),b=await body(req);if(id===u.id)fail(400,'Cannot modify your own admin access');if(!['student','faculty','admin'].includes(b.role)||typeof b.active!=='boolean')fail(400,'Invalid role or status');run('UPDATE users SET role=?,active=? WHERE id=?',b.role,Number(b.active),id);if(!b.active)run('DELETE FROM sessions WHERE user_id=?',id);return send({ok:true})}
if(p==='/api/admin/courses'&&m==='POST'){staff(u);fail(403,'Course catalogue is fixed. Manage lessons within the existing courses.')}
if(p==='/api/admin/lessons'&&m==='POST'){staff(u);const b=await body(req),id=Number(b.course_id),title=str(b.title,150);if(!title||!one('SELECT id FROM published_courses WHERE id=? AND archived=0',id))fail(400,'Course and title required');const r=run('INSERT INTO lessons(course_id,module,title,content,video,material) VALUES(?,?,?,?,?,?)',id,str(b.module,150)||'General',title,str(b.content,100000),url(b.video),url(b.material));return send({id:Number(r.lastInsertRowid)},201)}
match=p.match(/^\/api\/admin\/lessons\/(\d+)$/);if(match&&m==='PATCH'){staff(u);const id=Number(match[1]),b=await body(req);if(!one('SELECT l.id FROM lessons l JOIN published_courses c ON c.id=l.course_id WHERE l.id=? AND l.archived=0 AND c.archived=0',id))fail(404,'Lesson not found');if(!str(b.title,150))fail(400,'Title required');run('UPDATE lessons SET title=?,module=?,content=?,video=?,material=? WHERE id=?',str(b.title,150),str(b.module,150)||'General',str(b.content,100000),url(b.video),url(b.material),id);return send({ok:true})}
fail(404,'Route not found');}catch(e){if(!e.status)console.error(e);send({message:e.status?e.message:'Server error'},e.status||500)}});
server.listen(Number(process.env.PORT||8000),process.env.HOST||'127.0.0.1',()=>console.log('CampusCoder 12.0 API listening — 20 published courses; Django Framework is last'));
