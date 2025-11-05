const events = [
  { title: "MSH Demo Day – Cohort 5", date: "2025-12-20T16:00:00+05:30", location: "Bengaluru", category: "Demo Day", desc: "Showcase by 15 startups from Cohort 5 across AI/ML, HealthTech, and SaaS.", link: "#" },
  { title: "Investor Connect – HealthTech", date: "2025-11-25T15:00:00+05:30", location: "Hyderabad", category: "Investor Connect", desc: "Curated 1:1 meetings between HealthTech founders and leading investors.", link: "#" },
  { title: "TIDE 2.0 Grant Workshop", date: "2026-01-10T11:00:00+05:30", location: "Online", category: "Workshop", desc: "Hands-on session on grant writing under the TIDE 2.0 program.", link: "#" },
  { title: "SAMRIDH Pitch Webinar", date: "2025-09-10T18:00:00+05:30", location: "Online", category: "Webinar", desc: "Tips and templates to prepare for SAMRIDH pitch rounds.", link: "#" },
  { title: "MSH Accelerator – Pitch Session", date: "2025-10-02T14:30:00+05:30", location: "Delhi", category: "Pitch Session", desc: "Final pitch session for MSH Accelerator startups.", link: "#" },
  { title: "Startup India Seed Info Session", date: "2025-08-15T12:00:00+05:30", location: "Pune", category: "Workshop", desc: "Overview of eligibility, timelines, and best practices for SISF.", link: "#" }
];

const q = document.getElementById("q");
const cat = document.getElementById("cat");
const loc = document.getElementById("loc");
const reset = document.getElementById("reset");
const upList = document.getElementById("upcoming-list");
const pastList = document.getElementById("past-list");

function initFilters() {
  const categories = [...new Set(events.map(e => e.category))];
  const locations = [...new Set(events.map(e => e.location))];
  categories.forEach(c => { const opt = document.createElement("option"); opt.textContent = c; cat.appendChild(opt); });
  locations.forEach(l => { const opt = document.createElement("option"); opt.textContent = l; loc.appendChild(opt); });
}

function isUpcoming(ev) {
  return new Date(ev.date) > new Date();
}

function render() {
  const term = q.value.toLowerCase();
  const catVal = cat.value;
  const locVal = loc.value;

  const filtered = events.filter(e =>
    (!catVal || e.category === catVal) &&
    (!locVal || e.location === locVal) &&
    (e.title.toLowerCase().includes(term) || e.location.toLowerCase().includes(term) || e.category.toLowerCase().includes(term))
  );

  const upcoming = filtered.filter(isUpcoming);
  const past = filtered.filter(e => !isUpcoming(e));

  drawList(upcoming, upList);
  drawList(past, pastList);
}

function drawList(list, container) {
  container.innerHTML = "";
  list.sort((a,b)=> new Date(a.date)-new Date(b.date));
  list.forEach(ev => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="title">${ev.title}</div>
      <div class="row">📅 ${new Date(ev.date).toLocaleString()}</div>
      <div class="row">📍 ${ev.location}</div>
      <div class="row">${ev.category}</div>
      <button class="details">Details</button>
    `;
    card.querySelector(".details").addEventListener("click", () => showModal(ev));
    container.appendChild(card);
  });
}

const modal = document.getElementById("modal");
const close = document.getElementById("close");

function showModal(ev) {
  document.getElementById("m-title").textContent = ev.title;
  document.getElementById("m-dt").textContent = "📅 " + new Date(ev.date).toLocaleString();
  document.getElementById("m-loc").textContent = "📍 " + ev.location;
  document.getElementById("m-desc").textContent = ev.desc;
  document.getElementById("m-link").href = ev.link;
  document.getElementById("m-ics").href = makeICS(ev);
  modal.classList.remove("hidden");
}

close.addEventListener("click", ()=> modal.classList.add("hidden"));
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });
reset.addEventListener("click", ()=> { q.value=""; cat.value=""; loc.value=""; render(); });
q.addEventListener("input", render);
cat.addEventListener("change", render);
loc.addEventListener("change", render);

function makeICS(ev){
  const d = new Date(ev.date);
  const end = new Date(d.getTime() + 60*60*1000);
  const f = x => x.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const txt = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${ev.title}
DTSTART:${f(d)}
DTEND:${f(end)}
LOCATION:${ev.location}
DESCRIPTION:${ev.desc}
END:VEVENT
END:VCALENDAR`;
  return "data:text/calendar;charset=utf-8,"+encodeURIComponent(txt);
}

initFilters();
render();
