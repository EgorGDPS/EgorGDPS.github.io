const titles = new Map(projects.map(([repo,title])=>[repo,title]))
const activityList = document.querySelector('#activity ol')
const source = document.querySelector('#source')
const api = 'https://api.github.com'
const dateFormat = new Intl.DateTimeFormat('en',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})

function renderActivity(rows,label){
 const items = rows.map(({repo,sha,date,message})=>{
  const item = document.createElement('li')
  const link = document.createElement('a')
  link.href = `https://github.com/EgorGDPS/${repo}/commit/${sha}`
  const title = document.createElement('strong')
  title.textContent = titles.get(repo)+' ↗'
  const time = document.createElement('time')
  time.dateTime = date
  time.textContent = dateFormat.format(new Date(date))
  const summary = document.createElement('span')
  summary.textContent = message.split('\n')[0]
  link.append(title,time,summary)
  item.append(link)
  return item
 })
 activityList.replaceChildren(...items)
 source.textContent = label
}

async function request(path){
 const response = await fetch(api+path,{signal:AbortSignal.timeout(8000)})
 if(!response.ok) throw new Error('GitHub unavailable')
 return response.json()
}

async function refreshActivity(){
 const repos = await request('/users/EgorGDPS/repos?sort=pushed&per_page=100')
 const recent = repos.filter(repo=>titles.has(repo.name)).slice(0,4)
 if(!recent.length) return
 const rows = await Promise.all(recent.map(async ({name,default_branch})=>{
  const [head] = await request(`/repos/EgorGDPS/${name}/commits?per_page=1&sha=${encodeURIComponent(default_branch)}`)
  return {repo:name,sha:head.sha,date:head.commit.committer.date,message:head.commit.message}
 }))
 rows.sort((a,b)=>Date.parse(b.date)-Date.parse(a.date))
 renderActivity(rows,'Latest commits from recently updated projects')
}

renderActivity([
  {
    "repo": "linux-mt6993",
    "sha": "d888c59a2debaf82104f14b1697f6a9fe6c9fa61",
    "date": "2026-12-16T13:07:11Z",
    "message": "docs: document PD2502 MT6379 and Wi-Fi power/reset reference patches"
  },
  {
    "repo": "uniLoader-mt6993",
    "sha": "33c614e98947f3e0818a5c7e2fe3aabb726a2317",
    "date": "2026-12-16T13:03:24Z",
    "message": "mt6993: add Dimensity 9500 support with vivo X300 Pro (PD2502) and generic MT6993 profiles"
  },
  {
    "repo": "linux-mt6993-vivo-x300pro",
    "sha": "99cf24575cc836f8ece40beb3ccb25f7f47e72cb",
    "date": "2026-12-16T13:02:01Z",
    "message": "pd2502: sync simplefb flush, PMIC keys, touchscreen, Wi-Fi patches, and pmOS tools"
  },
  {
    "repo": "mt6379-fg-bypass-vivo-x300pro",
    "sha": "f724bc1863372c5819dcdcabb20a3b5014245a9a",
    "date": "2026-12-16T00:56:50Z",
    "message": "v3.4: hybrid discharge coulomb counter, stock-matched FlashCharge OVP, and conservative 38mOhm IR comp"
  }
], 'GitHub snapshot · Dec 20, 2026')
refreshActivity().catch(()=>{/* Keep the dated snapshot on network or rate limit errors. */})
