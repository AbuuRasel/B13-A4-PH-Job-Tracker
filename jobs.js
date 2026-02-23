// ================= DATA =================

let jobs = [

  {
    id:1,
    companyName:"Mobile First Corp",
    position:"React Native Developer",
    location:"Remote",
    type:"Full-time",
    salary:"$130k",
    description:"Build cross-platform mobile applications using React Native.",
    status:"all"
  },

  {
    id:2,
    companyName:"WebFlow Agency",
    position:"Web Designer",
    location:"Los Angeles",
    type:"Part-time",
    salary:"$90k",
    description:"Design modern websites for global clients.",
    status:"all"
  },

  {
    id:3,
    companyName:"DataViz Solutions",
    position:"Data Analyst",
    location:"Boston",
    type:"Full-time",
    salary:"$120k",
    description:"Analyze business and market data.",
    status:"all"
  },

  {
    id:4,
    companyName:"CloudFirst Inc",
    position:"Backend Developer",
    location:"Remote",
    type:"Full-time",
    salary:"$140k",
    description:"Build scalable backend services.",
    status:"all"
  },

  {
    id:5,
    companyName:"Innovate Labs",
    position:"UX Designer",
    location:"Seattle",
    type:"Full-time",
    salary:"$100k",
    description:"Improve user experience and interface.",
    status:"all"
  },

  {
    id:6,
    companyName:"MegaCorp Solutions",
    position:"JavaScript Developer",
    location:"Chicago",
    type:"Full-time",
    salary:"$115k",
    description:"Develop modern web applications.",
    status:"all"
  },

  {
    id:7,
    companyName:"StartupX",
    position:"Full Stack Engineer",
    location:"Remote",
    type:"Full-time",
    salary:"$110k",
    description:"Build scalable startup products.",
    status:"all"
  },

  {
    id:8,
    companyName:"TechCore Industries",
    position:"Frontend Developer",
    location:"San Jose",
    type:"Full-time",
    salary:"$125k",
    description:"Create UI component systems.",
    status:"all"
  }

];

let currentTab = "all";


// ================= ELEMENTS =================

const container = document.getElementById("jobContainer");
const emptyMsg = document.getElementById("emptyMessage");
const emptyTitle = document.getElementById("emptyTitle");

const allCount = document.getElementById("allCount");
const interviewCount = document.getElementById("interviewCount");
const rejectedCount = document.getElementById("rejectedCount");

const totalText = document.getElementById("totalText");

const tabs = document.querySelectorAll(".tab-btn");

const dashAll = document.getElementById("dashAll");
const dashInterview = document.getElementById("dashInterview");
const dashRejected = document.getElementById("dashRejected");


// ================= RENDER =================

function renderJobs(){

  container.innerHTML = "";

  let filtered = [];

  // Filter
  for(let job of jobs){
    if(currentTab === "all" || job.status === currentTab){
      filtered.push(job);
    }
  }

  // Empty
  if(filtered.length === 0){

    emptyMsg.classList.remove("hidden");
    container.innerHTML = "";

    if(currentTab === "interview"){
      emptyTitle.innerText = "No interview jobs";
    }
    else if(currentTab === "rejected"){
      emptyTitle.innerText = "No rejected jobs";
    }
    else{
      emptyTitle.innerText = "No jobs available";
    }

    totalText.innerText = "0 jobs";

    updateCounts();
    return;
  }

  emptyMsg.classList.add("hidden");


  // Cards
  for(let job of filtered){

    const div = document.createElement("div");

    div.className =
    "bg-white rounded-lg border p-5 mb-4 shadow-sm flex flex-col gap-3";


    let badge = "bg-blue-100 text-blue-700";
    let text = "NOT APPLIED";

    if(job.status === "interview"){
      badge = "bg-emerald-100 text-emerald-600";
      text = "INTERVIEW";
    }

    if(job.status === "rejected"){
      badge = "bg-red-100 text-red-600";
      text = "REJECTED";
    }


    div.innerHTML = `

      <div class="flex justify-between items-start">

        <div>

          <h3 class="text-lg font-semibold text-blue-700">
            ${job.companyName}
          </h3>

          <p class="text-sm text-gray-500">
            ${job.position}
          </p>

        </div>

        <button
          data-id="${job.id}"
          class="delete-btn text-gray-400 hover:text-red-500">

          <i class="fa-regular fa-trash-can"></i>

        </button>

      </div>


      <p class="text-sm text-gray-500">
         ${job.location} • ${job.type} •  ${job.salary}
      </p>


      <span
        class="inline-block w-fit px-3 py-1 text-xs rounded-md font-medium
        ${badge}">

        ${text}

      </span>


      <p class="text-sm text-gray-600 leading-relaxed">
        ${job.description}
      </p>


      <div class="flex gap-3 pt-2">

        <button
          data-id="${job.id}"
          class="interview-btn px-4 py-1.5 text-xs rounded border
          border-emerald-500 text-emerald-600 hover:bg-emerald-50">

          INTERVIEW

        </button>

        <button
          data-id="${job.id}"
          class="reject-btn px-4 py-1.5 text-xs rounded border
          border-red-500 text-red-600 hover:bg-red-50">

          REJECTED

        </button>

      </div>

    `;

    container.appendChild(div);

  }

  totalText.innerText = filtered.length + " jobs";

  updateCounts();

}


// ================= COUNT =================

function updateCounts(){

  let interview = 0;
  let rejected = 0;

  for(let job of jobs){

    if(job.status === "interview") interview++;
    if(job.status === "rejected") rejected++;

  }

  allCount.innerText = jobs.length;
  interviewCount.innerText = interview;
  rejectedCount.innerText = rejected;

}


// ================= TAB =================

function activateTab(tab){

  for(let t of tabs){
    t.className =
    "tab-btn bg-white px-3 py-1 rounded border";
  }

  tab.className =
  "tab-btn bg-blue-600 text-white px-3 py-1 rounded";

  currentTab = tab.dataset.tab;

  renderJobs();
}

for(let tab of tabs){
  tab.onclick = ()=> activateTab(tab);
}


// ================= DASHBOARD CLICK =================

dashAll.onclick = ()=> activateTab(tabs[0]);
dashInterview.onclick = ()=> activateTab(tabs[1]);
dashRejected.onclick = ()=> activateTab(tabs[2]);


// ================= ACTION =================

container.onclick = function(e){

  const id = Number(e.target.dataset.id);

  if(e.target.classList.contains("interview-btn")){
    for(let job of jobs){
      if(job.id === id) job.status = "interview";
    }
  }

  if(e.target.classList.contains("reject-btn")){
    for(let job of jobs){
      if(job.id === id) job.status = "rejected";
    }
  }

  if(e.target.classList.contains("delete-btn")){

    let newJobs = [];

    for(let job of jobs){
      if(job.id !== id) newJobs.push(job);
    }

    jobs = newJobs;
  }

  renderJobs();
};


// ================= START =================

renderJobs();
