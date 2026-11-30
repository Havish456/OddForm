const templates = [
  {
    id: "aura",
    title: "Future / Form",
    category: "Studio",
    description: "An atmospheric launchpad for ambitious ideas.",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#111119;color:#f5f2fb;font:13px Arial,sans-serif}.nav{display:flex;justify-content:space-between;padding:22px 7%;font-size:10px;letter-spacing:1px}.nav b{color:#d7ff70}.hero{position:relative;min-height:77vh;padding:8vh 9%;display:flex;flex-direction:column;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at 75% 40%,#554281 0,transparent 36%)}.orb{position:absolute;width:240px;height:240px;right:13%;top:19%;border:1px solid #d7ff707c;border-radius:50%;box-shadow:inset 0 0 60px #9eff7524,0 0 55px #a78bfa29}.orb:after{content:"";position:absolute;inset:30px;border:1px solid #a78bfa}.hero h1{position:relative;z-index:1;font-size:clamp(54px,11vw,120px);line-height:.78;letter-spacing:-.09em;margin:0}.hero h1 i{font-style:normal;color:#d7ff70}.hero p{position:relative;z-index:1;max-width:290px;color:#bab6c8;line-height:1.7;margin-top:27px}.cta{width:max-content;margin-top:10px;padding:13px 17px;border:1px solid #ffffff50;background:linear-gradient(140deg,#eaffb5,#d7ff70 60%,#acdb47);color:#171a13;font-size:10px;box-shadow:inset 0 1px #fff;}</style></head><body><nav class="nav"><b>FUTURE / FORM®</b><span>IDEAS IN A NEW LIGHT</span><span>MENU +</span></nav><main class="hero"><div class="orb"></div><h1>Design<br>the <i>next.</i></h1><p>We build luminous digital experiences for people making tomorrow happen.</p><span class="cta">Enter the future ↗</span></main></body></html>`
  },
  {
    id: "kinetic",
    title: "Luma Objects",
    category: "Commerce",
    description: "A future-facing storefront for thoughtful objects.",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#ddfcf5;color:#142d32;font:13px Arial,sans-serif}.nav{padding:21px 6%;display:flex;justify-content:space-between;font-size:10px;letter-spacing:.8px}.hero{margin:10px auto;width:90%;min-height:69vh;padding:8%;position:relative;overflow:hidden;border-radius:3px;background:linear-gradient(120deg,#c7f7e8,#ecfff2 58%,#d0ecff)}.glow{position:absolute;width:280px;height:280px;right:10%;top:13%;border-radius:50%;background:radial-gradient(circle at 34% 29%,#fff 0,#bbffe8 16%,#75d9cf 47%,#ad9af1 75%,transparent);box-shadow:inset -17px -20px 34px #2b7c7860,0 22px 65px #59aebb66}.hero h1{position:relative;z-index:1;font-size:clamp(48px,9vw,100px);line-height:.78;letter-spacing:-.09em;margin:0}.hero h1 i{font-style:normal;color:#487f8d}.note{position:absolute;bottom:10%;left:8%;font:9px Arial,sans-serif;letter-spacing:1px}.shop{position:absolute;right:8%;bottom:10%;padding:12px 15px;border:1px solid #ffffffb0;border-radius:3px;background:#ffffffa8;box-shadow:inset 0 1px #fff;backdrop-filter:blur(8px);font-size:10px}.foot{padding:10px 6%;font-size:9px;letter-spacing:1px}</style></head><body><nav class="nav"><b>LUMA OBJECTS</b><span>USEFUL THINGS, BEAUTIFULLY MADE</span><span>BAG (0)</span></nav><main class="hero"><div class="glow"></div><h1>Live with<br><i>lightness.</i></h1><span class="note">OBJECTS FOR A SOFTER FUTURE</span><span class="shop">Discover the collection ↗</span></main><footer class="foot">DESIGNED WITH CARE · MADE TO LAST</footer></body></html>`
  },
  {
    id: "blueprint",
    title: "Night School",
    category: "Portfolio",
    description: "A midnight portfolio for work that breaks the grid.",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#111827;color:#f1f3eb;font:13px Arial,sans-serif}.nav{display:flex;justify-content:space-between;padding:22px 7%;font-size:10px;letter-spacing:1px}.hero{min-height:76vh;padding:8vh 8%;position:relative;overflow:hidden;background-image:linear-gradient(#ffffff09 1px,transparent 1px),linear-gradient(90deg,#ffffff09 1px,transparent 1px);background-size:38px 38px}.hero:after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 70% 40%,transparent 0,transparent 19%,#111827df 68%)}.hero h1{position:relative;z-index:1;font-size:clamp(56px,12vw,126px);line-height:.76;letter-spacing:-.1em;margin:8vh 0 0}.hero h1 i{font-style:normal;color:#86e9e1}.tag{position:relative;z-index:1;display:inline-block;margin-top:25px;padding:9px 12px;border:1px solid #86e9e1a0;border-radius:30px;color:#b5eee5;font-size:9px;letter-spacing:1px}.mark{position:absolute;z-index:1;right:14%;top:27%;width:115px;height:115px;border:1px solid #86e9e1;border-radius:50%;box-shadow:0 0 50px #69e9ce48,inset 0 0 25px #69e9ce25}.mark:after{content:"";position:absolute;inset:22px;border:1px solid #c6ff9a;border-radius:50%}footer{padding:17px 7%;border-top:1px solid #ffffff22;font-size:9px;letter-spacing:1px}</style></head><body><nav class="nav"><b>NIGHT SCHOOL®</b><span>DESIGN / DIRECTION / OTHER</span><span>LET'S TALK ↗</span></nav><main class="hero"><div class="mark"></div><h1>Make<br>some<br><i>noise.</i></h1><span class="tag">INDEPENDENT CREATIVE PRACTICE</span></main><footer>SELECTED EXPERIMENTS · 2022—26</footer></body></html>`
  },
  {
    id: "orbit",
    title: "Orbit",
    category: "Studio",
    description: "A launch page for ideas with their own gravity.",
    style: "orbit",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#d9e3d3;color:#202720;font:14px Arial,sans-serif}.nav{display:flex;justify-content:space-between;padding:24px 7%;font-size:11px;letter-spacing:1px}.hero{padding:10vh 9%;position:relative;min-height:75vh;display:flex;flex-direction:column;justify-content:center}.hero:after,.hero:before{content:"";position:absolute;border:1px solid #687c64;border-radius:50%;width:240px;height:240px;right:13%;top:20%}.hero:before{width:170px;height:170px;right:17%;top:27%}.hero h1{font-size:clamp(48px,10vw,110px);line-height:.82;letter-spacing:-.08em;margin:0;max-width:700px}.hero p{max-width:310px;line-height:1.6;color:#52644f;margin-top:30px}.cta{width:max-content;margin-top:16px;padding:13px 18px;background:#1f2921;color:#e5efdc;font-size:11px}footer{padding:18px 7%;border-top:1px solid #b5c3af;font-size:9px;letter-spacing:1px}</style></head><body><nav class="nav"><b>orbit®</b><span>INDEPENDENT THINKING · 2025</span></nav><main class="hero"><h1>Ideas<br>in their<br>own orbit.</h1><p>We build digital products for a world that hasn't caught up with its imagination yet.</p><span class="cta">Meet the studio ↗</span></main><footer>STRATEGY · DESIGN · DEVELOPMENT</footer></body></html>`
  },
  {
    id: "sunday",
    title: "Sunday Best",
    category: "Portfolio",
    description: "A playful portfolio for work that speaks up.",
    style: "sunday",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#f3e8d2;color:#25382e;font:14px Arial,sans-serif}.nav{padding:24px 7%;display:flex;justify-content:space-between;font-size:11px}.hero{min-height:72vh;padding:8vh 8%;position:relative;display:flex;align-items:center}.hero h1{font-size:clamp(56px,12vw,130px);letter-spacing:-.09em;line-height:.75;margin:0;position:relative;z-index:2}.hero h1 i{font-weight:400;color:#e97252}.sun{position:absolute;width:220px;height:220px;background:#ef7856;border-radius:50%;right:13%;top:20%}.caption{position:absolute;right:9%;bottom:16%;font-size:10px;line-height:1.7;max-width:140px}.bottom{padding:17px 7%;border-top:1px solid #d2c4ac;display:flex;justify-content:space-between;font-size:9px}</style></head><body><nav class="nav"><b>Sunday Best®</b><span>DESIGNER / ART DIRECTOR</span><span>MENU +</span></nav><main class="hero"><div class="sun"></div><h1>Good<br>things<br><i>happen.</i></h1><div class="caption">Independent designer making cheerful things for a complicated world. Currently available for select projects ↗</div></main><footer class="bottom"><span>SELECTED WORK 2021 — 25</span><span>BASED IN BROOKLYN, NY</span></footer></body></html>`
  },
  {
    id: "objects",
    title: "Objects Dept.",
    category: "Commerce",
    description: "A tactile shopfront for things worth keeping.",
    style: "objects",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#e8c7b5;color:#322b27;font:13px Arial,sans-serif}.nav{padding:22px 6%;display:flex;justify-content:space-between;font-size:10px;letter-spacing:.5px}.hero{margin:20px auto;background:#f5eee3;width:87%;min-height:67vh;display:flex;align-items:center;position:relative;padding:8%}.hero h1{font-size:clamp(45px,9vw,100px);line-height:.82;letter-spacing:-.09em;margin:0;position:relative;z-index:2}.shape{position:absolute;right:11%;top:20%;width:180px;height:230px;background:#758a72;border-radius:90px 90px 4px 4px}.shape:after{content:"";position:absolute;width:90px;height:90px;background:#d99169;border-radius:50%;right:-18px;top:-20px}.caption{position:absolute;bottom:9%;left:8%;font-size:9px;letter-spacing:1px}.link{position:absolute;right:8%;bottom:9%;font-size:10px;border-bottom:1px solid;padding-bottom:5px}</style></head><body><nav class="nav"><b>OBJECTS DEPT.</b><span>FURNITURE · THINGS · SMALL JOYS</span><span>BAG (0)</span></nav><main class="hero"><div class="shape"></div><h1>Keep<br>good<br><i>company.</i></h1><span class="caption">MADE SLOW. LOVED LONG.</span><span class="link">Shop the collection ↗</span></main></body></html>`
  },
  {
    id: "signal",
    title: "Signal / Noise",
    category: "Studio",
    description: "A calmer dashboard for your busy little brain.",
    style: "signal",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#1e2423;color:#e8e8d9;font:12px Arial,sans-serif}.nav{padding:20px 6%;display:flex;justify-content:space-between;border-bottom:1px solid #3c4440;font-size:10px}.main{padding:8vh 8%;min-height:75vh}.label{font-size:9px;letter-spacing:2px;color:#a6c45e}.main h1{font-size:clamp(48px,9vw,100px);line-height:.86;letter-spacing:-.08em;margin:24px 0 12px}.main p{color:#a1aaa2;line-height:1.7;max-width:320px}.bars{height:100px;display:flex;align-items:end;gap:8px;margin-top:26px}.bars i{width:20px;background:#a6c45e;height:48%}.bars i:nth-child(2){height:75%;background:#df7355}.bars i:nth-child(3){height:60%}.bars i:nth-child(4){height:100%;background:#dfc184}.bars i:nth-child(5){height:35%}footer{border-top:1px solid #3c4440;padding:16px 6%;color:#96a098;font-size:9px}</style></head><body><nav class="nav"><b>S/N — SIGNAL / NOISE</b><span>THOUGHTS, IN ORDER</span><span>GET IN TOUCH ↗</span></nav><main class="main"><div class="label">STRATEGY × SYSTEMS × SIGNAL</div><h1>Make room<br>for signal.</h1><p>A small independent studio helping good teams find focus, build better tools, and do their best work.</p><div class="bars"><i></i><i></i><i></i><i></i><i></i></div></main><footer>LESS NOISE. MORE MEANING. &nbsp;&nbsp; © 2025</footer></body></html>`
  },
  {
    id: "fieldnotes",
    title: "Fieldnotes",
    category: "Editorial",
    description: "A digital journal for the curious and observant.",
    style: "fieldnotes",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#e3ddd0;color:#292b24;font:13px Georgia,serif}.nav{padding:22px 7%;display:flex;justify-content:space-between;border-bottom:1px solid #c9c1b2;font:9px Arial,sans-serif;letter-spacing:1px}.hero{padding:8vh 8%;min-height:68vh;position:relative}.over{font:9px Arial,sans-serif;letter-spacing:2px}.hero h1{font-size:clamp(58px,11vw,120px);line-height:.78;letter-spacing:-.08em;margin:28px 0 20px}.hero p{font-size:14px;line-height:1.7;max-width:320px;color:#616157}.stamp{position:absolute;right:11%;top:32%;border:1px solid #59634c;border-radius:50%;width:100px;height:100px;display:grid;place-items:center;text-align:center;font:9px Arial,sans-serif;transform:rotate(12deg)}footer{padding:18px 8%;border-top:1px solid #c9c1b2;font:9px Arial,sans-serif;letter-spacing:1px}</style></head><body><nav class="nav"><b>FIELDNOTES — NO. 08</b><span>A JOURNAL FOR NOTICING</span><span>ARCHIVE ↗</span></nav><main class="hero"><div class="over">ON THE ART OF PAYING ATTENTION</div><h1>Small<br>things,<br><i>closely.</i></h1><p>Dispatches from the in-between. Observations, questions, and other things worth carrying with you.</p><div class="stamp">ISSUE 08<br>SPRING ’25</div></main><footer>WORDS FROM SOMEWHERE IN THE WORLD</footer></body></html>`
  },
  {
    id: "afterhours",
    title: "After Hours",
    category: "Portfolio",
    description: "A late-night landing page for a big little event.",
    style: "afterhours",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#27223a;color:#f5efd9;font:12px Arial,sans-serif}.nav{padding:22px 7%;display:flex;justify-content:space-between;font:9px Arial,sans-serif;letter-spacing:1px}.hero{min-height:73vh;padding:7vh 8%;position:relative;display:flex;flex-direction:column;justify-content:center;background:radial-gradient(ellipse at 75% 45%,#63446e 0,#27223a 48%)}.hero h1{font-size:clamp(58px,12vw,130px);letter-spacing:-.09em;line-height:.76;margin:0;position:relative;z-index:1}.hero h1 span{color:#f18a68}.date{font:10px Arial,sans-serif;letter-spacing:2px;margin:27px 0}.button{width:max-content;padding:12px 16px;background:#d9ef72;color:#27223a;font-size:10px}.moon{position:absolute;width:115px;height:115px;border:1px solid #efb778;border-radius:50%;right:15%;top:23%;box-shadow:0 0 80px #ec947d55}footer{padding:17px 7%;border-top:1px solid #514762;font-size:9px;letter-spacing:1px}</style></head><body><nav class="nav"><b>AFTER HOURS ✳</b><span>A NIGHT FOR WHAT'S NEXT</span><span>OCT 18 — 19</span></nav><main class="hero"><div class="moon"></div><h1>Stay<br>up for<br><span>ideas.</span></h1><p class="date">BROOKLYN · 8PM TILL LATE</p><span class="button">Save your spot ↗</span></main><footer>GOOD PEOPLE. STRANGE IDEAS. LOUD MUSIC.</footer></body></html>`
  },
  {
    id: "matter",
    title: "Matter Study",
    category: "Experimental",
    description: "A touchable little universe with its own gravity.",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}html,body{width:100%;height:100%;margin:0}body{overflow:hidden;background:#101018;color:#f5f2fb;font:13px Arial,sans-serif}main{position:relative;width:100%;height:100%;min-height:420px;overflow:hidden;background:radial-gradient(ellipse at 67% 46%,#30254b 0,transparent 46%),#101018}canvas{position:absolute;inset:0;width:100%;height:100%}.nav,footer{position:absolute;z-index:2;right:6%;left:6%;display:flex;justify-content:space-between;font:9px Arial,sans-serif;letter-spacing:1px}.nav{top:24px}.nav b{color:#d7ff70}footer{bottom:22px;color:#a6a2b3}.copy{position:absolute;z-index:1;top:50%;left:11%;width:min(510px,76%);transform:translateY(-50%);pointer-events:none}.label{color:#d7ff70;font:9px monospace;letter-spacing:2px}.copy h1{margin:20px 0;font-size:clamp(52px,10vw,112px);line-height:.82;letter-spacing:-.09em}.copy h1 em{color:#b89cff;font-style:normal}.copy p{max-width:320px;color:#c0bdca;font-size:12px;line-height:1.75}.controls{display:flex;gap:8px;margin-top:24px;pointer-events:auto}.controls button{padding:11px 14px;border:1px solid #ffffff3b;border-radius:3px;background:#ffffff12;color:#f5f2fb;cursor:pointer;font:10px Arial,sans-serif;backdrop-filter:blur(8px)}.controls button:hover{border-color:#d7ff70}.controls b{color:#d7ff70}.hint{margin-top:17px;color:#858191;font:8px monospace;letter-spacing:.08em}@media(max-width:600px){.copy{left:7%;width:86%}.copy h1{font-size:clamp(48px,13vw,74px)}.nav,footer{right:7%;left:7%;font-size:7px}.controls button{padding:10px}}</style></head><body><main><canvas aria-hidden="true"></canvas><nav class="nav"><b>MATTER / STUDY</b><span>INTERACTIVE PHYSICS No. 010</span><span>MOVE · TAP · PLAY</span></nav><section class="copy"><div class="label">A SMALL UNIVERSE, IN MOTION</div><h1>Everything<br>is <em>in motion.</em></h1><p>Give the shapes a nudge. They follow your cursor, find each other, and settle into their own little orbit.</p><div class="controls"><button type="button" id="gravity">Gravity <b>ON</b></button><button type="button" id="reset">Reset field ↺</button></div><div class="hint">MOVE TO ATTRACT · CLICK TO ADD MATTER</div></section><footer><span>MATTER IS NEVER REALLY STILL</span><span>ODDFORM EXPERIMENTS · 010</span></footer></main><script>(()=>{const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),colors=['#d7ff70','#a78bfa','#72e6dd','#ff8a75','#f4f3f8'];let width=0,height=0,gravity=true,pointer=null,balls=[],frame=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;function resize(){const rect=canvas.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,2);width=rect.width;height=rect.height;canvas.width=width*ratio;canvas.height=height*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)}function addBall(x,y,vx=(Math.random()-.5)*2,vy=(Math.random()-.5)*2){const r=8+Math.random()*18;balls.push({x,y,vx,vy,r,color:colors[Math.floor(Math.random()*colors.length)]})}function reset(){balls=[];for(let i=0;i<31;i++)addBall(width*(.48+Math.random()*.46),height*(.18+Math.random()*.65))}function draw(){ctx.clearRect(0,0,width,height);for(let i=0;i<balls.length;i++){const a=balls[i];if(!reduced){a.vy+=gravity ? 0.035 : 0;a.vx*=.998;a.vy*=.998;if(pointer){const dx=pointer.x-a.x,dy=pointer.y-a.y,d=Math.hypot(dx,dy);if(d<150&&d>0){const force=(1-d/150)*.055;a.vx+=dx/d*force;a.vy+=dy/d*force}}a.x+=a.vx;a.y+=a.vy;if(a.x<a.r||a.x>width-a.r)a.vx*=-.86;if(a.y<a.r||a.y>height-a.r)a.vy*=-.84;a.x=Math.max(a.r,Math.min(width-a.r,a.x));a.y=Math.max(a.r,Math.min(height-a.r,a.y));for(let j=i+1;j<balls.length;j++){const b=balls[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),min=a.r+b.r;if(d>0&&d<min){const nx=dx/d,ny=dy/d,overlap=(min-d)/2;a.x-=nx*overlap;a.y-=ny*overlap;b.x+=nx*overlap;b.y+=ny*overlap;const impulse=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(impulse>0){a.vx-=impulse*nx;b.vx+=impulse*nx;a.vy-=impulse*ny;b.vy+=impulse*ny}}}}ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fillStyle=a.color;ctx.globalAlpha=.78;ctx.fill();ctx.globalAlpha=1;ctx.beginPath();ctx.arc(a.x-a.r*.3,a.y-a.r*.35,a.r*.2,0,Math.PI*2);ctx.fillStyle='#ffffffaa';ctx.fill()}if(!reduced)frame=requestAnimationFrame(draw)}resize();reset();draw();addEventListener('resize',()=>{resize();balls.forEach(b=>{b.x=Math.min(b.x,width-b.r);b.y=Math.min(b.y,height-b.r)});if(reduced)draw()});addEventListener('pointermove',e=>{pointer={x:e.clientX,y:e.clientY}});addEventListener('pointerleave',()=>pointer=null);addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;for(let i=0;i<3;i++)addBall(e.clientX,e.clientY,(Math.random()-.5)*5,(Math.random()-.5)*5);if(reduced)draw()});document.querySelector('#gravity').addEventListener('click',e=>{gravity=!gravity;e.currentTarget.innerHTML='Gravity <b>'+(gravity?'ON':'OFF')+'</b>'});document.querySelector('#reset').addEventListener('click',()=>{reset();if(reduced)draw()});})();</script></body></html>`
  }
];

