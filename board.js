// GitHub supplies the authenticated author's public numeric ID.
const ownerId = 85242323
const posts = document.querySelector('#posts')
const notice = posts.querySelector('.notice')
const dateFormat = new Intl.DateTimeFormat('en',{dateStyle:'long'})
const prefix = /^\[board\]\s*/i

function renderPost(issue){
 const card = document.createElement('article')
 const author = document.createElement('strong')
 author.textContent = 'EgorGDPS'
 const time = document.createElement('time')
 time.dateTime = issue.created_at
 time.textContent = dateFormat.format(new Date(issue.created_at))
 const title = document.createElement('h3')
 title.textContent = issue.title.replace(prefix,'')
 const body = document.createElement('p')
 body.textContent = issue.body || ''
 card.append(author,time)
 if(title.textContent) card.append(title)
 if(body.textContent) card.append(body)
 return card
}

const refresh = document.querySelector('#refresh')
const endpoint = location.origin === 'http://127.0.0.1:8193'
 ? '/board-posts'
 : 'https://api.github.com/repos/EgorGDPS/EgorGDPS.github.io/issues?creator=EgorGDPS&state=open&per_page=100&sort=created&direction=desc'

async function loadPosts(){
 if(refresh.disabled) return
 refresh.disabled = true
 refresh.textContent = 'Refreshing…'
 try {
  const response = await fetch(endpoint,{cache:'no-store',signal:AbortSignal.timeout(10000)})
  if(!response.ok) throw new Error('GitHub unavailable')
  const issues = await response.json()
  const messages = issues.filter(issue =>
   issue.user?.id === ownerId && !issue.pull_request &&
   issue.state === 'open' && prefix.test(issue.title)
  )
  if(messages.length) posts.replaceChildren(...messages.map(renderPost))
  else {
   notice.textContent = 'No posts yet. Check back for project updates.'
   posts.replaceChildren(notice)
  }
 } catch {
  notice.textContent = 'Couldn’t refresh posts. View them on GitHub or try again later.'
  posts.prepend(notice)
 } finally {
  refresh.disabled = false
  refresh.textContent = 'Refresh posts'
 }
}

refresh.addEventListener('click',loadPosts)
window.addEventListener('pageshow',event=>{ if(event.persisted) loadPosts() })
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) loadPosts() })
loadPosts()
