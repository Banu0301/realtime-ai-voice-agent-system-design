const $=s=>document.querySelector(s);
const stages=[
["Waiting to be sure the caller finished",350,"The agent waits for a short silence","#141414"],
["Turning speech into text",200,"Speech-to-text (STT) finishes","#f08a3c"],
["Looking up company facts",120,"Search the knowledge base","#7a7a7a"],
["AI thinks of the first words",400,"Gemini starts its answer","#fbd9bd"],
["Turning words into voice",250,"Text-to-speech (TTS) makes the first sound","#d9d9d9"],
["Travel time on the phone network",120,"Network, format conversion","#5a3a1e"]];
const TARGET=1500,box=$("#sliders"),bar=$("#bar");
stages.forEach(([n,v,d,c],i)=>{
box.insertAdjacentHTML("beforeend",`<div class="row"><label for="s${i}">${n}<small>${d}</small></label><input id="s${i}" type="range" min="0" max="1200" step="10" value="${v}"><span class="m" id="v${i}"></span></div>`);
bar.insertAdjacentHTML("beforeend",`<i id="b${i}" style="background:${c}" title="${n}"></i>`);
$("#s"+i).addEventListener("input",calc)});
function calc(){let t=0;stages.forEach((_,i)=>{const v=+$("#s"+i).value;t+=v;$("#v"+i).textContent=v+" ms"});
stages.forEach((_,i)=>$("#b"+i).style.width=(+$("#s"+i).value/Math.max(t,TARGET)*100)+"%");
$("#tot").textContent=(t/1000).toFixed(2)+" seconds";
$("#verdict").textContent=t<=TARGET?"Good: under 1.5 seconds feels like a natural pause.":"Too slow by "+(t-TARGET)+" ms. Callers will think the line is dead. Shorten the waiting time or start speaking before the full answer is ready."}
calc();
const parts={
phone:["The caller and the phone company","The person dials a number. Exotel (the phone provider) answers and opens a live audio link to our server. We must check Exotel’s documents for the exact link type, audio format and commands.","verify"],
gate:["The front door (gateway)","Receives the live audio, checks it is real and in the right format, and hands it to the one worker looking after this call.","planned"],
boss:["The call manager (orchestrator)","One manager per call. It tracks who is talking, cancels old answers when the caller interrupts, and cleans up when the call ends.","planned"],
stt:["Ears (speech to text)","Sarvam STT turns the caller’s voice into words. It must cope with Tamil, Hindi, English and mixes of them.","verify"],
rag:["Memory (knowledge search)","Looks up the company’s own documents for facts. Only documents this company is allowed to use are searched.","planned"],
llm:["Brain (Gemini)","Writes a short answer using only the facts found. If facts are missing it says so or offers a human.","planned"],
tts:["Voice (text to speech)","Sarvam TTS turns each sentence into audio as soon as it is written, so the caller hears the start while the rest is still being made.","verify"],
store:["Storage","Database for call records, a fast memory (Redis) for calls happening now, and file storage for uploaded documents.","planned"]};
const ch=$("#chain");
Object.entries({phone:"1 Call",gate:"2 Door",boss:"3 Manager",stt:"4 Ears",rag:"5 Memory",llm:"6 Brain",tts:"7 Voice",store:"Storage"}).forEach(([k,l])=>ch.insertAdjacentHTML("beforeend",`<button data-k="${k}" aria-pressed="false">${l}</button>`));
ch.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
ch.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
const [t,d,s]=parts[b.dataset.k];$("#detail").innerHTML=`<h3>${t} <span class="tag">${s==="verify"?"check provider docs":"planned"}</span></h3><p>${d}</p>`});
const links=[...document.querySelectorAll(".pills a")];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-30% 0px -60% 0px"});
document.querySelectorAll("main h2[id]").forEach(h=>io.observe(h));
