const pageNames = ["chat","agent","website","coding","image","video","voice","projects","publish"];

function showPage(name){
  pageNames.forEach(p=>{
    const el=document.getElementById("page-"+p);
    if(el) el.classList.toggle("active",p===name);
  });
  document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
  document.getElementById("sidebar").classList.remove("open");
}
function toggleSidebar(){document.getElementById("sidebar").classList.toggle("open")}
function toggleTheme(){document.body.classList.toggle("light")}
function handleEnter(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage()}}
function usePrompt(text){document.getElementById("messageInput").value=text;document.getElementById("messageInput").focus()}
function addMessage(text,role){
  const area=document.getElementById("chatArea");
  const welcome=area.querySelector(".welcome");if(welcome)welcome.remove();
  const div=document.createElement("div");div.className="message "+role;div.textContent=text;
  area.appendChild(div);area.scrollTop=area.scrollHeight;return div;
}
function newChat(){
  document.getElementById("chatArea").innerHTML='<div class="welcome"><b>New conversation</b><p>What would you like to create today?</p></div>';
  document.getElementById("messageInput").value="";
}
async function sendMessage(){
  const input=document.getElementById("messageInput"),button=document.getElementById("sendButton");
  const message=input.value.trim();if(!message)return;
  addMessage(message,"user");input.value="";button.disabled=true;
  const pending=addMessage("Thinking...","ai");
  try{
    const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message})});
    const data=await response.json();
    if(!response.ok)throw new Error(data.error||"AI service is not configured.");
    pending.textContent=data.reply||"No response received.";
  }catch(err){pending.textContent="Could not connect to CLOUD AI: "+err.message;pending.classList.add("error")}
  finally{button.disabled=false;input.focus()}
}
async function runTool(inputId,resultId,prefix){
  const input=document.getElementById(inputId),output=document.getElementById(resultId);
  const value=input.value.trim();if(!value){output.textContent="Please enter a task first.";return}
  output.textContent="Working...";
  try{
    const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:prefix+value})});
    const data=await response.json();if(!response.ok)throw new Error(data.error||"AI service unavailable");
    output.textContent=data.reply||"No response received.";
  }catch(err){output.textContent="Error: "+err.message}
}
function showComingSoon(tool){
  const id=tool==="Image generation"?"imageResult":"videoResult";
  document.getElementById(id).textContent=tool+" is not connected yet. A compatible provider and secure backend integration are required.";
}
function speakText(){
  const text=document.getElementById("voiceText").value.trim();
  if(!text){alert("Enter some text first.");return}
  if(!("speechSynthesis" in window)){alert("Speech is not supported in this browser.");return}
  speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}
function stopSpeech(){if("speechSynthesis" in window)speechSynthesis.cancel()}
function getProjects(){try{return JSON.parse(localStorage.getItem("cloud-ai-projects")||"[]")}catch{return []}}
function saveProject(){
  const input=document.getElementById("projectName"),name=input.value.trim();if(!name){alert("Enter a project name.");return}
  const projects=getProjects();projects.unshift({name,created:new Date().toLocaleString()});
  localStorage.setItem("cloud-ai-projects",JSON.stringify(projects));input.value="";renderProjects();
}
function renderProjects(){
  const el=document.getElementById("projectList");if(!el)return;
  const projects=getProjects();
  el.textContent=projects.length?projects.map(p=>"📁 "+p.name+" — "+p.created).join("\n"):"No saved projects yet.";
}
document.addEventListener("DOMContentLoaded",renderProjects);