const grid = document.querySelector("#template-grid");
const searchInput = document.querySelector("#template-search");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const dialog = document.querySelector("#preview-dialog");
const previewFrame = document.querySelector("#preview-frame");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");
let activeFilter = "All";
let activeTemplate = null;

function previewMarkup(template) {
  const styles = {
    aura: { bg: "#17151f", fg: "#f4f0e9", accent: "#d7ff70", type: "IDEAS IN A NEW LIGHT", word: "Design<br>the next.", extra: "mini-prism" },
    kinetic: { bg: "#d9f7ee", fg: "#142d32", accent: "#84e4d3", type: "OBJECTS FOR A SOFTER FUTURE", word: "Live with<br>lightness.", extra: "mini-rings" },
    blueprint: { bg: "#111827", fg: "#f1f3eb", accent: "#86e9e1", type: "DESIGN / DIRECTION / OTHER", word: "Make some<br>noise.", extra: "mini-waves" },
    orbit: { bg: "#d9e3d3", fg: "#202720", accent: "#a6bd51", type: "STUDIO FOR TOMORROW", word: "Ideas in<br>their own orbit.", extra: "mini-orbit" },
    sunday: { bg: "#f3e8d2", fg: "#25382e", accent: "#e97252", type: "DESIGNER / ART DIRECTOR", word: "Good things<br>happen.", extra: "mini-grid-art" },
    objects: { bg: "#e8c7b5", fg: "#322b27", accent: "#758a72", type: "FURNITURE · THINGS · SMALL JOYS", word: "Keep good<br>company.", extra: "mini-poster" },
    signal: { bg: "#1e2423", fg: "#e8e8d9", accent: "#a6c45e", type: "STRATEGY × SYSTEMS × SIGNAL", word: "Make room<br>for signal.", extra: "mini-bars" },
    fieldnotes: { bg: "#e3ddd0", fg: "#292b24", accent: "#59634c", type: "A JOURNAL FOR NOTICING", word: "Small things,<br>closely.", extra: "mini-stamp" },
    afterhours: { bg: "#27223a", fg: "#f5efd9", accent: "#f18a68", type: "A NIGHT FOR WHAT'S NEXT", word: "Stay up for<br>ideas.", extra: "mini-side" },
    matter: { bg: "#101018", fg: "#f5f2fb", accent: "#d7ff70", type: "A SMALL UNIVERSE, IN MOTION", word: "Everything<br>is in motion.", extra: "mini-matter" }
  }[template.id];
  const extra = {
    aura: '<div class="mini-prism"></div>',
    kinetic: '<div class="mini-rings"></div>',
    blueprint: '<div class="mini-waves"></div>',
    orbit: '<div class="mini-orbit"></div>',
    sunday: '<div class="mini-grid-art"><i></i><i></i><i></i><i></i></div>',
    objects: '<div class="mini-poster"></div>',
    signal: '<div class="mini-bars"><i></i><i></i><i></i><i></i><i></i></div>',
    fieldnotes: '<div class="mini-stamp">ISSUE 08<br>SPRING</div>',
    afterhours: '<div class="mini-side"></div>',
    matter: '<div class="mini-matter"><i></i><i></i><i></i><i></i><i></i></div>'
  }[template.id];
  return `<div class="mini" style="background:${styles.bg};color:${styles.fg}"><div class="mini-top"><span>${template.title.toUpperCase()}</span><span>${styles.type}</span></div>${extra}<div class="mini-center"><div class="mini-heading">${styles.word}</div><div class="mini-sub">${template.description}</div><span class="mini-link" style="background:${styles.accent};color:${styles.fg}">EXPLORE ↗</span></div><div class="mini-bottom"><span>MADE WITH A POINT OF VIEW</span><span>2025</span></div></div>`;
}

