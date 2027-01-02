const dishes = [
['Mediterranean Power Bowl','Lunch',15,'Tart lemon and salty feta bring cool cucumbers and creamy avocado together over a bed of grains.',
'1 cup cooked quinoa|1 cup drained chickpeas|1 cup cherry tomatoes|1 cup cucumber|2 cup baby spinach|1 avocado|2 tbsp diced red onion|2 oz feta|1 lemon|1 tbsp olive oil',
'Halve the tomatoes, slice the cucumber and fan out thin slices of avocado.|Whisk the juice of half the lemon with the oil. Toss half the dressing with the quinoa and chickpeas.|Divide spinach between bowls. Arrange the grains and vegetables on top, crumble over feta and finish with dressing and lemon slices.'],
['Blueberry Almond Oats','Breakfast',10,'Juicy blueberries soften in warm oats while toasted almonds keep their crunch.',
'1 cup rolled oats|2 cup milk|1 cup blueberries|3 tbsp almonds|1 tsp cinnamon',
'Toast almonds in a dry saucepan over medium heat until fragrant, about two minutes. Set aside.|Bring milk to a gentle simmer. Stir in oats and cinnamon and cook for five minutes, stirring often.|Fold in half the berries. Spoon into bowls and scatter with almonds and remaining berries.'],
['Sweet Potato & Lentil Salad','Lunch',35,'Caramelized sweet potato, lentils and a sharp scattering of red onion make a satisfying packed lunch.',
'10 oz sweet potato|1 cup cooked lentils|0.5 cup drained chickpeas|1 cup cooked brown rice|1 cup cherry tomatoes|2 cup arugula|1 oz feta|2 tbsp sliced red onion|1 tbsp olive oil|1 tbsp red wine vinegar',
'Heat oven to 425°F (220°C). Cube the sweet potato, coat with half the oil and roast for 25 minutes, turning once.|Soak onion in vinegar for ten minutes. Halve tomatoes and toss with lentils, chickpeas and rice.|Add roasted potato, arugula, onion, vinegar and remaining oil. Finish with crumbled feta.'],
['Sesame Tofu Rice Bowl','Dinner',25,'A hot skillet gives tofu crisp edges to contrast with cool avocado and cucumber.',
'8 oz firm tofu|1 cup cooked brown rice|1 cup shredded carrots|1 cup cucumber|2 cup spinach|1 avocado|2 tbsp red onion|1 tbsp sesame oil|1 tbsp soy sauce|1 tsp sesame seeds',
'Pat tofu dry and cut into cubes. Warm oil in a skillet over medium-high heat.|Brown tofu on all sides for about ten minutes. Add soy sauce and stir until glossy.|Spoon over warm rice and spinach. Add carrot, sliced cucumber, onion and avocado and sprinkle with sesame seeds.'],
['Sunrise Egg & Avocado Bowl','Breakfast',12,'A savory breakfast built around a jammy egg and a handful of fresh greens.',
'2 eggs|1 avocado|1 cup cooked rice|0.5 cup drained chickpeas|1 cup sliced cucumber|1 cup cherry tomatoes|2 cup spinach|1 tbsp lemon juice',
'Lower eggs into boiling water and simmer for eight minutes. Cool in cold water before peeling.|Slice avocado and halve tomatoes. Toss vegetables with lemon juice.|Layer rice, spinach and chickpeas in bowls. Add vegetables and halved eggs.'],
['Beet, Feta & Almond Salad','Lunch',10,'Sweet beets, peppery greens and crunchy almonds need just a splash of cider vinegar.',
'8 oz cooked beets|3 cup mixed greens|1 cup cooked quinoa|2 oz feta|3 tbsp almonds|2 tbsp sliced red onion|1 tbsp cider vinegar|1 tbsp olive oil',
'Cut beets into bite-size cubes and toss with vinegar and onion.|Spread greens and quinoa across a platter. Spoon the beet mixture on top.|Roughly chop almonds. Scatter with feta over the platter, then drizzle with olive oil.'],
['Spiced Lentil & Tomato Stew','Dinner',30,'Smoked paprika and lemon lift this one-pot stew of tomatoes, lentils and sweet potato.',
'1 cup cooked lentils|1 cup drained chickpeas|8 oz sweet potato|1 cup diced tomatoes|2 cup vegetable broth|1 tsp smoked paprika|1 tbsp olive oil|1 lemon|1 cup baby spinach',
'Peel sweet potato and cut into small cubes. Warm oil and paprika in a heavy pot for 30 seconds.|Add potatoes, tomatoes and broth. Simmer covered for 18 minutes until tender.|Stir in lentils, chickpeas and spinach. Cook for five minutes and squeeze over fresh lemon.'],
['Lemon Chickpea & Tofu Bowl','Dinner',20,'Golden tofu and warm chickpeas soak up a quick lemon dressing.',
'8 oz firm tofu|1 cup drained chickpeas|1 cup cooked rice|2 cup kale|1 cup sliced cucumber|2 tbsp sliced red onion|1 lemon|2 tbsp olive oil|1 tsp ground cumin',
'Remove kale stems and tear the leaves. Massage with half the oil and half the lemon juice.|Cube tofu and fry in remaining oil until golden, about ten minutes. Add chickpeas and cumin and stir for two minutes.|Divide rice, kale and cucumber between bowls. Add tofu, chickpeas and onion. Finish with remaining lemon juice.']
]
const $=s=>document.querySelector(s)
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z"/></svg>'
const clock='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 5v7l5 3"/></svg>'
let saved=[]
try {const arr=JSON.parse(localStorage.getItem('aiorbio'));if(Array.isArray(arr))saved=arr.filter(i=>Number.isInteger(i)&&dishes[i])} catch{}
let filter='All', slide=0, current, portions,metric
const modal=$('dialog')
function saveLabel(i){return saved.includes(i)?'Saved':'Save'}
function render(){
 $('.total').textContent=saved.length
 if(!$('#grid'))return
 const q=$('#search').value.toLowerCase().trim()
 const cards=dishes.map(([name,type,time,desc,food],i)=>{
 if(!(filter==='All'||filter===type||filter==='Saved'&&saved.includes(i))||!q.split(/\s+/).every(word=>(name+' '+type+' '+food).toLowerCase().includes(word)))return ''
 return `<article><button class="dish" data-open="${i}"><img src="./_assets/dish${i}.svg" alt=""><small>${type}</small><h3>${name}</h3><span>${clock} ${time} min</span></button><button class="heart" data-save="${i}" aria-label="Favorite ${name}" aria-pressed="${saved.includes(i)}">${heart}</button></article>`
 }).join('')
 $('#grid').innerHTML=cards||'<p class="empty">'+(filter==='Saved'&&!saved.length?'Tap the heart on a recipe to save it here.':'No matching recipes. Try a different ingredient.')+' <button data-filter="All">Show all recipes</button></p>'
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter))
}
function changeSlide(step){
 slide=(slide+step+3)%3
 const i=[0,3,4][slide]
 $('#feature').innerHTML=`<button data-open="${i}" aria-label="Open ${dishes[i][0]}"><img src="./_assets/hero${i}.svg" alt=""></button><div class="caption"><button data-step="-1" aria-label="Previous recipe">←</button><button data-open="${i}">${dishes[i][0]}</button><button data-step="1" aria-label="Next recipe">→</button></div>`
}
function quantities(){
 $('#amount').textContent=portions
 $('#minus').disabled=portions<=1
 $('#plus').disabled=portions>=24
 $('#ingredients').innerHTML=dishes[current][4].split('|').map(line=>{
 const [num,u,...food]=line.split(' ')
 const conversion={cup:[240,'ml'],oz:[28.35,'g'],tbsp:[15,'ml'],tsp:[5,'ml']}[u]
 let n=num*portions/2,unit=u
 if(metric&&conversion){n*=conversion[0];unit=conversion[1]}
 else if(u==='cup'&&n>1)unit+='s'
 else if(!conversion)unit=u.replace(/s$/,'')+(n>1?'s':'')
 return '<li><b>'+Number(n.toFixed(metric&&conversion?1:3))+' '+unit+'</b> '+food.join(' ')+'</li>'
 }).join('')
 $('#message').textContent=''
}
function openRecipe(i){
 current=i;portions=2;metric=false
 const [name,type,time,desc,,steps]=dishes[i]
 modal.innerHTML=`<button class="close" aria-label="Close recipe">×</button><img src="./_assets/dish${i}.svg" alt=""><section><small>${type} · ${time} min</small><h2 id="recipeTitle">${name}</h2><p>${desc}</p><div class="tools"><button data-save="${i}" aria-pressed="${saved.includes(i)}">${heart} ${saveLabel(i)}</button><button id="print">Print</button></div><h3>Ingredients</h3><div class="tools">Servings <button id="minus" aria-label="Decrease servings">−</button><output id="amount"></output><button id="plus" aria-label="Increase servings">+</button><select aria-label="Units"><option>US Imperial</option><option>Metric</option></select></div><ul id="ingredients"></ul><div class="tools"><button id="copy">Copy Ingredients</button><span id="message" role="status"></span></div><h3>Method</h3><ol>${steps.split('|').map(s=>'<li>'+s+'</li>').join('')}</ol></section>`
 quantities()
 $('.close').onclick=()=>modal.close()
 $('#print').onclick=()=>window.print()
 $('#minus').onclick=()=>{portions--;quantities()}
 $('#plus').onclick=()=>{portions++;quantities()}
 $('select').onchange=e=>{metric=e.target.selectedIndex===1;quantities()}
 $('#copy').onclick=async()=>{
 const msg=$('#message')
 try{await navigator.clipboard.writeText($('#ingredients').innerText);msg.textContent='✓ Copied!'}
 catch{window.getSelection().selectAllChildren($('#ingredients'));msg.textContent=document.execCommand('copy')?'✓ Copied!':'Selected — press Ctrl/Cmd+C'}
 }
 modal.showModal();modal.scrollTop=0
}
function menu(state){$('nav').classList.toggle('show',state);$('.menu').setAttribute('aria-expanded',state)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b){menu(false);return}
 if(b.matches('.menu'))return menu(!$('nav').classList.contains('show'))
 menu(false)
 const d=b.dataset
 if(d.open!==undefined)openRecipe(+d.open)
 if(d.step){changeSlide(+d.step);$('[data-step="'+d.step+'"]').focus({preventScroll:true})}
 if(d.save!==undefined){
 const i=+d.save
 saved=saved.includes(i)?saved.filter(v=>v!==i):[...saved,i]
 try{localStorage.setItem('aiorbio',JSON.stringify(saved))}catch{alert('Storage unavailable. Favorites will last until you leave this page.')}
 render()
 if(modal.open){b.innerHTML=heart+' '+saveLabel(i);b.setAttribute('aria-pressed',saved.includes(i))}
 else $('.heart[data-save="'+i+'"]')?.focus({preventScroll:true})
 }
 if(d.filter||d.find!==undefined){
 if(!$('#grid'))return location.assign('recipes.html#'+(d.filter||'search'))
 filter=d.filter||'All'
 if(!b.closest('.filters')){$('#search').value='';$('#recipes').scrollIntoView()}
 render()
 if(!d.filter)$('#search').focus({preventScroll:true})
 }
})
if($('#feature'))changeSlide(0)
if($('#grid')){
 $('#search').oninput=render
 if(location.hash==='#Saved')filter='Saved'
 if(['#Saved','#search'].includes(location.hash))requestAnimationFrame(()=>{$('#recipes').scrollIntoView();if(filter==='All')$('#search').focus()})
}
render()
