const $ = (id) => document.getElementById(id);
const money = n => '₹' + (Number.isFinite(n) ? n.toLocaleString('en-IN',{maximumFractionDigits:2}) : '0');
function on(id,event,fn){const el=$(id);if(el)el.addEventListener(event,fn);}
function updateTicket(){const p=Math.max(0,Number($('ticketPrice')?.value)||0),pct=Number($('discount')?.value)||0,s=p*pct/100;if($('discountValue'))$('discountValue').textContent=pct+'%';if($('saving'))$('saving').textContent=money(s);if($('finalPrice'))$('finalPrice').textContent=money(p-s);}
function updateSpeed(){const d=Math.max(0,Number($('distance')?.value)||0),t=Number($('time')?.value);if($('speedResult'))$('speedResult').innerHTML=(t>0?(d/t).toLocaleString('en-IN',{maximumFractionDigits:2}):'—')+' <span>m/s</span>';}
function updateGarden(){const l=Math.max(0,Number($('gardenLength')?.value)||0),w=Math.max(0,Number($('gardenWidth')?.value)||0);if($('gardenArea'))$('gardenArea').textContent=(l*w).toLocaleString('en-IN',{maximumFractionDigits:2})+' m²';if($('gardenPerimeter'))$('gardenPerimeter').textContent=(2*(l+w)).toLocaleString('en-IN',{maximumFractionDigits:2})+' m';}
function updateCircle(){const r=Number($('radius')?.value);if(!Number.isFinite(r))return;if($('radiusValue'))$('radiusValue').textContent=r+' m';if($('diameter'))$('diameter').textContent=2*r+' m';if($('circumference'))$('circumference').textContent=(2*3.14*r).toFixed(1)+' m';if($('circleArea'))$('circleArea').textContent=(3.14*r*r).toFixed(1)+' m²';}
['ticketPrice','discount'].forEach(id=>on(id,'input',updateTicket));['distance','time'].forEach(id=>on(id,'input',updateSpeed));['gardenLength','gardenWidth'].forEach(id=>on(id,'input',updateGarden));on('radius','input',updateCircle);
if($('ticketPrice'))updateTicket();if($('distance'))updateSpeed();if($('gardenLength'))updateGarden();if($('radius'))updateCircle();

const rideDetails={
 ferris:{emoji:'🎡',title:'Number World – Ferris Wheel',text:'A Ferris wheel is a wonderful example of a circle. Its radius is 15 m, so its diameter is twice the radius. The wheel also turns through a full 360° rotation.',formula:'Diameter = 2 × 15 = 30 m  |  Circumference ≈ 94.2 m'},
 coaster:{emoji:'🎢',title:'Geometry Park – Roller Coaster',text:'The roller coaster zone is planned as a rectangle measuring 60 m by 20 m. Curves, angles and strong geometric shapes help us understand how rides are designed.',formula:'Area = 60 × 20 = 1,200 m²'},
 garden:{emoji:'🌼',title:'Measurement Garden',text:'Our rectangular garden is 12 m long and 8 m wide. Area tells us how much ground it covers, while perimeter tells us the distance around it.',formula:'Area = 96 m²  |  Perimeter = 40 m'},
 water:{emoji:'🛶',title:'Water Rush – Water Ride',text:'A water ride helps us explore speed, distance and time. If a ride travels 120 metres in 20 seconds, we can calculate its average speed.',formula:'Speed = 120 ÷ 20 = 6 m/s'},
 maze:{emoji:'🧩',title:'Maths Maze',text:'The Maths Maze is all about patterns, logical thinking and problem-solving. Look for clues, test ideas and use reasoning to find the right path.',formula:'Think carefully • Spot patterns • Solve step by step'},
 data:{emoji:'📊',title:'Data Discovery Zone',text:'We asked 100 visitors which ride they liked most. A bar graph makes the answers easy to compare and helps park managers make decisions.',formula:'Water Ride: 40%  |  Roller Coaster: 30%'}
};
function openRide(key){const d=rideDetails[key];if(!d||!$('rideModal'))return;$('modalEmoji').textContent=d.emoji;$('modalTitle').textContent=d.title;$('modalText').textContent=d.text;$('modalFormula').textContent=d.formula;$('rideModal').classList.add('show');$('rideModal').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeRide(){if(!$('rideModal'))return;$('rideModal').classList.remove('show');$('rideModal').setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openRide(b.dataset.open)));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',closeRide));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeRide();});

