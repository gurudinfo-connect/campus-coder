const workerData=JSON.parse(process.argv[2]);
const parentPort={postMessage:r=>process.stdout.write(JSON.stringify(r))};
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
const seed=readFileSync(new URL('./data/sql-practice-seed.sql',import.meta.url),'utf8');
let db;
try{
 db=new DatabaseSync(':memory:',{allowExtension:false});db.exec('PRAGMA trusted_schema=OFF; PRAGMA temp_store=MEMORY; PRAGMA max_page_count=256;');db.exec(seed);
 let sql=workerData.sql,results=[];
 // Conservative local teaching subset. Deny file/extension access, virtual tables and administrative operations.
 if(/\b(?:attach|detach|pragma(?:_\w+)?|vacuum|load_extension|readfile|writefile|fts\w*|sqlite_dbpage|sqlite_dbdata|sqlite_dbptr|randomblob|zeroblob|printf|format|glob|replace)\b/i.test(sql))throw Error('This operation is not enabled in the practice database. Use your local database client for this example.');
 const trim=s=>s.replace(/^(?:\s+|;|--[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)+/,'');
 sql=trim(sql);
 while(sql){
  if(results.length>=12)throw Error('Run at most 12 statements at once.');
  if(!/^(?:SELECT\b|WITH\b|INSERT\b|UPDATE\b|DELETE\b|CREATE\s+(?:TABLE|VIEW|(?:UNIQUE\s+)?INDEX)\b|DROP\s+(?:TABLE|VIEW|INDEX)\b|ALTER\s+TABLE\b|BEGIN\b|SAVEPOINT\b|RELEASE\b|COMMIT\b|ROLLBACK\b|EXPLAIN\s+QUERY\s+PLAN\b)/i.test(sql))throw Error('Unsupported statement in SQLite practice. MySQL and Oracle-specific commands require their own client.');
  const st=db.prepare(sql);const source=st.sourceSQL; if(!source||!sql.startsWith(source))throw Error('Unable to split statement.');sql=trim(sql.slice(source.length));
  const cols=st.columns().map(c=>c.name); if(cols.length){st.setReturnArrays(true);st.setReadBigInts(true);const rows=[];let truncated=false;for(const row of st.iterate()){if(rows.length===100){truncated=true;break}rows.push(row.map(x=>typeof x==='bigint'?x.toString():typeof x==='string'?x.slice(0,500):x instanceof Uint8Array?'[binary data]':x));}results.push({columns:cols,rows,truncated});}else{const r=st.run();results.push({message:/^\s*(?:INSERT|UPDATE|DELETE)\b/i.test(source)?`Statement completed. Changes: ${r.changes}.`:`Statement completed.`});}
 }
 parentPort.postMessage({results});
}catch(e){parentPort.postMessage({error:String(e.message).slice(0,500)})}finally{db?.close()}
