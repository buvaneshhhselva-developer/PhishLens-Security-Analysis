(() => {
const $=id=>document.getElementById(id), KEY='phishlens_history_v1';let history=[];try{history=JSON.parse(localStorage.getItem(KEY)||'[]')}catch{history=[]}
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const risk=s=>s>=75?'Critical':s>=50?'High':s>=25?'Medium':'Low';
function assess(type,subject,rules){let score=Math.min(100,rules.filter(x=>x[0]).reduce((a,x)=>a+x[3],0));let r={id:Date.now()+Math.random(),type,subject,score,risk:risk(score),hits:rules.filter(x=>x[0]).map(x=>({name:x[1],why:x[2]})),time:new Date().toISOString()};history.unshift(r);history=history.slice(0,100);try{localStorage.setItem(KEY,JSON.stringify(history))}catch{};render();showResult(type,r)}
function urlRules(v){let p;try{p=new URL(v)}catch{};return[
[!p,'URL could not be parsed','Enter a complete URL.',12],
[p&&p.protocol!=='https:','No HTTPS scheme','The address does not use HTTPS. This alone does not prove phishing.',12],
[p&&/^\d{1,3}(\.\d{1,3}){3}$/.test(p.hostname),'IP address used as host','A numeric IP is used instead of a conventional domain.',24],
[p&&p.hostname.includes('xn--'),'Punycode domain','Internationalized domain label deserves careful review.',20],
[p&&p.hostname.split('.').length>=5,'Many hostname labels','The host contains multiple dot-separated labels.',10],
[v.length>120,'Unusually long URL','Long addresses can obscure the meaningful destination.',10],
[(v.match(/%[0-9a-f]{2}/gi)||[]).length>=4,'Encoded characters','Several percent-encoded characters appear in the URL.',8],
[p&&/bit\.ly|tinyurl\.com|t\.co|is\.gd|cutt\.ly/i.test(p.hostname),'URL shortener','Shortened URLs hide their final destination.',18],
[p&&/login|verify|secure|account|password|signin/i.test(p.pathname+p.search),'Sensitive-action wording','Account or credential-related wording appears.',8],
[p&&/https?:\/\//i.test(p.search),'Nested URL in query','A URL appears inside the query string.',10]
]}
function emailRules(v){let patterns=[
[/urgent|immediately|act now|within 24 hours|final warning|suspend(ed)?|account will be closed/i,'Urgency or threat language','Pressure can discourage careful verification.',18],
[/password|passcode|one[- ]time password|\botp\b|security code|pin number/i,'Credential or code request','Do not disclose passwords or one-time codes by email.',28],
[/click here|verify your account|confirm your identity|sign in now|login now/i,'Action-oriented link language','The message urges the reader to follow a link.',14],
[/gift card|wire transfer|cryptocurrency|bitcoin|payment details|bank details/i,'Payment request','Unexpected financial requests need independent verification.',18],
[/you have won|congratulations|prize|free reward/i,'Unexpected reward language','Unsolicited rewards can be used as lures.',14],
[/dear customer|dear user|valued customer/i,'Generic greeting','A generic greeting is a weak signal when combined with others.',6],
[/attachment|open the file|enable macros|download the document/i,'Attachment instruction','Unexpected files and macro requests may be risky.',16],
[/(https?:\/\/|www\.)[^\s]+/i,'URL present','Unexpected message links should be checked independently.',8],
[/keep this confidential|do not tell anyone|bypass|ignore security/i,'Secrecy or bypass language','Requests to conceal activity or bypass policy are suspicious.',16]
];return patterns.map(([re,n,w,s])=>[re.test(v),n,w,s])}
function showResult(type,r){let el=$(type==='url'?'urlResult':'emailResult');el.innerHTML=`<h3>Assessment result <span class="risk ${r.risk}">${r.risk.toUpperCase()}</span></h3><div class="result-score"><div class="score">${r.score}</div><div><b>${r.risk} indicator score</b><p class="muted">Heuristic estimate only; not a definitive verdict.</p></div></div><b class="muted">DETECTED INDICATORS (${r.hits.length})</b>${r.hits.length?r.hits.map(x=>`<div class="finding"><b>${esc(x.name)}</b> — ${esc(x.why)}</div>`).join(''):'<div class="finding">No configured warning patterns detected. This does not prove the item is safe.</div>'}<p><button class="secondary" data-export="${r.id}">Download JSON report</button></p>`;el.querySelector('[data-export]').onclick=()=>exportReport(r)}
function exportReport(r){let blob=new Blob([JSON.stringify({project:'PhishLens',limitation:'Heuristic estimate only; not a definitive safety verdict.',result:r},null,2)],{type:'application/json'}),a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download='phishlens-report.json';a.click();URL.revokeObjectURL(u)}
function render(){ $('total').textContent=history.length;$('high').textContent=history.filter(x=>x.score>=50).length;$('urls').textContent=history.filter(x=>x.type==='URL').length;$('emails').textContent=history.filter(x=>x.type==='EMAIL').length;$('recent').innerHTML=history.slice(0,5).map(x=>`<div class="row"><span>${x.type} · ${esc(x.subject.slice(0,60))}</span><b class="risk ${x.risk}">${x.risk} · ${x.score}</b></div>`).join('')||'No analyses yet.';$('historyRows').innerHTML=history.map(x=>`<div class="row"><span>${x.type} · ${esc(x.subject.slice(0,70))}</span><span>${x.risk} · ${x.score}/100 <button class="secondary" data-id="${x.id}">Export</button></span></div>`).join('')||'No history available.';document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>exportReport(history.find(x=>String(x.id)===b.dataset.id)))}
function page(n){document.querySelectorAll('.page').forEach(x=>x.classList.toggle('show',x.id===n));document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.page===n));$('heading').textContent=({home:'Security overview',url:'URL risk analyzer',email:'Email content analyzer',history:'Analysis history',guide:'Security guide'})[n]}
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>page(b.dataset.page));document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>page(b.dataset.jump));
$('urlRun').onclick=()=>{let v=$('urlInput').value.trim();if(!v)return toast('Enter a URL to inspect.');if(v.length>2048)return toast('URL must be under 2,048 characters.');assess('URL',v,urlRules(v))};
$('emailRun').onclick=()=>{let v=$('emailInput').value.trim();if(!v)return toast('Paste email text to inspect.');if(v.length>20000)return toast('Email text must be under 20,000 characters.');assess('EMAIL',v.slice(0,85).replace(/\s+/g,' '),emailRules(v))};
$('urlDemo').onclick=()=>{$('urlInput').value='http://192.0.2.44/account/verify?redirect=https%3A%2F%2Fexample.invalid';toast('Synthetic demo URL loaded; it will not be opened.')};
$('emailDemo').onclick=()=>{$('emailInput').value='Subject: Urgent account verification required\n\nDear customer, your account will be suspended immediately unless you verify your password and one-time security code. Click here to confirm your identity within 24 hours. Keep this confidential.';toast('Synthetic demo email loaded.')};
$('clear').onclick=()=>{if(confirm('Clear local analysis history?')){history=[];localStorage.removeItem(KEY);render();toast('History cleared.')}};render();
})();