function renderTemplates() {
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const filtered = templates.filter((template) => {
    const matchesCategory = activeFilter === "All" || template.category === activeFilter;
    const matchesQuery = `${template.title} ${template.category} ${template.description}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
  const visible = grid.dataset.mode === "featured" ? templates.slice(0, 3) : filtered;
  grid.innerHTML = visible.map((template, index) => `
    <article class="template-card">
      <button class="card-preview" data-template-id="${template.id}" aria-label="Preview ${template.title}" style="--card-index:${index};background:${previewBackground(template.id)}">
        ${previewMarkup(template)}
      </button>
      <div class="card-meta"><span class="card-title">${template.title}</span><span class="card-category">${template.category}</span></div>
      <p class="card-description">${template.description}</p>
    </article>
  `).join("");
  if (emptyState) emptyState.hidden = visible.length !== 0;
  const collectionCount = document.querySelector("#collection-count");
  if (collectionCount) collectionCount.textContent = String(filtered.length).padStart(2, "0");
}

function previewBackground(id) {
  const backgrounds = {
    aura: "#17151f", kinetic: "#d9f7ee", blueprint: "#111827",
    orbit: "#d9e3d3", sunday: "#f3e8d2", objects: "#e8c7b5",
    signal: "#1e2423", fieldnotes: "#e3ddd0", afterhours: "#27223a", matter: "#101018"
  };
  return backgrounds[id];
}

function previewPhysicsRuntime() {
  const nodes = [...document.querySelectorAll(".orb,.glow,.mark,.sun,.shape,.bars i,.stamp,.moon")];
  if (!nodes.length) {
    const object = document.createElement("div");
    object.className = "physics-object";
    object.setAttribute("aria-hidden", "true");
    document.body.append(object);
    nodes.push(object);
  }
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hint = document.createElement("div");
  hint.className = "physics-hint";
  hint.textContent = reducedMotion ? "REDUCED MOTION ENABLED" : "MOVE TO DISTURB · CLICK TO PULSE";
  document.body.append(hint);

  if (reducedMotion) return;
  const bodies = nodes.map((element) => {
    const rect = element.getBoundingClientRect();
    element.style.translate = "0px 0px";
    element.style.willChange = "translate";
    return {
      element,
      homeX: rect.left + rect.width / 2,
      homeY: rect.top + rect.height / 2,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0
    };
  });
  let pointer = null;
  let frame = 0;
  const animate = () => {
    bodies.forEach((body) => {
      let forceX = -body.x * 0.035;
      let forceY = -body.y * 0.035;
      if (pointer) {
        const dx = body.homeX + body.x - pointer.x;
        const dy = body.homeY + body.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 170 && distance > 0) {
          const force = (1 - distance / 170) * 0.75;
          forceX += dx / distance * force;
          forceY += dy / distance * force;
        }
      }
      body.vx = (body.vx + forceX) * 0.91;
      body.vy = (body.vy + forceY) * 0.91;
      body.x = Math.max(-35, Math.min(35, body.x + body.vx));
      body.y = Math.max(-35, Math.min(35, body.y + body.vy));
      body.element.style.translate = `${body.x.toFixed(2)}px ${body.y.toFixed(2)}px`;
    });
    frame = window.requestAnimationFrame(animate);
  };
  const applyImpulse = (body, x, y, radius, strength) => {
    const dx = body.homeX + body.x - x;
    const dy = body.homeY + body.y - y;
    const distance = Math.hypot(dx, dy);
    if (distance === 0 || distance >= radius) return;
    const impulse = (1 - distance / radius) * strength;
    body.vx += dx / distance * impulse;
    body.vy += dy / distance * impulse;
    body.x = Math.max(-35, Math.min(35, body.x + dx / distance * impulse));
    body.y = Math.max(-35, Math.min(35, body.y + dy / distance * impulse));
    body.element.style.translate = `${body.x.toFixed(2)}px ${body.y.toFixed(2)}px`;
  };
  window.addEventListener("pointermove", (event) => {
    pointer = { x: event.clientX, y: event.clientY };
    bodies.forEach((body) => applyImpulse(body, pointer.x, pointer.y, 170, 3));
  }, { passive: true });
  window.addEventListener("pointerleave", () => { pointer = null; });
  window.addEventListener("pointerdown", (event) => {
    bodies.forEach((body) => applyImpulse(body, event.clientX, event.clientY, 240, 12));
  });
  animate();
  window.addEventListener("pagehide", () => window.cancelAnimationFrame(frame), { once: true });
}

function interactivePreview(template) {
  if (template.id === "matter") return template.preview;
  const runtime = `<style>.physics-hint{position:fixed;z-index:9999;right:14px;bottom:14px;padding:8px 10px;border:1px solid #ffffff38;border-radius:3px;background:#111119b8;color:#f4f3f8;font:8px monospace;letter-spacing:.06em;backdrop-filter:blur(8px);pointer-events:none}.physics-object{position:fixed;z-index:0;top:28%;right:15%;width:112px;height:112px;border:1px solid #a78bfa70;border-radius:50%;background:radial-gradient(circle at 32% 28%,#d7ff7038,#a78bfa1e 58%,transparent 76%);box-shadow:inset 0 0 30px #a78bfa20,0 0 35px #d7ff7020;pointer-events:none}</style><script>(${previewPhysicsRuntime.toString()})();<\/script>`;
  return template.preview.replace("</body>", `${runtime}</body>`);
}

function openPreview(template) {
  if (!dialog || !previewFrame || !copyButton || !copyStatus) return;
  activeTemplate = template;
  document.querySelector("#dialog-title").textContent = template.title;
  document.querySelector("#dialog-description").textContent = template.description;
  previewFrame.srcdoc = interactivePreview(template);
  copyStatus.textContent = "";
  copyButton.innerHTML = '<span aria-hidden="true">⎘</span> Copy HTML';
  dialog.showModal();
}

function formatCopiedHTML(markup) {
  const parsed = new DOMParser().parseFromString(markup, "text/html");
  const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  const blockTags = new Set(["article", "aside", "blockquote", "body", "canvas", "dd", "details", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "html", "li", "link", "main", "meta", "nav", "ol", "p", "section", "script", "style", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "ul"]);
  const indent = (depth) => "  ".repeat(depth);
  const escapeText = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const escapeAttribute = (value) => escapeText(value).replace(/"/g, "&quot;");

  function formatStylesheet(source, depth) {
    const lines = [];
    let buffer = "";
    let level = 0;
    let quote = "";
    let escaped = false;
    let comment = false;
    let parentheses = 0;
    const push = () => {
      if (buffer.trim()) lines.push(`${indent(depth + level)}${buffer.trim()}`);
      buffer = "";
    };

    for (let index = 0; index < source.length; index += 1) {
      const character = source[index];
      const next = source[index + 1];
      if (comment) {
        buffer += character;
        if (character === "*" && next === "/") {
          buffer += next;
          index += 1;
          comment = false;
        }
        continue;
      }
      if (quote) {
        buffer += character;
        if (escaped) escaped = false;
        else if (character === "\\") escaped = true;
        else if (character === quote) quote = "";
        continue;
      }
      if (character === "/" && next === "*") {
        buffer += "/*";
        index += 1;
        comment = true;
      } else if (character === "'" || character === '"') {
        quote = character;
        buffer += character;
      } else if (character === "(") {
        parentheses += 1;
        buffer += character;
      } else if (character === ")") {
        parentheses = Math.max(0, parentheses - 1);
        buffer += character;
      } else if (character === "{" && parentheses === 0) {
        buffer += " {";
        push();
        level += 1;
      } else if (character === "}" && parentheses === 0) {
        push();
        level = Math.max(0, level - 1);
        lines.push(`${indent(depth + level)}}`);
      } else if (character === ";" && parentheses === 0) {
        buffer += character;
        push();
      } else {
        buffer += character;
      }
    }
    push();
    return lines.join("\n");
  }

  function formatScript(source, depth) {
    let output = "";
    let level = 0;
    let parentheses = 0;
    let brackets = 0;
    let quote = "";
    let escaped = false;
    let lineComment = false;
    let blockComment = false;
    const write = (value) => {
      if (output.endsWith("\n")) output += indent(depth + level);
      output += value;
    };
    const newline = () => {
      output = output.replace(/[ \t]+$/g, "");
      if (output && !output.endsWith("\n")) output += "\n";
    };

    for (let index = 0; index < source.length; index += 1) {
      const character = source[index];
      const next = source[index + 1];
      if (lineComment) {
        write(character);
        if (character === "\n") lineComment = false;
        continue;
      }
      if (blockComment) {
        write(character);
        if (character === "*" && next === "/") {
          write(next);
          index += 1;
          blockComment = false;
        }
        continue;
      }
      if (quote) {
        write(character);
        if (escaped) escaped = false;
        else if (character === "\\") escaped = true;
        else if (character === quote) quote = "";
        continue;
      }
      if (character === "/" && next === "/") {
        write("//");
        index += 1;
        lineComment = true;
      } else if (character === "/" && next === "*") {
        write("/*");
        index += 1;
        blockComment = true;
      } else if (character === "'" || character === '"' || character === "`") {
        quote = character;
        write(character);
      } else if (character === "(") {
        parentheses += 1;
        write(character);
      } else if (character === ")") {
        parentheses = Math.max(0, parentheses - 1);
        write(character);
      } else if (character === "[") {
        brackets += 1;
        write(character);
      } else if (character === "]") {
        brackets = Math.max(0, brackets - 1);
        write(character);
      } else if (character === "{") {
        write(" {");
        newline();
        level += 1;
      } else if (character === "}") {
        newline();
        level = Math.max(0, level - 1);
        write("}");
        newline();
      } else if (character === ";" && parentheses === 0) {
        write(";");
        newline();
      } else if (character === "\n" || character === "\r" || character === "\t" || character === " ") {
        if (output && !output.endsWith("\n") && !output.endsWith(" ")) write(" ");
      } else {
        write(character);
      }
    }
    return output.trim();
  }

  function renderInline(node, depth) {
    if (node.nodeType === Node.TEXT_NODE) return escapeText(node.nodeValue);
    if (node.nodeType === Node.COMMENT_NODE) return `<!--${node.nodeValue}-->`;
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    return renderElement(node, depth, true);
  }

  function renderChildren(element, depth) {
    const lines = [];
    let inlineContent = "";
    const flushInline = () => {
      if (inlineContent.trim()) lines.push(`${indent(depth)}${inlineContent.trim()}`);
      inlineContent = "";
    };

    [...element.childNodes].forEach((child) => {
      if (child.nodeType === Node.ELEMENT_NODE && blockTags.has(child.tagName.toLowerCase())) {
        flushInline();
        lines.push(renderElement(child, depth, false));
      } else if (child.nodeType === Node.TEXT_NODE && !child.nodeValue.trim()) {
        if (inlineContent) inlineContent += child.nodeValue;
      } else {
        inlineContent += renderInline(child, depth);
      }
    });
    flushInline();
    return lines.join("\n");
  }

  function renderElement(element, depth, inline) {
    const tag = element.tagName.toLowerCase();
    const attributes = [...element.attributes]
      .map((attribute) => ` ${attribute.name}="${escapeAttribute(attribute.value)}"`)
      .join("");
    const opening = `<${tag}${attributes}>`;
    if (voidTags.has(tag)) return opening;
    if (tag === "style" || tag === "script") {
      const contents = tag === "style"
        ? formatStylesheet(element.textContent, depth + 1)
        : formatScript(element.textContent, depth + 1);
      return `${indent(depth)}${opening}\n${contents}\n${indent(depth)}</${tag}>`;
    }
    if (inline || !blockTags.has(tag)) {
      return `${opening}${[...element.childNodes].map((child) => renderInline(child, depth)).join("")}</${tag}>`;
    }
    const contents = renderChildren(element, depth + 1);
    return contents
      ? `${indent(depth)}${opening}\n${contents}\n${indent(depth)}</${tag}>`
      : `${indent(depth)}${opening}</${tag}>`;
  }

  return `<!doctype html>\n${renderElement(parsed.documentElement, 0, false)}\n`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderTemplates();
  });
});

if (searchInput) searchInput.addEventListener("input", renderTemplates);
if (grid) grid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-template-id]");
  if (!card) return;
  const template = templates.find((item) => item.id === card.dataset.templateId);
  if (template) openPreview(template);
});
const closeButton = document.querySelector(".close-dialog");
if (closeButton && dialog) closeButton.addEventListener("click", () => dialog.close());
if (dialog) dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
if (copyButton) copyButton.addEventListener("click", async () => {
  if (!activeTemplate) return;
  const html = formatCopiedHTML(interactivePreview(activeTemplate));
  try {
    await navigator.clipboard.writeText(html);
    copyStatus.textContent = "HTML copied — go make it yours.";
    copyButton.innerHTML = '<span aria-hidden="true">✓</span> Copied';
  } catch (error) {
    copyStatus.textContent = "Clipboard access is unavailable in this browser.";
  }
});
document.addEventListener("keydown", (event) => {
  if (searchInput && event.key === "/" && !(dialog && dialog.open) && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

if (grid) renderTemplates();

if (grid && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  grid.addEventListener("pointermove", (event) => {
    const card = event.target.closest(".card-preview");
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty("--card-tilt-x", `${(x * 3).toFixed(2)}deg`);
    card.style.setProperty("--card-tilt-y", `${(-y * 3).toFixed(2)}deg`);
  }, { passive: true });
  grid.addEventListener("pointerout", (event) => {
    const card = event.target.closest(".card-preview");
    if (card && !card.contains(event.relatedTarget)) {
      card.style.removeProperty("--card-tilt-x");
      card.style.removeProperty("--card-tilt-y");
    }
  });
}

const componentStage = document.querySelector(".component-stage");
if (componentStage) {
  const palettes = {
    lime: { name: "Soft signal", hex: "#D7FF70 · #17171E · #F4F3F8" },
    violet: { name: "Ultraviolet", hex: "#B89CFF · #241B38 · #F2EFFA" },
    aqua: { name: "Cold fusion", hex: "#72DFD1 · #12333A · #EDF8F7" }
  };
  const paletteName = document.querySelector("#palette-name");
  const paletteHex = document.querySelector("#palette-hex");
  const settingStatus = document.querySelector("#setting-status");
  const toastStatus = document.querySelector("#toast-status");
  const toastDemo = document.querySelector(".toast-demo");
  let toastTimer;

  componentStage.addEventListener("click", (event) => {
    const paletteButton = event.target.closest(".palette-button");
    if (paletteButton) {
      const palette = palettes[paletteButton.dataset.palette];
      if (!palette) return;
      componentStage.dataset.palette = paletteButton.dataset.palette;
      componentStage.querySelectorAll(".palette-button").forEach((button) => {
        const active = button === paletteButton;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      paletteName.textContent = palette.name;
      paletteHex.textContent = palette.hex;
      return;
    }

    const filterButton = event.target.closest(".demo-chip");
    if (filterButton) {
      componentStage.querySelectorAll(".demo-chip").forEach((button) => {
        const active = button === filterButton;
        button.classList.toggle("is-selected", active);
        button.setAttribute("aria-pressed", String(active));
      });
      return;
    }

    const settingButton = event.target.closest(".setting-row");
    if (settingButton) {
      settingButton.setAttribute("aria-pressed", String(settingButton.getAttribute("aria-pressed") !== "true"));
      settingStatus.textContent = [...componentStage.querySelectorAll(".setting-row")]
        .map((button) => {
          const label = button.querySelector("b").textContent.replace(/^\d+\s*\/\s*/, "");
          return `${label} is ${button.getAttribute("aria-pressed") === "true" ? "on" : "off"}.`;
        })
        .join(" ");
      return;
    }

    const favoriteButton = event.target.closest(".icon-demo");
    if (favoriteButton) {
      const active = favoriteButton.getAttribute("aria-pressed") !== "true";
      favoriteButton.setAttribute("aria-pressed", String(active));
      favoriteButton.classList.toggle("is-selected", active);
      return;
    }

    const actionButton = event.target.closest(".action-demo");
    if (actionButton) {
      actionButton.setAttribute("aria-pressed", String(actionButton.getAttribute("aria-pressed") !== "true"));
      return;
    }

    if (event.target.closest("#trigger-toast")) {
      window.clearTimeout(toastTimer);
      toastDemo.hidden = false;
      toastDemo.classList.remove("is-bouncing");
      void toastDemo.offsetWidth;
      toastDemo.classList.add("is-bouncing");
      toastStatus.textContent = "Toast preview shown.";
      toastTimer = window.setTimeout(() => toastDemo.classList.remove("is-bouncing"), 700);
      return;
    }

    const dismissButton = event.target.closest(".toast-demo > button");
    if (dismissButton) {
      const toast = dismissButton.closest(".toast-demo");
      toast.hidden = true;
      toastStatus.textContent = `${toast.querySelector("b").textContent.replace(/^\d+\s*\/\s*/, "")} dismissed.`;
    }
  });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  document.body.classList.add("motion-enabled");
}

if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let pointerFrame = 0;
  document.addEventListener("pointermove", (event) => {
    if (pointerFrame) return;
    pointerFrame = window.requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
      document.body.classList.add("has-pointer");
      pointerFrame = 0;
    });
  }, { passive: true });
}
