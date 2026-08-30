const overlay=document.getElementById("chatOverlay");
const open=()=>{overlay.classList.add("show");overlay.setAttribute("aria-hidden","false");document.getElementById("chatInput").focus()};
const close=()=>{overlay.classList.remove("show");overlay.setAttribute("aria-hidden","true")};
["openChat","openChat2"].forEach(id=>document.getElementById(id).addEventListener("click",open));
document.getElementById("closeChat").addEventListener("click",close);

const messages=document.getElementById("chatMessages");
function add(text,who="ai"){const d=document.createElement("div");d.className="msg "+(who==="me"?"me":"ai");d.textContent=text;messages.appendChild(d);messages.scrollTop=messages.scrollHeight}
add("Hello! 👋 I’m the CarePoint AI receptionist. I can answer questions about services and hours, or help you book an appointment. How may I help?");

let booking={step:null,name:"",phone:"",email:"",service:"",date:"",time:""};
function answer(text){
  const t=text.toLowerCase();
  if(/service|offer|treat|provide/.test(t)) return "We currently list General Consultation, Preventive Care, Vaccination and Diagnostic Services. Which service would you like to know more about?";
  if(/hour|open|close|timing/.test(t)) return "Our sample hours are Monday–Friday 9:00 AM–6:00 PM, Saturday 9:00 AM–2:00 PM, and Sunday closed.";
  if(/address|location|where/.test(t)) return "Our sample clinic address is 123 Wellness Avenue, Your City. Replace this with your real clinic address before launch.";
  if(/fee|price|cost/.test(t)) return "I don't have a verified fee list in this demo, so I don't want to guess. Please contact the clinic for current pricing.";
  if(/book|appointment|schedule/.test(t)){booking.step="name";return "Absolutely. I can help with that. What is your full name?"}
  if(/medical|diagnos|symptom|medicine|prescription/.test(t)) return "I can provide clinic and scheduling information, but I can't diagnose conditions or prescribe treatment. For urgent symptoms, please contact an appropriate medical service.";
  return "I can help with our services, working hours, FAQs, or appointments. What would you like to know?";
}
function handle(text){
  if(booking.step){
    if(booking.step==="name"){booking.name=text;booking.step="phone";return "Thank you. What phone number should we use to contact you?"}
    if(booking.step==="phone"){booking.phone=text;booking.step="email";return "Thanks. What is your email address?"}
    if(booking.step==="email"){booking.email=text;booking.step="service";return "What type of appointment or service do you need?"}
    if(booking.step==="service"){booking.service=text;booking.step="date";return "What date would you prefer?"}
    if(booking.step==="date"){booking.date=text;booking.step="time";return "What time would you prefer?"}
    if(booking.step==="time"){booking.time=text;booking.step="confirm";return `Just to confirm: ${booking.service}, for ${booking.date} at ${booking.time}, for ${booking.name}. Should I book this appointment?`}
    if(booking.step==="confirm" && /^(yes|y|confirm|book|correct|okay|ok)/i.test(text)){booking.step=null;return "Your request is ready to be connected to the calendar booking API. In this demo no real appointment is created yet. Once Google Calendar is connected, this step will create the event and return the confirmation."}
    if(booking.step==="confirm"){booking.step="time";return "No problem. What time would you prefer instead?"}
  }
  return answer(text);
}
document.getElementById("chatForm").addEventListener("submit",e=>{e.preventDefault();const i=document.getElementById("chatInput");const text=i.value.trim();if(!text)return;add(text,"me");i.value="";setTimeout(()=>add(handle(text)),250)});
document.querySelectorAll(".quick button").forEach(b=>b.addEventListener("click",()=>{add(b.dataset.q,"me");setTimeout(()=>add(handle(b.dataset.q)),250)}));

document.getElementById("appointmentForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const msg=document.getElementById("formMessage"), data=Object.fromEntries(new FormData(e.target));
  msg.textContent="Appointment request received. This demo is not yet connected to a live calendar.";
  // Production: POST data to your backend /api/appointments.
});
