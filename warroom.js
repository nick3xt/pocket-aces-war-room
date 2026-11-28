/* ===================== POCKET ACES WAR ROOM — engine ===================== */
"use strict";
const CFG={LID:"1385146455584436224",MYRID:7,posture:"Balanced Contender",untouchable:["ja'marr chase"]};
const B="https://api.sleeper.app/v1";
const FC="https://api.fantasycalc.com/values/current?isDynasty=true&numQbs=2&numTeams=10&ppr=1";

/* ---------- Shark dynasty values (Superflex · TE-premium), est. ---------- */
const SHARK={
"Josh Allen":7600,"Drake Maye":8900,"Jayden Daniels":8600,"Patrick Mahomes":7400,"Joe Burrow":7200,"Lamar Jackson":6600,"Brock Purdy":5200,"Caleb Williams":6800,"Jalen Hurts":6400,"Jared Goff":4200,"Dak Prescott":3400,"C.J. Stroud":6200,"Bo Nix":3600,"Jordan Love":5200,"Trevor Lawrence":4800,"J.J. McCarthy":5200,"Jaxson Dart":5000,"Cam Ward":5000,"Michael Penix Jr.":3800,"Bryce Young":3800,"Kyler Murray":3200,"Justin Herbert":4600,"Matthew Stafford":1800,"Baker Mayfield":4200,"Sam Darnold":2800,"Justin Fields":2400,"Anthony Richardson Sr.":2200,"Shedeur Sanders":2800,"Fernando Mendoza":3200,"Garrett Nussmeier":2600,"Jalen Milroe":2200,"Tyler Shough":1600,"Drew Allar":2000,"Deshaun Watson":250,"Daniel Jones":2600,"Carson Beck":2400,"Mac Jones":900,"Tua Tagovailoa":2000,"Geno Smith":1200,"Aaron Rodgers":500,"Kirk Cousins":500,"Carson Wentz":200,"Jameis Winston":300,"Malik Willis":500,"Tyler Huntley":200,"Tommy DeVito":150,"Jacoby Brissett":200,"Will Howard":1400,"Cade Klubnik":1600,"Jalon Daniels":1200,"Joe Milton":900,"Tanner McKee":800,"Marcus Mariota":150,"Jack Strand":600,
"Bijan Robinson":8800,"Jahmyr Gibbs":8400,"Ashton Jeanty":7800,"Jonathan Taylor":6600,"Christian McCaffrey":4000,"Kyren Williams":5000,"Quinshon Judkins":6400,"Omarion Hampton":6200,"De'Von Achane":5000,"Bucky Irving":6600,"James Cook III":5200,"Breece Hall":5000,"Josh Jacobs":4400,"Derrick Henry":3000,"Saquon Barkley":6000,"Chase Brown":4600,"TreVeyon Henderson":6000,"Kenneth Walker III":4200,"D'Andre Swift":2800,"Chuba Hubbard":3400,"RJ Harvey":4200,"Cam Skattebo":5000,"Kaytron Allen":3200,"Ollie Gordon II":4600,"Woody Marks":3000,"Jaylen Wright":2400,"Bhayshul Tuten":3400,"Kaleb Johnson":2800,"Trey Benson":3000,"Jeremiyah Love":6200,"Jonah Coleman":2400,"Tyrone Tracy Jr.":2600,"Tony Pollard":1800,"Rhamondre Stevenson":2200,"Jaylen Warren":2800,"Rico Dowdle":2600,"Zach Charbonnet":3600,"Braelon Allen":2800,"Blake Corum":2200,"Jordan Mason":2600,"Aaron Jones Sr.":1800,"Alvin Kamara":2000,"Austin Ekeler":900,"Najee Harris":1000,"Kareem Hunt":400,"Javonte Williams":3200,"Keaton Mitchell":2000,"Kyle Monangai":2600,"Demond Claiborne":1600,"Kimani Vidal":1800,"Dylan Sampson":2600,"Nicholas Singleton":4000,"J'Mari Taylor":1400,"Mike Washington Jr.":1800,"Trevor Etienne":1800,"Isiah Pacheco":1800,"Jordan James":2200,"Sean Tucker":1600,"Isaiah Davis":1400,"Rachaad White":2000,"Travis Etienne Jr.":2800,"Kendre Miller":1600,"Corey Kiner":900,"Chris Rodriguez Jr.":900,"Devin Neal":1400,"Jadarian Price":1200,"Jacory Croskey-Merritt":2200,"MarShawn Lloyd":1600,"Tyjae Spears":1800,"Tank Bigsby":1800,"Will Shipley":1200,"Jaydon Blue":2200,"CJ Donaldson":1400,"Emmett Johnson":1200,"Brashard Smith":1200,"Roschon Johnson":1800,"Samaje Perine":300,"Justice Hill":600,"Ty Johnson":500,"Ray Davis":1600,"AJ Dillon":500,"Khalil Herbert":500,"Brian Robinson Jr.":1800,"Jonathon Brooks":2200,"Audric Estime":1200,"Raheim Sanders":1400,"Jaleel McLaughlin":1200,"Dameon Pierce":600,"Adam Randall":1200,"Seth McGowan":800,"Jamal Haynes":700,"Chris Brooks":300,"Emanuel Wilson":600,"George Holani":500,"Kaelon Black":800,"Zonovan Knight":400,"Tyler Allgeier":1200,"Kenny Gainwell":1200,"Jacob Saylors":400,"Sione Vaki":700,
"Ja'Marr Chase":9300,"Malik Nabers":8600,"Brian Thomas Jr.":8000,"Puka Nacua":8000,"Marvin Harrison Jr.":7400,"Amon-Ra St. Brown":7000,"Nico Collins":6600,"CeeDee Lamb":7600,"Justin Jefferson":8000,"Garrett Wilson":6800,"Drake London":7000,"Jaxon Smith-Njigba":7600,"Tetairoa McMillan":6600,"Rome Odunze":6400,"Emeka Egbuka":6200,"Tee Higgins":5600,"Jameson Williams":5400,"Xavier Worthy":5600,"Zay Flowers":5400,"George Pickens":5400,"Ladd McConkey":6600,"Jordan Addison":4800,"Jerry Jeudy":3400,"DK Metcalf":4000,"Jaylen Waddle":4200,"Chris Olave":4400,"Keon Coleman":3600,"Luther Burden III":4800,"Matthew Golden":4600,"Jayden Reed":3000,"Rashee Rice":5800,"Courtland Sutton":2600,"Terry McLaurin":3400,"Tyreek Hill":1400,"A.J. Brown":4600,"DeVonta Smith":4800,"Tank Dell":2000,"Jakobi Meyers":2400,"Khalil Shakir":3800,"DJ Moore":3200,"Chris Godwin Jr.":2400,"Cooper Kupp":1200,"Stefon Diggs":1400,"Davante Adams":1600,"Mike Evans":1800,"Keenan Allen":900,"Brandin Cooks":400,"Demarcus Robinson":300,"Josh Downs":3200,"Marvin Mims Jr.":3000,"Troy Franklin":3400,"Jalen Royals":3000,"Germie Bernard":3000,"Zachariah Branch":2600,"Carnell Tate":5200,"Makai Lemon":4600,"Jordyn Tyson":4800,"Kyle Williams":3000,"Tory Horton":3400,"Jack Bech":2600,"Isaac TeSlaa":2000,"Tez Johnson":1800,"Chimere Dike":2000,"Elic Ayomanor":2800,"Antonio Williams":2200,"Savion Williams":2200,"Kayshon Boutte":2000,"Deebo Samuel Sr.":1600,"Wan'Dale Robinson":2200,"Quentin Johnston":3200,"Tre' Harris":4200,"Jaylin Noel":3200,"Deion Burks":2400,"Pat Bryant":2000,"Denzel Boston":2400,"KC Concepcion Jr.":2200,"Kevin Coleman Jr.":1800,"Michael Wilson":2000,"Adonai Mitchell":2000,"Dontayvion Wicks":1200,"Jahan Dotson":1600,"Rashod Bateman":2800,"Elijah Sarratt":2200,"Ja'Kobi Lane":2800,"Skyler Bell":1200,"Xavier Legette":1800,"Jalen Coker":2200,"Chris Brazzell II":1800,"Zavion Thomas":1200,"Kalif Raymond":400,"Andrei Iosivas":1400,"Mitch Tinsley":600,"Dohnte Meyers":600,"Colbie Young":1200,"Ryan Flournoy":1200,"Xavier Hutchinson":1000,"Nick Westbrook-Ikhine":500,"Alec Pierce":1600,"Parker Washington":1600,"Josh Cameron":900,"Cyrus Allen":900,"Tyquan Thornton":800,"Jalen Nailor":1000,"Cody White":400,"Tre Tucker":2600,"Malik Benson":1400,"Malik Washington":1800,"Caleb Douglas":1000,"Chris Bell":1200,"Jauan Jennings":2400,"Mack Hollins":400,"Romeo Doubs":1600,"DeMario Douglas":1600,"Efton Chism III":1400,"Devaughn Vele":1800,"Bryce Lance":1800,"Barion Brown":1800,"Malachi Fields":1800,"Isaiah Williams":1400,"Omar Cooper Jr.":2000,"Darius Cooper":1600,"Roman Wilson":1400,"Michael Pittman Jr.":2800,"Rashid Shaheed":1800,"Christian Watson":1600,"Skyy Moore":500,"Christian Kirk":1200,"Ricky Pearsall":2800,"Jordan Watkins":1200,"De'Zhaun Stribling":1000,"Jalen McMillan":1800,"Ted Hurst III":800,"Konata Mumpfield":1400,"CJ Daniels":1000,"Treylon Burks":1000,"Kendrick Bourne":400,"Jalen Brooks":600,
"Brock Bowers":8600,"Trey McBride":7200,"Colston Loveland":5600,"Tyler Warren":5400,"Sam LaPorta":5000,"Tucker Kraft":5600,"George Kittle":3400,"Mark Andrews":2400,"T.J. Hockenson":3000,"Travis Kelce":1400,"Dalton Kincaid":3800,"Jake Ferguson":3200,"Evan Engram":1600,"Kyle Pitts Sr.":2800,"David Njoku":2000,"Oronde Gadsden":4200,"Harold Fannin Jr.":3800,"Mason Taylor":3400,"Brenton Strange":2800,"Dallas Goedert":1600,"Isaiah Likely":2400,"AJ Barner":2400,"Darnell Washington":2600,"Theo Johnson":2200,"Pat Freiermuth":2000,"Chig Okonkwo":1800,"Cade Otton":2200,"Hunter Henry":1200,"Juwan Johnson":1600,"Dawson Knox":800,"Cole Kmet":1800,"Elijah Arroyo":2600,"Terrance Ferguson":3000,"Kenyon Sadiq":3000,"Oscar Delp":1400,"Gunnar Helm":2200,"Eli Raridon":1600,"Josh Cuevas":1000,"Noah Gray":900,"Charlie Kolar":700,"Colby Parkinson":800,"Tyler Higbee":700,"Michael Mayer":1800,"Greg Dulcich":700,"Will Kacmarek":1400,"Matt Hibner":900,"Tommy Tremble":900,"Darren Waller":700,"Mike Gesicki":800,"Nate Boerkircher":700,"Dalton Schultz":900,"Brevyn Spann-Ford":600,"Max Klare":1800,"Jake Tonges":600,
"Travis Hunter":6000
};
const SHARK_PICK={"2027-1-e":5200,"2027-1-m":4400,"2027-1-l":3600,"2027-2":2000,"2027-3":950,"2027-4":450,"2028-1-e":5000,"2028-1-m":4200,"2028-1-l":3400,"2028-2":1700,"2028-3":800,"2028-4":400,"2029-1":3800,"2029-2":1500,"2029-3":700,"2029-4":350};

/* ---------- player notes (sharp, personalized) ---------- */
const NOTE={
"Ja'Marr Chase":"Cornerstone. The one untouchable — build around him.",
"CeeDee Lamb":"Elite WR2 next to Chase; A+ get in the Gibbs deal. Hold.",
"Rome Odunze":"Ascending Y3 breakout; keep unless a true elite WR comes back.",
"Jahmyr Gibbs":"(dealt) — you flipped the league's RB1 for CeeDee+Dak+Brown+pick. Fleece.",
"Dak Prescott":"Startable QB2 upgrade; solves the weekly QB bleed. Win-now piece.",
"Jared Goff":"Lions-offense QB, great matchup floor. Trade bait if a younger QB is offered.",
"Bo Nix":"QB depth, rushing upside. Expendable in the right package.",
"De'Von Achane":"Torn ACL, out for 2026. Stash — value returns in the offseason.",
"Ollie Gordon II":"Inherited the Miami backfield after Achane. Live weekly flex, rising.",
"Chase Brown":"Bengals lead back; solid RB2 flex. Buy-low win from the CeeDee deal.",
"Cam Skattebo":"Giants rookie with real volume; ascending flex.",
"George Kittle":"Elite TE production but age 33 — win-now only. Sell if a contender overpays.",
"Dalton Kincaid":"Boom/bust TE1; your weekly TE play when healthy.",
"Tee Higgins":"WR depth you can flip; aging slightly, still a strong trade chip.",
"Jameson Williams":"Field-stretcher, boom weeks; sell-high candidate on a hot stretch.",
"DeVonta Smith":"Eagles WR1 post-AJ-Brown; win-now starter when healthy."
};

