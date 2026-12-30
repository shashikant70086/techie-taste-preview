// No API, subscription, AI service or background WhatsApp automation.
// Cafeteria contact transcribed from the user-supplied menu. Country code included.
const WHATSAPP_NUMBER='917705912905';
function whatsappDraft(text){
 openModal('Continue on WhatsApp',`<p class="muted">Review your message, then open WhatsApp and tap Send. This does not place a website order or confirm a price.</p><div class="form"><label>Message<textarea id="wa-draft" rows="7" maxlength="4000">${esc(text)}</textarea></label><p class="muted">Cafeteria: +91 77059 12905 · from your uploaded menu</p><a class="primary wa-link" id="wa-send" target="_blank" rel="noopener noreferrer">Open WhatsApp</a><p class="muted">No payment is collected. The kitchen replies manually.</p></div>`);
 const link=$('#wa-send'),draft=$('#wa-draft');
 const sync=()=>{link.href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(draft.value)}`};sync();draft.addEventListener('input',sync);
}
function whatsappBag(){
 if(!count()){toast('Add a dish to your bag first');foodHelper();return}
 const lines=cartEntries().map(([id,n])=>`${n} × ${item(id).name} — ${money(item(id).price*n)}`).join('\n');
 whatsappDraft(`Hi Techie Taste! I would like to enquire about:\n\n${lines}\n\nFood subtotal: ${money(subtotal())}\nPlease confirm availability, total price and collection/delivery options. This is an enquiry, not a paid order.`);
}
function helperResults(query){
 let q=query.trim().toLowerCase();
 if(!q)return '<p class="muted">Try “momos”, “tea” or “under 60”.</p>';
 if(/\b(status|track|order)\b/.test(q))return '<p>Track your simulated orders in the Orders tab. For a real WhatsApp enquiry, ask the kitchen directly.</p><button class="outline" id="helper-orders">View demo orders</button>';
 const budget=q.match(/(?:under|below|budget|within)\s*(?:₹|rs\.?\s*)?(\d+)/);
 const matches=MENU.items.filter(i=>budget?i.price<=Number(budget[1]):i.name.toLowerCase().includes(q));
 return matches.length?`<div class="helper-results">${matches.slice(0,12).map(i=>`<div class="helper-result"><div><strong>${esc(i.name)}</strong><small>${money(i.price)} · ${i.available?'Available (demo)':'Sold out'}</small></div><button class="outline" data-helper-item="${i.category}">View</button></div>`).join('')}</div>`:'<p class="muted">No match. Try another dish or ask the kitchen on WhatsApp.</p>';
}
function foodHelper(){
 openModal('Food help',`<p class="muted">Free website helper · not a WhatsApp bot</p><div class="helper-actions"><button class="outline" data-helper-query="under 60">Under ₹60</button><button class="outline" data-helper-query="momos">Momos</button><button class="outline" data-helper-query="tea">Tea</button></div><form class="form" id="helper-search"><label>Find a dish or budget<input id="helper-query" placeholder="e.g. paneer or under 80" maxlength="100" autocomplete="off"></label><button class="primary">Find food</button></form><div id="helper-answer" aria-live="polite"></div><div class="helper-actions helper-contact"><button class="outline" id="wa-bag">Ask about my bag</button><button class="outline" id="wa-question">Chat with kitchen</button></div>`);
 function answer(q){$('#helper-answer').innerHTML=helperResults(q);document.querySelectorAll('[data-helper-item]').forEach(b=>b.onclick=()=>{modal.close();navigate('menu');$('#search').value='';setCategory(b.dataset.helperItem);$('#menu-page').scrollIntoView({behavior:'smooth'})});if($('#helper-orders'))$('#helper-orders').onclick=()=>{modal.close();navigate('orders');$('#orders-page').scrollIntoView({behavior:'smooth'})}}
 $('#helper-search').onsubmit=e=>{e.preventDefault();answer($('#helper-query').value)};
 document.querySelectorAll('[data-helper-query]').forEach(b=>b.onclick=()=>{$('#helper-query').value=b.dataset.helperQuery;answer(b.dataset.helperQuery)});
 $('#wa-bag').onclick=whatsappBag;$('#wa-question').onclick=()=>whatsappDraft('Hi Techie Taste! I have a food enquiry: ');
}
$('#food-help').onclick=foodHelper;
