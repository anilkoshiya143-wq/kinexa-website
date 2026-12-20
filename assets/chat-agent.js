(()=>{if(window.__kinexaChat)return;window.__kinexaChat=1;
const PHONE='(972) 777-4104',JANE='https://kinexapt.janeapp.com/locations/kinexa-physical-therapy/book';
const css=`#kxBtn{position:fixed;right:16px;bottom:76px;z-index:9999;background:#0b3d91;color:#fff;border:2px solid #d4af37;border-radius:999px;padding:12px 18px;font:600 15px system-ui;box-shadow:0 8px 24px #0004;cursor:pointer}
#kxBox{position:fixed;right:16px;bottom:128px;z-index:9999;width:min(360px,calc(100vw - 24px));right:12px;max-height:calc(100dvh - 142px);box-sizing:border-box;display:none;flex-direction:column;background:#fff;color:#14213d;border-radius:16px;box-shadow:0 16px 48px #0005;overflow:hidden;font:15px system-ui}
#kxBox.open{display:flex}#kxHead{background:#0b3d91;color:#fff;padding:12px 16px;font-weight:700;display:flex;justify-content:space-between;align-items:flex-start;gap:12px}#kxClose{background:transparent;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:0 2px}#kxHead small{display:block;font-weight:400;opacity:.9}
#kxMsgs{padding:12px;overflow:auto;display:flex;flex-direction:column;gap:8px;min-height:0}.kxM{background:#eef3fb;padding:9px 11px;border-radius:12px;max-width:90%}.kxU{align-self:flex-end;background:#fff3cd}
.kxQ{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px}.kxQ button{border:1px solid #0b3d91;color:#0b3d91;background:#fff;border-radius:999px;padding:7px 10px;cursor:pointer}
#kxForm{border-top:1px solid #ddd;padding:10px;display:flex;gap:6px}#kxIn{flex:1;padding:10px;border:1px solid #bbb;border-radius:10px}#kxForm button{background:#d4af37;border:0;border-radius:10px;padding:10px 14px;font-weight:700;cursor:pointer}
.kxLead{display:none;flex-direction:column;gap:8px;padding:12px;border-top:1px solid #ddd;overflow:auto;min-height:0}.kxLead.open{display:flex}.kxLead input:not([type=checkbox]),.kxLead select{box-sizing:border-box;width:100%;height:auto;margin:0;padding:10px 12px;border:1px solid #bbb;border-radius:10px;background:#fff;color:#14213d;font:15px/1.3 system-ui}.kxLead label{display:flex;align-items:flex-start;gap:8px;margin:2px 0;font:13px/1.35 system-ui;color:#334155;cursor:pointer}.kxLead input[type=checkbox]{flex:0 0 auto;width:18px;height:18px;margin:0;accent-color:#0b3d91}.kxLead button{background:#0b3d91;color:#fff;border:0;padding:11px;border-radius:10px;font:700 15px system-ui;cursor:pointer}.kxLead .kxSmall{font:12px/1.35 system-ui;color:#64748b}.kxLead .kxBack{background:none;color:#0b3d91;padding:2px;font:600 13px system-ui;text-decoration:underline}#kxBox.booking .kxQ{display:none}#kxBox.booking #kxMsgs{flex:1 1 150px;min-height:130px;max-height:none}#kxBox.booking .kxLead{flex:0 1 auto;max-height:54%;gap:6px;padding:10px 12px}#kxBox.booking .kxLead input:not([type=checkbox]),#kxBox.booking .kxLead select{padding:8px 11px}
@media(min-width:768px){#kxBtn{bottom:20px}#kxBox{bottom:76px}}`;
const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
document.body.insertAdjacentHTML('beforeend',`<button id="kxBtn" aria-label="Chat with Kinexa">💬 Chat / Book</button>
<div id="kxBox" role="dialog" aria-label="Kinexa chat"><div id="kxHead"><div>Kinexa Physical Therapy<small>Ask a question or request an appointment</small></div><button id="kxClose" aria-label="Close chat">×</button></div>
<div id="kxMsgs"></div><div class="kxQ">${['Book appointment','Insurance?','Hours & location','Services','In-home PT?','Free consultation'].map(q=>`<button>${q}</button>`).join('')}</div>
<form class="kxLead" id="kxLead"><input name="name" placeholder="Your name" autocomplete="name" required><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="Phone (with area code)" required><select name="area" required><option value="" disabled selected>Where does it hurt?</option><option>Knee</option><option>Hip</option><option>Shoulder</option><option>Back / neck</option><option>Balance / vertigo</option><option>Other</option></select><select name="setting" required><option value="" disabled selected>Clinic or in-home?</option><option>Clinic</option><option>In-home</option></select><label><input type="checkbox" name="ok" required><span>General booking request only — no medical details.</span></label><div class="kxSmall">Name/phone are used only to call you back. <a href="/privacy-policy">Privacy Policy</a>.</div><button>Request callback</button><button type="button" class="kxBack" id="kxBack">Ask a question instead</button><div id="kxLeadMsg"></div></form>
<form id="kxForm"><input id="kxIn" placeholder="Type your question…" autocomplete="off"><button>Send</button></form></div>`);
const box=document.getElementById('kxBox'),msgs=document.getElementById('kxMsgs'),lead=document.getElementById('kxLead');
const add=(t,u)=>{const d=document.createElement('div');d.className='kxM'+(u?' kxU':'');d.innerHTML=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight};
add(`<small>Privacy: general info only, not medical advice. Please don't share detailed health information here. Name/phone are used only to call you back. <a href="/privacy-policy">Privacy Policy</a>. Emergency? Call 911.</small>`);
add(`Hi! I can help with booking, insurance, hours and services. Call <a href="tel:+19727774104">${PHONE}</a> anytime.`);
document.getElementById('kxBtn').onclick=()=>{box.classList.toggle('open');try{gtag('event','chat_open')}catch(e){}};
document.getElementById('kxClose').onclick=()=>box.classList.remove('open');
document.getElementById('kxBack').onclick=()=>{lead.classList.remove('open');box.classList.remove('booking')};
function answer(q){q=q.toLowerCase();add(q,true);
 if(/chest pain|heart attack|can'?t breathe|cannot breathe|shortness of breath|stroke|face droop|slurred|sudden weakness|numb.*(face|arm|leg)|faint|unconscious|seizure|severe bleeding|suicid|kill myself|overdose|bowel|bladder|cauda|saddle|fever.*back|back.*fever|major trauma|car accident.*(severe|bleed|unconscious)|broken bone.*(deform|bleed)|emergency/.test(q)){add(`<strong>This may be an emergency — call 911 now</strong> or go to the nearest emergency room. Do not wait for a callback. If you are with someone, ask them to stay with you.`);return}
 if(/(first|earliest|next|soonest).*(appointment|available|opening|slot)|when.*(available|appointment|come in|see me)|how soon|appointment.*(today|tomorrow|available)/.test(q)){add(`Same-day appointments are often available, including weekends. I can't see the live calendar here, so for the exact first opening <a href="${JANE}" target="_blank" rel="noopener">book on Jane</a> or call <a href="tel:+19727774104">${PHONE}</a>. Want us to call you back instead? Tap Book appointment.`);return}
 if(/book|appointment|schedule|callback|consult/.test(q)){lead.classList.add('open');box.classList.add('booking');add(`Great — add your name and phone below and we'll call you back. Or <a href="${JANE}" target="_blank" rel="noopener">book on Jane</a>.`);return}
 if(/insurance|medicare|bcbs|blue|united|uhc|cost|price|pay/.test(q)){add(`We're in network with Medicare, Blue Cross Blue Shield of Texas and UnitedHealthcare, and offer self-pay. Call ${PHONE} and we'll verify your benefits before your first visit.`);return}
 if(/hour|open|location|address|where|when/.test(q)){add(`Suite 106, 1905 W 15th St, Plano, TX 75075. Mon–Fri 7 AM–7 PM, same-day appointments available including weekends.`);return}
 if(/home|house|drive/.test(q)){add(`Yes — courtesy in-home PT if you can't drive, billed as outpatient PT, then continue in clinic with the same therapist.`);return}
 if(/referral|doctor.*order/.test(q)){add(`No referral needed to start in most cases. Call ${PHONE} and we'll check your plan.`);return}
 if(/back|sciatica|disc/.test(q)){add(`Yes, we treat back pain and sciatica one-on-one — assessment first, then manual therapy, McKenzie-based exercise and a home program. No referral needed to start. Want me to book a free 15-minute consultation? Tap Book appointment.`);return}
 if(/neck|headache/.test(q)){add(`Yes, we treat neck pain one-on-one with manual therapy and targeted exercise. Want a free 15-minute consultation? Tap Book appointment.`);return}
 if(/knee/.test(q)){add(`Yes — knee pain and knee replacement rehab is a specialty: strength, bending/straightening, walking and stairs, one-on-one with Dr. Koshiya. Tap Book appointment to start.`);return}
 if(/hip/.test(q)){add(`Yes — hip pain and hip replacement rehab, including in-home PT after surgery until you can drive, then clinic with the same therapist. Tap Book appointment.`);return}
 if(/shoulder|rotator|frozen/.test(q)){add(`Yes, we treat shoulder pain, rotator cuff and frozen shoulder one-on-one. Tap Book appointment for a free 15-minute consultation.`);return}
 if(/balance|fall|vertigo|dizz/.test(q)){add(`Yes — balance/fall prevention and vestibular (vertigo) rehab. Tap Book appointment or call ${PHONE}.`);return}
 if(/parkinson/.test(q)){add(`Yes — LSVT BIG-based Parkinson's rehab, one-on-one. Tap Book appointment to talk first.`);return}

 const areas=[
 [/ankle|foot|heel|plantar|achilles|toe/,'foot/ankle pain, plantar fasciitis and Achilles issues','manual therapy, calf/foot strengthening, balance and gait training'],
 [/elbow|tennis|golfer/,'elbow pain including tennis/golfer elbow','load management, grip/forearm strengthening and manual therapy'],
 [/wrist|hand|finger|carpal/,'wrist/hand pain','mobility, grip strengthening and ergonomic advice'],
 [/jaw|tmj|face/,'jaw/TMJ pain','gentle mobility, posture and neck treatment'],
 [/groin|pelvic|pelvis/,'groin/pelvic pain','hip/core strengthening and movement retraining'],
 [/thigh|hamstring|quad|calf|shin|leg pain/,'leg muscle pain and strains','progressive strengthening, flexibility and return-to-activity training'],
 [/arm|bicep|tricep|forearm/,'arm pain','strengthening, mobility and load management'],
 [/chest|rib|thoracic|upper back|mid back/,'upper/mid-back and rib pain','thoracic mobility, posture, breathing and strengthening'],
 [/tailbone|coccyx|sacrum|si joint|sacroiliac/,'tailbone/SI joint pain','pelvic/hip strengthening, manual therapy and sitting strategies'],
 [/arthritis|joint pain|stiff/,'arthritis and joint stiffness','strengthening around the joint, mobility and activity pacing'],
 [/sprain|strain|tendon|ligament|acl|meniscus|tear/,'sprains, strains and tendon/ligament injuries','rehab progression, strength, balance and return-to-sport testing'],
 [/surgery|post.?op|replacement|fracture|broken/,'post-surgical rehab','range of motion, strength, walking/stairs and milestone-based progression, in clinic or in-home first if you cannot drive'],
 [/stroke|neuro|ms |multiple sclerosis|weakness/,'neurological rehab','strength, balance, gait and functional training'],
 [/pregnan|postpartum|post.?partum/,'pregnancy/postpartum pain','safe strengthening, posture and pelvic/core work'],
 [/work|desk|posture|ergonomic/,'work/desk-related pain','posture, ergonomics, mobility and strengthening'],
 [/sport|running|pickleball|golf|tennis(?! elbow)/,'sports injuries','sport-specific strength, agility and return-to-play progression'],
 [/dry needl/,'dry needling (when clinically appropriate)','combined with exercise and manual therapy, never as the only treatment'],
 [/cupping|graston|iastm|scraping|tape|taping|manual|massage|stretch|mckenzie|mulligan/,'manual therapy, IASTM/Graston, cupping, taping, McKenzie and Mulligan approaches','always paired with exercise so results last'],
 [/exercise|home program|strength|mobility|flexib/,'therapeutic exercise and home programs','built for your body and progressed one-on-one'],
 [/pain|hurt|ache|sore|injur|physical therapy|pt\b|therapy|treatment|help.*(walk|move|stand|sit|sleep)/,'pain and movement problems across the body','a one-on-one assessment first, then manual therapy + targeted exercise + home program']];
 for(const [re,what,how] of areas){if(re.test(q)){add(`Yes — we treat ${what} one-on-one with Dr. Koshiya, DPT: ${how}. No referral needed to start, free 15-minute consultation available. Tap Book appointment or call ${PHONE}. <br><small>General info only, not medical advice. Seek urgent care for chest pain, sudden weakness, loss of bowel/bladder control, fever with back pain, or pain after major trauma.</small>`);return}}
 if(/service|treat|sport/.test(q)){add(`One-on-one care with Dr. Koshiya, DPT: knee/hip replacement and post-surgical rehab, back/neck/shoulder pain, sports injuries, balance, vertigo and Parkinson's LSVT BIG. Free 15-minute consultation available.`);return}
 add(`I can help with booking, insurance, hours, location and services — or call us at <a href="tel:+19727774104">${PHONE}</a>.`)}
document.querySelectorAll('.kxQ button').forEach(b=>b.onclick=()=>answer(b.textContent));
document.getElementById('kxForm').onsubmit=e=>{e.preventDefault();const i=document.getElementById('kxIn');if(i.value.trim())answer(i.value.trim());i.value=''};
lead.onsubmit=e=>{e.preventDefault();const f=lead,m=document.getElementById('kxLeadMsg'),nm=f.name.value.trim(),ph=f.phone.value.trim();
 if(!nm||ph.replace(/\D/g,'').length<10){m.textContent='Please add name + phone with area code.';return}
 m.textContent='Sending…';
 fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:'fd62606a-731f-4b93-a3fe-a24d7db3a60b',subject:'Chat appointment request: '+nm,from_name:'Kinexa website chat',name:nm,phone:ph,'Where does it hurt':f.area.value,'Preferred setting':f.setting.value,Page:location.href})})
 .then(r=>r.json()).then(j=>{if(!j.success)throw 0;m.textContent=`Thank you, ${nm.split(' ')[0]}! We'll call you back. Need us sooner? ${PHONE}`;try{gtag('event','chat_lead');gtag('event','generate_lead',{method:'chat'})}catch(e){}f.reset()})
 .catch(()=>{m.innerHTML=`Didn't go through — please call <a href="tel:+19727774104">${PHONE}</a>.`})};
})();