/* ---------- NFL team colors + abbr ---------- */
const TC={ARI:"#9b2743",ATL:"#a71930",BAL:"#241773",BUF:"#00338d",CAR:"#0085ca",CHI:"#0b162a",CIN:"#fb4f14",CLE:"#ff3c00",DAL:"#869397",DEN:"#fb4f14",DET:"#0076b6",GB:"#203731",HOU:"#03202f",IND:"#013369",JAX:"#006778",KC:"#e31837",LAC:"#0080c6",LAR:"#003594",LV:"#a5acaf",MIA:"#008e97",MIN:"#4f2683",NE:"#002244",NO:"#d3bc8d",NYG:"#0b2265",NYJ:"#115740",PHI:"#004c54",PIT:"#ffb612",SEA:"#69be28",SF:"#aa0000",TB:"#d50a0a",TEN:"#4b92db",WAS:"#5a1414",FA:"#5d6b7d"};
function teamColor(t){return TC[t]||"#5d6b7d";}

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
function norm(n){return (n||"").toLowerCase().replace(/[.'`’]/g,"").replace(/\s+(jr|sr|ii|iii|iv|v)\b/g,"").replace(/\s+/g," ").trim();}
function fmt(n){return (n||0).toLocaleString("en-US");}
function esc(s){return (s==null?"":String(s)).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function sharkFallback(pos,age){age=age||26;
 if(pos==="QB")return age<=24?1500:age<=28?1100:age<=32?700:250;
 if(pos==="RB")return age<=22?1400:age<=25?1000:age<=28?700:400;
 if(pos==="WR")return age<=22?1400:age<=25?1200:age<=28?900:age<=31?600:250;
 if(pos==="TE")return age<=23?1200:age<=27?900:age<=31?600:300;
 return 200;}
function sharkVal(name,pos,age){return SHARK[name]!=null?SHARK[name]:sharkFallback(pos,age);}
function tierOf(v){return v>=8000?"Elite":v>=6000?"Stud":v>=4000?"Starter":v>=2500?"Flex":v>=1200?"Bench":"Deep";}
function gradeOf(v){return v>=8500?"A+":v>=7000?"A":v>=6000?"A-":v>=5000?"B+":v>=4000?"B":v>=3000?"B-":v>=2200?"C+":v>=1500?"C":v>=800?"D":"F";}
function gradeColor(g){if(g[0]==="A")return"var(--green)";if(g[0]==="B")return"var(--blue)";if(g[0]==="C")return"var(--yellow)";if(g[0]==="D")return"var(--purple)";return"var(--red)";}
function injTag(inj){if(!inj)return"";const u=inj.toUpperCase();if(u==="IR")return'<span class="tag t-out">IR</span>';if(u==="OUT")return'<span class="tag t-out">OUT</span>';if(/QUESTION/.test(u))return'<span class="tag t-q">Q</span>';if(/DOUBT/.test(u))return'<span class="tag t-out">DOUBT</span>';return'<span class="tag t-q">'+esc(inj)+'</span>';}
function isOut(inj){if(!inj)return false;const u=inj.toUpperCase();return u==="IR"||u==="OUT"||/DOUBT/.test(u);}

/* ---------- STATE ---------- */
const S={loaded:false,err:null};

async function gj(u){const r=await fetch(u);if(!r.ok)throw new Error(u+" "+r.status);return r.json();}

async function load(){
 const L=CFG.LID;
 const [lg,ro,us,st]=await Promise.all([gj(`${B}/league/${L}`),gj(`${B}/league/${L}/rosters`),gj(`${B}/league/${L}/users`),gj(`${B}/state/nfl`)]);
 S.week=st.week;S.season=st.season;
 S.scoring=lg.scoring_settings;S.rosterPositions=lg.roster_positions;
 S.playoffTeams=(lg.settings&&lg.settings.playoff_teams)||6;
 S.regWeeks=(lg.settings&&lg.settings.playoff_week_start?lg.settings.playoff_week_start-1:14);
 const players=await gj(`${B}/players/nfl`);S.players=players;
 // fantasycalc market
 S.market={};S.marketPick={};
 try{const fc=await gj(FC);fc.forEach(x=>{if(!x.player)return;const nm=x.player.name||"";if(/\b(1st|2nd|3rd|4th)\b/i.test(nm)||/^20\d\d/.test(nm)){S.marketPick[nm.toLowerCase()]=x.value;}else{S.market[norm(nm)]=x.value;}});}catch(e){S.marketErr=String(e);}
 // projections (custom Die Nasty scoring)
 S.proj={};try{S.proj=await loadProjections('');}catch(e){S.projErr=String(e);}
 // matchups
 S.matchups=[];try{S.matchups=await gj(`${B}/league/${L}/matchups/${S.week}`);}catch(e){}
 S.matchByWeek={};S.matchByWeek[S.week]=S.matchups;
 // transactions
 S.tx=[];for(let w=1;w<=S.week;w++){try{const t=await gj(`${B}/league/${L}/transactions/${w}`);if(Array.isArray(t))S.tx.push(...t);}catch(e){}}
 // traded picks
 S.tradedPicks=[];try{S.tradedPicks=await gj(`${B}/league/${L}/traded_picks`);}catch(e){}
 // users/rosters
 S.userById={};us.forEach(u=>S.userById[u.user_id]={name:u.display_name,team:(u.metadata&&u.metadata.team_name)||u.display_name});
 S.rosters=ro.map(r=>({rid:r.roster_id,owner:r.owner_id,mgr:(S.userById[r.owner_id]||{}).name,team:(S.userById[r.owner_id]||{}).team||("Team "+r.roster_id),
   starters:(r.starters||[]).filter(x=>x&&x!=="0"),players:r.players||[],reserve:r.reserve||[],taxi:r.taxi||[],
   rec:{w:r.settings.wins,l:r.settings.losses,t:r.settings.ties||0,
     pf:Math.round(((r.settings.fpts||0)+((r.settings.fpts_decimal||0)/100))*10)/10,
     pa:Math.round(((r.settings.fpts_against||0)+((r.settings.fpts_against_decimal||0)/100))*10)/10}}));
 S.rById={};S.rosters.forEach(r=>S.rById[r.rid]=r);
 enrich();
 S.loaded=true;
}

/* lightweight live refresh — re-pulls only the volatile data (lineups, scores, values, projections), keeps the big player/stat caches */
async function refreshLive(){
 const L=CFG.LID, cb='cb='+Date.now();
 const [ro,st]=await Promise.all([gj(`${B}/league/${L}/rosters?${cb}`),gj(`${B}/state/nfl?${cb}`)]);
 S.week=st.week;
 try{S.matchups=await gj(`${B}/league/${L}/matchups/${S.week}?${cb}`);S.matchByWeek[S.week]=S.matchups;}catch(e){}
 try{S.market={};S.marketPick={};const fc=await gj(FC+'&'+cb);fc.forEach(x=>{if(!x.player)return;const nm=x.player.name||"";if(/\b(1st|2nd|3rd|4th)\b/i.test(nm)||/^20\d\d/.test(nm)){S.marketPick[nm.toLowerCase()]=x.value;}else{S.market[norm(nm)]=x.value;}});}catch(e){}
 try{S.proj=await loadProjections(cb);}catch(e){}
 S.rosters=ro.map(r=>({rid:r.roster_id,owner:r.owner_id,mgr:(S.userById[r.owner_id]||{}).name,team:(S.userById[r.owner_id]||{}).team||("Team "+r.roster_id),
   starters:(r.starters||[]).filter(x=>x&&x!=="0"),players:r.players||[],reserve:r.reserve||[],taxi:r.taxi||[],
   rec:{w:r.settings.wins,l:r.settings.losses,t:r.settings.ties||0,
     pf:Math.round(((r.settings.fpts||0)+((r.settings.fpts_decimal||0)/100))*10)/10,
     pa:Math.round(((r.settings.fpts_against||0)+((r.settings.fpts_against_decimal||0)/100))*10)/10}}));
 S.rById={};S.rosters.forEach(r=>S.rById[r.rid]=r);
 enrich();
}
async function doRefresh(){
 const btn=document.getElementById('refreshbtn');if(btn){btn.disabled=true;btn.textContent='↻ Refreshing…';}
 try{
   await refreshLive();
   const tm=new Date().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});
   const lc=document.getElementById('livechip');if(lc)lc.innerHTML='<i></i>LIVE · '+tm;
   const sn=document.getElementById('subnote');if(sn)sn.innerHTML=`Live · Week ${S.week} ${S.season} · ${esc(me().team)} ${me().rec.w}-${me().rec.l} · updated ${tm}`;
   if(typeof paint==='function')paint();
   if(btn){btn.textContent='✓ Updated';setTimeout(()=>{btn.textContent='↻ Refresh';btn.disabled=false;},1800);}
 }catch(e){console.error('refresh failed',e);if(btn){btn.textContent='↻ Retry';btn.disabled=false;}}
}
window.doRefresh=doRefresh;

/* enrich a sleeper player id into a rich object */
function P(id){
 const p=S.players[id]||{};
 const name=p.full_name||((p.first_name||"")+" "+(p.last_name||"")).trim()||id;
 const pos=p.position||"?",tm=p.team||"FA",age=p.age||null,inj=p.injury_status||null;
 const shark=sharkVal(name,pos,age);
 const mk=S.market[norm(name)];
 // market-led blend: live FantasyCalc dominates (it's current), Shark adds a light model tilt; Shark-only fallback when no market match
 const blend=mk!=null?Math.round(0.8*mk+0.2*shark):shark;
 return {id,name,pos,tm,age,inj,shark,market:mk!=null?mk:null,blend,tier:tierOf(blend),grade:gradeOf(blend),note:NOTE[name]||null};
}
function byName(name){ // find id for a name on any roster (for notes/trade display fallback)
 for(const id in S.players){const p=S.players[id];const n=p.full_name||((p.first_name||"")+" "+(p.last_name||"")).trim();if(n===name)return id;}return null;
}
function enrich(){
 // league positional ranks by blend value (rostered only)
 const all=[];S.rosters.forEach(r=>r.players.forEach(id=>all.push(P(id))));
 S.allByPos={QB:[],RB:[],WR:[],TE:[]};
 all.forEach(p=>{if(S.allByPos[p.pos])S.allByPos[p.pos].push(p);});
 Object.keys(S.allByPos).forEach(pos=>{S.allByPos[pos].sort((a,b)=>b.blend-a.blend);S.allByPos[pos].forEach((p,i)=>p.posrank=i+1);});
 S.posRankMap={};Object.keys(S.allByPos).forEach(pos=>S.allByPos[pos].forEach(p=>S.posRankMap[p.id]=p.posrank));
 // team totals
 S.rosters.forEach(r=>{let t=0;const bypos={QB:0,RB:0,WR:0,TE:0};r.players.forEach(id=>{const p=P(id);t+=p.blend;if(bypos[p.pos]!=null)bypos[p.pos]+=p.blend;});r.total=Math.round(t);r.bypos=bypos;});
 S.valRank=[...S.rosters].sort((a,b)=>b.total-a.total);S.valRank.forEach((r,i)=>r.valrank=i+1);
 S.standings=[...S.rosters].sort((a,b)=>(b.rec.w-a.rec.w)||(b.rec.pf-a.rec.pf));S.standings.forEach((r,i)=>r.place=i+1);
}
function me(){return S.rById[CFG.MYRID];}
function posrankOf(id){return S.posRankMap[id]||null;}

/* projection in Die Nasty scoring */
function proj(id,pos){let p=S.proj[id];if(!p)return null;if(p.stats)p=p.stats;if(p.pts_ppr==null)return null;let pts=+p.pts_ppr||0;if(pos==="TE")pts+=0.5*(+p.rec||0);if(pos==="QB")pts+=2*(+p.pass_td||0)-1*(+p.pass_int||0);return Math.round(pts*10)/10;}
/* robust per-position projection loader (the no-filter feed returns 0s for many players) */
async function loadProjections(cbq){const out={};for(const pos of ['QB','RB','WR','TE']){try{const o=await gj(`${B}/projections/nfl/regular/${S.season}/${S.week}?position[]=${pos}${cbq?('&'+cbq):''}`);if(o&&typeof o==='object'){if(Array.isArray(o)){o.forEach(x=>{if(x&&x.player_id)out[x.player_id]=x.stats||x;});}else{for(const k in o)out[k]=(o[k]&&o[k].stats)?o[k].stats:o[k];}}}catch(e){}}return out;}

/* pick helpers */
function pickSharkVal(season,round){const y=+season;const key=round===1?(y+"-1-m"):(y+"-"+round);return SHARK_PICK[key]||SHARK_PICK[y+"-"+round]||(round===1?4000:round===2?1700:round===3?800:400);}
function pickMarketVal(season,round){
 const cands=[`${season} ${round}${round===1?"st":round===2?"nd":round===3?"rd":"th"} (mid)`,`${season} ${round}${round===1?"st":round===2?"nd":round===3?"rd":"th"}`];
 for(const c of cands){if(S.marketPick[c.toLowerCase()]!=null)return S.marketPick[c.toLowerCase()];}
 // loose: find any key containing season + ordinal
 const ord=round===1?"1st":round===2?"2nd":round===3?"3rd":"4th";
 const k=Object.keys(S.marketPick).find(k=>k.includes(season)&&k.includes(ord));
 return k?S.marketPick[k]:null;
}
function pickBlend(season,round){const s=pickSharkVal(season,round),m=pickMarketVal(season,round);return m!=null?Math.round(0.8*m+0.2*s):s;}

/* owned future picks from traded_picks + native, for ANY roster */
function picksOf(rid){
 const seasons=[...new Set(S.tradedPicks.map(p=>p.season))].sort();
 if(!seasons.length)return [];
 const own={};S.rosters.forEach(r=>seasons.forEach(s=>[1,2,3,4].forEach(rd=>own[`${s}|${rd}|${r.rid}`]=r.rid)));
 S.tradedPicks.forEach(p=>{own[`${p.season}|${p.round}|${p.roster_id}`]=p.owner_id;});
 const out=[];Object.keys(own).forEach(k=>{if(own[k]===rid){const[s,rd,orig]=k.split("|");out.push({season:s,round:+rd,orig:+orig});}});
 out.sort((a,b)=>a.season.localeCompare(b.season)||a.round-b.round);
 return out;
}
function myPicks(){return picksOf(CFG.MYRID);}
/* pick/asset id helpers so the analyzer can move picks, not just players */
function isPickId(id){return typeof id==='string'&&id.indexOf('PK|')===0;}
function parsePick(id){const a=id.split('|');return {season:a[1],round:+a[2],orig:+a[3]};}
function assetVal(id){if(isPickId(id)){const p=parsePick(id);return pickBlend(p.season,p.round);}const pp=P(id);return pp?pp.blend:0;}
function pickAsset(pk,ownerRid){const via=(pk.orig!=null&&pk.orig!==ownerRid)?' (via '+(((S.rById[pk.orig]||{}).team||'?').split(' ')[0])+')':'';
 return {id:`PK|${pk.season}|${pk.round}|${pk.orig}`,name:`${pk.season} ${ORD[pk.round]||pk.round}${via}`,pos:'PICK',blend:pickBlend(pk.season,pk.round),isPick:true};}

/* ---------- ROS Trade Chart (Nick's league chart) ---------- */
let CHARTMAP=null, CHARTTREND=null;
function chartMap(){if(CHARTMAP)return CHARTMAP;CHARTMAP={};if(window.CHART&&window.CHART.rows){window.CHART.rows.forEach(row=>{const[rank,name,v,pos,tag]=row;CHARTMAP[norm(name)]={rank,name,v,pos,tag};});}CHARTTREND=new Set(((window.CHART&&window.CHART.trendUp)||[]).map(norm));return CHARTMAP;}
function chartOf(p){const m=chartMap();return m[norm(p&&p.name?p.name:p)]||null;}
function chartTrend(p){chartMap();return CHARTTREND.has(norm(p&&p.name?p.name:p));}
function chartPts(p){const c=chartOf(p);return c?c.v:1;} // unlisted = 1 per the chart's rule
function chartGen(){return (window.CHART&&window.CHART.gen)||"";}
function chartBadges(p){const c=chartOf(p);let out='';
 if(c&&c.tag===1)out+=' <span class="tag" style="color:var(--green);border:1px solid var(--green);font-size:9px">CHART BUY</span>';
 else if(c&&c.tag===2)out+=' <span class="tag" style="color:var(--red);border:1px solid var(--red);font-size:9px">CHART SELL</span>';
 if(chartTrend(p))out+=' <span class="tag" style="color:var(--green);border:1px solid var(--green);font-size:9px">↗ TRENDING</span>';
 return out;}

/* ===================== RENDER ===================== */
const ORD={1:"1st",2:"2nd",3:"3rd",4:"4th"};
function posBadge(pos){return `<span class="posbadge" style="background:var(--${pos})">${pos}</span>`;}
function teamBadge(tm){return `<span class="teambadge" style="color:${teamColor(tm)}">${esc(tm)}</span>`;}
function gradePill(g){return `<span class="gradeL" style="color:${gradeColor(g)};font-size:15px">${g}</span>`;}

function playerRow(p,opts){
 opts=opts||{};
 const bsh=buySell(p);
 const mk=p.market!=null?`<span class="dim">M ${fmt(p.market)}</span>`:`<span class="dim">M —</span>`;
 return `<div class="prow" style="border-left-color:var(--${p.pos}||--line)">
   <div>${posBadge(p.pos)}</div>
   <div style="min-width:0">
     <div class="nm"><span class="nmtxt plink" data-pid="${p.id}">${esc(p.name)}</span>${injTag(p.inj)}${opts.noTag?"":(bsh?`<span class="tag ${bsh.cls}">${bsh.label}</span>`:"")}</div>
     <div class="meta">${teamBadge(p.tm)} <span>${p.age?("Age "+p.age):""}</span> <span style="color:${gradeColor(p.grade)}">${p.tier}</span> ${p.pos!=="?"?`<span class="dim">${p.pos}${posrankOf(p.id)||""}</span>`:""}</div>
     ${p.note?`<div class="reason">${esc(p.note)}</div>`:""}
   </div>
   <div class="rt"><div class="v">${fmt(p.blend)}</div><div class="rk">${gradePill(p.grade)} · S ${fmt(p.shark)} · ${mk}</div></div>
 </div>`;
}

/* buy/sell/hold for MY players, posture-aware */
function buySell(p){
 if(CFG.untouchable.includes(norm(p.name)))return {cls:"t-hold",label:"Keep"};
 if(isOut(p.inj)&&(p.inj||"").toUpperCase()==="IR"&&p.age&&p.age<=26&&p.blend>=3000)return{cls:"t-stash",label:"Stash"};
 const young=p.age&&((p.pos==="RB"&&p.age<=23)||(p.age<=25));
 const old=p.age&&((p.pos==="RB"&&p.age>=28)||(p.pos!=="RB"&&p.age>=30));
 if(old&&p.blend>=3000)return{cls:"t-sell",label:"Sell"};
 if(young&&p.blend>=4000)return{cls:"t-hold",label:"Hold"};
 if(p.blend>=5500)return{cls:"t-hold",label:"Core"};
 if(p.blend<=1500)return{cls:"t-sell",label:"Cut/Flip"};
 if(young)return{cls:"t-buy",label:"Rising"};
 return {cls:"t-hold",label:"Hold"};
}

function myPlayersSorted(){return me().players.map(P).sort((a,b)=>b.blend-a.blend);}
function groupByPos(list){const g={QB:[],RB:[],WR:[],TE:[]};list.forEach(p=>{if(g[p.pos])g[p.pos].push(p);else (g.OTHER=g.OTHER||[]).push(p);});return g;}

/* ---------- Dashboard ---------- */
function rDash(){
 const m=me();const mm=myMatchup();const topNeed=needsList()[0];const picks=myPicks();
 let html=`<div class="eyebrow">Pocket Aces · ${m.mgr} · Week ${S.week}</div><h1 class="sectitle">Command Center</h1><div class="lead">${S.season} · Superflex · TE-Premium · ${CFG.posture}. Everything that needs you today, up top.</div>`;
 // odds / snapshot row
 if(S.allWeeksLoaded){const sim=simulate(2500);const me2=sim[CFG.MYRID]||{playoff:0,title:0};
   html+=`<div class="card" style="border-left:4px solid var(--accent);margin-bottom:12px"><div class="row" style="justify-content:space-around;text-align:center;gap:8px">
     <div><div class="dim" style="font-size:10.5px">PLAYOFF</div><div class="big" style="font-size:26px;color:${me2.playoff>=.5?'var(--green)':'var(--yellow)'}">${Math.round(me2.playoff*100)}%</div></div>
     <div><div class="dim" style="font-size:10.5px">TITLE</div><div class="big" style="font-size:26px;color:${me2.title>=.15?'var(--green)':'var(--yellow)'}">${Math.round(me2.title*100)}%</div></div>
     <div><div class="dim" style="font-size:10.5px">RECORD</div><div class="big" style="font-size:26px">${m.rec.w}-${m.rec.l}</div><div class="dim" style="font-size:10px">#${m.place}</div></div>
     <div><div class="dim" style="font-size:10.5px">VALUE</div><div class="big" style="font-size:26px;color:var(--yellow)">#${m.valrank}</div></div></div></div>`;
 } else { loadAllWeeks().then(()=>{if(CUR==='dash')paint();});
   html+=`<div class="grid cards" style="margin-bottom:12px"><div class="card"><h3>Record</h3><div class="stat num">${m.rec.w}-${m.rec.l} <small>#${m.place}</small></div></div><div class="card"><h3>Value</h3><div class="stat num" style="color:var(--yellow)">#${m.valrank}</div></div><div class="card"><h3>Points For</h3><div class="stat num">${fmt(m.rec.pf)}</div></div><div class="card"><h3>Picks</h3><div class="stat num">${picks.length}</div></div></div>`;}
 // TODAY'S ALERTS
 const alerts=[];const opt=optimalFor(CFG.MYRID);const setArr=m.starters;const setSet=new Set(setArr);
 setArr.forEach(id=>{const p=P(id);if(isOut(p.inj))alerts.push({c:'var(--red)',t:`🚑 ${esc(p.name)} (${p.inj}) is in your starting lineup — bench him`});});
 if(S.statsLoaded)setArr.forEach(id=>{const p=P(id);const mu=playerMatchup(p);if(mu&&mu.bye)alerts.push({c:'var(--red)',t:`🛌 ${esc(p.name)} is on BYE and in your lineup`});});
 opt.lineup.forEach(([slot,p])=>{if(p&&!setSet.has(p.id))alerts.push({c:'var(--yellow)',t:`🔀 Start ${esc(p.name)} (${p.pr!=null?p.pr+' proj':p.pos}) — out-projects a current starter`});});
 html+=`<h3 style="margin:4px 0 8px;font-size:15px">🚨 Today's alerts</h3>`;
 if(!alerts.length)html+=`<div class="card" style="border-left:4px solid var(--green)"><div class="reason" style="color:var(--green)">✓ Lineup's clean — no injured/bye starters, you're at optimal. Check inactives ~90 min before kickoff.</div></div>`;
 else alerts.slice(0,5).forEach(a=>html+=`<div class="card" style="margin-bottom:8px;border-left:4px solid ${a.c};padding:10px 12px"><div class="reason" style="color:var(--fg)">${a.t}</div></div>`);
 // LIVE MATCHUP
 if(mm)html+=`<div class="mu me" style="margin-top:10px"><div class="dim" style="font-size:12px;margin-bottom:6px">YOUR WEEK ${S.week} MATCHUP${mm.live?' · LIVE':''}</div>
   <div class="teams"><div><div class="tn">${esc(mm.a.team)}</div><div class="dim" style="font-size:12px">${mm.a.rec}</div></div>
   <div class="sc" style="color:${mm.a.pts>=mm.b.pts?'var(--green)':'var(--muted)'}">${mm.a.pts}</div>
   <div style="text-align:right"><div class="tn">${esc(mm.b.team)}</div><div class="dim" style="font-size:12px">${mm.b.rec}</div><div class="sc" style="color:${mm.b.pts>mm.a.pts?'var(--green)':'var(--muted)'}">${mm.b.pts}</div></div></div>
   <div class="reason" style="margin-top:8px">${mm.note}</div></div>`;
 // TRADE RADAR (3 buy targets)
 const tg=buyTargets().slice(0,3);
 if(tg.length){html+=`<h3 style="margin:16px 0 8px;font-size:15px">🤝 Trade radar — win-now vets to buy</h3><div class="plist">`;
   tg.forEach(t=>{const nowTxt=S.statsLoaded?`${(+t.now).toFixed(1)} ppg`:`${fmt(t.p.blend)} val`;html+=`<div class="prow plink" data-pid="${t.p.id}" style="border-left-color:var(--${t.p.pos});cursor:pointer"><div>${posBadge(t.p.pos)}</div><div><div class="nm"><span class="nmtxt">${esc(t.p.name)}</span>${t.fitsNeed?' <span class="tag t-buy" style="font-size:9px">NEED</span>':''}</div><div class="meta">${t.p.pos}${t.p.age} · on ${esc(t.owner)} · ${nowTxt} · tap for offer</div></div><div class="rt"><div class="v">${fmt(t.p.blend)}</div></div></div>`;});
   html+=`</div><div class="help" style="margin-top:4px">Productive vets the rebuilders are shopping — cheap on age, 1–3 yr tail. Full board in <b>Trades → Trade Finder</b>.</div>`;}
 // TOP NEED
 if(topNeed)html+=`<h3 style="margin:16px 0 8px;font-size:15px">🎯 Top need</h3><div class="card"><div class="row" style="justify-content:space-between"><div><b>${topNeed.pos}</b> — ${esc(topNeed.label)}</div><div class="gradeL" style="color:${gradeColor(topNeed.grade)};font-size:20px">${topNeed.grade}</div></div><div class="reason">${esc(topNeed.why.split('.')[0])}.</div></div>`;
 // QUICK LINKS
 html+=`<h3 style="margin:16px 0 8px;font-size:15px">Jump to</h3><div class="row">
   <button class="btn" onclick="go('sitstart')">Sit / Start</button><button class="btn" onclick="go('odds')">Title Odds</button><button class="btn" onclick="go('analyzer')">Trade Lab</button><button class="btn" onclick="go('adds')">Deep Adds</button><button class="btn" onclick="go('advice')">Advice</button></div>`;
 return html;
}

/* ---------- Roster ---------- */
function rRoster(){
 const g=groupByPos(myPlayersSorted());
 const order=["QB","RB","WR","TE","OTHER"];
 let html=`<div class="eyebrow">My Team</div><h1 class="sectitle">Roster</h1><div class="lead">${me().players.length} players · value is a <b>market-led blend</b> — 80% live FantasyCalc + 20% Shark model (M &amp; S shown per player). Letter grade + tier per player. <b style="color:var(--blue)">Tap any name → trade ideas.</b></div>`;
 html+=`<div class="chiprow" style="margin-bottom:6px">${["QB","RB","WR","TE"].map(p=>`<span class="pill" style="background:var(--${p})">${p}</span>`).join("")}</div>`;
 order.forEach(pos=>{if(!g[pos]||!g[pos].length)return;
   const total=g[pos].reduce((s,p)=>s+p.blend,0);
   html+=`<div class="pos-head" style="color:var(--${pos==='OTHER'?'muted':pos})">${pos==='OTHER'?'FLEX/OTHER':pos} <span class="ct">${g[pos].length} · ${fmt(total)} val</span></div><div class="plist">`;
   g[pos].forEach(p=>html+=playerRow(p));
   html+="</div>";
 });
 return html;
}

/* ---------- Draft Picks ---------- */
function rPicks(){
 const picks=myPicks();
 let html=`<div class="eyebrow">Capital</div><h1 class="sectitle">Draft Picks</h1><div class="lead">Live from Sleeper traded-picks. Values blend live market + Shark.</div>`;
 if(!picks.length)return html+`<div class="help">No future-pick data returned from Sleeper for this league yet.</div>`;
 let tot=0;
 html+=`<div class="plist">`;
 picks.forEach(pk=>{const v=pickBlend(pk.season,pk.round);tot+=v;const via=pk.orig===CFG.MYRID?"own":(S.rById[pk.orig]||{}).team||("Team "+pk.orig);
   const slot=pickProj(pk.orig,pk.round);
   html+=`<div class="prow" style="border-left-color:var(--PICK)"><div><span class="posbadge" style="background:var(--PICK)">PK</span></div>
   <div><div class="nm"><span class="nmtxt">${pk.season} ${ORD[pk.round]} Round</span></div><div class="meta"><span class="dim">${pk.orig===CFG.MYRID?"your native pick":"via "+esc(via)}</span> · <span style="color:var(--PICK)">proj ${slot.label}</span></div></div>
   <div class="rt"><div class="v">${fmt(v)}</div><div class="rk">M ${fmt(pickMarketVal(pk.season,pk.round))||"—"} · S ${fmt(pickSharkVal(pk.season,pk.round))}</div></div></div>`;
 });
 html+=`</div><div class="card" style="margin-top:12px"><div class="row" style="justify-content:space-between"><b>Total pick capital</b><span class="val" style="font-size:20px">${fmt(tot)}</span></div><div class="reason">${CFG.posture} — you've got the capital to make a win-now strike without gutting youth. A 2027 1st is your biggest trade chip if you chase a difference-maker. <b>Projected slots</b> assume current standings hold (the original team's finish) — a pick from a sinking team is worth more than its round suggests.</div></div>`;
 return html;
}
function pickProj(origRid,round){const lg=S.rosters.length;const place=(S.rById[origRid]||{}).place||Math.ceil(lg/2);
 const pickNum=lg-place+1;const tier=pickNum<=Math.ceil(lg*0.33)?"early":pickNum<=Math.ceil(lg*0.67)?"mid":"late";
 return {num:pickNum,tier,label:`${round}.${String(pickNum).padStart(2,"0")} (${tier})`};}

/* ---------- Team Grade ---------- */
function teamGrades(){
 const m=me();const res={};
 ["QB","RB","WR","TE"].forEach(pos=>{
   const mine=m.players.map(P).filter(p=>p.pos===pos).sort((a,b)=>b.blend-a.blend);
   const starterN=pos==="QB"?2:pos==="RB"?3:pos==="WR"?4:2; // rough starting-depth need incl flex/sf
   const topVal=mine.slice(0,starterN).reduce((s,p)=>s+p.blend,0);
   const leagueAvg=S.rosters.reduce((s,r)=>s+(r.bypos[pos]||0),0)/S.rosters.length;
   const myPos=m.bypos[pos]||0;
   const ratio=leagueAvg>0?myPos/leagueAvg:1;
   const g=ratio>=1.5?"A+":ratio>=1.3?"A":ratio>=1.15?"A-":ratio>=1.05?"B+":ratio>=0.95?"B":ratio>=0.85?"B-":ratio>=0.7?"C":ratio>=0.55?"D":"F";
   res[pos]={grade:g,my:Math.round(myPos),avg:Math.round(leagueAvg),ratio,top:mine.slice(0,3)};
 });
 return res;
}
function overallGrade(){const m=me();const r=m.valrank;const g=r===1?"A+":r<=2?"A":r<=3?"A-":r<=5?"B+":r<=6?"B":r<=8?"C":"D";return g;}
function rGrade(){
 const g=teamGrades();const og=overallGrade();
 let html=`<div class="eyebrow">Report Card</div><h1 class="sectitle">Team Grade</h1><div class="lead">Positional value vs league average. Overall = roster value rank (#${me().valrank} of ${S.rosters.length}).</div>`;
 html+=`<div class="card" style="display:flex;align-items:center;gap:16px;margin-bottom:14px"><div class="gradehero" style="color:${gradeColor(og)}">${og}</div><div><div class="big" style="font-size:18px">Overall roster</div><div class="reason">#1 total value in the league. Elite talent; the 3-3 record is variance/lineup, not a talent gap. Contend now, keep the youth.</div></div></div>`;
 ["QB","RB","WR","TE"].forEach(pos=>{const d=g[pos];
   html+=`<div class="posgrade"><div>${posBadge(pos)}</div><div><div class="big">${pos} <span class="dim" style="font-weight:400;font-size:12px">· ${fmt(d.my)} val vs ${fmt(d.avg)} avg</span></div><div class="reason">${esc(gradeReason(pos,d))}</div></div><div class="gradeL" style="font-size:26px;color:${gradeColor(d.grade)}">${d.grade}</div></div>`;
 });
 return html;
}
function gradeReason(pos,d){
 const names=d.top.map(p=>p.name).slice(0,2).join(" & ");
 if(d.ratio>=1.25)return `Loaded. ${names} headline a clear strength — ${Math.round((d.ratio-1)*100)}% above league average. Trade from here.`;
 if(d.ratio>=0.95)return `Solid, around league average. ${names} anchor it. Fine to stand pat.`;
 return `Below average — thinnest spot. ${names} lead but you need another piece. Target this.`;
}

/* ---------- Needs ---------- */
function needsList(){
 const g=teamGrades();const out=[];
 const map={QB:"starting QB stability",RB:"backfield depth / a bellcow",WR:"you're deep here",TE:"a weekly TE1"};
 ["QB","RB","TE","WR"].forEach(pos=>{const d=g[pos];
   let sev=d.ratio;
   out.push({pos,grade:d.grade,ratio:d.ratio,
     label: d.ratio>=1.25?"Strength":d.ratio>=0.95?"Stable":"Need",
     why: needWhy(pos,d)});
 });
 out.sort((a,b)=>a.ratio-b.ratio);
 return out;
}
function needWhy(pos,d){
 const m=me();const mine=m.players.map(P).filter(p=>p.pos===pos).sort((a,b)=>b.blend-a.blend);
 const starters=mine.slice(0,2).map(p=>p.name).join(", ");
 if(pos==="QB"){const qbs=mine.filter(p=>!isOut(p.inj));return `SF league — QB is king. You roll ${starters}. Goff+Dak is a solid win-now duo but both are 32+; a young SF QB (Nix is your youth hedge) keeps this from aging out. ${d.ratio<0.95?"Below average — prioritize.":"Around average."}`;}
 if(pos==="RB"){return `${m.bypos.RB>=S.rosters.reduce((s,r)=>s+r.bypos.RB,0)/S.rosters.length?"Around league level":"Thin"} — Achane's ACL gutted your ceiling. Ollie Gordon + Chase Brown + Skattebo are live, but you lack a locked bellcow. Your #1 target market.`;}
 if(pos==="TE"){return `Kittle (33) produces now but is win-now only; Kincaid is boom/bust. A younger every-week TE (TE-premium matters) would raise your floor.`;}
 return `Elite — Chase, CeeDee, Odunze, Higgins, Smith, Jameson. This is your trade-from strength; package a WR4/5 + depth to fix RB or add a young QB.`;
}
function rNeeds(){
 const list=needsList();
 let html=`<div class="eyebrow">Roster Build</div><h1 class="sectitle">Overall Needs</h1><div class="lead">${CFG.posture}. Ranked weakest → strongest. Trade from strength (WR) to fix the top needs.</div>`;
 list.forEach(n=>{const clr=n.label==="Need"?"var(--red)":n.label==="Strength"?"var(--green)":"var(--yellow)";
   html+=`<div class="card" style="margin-bottom:10px;border-left:4px solid var(--${n.pos})"><div class="row" style="justify-content:space-between"><div class="big" style="font-size:17px">${posBadge(n.pos)} ${n.pos} <span class="tag" style="color:${clr};border:1px solid ${clr};margin-left:6px">${n.label}</span></div><div class="gradeL" style="color:${gradeColor(n.grade)};font-size:20px">${n.grade}</div></div><div class="reason">${esc(n.why)}</div></div>`;
 });
 // buy targets
 html+=`<h3 style="margin:18px 0 8px;font-size:15px">Buy targets — young, fixes a need, on other rosters</h3><div class="reason" style="margin-bottom:8px">Tap <b>what to offer</b> for 3–5 realistic packages from your assets.</div><div class="plist">`;
 const targets=buyTargets();targets.forEach(t=>{html+=playerRow(t.p,{noTag:true})+`<div style="margin:-3px 0 4px;padding-left:2px"><span class="dim" style="font-size:12px">on ${esc(t.owner)} · ${esc(t.why)}</span> &nbsp;${tradeBtn(t.p,"What to offer")}</div>`;});
 html+=`</div>`;
 return html;
}
function buyTargets(){
 // win-now vets the rebuilders are shedding — same logic as Trade Finder
 const need=needsList().filter(n=>n.label!=="Strength").map(n=>n.pos);
 const sellers=S.rosters.filter(r=>r.rid!==CFG.MYRID&&teamMode(r)==='seller');
 const out=[];const seen={};
 sellers.forEach(r=>r.players.map(P).forEach(p=>{if(isOut(p.inj)||seen[p.id])return;
   if(winNowVet(p)&&startableNow(p)){seen[p.id]=1;out.push({p,owner:r.team,fitsNeed:need.includes(p.pos),now:winNowVal(p)});}
 }));
 out.sort((a,b)=>((b.fitsNeed?1:0)-(a.fitsNeed?1:0))||(b.now-a.now));
 return out;
}

/* ---------- Sit/Start (opinion engine) ---------- */
const START_META={
 "Ja'Marr Chase":{role:"Elite WR1",floor:5,note:"Target monster — never not starting."},
 "CeeDee Lamb":{role:"WR1",floor:5,note:"Alpha volume in Dallas; weekly must-start."},
 "Justin Jefferson":{role:"Elite WR1",floor:5,note:"Target hog — lock it."},
 "Tee Higgins":{role:"WR2",floor:4,note:"Steady looks next to Chase; dependable flex floor."},
 "Rome Odunze":{role:"Ascending WR2",floor:3,note:"Growing target share; flex with real WR2 upside."},
 "Jameson Williams":{role:"Boom/bust WR",floor:2,note:"Field-stretcher — league-winning ceiling but spiky. Start him when you need points, sit when protecting a lead."},
 "DeVonta Smith":{role:"WR1",floor:3,note:"Eagles WR1 when healthy — confirm active first."},
 "Germie Bernard":{role:"Rookie WR",floor:1,note:"Dart-throw ceiling; bench unless chasing points."},
 "Deebo Samuel Sr.":{role:"Gadget WR",floor:2,note:"Usage-dependent; needs a defined role week."},
 "Jalen Royals":{role:"Depth WR",floor:1,note:"Deep flex only."},
 "Ollie Gordon II":{role:"Lead RB",floor:4,note:"Owns the Miami backfield since Achane's ACL — volume + goal-line = weekly RB2."},
 "Chase Brown":{role:"Lead RB",floor:4,note:"Bengals' every-down back; PPR-friendly RB2 floor."},
 "Cam Skattebo":{role:"Volume RB",floor:3,note:"Giants feed him touches; TD-dependent but a startable flex."},
 "Alvin Kamara":{role:"Vet PPR RB",floor:3,note:"Reception floor's still there; flex when the matchup's soft."},
 "Keaton Mitchell":{role:"Change-of-pace RB",floor:1,note:"Explosive but capped role — deep flex only."},
 "Kyle Monangai":{role:"RB",floor:1,note:"Check status before counting on him."},
 "George Kittle":{role:"Elite TE",floor:5,note:"Top-3 TE when healthy — auto-start in TE-premium."},
 "Dalton Kincaid":{role:"Boom/bust TE",floor:2,note:"TD-dependent ceiling TE; live play when he's not tagged."},
 "AJ Barner":{role:"Streamer TE",floor:1,note:"TD-or-bust — last resort."},
 "Darnell Washington":{role:"Blocking TE",floor:1,note:"Low target share; avoid."},
 "Jared Goff":{role:"QB1 (SF)",floor:5,note:"Lions pass volume = safe SF floor."},
 "Dak Prescott":{role:"QB1 (SF)",floor:5,note:"Cowboys volume; strong weekly SF play."},
 "Bo Nix":{role:"Rushing QB",floor:3,note:"Legs give a floor even on quiet passing days."}
};
function metaOf(p){const m=START_META[p.name];if(m)return m;
 const f=p.blend>=5500?4:p.blend>=3500?3:p.blend>=2000?2:1;
 const role=(p.tier==="Elite"||p.tier==="Stud")?p.pos+"1":p.tier==="Starter"?p.pos+"2":"depth "+p.pos;
 return {role,floor:f,note:""};}
/* weekly edge: grounded in REAL production (projection + recent form) then talent/health adjusted */
function pedge(p){const pr=proj(p.id,p.pos);let e=pr!=null?pr:(p.blend/700);
 if(S.statsLoaded){const f=recentForm(p);
   if(f&&f.avg!=null){const base=(pr!=null?pr:f.avg);
     // half the model's projection, the rest from what he's actually doing (last-3 weighted over season)
     e=0.5*base+0.32*f.l3+0.18*f.avg;}}
 e+=p.blend/5000; // small talent/ceiling bump
 const _w=wxOf(p);if(_w&&!_w.dome&&(p.pos==='QB'||p.pos==='WR'||p.pos==='TE')){const sv=wxSeverity(_w);if(sv)e-=sv*0.9;} // wind/rain dents the pass game
 if(isOut(p.inj))e-=100;else if(p.inj)e-=1.2;return {pr,e};}
const SLOT_ELIG={QB:p=>p.pos==="QB",RB:p=>p.pos==="RB",WR:p=>p.pos==="WR",TE:p=>p.pos==="TE",FLEX:p=>["RB","WR","TE"].includes(p.pos),SF:p=>["QB","RB","WR","TE"].includes(p.pos)};
function rSit(){
 const m=me();
 const pls=m.players.map(P).map(p=>{const pe=pedge(p);return {...p,pr:pe.pr,e:pe.e,meta:metaOf(p),bye:onByeWk(p)};});
 const avail=pls.filter(p=>!isOut(p.inj)&&!p.bye).sort((a,b)=>b.e-a.e);
 const slots=["QB","RB","RB","WR","WR","WR","TE","FLEX","FLEX","SF"];
 const used=new Set();const lineup=[];
 slots.forEach(slot=>{const c=avail.find(p=>!used.has(p.id)&&SLOT_ELIG[slot](p));if(c)used.add(c.id);lineup.push([slot,c]);});
 const bench=avail.filter(p=>!used.has(p.id));
 // classify each slot: locked vs decision (bench alt within reach)
 const decisions=[],locked=[];
 lineup.forEach(([slot,p])=>{if(!p)return;
   const alt=bench.find(b=>SLOT_ELIG[slot](b)&&!gameLocked(b));
   const gap=alt?(p.e-alt.e):99;
   if(alt&&gap<6&&!gameLocked(p)&&(slot==="FLEX"||slot==="SF"||slot==="TE"||gap<2.5)){decisions.push({slot,p,alt,gap});}
   else locked.push([slot,p]);
 });
 let html=`<div class="eyebrow">Week ${S.week} · My Lineup</div><h1 class="sectitle">Sit / Start</h1><div class="lead">Projection + <b>real matchup (Defense-vs-Position)</b> + <b>recent form</b> — not generic numbers. Studs locked; the bubble gets a verdict, the why, and the data. Tap any call for the full breakdown.</div>`;
 if(!S.statsLoaded){loadStatsAll().then(()=>{if(CUR==="sitstart")paint();});html+=`<div class="help">Loading live matchup &amp; recent-form data…</div>`;}
 const outPlayers=pls.filter(p=>isOut(p.inj)&&p.blend>=1500);
 if(outPlayers.length)html+=`<div class="help" style="border-color:#521d25"><b>🚑 Out / IR — do not start:</b> ${outPlayers.map(p=>esc(p.name)+" ("+(p.inj||"")+")").join(", ")}</div>`;
 const byePlayers=pls.filter(p=>p.bye&&p.blend>=1200).sort((a,b)=>b.blend-a.blend);
 if(byePlayers.length)html+=`<div class="help" style="border-color:#4a3a1d"><b>🛌 On BYE this week — can't start:</b> ${byePlayers.map(p=>posBadge(p.pos)+" "+esc(p.name)).join(" ")} <span class="dim">— pulled from your lineup; replacements are already slotted below.</span></div>`;
 const lockedNow=lineup.map(x=>x[1]).filter(p=>p&&gameLocked(p));
 if(lockedNow.length)html+=`<div class="help" style="border-color:#2a3340"><b>🔒 Already played — locked:</b> ${lockedNow.map(p=>esc(p.name)+' <span class="dim">('+gameLockLabel(p)+')</span>').join(", ")} <span class="dim">— games started/finished; can't be changed. Calls below only involve players who haven't kicked off.</span></div>`;
 // top verdict
 html+=`<div class="card" style="border-left:4px solid var(--blue);margin-bottom:12px"><div class="big" style="font-size:16px;color:var(--blue)">The verdict</div><div class="reason">${esc(lineupVerdict(decisions,lineup))}</div></div>`;
 // best / toughest matchup in the starting lineup (defense vs position)
 if(S.statsLoaded){const mus=lineup.map(x=>x[1]).filter(p=>p).map(p=>({p,mu:playerMatchup(p)})).filter(x=>x.mu&&!x.mu.bye&&x.mu.rank!=null);
   if(mus.length>=2){const n=mus[0].mu.n||32;
     const best=mus.slice().sort((a,b)=>a.mu.rank-b.mu.rank)[0];
     const worst=mus.slice().sort((a,b)=>b.mu.rank-a.mu.rank)[0];
     const bq=matchupQual(best.mu.rank,n),wq=matchupQual(worst.mu.rank,n);
     html+=`<div class="row" style="gap:8px;margin-bottom:12px;align-items:stretch">
       <div class="card" style="flex:1;min-width:0;border-left:4px solid var(--good)"><div class="eyebrow" style="color:var(--good)">🎯 Best matchup</div><div class="big" style="font-size:15px">${posBadge(best.p.pos)} ${esc(best.p.name)}</div><div class="meta">${best.mu.home?'vs ':'@'}${esc(best.mu.opp)} · <span style="color:${bq.clr}">${bq.word}</span></div><div class="reason" style="margin-top:3px">${esc(best.mu.opp)} allows the ${ord(best.mu.rank)}-most pts to ${best.p.pos}s — lean into his ceiling.</div></div>
       <div class="card" style="flex:1;min-width:0;border-left:4px solid var(--bad)"><div class="eyebrow" style="color:var(--bad)">⚠️ Toughest matchup</div><div class="big" style="font-size:15px">${posBadge(worst.p.pos)} ${esc(worst.p.name)}</div><div class="meta">${worst.mu.home?'vs ':'@'}${esc(worst.mu.opp)} · <span style="color:${wq.clr}">${wq.word}</span></div><div class="reason" style="margin-top:3px">${esc(worst.mu.opp)} allows the ${ord(n-worst.mu.rank+1)}-fewest to ${worst.p.pos}s — temper expectations${worst.p.meta&&worst.p.meta.floor>=4?', but the role keeps him in':''}.</div></div>
     </div>`;}}
 // decisions first — the money section
 if(decisions.length){html+=`<h3 style="margin:16px 0 8px;font-size:15px">🎯 Your calls this week</h3>`;
   decisions.forEach(d=>{const v=verdictFor(d);
     html+=`<div class="card" style="margin-bottom:11px"><div class="row" style="justify-content:space-between;align-items:flex-start">
       <div class="big" style="font-size:16px">${posBadge(d.p.pos)} ${esc(d.p.name)} <span class="dim" style="font-weight:400;font-size:12px">over ${esc(d.alt.name)}</span></div>
       <span class="tag" style="color:${v.clr};border:1px solid ${v.clr};font-size:12px">${v.label}</span></div>
       <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:7px 0">
         <div style="font-size:12px"><b>${esc(d.p.name.split(' ').slice(-1)[0])}</b> · <b style="color:var(--blue)">${d.p.pr!=null?d.p.pr:"~"}</b> proj<div class="dim" style="margin-top:1px">${matchLine(d.p)||floorWord(d.p)}</div></div>
         <div style="font-size:12px"><b>${esc(d.alt.name.split(' ').slice(-1)[0])}</b> · <b style="color:var(--muted)">${d.alt.pr!=null?d.alt.pr:"~"}</b> proj<div class="dim" style="margin-top:1px">${matchLine(d.alt)||floorWord(d.alt)}</div></div>
       </div>
       <div class="reason">${v.body}</div>
       <div class="row" style="margin-top:8px"><button class="btn" style="font-size:12px;padding:6px 11px;border-color:var(--blue);color:var(--blue)" onclick="openPlayer('${d.p.id}')">📊 ${esc(d.p.name.split(' ')[0])}'s data</button><button class="btn" style="font-size:12px;padding:6px 11px" onclick="openPlayer('${d.alt.id}')">📊 ${esc(d.alt.name.split(' ')[0])}'s data</button></div></div>`;
   });
 }
 // full lineup breakdown — every slot
 const projTotal=Math.round(lineup.reduce((s,x)=>s+(x[1]&&x[1].pr!=null?x[1].pr:0),0)*10)/10;
 html+=`<h3 style="margin:16px 0 8px;font-size:15px">📋 Full lineup — all 10, with the read <span class="dim" style="font-weight:400;font-size:12px">· proj ${projTotal} pts</span></h3><div class="plist">`;
 lineup.forEach(([slot,p])=>{if(!p){html+=`<div class="prow"><div><span class="posbadge" style="background:var(--muted);min-width:46px">${slot}</span></div><div class="dim">no available player</div><div></div></div>`;return;}
   const inDec=decisions.find(d=>d.p.id===p.id);const cf=ceilFloor(p);
   html+=`<div class="prow" style="border-left-color:var(--${p.pos})${inDec?';box-shadow:0 0 0 1px var(--blue) inset':''}"><div><span class="posbadge" style="background:var(--muted);min-width:46px">${slot}</span></div>
   <div><div class="nm"><span class="nmtxt plink" data-pid="${p.id}">${esc(p.name)}</span> ${injTag(p.inj)}${gameLocked(p)?'<span class="tag" style="color:var(--muted);border:1px solid var(--line)">🔒 '+gameLockLabel(p)+'</span>':''}${inDec?'<span class="tag t-q" style="color:var(--blue);border-color:var(--blue)">CALL</span>':''}</div>
   <div class="meta">${posBadge(p.pos)} ${teamBadge(p.tm)} <span class="dim">${esc(p.meta.role)}</span> · ${floorWord(p)}</div>
   ${matchLine(p)?`<div class="meta" style="margin-top:2px">${matchLine(p)}</div>`:''}
   <div class="reason" style="margin-top:2px">${esc(startRead(p))}</div></div>
   <div class="rt"><div class="v" style="color:var(--blue)">${p.pr!=null?p.pr:"~"}</div><div class="rk">${cf?`${cf.lo}–${cf.hi} range`:'proj'}</div></div></div>`;
 });
 html+=`</div>`;
 html+=`<div class="help">Every starter shown with projection, floor–ceiling range, and the read. Projections refresh live from Sleeper; opinions weigh role, volume and ceiling-vs-floor. Close calls lean <b>ceiling</b> — you win weeks by hitting.</div>`;
 return html;
}
function ceilFloor(p){const pr=p.pr;if(pr==null)return null;const f=p.meta.floor;
 const lo=f>=5?0.75:f>=4?0.68:f>=3?0.55:f>=2?0.42:0.3;
 const hi=f>=5?1.3:f>=4?1.45:f>=3?1.65:f>=2?1.95:2.2;
 return {lo:Math.round(pr*lo*10)/10,hi:Math.round(pr*hi*10)/10};}
function startRead(p){const f=p.meta.floor;const pr=p.pr;
 if(isOut(p.inj))return `Flagged ${p.inj} — check status before lock.`;
 if(p.meta.note)return p.meta.note;
 if(f>=5)return `Set-and-forget ${p.pos} — safe weekly floor.`;
 if(f>=4)return `Dependable role; comfortable start.`;
 if(f>=3)return `Solid play with upside if the game breaks right.`;
 if(f>=2)return `Boom/bust — big ceiling, live with the floor when you need points.`;
 return `Volatile dart — only in a pinch or chasing a ceiling.`;}
function floorWord(p){const f=p.meta.floor;return f>=5?'<span style="color:var(--green)">rock-solid floor</span>':f>=4?'<span style="color:var(--green)">safe floor</span>':f>=3?'<span style="color:var(--yellow)">decent floor</span>':f>=2?'<span style="color:var(--yellow)">boom/bust</span>':'<span style="color:var(--red)">volatile</span>';}
function matchLine(p){const mu=S.statsLoaded?playerMatchup(p):null;const f=S.statsLoaded?recentForm(p):null;const sn=snapTag(p);let parts=[];
 if(mu&&mu.bye)parts.push('<span style="color:var(--red);font-weight:600">BYE</span>');
 else if(mu&&mu.rank!=null){const q=matchupQual(mu.rank,mu.n);parts.push(`${mu.home?'vs ':'@'}${esc(mu.opp)} <span style="color:${q.clr}">${q.word}</span>`);}
 if(f)parts.push(`<span class="dim">L3 ${f.l3}</span>`);
 if(sn)parts.push(sn);
 const w=wxOf(p);if(w&&!w.bye&&wxSeverity(w)>=1&&['QB','WR','TE'].includes(p.pos))parts.push(wxNote(p));
 return parts.join(' · ');}
function matchupOverlay(p,alt){if(!S.statsLoaded)return "";const mp=playerMatchup(p),ma=playerMatchup(alt);
 if(ma&&ma.bye)return ` ${esc(alt.name.split(" ").slice(-1)[0])} is on BYE — lock ${esc(p.name.split(" ").slice(-1)[0])}.`;
 if(mp&&mp.bye)return ` Heads up: ${esc(p.name.split(" ").slice(-1)[0])} is on BYE — start ${esc(alt.name.split(" ").slice(-1)[0])}.`;
 if(mp&&ma&&mp.rank!=null&&ma.rank!=null){
   if(mp.rank<=ma.rank-6)return ` Matchup backs it: he draws the ${ord(mp.rank)}-softest D vs ${p.pos} (${esc(alt.name.split(" ").slice(-1)[0])}'s is ${ord(ma.rank)}).`;
   if(mp.rank>=ma.rank+6)return ` But ${esc(alt.name.split(" ").slice(-1)[0])} has the better matchup (${ord(ma.rank)} vs ${ord(mp.rank)}) — the ceiling pivot if you need points.`;}
 return "";}
function verdictFor(d){
 const {p,alt,gap}=d;const mtx=matchupOverlay(p,alt);
 if(isOut(alt.inj))return{label:"START",clr:"var(--green)",body:`Easy — ${esc(alt.name)} is banged up (${alt.inj}). ${esc(p.name)} (${esc(p.meta.role).toLowerCase()}) is your guy. ${esc(p.meta.note||"")}`+mtx};
 if(gap>=6)return{label:"START",clr:"var(--green)",body:`Clear start. ${esc(p.name)} out-projects the alternative and the role backs it. ${esc(p.meta.note||"")}`+mtx};
 if(gap>=2.5)return{label:"LEAN "+p.name.split(" ")[0].toUpperCase(),clr:"var(--blue)",body:`Lean ${esc(p.name)} — ${leanBody(p,alt)} ${esc(alt.name)} is the pivot if news breaks.`+mtx};
 // genuine toss-up on the grounded read. Order: recent form → talent/ceiling → matchup.
 const fp=S.statsLoaded?recentForm(p):null, fa=S.statsLoaded?recentForm(alt):null;
 // 1) a clear hot hand wins outright — form is real signal (role/usage), not noise
 if(fp&&fa&&Math.abs(fp.l3-fa.l3)>=4){const hot=fp.l3>=fa.l3?p:alt;const hv=(hot===p?fp:fa).l3,ov=(hot===p?fa:fp).l3;
   return{label:"START "+hot.name.split(" ")[0].toUpperCase(),clr:"var(--green)",body:`Even on projection, but <b>${esc(hot.name)}</b> is the hotter hand — <b>L3 ${hv}</b> vs ${ov}. The role and the production are there now; ride it, don't overthink the matchup.`};}
 // 2) lean the more talented / higher-ceiling player (favorite-by-talent chases the boom)
 const ceil=(p.blend>=alt.blend)?p:alt;const other=ceil===p?alt:p;
 let nudge="";
 if(S.statsLoaded){const cm=playerMatchup(ceil),om=playerMatchup(other);
   if(cm&&om&&cm.rank!=null&&om.rank!=null&&om.rank<=cm.rank-6){const q=matchupQual(om.rank,om.n);nudge=` Only pivot to ${esc(other.name.split(" ").slice(-1)[0])} if you're chasing the softer matchup — that D gives up the ${ord(om.rank)}-most ${other.pos} pts.`;}}
 return{label:"LEAN "+ceil.name.split(" ")[0].toUpperCase(),clr:"var(--yellow)",body:`Coin flip on projection (${p.pr!=null?p.pr:"~"} vs ${alt.pr!=null?alt.pr:"~"}). I lean <b>${esc(ceil.name)}</b> — the more talented player with the higher ceiling, and you win weeks by hitting.${nudge} ${esc(ceil.meta.note||"")}`};
}
function leanBody(p,alt){
 if(p.meta.floor>=4&&alt.meta.floor<=2)return `safer floor and the steadier role — don't get cute.`;
 if(p.meta.floor<=2&&alt.meta.floor>=4)return `the higher ceiling, and as the favorite on talent you can absorb the variance.`;
 if((p.pr||0)>(alt.pr||0))return `better projection and the cleaner path to volume this week.`;
 return `the bigger role and target/touch share.`;
}
function lineupVerdict(decisions,lineup){
 const set=lineup.filter(([s,p])=>p).length;
 if(!decisions.length)return `Your optimal 10 is set and there's no real debate this week — start your projected best at every spot and move on. The talent does the work.`;
 const names=decisions.slice(0,3).map(d=>`${d.p.name.split(" ").slice(-1)[0]}/${d.alt.name.split(" ").slice(-1)[0]}`).join(", ");
 return `Lineup's mostly locked — the spots to actually think about: ${esc(names)}${decisions.length>3?` and ${decisions.length-3} more`:""}. Breakdown below. Lean ceiling on the toss-ups; you're the favorite on talent even when the record says underdog.`;
}

/* ---------- Matchups ---------- */
function myMatchup(){const prs=matchPairs();const mine=prs.find(p=>p.a.rid===CFG.MYRID||p.b.rid===CFG.MYRID);if(!mine)return null;
 let a=mine.a,b=mine.b;if(b.rid===CFG.MYRID){const t=a;a=b;b=t;}
 const lead=a.pts-b.pts;
 const note=lead>=0?`You lead by ${Math.round(lead*10)/10}. ${lead>20?"Comfortable — don't overthink the bench.":"Live game; check inactives before lock."}`:`Down ${Math.round(-lead*10)/10}. You have the more talented roster — chase ceiling in your flex spots.`;
 return {a,b,live:true,note};
}
function matchPairs(data){
 data=data||S.matchups;
 const byMid={};(data||[]).forEach(m=>{(byMid[m.matchup_id]=byMid[m.matchup_id]||[]).push(m);});
 const out=[];Object.keys(byMid).forEach(mid=>{const g=byMid[mid];if(g.length<2)return;
   const side=x=>{const r=S.rById[x.roster_id]||{};return{rid:x.roster_id,team:r.team||("Team "+x.roster_id),rec:r.rec?`${r.rec.w}-${r.rec.l}`:"",pts:Math.round((x.points||0)*10)/10,power:lineupPower(x.roster_id,x.starters)};};
   out.push({mid,a:side(g[0]),b:side(g[1])});
 });
 return out;
}
function lineupPower(rid,starters){const r=S.rById[rid];if(!r)return 0;const st=starters&&starters.length?starters:r.starters;return Math.round(st.filter(id=>id&&id!=="0").reduce((s,id)=>s+P(id).blend,0));}
let MW={w:null};
async function loadWeek(w){if(S.matchByWeek[w])return S.matchByWeek[w];let d=[];try{d=await gj(`${B}/league/${CFG.LID}/matchups/${w}`);}catch(e){}S.matchByWeek[w]=d||[];return S.matchByWeek[w];}
function weekNav(d){const w=Math.min(S.week,Math.max(1,(MW.w||S.week)+d));if(w!==MW.w){MW.w=w;paint();}}
window.weekNav=weekNav;
function rMatch(){
 if(MW.w==null)MW.w=S.week;
 const isCur=MW.w===S.week;
 const data=S.matchByWeek[MW.w];
 let html=`<div class="eyebrow">${isCur?'Live · ':''}Week ${MW.w}</div><h1 class="sectitle">Weekly Matchups</h1><div class="lead">Browse any week with the arrows. "Power" = starting-lineup dynasty value. Your game is highlighted.</div>`;
 html+=`<div class="wkbar"><button onclick="weekNav(-1)" ${MW.w<=1?'disabled':''} aria-label="Previous week">◀</button><div class="wk">Week ${MW.w} ${isCur?'· <span style="color:var(--green)">LIVE</span>':'· Final'}</div><button onclick="weekNav(1)" ${MW.w>=S.week?'disabled':''} aria-label="Next week">▶</button></div>`;
 if(!data){loadWeek(MW.w).then(()=>{if(CUR==="matchups")paint();});return html+`<div class="loading" style="min-height:30vh"><div class="spinner"></div><div>Loading Week ${MW.w}…</div></div>`;}
 if(!data.length)return html+`<div class="help">No matchup data for Week ${MW.w}.</div>`;
 const prs=matchPairs(data);
 // order: mine first
 prs.sort((x,y)=>((y.a.rid===CFG.MYRID||y.b.rid===CFG.MYRID)?1:0)-((x.a.rid===CFG.MYRID||x.b.rid===CFG.MYRID)?1:0));
 html+=weekRecap(data,MW.w,isCur);
 prs.forEach(p=>{const mine=p.a.rid===CFG.MYRID||p.b.rid===CFG.MYRID;
   const aw=p.a.pts>=p.b.pts;
   html+=`<div class="mu${mine?' me':''}"><div class="teams">
     <div><div class="tn" style="color:${aw?'var(--green)':'var(--fg)'}">${esc(p.a.team)}</div><div class="dim" style="font-size:12px">${p.a.rec} · pow ${fmt(p.a.power)}</div></div>
     <div class="vs">vs</div>
     <div style="text-align:right"><div class="tn" style="color:${!aw?'var(--green)':'var(--fg)'}">${esc(p.b.team)}</div><div class="dim" style="font-size:12px">${p.b.rec} · pow ${fmt(p.b.power)}</div></div></div>
     <div class="teams" style="margin-top:6px"><div class="sc" style="color:${aw?'var(--green)':'var(--muted)'}">${p.a.pts}</div><div class="vs">${mine?'YOU':''}</div><div class="sc" style="text-align:right;color:${!aw?'var(--green)':'var(--muted)'}">${p.b.pts}</div></div>
     <div class="reason" style="margin-top:6px">${esc(matchNote(p))}</div>
     <div class="row" style="margin-top:6px"><button class="btn" style="font-size:12px;padding:6px 11px;border-color:var(--blue);color:var(--blue)" onclick="openMatchup(${p.mid},${MW.w})">Head-to-head →</button></div></div>`;
 });
 return html;
}
function weekRecap(data,w,isCur){
 const my=data.find(m=>m.roster_id===CFG.MYRID);if(!my)return"";
 const pp=my.players_points||{};
 const starters=(my.starters||[]).filter(x=>x&&x!=="0");
 const sp=starters.map(id=>({id,name:P(id).name,pos:P(id).pos,pts:Math.round((pp[id]||0)*10)/10}));
 const myPts=Math.round((my.points||0)*10)/10;
 const oppM=data.find(m=>m.matchup_id===my.matchup_id&&m.roster_id!==CFG.MYRID);
 const oppPts=oppM?Math.round((oppM.points||0)*10)/10:null;
 const result=oppPts==null?"":(myPts>oppPts?"W":myPts<oppPts?"L":"T");
 const all=(my.players||[]).map(id=>({id,pos:P(id).pos,pts:pp[id]||0})).sort((a,b)=>b.pts-a.pts);
 const slots=["QB","RB","RB","WR","WR","WR","TE","FLEX","FLEX","SF"];const used=new Set();let opt=0;
 slots.forEach(s=>{const c=all.find(p=>!used.has(p.id)&&SLOT_ELIG[s](p));if(c){used.add(c.id);opt+=c.pts;}});
 const optA=Math.round(opt*10)/10,left=Math.round((optA-myPts)*10)/10;
 const sorted=[...sp].sort((a,b)=>b.pts-a.pts);const top=sorted[0],bust=sorted[sorted.length-1];
 let h=`<div class="card me" style="margin-bottom:12px;border-left:4px solid var(--accent)">`;
 h+=`<div class="row" style="justify-content:space-between"><div class="big" style="font-size:16px">${isCur?`Week ${w} — live`:`Week ${w} recap`} · Pocket Aces</div>`;
 h+=result?`<span class="tag" style="color:${result==='W'?'var(--green)':result==='L'?'var(--red)':'var(--muted)'};border:1px solid currentColor">${result==='W'?'WIN':result==='L'?'LOSS':'TIE'} ${myPts}${oppPts!=null?'–'+oppPts:''}</span>`:`<span class="dim">${myPts} pts</span>`;
 h+=`</div>`;
 h+=`<div class="vbars" style="margin-top:8px"><span class="dim" style="min-width:92px">Your score</span><div class="bar2"><i style="width:${Math.min(100,myPts/Math.max(optA,1)*100)}%;background:var(--accent)"></i></div><span class="val">${myPts}</span></div>`;
 h+=`<div class="vbars"><span class="dim" style="min-width:92px">Optimal (actual)</span><div class="bar2"><i style="width:100%;background:var(--green)"></i></div><span class="val">${optA}</span></div>`;
 h+=`<div class="reason">${left>0?`You left <b style="color:var(--red)">${left}</b> on the bench — ${left>=15?'a lineup miss that cost real points.':'nearly optimal.'}`:`Perfect lineup — you started your best 10.`}</div>`;
 if(top)h+=`<div class="reason">🔥 Top: <b>${esc(top.name)}</b> ${top.pts} &nbsp; 🧊 Low: <b>${esc(bust.name)}</b> ${bust.pts}</div>`;
 h+=`<div class="plist" style="margin-top:8px">`;
 sp.forEach(s=>{h+=`<div class="prow" style="border-left-color:var(--${s.pos});padding:6px 10px"><div>${posBadge(s.pos)}</div><div><div class="nm"><span class="nmtxt plink" data-pid="${s.id}">${esc(s.name)}</span></div></div><div class="rt"><div class="v" style="color:${s.pts>=15?'var(--green)':s.pts<=5?'var(--red)':'var(--yellow)'}">${s.pts}</div></div></div>`;});
 h+=`</div></div>`;
 return h;
}
function matchNote(p){const diff=Math.round((p.a.pts-p.b.pts)*10)/10;const lead=diff>=0?p.a.team:p.b.team;const by=Math.abs(diff);
 const powEdge=p.a.power>=p.b.power?p.a.team:p.b.team;
 return `${esc(lead)} up by ${by}. On paper ${esc(powEdge)} has the stronger starting lineup (${fmt(Math.max(p.a.power,p.b.power))} vs ${fmt(Math.min(p.a.power,p.b.power))}).`;
}
/* ---------- Weekly Matchup Breakdown (deep H2H) ---------- */
function wkProj(p){if(!p)return 0;if(onByeWk(p))return 0;const pr=proj(p.id,p.pos);if(pr!=null)return pr;if(S.statsLoaded){const f=recentForm(p);if(f&&f.l3!=null)return f.l3;}return Math.round(p.blend/700*10)/10;}
function slotLabel(rp){return rp==='SUPER_FLEX'?'SF':rp==='FLEX'?'FLEX':rp==='REC_FLEX'?'W/T':rp==='WRRB_FLEX'?'FLEX':(rp||'FLEX');}
function breakdownVerdict(fav,m,myWins,opWins,rows){
 const biggest=[...rows].filter(r=>r.edge==='me'&&r.mp).sort((a,b)=>b.diff-a.diff)[0];
 const hole=[...rows].filter(r=>r.edge==='opp'&&r.op).sort((a,b)=>a.diff-b.diff)[0];
 let s=fav?(m>=20?`You're a heavy favorite (+${m}).`:m>=8?`You're favored by ${m}.`:`Dead-even — basically a coin flip (+${m}).`):(m>=20?`Big underdog (-${m}) — you'll need ceiling games to flip it.`:`Slight underdog (-${m}) — winnable with a boom or two.`);
 s+=` You project to win <b>${myWins}</b> of the slots${opWins?`, lose ${opWins}`:''}.`;
 if(biggest)s+=` Biggest edge: <b>${esc(biggest.mp.name.split(' ').slice(-1).join(' '))}</b> (+${Math.round(biggest.diff*10)/10} at ${esc(biggest.slot)}).`;
 if(hole)s+=` Soft spot: <b>${esc(hole.slot)}</b>, where their <b>${esc(hole.op.name.split(' ').slice(-1).join(' '))}</b> out-projects you by ${Math.round(-hole.diff*10)/10}.`;
 s+= fav?` Set your safe floor and don't overthink it.`:` Chase ceiling in your flex spots — you need the boom.`;
 return s;}
function rBreakdown(){
 let html=`<div class="eyebrow">Week ${S.week} · Head-to-Head</div><h1 class="sectitle">🥊 Matchup Breakdown</h1>`;
 const myM=(S.matchups||[]).find(m=>m.roster_id===CFG.MYRID);
 if(!myM)return html+`<div class="help">No matchup posted for Week ${S.week} yet — check back once it's live.</div>`;
 const oppM=(S.matchups||[]).find(m=>m.matchup_id===myM.matchup_id&&m.roster_id!==CFG.MYRID);
 if(!oppM)return html+`<div class="help">Opponent not set yet for Week ${S.week}.</div>`;
 if(!S.statsLoaded){loadStatsAll().then(()=>{if(CUR==='breakdown')paint();});html+=`<div class="help">Loading projections, matchups &amp; form…</div>`;}
 const meR=S.rById[CFG.MYRID], opR=S.rById[oppM.roster_id];
 const rp=S.rosterPositions||[];
 const myS=(myM.starters||[]).filter(x=>x&&x!=='0'), opS=(oppM.starters||[]).filter(x=>x&&x!=='0');
 const n=Math.max(myS.length,opS.length);let myTot=0,opTot=0,myWins=0,opWins=0;const rows=[];
 for(let i=0;i<n;i++){const slot=slotLabel(rp[i]);const mp=myS[i]?P(myS[i]):null,op=opS[i]?P(opS[i]):null;const mpr=Math.round(wkProj(mp)*10)/10,opr=Math.round(wkProj(op)*10)/10;myTot+=mpr;opTot+=opr;const diff=Math.round((mpr-opr)*10)/10;const edge=Math.abs(diff)<2?'even':(diff>0?'me':'opp');if(edge==='me')myWins++;else if(edge==='opp')opWins++;rows.push({slot,mp,op,mpr,opr,diff,edge});}
 myTot=Math.round(myTot*10)/10;opTot=Math.round(opTot*10)/10;const margin=Math.round((myTot-opTot)*10)/10;const fav=margin>=0;
 const winp=Math.round(1/(1+Math.exp(-margin/12))*100);
 const liveMy=Math.round((myM.points||0)*10)/10,liveOp=Math.round((oppM.points||0)*10)/10;
 html+=`<div class="card me" style="border-left:4px solid var(--accent);margin-bottom:12px"><div class="teams"><div><div class="tn">${esc(meR.team)}</div><div class="dim" style="font-size:12px">${meR.rec.w}-${meR.rec.l}</div></div><div class="vs">vs</div><div style="text-align:right"><div class="tn">${esc(opR.team)}</div><div class="dim" style="font-size:12px">${opR.rec.w}-${opR.rec.l}</div></div></div>
   <div class="teams" style="margin-top:6px"><div class="sc" style="color:${fav?'var(--green)':'var(--muted)'}">${myTot}</div><div class="vs" style="font-size:10px;line-height:1.3">PROJ${(liveMy||liveOp)?`<br><span class="dim">live ${liveMy}–${liveOp}</span>`:''}</div><div class="sc" style="text-align:right;color:${!fav?'var(--green)':'var(--muted)'}">${opTot}</div></div>
   <div style="text-align:center;margin-top:8px"><span class="tag" style="color:${fav?'var(--green)':'var(--red)'};border:1px solid currentColor;font-size:13px">${fav?'FAVORED':'UNDERDOG'} by ${Math.abs(margin)} · ~${fav?winp:100-winp}% to win</span></div>
   <div class="reason" style="margin-top:8px">${breakdownVerdict(fav,Math.abs(margin),myWins,opWins,rows)}</div></div>`;
 html+=`<div class="pos-head">Position-by-position <span class="ct">projection · matchup · edge</span></div>`;
 const side=(p,pr,win)=>{if(!p)return `<div class="dim" style="font-size:12px">empty slot</div>`;const bye=onByeWk(p);const mu=S.statsLoaded?playerMatchup(p):null;const q=mu&&!mu.bye&&mu.rank!=null?matchupQual(mu.rank,mu.n):null;const f=S.statsLoaded?recentForm(p):null;
   return `<div class="nm" style="font-size:13px${win?';font-weight:700':''}"><span class="plink" data-pid="${p.id}">${esc(p.name.split(' ').slice(-1).join(' '))}</span> ${posBadge(p.pos)}${bye?' <span style="color:var(--red);font-size:9px">BYE</span>':''}</div><div class="dim" style="font-size:10.5px;margin-top:1px">${bye?'on bye — 0':`${pr} proj${q?' · <span style="color:'+q.clr+'">'+q.word+'</span>':''}${f&&f.l3!=null?' · L3 '+f.l3:''}`}</div>`;};
 rows.forEach(r=>{const eclr=r.edge==='me'?'var(--green)':r.edge==='opp'?'var(--red)':'var(--muted)';const esym=r.edge==='me'?'▲':r.edge==='opp'?'▼':'≈';
   html+=`<div class="card" style="margin-bottom:6px;padding:9px 11px"><div style="display:grid;grid-template-columns:1fr 50px 1fr;gap:8px;align-items:center">
     <div>${side(r.mp,r.mpr,r.edge==='me')}</div>
     <div style="text-align:center"><div class="dim" style="font-size:9.5px;letter-spacing:.5px">${esc(r.slot)}</div><div style="color:${eclr};font-weight:700;font-family:var(--dsp);font-size:16px">${esym}</div><div class="dim" style="font-size:10px">${r.diff>=0?'+':''}${r.diff}</div></div>
     <div style="text-align:right">${side(r.op,r.opr,r.edge==='opp')}</div></div></div>`;});
 const opt=optimalFor(CFG.MYRID);const setSet=new Set(myS);const upg=[];opt.lineup.forEach(([slot,p])=>{if(p&&!setSet.has(p.id))upg.push(p);});
 if(upg.length)html+=`<div class="help" style="border-color:#4a3a1d">🔀 <b>Lineup edge available:</b> ${upg.map(p=>esc(p.name)).join(', ')} out-project a current starter — fix it in <b>Sit/Start</b> before lock.`;
 html+=`<div class="help">Projections live from Sleeper (your Die Nasty scoring) · matchup = Defense-vs-Position · L3 = last-3 avg. Win% is modeled off the projected margin — weekly variance is high, so a single-digit lead is a coin flip. Check inactives ~90 min before kickoff.</div>`;
 return html;
}

/* ---------- Trade Values ---------- */
let VST={pos:"ALL",q:"",sort:"blend"};
function rValues(){
 let html=`<div class="eyebrow">Market + Shark</div><h1 class="sectitle">Trade Values</h1><div class="lead">Every rostered player. <b>M</b>=live FantasyCalc market · <b>S</b>=Shark (my dynasty model) · <b>Blend</b>=working value. Tap a column to sort.</div>`;
 html+=`<div class="row" style="margin-bottom:10px"><div class="row" id="vposf">${["ALL","QB","RB","WR","TE"].map(p=>`<button class="btn ${VST.pos===p?'active':''}" onclick="VST.pos='${p}';paint()">${p}</button>`).join("")}</div>
  <input id="vq" type="search" placeholder="Search player…" value="${esc(VST.q)}" oninput="VST.q=this.value;paint()" style="max-width:220px">
 </div>`;
 let list=[];S.rosters.forEach(r=>r.players.forEach(id=>{const p=P(id);p.owner=r.team;list.push(p);}));
 if(VST.pos!=="ALL")list=list.filter(p=>p.pos===VST.pos);
 if(VST.q)list=list.filter(p=>norm(p.name).includes(norm(VST.q)));
 list.sort((a,b)=> VST.sort==="name"?a.name.localeCompare(b.name): (b[VST.sort]||0)-(a[VST.sort]||0));
 html+=`<div class="tblwrap"><table><thead><tr>
   <th onclick="VST.sort='name';paint()">Player</th><th>Pos</th><th>Team</th><th onclick="VST.sort='blend';paint()">Blend</th><th onclick="VST.sort='market';paint()">Mkt</th><th onclick="VST.sort='shark';paint()">Shark</th><th>Grade</th><th>Owner</th></tr></thead><tbody>`;
 list.slice(0,300).forEach(p=>{html+=`<tr><td>${esc(p.name)} ${p.inj?injTag(p.inj):""}</td><td><span class="pill" style="background:var(--${p.pos})">${p.pos}</span></td><td style="color:${teamColor(p.tm)}">${esc(p.tm)}</td><td class="val num">${fmt(p.blend)}</td><td class="num dim">${p.market!=null?fmt(p.market):"—"}</td><td class="num dim">${fmt(p.shark)}</td><td class="gradeL" style="color:${gradeColor(p.grade)}">${p.grade}</td><td class="dim">${esc(p.owner)}</td></tr>`;});
 html+=`</tbody></table></div>`;
 return html;
}

/* ---------- Trade Analyzer ---------- */
let TA={give:[],get:[],target:null};
function assetPool(rid){
 const r=S.rById[rid];
 const players=r.players.map(P).sort((a,b)=>b.blend-a.blend);
 const picks=picksOf(rid).map(pk=>pickAsset(pk,rid)).sort((a,b)=>b.blend-a.blend);
 return players.concat(picks);
}
function rAnalyzer(){
 const m=me();
 let html=`<div class="eyebrow">Who Wins?</div><h1 class="sectitle">Trade Analyzer</h1><div class="lead">Pick what you give and get. Verdict uses blended value + your ${CFG.posture} posture.</div>`;
 html+=`<div class="row" style="margin-bottom:10px"><label class="dim" style="font-size:12px">Trade with:</label>
   <select class="f" id="tgt" onchange="TA.target=+this.value;TA.get=[];paint()">${S.rosters.filter(r=>r.rid!==CFG.MYRID).map(r=>`<option value="${r.rid}" ${TA.target===r.rid?'selected':''}>${esc(r.team)} (${r.rec.w}-${r.rec.l})</option>`).join("")}</select></div>`;
 if(TA.target==null)TA.target=S.rosters.find(r=>r.rid!==CFG.MYRID).rid;
 const giveV=TA.give.reduce((s,id)=>s+assetVal(id),0);
 const getV=TA.get.reduce((s,id)=>s+assetVal(id),0);
 html+=`<div class="ta-side">
   <div class="ta-col"><h4>You give <span class="val">${fmt(giveV)}</span></h4>${assetPool(CFG.MYRID).map(p=>`<div class="asset ${TA.give.includes(p.id)?'sel':''}" onclick="togg('give','${p.id}')"><span>${posBadge(p.pos)} ${esc(p.name)}</span><span class="val">${fmt(p.blend)}</span></div>`).join("")}</div>
   <div class="ta-col"><h4>You get <span class="val">${fmt(getV)}</span></h4>${assetPool(TA.target).map(p=>`<div class="asset ${TA.get.includes(p.id)?'sel':''}" onclick="togg('get','${p.id}')"><span>${posBadge(p.pos)} ${esc(p.name)}</span><span class="val">${fmt(p.blend)}</span></div>`).join("")}</div>
 </div>`;
 if(TA.give.length||TA.get.length){
   const diff=getV-giveV;const base=Math.max(giveV,getV,1);const r=diff/base;
   let v,cls,who;
   if(r>=0.18){v="SMASH ACCEPT";cls="v-smashacc";who="YOU WIN big";}
   else if(r>=0.06){v="ACCEPT";cls="v-acc";who="You win";}
   else if(r>=-0.06){v="FAIR";cls="v-fair";who="Even deal";}
   else if(r>=-0.18){v="DECLINE";cls="v-dec";who="They win";}
   else {v="SMASH DECLINE";cls="v-smashdec";who="They win big";}
   // untouchable check
   const givingUntouch=TA.give.filter(id=>!isPickId(id)).map(id=>P(id)).find(p=>CFG.untouchable.includes(norm(p.name)));
   html+=`<div class="verdict ${cls}">${v}<div style="font-size:14px;font-weight:500;margin-top:4px">${who} · net ${diff>=0?'+':''}${fmt(diff)}</div></div>`;
   // ROS trade-chart points (players only; picks aren't on the chart)
   const givePts=TA.give.filter(id=>!isPickId(id)).reduce((s,id)=>s+chartPts(P(id)),0);
   const getPts=TA.get.filter(id=>!isPickId(id)).reduce((s,id)=>s+chartPts(P(id)),0);
   const pd=getPts-givePts;
   html+=`<div class="card" style="border-left:4px solid var(--PICK)"><div class="row" style="justify-content:space-between"><div class="big" style="font-size:14px">📊 ROS chart points <span class="dim" style="font-weight:400;font-size:11px">· ${esc(chartGen())}</span></div><div style="font-weight:700">give ${givePts} · get ${getPts} · <span style="color:${pd>=0?'var(--green)':'var(--red)'}">${pd>=0?'+':''}${pd}</span></div></div><div class="dim" style="font-size:11px;margin-top:3px">Win-now lens (picks excluded; off-chart players = 1). Verdict above uses dynasty value.</div></div>`;
   if(givingUntouch)html+=`<div class="help" style="border-color:#521d25"><b>Hold up:</b> ${esc(givingUntouch.name)} is your untouchable. Value aside, don't move him.</div>`;
   html+=`<div class="card"><div class="reason">${esc(tradeReason(giveV,getV,diff,r))}</div></div>`;
   html+=tradeImpact();
   html+=`<div class="row" style="margin-top:10px"><button class="btn" onclick="TA.give=[];TA.get=[];paint()">Clear</button></div>`;
 } else {
   html+=`<div class="help">Tap players on each side to build a deal. You'll get a <b>WIN / LOSS verdict</b>, the net value, and the dynasty read.</div>`;
 }
 return html;
}
function lineupProjFromIds(ids){const pls=ids.map(P).map(p=>{const pe=pedge(p);return{...p,pr:pe.pr,e:pe.e};});const avail=pls.filter(p=>!isOut(p.inj)&&!onByeWk(p)).sort((a,b)=>b.e-a.e);const slots=["QB","RB","RB","WR","WR","WR","TE","FLEX","FLEX","SF"];const used=new Set();let tot=0;slots.forEach(s=>{const c=avail.find(p=>!used.has(p.id)&&SLOT_ELIG[s](p));if(c){used.add(c.id);if(c.pr!=null)tot+=c.pr;}});return Math.round(tot*10)/10;}
function avgAgeTop(ids,n){const ps=ids.map(P).filter(p=>p.age).sort((a,b)=>b.blend-a.blend).slice(0,n||12);return ps.length?Math.round(ps.reduce((s,p)=>s+p.age,0)/ps.length*10)/10:0;}
function startableCount(ids){const g={QB:0,RB:0,WR:0,TE:0};ids.map(P).forEach(p=>{if(g[p.pos]!=null&&!isOut(p.inj)&&p.blend>=2500)g[p.pos]++;});return g;}
function tradeImpact(){
 // picks carry value but no lineup/age — split them out
 const givePlayers=TA.give.filter(id=>!isPickId(id));
 const getPlayers=TA.get.filter(id=>!isPickId(id));
 const giveSet=new Set(givePlayers);
 const after=me().players.filter(id=>!giveSet.has(id)).concat(getPlayers);
 const bProj=lineupProjFromIds(me().players), aProj=lineupProjFromIds(after);
 const dProj=Math.round((aProj-bProj)*10)/10;
 const giveTot=TA.give.reduce((s,id)=>s+assetVal(id),0), getTot=TA.get.reduce((s,id)=>s+assetVal(id),0);
 const bVal=me().total, aVal=Math.round(bVal-giveTot+getTot);
 const bAge=avgAgeTop(me().players), aAge=avgAgeTop(after);
 const bD=startableCount(me().players), aD=startableCount(after);
 const depthStr=["QB","RB","WR","TE"].map(p=>{const d=aD[p]-bD[p];return d?`${p} ${d>0?'+':''}${d}`:null;}).filter(Boolean).join(" · ")||"no change";
 let odds="";
 if(S.allWeeksLoaded){const simB=simulate(1200),simA=simulate(1200,{[CFG.MYRID]:dProj});
   const pb=Math.round(simB[CFG.MYRID].playoff*100),pa=Math.round(simA[CFG.MYRID].playoff*100);
   const tb=Math.round(simB[CFG.MYRID].title*100),ta=Math.round(simA[CFG.MYRID].title*100);
   odds=`<div class="vbars"><span class="dim" style="min-width:92px">Playoff odds</span><span>${pb}% → <b style="color:${pa>=pb?'var(--green)':'var(--red)'}">${pa}%</b> (${pa-pb>=0?'+':''}${pa-pb})</span></div>
   <div class="vbars"><span class="dim" style="min-width:92px">Title odds</span><span>${tb}% → <b style="color:${ta>=tb?'var(--green)':'var(--red)'}">${ta}%</b> (${ta-tb>=0?'+':''}${ta-tb})</span></div>`;
 } else {loadAllWeeks().then(()=>{if(CUR==='analyzer')paint();});odds=`<div class="dim" style="font-size:12px">Loading odds model…</div>`;}
 const read = dProj>=2?`This <b style="color:var(--green)">upgrades your weekly lineup +${dProj}</b> — a win-now move.`:dProj<=-2?`This <b style="color:var(--red)">weakens your weekly lineup ${dProj}</b> — only worth it for youth/picks value.`:`Roughly lineup-neutral (${dProj>=0?'+':''}${dProj}/wk) — this is a value/age play, not a scoring upgrade.`;
 return `<div class="card" style="border-left:4px solid var(--blue);margin-top:10px"><div class="big" style="font-size:15px;color:var(--blue)">📐 Impact on your team</div>
   <div class="vbars" style="margin-top:6px"><span class="dim" style="min-width:92px">Starting lineup</span><span>${bProj} → <b style="color:${dProj>=0?'var(--green)':'var(--red)'}">${aProj}</b> proj (${dProj>=0?'+':''}${dProj}/wk)</span></div>
   ${odds}
   <div class="vbars"><span class="dim" style="min-width:92px">Roster value</span><span>${fmt(bVal)} → ${fmt(aVal)} (${aVal-bVal>=0?'+':''}${fmt(aVal-bVal)})</span></div>
   <div class="vbars"><span class="dim" style="min-width:92px">Avg age (top 12)</span><span>${bAge} → ${aAge} (${(aAge-bAge)>=0?'+':''}${Math.round((aAge-bAge)*10)/10})</span></div>
   <div class="vbars"><span class="dim" style="min-width:92px">Startable depth</span><span>${esc(depthStr)}</span></div>
   <div class="reason" style="margin-top:6px">${read}</div></div>`;
}
function tradeReason(g,get,diff,r){
 const posture="As a balanced contender, ";
 if(r>=0.18)return posture+"this is a fleece — you're getting far more value than you give. Send it and don't wait.";
 if(r>=0.06)return posture+"you come out ahead on value. If it also fits a need (RB/young QB), pull the trigger.";
 if(r>=-0.06)return posture+"it's a value wash — decide on fit. Win-now upgrade or youth/picks? If neither side moves the needle, pass.";
 if(r>=-0.18)return posture+"you're giving up more than you get. Only do it if the player you land is a clear need or a long-term cornerstone the model underrates.";
 return posture+"you're paying a heavy overpay. Unless it's a true difference-maker you're targeting, decline.";
}

/* ---------- League Trade Tracker ---------- */
function tradeItemVal(it){ // it: {type:'player',id} or {type:'pick',season,round}
 if(it.type==="pick")return pickBlend(it.season,it.round);
 return P(it.id).blend;
}
function parsedTrades(){
 const trades=S.tx.filter(t=>t.type==="trade"&&t.status==="complete");
 return trades.map(t=>{
   const rids=t.roster_ids||[];const sides={};
   rids.forEach(rid=>sides[rid]={rid,team:(S.rById[rid]||{}).team||("Team "+rid),items:[],val:0});
   const adds=t.adds||{};Object.keys(adds).forEach(pid=>{const rid=adds[pid];if(sides[rid]){const p=P(pid);sides[rid].items.push({type:"player",id:pid,label:p.name,pos:p.pos,tm:p.tm,v:p.blend});sides[rid].val+=p.blend;}});
   (t.draft_picks||[]).forEach(dp=>{const rid=dp.owner_id;if(sides[rid]){const v=pickBlend(dp.season,dp.round);sides[rid].items.push({type:"pick",season:dp.season,round:dp.round,label:`${dp.season} ${ORD[dp.round]}`,pos:"PICK",v});sides[rid].val+=v;}});
   const arr=Object.values(sides);arr.forEach(s=>s.val=Math.round(s.val));
   return {created:t.created,week:leg_week(t),sides:arr};
 }).sort((a,b)=>b.created-a.created);
}
function leg_week(t){return t.leg||"";}
function sideGrade(got,gave){if(gave<=0)gave=1;const r=got/gave;return r>=1.6?["A+","Fleece"]:r>=1.3?["A","Clear win"]:r>=1.15?["B+","Edge"]:r>=1.05?["B","Slight edge"]:r>=0.95?["C+","Even"]:r>=0.85?["C","Slight loss"]:r>=0.7?["D","Clear loss"]:["F","Fleeced"];}
function rTracker(){
 const trades=parsedTrades().filter(t=>t.sides.length===2);
 let html=`<div class="eyebrow">Every Deal · Graded</div><h1 class="sectitle">League Trade Tracker</h1><div class="lead">All ${trades.length} completed trades, newest first, each graded for <b>who won</b>. Updates live as new trades happen.</div>`;
 trades.forEach(t=>{const[a,b]=t.sides;const[ga,la]=sideGrade(a.val,b.val);const[gb,lb]=sideGrade(b.val,a.val);
   const winner=a.val>=b.val?a:b;const margin=Math.abs(a.val-b.val);
   const mine=a.rid===CFG.MYRID||b.rid===CFG.MYRID;
   html+=`<div class="mu${mine?' me':''}">
     <div class="row" style="justify-content:space-between;margin-bottom:6px"><div class="dim" style="font-size:12px">${tdate(t.created)}${t.week?' · Wk '+t.week:''}${mine?' · <b style="color:var(--accent)">YOUR TRADE</b>':''}</div><div class="tag" style="color:var(--green);border:1px solid var(--green)">WIN: ${esc(winner.team)} +${fmt(margin)}</div></div>
     <div class="big" style="font-size:15px;margin-bottom:2px">${esc(a.team)} <span class="dim" style="font-weight:400">⇄</span> ${esc(b.team)}</div>
     ${sideBlock(a,ga,la)}${sideBlock(b,gb,lb)}
     <div class="row" style="margin-top:8px"><button class="btn" style="font-size:12px;padding:6px 11px;border-color:var(--blue);color:var(--blue)" onclick="openTrade('${t.created}')">Breakdown →</button></div>
   </div>`;
 });
 return html;
}
function sideBlock(s,g,label){
 return `<div style="border-top:1px solid var(--line);padding-top:8px;margin-top:8px">
   <div class="row" style="justify-content:space-between;align-items:center"><div style="font-size:13px"><span style="font-weight:700;color:var(--blue)">${esc(s.team)}</span> <span class="dim" style="font-size:11px">receives · ${fmt(s.val)}</span></div><div class="gradeL" style="color:${gradeColor(g)};font-size:17px">${g} <span class="dim" style="font-size:10px">${label}</span></div></div>
   <div style="margin-top:6px;display:flex;flex-direction:column;gap:4px">${s.items.map(it=>`<div class="row" style="justify-content:space-between;gap:10px;align-items:center"><div style="font-size:13px;line-height:1.25"><span class="posbadge" style="background:var(--${it.pos});font-size:9px;min-width:30px">${it.pos}</span> ${esc(it.label)}</div><div class="dim" style="font-size:11px;white-space:nowrap">${fmt(it.v)}</div></div>`).join("")||'<div class="dim" style="font-size:12px">—</div>'}</div>
 </div>`;
}
function tdate(ms){try{return new Date(ms).toLocaleDateString("en-US",{month:"short",day:"numeric"});}catch(e){return"";}}

/* ---------- Rankings & Ratings ---------- */
let RK={pos:"QB",mode:"dyn"};
function rRank(){
 const wk=RK.mode==="wk";
 let html=`<div class="eyebrow">League-wide</div><h1 class="sectitle">Rankings &amp; Ratings</h1><div class="lead">${wk?`This week's projected points (Week ${S.week}, Die Nasty scoring) across the league.`:`Dynasty value, letter grade + tier.`} Your players highlighted. <b style="color:var(--blue)">Tap any name → trade ideas.</b></div>`;
 html+=`<div class="row" style="margin-bottom:8px"><button class="btn ${!wk?'active':''}" onclick="RK.mode='dyn';paint()">Dynasty value</button><button class="btn ${wk?'active':''}" onclick="RK.mode='wk';paint()">This week</button></div>`;
 html+=`<div class="row" style="margin-bottom:10px">${["QB","RB","WR","TE"].map(p=>`<button class="btn ${RK.pos===p?'active':''}" style="${RK.pos===p?'background:var(--'+p+');border-color:var(--'+p+');color:#07090d':''}" onclick="RK.pos='${p}';paint()">${p}</button>`).join("")}</div>`;
 let list=S.allByPos[RK.pos]||[];
 if(wk){list=list.map(p=>({...p,pr:proj(p.id,p.pos)})).filter(p=>p.pr!=null).sort((a,b)=>b.pr-a.pr);}
 html+=`<div class="plist">`;
 list.forEach((p,i)=>{const mine=me().players.includes(p.id);
   html+=`<div class="prow" style="border-left-color:var(--${p.pos});${mine?'box-shadow:0 0 0 1px var(--accent) inset':''}">
    <div style="font-family:var(--dsp);font-weight:700;font-size:16px;color:var(--${p.pos});text-align:center">${i+1}</div>
    <div><div class="nm"><span class="nmtxt plink" data-pid="${p.id}">${esc(p.name)}</span>${injTag(p.inj)}${mine?'<span class="tag t-hold">YOU</span>':''}</div><div class="meta">${teamBadge(p.tm)} ${p.age?'Age '+p.age:''} <span style="color:${gradeColor(p.grade)}">${p.tier}</span> · <b style="color:${ratingClr(warRoomRating(p))}">Rtg ${warRoomRating(p)}</b> <span class="dim">${ownerOf(p.id)}</span></div></div>
    <div class="rt">${wk?`<div class="v" style="color:var(--blue)">${p.pr}</div><div class="rk">proj · val ${fmt(p.blend)}</div>`:`<div class="v">${fmt(p.blend)}</div><div class="rk">${gradePill(p.grade)} · M ${p.market!=null?fmt(p.market):'—'}</div>`}</div></div>`;
 });
 html+=`</div>`;
 return html;
}
function ownerOf(id){const r=S.rosters.find(r=>r.players.includes(id));return r?r.team:"";}

/* ---------- Stats & Standings ---------- */
let STS={sort:"place"};
function rStats(){
 let html=`<div class="eyebrow">League</div><h1 class="sectitle">Stats &amp; Standings</h1><div class="lead">Record, points, and roster value. Note where value rank and record diverge — that's where luck/lineups live.</div>`;
 const rows=[...S.rosters];
 const key=STS.sort;
 rows.sort((a,b)=> key==="place"?(b.rec.w-a.rec.w)||(b.rec.pf-a.rec.pf): key==="pf"?b.rec.pf-a.rec.pf: key==="pa"?a.rec.pa-b.rec.pa: key==="val"?b.total-a.total:0);
 html+=`<div class="tblwrap"><table><thead><tr><th>#</th><th>Team</th><th onclick="STS.sort='place';paint()">W-L</th><th onclick="STS.sort='pf';paint()">PF</th><th onclick="STS.sort='pa';paint()">PA</th><th onclick="STS.sort='val';paint()">Value</th><th>V#</th></tr></thead><tbody>`;
 rows.forEach((r,i)=>{const mine=r.rid===CFG.MYRID;
   html+=`<tr style="${mine?'box-shadow:0 0 0 1px var(--accent) inset':''}"><td class="num">${i+1}</td><td>${esc(r.team)} ${mine?'<span class="tag t-hold">YOU</span>':''}<div class="dim" style="font-size:11px">${esc(r.mgr)}</div></td><td class="num">${r.rec.w}-${r.rec.l}</td><td class="num">${fmt(r.rec.pf)}</td><td class="num">${fmt(r.rec.pa)}</td><td class="num val">${fmt(r.total)}</td><td class="num dim">${r.valrank}</td></tr>`;
 });
 html+=`</tbody></table></div>`;
 html+=`<div class="help"><b>Read:</b> You're #1 in roster value but #${me().place} in the standings — the most "unlucky/underperforming" profile in the league. Positive regression is coming if you optimize lineups and health improves.</div>`;
 return html;
}

/* ---------- Advice ---------- */
function rAdvice(){
 const m=me();const g=groupByPos(myPlayersSorted());
 const qbs=g.QB||[],rbs=g.RB||[],wrs=g.WR||[],tes=g.TE||[];
 const mine=myPlayersSorted();
 const sells=mine.filter(p=>buySell(p).label==="Sell");
 const holds=mine.filter(p=>CFG.untouchable.includes(norm(p.name))||buySell(p).label==="Core");
 const flips=mine.filter(p=>buySell(p).label==="Cut/Flip");
 const nm=p=>p?p.name:"—";
 const diff=Math.round((m.rec.pf-m.rec.pa)*10)/10;
 const lg=S.rosters.length;
 const startWRs=wrs.filter(p=>!isOut(p.inj)).length;
 const youngCore=mine.filter(p=>p.age&&p.age<=24&&p.blend>=4000);
 let html=`<div class="eyebrow">Scouting Report</div><h1 class="sectitle">Advice</h1><div class="lead">${CFG.posture}. A real breakdown of Pocket Aces — not just a to-do list. Tap any name for 3–5 trade packages.</div>`;

 // ---- Bottom line ----
 html+=card("var(--blue)","Bottom line",
  `You carry the <b>#1 roster value in the league</b> (of ${lg}) yet sit <b>${m.rec.w}-${m.rec.l}</b> at #${m.place}, with a ${diff>=0?"+":""}${diff} point differential. `+
  `That combination — most talent, middling record — is the single most important fact about your team. It's not a roster problem, it's a <b>conversion</b> problem: lineup optimization, health (Achane's ACL gutted your RB ceiling), and a brutal early schedule. `+
  `The dynasty mistake here would be to panic-sell your stars because the record disappoints. The right move is the opposite: <b>stay the course on the core, fix the margins</b>. You have ${myPicks().length} future picks and ${youngCore.length} young building blocks (${youngCore.slice(0,3).map(nm).join(", ")||"—"}) — you can push for a title AND stay young. That's the rare spot you're in.`);

 // ---- QB ----
 const qOld=qbs.filter(p=>p.age&&p.age>=32).length;
 html+=card("var(--QB)","Quarterback — "+posVerdict("QB"),
  `Your room: ${qbs.slice(0,4).map(p=>`${nm(p)} (${p.age||"?"})`).join(", ")||"thin"}. In Superflex two startable QBs is the price of entry, and ${qbs[0]?nm(qbs[0]):"your QB1"}/${qbs[1]?nm(qbs[1]):"QB2"} clear it for <b>now</b>. `+
  `The concern is <b>age</b>: ${qOld>=2?`two of your top arms are 32+, so this is a win-now QB room with a short shelf life`:`you're okay short-term`}. ${qbs.find(p=>p.age&&p.age<=26)?`${nm(qbs.find(p=>p.age&&p.age<=26))} is your youth hedge — hold him.`:`You have no young SF QB — that's the hole to watch.`} `+
  `<b>Move:</b> you don't need a QB to win this year, but a 23-and-under SF arm bought now (before a breakout) is the one proactive swing that future-proofs the roster. Don't overpay a rental.`);

 // ---- RB ----
 const rbStart=rbs.filter(p=>!isOut(p.inj)&&p.blend>=2500);
 html+=card("var(--RB)","Running back — "+posVerdict("RB"),
  `${rbs.find(p=>/achane/i.test(p.name))?`<b>Achane's ACL is the story</b> — your highest-ceiling back is out, and it's why your RB room grades where it does. `:``}`+
  `Current live weight: ${rbStart.slice(0,3).map(nm).join(", ")||"committee pieces"}. ${rbStart.length>=2?`You've got functional RB2 bodies`:`You're thin`}, but <b>no locked bellcow</b> — that's your clearest roster hole and the thing most likely to cost you a playoff game. `+
  `<b>Move:</b> this is your #1 target market. Package from your WR surplus (below) for a 23-and-under back with a defined role. You have the WR depth and picks to get a real one without touching Chase.`);

 // ---- WR ----
 html+=card("var(--WR)","Receiver — "+posVerdict("WR"),
  `This is your <b>engine</b> and your trade currency. Headlined by ${wrs.slice(0,3).map(nm).join(", ")}, with real startable depth (${startWRs} healthy). `+
  `In a league where you start 3 WR + flexes, depth matters — but you're <b>over-indexed</b> here relative to RB. `+
  `<b>Move:</b> this is where you shop from. You can send a WR4/WR5 (your ${wrs[3]?nm(wrs[3]):"depth"}/${wrs[4]?nm(wrs[4]):"depth"} tier) plus a pick to fix RB or add a young QB and barely feel it. Chase stays; everyone else has a number. Flip a WR before its value ages, not after.`);

 // ---- TE ----
 html+=card("var(--TE)","Tight end — "+posVerdict("TE"),
  `${tes[0]?`${nm(tes[0])} (${tes[0].age||"?"}) leads the room`:"Thin at TE"}. In this <b>TE-premium</b> format (1.5/rec) tight end scores more than people treat it — so a weekly every-down TE is worth more here than in a standard league. `+
  `${tes[0]&&tes[0].age>=31?`Your TE1 produces now but is on the back nine — win-now value, not a long-term piece.`:``} ${tes.find(p=>/kincaid/i.test(p.name))?`Kincaid is your boom/bust swing.`:``} `+
  `<b>Move:</b> if you're selling an aging TE, do it into a contender who needs the position; otherwise a younger ascending TE would quietly raise your weekly floor more than another WR would.`);

 // ---- plan ----
 html+=card("var(--purple)","Deadline plan",
  `1) <b>Don't teardown</b> — you're a contender by talent. 2) <b>Consolidate</b>: two good WRs → one great RB or a weekly TE/young QB; you win by upgrading starters, not hoarding depth. 3) <b>Spend a pick, not your youth</b> — a 2027 1st is fine ammo for a difference-maker; keep the 23-and-unders. 4) <b>Sell the aging vets below for picks/youth</b> while a win-now team pays the premium. 5) <b>Chase is the one untouchable.</b>`);

 html+=`<h3 style="margin:18px 0 6px;font-size:16px">Actionable — tap for trade packages</h3>`;
 html+=adviceGroup("💸 Sell-high / aging",sells,"var(--red)","Real value but aging (30+, 26+ for RB). Cash in before the cliff. Tap → what to ask for.","Ask for");
 html+=adviceGroup("♻️ Flip / churn",flips,"var(--yellow)","Low-value depth — package as sweeteners or churn for upside. Tap → flip ideas.","Flip ideas");
 html+=adviceGroup("🛡️ Cornerstones — keep",holds,"var(--green)","Build around these. Only move for a clear upgrade.","");
 return html;
}
function card(clr,title,body){return `<div class="card" style="margin-bottom:11px;border-left:4px solid ${clr}"><div class="big" style="font-size:16px">${title}</div><div class="reason" style="margin-top:5px">${body}</div></div>`;}
function posVerdict(pos){const g=teamGrades()[pos];return `<span style="color:${gradeColor(g.grade)}">${g.grade}</span>`;}
function tradeBtn(p,label){return `<button class="btn" style="font-size:12px;padding:7px 12px;border-color:var(--blue);color:var(--blue)" onclick="openPlayer('${p.id}')">💱 ${esc(label)} — 3-5 trade ideas</button>`;}
function adviceGroup(title,list,clr,sub,btn){
 if(!list.length)return"";
 let h=`<div class="pos-head" style="color:${clr}">${title}</div><div class="reason" style="margin:-4px 0 8px">${esc(sub)}</div><div class="plist">`;
 list.slice(0,10).forEach(p=>{h+=playerRow(p);if(btn)h+=`<div style="margin:-3px 0 4px;padding-left:2px">${tradeBtn(p,btn)}</div>`;});
 return h+"</div>";
}

/* ---------- AI Assistant ---------- */
const AIQ=[["Who should I start this week?","start"],["What's my biggest need?","need"],["Who should I sell high?","sell"],["Best trade target?","target"],["Grade my team","grade"],["Any sleepers on my bench?","sleeper"],["Should I trade for a RB?","rb"],["How do I win now?","winnow"]];
function rAI(){
 let html=`<div class="eyebrow">War Room AI</div><h1 class="sectitle">AI Assistant</h1><div class="lead">Dynasty-aware answers built off your live roster, the market, and your ${CFG.posture} posture.</div>`;
 html+=`<div class="chiprow">${AIQ.map(q=>`<span class="aichip" onclick="aiAsk('${q[1]}')">${esc(q[0])}</span>`).join("")}</div>`;
 html+=`<div class="row" style="margin-top:12px"><input id="aiin" type="text" placeholder="Ask about start/sit, trades, needs…" onkeydown="if(event.key==='Enter')aiAskText(this.value)"></div>`;
 html+=`<div id="aiout"></div>`;
 return html;
}
function aiAsk(k){$("#aiout").innerHTML=aiAnswer(k);}
function aiAskText(t){const k=routeAI(t);$("#aiout").innerHTML=aiAnswer(k,t);}
function routeAI(t){t=(t||"").toLowerCase();if(/start|sit|lineup/.test(t))return"start";if(/need|weak/.test(t))return"need";if(/sell|aging|high/.test(t))return"sell";if(/target|buy|acquire/.test(t))return"target";if(/grade|rate/.test(t))return"grade";if(/sleeper|bench|stash/.test(t))return"sleeper";if(/\brb\b|running/.test(t))return"rb";if(/win.?now|contend|title/.test(t))return"winnow";return"need";}
function aiAnswer(k,raw){
 const box=(title,body)=>`<div class="aians"><h4>${esc(title)}</h4>${body}</div>`;
 if(k==="start"){const m=me();const pls=m.players.map(P).map(p=>({...p,pr:proj(p.id,p.pos)})).filter(p=>!isOut(p.inj));
   const flex=pls.filter(p=>["RB","WR","TE"].includes(p.pos)).sort((a,b)=>(b.pr||b.blend/800)-(a.pr||a.blend/800)).slice(0,6);
   return box("Start calls (full optimizer in Sit/Start)",`Lock your studs. The bubble this week:<ul>${flex.map(p=>`<li><b>${esc(p.name)}</b> (${p.pos}) — proj ${p.pr!=null?p.pr:"~"}${p.inj?` <span class="warn">[${p.inj}]</span>`:""}</li>`).join("")}</ul>Gate anyone marked Out/IR. Tap <b>Sit/Start</b> for the full lineup + reasons.`);
 }
 if(k==="need"){const n=needsList();return box("Biggest needs",`<ul>${n.slice(0,3).map(x=>`<li><b>${x.pos}</b> — ${x.label}. ${esc(x.why.split(".")[0])}.</li>`).join("")}</ul>Trade from WR strength to fix the top one.`);}
 if(k==="sell"){const s=myPlayersSorted().filter(p=>buySell(p).label==="Sell");return box("Sell-high candidates",s.length?`<ul>${s.map(p=>`<li><b>${esc(p.name)}</b> (${p.pos}, age ${p.age}) — ${fmt(p.blend)}. ${esc(p.note||"Aging asset; cash in while value's high.")}</li>`).join("")}</ul>`:"Nothing screams sell — your core is young enough. Flip depth, not studs.");}
 if(k==="target"){const t=buyTargets();return box("Buy targets",`Young pieces that fix a need:<ul>${t.slice(0,5).map(x=>`<li><b>${esc(x.p.name)}</b> (${x.p.pos}, age ${x.p.age}) on ${esc(x.owner)} — ${fmt(x.p.blend)}</li>`).join("")}</ul>Use WR depth + a 2027 pick as the ammo.`);}
 if(k==="grade"){const g=teamGrades();return box("Team grade",`Overall <b style="color:${gradeColor(overallGrade())}">${overallGrade()}</b> (#1 value).<ul>${["QB","RB","WR","TE"].map(p=>`<li>${p}: <b style="color:${gradeColor(g[p].grade)}">${g[p].grade}</b> — ${esc(gradeReason(p,g[p]).split(".")[0])}.</li>`).join("")}</ul>`);}
 if(k==="sleeper"){const bench=myPlayersSorted().filter(p=>!me().starters.includes(p.id));const ys=bench.filter(p=>p.age&&p.age<=23&&p.blend>=2000).slice(0,5);return box("Bench sleepers",ys.length?`<ul>${ys.map(p=>`<li><b>${esc(p.name)}</b> (${p.pos}, age ${p.age}) — ${fmt(p.blend)}, ${p.tier}. ${esc(p.note||"Young upside worth holding.")}</li>`).join("")}</ul>`:"Your bench skews known quantities — no hidden gems, but solid depth.");}
 if(k==="rb"){const n=needsList().find(x=>x.pos==="RB");return box("RB strategy",`${esc(n.why)}<br><br>Realistic play: package a WR4/5 (you're loaded) + a mid pick for a 23-and-under back with a path to volume. Don't overpay 2027 1sts for a rental.`);}
 if(k==="winnow"){return box("Win-now blueprint",`You're built to contend now AND later. To spike this year:<ul><li>Start your highest-ceiling flex each week — you're the underdog by record, not talent.</li><li>Consolidate 2 good WRs into 1 great RB or a weekly-starter TE to raise your floor.</li><li>Stream the Goff/Dak matchup edge at QB.</li><li>Hold Chase and your picks; everything else is on the table.</li></ul>`);}
 return box("Ask me","Try one of the chips above, or ask about start/sit, trades, needs, or sleepers.");
}

/* ===================== MEGACLAUDE (conversational trade brain) ===================== */
let MEGA=[], MEGAIDX=null;
function megaIndex(){if(MEGAIDX)return MEGAIDX;MEGAIDX={};
 S.rosters.forEach(r=>r.players.forEach(id=>{const p=P(id);if(p&&p.name)MEGAIDX[norm(p.name)]={id,owner:r.team,rid:r.rid,mine:r.rid===CFG.MYRID};}));
 for(const id in S.players){const pl=S.players[id];if(!pl.team||pl.team==='FA')continue;if(!['QB','RB','WR','TE'].includes(pl.position))continue;const nn=norm(pl.full_name||((pl.first_name||'')+' '+(pl.last_name||'')).trim());if(nn&&!MEGAIDX[nn]){const p=P(id);if(p.blend>=400)MEGAIDX[nn]={id,owner:'FA',rid:null,mine:false};}}
 // unique last-name aliases so "Judkins", "Kittle" resolve
 const last={};Object.keys(MEGAIDX).forEach(nm=>{const ln=nm.split(' ').slice(-1)[0];(last[ln]=last[ln]||[]).push(nm);});
 Object.keys(last).forEach(ln=>{if(last[ln].length===1&&ln.length>=4&&!MEGAIDX[ln])MEGAIDX[ln]={...MEGAIDX[last[ln][0]]};});
 return MEGAIDX;}
function megaFind(text){const idx=megaIndex();let s=' '+norm(text)+' ';const hits=[];const seen={};
 Object.keys(idx).sort((a,b)=>b.length-a.length).forEach(nm=>{if(nm.length<5)return;if(s.includes(nm)){const id=idx[nm].id;if(!seen[id]){seen[id]=1;hits.push({...idx[nm],name:P(id).name});}s=s.split(nm).join('   ');}});
 return hits;}
function megaAvgAge(arr){const a=arr.map(h=>P(h.id).age).filter(Boolean);return a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length*10)/10:null;}
function megaAssetLine(arr){return arr.map(h=>{const p=P(h.id);const f=S.statsLoaded?recentForm(p):null;return `${esc(p.name)} <span class="dim">(${p.pos}${p.age?' '+p.age:''}, ${fmt(p.blend)}${f&&f.l3!=null?', L3 '+f.l3:''})</span>`;}).join(' + ');}
function megaGradeTrade(give,get){
 const gv=give.reduce((s,h)=>s+P(h.id).blend,0), tv=get.reduce((s,h)=>s+P(h.id).blend,0);
 const diff=tv-gv, ratio=diff/Math.max(gv,tv,1);
 let verdict,clr,grade;
 if(ratio>=0.15){verdict='SMASH ACCEPT';clr='var(--green)';grade='A';}
 else if(ratio>=0.05){verdict='ACCEPT — you win';clr='var(--green)';grade='B+';}
 else if(ratio>=-0.05){verdict='FAIR — basically even';clr='var(--yellow)';grade='B-';}
 else if(ratio>=-0.15){verdict='DECLINE — they win';clr='var(--red)';grade='D+';}
 else{verdict='SMASH DECLINE';clr='var(--red)';grade='F';}
 const needs=needsList().filter(n=>n.label!=='Strength').map(n=>n.pos);
 const fixPos=get.map(h=>P(h.id).pos).filter(p=>needs.includes(p));
 const gpts=give.reduce((s,h)=>s+chartPts(P(h.id)),0), tpts=get.reduce((s,h)=>s+chartPts(P(h.id)),0);
 const untouch=give.map(h=>P(h.id)).find(p=>CFG.untouchable.includes(norm(p.name)));
 let b=`<b>You give:</b> ${megaAssetLine(give)}<br><b>You get:</b> ${megaAssetLine(get)}<br><br>`;
 b+=`<b style="color:${clr}">${verdict}</b> · net ${diff>=0?'+':''}${fmt(diff)} · <b>Grade ${grade}</b> <span class="dim">(from your side)</span><br><span class="dim">ROS chart: give ${gpts} / get ${tpts} pts.</span><br><br>`;
 if(untouch){b+=`🚫 <b>Hold up</b> — ${esc(untouch.name)} is untouchable. Don't move him regardless of value.<br><br>`;}
 b+= fixPos.length?`✅ Fixes a need (<b>${fixPos.join('/')}</b>) — the best kind of trade. `:`Heads up: nothing here fixes your top need${needs.length?' ('+needs.join('/')+')':''}. `;
 const ga=megaAvgAge(give), ta=megaAvgAge(get);
 if(ga&&ta){if(ta<ga-1.5)b+=`You get younger (${ta} vs ${ga} avg age). `;else if(ta>ga+1.5)b+=`You get older (${ta} vs ${ga}) — only worth it if it's a real win-now bump. `;}
 b+= '<br><br>'+(ratio>=0.05?`<b>My call: send it.</b> 🦈`:ratio>=-0.05?`<b>My call: coin-flip on value — let fit decide.</b> 🦈`:`<b>My call: pass</b> unless it plugs a real hole. 🦈`);
 return b;}
function megaOffer(targets){targets=targets.filter(t=>!t.mine);if(!targets.length)return `Name who you're trying to get and I'll build the package. 🦈`;
 return targets.slice(0,2).map(tg=>{const p=P(tg.id);const f=S.statsLoaded?recentForm(p):null;
  let b=`<b>Targeting ${esc(p.name)}</b> <span class="dim">(${p.pos}${p.age?' '+p.age:''}, ${fmt(p.blend)}${f&&f.l3!=null?', L3 '+f.l3:''})</span>${tg.owner&&tg.owner!=='FA'?' on '+esc(tg.owner):''}.<br>`;
  if(tg.owner==='FA'){b+=`He's a <b>free agent</b> — just grab him off waivers/FAAB, no trade needed. 🦈`;return b;}
  const ideas=buyIdeas(p).slice(0,3);
  if(!ideas.length)b+=`Tough to match cleanly — you're looking at a 1st + a young piece. 🦈`;
  else{b+=`Fair offers from your side:<ul>${ideas.map(d=>`<li>${d.items.map(i=>esc(i.label)).join(' + ')} <span class="dim">(${fmt(d.total)})</span></li>`).join('')}</ul>`;const o=S.rosters.find(r=>r.team===tg.owner);if(o&&teamMode(o)==='seller')b+=`${esc((tg.owner||'').split(' ')[0])} is <b>selling</b> — lead with youth + picks. 🦈`;else b+=`🦈`;}
  return b;}).join('<hr class="megahr">');}
function megaSell(mine){if(!mine.length)return `Which of your guys are you thinking of moving? 🦈`;
 return mine.slice(0,2).map(h=>{const p=P(h.id);const o=outlook(p);const bs=(typeof buySell==='function')?buySell(p):{label:''};const ideas=(typeof sellIdeas==='function')?sellIdeas(p).slice(0,3):[];
  let b=`<b>${esc(p.name)}</b> <span class="dim">(${p.pos}${p.age?' '+p.age:''}, ${fmt(p.blend)})</span> — <span style="color:${o.clr}">${o.arrow} ${esc(o.phase)}</span>. My read: <b>${esc(bs.label||'')}</b>.<br>`;
  if(ideas.length)b+=`If you sell, ask for one of these:<ul>${ideas.map(d=>`<li>from ${esc(d.from)}: ${d.items.map(i=>esc(i.label)).join(' + ')} <span class="dim">(${fmt(d.total)})</span></li>`).join('')}</ul>`;
  else b+=`Hard to find a clean comp right now — ask for a young piece + a pick. `;
  return b+'🦈';}).join('<hr class="megahr">');}
function megaPlayer(found){return found.slice(0,3).map(h=>{const p=P(h.id);const o=outlook(p);const c=chartOf(p);const f=S.statsLoaded?recentForm(p):null;const owner=h.owner;
  let b=`<b>${esc(p.name)}</b> — ${p.pos}${p.age?' '+p.age:''}, ${esc(p.tm)}. <b>${fmt(p.blend)}</b> value <span class="dim">(M ${p.market!=null?fmt(p.market):'—'} / S ${fmt(p.shark)})</span>${c?` · ROS chart ${c.v}${c.tag===1?' <span style="color:var(--green)">BUY</span>':c.tag===2?' <span style="color:var(--red)">SELL</span>':''}`:''}.<br>`;
  b+=`<span style="color:${o.clr}">${o.arrow} ${esc(o.phase)}</span> · ${esc(o.win)}.${f&&f.l3!=null?` L3 ${f.l3} ppg.`:''}<br>`;
  if(h.mine){const bs=(typeof buySell==='function')?buySell(p):{label:''};b+=`He's <b>yours</b>. My take: <b>${esc(bs.label||'hold')}</b>.`;}
  else if(owner&&owner!=='FA'){const o2=S.rosters.find(r=>r.team===owner);b+=`On <b>${esc(owner)}</b>. ${o2&&teamMode(o2)==='seller'?'They\'re selling — gettable.':'Would cost real value.'}`;}
  else b+=`<b>Free agent</b> — addable off waivers.`;
  return b+' 🦈';}).join('<hr class="megahr">');}
function megaGreeting(){const m=me();return `Yo Nick 🦈 Locked into your <b>${esc(m.team)}</b> squad (${m.rec.w}-${m.rec.l}, #${m.place}, #${m.valrank||'?'} value). Throw me a trade — an offer to grade, a guy you want, or who to chase — and I'll give you the numbers and a straight verdict.`;}
function megaReply(text){
 const t=text.toLowerCase().trim();
 if(/^(hi|hey|yo|sup|hello|what'?s up|good morning|gm)\b/.test(t)&&t.length<20)return megaGreeting();
 if(/thank|thx|appreciate/.test(t)&&t.length<25)return `Anytime. Go win the week. 🦈`;
 // trade eval: "A for B", "A vs B", "A -> B"
 const parts=text.split(/\s+for\s+|→|->|\s+vs\.?\s+/i);
 if(parts.length===2){const g=megaFind(parts[0]),h=megaFind(parts[1]);
   if(g.length&&h.length)return megaGradeTrade(g,h);
   if(!g.length&&h.length&&/give|offer|package|get|trade|acquire|land|target/.test(t))return megaOffer(h);
 }
 const found=megaFind(text);
 if(/what.*(give|offer|package|send)|how.*(get|acquire|land)|offer for|package for|trade for|what.*cost/.test(t)&&found.length)return megaOffer(found);
 if(/(sell|trade away|move on|get rid|should i (trade|move|sell|keep)|drop)/.test(t)&&found.some(x=>x.mine))return megaSell(found.filter(x=>x.mine));
 if(found.length)return megaPlayer(found);
 if(/target|who.*(buy|get|acquire|trade for|should i)|buy.?low/.test(t))return aiAnswer('target');
 if(/start|sit|lineup/.test(t))return aiAnswer('start');
 if(/need|weak|hole/.test(t))return aiAnswer('need');
 if(/win.?now|contend|title|championship|blueprint|strategy/.test(t))return aiAnswer('winnow');
 if(/grade|how good|rate my team|team look/.test(t))return aiAnswer('grade');
 if(/sleeper|stash|bench/.test(t))return aiAnswer('sleeper');
 if(/sell|aging|sell.?high/.test(t))return aiAnswer('sell');
 return `I can grade an offer (<i>"Tee Higgins for Jeanty"</i>), build a package (<i>"what do I give for Judkins"</i>), size up a guy (<i>"is Garrett Wilson a buy"</i>), or find targets (<i>"who should I target"</i>). What's the move? 🦈`;
}
function megaBubble(m){const u=m.role==='user';return `<div class="megarow ${u?'u':'m'}"><div class="megamsg ${u?'mu':'mm'}">${u?esc(m.html):m.html}</div></div>`;}
function megaMd(t){let s=esc(t);
 s=s.replace(/\*\*([^*]+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+?)`/g,'<code>$1</code>').replace(/^[\-\*]\s+(.+)$/gm,'• $1').replace(/\n/g,'<br>');return s;}
function megaContext(){try{const m=me();
 const mineList=m.players.map(P).sort((a,b)=>b.blend-a.blend).map(p=>{const c=chartOf(p);const f=S.statsLoaded?recentForm(p):null;let rtg='';try{rtg=' R'+warRoomRating(p);}catch(e){}return `${p.name} ${p.pos}${p.age||'?'} v${p.blend}${rtg}${c?' c'+c.v+(c.tag===1?'(BUY)':c.tag===2?'(SELL)':''):''}${f&&f.l3!=null?' L3:'+f.l3:''}${isOut(p.inj)?' [OUT]':''}`;}).join('; ');
 const others=[];S.rosters.forEach(r=>{if(r.rid===CFG.MYRID)return;r.players.map(P).forEach(p=>{if(p.blend>=2500)others.push(`${p.name} ${p.pos}${p.age||'?'} v${p.blend} @${r.team}`);});});others.sort();
 const needs=needsList().map(n=>n.pos+':'+n.label).join(', ');
 const picks=myPicks().map(pk=>pk.season+' '+(ORD[pk.round]||pk.round)).join(', ');
 const sellers=S.rosters.filter(r=>r.rid!==CFG.MYRID&&teamMode(r)==='seller').map(r=>r.team+'('+r.rec.w+'-'+r.rec.l+')').join(', ');
 const buyers=S.rosters.filter(r=>r.rid!==CFG.MYRID&&teamMode(r)==='buyer').map(r=>r.team).join(', ');
 let champLine='',partLine='';
 try{const cw=champWindow();champLine=`\nCHAMPIONSHIP WINDOW: ${cw.phase} — core avg age ${cw.avgAge}, ${cw.youngPct}% young / ${cw.oldPct}% aging, value rank #${cw.myRank}/${cw.teams}.`;}catch(e){}
 try{const parts=bestPartners();if(parts.length)partLine=`\nBEST TRADE PARTNERS: ${parts.map(p=>p.team+' (fit '+p.fit+(p.reasons[0]?'; '+p.reasons[0]:'')+')').join('; ')}.`;}catch(e){}
 return `MY TEAM: ${m.team} ${m.rec.w}-${m.rec.l}, #${m.place} standings, #${m.valrank||'?'} value, posture ${CFG.posture}. Week ${S.week} ${S.season}.\nMY ROSTER (name pos-age value Rtg chart L3): ${mineList}.\nMY PICKS: ${picks}.\nMY NEEDS: ${needs}.${champLine}${partLine}\nSELLERS: ${sellers}.\nBUYERS: ${buyers}.\nOTHER ROSTERED PLAYERS v>=2500 (name pos-age value @owner): ${others.join('; ')}.\nNOTES: value = market-led dynasty blend (0.8 FantasyCalc + 0.2 Shark). Rtg = War Room Rating 0-99 (value percentile + recent form vs expectation + age trajectory + health). chart = rest-of-season win-now points (1-200, a separate lens that lowballs young players). Championship Window, best-partners, buy-low/sell-high all come from the app's own models. Untouchable varies by league (see posture). Not-listed-on-chart = ~1.`;
 }catch(e){return 'context build error: '+e.message;}}
function megaHistoryForAPI(){return MEGA.filter(m=>!m.pending&&!m.greeting&&m.text).slice(-10).map(m=>({role:m.role==='user'?'user':'assistant',content:String(m.text).slice(0,4000)}));}
function megaNoKeyMsg(){return `⚡ <b>Real Claude isn't connected yet.</b> To upgrade MegaClaude from the built-in engine to the actual Claude:<br>1. Go to your <b>Vercel dashboard</b> → project <b>pocket-aces-war-room</b> → <b>Settings → Environment Variables</b>.<br>2. Add <b>ANTHROPIC_API_KEY</b> = your key from <b>console.anthropic.com</b> (scope: Production).<br>3. Message me <b>"key's in"</b> and I'll redeploy — then this chat is the real Claude, with your whole team as context. 🦈<br><span class="dim">Meanwhile, the built-in brain's got you:</span>`;}
function scrollMega(){setTimeout(()=>{const l=document.getElementById('megalog');if(l)l.scrollTop=l.scrollHeight+800;const i=document.getElementById('megain');if(i)i.focus();},30);}
async function megaSend(text){text=(text||'').trim();if(!text)return;
 MEGA.push({role:'user',html:text,text:text});
 MEGA.push({role:'mega',html:'<span class="dim">MegaClaude is thinking… 🦈</span>',pending:true});
 if(CUR==='mega')paint();scrollMega();
 let out=null,raw=null;
 try{const r=await fetch('/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:megaHistoryForAPI(),context:megaContext()})});
   const d=await r.json();
   if(d&&d.reply){out=megaMd(d.reply);raw=d.reply;}
   else if(d&&d.error==='no_key'){let loc='';try{loc=megaReply(text);}catch(e){}out=megaNoKeyMsg()+'<hr class="megahr">'+loc;}
   else if(d&&d.error){let loc='';try{loc=megaReply(text);}catch(e){}out=`<span class="dim">⚠️ Claude API hiccup (${esc(String(d.error)).slice(0,120)}) — using the built-in engine:</span><hr class="megahr">`+loc;}
 }catch(e){}
 if(out==null){try{out=megaReply(text);}catch(e){out=`Hit a snag 🦈 — try "grade Tee for Jeanty" or "what do I give for Judkins".`;}}
 raw=raw||out.replace(/<[^>]+>/g,' ');
 for(let i=MEGA.length-1;i>=0;i--){if(MEGA[i].pending){MEGA[i]={role:'mega',html:out,text:raw};break;}}
 if(CUR==='mega')paint();scrollMega();}
window.megaSend=megaSend;
function rMega(){
 if(!MEGA.length)MEGA.push({role:'mega',html:megaGreeting(),greeting:true});
 let html=`<div class="eyebrow">Your Trade Brain</div><h1 class="sectitle">🦈 MegaClaude</h1><div class="lead">Ask me anything about your squad — grade an offer, build a package, size up a player, find targets. I'm wired to the <b>real Claude</b> with your whole team as context (live roster, market-led values, ROS chart, ages &amp; production). <span class="dim">If the API key isn't set yet, I fall back to the built-in engine and tell you how to connect it.</span></div>`;
 html+=`<div id="megalog" class="megalog">${MEGA.map(megaBubble).join('')}</div>`;
 const chips=['Grade Tee Higgins for Ashton Jeanty','What do I give for Quinshon Judkins','Is Garrett Wilson a buy','Who should I target','Should I sell George Kittle','My biggest needs'];
 html+=`<div class="chiprow" style="margin:10px 0 6px">${chips.map(c=>`<span class="aichip" onclick="megaSend('${esc(c).replace(/'/g,"\\'")}')">${esc(c)}</span>`).join('')}</div>`;
 html+=`<div class="row" style="gap:6px"><input id="megain" type="text" placeholder="Ask MegaClaude…" onkeydown="if(event.key==='Enter'&&this.value.trim()){megaSend(this.value);this.value='';}" style="flex:1"><button class="btn" style="border-color:var(--blue);color:var(--blue)" onclick="var i=document.getElementById('megain');if(i.value.trim()){megaSend(i.value);i.value='';}">Send</button></div>`;
 return html;
}

/* ===================== STATS ENGINE: game logs + DvP (real data) ===================== */
function dnPts(stats){if(!stats)return 0;let p=0;const sc=S.scoring||{};for(const k in sc){if(stats[k])p+=stats[k]*sc[k];}return Math.round(p*10)/10;}
const ESPN_TEAM={WSH:'WAS',JAC:'JAX',LA:'LAR'};const espnTm=a=>ESPN_TEAM[a]||a;
async function loadSchedule(){if(S.sched)return;S.sched={};S.gameState={};
 for(let w=1;w<=(+S.week||18);w++){try{const d=await fetch(`https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?seasontype=2&week=${w}&dates=${S.season}`).then(r=>r.json());
   if(!d||!d.events)continue;S.sched[w]=S.sched[w]||{};
   d.events.forEach(ev=>{const c=(ev.competitions||[])[0];if(!c)return;const comp=c.competitors||[];if(comp.length!==2)return;const a=espnTm(comp[0].team&&comp[0].team.abbreviation),b=espnTm(comp[1].team&&comp[1].team.abbreviation);if(!a||!b)return;
     S.sched[w][a]={opp:b,home:comp[0].homeAway==='home'};S.sched[w][b]={opp:a,home:comp[1].homeAway==='home'};
     if(w===(+S.week)){const st=(ev.status&&ev.status.type)||{};[a,b].forEach(t=>{S.gameState[t]={state:st.state||'pre',detail:st.shortDetail||'',date:ev.date};});}});
 }catch(e){}}
 if(!Object.keys(S.sched).length)S.sched=null;}
/* a player's NFL game has kicked off (in progress) or finished — can't be changed in the lineup */
function gameLocked(p){const g=S.gameState&&S.gameState[p&&p.tm];return !!(g&&(g.state==='in'||g.state==='post'));}
function gameLockLabel(p){const g=S.gameState&&S.gameState[p&&p.tm];if(!g)return'';return g.state==='post'?'FINAL':g.state==='in'?'LIVE':'';}
/* ---- live weather layer (wind/precip move passing games) ---- */
const STADIUM={ARI:[33.5277,-112.2626,1],ATL:[33.7554,-84.4008,1],BAL:[39.2780,-76.6227,0],BUF:[42.7738,-78.7870,0],CAR:[35.2258,-80.8528,0],CHI:[41.8623,-87.6167,0],CIN:[39.0954,-84.5160,0],CLE:[41.5061,-81.6995,0],DAL:[32.7473,-97.0945,1],DEN:[39.7439,-105.0201,0],DET:[42.3400,-83.0456,1],GB:[44.5013,-88.0622,0],HOU:[29.6847,-95.4107,1],IND:[39.7601,-86.1639,1],JAX:[30.3239,-81.6373,0],KC:[39.0489,-94.4839,0],LAC:[33.9535,-118.3392,1],LAR:[33.9535,-118.3392,1],LV:[36.0909,-115.1833,1],MIA:[25.9580,-80.2389,0],MIN:[44.9735,-93.2575,1],NE:[42.0909,-71.2643,0],NO:[29.9511,-90.0812,1],NYG:[40.8135,-74.0745,0],NYJ:[40.8135,-74.0745,0],PHI:[39.9008,-75.1675,0],PIT:[40.4468,-80.0158,0],SEA:[47.5952,-122.3316,0],SF:[37.4030,-121.9697,0],TB:[27.9759,-82.5033,0],TEN:[36.1665,-86.7713,0],WAS:[38.9076,-76.8645,0]};
async function loadWeather(){if(S.weather)return;S.weather={};const sch=S.sched&&S.sched[+S.week];if(!sch)return;
 for(const t of Object.keys(sch)){const st=STADIUM[t];if(!st)continue;if(st[2]){S.weather[t]={dome:true};continue;}
   const gs=S.gameState&&S.gameState[t];const d=gs&&gs.date?new Date(gs.date):null;const day=d?d.toISOString().slice(0,10):null;
   try{const q=`https://api.open-meteo.com/v1/forecast?latitude=${st[0]}&longitude=${st[1]}&hourly=temperature_2m,precipitation_probability,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph${day?`&start_date=${day}&end_date=${day}`:'&forecast_days=1'}`;
     const w=await fetch(q).then(r=>r.json());if(!w||!w.hourly)continue;const hrs=w.hourly.time||[];let i=0;
     if(d){let best=1e15;hrs.forEach((ts,k)=>{const diff=Math.abs(new Date(ts)-d);if(diff<best){best=diff;i=k;}});}else{i=Math.min(18,hrs.length-1);}
     S.weather[t]={dome:false,temp:Math.round(w.hourly.temperature_2m[i]),wind:Math.round(w.hourly.wind_speed_10m[i]),precip:w.hourly.precipitation_probability?w.hourly.precipitation_probability[i]:0};
   }catch(e){}}}
function wxOf(p){return (S.weather&&p&&S.weather[p.tm])||null;}
/* severity 0 none,1 minor,2 significant — pass game hit by wind; precip adds a touch */
function wxSeverity(w){if(!w||w.dome)return 0;let s=0;if(w.wind>=20)s=2;else if(w.wind>=15)s=1;if((w.precip||0)>=60&&s<2)s++;return s;}
function wxNote(p){const w=wxOf(p);if(!w)return'';if(w.dome)return '<span class="dim">🏟 dome</span>';const sev=wxSeverity(w);const clr=sev>=2?'var(--red)':sev===1?'var(--yellow)':'var(--dim)';let ic=sev>=1?'💨':'';if((w.precip||0)>=60)ic+='🌧';return `<span style="color:${clr}">${ic||'☀'} ${w.wind}mph${(w.precip||0)>=50?' · '+w.precip+'% rain':''}${w.temp<=25?' · '+w.temp+'°':''}</span>`;}
async function loadStatsAll(){if(S.statsLoaded)return;await loadSchedule();await loadWeather();S.statsByWeek=S.statsByWeek||{};for(let w=1;w<=S.week;w++){if(!S.statsByWeek[w]){try{S.statsByWeek[w]=await gj(`${B}/stats/nfl/regular/${S.season}/${w}`);}catch(e){S.statsByWeek[w]={};}}}computeDvP();S.statsLoaded=true;}
function computeDvP(){const acc={},defGames={};
 for(let w=1;w<=S.week;w++){const st=S.statsByWeek[w],sch=S.sched&&S.sched[w];if(!st||!sch)continue;
   Object.keys(sch).forEach(t=>defGames[t]=(defGames[t]||0)+1);
   for(const id in st){const pl=S.players[id];if(!pl||!pl.team)continue;const pos=pl.position;if(!["QB","RB","WR","TE"].includes(pos))continue;const sc=sch[pl.team];if(!sc)continue;const def=sc.opp;const pts=dnPts(st[id]);if(pts<=0)continue;acc[def]=acc[def]||{};acc[def][pos]=(acc[def][pos]||0)+pts;}}
 const pg={};Object.keys(acc).forEach(def=>{pg[def]={};["QB","RB","WR","TE"].forEach(pos=>{pg[def][pos]=defGames[def]?Math.round((acc[def][pos]||0)/defGames[def]*10)/10:0;});});
 const ranks={};["QB","RB","WR","TE"].forEach(pos=>{const arr=Object.keys(pg).map(def=>({def,v:pg[def][pos]})).sort((a,b)=>b.v-a.v);arr.forEach((x,i)=>{ranks[x.def]=ranks[x.def]||{};ranks[x.def][pos]=i+1;});});
 S.dvp={pg,ranks,n:Object.keys(pg).length};}
function playerMatchup(p){const w=S.week;const sch=S.sched&&S.sched[w];if(!sch||!p.tm||!sch[p.tm])return {bye:true};const sc=sch[p.tm];const rank=S.dvp&&S.dvp.ranks[sc.opp]?S.dvp.ranks[sc.opp][p.pos]:null;const pg=S.dvp&&S.dvp.pg[sc.opp]?S.dvp.pg[sc.opp][p.pos]:null;return {opp:sc.opp,home:sc.home,rank,pg,n:(S.dvp?S.dvp.n:32)};}
function onByeWk(p){if(!S.statsLoaded||!S.sched)return false;const mu=playerMatchup(p);return !!(mu&&mu.bye);}
function matchupQual(rank,n){if(rank==null)return {word:"—",clr:"var(--muted)"};const pct=rank/n;return pct<=0.25?{word:"Smash spot",clr:"var(--green)"}:pct<=0.45?{word:"Plus matchup",clr:"var(--green)"}:pct<=0.6?{word:"Neutral",clr:"var(--yellow)"}:pct<=0.78?{word:"Tough",clr:"var(--red)"}:{word:"Avoid",clr:"var(--red)"};}
function gameLog(p){const log=[];for(let w=1;w<=S.week;w++){const st=S.statsByWeek&&S.statsByWeek[w];const s=st?st[p.id]:null;const sch=S.sched&&S.sched[w]&&S.sched[w][p.tm];log.push({w,pts:s?dnPts(s):null,opp:sch?sch.opp:null,home:sch?sch.home:null});}return log;}
function recentForm(p){const log=gameLog(p).filter(x=>x.pts!=null);const vals=log.map(x=>x.pts);if(!vals.length)return null;
 const avg=Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*10)/10;const last3=vals.slice(-3);const l3=Math.round(last3.reduce((a,b)=>a+b,0)/last3.length*10)/10;
 const hi=Math.max(...vals),lo=Math.min(...vals);const boomT=ptsBoom(p.pos),bustT=ptsBust(p.pos);
 const boom=vals.filter(v=>v>=boomT).length,bust=vals.filter(v=>v<=bustT).length;
 return {avg,l3,hi,lo,boom,bust,games:vals.length,log};}

/* ---- snap share (weekly Footballguys snapshot) ---- */
let SNAPIDX=null;
function snapIndex(){if(SNAPIDX)return SNAPIDX;SNAPIDX={};const arr=(window.SNAPS&&window.SNAPS.players)||[];arr.forEach(p=>{const k=norm(p.n);(SNAPIDX[k]=SNAPIDX[k]||[]).push(p);});return SNAPIDX;}
function snapOf(pl){const idx=snapIndex();const cands=idx[norm(pl.name)];if(!cands)return null;
 const rec=cands.length===1?cands[0]:(cands.find(c=>c.tm===pl.tm)||cands.find(c=>c.pos===pl.pos)||cands[0]);
 if(!rec)return null;const p=rec.p;const nn=p.filter(x=>x!=null&&x>0);if(!nn.length)return null;
 const played=p.filter(x=>x!=null);const last3=played.slice(-3);const recent=last3.length?Math.round(last3.reduce((a,b)=>a+b,0)/last3.length):null;
 const prior=played.slice(0,-3);const pr=prior.length?prior.reduce((a,b)=>a+b,0)/prior.length:null;
 const trend=pr!=null&&recent!=null?(recent>pr+8?'rising':recent<pr-8?'falling':'steady'):'steady';
 const role=recent>=75?'Every-down':recent>=55?'Lead role':recent>=35?'Rotational':'Limited';
 return {pcts:p,recent,trend,role,season:Math.round(nn.reduce((a,b)=>a+b,0)/nn.length)};}
function snapsDate(){return (window.SNAPS&&window.SNAPS.gen)||null;}
function snapBlock(p){const s=snapOf(p);if(!s)return '';const tclr=s.trend==='rising'?'var(--green)':s.trend==='falling'?'var(--red)':'var(--muted)';
 const spark=s.pcts.map(v=>v==null?'·':v>=70?'▇':v>=45?'▅':v>=20?'▃':'▁').join('');
 return `<div class="card" style="margin-bottom:8px"><div class="row" style="justify-content:space-between"><div class="big" style="font-size:14px">Snap share: <span style="color:${s.recent>=55?'var(--green)':s.recent>=35?'var(--yellow)':'var(--muted)'}">${s.recent}%</span> <span class="dim" style="font-weight:400;font-size:12px">recent · ${esc(s.role)}</span></div><span class="tag" style="color:${tclr};border:1px solid ${tclr}">${s.trend}${s.trend==='rising'?' ↗':s.trend==='falling'?' ↘':''}</span></div><div class="meta" style="margin-top:4px"><span style="letter-spacing:2px;color:var(--blue)">${spark}</span> <span class="dim">wk1→now · season ${s.season}%</span></div></div>`;}
function snapTag(p){const s=snapOf(p);if(!s)return '';const tclr=s.trend==='rising'?'var(--green)':s.trend==='falling'?'var(--red)':'var(--dim)';return `<span style="color:${tclr}">${s.recent}% snaps${s.trend==='rising'?' ↗':s.trend==='falling'?' ↘':''}</span>`;}

/* ===================== TRADE IDEA ENGINE + player modal ===================== */
function assetItem(p){return {id:p.id,label:p.name,v:p.blend,pos:p.pos};}
function pickItem(season,round,orig){return {id:orig!=null?`PK|${season}|${round}|${orig}`:null,label:`${season} ${ORD[round]}`,v:pickBlend(season,round),pos:"PICK"};}
function combos(pool,lo,hi,maxItems){maxItems=maxItems||3;pool=pool.filter(x=>x.v<=hi*1.05&&x.v>=250).sort((a,b)=>b.v-a.v).slice(0,16);const res=[];const n=pool.length;
 (function dfs(st,ch,sum){if(res.length>700)return;if(ch.length&&sum>=lo&&sum<=hi)res.push(ch.slice());if(ch.length>=maxItems)return;for(let i=st;i<n;i++){const ns=sum+pool[i].v;if(ns-pool[i].v>hi)continue;ch.push(pool[i]);dfs(i+1,ch,ns);ch.pop();}})(0,[],0);
 return res;}
function dedupeIdeas(list){const seen=new Set();return list.filter(c=>{const k=(c.from||"")+"::"+c.items.map(i=>i.label).sort().join("|");if(seen.has(k))return false;seen.add(k);return true;});}
function diversify(ideas,n){const out=[],leads=new Set();for(const it of ideas){const lead=it.items[0]?it.items[0].label:"";if(out.length<n&&!leads.has(lead+it.items.length)){out.push(it);leads.add(lead+it.items.length);}if(out.length>=n)break;}
 for(const it of ideas){if(out.length>=n)break;if(!out.includes(it))out.push(it);}return out.slice(0,n);}
function sellIdeas(player){
 const target=player.blend,lo=target*0.95,hi=target*1.28;
 const myNeeds=needsList().filter(n=>n.label!=="Strength").map(n=>n.pos);
 let ideas=[];
 S.rosters.filter(r=>r.rid!==CFG.MYRID).forEach(r=>{
   const pool=r.players.map(P).filter(p=>!isOut(p.inj)&&p.blend>=1300).map(assetItem);
   [pickItem("2027",1),pickItem("2027",2),pickItem("2028",1),pickItem("2028",2)].forEach(pk=>pool.push(pk));
   combos(pool,lo,hi,3).forEach(items=>{const total=items.reduce((s,i)=>s+i.v,0);const needFit=items.some(i=>myNeeds.includes(i.pos));ideas.push({from:r.team,items,total,needFit});});
 });
 ideas=dedupeIdeas(ideas);
 const sc=a=>-Math.abs(a.total-target*1.08)/Math.max(target,1)*100+(a.needFit?14:0)-a.items.length*3;
 ideas.sort((a,b)=>sc(b)-sc(a));
 return diversify(ideas,5);
}
function buyIdeas(player){
 const target=player.blend,lo=target*0.90,hi=target*1.18;
 // REAL assets only — your picks + recognizable players a manager would actually accept, never deep-bench chaff
 const pool=me().players.map(P).filter(p=>!CFG.untouchable.includes(norm(p.name))&&!isOut(p.inj)&&p.blend>=1300).map(assetItem);
 myPicks().forEach(pk=>pool.push(pickItem(pk.season,pk.round,pk.orig)));
 let ideas=combos(pool,lo,hi,3).map(items=>({items,total:items.reduce((s,i)=>s+i.v,0)}));
 ideas=dedupeIdeas(ideas);
 const hasPick=a=>a.items.some(i=>i.pos==='PICK');
 // reward clean, pick-forward packages; punish stacking many pieces or giving up a star
 const sc=a=>-Math.abs(a.total-target)/Math.max(target,1)*100 - a.items.length*6 + (hasPick(a)?8:0) - (a.items.some(i=>i.v>=6500)?12:0);
 ideas.sort((a,b)=>sc(b)-sc(a));
 return diversify(ideas,5);
}
function pieceChip(i){return `<span class="pill" style="background:var(--${i.pos||'PICK'})">${esc(i.label)} · ${fmt(i.v)}</span>`;}
function sellTag(ratio){return ratio>=1.15?["Great return","var(--green)"]:ratio>=1.02?["Solid","var(--green)"]:ratio>=0.95?["Fair","var(--yellow)"]:["Light","var(--muted)"];}
function buyTag(ratio){return ratio<=1.0?["Value win","var(--green)"]:ratio<=1.08?["Fair offer","var(--yellow)"]:["Slight overpay","var(--muted)"];}
function ord(n){const s=["th","st","nd","rd"],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0]);}
function statBlock(p){
 const mu=playerMatchup(p);const pr=proj(p.id,p.pos);
 let h=`<h3 style="margin:14px 0 8px;font-size:16px">📊 This week &amp; form</h3>`;
 if(mu&&mu.bye){h+=`<div class="help">On <b>BYE</b> this week — don't start him.</div>`;}
 else if(mu){const q=matchupQual(mu.rank,mu.n);
   h+=`<div class="card" style="margin-bottom:8px;border-left:4px solid ${q.clr}"><div class="row" style="justify-content:space-between"><div class="big" style="font-size:15px">${mu.home?'vs':'@'} ${esc(mu.opp)} <span class="dim" style="font-weight:400;font-size:12px">· ${p.pos} matchup</span></div><span class="tag" style="color:${q.clr};border:1px solid ${q.clr}">${q.word}</span></div><div class="reason">${mu.rank!=null?`${esc(mu.opp)} allows the <b>${ord(mu.rank)}-most</b> ${p.pos} points (${mu.pg}/gm, of ${mu.n} defenses).${pr!=null?` Proj ${pr}.`:''}`:'Matchup data loading…'}</div></div>`;}
 h+=snapBlock(p);
 if(S.statsLoaded){const f=recentForm(p);
   if(f){h+=`<div class="grid cards" style="margin-bottom:8px"><div class="card"><h3>Season avg</h3><div class="stat num" style="font-size:22px">${f.avg}</div></div><div class="card"><h3>Last 3</h3><div class="stat num" style="font-size:22px;color:${f.l3>f.avg*1.1?'var(--green)':f.l3<f.avg*0.9?'var(--red)':'var(--fg)'}">${f.l3}</div></div><div class="card"><h3>High / Low</h3><div class="stat num" style="font-size:18px">${f.hi} / ${f.lo}</div></div><div class="card"><h3>Boom / Bust</h3><div class="stat num" style="font-size:18px">${f.boom} / ${f.bust}</div></div></div>`;
     if(pr!=null){const gap=pr-f.l3;h+=`<div class="reason">${Math.abs(gap)<2.5?`Projection (${pr}) matches his recent form (${f.l3}) — trust it.`:gap>0?`Projection (${pr}) sits <b>above</b> his last-3 (${f.l3}) — it's pricing a bounce-back; lean on the matchup to decide.`:`He's running <b>hotter</b> (${f.l3}) than his projection (${pr}) — the model lags his real role right now.`}</div>`;}
     h+=`<div class="pos-head" style="margin:10px 0 6px;color:var(--muted)">Game log · your scoring</div><div class="tblwrap"><table><thead><tr><th>Wk</th><th>Opp</th><th>Pts</th></tr></thead><tbody>`;
     f.log.slice().reverse().forEach(g=>{h+=`<tr><td class="num">${g.w}</td><td>${g.opp?esc(g.opp):'—'}</td><td class="num" style="color:${g.pts>=ptsBoom(p.pos)?'var(--green)':g.pts<=ptsBust(p.pos)?'var(--red)':'var(--fg)'}">${g.pts}</td></tr>`;});
     h+=`</tbody></table></div>`;
   } else h+=`<div class="dim">No games logged yet this season.</div>`;
 } else {h+=`<div class="help">Loading game log &amp; matchup data…</div>`;loadStatsAll().then(()=>{if(S.modalPid===p.id&&document.getElementById('modal')&&!document.getElementById('modal').hidden)openPlayer(p.id);});}
 return h;
}
function openPlayer(id){
 const p=P(id);if(!p)return;S.modalPid=id;const mine=me().players.includes(id);const bs=mine?buySell(p):null;
 const mkt=p.market!=null?fmt(p.market):"—";
 let h=`<div class="x" onclick="closeModal()">&times;</div>`;
 h+=`<div class="row" style="gap:10px;align-items:center">${posBadge(p.pos)}<div><div class="big" style="font-size:20px">${esc(p.name)} ${injTag(p.inj)}</div><div class="meta">${teamBadge(p.tm)} ${p.age?'Age '+p.age:''} · ${p.pos}${posrankOf(p.id)||''} · <span style="color:${gradeColor(p.grade)}">${p.tier}</span></div></div></div>`;
 h+=`<div class="grid cards" style="margin:12px 0"><div class="card"><h3>Blend</h3><div class="stat num" style="color:var(--yellow);font-size:24px">${fmt(p.blend)}</div></div><div class="card"><h3>Market</h3><div class="stat num" style="font-size:24px">${mkt}</div></div><div class="card"><h3>Shark</h3><div class="stat num" style="font-size:24px">${fmt(p.shark)}</div></div><div class="card"><h3>Grade</h3><div class="stat" style="color:${gradeColor(p.grade)};font-size:24px">${p.grade}</div></div></div>`;
 const isFA=!S.rosters.some(r=>r.players.includes(id));
 const o=outlook(p);
 h+=`<div class="card" style="border-left:4px solid ${o.clr};margin-bottom:10px"><div class="row" style="justify-content:space-between"><div class="big" style="font-size:15px">Dynasty outlook <span style="color:${o.clr};font-family:var(--dsp)">${o.arrow} ${esc(o.phase)}</span></div><div class="dim" style="font-size:12px">${esc(o.win)}</div></div></div>`;
 // ROS trade chart context
 const ch=chartOf(p);
 if(ch||chartTrend(p)){const tagTxt=ch&&ch.tag===1?'<span style="color:var(--green);font-weight:700">BUY</span>':ch&&ch.tag===2?'<span style="color:var(--red);font-weight:700">SELL</span>':'';
   h+=`<div class="card" style="border-left:4px solid var(--PICK);margin-bottom:10px"><div class="row" style="justify-content:space-between"><div class="big" style="font-size:14px">📊 ROS Trade Chart ${chartBadges(p)}</div><div style="font-weight:700;color:var(--PICK)">${ch?ch.v+' pts':'off-chart (1)'}</div></div><div class="reason" style="margin-top:3px">${ch?`Ranked <b>#${ch.rank}</b> on the rest-of-season chart (${esc(chartGen())}).`:''} ${tagTxt?'The chart author tags him a '+tagTxt+'.':''} ${chartTrend(p)?'<span style="color:var(--green)">Trending up ↗.</span>':''} <span class="dim">Win-now value — distinct from the dynasty blend above.</span></div></div>`;}
 h+=statBlock(p);
 if(mine&&bs)h+=`<div class="help"><b>My take:</b> <span class="tag ${bs.cls}">${bs.label}</span> ${esc(p.note||metaOf(p).note||"")}</div>`;
 else if(isFA)h+=`<div class="help"><b>Free agent — available.</b> Add via FAAB/waivers. ${esc(p.note||metaOf(p).note||"")}</div>`;
 else h+=`<div class="help"><b>On ${esc(ownerOf(id)||'another team')}.</b> ${esc(p.note||metaOf(p).note||"")}</div>`;
 if(mine){
   const ideas=sellIdeas(p);
   h+=`<h3 style="margin:14px 0 8px;font-size:16px">💰 Selling ${esc(p.name.split(" ")[0])}? Ask for one of these</h3>`;
   if(!ideas.length)h+=`<div class="dim">No clean comp packages on other rosters right now — he's tough to match. Ask for a young piece + a pick.</div>`;
   ideas.forEach(d=>{const ratio=d.total/Math.max(p.blend,1);const[tag,clr]=sellTag(ratio);
     h+=`<div class="idea"><div class="hd"><div class="dim" style="font-size:12px">from <b style="color:var(--fg)">${esc(d.from)}</b></div><span class="tag" style="color:${clr};border:1px solid ${clr}">${tag} · ${fmt(d.total)}</span></div><div class="pieces">${d.items.map(pieceChip).join("")}</div>${d.needFit?'<div class="reason" style="color:var(--green)">✓ fixes a need</div>':''}</div>`;
   });
 } else if(isFA){
   h+=`<h3 style="margin:14px 0 8px;font-size:16px">📥 Add ${esc(p.name.split(" ")[0])}</h3><div class="dim">He's a free agent — no trade needed. Spend FAAB or a waiver claim. ${p.market!=null&&p.shark>p.market?'The market hasn\'t caught on yet — get ahead of it.':'Stash for the upside.'}</div>`;
 } else {
   const ideas=buyIdeas(p);
   h+=`<h3 style="margin:14px 0 8px;font-size:16px">🎯 Want ${esc(p.name.split(" ")[0])}? Offer one of these</h3>`;
   if(!ideas.length)h+=`<div class="dim">Hard to match from your roster without touching a cornerstone — may take a 2027 1st + a young WR.</div>`;
   ideas.forEach(d=>{const ratio=d.total/Math.max(p.blend,1);const[tag,clr]=buyTag(ratio);
     h+=`<div class="idea"><div class="hd"><div class="dim" style="font-size:12px">you give</div><span class="tag" style="color:${clr};border:1px solid ${clr}">${tag} · ${fmt(d.total)}</span></div><div class="pieces">${d.items.map(pieceChip).join("")}</div></div>`;
   });
 }
 h+=`<div class="reason" style="margin-top:10px">Packages are built from <b>real current rosters</b> + pick values (blend of live market + Shark). Aim fair-to-slightly-in-your-favor; the other manager sees value too.</div>`;
 const sheet=$("#sheet");if(sheet){sheet.innerHTML=h;$("#modal").hidden=false;}
}
function closeModal(){const m=$("#modal");if(m)m.hidden=true;S.modalPid=null;}
function openMatchup(mid,week){const data=S.matchByWeek[week];if(!data)return;const sides=data.filter(m=>String(m.matchup_id)===String(mid));if(sides.length<2)return;
 const isCur=week===S.week;
 const col=m=>{const r=S.rById[m.roster_id]||{};const st=(m.starters||[]).filter(x=>x&&x!=="0");const pp=m.players_points||{};
   const rows=st.map(id=>{const pl=P(id);return {pl,act:pp[id]!=null?Math.round(pp[id]*10)/10:null,pr:proj(id,pl.pos)};});
   return {team:r.team||("Team "+m.roster_id),rec:r.rec,pts:Math.round((m.points||0)*10)/10,rows};};
 const A=col(sides[0]),B=col(sides[1]);
 const mkRow=r=>{const val=isCur?(r.pr!=null?r.pr:'~'):(r.act!=null?r.act:'—');const clr=isCur?'var(--blue)':(r.act>=ptsBoom(r.pl.pos)?'var(--green)':r.act<=ptsBust(r.pl.pos)?'var(--red)':'var(--fg)');
   return `<div class="prow" style="padding:6px 8px;border-left-color:var(--${r.pl.pos})"><div>${posBadge(r.pl.pos)}</div><div style="min-width:0"><div class="nm" style="font-size:13px"><span class="nmtxt plink" data-pid="${r.pl.id}">${esc(r.pl.name.split(' ').slice(-1).join(' '))}</span></div></div><div class="rt"><div class="v" style="color:${clr};font-size:15px">${val}</div></div></div>`;};
 let h=`<div class="x" onclick="closeModal()">&times;</div><div class="big" style="font-size:18px;margin-bottom:8px">Week ${week} · Head-to-head</div>`;
 h+=`<div class="mu" style="margin-bottom:10px"><div class="teams"><div><div class="tn">${esc(A.team)}</div><div class="dim" style="font-size:12px">${A.rec?A.rec.w+'-'+A.rec.l:''}</div></div><div class="vs">${isCur?'LIVE':'FINAL'}</div><div style="text-align:right"><div class="tn">${esc(B.team)}</div><div class="dim" style="font-size:12px">${B.rec?B.rec.w+'-'+B.rec.l:''}</div></div></div><div class="teams" style="margin-top:4px"><div class="sc" style="color:${A.pts>=B.pts?'var(--green)':'var(--muted)'}">${A.pts}</div><div class="vs">${isCur?'proj below':''}</div><div class="sc" style="text-align:right;color:${B.pts>=A.pts?'var(--green)':'var(--muted)'}">${B.pts}</div></div></div>`;
 h+=`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${A.rows.map(mkRow).join("")}</div><div>${B.rows.map(mkRow).join("")}</div></div>`;
 h+=`<div class="reason" style="margin-top:8px">${isCur?'Showing live score + each starter\'s projection. Tap a name for full game log & matchup.':'Final scores by starter — green = boom, red = bust. Tap a name for their season.'}</div>`;
 const sheet=$("#sheet");if(sheet){sheet.innerHTML=h;$("#modal").hidden=false;}}
function openTrade(created){const tr=parsedTrades().find(t=>String(t.created)===String(created));if(!tr||tr.sides.length!==2)return;
 const[a,b]=tr.sides;const[ga,la]=sideGrade(a.val,b.val);const[gb,lb]=sideGrade(b.val,a.val);const winner=a.val>=b.val?a:b;const margin=Math.abs(a.val-b.val);
 const sideFull=(s,g,label,won)=>`<div class="card" style="margin-bottom:9px;border-left:4px solid ${won?'var(--green)':'var(--line)'}"><div class="row" style="justify-content:space-between"><div class="big" style="font-size:15px">${esc(s.team)}${won?' 🏆':''}</div><div class="gradeL" style="color:${gradeColor(g)};font-size:20px">${g} <span class="dim" style="font-size:11px">${label}</span></div></div>
   <div class="plist" style="margin-top:6px">${s.items.map(it=>`<div class="prow" style="padding:6px 9px;border-left-color:var(--${it.pos})"><div>${it.pos==='PICK'?'<span class="posbadge" style="background:var(--PICK)">PK</span>':posBadge(it.pos)}</div><div><div class="nm" style="font-size:13px">${it.type==='player'?`<span class="nmtxt plink" data-pid="${it.id}">${esc(it.label)}</span>`:esc(it.label)}</div></div><div class="rt"><div class="v">${fmt(it.v)}</div></div></div>`).join("")}</div>
   <div class="reason" style="margin-top:5px">Received <b>${fmt(s.val)}</b> in value.</div></div>`;
 let h=`<div class="x" onclick="closeModal()">&times;</div><div class="big" style="font-size:18px">Trade breakdown</div><div class="dim" style="font-size:12px;margin-bottom:10px">${tdate(tr.created)} · <span style="color:var(--green)">Winner: ${esc(winner.team)} (+${fmt(margin)})</span></div>`;
 h+=sideFull(a,ga,la,a===winner)+sideFull(b,gb,lb,b===winner);
 h+=`<div class="reason" style="margin-top:6px">Each piece valued at the blend of live market + Shark. The winner simply received more total value; a close margin (under ~1,500) is a fair deal, a big one is a fleece.</div>`;
 const sheet=$("#sheet");if(sheet){sheet.innerHTML=h;$("#modal").hidden=false;}}
window.openPlayer=openPlayer;window.closeModal=closeModal;window.openMatchup=openMatchup;window.openTrade=openTrade;

/* ===================== NEW SECTIONS ===================== */
function teamPlayersEnr(rid){return S.rById[rid].players.map(P).map(p=>{const pe=pedge(p);return {...p,pr:pe.pr,e:pe.e,meta:metaOf(p)};});}
function optimalFor(rid){const pls=teamPlayersEnr(rid);const avail=pls.filter(p=>!isOut(p.inj)&&!onByeWk(p)).sort((a,b)=>b.e-a.e);
 const slots=["QB","RB","RB","WR","WR","WR","TE","FLEX","FLEX","SF"];const used=new Set();const lineup=[];
 slots.forEach(s=>{const c=avail.find(p=>!used.has(p.id)&&SLOT_ELIG[s](p));if(c)used.add(c.id);lineup.push([s,c]);});
 return {pls,lineup,used,bench:avail.filter(p=>!used.has(p.id))};}
function projSum(ids){return Math.round(ids.reduce((s,id)=>{const p=P(id);const pr=proj(id,p.pos);return s+(pr!=null?pr:0);},0)*10)/10;}

/* Lineup Alerts */
function rAlerts(){
 const m=me();const set=m.starters;const opt=optimalFor(CFG.MYRID);
 let html=`<div class="eyebrow">Week ${S.week}</div><h1 class="sectitle">🚨 Lineup Alerts</h1><div class="lead">Checks your CURRENT Sleeper starters against injuries and your optimal lineup. Fix these before kickoff.</div>`;
 const alerts=[];
 // injured starters
 set.forEach(id=>{const p=P(id);if(isOut(p.inj))alerts.push({sev:"red",t:`${p.name} is ${p.inj} — and in your starting lineup`,b:`Bench him now. ${benchFix(id,opt)}`});});
 // points left on bench: optimal has someone your set lineup doesn't
 const optIds=new Set(opt.lineup.map(x=>x[1]).filter(Boolean).map(p=>p.id));
 const setSet=new Set(set);
 opt.lineup.forEach(([slot,p])=>{if(!p)return;if(!setSet.has(p.id)){
   // a better option sitting; find who they're starting that's worse
   alerts.push({sev:"yellow",t:`Start ${p.name} (${p.pos}) — he's projected higher than a current starter`,b:`${p.pr!=null?p.pr+" proj pts":""}. ${p.meta.note||""}`});
 }});
 if(!alerts.length)html+=`<div class="card" style="border-left:4px solid var(--green)"><div class="big" style="color:var(--green);font-size:17px">✓ Lineup looks clean</div><div class="reason">No injured players in your starting lineup and you're close to optimal. Double-check inactives ~90 min before kickoff.</div></div>`;
 alerts.forEach(a=>{const clr=a.sev==="red"?"var(--red)":"var(--yellow)";html+=`<div class="card" style="margin-bottom:10px;border-left:4px solid ${clr}"><div class="big" style="font-size:15px;color:${clr}">${esc(a.t)}</div><div class="reason">${a.b}</div></div>`;});
 html+=`<div class="help">Based on your saved Sleeper starters. Set your lineup in the Sleeper app; this flags mistakes. Full optimizer in <b>Sit/Start</b>.</div>`;
 return html;
}
function benchFix(id,opt){const p=P(id);const alt=opt.bench.find(b=>SLOT_ELIG[p.pos==="QB"?"SF":"FLEX"](b))||opt.bench[0];return alt?`Best healthy replacement: <b>${esc(alt.name)}</b> (${alt.pr!=null?alt.pr+" proj":alt.pos}).`:"";}

/* Weekly Win % */
function rWinProb(){
 const mm=matchPairs().find(p=>p.a.rid===CFG.MYRID||p.b.rid===CFG.MYRID);
 let html=`<div class="eyebrow">Week ${S.week}</div><h1 class="sectitle">⚔️ Weekly Win %</h1>`;
 if(!mm)return html+`<div class="help">No matchup found for this week yet.</div>`;
 let meSide=mm.a.rid===CFG.MYRID?mm.a:mm.b, opp=mm.a.rid===CFG.MYRID?mm.b:mm.a;
 const myProj=projSum(S.rById[CFG.MYRID].starters);
 const opProj=projSum(S.rById[opp.rid].starters);
 const myLive=meSide.pts, opLive=opp.pts;
 const myTotal=Math.max(myProj,myLive+1), opTotal=Math.max(opProj,opLive+1);
 const diff=myTotal-opTotal;
 const wp=Math.round(100/(1+Math.exp(-diff/20)));
 html+=`<div class="lead">${esc(meSide.team)} vs ${esc(opp.team)} — projection + live scoring.</div>`;
 html+=`<div class="card" style="text-align:center;margin-bottom:12px"><div class="gradehero" style="color:${wp>=50?'var(--green)':'var(--red)'}">${wp}%</div><div class="reason">to win · ${wp>=65?"you're the favorite":wp>=50?"slight edge":wp>=35?"live underdog":"uphill — chase ceiling"}</div></div>`;
 html+=`<div class="grid cards"><div class="card"><h3>You — proj</h3><div class="stat num">${myProj}</div></div><div class="card"><h3>${esc(opp.team).slice(0,14)} — proj</h3><div class="stat num">${opProj}</div></div><div class="card"><h3>Live</h3><div class="stat num" style="color:${myLive>=opLive?'var(--green)':'var(--muted)'}">${myLive}–${opLive}</div></div><div class="card"><h3>Lineup power</h3><div class="stat num">${fmt(meSide.power)}</div></div></div>`;
 html+=`<div class="help">${diff>=0?`You project <b>${Math.round(diff*10)/10}</b> higher.`:`You project <b>${Math.round(-diff*10)/10}</b> behind — your Sit/Start calls matter most this week; lean ceiling.`} Projections are live from Sleeper and shift through the week.</div>`;
 return html;
}

/* Buy-Low / Sell-High Radar */
function teamPosVal(r,pos){return r.players.map(P).filter(p=>p.pos===pos).reduce((s,p)=>s+(p.blend||0),0);}
function leaguePosAvg(pos){const v=S.rosters.map(r=>teamPosVal(r,pos));return v.reduce((a,b)=>a+b,0)/(v.length||1);}
function bestPartners(){const pos=['QB','RB','WR','TE'];const avg={};pos.forEach(p=>avg[p]=leaguePosAvg(p)||1);
 const meR=me();const myRel={};pos.forEach(p=>myRel[p]=teamPosVal(meR,p)/avg[p]);
 return S.rosters.filter(r=>r.rid!==CFG.MYRID).map(r=>{const rel={};pos.forEach(p=>rel[p]=teamPosVal(r,p)/avg[p]);let fit=0;const reasons=[];
   pos.forEach(p=>{if(myRel[p]<0.9&&rel[p]>1.15){fit+=(rel[p]-1)*(1-myRel[p])*10;reasons.push(`deep at ${p} (your need)`);}
     if(rel[p]<0.9&&myRel[p]>1.15){fit+=(myRel[p]-1)*(1-rel[p])*10;reasons.push(`thin at ${p} (your surplus)`);}});
   return {team:r.team,rid:r.rid,fit:Math.round(fit*10)/10,reasons:reasons.slice(0,3),mode:teamMode(r)};
 }).filter(x=>x.fit>0).sort((a,b)=>b.fit-a.fit).slice(0,5);}
function rRadar(){
 let html=`<div class="eyebrow">Arbitrage</div><h1 class="sectitle">📡 Buy-Low / Sell-High</h1><div class="lead">Driven by <b>production vs value</b> — your guys running hot above their price (sell the spike) and cold talent on other rosters below their level (buy the dip). Then the <b>teams that fit yours</b> best for a deal. Tap a name for packages.</div>`;
 if(!S.statsLoaded){loadStatsAll().then(()=>{if(CUR==='radar')paint();});html+=`<div class="help">Loading production data for the model…</div>`;return html;}
 const meR=me();
 const sells=[];meR.players.map(P).forEach(p=>{if((p.blend||0)<1500)return;const f=recentForm(p);if(!f||f.l3==null)return;const exp=valImpliedPPG(p);if(exp<=0)return;const ratio=f.l3/exp;const o=outlook(p);if(ratio>=1.2){const aging=o.dir==='down';sells.push({p,score:ratio*(aging?1.4:1),why:`${aging?'Aging + ':''}running ${ratio.toFixed(2)}× his baseline (L3 ${f.l3} vs ~${exp.toFixed(1)} expected)${aging?' — sell into the heat before the cliff.':' — value may be peaking; shop him.'}`});}});
 sells.sort((a,b)=>b.score-a.score);
 const buys=[];S.rosters.filter(r=>r.rid!==CFG.MYRID).forEach(r=>r.players.map(P).forEach(p=>{if((p.blend||0)<2000||isOut(p.inj))return;const f=recentForm(p);if(!f||f.l3==null)return;const exp=valImpliedPPG(p);if(exp<=0)return;const ratio=f.l3/exp;const o=outlook(p);if(ratio<=0.8&&o.dir!=='down'){const young=o.dir==='up';buys.push({p,owner:r.team,score:(1-ratio)*((p.blend||0)/1000)*(young?1.3:1),why:`${young?'Young, ascending, ':''}cold stretch (L3 ${f.l3} vs ~${exp.toFixed(1)} expected) — buy the dip while his owner's annoyed.`});}}));
 buys.sort((a,b)=>b.score-a.score);
 html+=`<div class="pos-head" style="color:var(--red)">🔻 SELL-HIGH — your guys running hot <span class="ct">cash the spike</span></div><div class="plist">`;
 if(!sells.length)html+=`<div class="dim">Nobody on your roster is spiking above their value right now — hold.</div>`;
 sells.slice(0,8).forEach(x=>html+=radarRow(x,'sell'));
 html+=`</div><div class="pos-head" style="color:var(--green)">🟢 BUY-LOW — cold talent on other rosters <span class="ct">go get 'em</span></div><div class="plist">`;
 if(!buys.length)html+=`<div class="dim">No clear buy-low dips across the league this week.</div>`;
 buys.slice(0,10).forEach(x=>html+=radarRow(x,'buy'));
 html+=`</div>`;
 const parts=bestPartners();
 html+=`<h3 style="margin:18px 0 8px;font-size:15px">🤝 Best Trade Partners <span class="dim" style="font-weight:400;font-size:12px">— rosters that fit yours</span></h3>`;
 if(!parts.length)html+=`<div class="dim">No standout complementary partners right now.</div>`;
 parts.forEach(pt=>{const mClr=pt.mode==='seller'?'var(--green)':pt.mode==='buyer'?'var(--blue)':'var(--muted)';
   html+=`<div class="card" style="margin-bottom:8px"><div class="row" style="justify-content:space-between"><div class="big" style="font-size:15px">${esc(pt.team)} <span class="tag" style="color:${mClr};border:1px solid ${mClr};font-size:10px">${pt.mode}</span></div><div class="gradeL" style="color:var(--blue);font-size:16px">fit ${pt.fit}</div></div><div class="reason">${pt.reasons.map(esc).join(' · ')||'complementary roster shape'}</div></div>`;});
 html+=`<div class="help">Sell/buy = recent production vs value-implied level. Partners = where your positional surplus meets their need (and vice-versa). A fit score is a starting point — open the Analyzer to build and grade the actual deal.</div>`;
 return html;
}
function radarRow(x,mode){const p=x.p;const clr=mode==='sell'?'var(--red)':'var(--green)';
 return `<div class="prow" style="border-left-color:${clr}"><div>${posBadge(p.pos)}</div>
  <div><div class="nm"><span class="nmtxt plink" data-pid="${p.id}">${esc(p.name)}</span>${injTag(p.inj)} ${x.owner?'<span class="dim" style="font-size:11px">'+esc(x.owner)+'</span>':'<span class="tag t-hold">YOURS</span>'}</div><div class="reason" style="margin-top:2px">${esc(x.why)}</div></div>
  <div class="rt">${tradeBtn(p,mode==='sell'?'Shop':'Target')}</div></div>`;}

/* Power Rankings */
function rPower(){
 const avgPf=S.rosters.reduce((s,r)=>s+r.rec.pf,0)/S.rosters.length;
 const ranked=S.rosters.map(r=>({...r,pwr:(r.rec.w*130)+(r.rec.pf*0.55)+(r.total/55)})).sort((a,b)=>b.pwr-a.pwr);
 let html=`<div class="eyebrow">Week ${S.week}</div><h1 class="sectitle">📊 Power Rankings</h1><div class="lead">Record + roster value + scoring, my formula. Not the standings — the real pecking order.</div><div class="plist">`;
 ranked.forEach((r,i)=>{const mine=r.rid===CFG.MYRID;
   html+=`<div class="prow" style="border-left-color:${mine?'var(--blue)':'var(--line)'};${mine?'box-shadow:0 0 0 1px var(--blue) inset':''}">
    <div style="font-family:var(--dsp);font-weight:700;font-size:20px;text-align:center;color:${i<4?'var(--green)':i>=7?'var(--red)':'var(--yellow)'}">${i+1}</div>
    <div><div class="nm"><span class="nmtxt">${esc(r.team)}</span>${mine?'<span class="tag t-hold">YOU</span>':''}</div><div class="meta">${r.rec.w}-${r.rec.l} · ${fmt(r.rec.pf)} PF · val #${r.valrank} <span class="dim">${esc(powerTake(r,i))}</span></div></div>
    <div class="rt"><div class="v">${Math.round(r.pwr)}</div><div class="rk">power</div></div></div>`;
 });
 html+=`</div>`;
 return html;
}
function powerTake(r,i){const mine=r.rid===CFG.MYRID;
 if(mine)return "— loaded roster, record will catch up";
 if(i===0)return "— the team to beat";
 if(r.valrank<=3&&r.rec.w<=2)return "— talented but reeling";
 if(r.rec.w>=5&&r.valrank>=7)return "— overachieving, sell-high window";
 if(i>=8)return "— rebuilding";
 return "";}

/* Playoff Odds (model) */
/* ---- Monte-Carlo season engine ---- */
function teamScores(rid){const arr=[];for(let w=1;w<=S.week;w++){const d=S.matchByWeek[w];if(!d)continue;const e=d.find(m=>m.roster_id===rid);if(e&&(e.points||0)>0)arr.push(e.points);}return arr;}
function teamDist(rid,shift){const s=teamScores(rid);let mean,sd;if(!s.length){mean=105;sd=26;}else{mean=s.reduce((a,b)=>a+b,0)/s.length;sd=Math.sqrt(s.reduce((a,b)=>a+(b-mean)*(b-mean),0)/s.length)||24;}return {mean:mean+(shift||0),sd:Math.max(sd,14)};}
function gauss(m,sd){let u=0,v=0;while(u===0)u=Math.random();while(v===0)v=Math.random();return m+sd*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
function remMatchups(){const rem=[];const rw=S.regWeeks||14;for(let w=S.week;w<=rw;w++){const d=S.matchByWeek[w];if(!d||!d.length)continue;const seen={};d.forEach(m=>{if(seen[m.matchup_id])return;const opp=d.find(x=>x.matchup_id===m.matchup_id&&x.roster_id!==m.roster_id);if(opp){seen[m.matchup_id]=1;rem.push([m.roster_id,opp.roster_id]);}});}return rem;}
function leagueScoreAvg(){let t=0,n=0;S.rosters.forEach(r=>{const s=teamScores(r.rid);if(s.length){t+=s.reduce((a,b)=>a+b,0)/s.length;n++;}});return n?t/n:105;}
function teamTotalVal(r){return (r.players||[]).reduce((s,id)=>s+((P(id)||{}).blend||0),0);}
/* talent-aware projection: blend each team's scoring history with a roster-value-implied level, regressing small samples toward talent */
function projMeanSd(rid,shift){const s=teamScores(rid);const gp=s.length;
 const hist=gp?s.reduce((a,b)=>a+b,0)/gp:null;
 const sd=gp>1?Math.max(Math.sqrt(s.reduce((a,b)=>a+(b-hist)*(b-hist),0)/gp),14):26;
 const lavg=leagueScoreAvg();const vals=S.rosters.map(teamTotalVal);const lval=(vals.reduce((a,b)=>a+b,0)/vals.length)||1;
 const tv=teamTotalVal(S.rById[rid]||{});let mult=1+0.35*(tv/lval-1);mult=Math.max(0.82,Math.min(1.18,mult));
 const talent=lavg*mult;const w=gp/(gp+5);
 const mean=(hist==null?talent:w*hist+(1-w)*talent)+(shift||0);
 return {mean,sd:Math.max(sd,14)};}
function simulate(nSims,shift){const rids=S.rosters.map(r=>r.rid);const dist={};rids.forEach(r=>dist[r]=projMeanSd(r,shift&&shift[r]||0));
 const base={};S.rosters.forEach(r=>base[r.rid]={w:r.rec.w,pf:r.rec.pf});const rem=remMatchups();const spots=S.playoffTeams||6;
 const pc={},tc={},ws={},ss={},byec={};rids.forEach(r=>{pc[r]=0;tc[r]=0;ws[r]=0;ss[r]=0;byec[r]=0;});const b6=spots===6&&rids.length>=6;
 for(let s=0;s<nSims;s++){const W={},PF={};rids.forEach(r=>{W[r]=base[r].w;PF[r]=base[r].pf;});
   rem.forEach(m=>{const sa=gauss(dist[m[0]].mean,dist[m[0]].sd),sb=gauss(dist[m[1]].mean,dist[m[1]].sd);PF[m[0]]+=sa;PF[m[1]]+=sb;if(sa>=sb)W[m[0]]++;else W[m[1]]++;});
   const order=rids.slice().sort((x,y)=>(W[y]-W[x])||(PF[y]-PF[x]));order.forEach((r,idx)=>{ss[r]+=idx+1;ws[r]+=W[r];});const seeds=order.slice(0,spots);seeds.forEach(r=>pc[r]++);if(b6){byec[seeds[0]]++;byec[seeds[1]]++;}
   const sc=r=>gauss(dist[r].mean,dist[r].sd);let champ;
   if(b6){const w36=sc(seeds[2])>=sc(seeds[5])?seeds[2]:seeds[5];const w45=sc(seeds[3])>=sc(seeds[4])?seeds[3]:seeds[4];const w1=sc(seeds[0])>=sc(w45)?seeds[0]:w45;const w2=sc(seeds[1])>=sc(w36)?seeds[1]:w36;champ=sc(w1)>=sc(w2)?w1:w2;}
   else{let pool=seeds.slice();while(pool.length>1){const nx=[];for(let i=0;i<pool.length;i+=2){nx.push(i+1<pool.length?(sc(pool[i])>=sc(pool[i+1])?pool[i]:pool[i+1]):pool[i]);}pool=nx;}champ=pool[0];}
   tc[champ]++;}
 const res={};rids.forEach(r=>res[r]={playoff:pc[r]/nSims,title:tc[r]/nSims,bye:byec[r]/nSims,projWins:ws[r]/nSims,seed:ss[r]/nSims});return res;}
function expectedWins(){const rids=S.rosters.map(r=>r.rid);const exp={};rids.forEach(r=>exp[r]=0);
 for(let w=1;w<=S.week;w++){const d=S.matchByWeek[w];if(!d)continue;const sc=d.filter(m=>(m.points||0)>0);if(sc.length<2)continue;sc.forEach(m=>{const beat=sc.filter(x=>x.roster_id!==m.roster_id&&m.points>x.points).length;exp[m.roster_id]+=beat/(sc.length-1);});}
 return exp;}
function rOdds(){
 if(!S.allWeeksLoaded){loadAllWeeks().then(()=>{if(CUR==='odds')paint();});return `<div class="eyebrow">Simulation</div><h1 class="sectitle">Championship Simulator</h1><div class="loading" style="min-height:30vh"><div class="spinner"></div><div>Loading the season for the model…</div></div>`;}
 const N=5000;const rw=S.regWeeks||14;const sim=simulate(N);const me2=sim[CFG.MYRID]||{playoff:0,title:0,projWins:0,seed:0,bye:0};
 const rows=S.rosters.map(r=>({...r,...(sim[r.rid]||{playoff:0,title:0,projWins:0,seed:0,bye:0})})).sort((a,b)=>b.title-a.title);
 const myW=Math.round(me2.projWins),myL=rw-myW;
 let html=`<div class="eyebrow">${N.toLocaleString()} simulated seasons</div><h1 class="sectitle">🏆 Championship Simulator</h1><div class="lead">Monte-Carlo of every remaining week using each team's <b>scoring history blended with roster talent</b> + the real schedule → playoff odds, title odds & projected finish. A range, not a promise.</div>`;
 html+=`<div class="card" style="margin-bottom:12px;border-left:4px solid var(--accent)"><div class="row" style="justify-content:space-around;text-align:center"><div><div class="dim" style="font-size:11px">PLAYOFF ODDS</div><div class="gradehero" style="font-size:36px;color:${me2.playoff>=.5?'var(--green)':'var(--yellow)'}">${Math.round(me2.playoff*100)}%</div></div><div><div class="dim" style="font-size:11px">TITLE ODDS</div><div class="gradehero" style="font-size:36px;color:${me2.title>=.15?'var(--green)':'var(--yellow)'}">${Math.round(me2.title*100)}%</div></div></div><div class="dim" style="text-align:center;margin-top:8px;font-size:12px">Projected finish <b style="color:var(--fg)">${myW}-${myL}</b> · avg seed <b style="color:var(--fg)">#${me2.seed.toFixed(1)}</b>${me2.bye>=.05?` · 1st-round bye <b style="color:var(--fg)">${Math.round(me2.bye*100)}%</b>`:''}</div></div>`;
 html+=`<div class="tblwrap"><table><thead><tr><th>Team</th><th>Now</th><th>Proj</th><th>Playoff%</th><th>Title%</th></tr></thead><tbody>`;
 rows.forEach(r=>{const mine=r.rid===CFG.MYRID;const pw=Math.round(r.projWins);html+=`<tr style="${mine?'box-shadow:0 0 0 1px var(--blue) inset':''}"><td>${esc(r.team)}${mine?' <span class="tag t-hold">YOU</span>':''}</td><td class="num">${r.rec.w}-${r.rec.l}</td><td class="num dim">${pw}-${rw-pw}</td><td class="num" style="color:${r.playoff>=.6?'var(--green)':r.playoff>=.3?'var(--yellow)':'var(--red)'}">${Math.round(r.playoff*100)}%</td><td class="num" style="color:${r.title>=.15?'var(--green)':r.title>=.07?'var(--muted)':'var(--muted)'}">${Math.round(r.title*100)}%</td></tr>`;});
 html+=`</tbody></table></div><div class="help">Smarter model: each team's weekly score is drawn from its own scoring mean &amp; variance, <b>blended toward its roster value</b> (so a loaded team that's been unlucky projects up, and an overachiever regresses) — then the real remaining schedule plays out, top ${S.playoffTeams||6} make the playoffs, and a simulated bracket crowns a champ. Re-runs every visit, so numbers wobble a point or two — honest uncertainty, not fake precision.</div>`;
 return html;
}

/* Rival Roster Explorer */
let RV={rid:null};
function rRivals(){
 const rivals=S.rosters.filter(r=>r.rid!==CFG.MYRID);
 if(RV.rid==null)RV.rid=rivals[0].rid;
 let html=`<div class="eyebrow">Scout</div><h1 class="sectitle">Rival Roster Explorer</h1><div class="lead">Scout any team — full roster, values, grades, and who to target. Tap a name for trade packages.</div>`;
 html+=`<select class="f" style="width:100%;margin-bottom:12px" onchange="RV.rid=+this.value;paint()">${rivals.map(r=>`<option value="${r.rid}" ${RV.rid===r.rid?'selected':''}>${esc(r.team)} — ${r.rec.w}-${r.rec.l} · val #${r.valrank}</option>`).join("")}</select>`;
 const r=S.rById[RV.rid];const g=groupByPos(r.players.map(P).sort((a,b)=>b.blend-a.blend));
 html+=`<div class="grid cards" style="margin-bottom:10px"><div class="card"><h3>Record</h3><div class="stat num">${r.rec.w}-${r.rec.l}</div></div><div class="card"><h3>Roster value</h3><div class="stat num" style="color:var(--yellow)">${fmt(r.total)} <small>#${r.valrank}</small></div></div></div>`;
 // target from them: their young/surplus that fits my needs
 const myNeeds=needsList().filter(n=>n.label!=="Strength").map(n=>n.pos);
 const targets=r.players.map(P).filter(p=>myNeeds.includes(p.pos)&&p.age&&((p.pos==="RB"&&p.age<=25)||p.age<=26)&&p.blend>=2500&&!isOut(p.inj)).sort((a,b)=>b.blend-a.blend).slice(0,4);
 if(targets.length)html+=`<div class="help"><b>🎯 Target from ${esc(r.team)}:</b> ${targets.map(p=>`<span class="plink" data-pid="${p.id}" style="color:var(--blue)">${esc(p.name)}</span>`).join(", ")} — fit your needs. Tap for offers.</div>`;
 ["QB","RB","WR","TE"].forEach(pos=>{if(!g[pos]||!g[pos].length)return;html+=`<div class="pos-head" style="color:var(--${pos})">${pos} <span class="ct">${g[pos].length}</span></div><div class="plist">`;g[pos].forEach(p=>html+=playerRow(p,{noTag:true}));html+=`</div>`;});
 return html;
}

/* ===================== TRADE FINDER ===================== */
function teamMode(r){const n=S.rosters.length;const place=r.place;if(place>=n-3||(r.rec.l-r.rec.w>=2))return 'seller';if(place<=3||(r.rec.w-r.rec.l>=2))return 'buyer';return 'neutral';}
function prefillTrade(rid,getId,giveStr){TA.target=rid;TA.get=[getId];TA.give=giveStr?giveStr.split(","):[];go('analyzer');}
window.prefillTrade=prefillTrade;
// win-now production value (season PPG if loaded, else projection, else dynasty-blend proxy)
function winNowVal(p){if(S.statsLoaded){const f=recentForm(p);if(f&&f.avg!=null)return f.avg;}const pr=proj(p.id,p.pos);if(pr!=null)return pr;return (p.blend||0)/120;}
function startableNow(p){const v=winNowVal(p);const th={RB:9,WR:9,TE:6,QB:15}[p.pos]||8;return v>=th||p.blend>=2400;}
// the win-now-with-tail band: productive vets a rebuilder sheds, young enough to still have a dynasty tail
function winNowVet(p){if(p.pos==='RB')return p.age>=26&&p.age<=29;if(p.pos==='WR')return p.age>=28&&p.age<=31;if(p.pos==='TE')return p.age>=29&&p.age<=32;if(p.pos==='QB')return p.age>=30&&p.age<=34;return false;}
// pick the fair buyIdeas package that skews most toward picks + youth (what a rebuilder actually wants)
function futureOffer(target){const ideas=buyIdeas(target);if(!ideas.length)return null;const sc=d=>{let picks=0,young=0;d.items.forEach(i=>{if(i.pos==='PICK')picks++;else{const pp=P(i.id);if(pp&&pp.age&&pp.age<=24)young++;}});return picks*2+young - d.items.length*0.15;};return ideas.slice().sort((a,b)=>sc(b)-sc(a))[0];}
function rFinder(){
 const needs=needsList().filter(n=>n.label!=='Strength').map(n=>n.pos);
 const sellers=S.rosters.filter(r=>r.rid!==CFG.MYRID&&teamMode(r)==='seller');
 const buyers=S.rosters.filter(r=>r.rid!==CFG.MYRID&&teamMode(r)==='buyer');
 let html=`<div class="eyebrow">The Market</div><h1 class="sectitle">Trade Finder</h1><div class="lead">You're a win-now contender with a dynasty tail. Rebuilders <b>keep</b> their young ascending studs — what they actually shop is their productive vets, who don't fit a multi-year rebuild. So the edge is buying those vets <b>cheap</b> (age discounts the price), paying with the picks &amp; young depth they covet. Updates live as rosters change.</div>`;
 html+=`<div class="grid cards" style="margin-bottom:12px"><div class="card"><h3 style="color:var(--green)">Sellers — buy their vets</h3><div class="reason" style="margin-top:4px">${sellers.map(r=>esc(r.team)+' ('+r.rec.w+'-'+r.rec.l+')').join('<br>')||'none yet'}</div></div><div class="card"><h3 style="color:var(--red)">Buyers — your rivals for them</h3><div class="reason" style="margin-top:4px">${buyers.map(r=>esc(r.team)+' ('+r.rec.w+'-'+r.rec.l+')').join('<br>')||'none yet'}</div></div></div>`;
 let targets=[];const seen={};
 sellers.forEach(r=>r.players.map(P).forEach(p=>{if(isOut(p.inj)||seen[p.id])return;
   if(winNowVet(p)&&startableNow(p)){seen[p.id]=1;targets.push({p,owner:r.team,rid:r.rid,fitsNeed:needs.includes(p.pos),now:winNowVal(p)});}
 }));
 targets.sort((a,b)=>((b.fitsNeed?1:0)-(a.fitsNeed?1:0))||(b.now-a.now));
 html+=`<div class="pos-head" style="color:var(--green)">🎯 Win-now targets — vets the rebuilders are shopping</div>`;
 html+=`<div class="reason" style="margin:-4px 0 8px">Proven production now, 1–3 yr tail, priced below their output because of age. ${S.statsLoaded?'Ranked by this season\'s PPG.':'Ranking by value until live PPG loads…'}</div>`;
 if(!targets.length)html+=`<div class="dim">No productive vets on the current sellers that clear the bar — check back as records and rosters shift.</div>`;
 targets.slice(0,8).forEach(t=>{const d=futureOffer(t.p);const o=outlook(t.p);const giveIds=d?d.items.filter(i=>i.id).map(i=>i.id).join(","):"";const nowTxt=S.statsLoaded?`${t.now.toFixed(1)} ppg`:`${fmt(t.p.blend)} val`;
   html+=`<div class="card" style="margin-bottom:10px;border-left:4px solid var(--${t.p.pos})"><div class="row" style="justify-content:space-between"><div class="big" style="font-size:15px">${posBadge(t.p.pos)} <span class="plink" data-pid="${t.p.id}">${esc(t.p.name)}</span> <span class="dim" style="font-weight:400;font-size:12px">${t.p.pos}${t.p.age} · ${esc(t.owner)} · ${nowTxt}</span></div>${t.fitsNeed?'<span class="tag t-buy">FIXES NEED</span>':'<span class="tag t-hold">UPGRADE</span>'}</div>
   <div class="reason" style="margin-top:4px"><span style="color:${o.clr}">${o.arrow} ${esc(o.phase)}</span> · ${esc(o.win)}. ${t.fitsNeed?'Fills your '+t.p.pos+' need right now, and '+t.owner.split(" ")[0]+' has no use for a vet in a rebuild.':'Win-now lineup upgrade a rebuilder is happy to move for future pieces.'}</div>
   ${d?`<div class="reason" style="margin-top:4px"><b>Offer (picks + youth they want):</b> ${d.items.map(i=>esc(i.label)).join(' + ')} <span class="dim">(${fmt(d.total)} vs his ${fmt(t.p.blend)})</span></div><div class="row" style="margin-top:6px"><button class="btn" style="font-size:12px;padding:6px 11px;border-color:var(--blue);color:var(--blue)" onclick="prefillTrade(${t.rid},'${t.p.id}','${giveIds}')">Build in Analyzer →</button></div>`:`<div class="dim" style="margin-top:4px">Pay with a pick + a young WR off your depth — he's cheap on age.</div>`}</div>`;
 });
 // your currency: picks + WR surplus + young stashes you can spend without hurting the win-now lineup
 const pks=myPicks();
 const pool=me().players.map(P).filter(p=>!CFG.untouchable.includes(norm(p.name))&&!isOut(p.inj));
 const wrs=pool.filter(p=>p.pos==='WR').sort((a,b)=>b.blend-a.blend);
 const starters=new Set(wrs.slice(0,3).map(p=>p.id));
 const chips=pool.filter(p=>(p.pos==='WR'&&!starters.has(p.id))||(p.age&&p.age<=23&&!starters.has(p.id))).sort((a,b)=>b.blend-a.blend);
 const chipSeen={};const chipList=chips.filter(p=>chipSeen[p.id]?false:(chipSeen[p.id]=1));
 html+=`<div class="pos-head" style="color:var(--blue)">🃏 Your currency — spend these to land the vets</div><div class="reason" style="margin:-4px 0 8px">What rebuilders want: future picks and young depth. You're deep enough at WR to move from strength without denting your starting lineup.</div>`;
 if(pks.length)html+=`<div class="card" style="margin-bottom:8px"><h3 style="color:var(--PICK)">Picks to trade</h3><div class="reason" style="margin-top:4px">${pks.map(pk=>`${pk.season} ${ORD[pk.round]||pk.round}`).join(' · ')}</div></div>`;
 html+=`<div class="plist">`;
 if(!chipList.length)html+=`<div class="dim">Your roster is lean on spare parts — leaning on picks is the cleaner currency.</div>`;
 chipList.slice(0,8).forEach(p=>html+=playerRow(p));
 html+=`</div><div class="help">Sellers/buyers set by record &amp; standings. Your play: <b>buy the productive vets the rebuilders are dumping, pay with picks + WR depth</b>. You get win-now points at a discount and keep your young core intact — exactly what the contenders ahead of you (${buyers.map(r=>esc(r.team.split(' ')[0])).join(', ')||'the top teams'}) are already doing.</div>`;
 return html;
}

/* ===================== 3–5 YEAR PROJECTIONS ===================== */
function valImpliedPPG(p){const s=Math.sqrt(Math.max(p.blend||0,0));
 if(p.pos==='QB')return Math.max(0,-0.7+0.28*s);
 if(p.pos==='TE')return Math.max(0,-0.4+0.162*s);
 return Math.max(0,-0.56+0.2076*s);}
function projBaseline(p){const vi=valImpliedPPG(p);
 if(isOut(p.inj))return vi; // injured/IR — use talent level, don't lowball on missed games
 let cur=null;if(S.statsLoaded){const f=recentForm(p);if(f&&f.avg!=null){const gp=gameLog(p).filter(x=>x.pts!=null).length;if(gp>=3)cur=f.avg;}}
 return cur==null?vi:Math.round((0.6*cur+0.4*vi)*10)/10;}
function ageFactor(pos,age){age=age||26;
 if(pos==='RB'){if(age<=24)return 1;if(age===25)return .96;if(age===26)return .9;if(age===27)return .8;if(age===28)return .67;if(age===29)return .54;if(age===30)return .42;if(age===31)return .31;if(age===32)return .22;if(age===33)return .15;return .1;}
 if(pos==='WR'){if(age<=23)return .92;if(age===24)return .97;if(age<=26)return 1;if(age===27)return .98;if(age===28)return .94;if(age===29)return .87;if(age===30)return .79;if(age===31)return .69;if(age===32)return .57;if(age===33)return .46;if(age===34)return .35;if(age===35)return .27;if(age===36)return .19;return .12;}
 if(pos==='TE'){if(age<=23)return .8;if(age===24)return .9;if(age===25)return .96;if(age<=28)return 1;if(age===29)return .95;if(age===30)return .89;if(age===31)return .81;if(age===32)return .71;if(age===33)return .6;if(age===34)return .45;if(age===35)return .37;if(age===36)return .28;if(age===37)return .2;return .12;}
 if(age<=23)return .9;if(age===24)return .95;if(age===25)return .98;if(age<=32)return 1;if(age===33)return .97;if(age===34)return .92;if(age===35)return .85;if(age===36)return .76;if(age===37)return .65;if(age===38)return .52;if(age===39)return .4;return .28;}
function projTier(pos,ppg){
 if(pos==='QB')return ppg>=22?['Elite','var(--green)']:ppg>=18?['Starter','var(--green)']:ppg>=14.5?['Streamer','var(--yellow)']:ppg>=11?['Depth','var(--muted)']:['Fringe','var(--dim)'];
 if(pos==='TE')return ppg>=13?['Elite','var(--green)']:ppg>=9?['Starter','var(--green)']:ppg>=6.5?['Flex','var(--yellow)']:ppg>=4?['Depth','var(--muted)']:['Fringe','var(--dim)'];
 return ppg>=16?['Elite','var(--green)']:ppg>=12?['Starter','var(--green)']:ppg>=9?['Flex','var(--yellow)']:ppg>=6?['Depth','var(--muted)']:['Fringe','var(--dim)'];}
function projectYears(p){const base=projBaseline(p);const now=p.age||26;const fNow=ageFactor(p.pos,now)||1;const out=[];
 for(let k=1;k<=5;k++){const season=(+S.season||2026)+k;const age=now+k;let ppg=base*(ageFactor(p.pos,age)/fNow);ppg=Math.max(0,Math.min(ppg,base*1.3));out.push({season,age,ppg:Math.round(ppg*10)/10});}
 return out;}
function projNote(p,yrs){const starters=yrs.filter(y=>{const tr=projTier(p.pos,y.ppg)[0];return tr==='Elite'||tr==='Starter';});
 const lastStart=starters.length?starters[starters.length-1].season:null;const base=(+S.season||2026);const horizon=base+5;
 if(lastStart&&lastStart>=horizon-1)return `Long runway — projects as a weekly starter through at least ${lastStart}. Cornerstone; hold.`;
 if(lastStart&&lastStart>=base+2)return `Startable window ~through ${lastStart}, then tapers. Solid contributor with good years left.`;
 if(lastStart)return `Real starter value mostly through ${lastStart} — a sell-the-name-before-the-cliff candidate.`;
 return `Projects as depth/flex going forward — hold for upside or move as a throw-in.`;}
/* per-player sell window + longevity from the 5-yr projection curve */
function sellWindow(p){const yrs=projectYears(p);const base=(+S.season||2026);
 const startYrs=yrs.filter(y=>{const t=projTier(p.pos,y.ppg)[0];return t==='Elite'||t==='Starter';});
 const startCount=startYrs.length;
 const nowTier=projTier(p.pos,projBaseline(p))[0];const startNow=nowTier==='Elite'||nowTier==='Starter';
 const lastStart=startYrs.length?startYrs[startYrs.length-1].season:(startNow?base:null);
 let phase,clr,action;
 if(!startNow&&!startCount){phase='HOLD / THROW-IN';clr='var(--muted)';action='Low standalone value — hold for a role/upside bet or move as a throw-in in a bigger deal.';}
 else if(lastStart&&lastStart>=base+4){phase='HOLD — cornerstone';clr='var(--green)';action='Long runway as a weekly starter. Keeper; only move for an overwhelming return.';}
 else if(lastStart&&lastStart>=base+2){phase='HOLD / monitor';clr='var(--green)';action=`Startable through ~${lastStart}. No rush — hold now, revisit a sell in a year.`;}
 else if(lastStart){phase='SELL WINDOW';clr='var(--yellow)';action=`Value window is closing — best return comes from selling this season or next, before the drop after ${lastStart}.`;}
 else {phase='SELL NOW';clr='var(--red)';action='Past his starter window — cash the name now while it still carries weight.';}
 return {phase,clr,action,lastStart,startCount};}
/* team-level championship window from core age/value mix + league value rank */
function champWindow(){
 const youngAge={QB:26,RB:23,WR:24,TE:25}, oldAge={QB:34,RB:27,WR:29,TE:30};
 const core=me().players.map(P).filter(p=>p.blend>=1200).sort((a,b)=>b.blend-a.blend).slice(0,10);
 let wSum=0,ageW=0,youngV=0,oldV=0;
 core.forEach(p=>{const w=p.blend||0,a=p.age||26;wSum+=w;ageW+=w*a;if(a<=(youngAge[p.pos]||24))youngV+=w;if(a>=(oldAge[p.pos]||29))oldV+=w;});
 const avgAge=wSum?ageW/wSum:26;const youngPct=wSum?youngV/wSum:0;const oldPct=wSum?oldV/wSum:0;
 const ranks=S.rosters.map(r=>({rid:r.rid,v:r.players.reduce((s,id)=>s+((P(id)||{}).blend||0),0)})).sort((a,b)=>b.v-a.v);
 const myRank=ranks.findIndex(r=>r.rid===CFG.MYRID)+1;const strong=myRank<=3;
 let phase,clr,note;
 if(oldPct>=0.4){phase='Window CLOSING';clr='var(--red)';note=`${Math.round(oldPct*100)}% of your core value sits in aging vets. Contend hard NOW — or start converting those vets to picks/youth before the cliff hits.`;}
 else if(youngPct>=0.45&&oldPct<0.25){phase='Window OPENING';clr='var(--green)';note=`Young, ascending core — ${Math.round(youngPct*100)}% of value is still on the way up. Your peak is 2027–28; stay competitive but don't mortgage picks for a marginal 2026 bump.`;}
 else if(strong){phase='Window OPEN — contend NOW';clr='var(--green)';note=`Top-${myRank} roster value with a balanced core (avg age ${avgAge.toFixed(1)}). This is a title-caliber team — push chips in for 2026.`;}
 else {phase='Competitive — one piece away';clr='var(--blue)';note=`Balanced roster (avg age ${avgAge.toFixed(1)}, value rank #${myRank} of ${ranks.length}). Solid but a tier below the favorites — add a difference-maker to crack the top.`;}
 return {phase,clr,note,avgAge:avgAge.toFixed(1),youngPct:Math.round(youngPct*100),oldPct:Math.round(oldPct*100),myRank,teams:ranks.length};}
function rProject(){
 const mine=me().players.map(P).filter(p=>p.blend>=1500).sort((a,b)=>b.blend-a.blend);
 let html=`<div class="eyebrow">Dynasty · Forward Look</div><h1 class="sectitle">📈 3–5 Year Projections</h1><div class="lead">Where each guy's fantasy value is headed, season by season — current production run through position-specific aging curves. <b>Estimates, not guarantees</b> (injuries &amp; role changes move these) — use it to time your buys, sells &amp; windows.</div>`;
 const cw=champWindow();
 html+=`<div class="card" style="border-left:4px solid ${cw.clr};margin-bottom:12px"><div class="row" style="justify-content:space-between;align-items:center"><div class="big" style="font-size:16px">🏆 Championship Window</div><span class="tag" style="color:${cw.clr};border:1px solid ${cw.clr};font-size:12px">${cw.phase}</span></div><div class="reason" style="margin-top:6px">${esc(cw.note)}</div><div class="meta" style="margin-top:7px">Core avg age <b>${cw.avgAge}</b> · <span style="color:var(--green)">${cw.youngPct}% young</span> · <span style="color:var(--red)">${cw.oldPct}% aging</span> · league value rank <b>#${cw.myRank}</b>/${cw.teams}</div></div>`;
 if(!S.statsLoaded){loadStatsAll().then(()=>{if(CUR==='project')paint();});html+=`<div class="help">Loading production data for the model…</div>`;}
 html+=`<div class="help" style="margin-top:0">Tier by projected PPG: <b style="color:var(--green)">Elite / Starter</b> · <b style="color:var(--yellow)">Flex / Streamer</b> · <b style="color:var(--muted)">Depth</b> · <b style="color:var(--dim)">Fringe</b>. Each cell = season · age.</div>`;
 if(!mine.length)html+=`<div class="dim">No rostered assets above the value floor yet.</div>`;
 mine.forEach(p=>{const yrs=projectYears(p);const o=outlook(p);const sw=sellWindow(p);
   html+=`<div class="card" style="margin-bottom:9px;border-left:4px solid var(--${p.pos})"><div class="row" style="justify-content:space-between"><div class="big" style="font-size:15px">${posBadge(p.pos)} <span class="plink" data-pid="${p.id}">${esc(p.name)}</span> <span class="dim" style="font-weight:400;font-size:12px">${p.pos}${p.age} · <span style="color:${o.clr}">${o.arrow} ${esc(o.phase)}</span></span></div><div class="dim" style="font-size:11px">${fmt(p.blend)}</div></div>
   <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-top:8px">${yrs.map(y=>{const tr=projTier(p.pos,y.ppg);return `<div style="text-align:center;background:var(--panel2);border:1px solid var(--line);border-radius:7px;padding:5px 2px"><div class="dim" style="font-size:10px">${y.season} · ${y.age}y</div><div style="color:${tr[1]};font-weight:700;font-size:12px;font-family:var(--dsp)">${tr[0]}</div><div class="dim" style="font-size:10px">${y.ppg}</div></div>`;}).join('')}</div>
   <div class="row" style="justify-content:space-between;align-items:center;margin-top:8px;gap:8px;flex-wrap:wrap"><span class="tag" style="color:${sw.clr};border:1px solid ${sw.clr};font-size:11px">${sw.phase}</span><span class="dim" style="font-size:11px">Longevity: <b style="color:var(--fg)">${sw.startCount}</b> startable yr${sw.startCount===1?'':'s'} left${sw.lastStart?` · thru ${sw.lastStart}`:''}</span></div>
   <div class="reason" style="margin-top:5px">${esc(sw.action)}</div>
   <div class="reason" style="margin-top:4px">${esc(projNote(p,yrs))}</div></div>`;
 });
 html+=`<div class="help">Model: current production (season avg, blended with a value-implied level) × a position aging curve — RBs fall early, WRs hold to ~30, TEs peak late, QBs plateau longest. A planning tool for <b>windows</b>: when to cash a vet before the cliff, or hold a young ascender. Not a substitute for news/injuries.</div>`;
 return html;
}

/* ===================== TRADE CHART (ROS) ===================== */
let CHARTFILTER='ALL';
function setChartFilter(f){CHARTFILTER=f;paint();}
window.setChartFilter=setChartFilter;
function rTradeChart(){
 chartMap();
 const rows=(window.CHART&&window.CHART.rows)||[];
 const mineSet=new Set(me().players.map(id=>norm(P(id).name)));
 const posClr={QB:'--QB',RB:'--RB',WR:'--WR',TE:'--TE'};
 let html=`<div class="eyebrow">ROS Trade Values · ${esc(chartGen())}</div><h1 class="sectitle">📊 Trade Chart</h1><div class="lead">Rest-of-season trade values from your league chart — use it like a trade calculator (add up the points). <b style="color:var(--green)">BUY</b> / <b style="color:var(--red)">SELL</b> / <b style="color:var(--green)">↗</b> flags are the chart author's calls. Your players are boxed in <b style="color:var(--blue)">blue</b>. This is a <b>win-now</b> lens — for long-term dynasty value use the Values / Player Rankings tabs.</div>`;
 html+=`<div class="row" style="gap:6px;margin-bottom:10px;flex-wrap:wrap">${['ALL','MINE','BUY','SELL','QB','RB','WR','TE'].map(f=>`<button class="btn" style="font-size:12px;padding:5px 10px;${CHARTFILTER===f?'border-color:var(--blue);color:var(--blue)':''}" onclick="setChartFilter('${f}')">${f}</button>`).join('')}</div>`;
 let list=rows.slice();
 if(['QB','RB','WR','TE'].includes(CHARTFILTER))list=list.filter(r=>r[3]===CHARTFILTER);
 else if(CHARTFILTER==='MINE')list=list.filter(r=>mineSet.has(norm(r[1])));
 else if(CHARTFILTER==='BUY')list=list.filter(r=>r[4]===1);
 else if(CHARTFILTER==='SELL')list=list.filter(r=>r[4]===2);
 if(!list.length)html+=`<div class="dim">None in this filter.</div>`;
 html+=`<div class="plist">`;
 list.forEach(r=>{const rank=r[0],name=r[1],v=r[2],pos=r[3],tag=r[4];const mine=mineSet.has(norm(name));const trend=CHARTTREND.has(norm(name));
   const tagHtml=(tag===1?'<span class="tag" style="color:var(--green);border:1px solid var(--green);font-size:9px">BUY</span> ':tag===2?'<span class="tag" style="color:var(--red);border:1px solid var(--red);font-size:9px">SELL</span> ':'')+(trend?'<span class="tag" style="color:var(--green);border:1px solid var(--green);font-size:9px">↗</span> ':'');
   html+=`<div class="prow" style="border-left-color:var(${posClr[pos]||'--muted'})${mine?';box-shadow:0 0 0 1px var(--blue) inset':''}"><div style="min-width:34px"><span class="dim" style="font-size:12px">#${rank}</span></div><div><div class="nm"><span class="nmtxt">${esc(name)}</span> ${tagHtml}${mine?'<span class="tag t-hold" style="font-size:9px">YOU</span>':''}</div><div class="meta">${posBadge(pos)}</div></div><div class="rt"><div class="v" style="color:var(${posClr[pos]||'--muted'})">${v}</div><div class="rk">pts</div></div></div>`;
 });
 html+=`</div><div class="help">Rest-of-season trade points (top = ${window.CHART?window.CHART.scaleTop:200}). Players not on the chart = <b>1</b>. These are the chart author's values &amp; calls — the Analyzer also shows a running <b>chart-points</b> total for any deal you build. For dynasty/long-term value, <b>Values</b> and <b>Player Rankings</b> use the market-led blend.</div>`;
 return html;
}

/* ===================== DYNASTY OUTLOOK ===================== */
function outlook(p){const a=p.age||26,pos=p.pos;let arrow,phase,win;
 if(pos==="WR"){a<=23?(arrow="↗↗",phase="Ascending",win="4–6 yrs of value"):a<=26?(arrow="↗",phase="Prime, still rising",win="3–5 yrs"):a<=28?(arrow="→",phase="Prime",win="2–4 yrs"):a<=30?(arrow="↘",phase="Aging",win="1–2 yrs"):(arrow="↘↘",phase="Decline",win="win-now only");}
 else if(pos==="RB"){a<=22?(arrow="↗↗",phase="Ascending",win="3–5 yrs"):a<=24?(arrow="↗",phase="Prime window opening",win="2–4 yrs"):a<=26?(arrow="→",phase="Prime",win="2–3 yrs"):a<=28?(arrow="↘",phase="Cliff approaching",win="1–2 yrs"):(arrow="↘↘",phase="Past the cliff",win="win-now only");}
 else if(pos==="QB"){a<=26?(arrow="↗",phase="Ascending",win="6–10 yrs"):a<=32?(arrow="→",phase="Prime — SF gold",win="3–6 yrs"):a<=35?(arrow="↘",phase="Aging vet",win="1–3 yrs"):(arrow="↘↘",phase="Twilight",win="win-now only");}
 else{a<=24?(arrow="↗↗",phase="Ascending (TEs bloom late)",win="4–7 yrs"):a<=27?(arrow="↗",phase="Prime, rising",win="3–5 yrs"):a<=30?(arrow="→",phase="Prime",win="2–3 yrs"):a<=32?(arrow="↘",phase="Aging",win="1–2 yrs"):(arrow="↘↘",phase="Decline",win="win-now only");}
 const dir=arrow.indexOf("↗")>=0?"up":arrow==="→"?"flat":"down";
 const clr=dir==="up"?"var(--green)":dir==="flat"?"var(--blue)":"var(--red)";
 return {arrow,phase,win,dir,clr};
}
/* War Room Rating 0-99 — value percentile + recent form vs expectation + trajectory + health */
function warRoomRating(p){const peers=(S.allByPos&&S.allByPos[p.pos])||[];let pctile=50;
 if(peers.length){const better=peers.filter(x=>(x.blend||0)>(p.blend||0)).length;pctile=Math.round((1-better/peers.length)*100);}
 let r=pctile;
 if(S.statsLoaded){const f=recentForm(p);if(f&&f.l3!=null){const exp=valImpliedPPG(p);if(exp>0){const ratio=f.l3/exp;r+=Math.max(-10,Math.min(10,(ratio-1)*20));}}}
 const o=outlook(p);if(o.dir==='up')r+=4;else if(o.dir==='down')r-=5;
 if(isOut(p.inj))r-=15;else if(p.inj)r-=4;
 return Math.max(1,Math.min(99,Math.round(r)));}
function ratingClr(r){return r>=80?'var(--good)':r>=65?'var(--blue)':r>=50?'var(--yellow)':'var(--muted)';}
function rDynasty(){
 const mine=myPlayersSorted();
 const risers=mine.filter(p=>outlook(p).dir==="up");
 const prime=mine.filter(p=>outlook(p).dir==="flat");
 const aging=mine.filter(p=>outlook(p).dir==="down");
 const avgAge=(mine.filter(p=>p.age).reduce((s,p)=>s+p.age,0)/mine.filter(p=>p.age).length)||0;
 const youngVal=mine.filter(p=>p.age&&p.age<=24).reduce((s,p)=>s+p.blend,0);
 const totVal=mine.reduce((s,p)=>s+p.blend,0);
 let html=`<div class="eyebrow">Future Value</div><h1 class="sectitle">Dynasty Outlook</h1><div class="lead">Where every asset sits on its age/value curve — trajectory, prime window, and the window to act. This is how you stay ahead of the market.</div>`;
 html+=`<div class="grid cards" style="margin-bottom:12px"><div class="card"><h3>Avg age</h3><div class="stat num">${avgAge.toFixed(1)}</div></div><div class="card"><h3>Youth (≤24) value</h3><div class="stat num" style="color:var(--green)">${Math.round(youngVal/totVal*100)}%</div></div><div class="card"><h3>Risers</h3><div class="stat num" style="color:var(--green)">${risers.length}</div></div><div class="card"><h3>Sell-window</h3><div class="stat num" style="color:var(--red)">${aging.length}</div></div></div>`;
 // contention window read
 const riseV=risers.reduce((s,p)=>s+p.blend,0),ageV=aging.reduce((s,p)=>s+p.blend,0),primeV=prime.reduce((s,p)=>s+p.blend,0);
 const picks=myPicks().length;const youngPct=Math.round(youngVal/totVal*100);
 const dual=youngPct>=25&&picks>=3&&(primeV+ageV)>=totVal*0.4;
 html+=`<div class="card" style="border-left:4px solid var(--purple);margin-bottom:12px"><div class="big" style="font-size:17px;color:var(--purple)">Contention window: ${dual?"BOTH — now AND 2027-28":youngPct>=40?"2027-28 (building)":"win-now"}</div><div class="reason">${dual?`You're in the rare dual-window spot: a win-now core (your prime + aging studs, ${fmt(primeV+ageV)} in value) <b>and</b> ${youngPct}% of your value in 23-and-unders plus ${picks} picks. <b>The blueprint:</b> contend in 2026 by starting your ceiling, streaming the Goff/Dak QB edge, and adding a bellcow RB — while you build 2027-28 by holding every riser, cashing your aging vets for picks/youth before the curve bends, and hitting on Deep Adds. You don't have to pick a lane — most teams do, and that's your edge.`:`Lean ${youngPct>=40?'toward the future — favor youth and picks, flip win-now vets':'win-now — your value skews present; push chips in while the window is open'}.`}</div></div>`;
 html+=dynastyGroup("↗ Risers — buy/hold, value climbing",risers,"var(--green)","These appreciate while you hold. Don't sell a riser for a flat vet unless it's a true upgrade.");
 html+=dynastyGroup("→ Prime — your win-now core",prime,"var(--blue)","Peak production. Contend around them now; monitor for the first sign of the curve bending.");
 html+=dynastyGroup("↘ Sell-window — aging, cash out",aging,"var(--red)","Value leaks every month you hold. Move into youth/picks while a contender still pays. Tap for packages.");
 return html;
}
function dynastyGroup(title,list,clr,sub){
 if(!list.length)return"";
 list.sort((a,b)=>b.blend-a.blend);
 let h=`<div class="pos-head" style="color:${clr}">${title}</div><div class="reason" style="margin:-4px 0 8px">${esc(sub)}</div><div class="plist">`;
 list.slice(0,14).forEach(p=>{const o=outlook(p);
   h+=`<div class="prow" style="border-left-color:${o.clr}"><div>${posBadge(p.pos)}</div>
    <div><div class="nm"><span class="nmtxt plink" data-pid="${p.id}">${esc(p.name)}</span>${injTag(p.inj)} <span style="color:${o.clr};font-family:var(--dsp);font-weight:700">${o.arrow}</span></div>
    <div class="meta">${teamBadge(p.tm)} Age ${p.age||"?"} · <span style="color:${o.clr}">${esc(o.phase)}</span> · ${esc(o.win)}</div></div>
    <div class="rt"><div class="v">${fmt(p.blend)}</div><div class="rk">${gradePill(p.grade)}</div></div></div>`;
 });
 return h+"</div>";
}

/* ===================== DEEP ADDS (waiver gems) ===================== */
function freeAgents(){
 const rostered=new Set();S.rosters.forEach(r=>r.players.forEach(id=>rostered.add(id)));
 const fa=[];
 for(const id in S.players){const pl=S.players[id];if(!pl.team||pl.team==="FA")continue;if(!["QB","RB","WR","TE"].includes(pl.position))continue;if(rostered.has(id))continue;
   const p=P(id);p.exp=pl.years_exp;fa.push(p);}
 return fa;
}
function rAdds(){
 const fa=freeAgents();
 const scored=fa.map(p=>{const age=p.age||27;const youth=Math.max(0,26-age)*220;const rookie=(p.exp!=null&&p.exp<=1)?1100:0;
   const sleeping=(p.market==null||p.shark>p.market)?600:0;
   const sn=snapOf(p);const snapBonus=sn?(sn.trend==='rising'?1600:sn.recent>=55?700:sn.recent>=35?250:0):0;
   const score=p.shark*0.85+youth+rookie+sleeping+snapBonus;return {...p,score,snap:sn};});
 const stash=scored.filter(p=>((p.age&&p.age<=25)||(p.exp!=null&&p.exp<=1))&&p.shark>=600);
 const rookies=stash.filter(p=>p.exp!=null&&p.exp<=1).sort((a,b)=>b.score-a.score).slice(0,12);
 const risers=stash.filter(p=>!(p.exp!=null&&p.exp<=1)).sort((a,b)=>b.score-a.score).slice(0,14);
 let html=`<div class="eyebrow">Waiver Edge · Future Stashes</div><h1 class="sectitle">💎 Deep Adds</h1><div class="lead">Under-rostered young players to grab <b>before</b> the breakout — the stashes sharp managers find first. Hold on your taxi/bench; don't chase this week's points, chase next year's starter. Add via FAAB/waivers; tap for outlook.</div>`;
 html+=`<div class="pos-head" style="color:var(--green)">🌱 Rookies — taxi/stash <span class="ct">year-1 upside, cheap now</span></div><div class="plist">`;
 if(!rookies.length)html+=`<div class="dim">No notable rookies on waivers right now.</div>`;
 rookies.forEach(p=>html+=addRow(p));
 html+=`</div><div class="pos-head" style="color:var(--blue)">📈 Young risers — pre-breakout <span class="ct">2nd/3rd year, ascending role</span></div><div class="plist">`;
 risers.forEach(p=>html+=addRow(p));
 html+=`</div><div class="help"><b>SNAPS ↗</b> flags players whose snap share is <b>climbing</b> — the real pre-breakout tell, weighted heavily here. Ranked by youth + snap trend + value, not consensus, so hidden gems surface before the field. ${snapsDate()?`Snap data as of ${snapsDate()}.`:''}</div>`;
 return html;
}
function addRow(p){const o=outlook(p);const sn=p.snap||snapOf(p);
 return `<div class="prow" style="border-left-color:${o.clr}"><div>${posBadge(p.pos)}</div>
  <div><div class="nm"><span class="nmtxt plink" data-pid="${p.id}">${esc(p.name)}</span>${injTag(p.inj)} <span style="color:${o.clr};font-family:var(--dsp);font-weight:700">${o.arrow}</span>${sn&&sn.trend==='rising'?' <span class="tag" style="color:var(--green);border:1px solid var(--green);font-size:9px">SNAPS ↗</span>':''}</div>
  <div class="meta">${teamBadge(p.tm)} Age ${p.age||"?"}${p.exp!=null&&p.exp<=1?' · Rookie':''}${sn?' · '+snapTag(p):''} · <span style="color:${o.clr}">${esc(o.phase)}</span></div></div>
  <div class="rt"><div class="v">${fmt(p.shark)}</div><div class="rk">S ${fmt(p.shark)} · M ${p.market!=null?fmt(p.market):'—'}</div></div></div>`;
}

/* ===================== WAIVER GEMS (win-now opportunity) ===================== */
function waiverGems(){
 // only score FAs with a real signal (snap data or a pulse of value) so we don't crunch every scrub
 const fa=freeAgents().filter(p=>snapOf(p)||(p.shark||0)>=700||(p.market||0)>=700);
 const posTh={RB:9,WR:9,TE:6,QB:15};
 return fa.map(p=>{const sn=snapOf(p);const f=S.statsLoaded?recentForm(p):null;const l3=f?f.l3:0,avg=f?f.avg:0;const pr=proj(p.id,p.pos);
   const th=posTh[p.pos]||9;
   const rising=!!(sn&&sn.trend==='rising');
   const role=sn?sn.recent:0;
   const heating=!!(f&&l3>=6&&l3>avg+3);
   // STARTABLE = real recent production (L3) backed by a sustainability signal, not a one-week fluke or raw snap count
   const startable=(l3>=th)&&(rising||role>=45||heating||(pr!=null&&pr>=th*0.6));
   // WATCH = opportunity climbing (snaps rising) with a foundation or youth, production not there yet
   const watch=rising&&!startable&&(role>=40||(p.age&&p.age<=25));
   // score: production first, opportunity second (snaps help but can't carry a non-producer)
   let s=l3*9+(pr!=null?pr*1.5:0)+(heating?30:0)+(rising?30+Math.min(role,80)*0.4:(sn?Math.min(role,80)*0.15:0));
   return {...p,s,sn,f,l3,avg,pr,heating,rising,role,startable,watch};
 }).filter(p=>p.startable||p.watch);
}
function gemWhy(p){const bits=[];
 if(p.sn&&p.sn.trend==='rising')bits.push(`snaps climbing to <b>${p.sn.recent}%</b> — carving out a real role`);
 else if(p.sn&&p.sn.recent>=55)bits.push(`locked into <b>${p.sn.recent}%</b> of snaps`);
 if(p.heating)bits.push(`<b>L3 ${p.l3}</b> ppg, well above his ${p.avg} season line — producing now`);
 else if(p.l3>=( {RB:9,WR:9,TE:6,QB:15}[p.pos]||9))bits.push(`<b>L3 ${p.l3}</b> ppg — startable right now`);
 if(p.pr!=null&&!bits.length)bits.push(`projected <b>${p.pr}</b> this week`);
 if(!bits.length)bits.push(`on the radar — opportunity ticking up`);
 return bits.join(' · ')+'.';}
function gemRow(p){const sn=p.sn;
 return `<div class="prow" style="border-left-color:var(--${p.pos})"><div>${posBadge(p.pos)}</div>
  <div style="min-width:0"><div class="nm"><span class="nmtxt plink" data-pid="${p.id}">${esc(p.name)}</span>${injTag(p.inj)}${sn&&sn.trend==='rising'?' <span class="tag" style="color:var(--green);border:1px solid var(--green);font-size:9px">SNAPS ↗</span>':''}${p.heating?' <span class="tag" style="color:var(--yellow);border:1px solid var(--yellow);font-size:9px">🔥 HEATING</span>':''}</div>
  <div class="meta">${teamBadge(p.tm)} Age ${p.age||"?"}${sn?' · '+snapTag(p):''}${p.pr!=null?' · proj '+p.pr:''}</div>
  <div class="reason" style="margin-top:2px">${gemWhy(p)}</div></div>
  <div class="rt"><div class="v" style="color:var(--blue)">${p.l3||'—'}</div><div class="rk">L3 ppg</div></div></div>`;}
function rGems(){
 let html=`<div class="eyebrow">Waiver Edge · Win-Now</div><h1 class="sectitle">💎 Waiver Gems</h1><div class="lead">Free agents whose <b>role or production just spiked</b> — ranked by opportunity, not name value. A gem isn't the best name left on waivers; it's the guy about to break out before the league notices. Add via FAAB/waivers; tap any name for the full data.</div>`;
 if(!S.statsLoaded){loadStatsAll().then(()=>{if(CUR==="waivers")paint();});html+=`<div class="help">Loading live snaps, recent form &amp; matchups…</div>`;}
 const gems=waiverGems();
 const startable=gems.filter(p=>p.startable).sort((a,b)=>(b.l3-a.l3)||(b.s-a.s)).slice(0,12);
 const watch=gems.filter(p=>!p.startable&&p.watch).sort((a,b)=>b.s-a.s).slice(0,10);
 html+=`<div class="pos-head" style="color:var(--green)">⚡ Startable now <span class="ct">producing or projected to — plug in this week</span></div><div class="plist">`;
 if(!startable.length)html+=`<div class="dim">No clear plug-and-play FAs this week — check the breakout watch below.</div>`;
 startable.forEach(p=>html+=gemRow(p));
 html+=`</div>`;
 if(watch.length){html+=`<div class="pos-head" style="color:var(--blue)">📈 Breakout watch <span class="ct">snaps climbing — grab before the production shows up</span></div><div class="plist">`;
   watch.forEach(p=>html+=gemRow(p));html+=`</div>`;}
 html+=`<div class="help"><b>SNAPS ↗</b> = snap share climbing (the pre-breakout tell). <b>🔥 HEATING</b> = last-3 scoring well above his season line. The blue number is <b>L3 ppg</b> (last-3 average in your scoring). Ranked by opportunity + production, so role changes surface before the waiver run. ${snapsDate()?`Snaps as of ${snapsDate()}.`:''} For young long-term stashes, see <b>Deep Adds</b>.</div>`;
 return html;
}

/* ===================== SEASON TRENDS + SCHEDULE ===================== */
async function loadAllWeeks(){if(S.allWeeksLoaded)return;const max=S.regWeeks||14;
 for(let w=1;w<=max;w++){if(!S.matchByWeek[w]){try{S.matchByWeek[w]=await gj(`${B}/league/${CFG.LID}/matchups/${w}`);}catch(e){S.matchByWeek[w]=[];}}}
 S.allWeeksLoaded=true;}
function myWeekEntry(w){const d=S.matchByWeek[w];return d?d.find(m=>m.roster_id===CFG.MYRID)||null:null;}
function avg3(a){return a.length?a.reduce((x,y)=>x+y,0)/a.length:0;}
function ptsBoom(pos){return pos==="QB"?22:15;}
function ptsBust(pos){return pos==="QB"?12:6;}
function rTrends(){
 if(!S.allWeeksLoaded){loadAllWeeks().then(()=>{if(CUR==="trends")paint();});return `<div class="eyebrow">Season</div><h1 class="sectitle">Season Trends</h1><div class="loading" style="min-height:30vh"><div class="spinner"></div><div>Loading every week…</div></div>`;}
 const played=[];for(let w=1;w<=S.week;w++){const e=myWeekEntry(w);if(e&&(e.points||0)>0)played.push(w);}
 const series={};played.forEach(w=>{const e=myWeekEntry(w);if(!e)return;const pp=e.players_points||{};Object.keys(pp).forEach(id=>{(series[id]=series[id]||[]).push({w,pts:Math.round((pp[id]||0)*10)/10});});});
 let html=`<div class="eyebrow">Season · Weeks ${played[0]||1}–${played[played.length-1]||S.week}</div><h1 class="sectitle">Season Trends</h1><div class="lead">Week-by-week for your guys — average, boom/bust rate, and who's heating up or cooling off. Your edge for sell-high / buy-low timing. Tap a name.</div>`;
 const focus=me().players.map(P).filter(p=>series[p.id]&&series[p.id].length>=2&&p.blend>=1500).sort((a,b)=>b.blend-a.blend).slice(0,18);
 if(!focus.length)return html+`<div class="help">Not enough game data yet this season.</div>`;
 html+=`<div class="plist">`;
 focus.forEach(p=>{const s=series[p.id].sort((a,b)=>a.w-b.w);const vals=s.map(x=>x.pts);
   const avg=Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*10)/10;
   const boom=vals.filter(v=>v>=ptsBoom(p.pos)).length,bust=vals.filter(v=>v<=ptsBust(p.pos)).length;
   const last3=vals.slice(-3),prior=vals.slice(0,-3);const l3=avg3(last3),pr=avg3(prior);
   const trend=prior.length?(l3>pr*1.18?'↗ hot':l3<pr*0.82?'↘ cold':'→ steady'):'→ new';
   const tclr=trend.indexOf('↗')>=0?'var(--green)':trend.indexOf('↘')>=0?'var(--red)':'var(--muted)';
   const spark=vals.map(v=>v>=ptsBoom(p.pos)?'▰':v<=ptsBust(p.pos)?'▁':'▪').join('');
   const con=bust===0&&boom>=vals.length*0.4?'Reliable':boom>=vals.length*0.4&&bust>=vals.length*0.3?'Boom/bust':bust>=vals.length*0.4?'Shaky':'Steady';
   html+=`<div class="prow" style="border-left-color:var(--${p.pos})"><div>${posBadge(p.pos)}</div>
    <div><div class="nm"><span class="nmtxt plink" data-pid="${p.id}">${esc(p.name)}</span> <span style="color:${tclr};font-family:var(--dsp);font-weight:700;font-size:12px">${trend}</span></div>
    <div class="meta">${boom} boom / ${bust} bust · ${con} <span class="dim" style="letter-spacing:2px;color:var(--blue)">${spark}</span></div></div>
    <div class="rt"><div class="v" style="color:var(--blue)">${avg}</div><div class="rk">avg/wk</div></div></div>`;
 });
 html+=`</div><div class="help">▰ boom (15+ / QB 22+) · ▪ ok · ▁ bust (single digits). "Hot/cold" = last 3 weeks vs earlier. Sell a cooling vet high; buy a heating young guy before the market moves.</div>`;
 return html;
}
function teamPower(r){return (r.rec.w*130)+(r.rec.pf*0.55)+(r.total/55);}
function rSchedule(){
 if(!S.allWeeksLoaded){loadAllWeeks().then(()=>{if(CUR==="schedule")paint();});return `<div class="eyebrow">Road ahead</div><h1 class="sectitle">Rest-of-Season Schedule</h1><div class="loading" style="min-height:30vh"><div class="spinner"></div><div>Loading the full schedule…</div></div>`;}
 const maxW=S.regWeeks||14;const avgPow=S.rosters.reduce((s,r)=>s+teamPower(r),0)/S.rosters.length;
 function remOpp(rid){const opps=[];for(let w=S.week;w<=maxW;w++){const d=S.matchByWeek[w];if(!d||!d.length)continue;const mine=d.find(m=>m.roster_id===rid);if(!mine)continue;const opp=d.find(m=>m.matchup_id===mine.matchup_id&&m.roster_id!==rid);if(opp)opps.push({w,rid:opp.roster_id});}return opps;}
 const myOpps=remOpp(CFG.MYRID);
 const sos=S.rosters.map(r=>{const o=remOpp(r.rid);const ap=o.length?o.reduce((s,x)=>s+teamPower(S.rById[x.rid]),0)/o.length:0;return {...r,sos:ap,games:o.length};}).sort((a,b)=>a.sos-b.sos);
 let html=`<div class="eyebrow">Weeks ${S.week}–${maxW}</div><h1 class="sectitle">Rest-of-Season Schedule</h1><div class="lead">Who's got the easy road to the playoffs and who's walking into a buzzsaw. Your slate first, then everyone's strength-of-schedule.</div>`;
 html+=`<div class="pos-head" style="color:var(--blue)">Your remaining games</div><div class="plist">`;
 if(!myOpps.length)html+=`<div class="dim">No scheduled games remaining.</div>`;
 myOpps.forEach(o=>{const opp=S.rById[o.rid];const pw=teamPower(opp);const lean=pw<avgPow*0.9?'Favored':pw>avgPow*1.1?'Tough':'Toss-up';const clr=lean==='Favored'?'var(--green)':lean==='Tough'?'var(--red)':'var(--yellow)';
   html+=`<div class="prow" style="border-left-color:${clr}"><div style="font-family:var(--dsp);font-weight:700;color:var(--muted);text-align:center;font-size:13px">W${o.w}</div>
    <div><div class="nm">${esc(opp.team)}</div><div class="meta">${opp.rec.w}-${opp.rec.l} · val #${opp.valrank}</div></div>
    <div class="rt"><div class="v" style="color:${clr};font-size:14px">${lean}</div></div></div>`;
 });
 html+=`</div><div class="pos-head" style="color:var(--muted)">Strength of schedule — easiest first</div><div class="tblwrap"><table><thead><tr><th>#</th><th>Team</th><th>Left</th><th>Road</th></tr></thead><tbody>`;
 sos.forEach((r,i)=>{const mine=r.rid===CFG.MYRID;const rel=avgPow?r.sos/avgPow:1;const tag=rel<0.95?'Easy':rel>1.05?'Hard':'Avg';const clr=tag==='Easy'?'var(--green)':tag==='Hard'?'var(--red)':'var(--yellow)';
   html+=`<tr style="${mine?'box-shadow:0 0 0 1px var(--blue) inset':''}"><td class="num">${i+1}</td><td>${esc(r.team)}${mine?' <span class="tag t-hold">YOU</span>':''}</td><td class="num">${r.games}</td><td style="color:${clr}">${tag}</td></tr>`;
 });
 html+=`</tbody></table></div><div class="help">Road = average power rating of remaining opponents. An easy slate is a real stretch-run edge — weigh it when deciding whether to buy for a playoff push.</div>`;
 // schedule luck
 const exp=expectedWins();
 const luck=S.rosters.map(r=>({...r,exp:exp[r.rid]||0,luck:r.rec.w-(exp[r.rid]||0)})).sort((a,b)=>b.luck-a.luck);
 html+=`<div class="pos-head" style="color:var(--muted)">⚖️ Schedule luck — expected vs actual wins</div><div class="reason" style="margin:-4px 0 8px">Expected wins = your all-play record (how you'd do vs the whole league each week). Big gap = luck, not skill.</div><div class="tblwrap"><table><thead><tr><th>Team</th><th>Actual W</th><th>Exp W</th><th>Luck</th></tr></thead><tbody>`;
 luck.forEach(r=>{const mine=r.rid===CFG.MYRID;const lk=Math.round(r.luck*10)/10;const clr=lk>=1?'var(--green)':lk<=-1?'var(--red)':'var(--muted)';
   html+=`<tr style="${mine?'box-shadow:0 0 0 1px var(--blue) inset':''}"><td>${esc(r.team)}${mine?' <span class="tag t-hold">YOU</span>':''}</td><td class="num">${r.rec.w}</td><td class="num">${r.exp.toFixed(1)}</td><td class="num" style="color:${clr}">${lk>=0?'+':''}${lk}</td></tr>`;});
 html+=`</tbody></table></div><div class="help">Negative luck = you've scored like a better record than you own (unlucky scheduling) — positive regression is coming. Positive luck = winning close ones you might not sustain.</div>`;
 return html;
}

/* ===================== NAV / BOOT ===================== */
const RENDER={dash:rDash,roster:rRoster,picks:rPicks,grade:rGrade,needs:rNeeds,alerts:rAlerts,dynasty:rDynasty,sitstart:rSit,matchups:rMatch,winprob:rWinProb,trends:rTrends,waivers:rGems,finder:rFinder,tradechart:rTradeChart,project:rProject,breakdown:rBreakdown,radar:rRadar,values:rValues,analyzer:rAnalyzer,tracker:rTracker,adds:rAdds,power:rPower,odds:rOdds,rivals:rRivals,schedule:rSchedule,rankings:rRank,stats:rStats,advice:rAdvice,ai:rAI,mega:rMega};
let CUR="dash";
const NAV=[
 ["⭐ START HERE",[["dash","Dashboard"],["sitstart","Sit / Start"],["odds","Championship Sim"]]],
 ["MY TEAM",[["roster","Roster"],["grade","Team Grade"],["needs","Overall Needs"],["dynasty","Dynasty Outlook"],["project","3–5 Yr Projections ★"],["picks","Draft Picks"]]],
 ["THIS WEEK",[["breakdown","Matchup Breakdown ★"],["alerts","Lineup Alerts"],["matchups","Weekly Matchups"],["winprob","Win Probability"],["waivers","Waiver Gems ★"],["trends","Season Trends"]]],
 ["TRADES",[["finder","Trade Finder ★"],["tradechart","Trade Chart 📊"],["analyzer","Trade Analyzer"],["radar","Buy-Low / Sell-High"],["adds","Deep Adds"],["values","Trade Values"],["tracker","Trade Tracker"]]],
 ["LEAGUE",[["power","Power Rankings"],["schedule","Schedule & Luck"],["rivals","Rival Explorer"],["stats","Standings"],["rankings","Player Rankings"]]],
 ["SMART",[["mega","🦈 MegaClaude ★"],["advice","Advice"],["ai","AI Assistant"]]]
];
const NAVLABEL={};NAV.forEach(([g,items])=>items.forEach(([v,l])=>NAVLABEL[v]=l));
function buildMenu(){const mn=document.getElementById("navmenu");if(!mn)return;
 mn.innerHTML=NAV.map(([g,items])=>`<div class="navgroup">${g}</div>`+items.map(([v,l])=>`<button class="navitem${v===CUR?' cur':''}" data-nav="${v}">${l}</button>`).join("")).join("");}
function setNavOpen(open){const btn=document.getElementById("navbtn"),mn=document.getElementById("navmenu"),ch=document.getElementById("navchev");
 if(!btn||!mn)return;mn.hidden=!open;btn.setAttribute("aria-expanded",open?"true":"false");if(ch)ch.textContent="▾";}
function toggleNav(){const mn=document.getElementById("navmenu");setNavOpen(mn?mn.hidden:true);}
function paint(){try{$("#app").innerHTML=RENDER[CUR]();}catch(e){$("#app").innerHTML=`<div class="help" style="border-color:#521d25">Something hiccuped rendering <b>${CUR}</b>: ${esc(e.message)}. Try another tab or reload.</div>`;console.error(e);}}
function go(v){CUR=v;const lbl=document.getElementById("navlabel");if(lbl)lbl.textContent=NAVLABEL[v]||v;buildMenu();setNavOpen(false);location.hash=v;paint();window.scrollTo(0,0);}
function togg(side,id){const arr=TA[side];const i=arr.indexOf(id);if(i>=0)arr.splice(i,1);else arr.push(id);paint();}
window.go=go;window.paint=paint;window.togg=togg;window.toggleNav=toggleNav;window.aiAsk=aiAsk;window.aiAskText=aiAskText;window.TA=TA;window.VST=VST;window.RK=RK;window.STS=STS;

async function boot(){
 try{
   await load();
   $("#livechip").hidden=false;
   $("#modechip").textContent=CFG.posture;
   $("#subnote").innerHTML=`Live · Week ${S.week} ${S.season} · ${me().team} ${me().rec.w}-${me().rec.l} · data: Sleeper + FantasyCalc`;
   $("#foot").innerHTML=`Pocket Aces War Room · live from Sleeper (rosters, scores, trades, projections, picks) + FantasyCalc market values · values are a market-led blend (80% live market + 20% Shark model) · refreshes every load`;
   const h=(location.hash||"").replace("#","");if(RENDER[h])CUR=h;
   const lbl=document.getElementById("navlabel");if(lbl)lbl.textContent=NAVLABEL[CUR]||"Dashboard";
   buildMenu();
   const navbtn=document.getElementById("navbtn");if(navbtn)navbtn.addEventListener("click",e=>{e.stopPropagation();toggleNav();});
   const navmenu=document.getElementById("navmenu");if(navmenu)navmenu.addEventListener("click",e=>{const it=e.target.closest("[data-nav]");if(it)go(it.getAttribute("data-nav"));});
   document.addEventListener("click",e=>{const w=e.target.closest(".navwrap");if(!w){const mn=document.getElementById("navmenu");if(mn&&!mn.hidden)setNavOpen(false);}});
   document.getElementById("app").addEventListener("click",e=>{const el=e.target.closest("[data-pid]");if(el){e.preventDefault();openPlayer(el.getAttribute("data-pid"));}});
   const modalEl=document.getElementById("modal");if(modalEl)modalEl.addEventListener("click",e=>{if(e.target===modalEl)closeModal();});
   document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();setNavOpen(false);}});
   window.addEventListener("hashchange",()=>{const v=(location.hash||"").replace("#","");if(RENDER[v]&&v!==CUR){go(v);}});
   paint();
   // warm up stats/schedule/DvP in the background so drill-downs are instant
   loadStatsAll().then(()=>{if(["sitstart","dash"].includes(CUR))paint();});
   // game-day auto-refresh: live scores every 60s while the tab is open
   setInterval(async()=>{try{
     const mm=await gj(`${B}/league/${CFG.LID}/matchups/${S.week}`);
     if(Array.isArray(mm)&&mm.length){S.matchups=mm;S.matchByWeek[S.week]=mm;}
     const lc=$("#livechip");if(lc)lc.innerHTML='<i></i>LIVE · '+new Date().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});
     if((CUR==="matchups"&&MW.w===S.week)||CUR==="dash"||CUR==="winprob")paint();
   }catch(e){}},60000);
 }catch(e){
   $("#app").innerHTML=`<div class="help" style="border-color:#521d25"><b>Couldn't load live data.</b> ${esc(e.message)}<br>Sleeper or FantasyCalc may be briefly unreachable — reload in a moment.</div>`;
   console.error(e);
 }
}
boot();