const mapData={
 ferris:['🎡','Ferris Wheel','A giant circle that helps us understand radius, diameter and circumference.','Radius = 15 m','Circle & π'],
 coaster:['🎢','Roller Coaster','A rectangular ride zone filled with curves, shapes and angles.','60 m × 20 m','Area & Geometry'],
 water:['🛶','Water Ride','A winding water adventure where distance and time help calculate speed.','40 m × 10 m','Speed & Measurement'],
 garden:['🌼','Garden','A green rectangular space where we calculate area and fencing.','12 m × 8 m','Area & Perimeter'],
 fountain:['⛲','Central Fountain','A circular fountain at the heart of the park.','Radius = 10 m','Circle & Area'],
 carousel:['🎠','Merry-Go-Round','A circular ride that spins visitors around its centre.','Radius = 6 m','Circle & Circumference'],
 food:['🍿','Food Stall','A rectangular stall for snacks and refreshments.','8 m × 4 m','Rectangle & Area']
};
document.querySelectorAll('[data-zone]').forEach(btn=>btn.addEventListener('click',()=>{const d=mapData[btn.dataset.zone];if(!d)return;document.querySelectorAll('[data-zone]').forEach(x=>x.classList.remove('active'));btn.classList.add('active');['mapEmoji','mapTitle','mapDescription','mapMetric','mapConcept'].forEach((id,i)=>{if($(id))$(id).textContent=d[i]});}));
if(document.querySelector('[data-zone="ferris"]'))document.querySelector('[data-zone="ferris"]').classList.add('active');

const questions=[
 {q:'A rectangular garden is 12 m long and 8 m wide. What is its area?',a:['20 m²','96 m²','40 m²','120 m²'],correct:1,why:'Area = length × breadth = 12 × 8 = 96 m².'},
 {q:'A ticket costs ₹500. What is the price after a 10% discount?',a:['₹400','₹450','₹490','₹550'],correct:1,why:'10% of ₹500 is ₹50. Final price = ₹500 − ₹50 = ₹450.'},
 {q:'A ride travels 120 metres in 20 seconds. What is its speed?',a:['4 m/s','5 m/s','6 m/s','8 m/s'],correct:2,why:'Speed = distance ÷ time = 120 ÷ 20 = 6 m/s.'},
 {q:'A Ferris wheel has a radius of 15 m. What is its diameter?',a:['15 m','25 m','30 m','45 m'],correct:2,why:'Diameter = 2 × radius = 2 × 15 = 30 metres.'},
 {q:'In a survey of 100 visitors, 40 prefer the Water Ride. What percentage is this?',a:['10%','20%','30%','40%'],correct:3,why:'40 out of 100 visitors means 40%.'}
];
if($('quizContent')){
 let qIndex=0,score=0,answered=false;
 function renderQuestion(){const q=questions[qIndex];answered=false;$('quizProgress').textContent=`QUESTION ${qIndex+1} OF ${questions.length}`;$('progressFill').style.width=((qIndex+1)/questions.length*100)+'%';$('quizContent').innerHTML=`<div class="quiz-question">${q.q}</div><div class="quiz-options">${q.a.map((a,i)=>`<button data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join('')}</div>`;$('quizFeedback').textContent='';$('quizScore').textContent='SCORE: '+score;$('nextQuestion').disabled=true;$('nextQuestion').textContent=qIndex===questions.length-1?'See my result →':'Next question →';document.querySelectorAll('.quiz-options button').forEach(b=>b.addEventListener('click',()=>chooseAnswer(Number(b.dataset.answer))));}
 function chooseAnswer(index){if(answered)return;answered=true;const q=questions[qIndex];document.querySelectorAll('.quiz-options button').forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add('correct');else if(i===index)b.classList.add('wrong')});if(index===q.correct){score++;$('quizFeedback').textContent='✓ Brilliant! '+q.why}else{$('quizFeedback').textContent='Not quite! '+q.why}$('quizScore').textContent='SCORE: '+score;$('nextQuestion').disabled=false;}
 $('nextQuestion').addEventListener('click',()=>{if(!answered)return;if(qIndex<questions.length-1){qIndex++;renderQuestion();return;}$('quizProgress').textContent='QUIZ COMPLETE';$('progressFill').style.width='100%';$('quizContent').innerHTML=`<div class="quiz-question">${score===5?'🏆 Amazing! A perfect score!':score>=3?'🎉 Great work!':'🌟 Keep practising!'}</div><p style="color:#74809a;font-size:14px">You scored <b style="color:#17336e">${score} out of ${questions.length}</b>. ${score===5?'You are a Maths Park Champion!':'Explore the Maths Lab and try again to improve your score.'}</p>`;$('quizFeedback').textContent='Thanks for playing the Maths Park Quiz!';$('nextQuestion').textContent='Play again ↻';$('nextQuestion').disabled=false;$('nextQuestion').onclick=()=>{qIndex=0;score=0;$('nextQuestion').onclick=null;renderQuestion();};});
 renderQuestion();
}
on('menuToggle','click',()=>$('navMenu')?.classList.toggle('open'));
document.querySelectorAll('#navMenu a').forEach(a=>a.addEventListener('click',()=>$('navMenu')?.classList.remove('open')));
