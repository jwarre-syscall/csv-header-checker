(()=>{
 if(navigator.doNotTrack==='1'||navigator.globalPrivacyControl||location.protocol!=='https:'||location.hostname!=='jwarre-syscall.github.io')return
 const page=document.currentScript.dataset.page,link=document.getElementById('getStudio'),demo=document.querySelector('#demo iframe')
 let host=''
 try{host=new URL(document.referrer).hostname}catch{}
 const kind=!host?'direct':host===location.hostname?'internal':/(^|\.)(google|bing|duckduckgo|yahoo)\./.test(host)?'search':/(^|\.)(pinterest|reddit|facebook|linkedin)\./.test(host)?'social':'other'
 const variant=Math.random()<0.5?'A':'B'
 const send=event=>fetch('https://167.114.145.65/mountain/'+page+'/'+event+'/'+kind,{method:'POST',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})
 if(variant==='B')link.textContent='Check CSVs offline with Data & QA Studio · $9 USD on itch.io'
 link.addEventListener('click',()=>send('product'+variant),{once:true})
 function interact(e){
  if((e.source!==demo.contentWindow&&e.source!==document.getElementById('lite')?.contentWindow)||e.data!=='sample-use'||document.visibilityState!=='visible')return
  window.removeEventListener('message',interact)
  send('use'+variant)
 }
 window.addEventListener('message',interact)
 function view(){
  if(document.visibilityState!=='visible')return
  document.removeEventListener('visibilitychange',view)
  send('view');send('show'+variant)
 }
 document.addEventListener('visibilitychange',view);view()
})();

(()=>{
 const lite=document.getElementById('lite')
 if(!lite||!lite.contentWindow)return
 const tabs=[...document.querySelectorAll('#check .tabs a')]
 const copy=document.getElementById('copyCase'),status=document.getElementById('copied')
 let selected='orders'
 function choose(hash){
  if(!tabs.some(a=>a.hash===hash))return
  selected=hash.slice(1)
  const note=document.getElementById('orderNote')
  if(note)note.hidden=selected!=='shopify'
  for(const a of tabs)a.setAttribute('aria-current',String(a.hash===hash))
  lite.classList.remove('open')
  lite.contentWindow.postMessage(selected,'*')
  status.textContent='Shares the example only. Your file stays private.'
 }
 function start(){choose(tabs.some(a=>a.hash===location.hash)?location.hash:'#orders')}
 start();lite.addEventListener('load',start)
 for(const a of tabs)a.addEventListener('click',()=>{if(a.hash===location.hash)choose(a.hash)})
 window.addEventListener('hashchange',()=>choose(location.hash))
 window.addEventListener('message',e=>{
  if(e.source===lite.contentWindow&&e.data==='sample-use')lite.classList.add('open')
  if(e.source===lite.contentWindow&&e.data==='collapsed')lite.classList.remove('open')
 })
 copy.onclick=async()=>{
  const url='https://jwarre-syscall.github.io/csv-header-checker/data-qa-studio.html#'+selected
  try{await navigator.clipboard.writeText(url);status.textContent='Practice link copied.'}
  catch{status.textContent=url}
 }
})()
