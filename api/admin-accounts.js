// Private FARMCAST EA account register. Never expose the Supabase secret key to the browser.
const json=(res,status,body)=>res.status(status).json(body);
const env=name=>(process.env[name]||"").trim();
const base=()=>env("SUPABASE_URL").replace(/\/$/,"");
const adminKey=()=>env("SUPABASE_SECRET_KEY")||env("SUPABASE_SERVICE_ROLE_KEY");
async function requireAdmin(req){
  const token=(req.headers.authorization||"").replace(/^Bearer\s+/i,"");
  if(!token||!env("SUPABASE_ANON_KEY")||!adminKey())return null;
  const r=await fetch(base()+"/auth/v1/user",{headers:{apikey:env("SUPABASE_ANON_KEY"),Authorization:"Bearer "+token}});
  if(!r.ok)return null;
  const user=await r.json();
  const allowed=env("FARMCAST_ADMIN_EMAILS").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean);
  return user.email&&user.email_confirmed_at&&allowed.includes(user.email.toLowerCase())?user:null;
}
async function adminFetch(path){
  const key=adminKey();
  const headers={apikey:key,...(key.startsWith("sb_secret_")?{}:{Authorization:"Bearer "+key})};
  const r=await fetch(base()+path,{headers});
  const raw=await r.text();let data;
  try{data=raw?JSON.parse(raw):{};}catch{throw new Error("Supabase Auth returned an unreadable response.");}
  if(!r.ok)throw new Error(data.msg||data.message||"Could not load registered accounts.");
  return data;
}
async function profilesFor(ids){
  if(!ids.length)return [];
  const key=adminKey();
  const query=new URLSearchParams({select:"id,display_name,role,created_at",id:"in.("+ids.join(",")+")"});
  const headers={apikey:key,...(key.startsWith("sb_secret_")?{}:{Authorization:"Bearer "+key})};
  const r=await fetch(base()+"/rest/v1/profiles?"+query,{headers});
  const raw=await r.text();let data;
  try{data=raw?JSON.parse(raw):[];}catch{throw new Error("Could not read account profiles.");}
  if(!r.ok)throw new Error(data.message||"Could not read account profiles.");
  return data;
}
export default async function handler(req,res){
  res.setHeader("Cache-Control","no-store, private");
  if(req.method!=="GET"){res.setHeader("Allow","GET");return json(res,405,{error:"Method not allowed."});}
  const admin=await requireAdmin(req);
  if(!admin)return json(res,401,{error:"Sign in with an approved FARMCAST EA administrator account."});
  try{
    const users=[];
    for(let page=1;page<=100;page++){
      const result=await adminFetch("/auth/v1/admin/users?page="+page+"&per_page=100");
      const batch=Array.isArray(result.users)?result.users:[];
      users.push(...batch);
      if(batch.length<100)break;
    }
    const profiles=[];
    for(let i=0;i<users.length;i+=100)profiles.push(...await profilesFor(users.slice(i,i+100).map(u=>u.id)));
    const byId=new Map(profiles.map(p=>[p.id,p]));
    const accounts=users.map(u=>{
      const p=byId.get(u.id)||{};
      const meta=u.user_metadata||{};
      return {
        id:u.id,
        name:p.display_name||meta.full_name||meta.name||meta.display_name||"",
        email:u.email||"",
        role:p.role||"unassigned",
        created_at:u.created_at||p.created_at||null,
        email_confirmed:!!u.email_confirmed_at,
        last_sign_in_at:u.last_sign_in_at||null,
        status:u.banned_until&&new Date(u.banned_until)>new Date()?"suspended":u.email_confirmed_at?"active":"pending verification"
      };
    }).sort((a,b)=>String(b.created_at||"").localeCompare(String(a.created_at||"")));
    return json(res,200,{accounts,total:accounts.length});
  }catch(e){
    console.error("FARMCAST EA account register:",e.message);
    return json(res,500,{error:"Unable to load the account register. Check server configuration and logs."});
  }
}
