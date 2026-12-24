(()=>{
 if(navigator.doNotTrack==='1'||navigator.globalPrivacyControl||location.protocol!=='https:'||location.hostname!=='jwarre-syscall.github.io')return
 const page=document.currentScript.dataset.page,link=document.getElementById('getStudio'),demo=document.querySelector('#demo iframe')
 let host=''
 try{host=new URL(document.referrer).hostname}catch{}
 const kind=!host?'direct':host===location.hostname?'internal':/(^|\.)(google|bing|duckduckgo|yahoo)\./.test(host)?'search':/(^|\.)(pinterest|reddit|facebook|linkedin)\./.test(host)?'social':'other'
 const variant=Math.random()<0.5?'A':'B'
 const send=event=>fetch('https://167.114.145.65/mountain/'+page+'/'+event+'/'+kind,{method:'POST',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})
 if(variant==='B')link.textContent='Get all three offline tools for $9 USD on itch.io'
 link.addEventListener('click',()=>send('product'+variant),{once:true})
 function interact(e){
  if(e.source!==demo.contentWindow||e.data!=='sample-use'||document.visibilityState!=='visible')return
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
})()
