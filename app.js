// Rule-based message checker. Pure functions in rules(), no network, no AI.
function rules(text){
  const t=text.toLowerCase(), flags=[];
  const add=(w,why)=>flags.push({w,why});
  const t2=t.replace(/(do not|don't|never|dont) (share|tell|give|send|disclose)( this| it| your| the)?( \w+){0,3}/g," ");
  if(/(otp|one[- ]time (pass)?code|verification code|pin|cvv|password)/.test(t2)&&/(share|send|tell|reply|enter|confirm|give)/.test(t2))
    add(3,"Asks you to share a code, PIN or password. Real banks and services never ask for these.");
  if(/(urgent|immediately|within \d+ ?(hours?|hrs?|minutes?|mins?)|last (chance|warning)|act now|expires? (today|soon)|final notice)/.test(t))
    add(2,"Pushes you to act fast. Scammers use pressure so you do not stop to check.");
  if(/(account|card|sim|upi|wallet|service).{0,30}(block(ed)?|suspend(ed)?|deactivat|freeze|frozen|locked|close[ds]?)/.test(t)||/(block(ed)?|suspend(ed)?|deactivat\w*).{0,30}(account|card|sim|upi|wallet)/.test(t))
    add(2,"Threatens to block or close an account.");
  if(/\bkyc\b|re-?verify|update your (details|pan|aadhaar|aadhar|bank)|pan (card )?(will be|is) (block|suspend)/.test(t))
    add(2,"Asks you to update or verify KYC or ID details through a message. Do this only in the official app.");
  if(/(you (have )?(won|win)|lottery|prize|reward points|cashback|gift card|claim your|congratulations)/.test(t))
    add(2,"Promises a prize or reward you did not ask for.");
  if(/(send|pay|transfer|deposit|processing fee|registration fee|upi collect|scan (the )?qr)/.test(t)&&/(₹|rs\.?|inr|\$|usd|fee|amount|money)/.test(t))
    add(2,"Asks you to pay or send money. Scanning a QR code or approving a collect request sends money out, it never receives it.");
  if(/(work from home|part[- ]time job|earn (₹|rs|\$)?\s?\d|per day|like (and )?(subscribe|videos?)|task[- ]based)/.test(t))
    add(2,"Looks like a job or task scam that pays a small amount first and then asks for deposits.");
  if(/(police|cbi|customs|narcotics|court|arrest|digital arrest|trai)/.test(t)&&/(parcel|case|warrant|arrest|fine|aadhaar|illegal)/.test(t))
    add(3,"Claims to be police, customs or a regulator and threatens arrest. Real agencies do not do this by message or video call.");
  const urls=text.match(/\b(?:https?:\/\/|www\.)[^\s)>"']+/gi)||[];
  const short=/(bit\.ly|tinyurl|t\.co|goo\.gl|is\.gd|cutt\.ly|rb\.gy|shorturl|tiny\.cc)/i;
  urls.forEach(u=>{
    let host=u.replace(/^https?:\/\//i,"").replace(/^www\./i,"").split(/[\/?#]/)[0].toLowerCase();
    if(short.test(host)) add(2,"Contains a shortened link ("+host+"). You cannot see where it goes.");
    else if(/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) add(3,"Link uses a raw IP address ("+host+") instead of a company name.");
    else if(/\.(xyz|top|click|icu|buzz|live|vip|cfd|sbs|rest|loan|work)$/.test(host)) add(2,"Link ends in an unusual domain ("+host+") often used for throwaway sites.");
    else if(/xn--/.test(host)) add(2,"Link uses disguised special characters ("+host+").");
    else if(/(sbi|hdfc|icici|axis|paytm|phonepe|gpay|amazon|flipkart|google|apple|netflix|irctc|uidai|income-?tax|epfo)/.test(host)&&!/(^|\.)(sbi\.co\.in|hdfcbank\.com|icicibank\.com|axisbank\.com|paytm\.com|phonepe\.com|amazon\.(in|com)|flipkart\.com|google\.com|apple\.com|netflix\.com|irctc\.co\.in|uidai\.gov\.in|incometax\.gov\.in|epfindia\.gov\.in)$/.test(host))
      add(3,"Link names a known brand but the site is not that brand's usual address ("+host+").");
    else if(/-/.test(host.split(".")[0])&&/(login|secure|verify|update|kyc|bank|pay)/.test(host)) add(1,"Link looks like a made-up address with words like login or verify ("+host+").");
  });
  if(/\b(dear (customer|user|sir|madam|valued))\b/.test(t)) add(1,"Generic greeting, not your name.");
  if(/(do not|don't) (tell|share|inform).{0,20}(anyone|family|bank)|keep this (secret|confidential)/.test(t)) add(3,"Tells you to keep it secret. Scammers isolate you so no one can stop you.");
  return flags;
}
function verdict(score){return score>=5?["High risk: likely a scam","high"]:score>=2?["Some warning signs","mid"]:["No common warning signs found","low"]}
const SAMPLE="URGENT: Dear customer, your SBI account will be blocked within 2 hours. Complete KYC now: http://sbi-kyc-verify.top/login and share the OTP you receive. Do not tell anyone.";
if(typeof document!=="undefined"){
  const $=id=>document.getElementById(id);
  const run=()=>{
    const text=$("msg").value.trim(); if(!text){$("msg").focus();return}
    const flags=rules(text), score=flags.reduce((a,f)=>a+f.w,0), [lab,cls]=verdict(score);
    $("level").textContent=lab+" (score "+score+")"; $("level").className=cls;
    $("flags").innerHTML=""; (flags.length?flags:[{why:"None of the common patterns matched. That does not prove the message is real."}]).forEach(f=>{const li=document.createElement("li");li.textContent=f.why;$("flags").appendChild(li)});
    const todo=score>=2?["Do not click links, call numbers in the message, or share codes.","Contact the company using the number or app from its official website.","If you already shared a code or paid, call your bank right away and report at cybercrime.gov.in or helpline 1930 (India).","Forward the message to someone you trust before acting."]:["If the message asks for money, codes or personal details, verify through the official app or website first.","When unsure, ask someone you trust."];
    $("todo").innerHTML=""; todo.forEach(x=>{const li=document.createElement("li");li.textContent=x;$("todo").appendChild(li)});
    $("out").hidden=false;
  };
  $("go").onclick=run; $("ex").onclick=()=>{$("msg").value=SAMPLE;run()}; $("clr").onclick=()=>{$("msg").value="";$("out").hidden=true;$("msg").focus()};
}
if(typeof module!=="undefined")module.exports={rules,verdict,SAMPLE};
