const sites=[['Instagram','◎','https://instagram.com'],['Snapchat','👻','https://snapchat.com'],['Facebook','f','https://facebook.com'],['Jo Academy','✺','https://joacademy.com'],['Pinterest','p','https://pinterest.com'],['reddit','reddit','https://reddit.com'],['Twitter','♥','https://twitter.com'],['Telegram','➤','https://web.telegram.org'],['Spotify','●','https://open.spotify.com'],['Chat GPT','✧','https://chat.openai.com']];
const shortcuts=document.querySelector('#shortcuts');
shortcuts.innerHTML=sites.map(([name,icon,url])=>`<a class="shortcut" href="${url}" target="_blank" rel="noreferrer"><span class="shortcut-icon">${icon}</span>${name}</a>`).join('');
const toast=(message)=>{const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)};
document.querySelector('#searchForm').addEventListener('submit',e=>{e.preventDefault();const q=document.querySelector('#searchInput').value.trim();if(!q)return;const url=/^(https?:\\/\\/|www\\.)/i.test(q)?(q.startsWith('http')?q:`https://${q}`):`https://www.google.com/search?q=${encodeURIComponent(q)}`;window.open(url,'_blank','noopener');});
document.querySelector('#voiceBtn').addEventListener('click',()=>toast('Voice search is ready'));
document.querySelector('#imageBtn').addEventListener('click',()=>toast('Image Generator opened'));
document.querySelector('#askGemini').addEventListener('click',()=>toast('Ask Gemini opened'));
document.querySelector('#storeBtn').addEventListener('click',()=>toast('Extensions store opened'));
