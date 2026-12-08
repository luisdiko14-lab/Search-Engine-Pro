const $ = (s,root=document) => root.querySelector(s);
const $$ = (s,root=document) => [...root.querySelectorAll(s)];
const input = $("#searchInput");
const suggestions = $("#suggestions");
const hero = $("#hero");
const discover = $("#discover");
const resultsSection = $("#resultsSection");
const resultList = $("#resultList");
const resultsTitle = $("#resultsTitle");
const resultsMeta = $("#resultsMeta");
const toast = $("#toast");
let activeView = "all";
let debounceTimer;
const suggestionBank = ["artificial intelligence breakthroughs","best design inspiration","space exploration discoveries","sustainable architecture","latest technology news","how search engines work","creative coding projects"];
const examples = {
  all: [
    ["The big ideas shaping tomorrow","A curated starting point for exploring emerging technology, creative culture and the ideas changing how we live.","discover.example","✳"],
    ["A field guide to the open web","Explore independent publications, research collections and useful resources from across the public web.","openweb.example","O"],
    ["Ideas worth following","A collection of perspectives and explainers to help you go deeper into the topics that matter.","ideas.example","I"]
  ],
  images: [
    ["Visual inspiration for your next project","Explore visual collections, photography and design references related to your search.","images.example","▧"],
    ["A world of creative references","Discover artwork, concepts and visual stories from creators around the world.","visuals.example","V"]
  ],
  videos: [
    ["Watch and learn","Find explainers, creative demonstrations and video stories connected to your topic.","video.example","▷"],
    ["Talks, tutorials and documentaries","Explore video formats that make complex ideas easier to understand.","watch.example","W"]
  ],
  news: [
    ["Latest developments and analysis","Follow reporting, context and perspectives about the subject you're exploring.","news.example","N"],
    ["The story behind the headline","Read explainers and background coverage to understand the bigger picture.","briefing.example","B"]
  ],
  maps: [
    ["Explore places around the world","Discover destinations, landmarks and geographic resources related to your search.","atlas.example","⌖"]
  ]
};
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),2600)}
function setView(view){activeView=view;$$(".nav-item,.category-chip").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$$(".category-chip").forEach(b=>b.classList.toggle("selected",b.dataset.view===view));$$(".results-tabs button").forEach(b=>b.classList.toggle("active",b.dataset.view===view))}
function renderSuggestions(value){
  const q=value.trim().toLowerCase();
  if(!q){suggestions.hidden=true;return}
  const matches=[value,...suggestionBank.filter(x=>x.includes(q)||q.split(" ").some(w=>w.length>3&&x.includes(w)))].slice(0,5);
  suggestions.innerHTML=matches.map(item=>'<div class="suggestion" role="option" tabindex="0" data-query="'+escapeHtml(item)+'"><span>⌕</span>'+escapeHtml(item)+'</div>').join("");
  suggestions.hidden=false;
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function runSearch(query,view=activeView){
  const q=query.trim();if(!q){input.focus();notify("Type something to explore.");return}
  setView(view);suggestions.hidden=true;input.value=q;
  hero.hidden=true;discover.hidden=true;resultsSection.hidden=false;
  resultsTitle.innerHTML='Results for <span>'+escapeHtml(q)+'</span>';
  $("#resultsKicker").textContent=view==="all"?"SEARCH RESULTS":view.toUpperCase()+" SEARCH";
  resultsMeta.textContent="Interactive design preview · Connect a search provider to retrieve live results";
  resultList.innerHTML='<div class="loading"><span class="loader"></span>Preparing your search preview…</div>';
  setTimeout(()=>{
    const items=examples[view]||examples.all;
    resultList.innerHTML=items.map((item,i)=>'<article class="result-card"><div class="result-domain"><span class="result-favicon">'+item[3]+'</span>'+item[2]+'</div><h3>'+escapeHtml(q)+': '+item[0]+'</h3><p>'+item[1]+'</p><div class="result-url">Preview result '+(i+1)+' · '+item[2]+'</div></article>').join("");
  },650);
  window.scrollTo({top:0,behavior:"smooth"});
}
input.addEventListener("input",()=>{clearTimeout(debounceTimer);debounceTimer=setTimeout(()=>renderSuggestions(input.value),100)});
input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();runSearch(input.value)}if(e.key==="Escape"){suggestions.hidden=true}});
$("#searchButton").addEventListener("click",()=>runSearch(input.value));
suggestions.addEventListener("click",e=>{const item=e.target.closest("[data-query]");if(item)runSearch(item.dataset.query)});
suggestions.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.dataset.query)runSearch(e.target.dataset.query)});
$$("[data-view]").forEach(button=>button.addEventListener("click",()=>{const view=button.dataset.view;if(input.value.trim()&&(!hero.hidden||!resultsSection.hidden))runSearch(input.value,view);else{setView(view);input.focus();notify(view==="all"?"Ready to search":"Search category: "+view)}}));
$$("[data-query]").forEach(button=>button.addEventListener("click",()=>runSearch(button.dataset.query)));
$("#backHome").addEventListener("click",()=>{resultsSection.hidden=true;hero.hidden=false;discover.hidden=false;input.focus();window.scrollTo({top:0,behavior:"smooth"})});
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");notify(document.body.classList.contains("light")?"Light mode enabled":"Dark mode enabled")});
$("#refreshTrending").addEventListener("click",()=>{const cards=$$(".trend-card");cards.forEach(card=>{card.animate([{opacity:.35,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:420,easing:"ease-out"})});notify("Trending cards refreshed")});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();input.focus()}if(e.key==="Escape"){suggestions.hidden=true}});
