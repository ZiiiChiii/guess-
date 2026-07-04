let list=[],i=0,c=0,s=0,t=180,intv;
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}
function next(){if(i>=list.length){shuffle(words);list=[...words];i=0;}word.textContent=list[i++];score.textContent=`答對:${c} 跳過:${s}`;}
function startGame(){start.classList.add("hide");game.classList.remove("hide");list=[...words];shuffle(list);c=0;s=0;i=0;t=180;next();timer.textContent="03:00";intv=setInterval(()=>{t--;let m=String(Math.floor(t/60)).padStart(2,"0"),ss=String(t%60).padStart(2,"0");timer.textContent=`${m}:${ss}`;if(t<=0){clearInterval(intv);game.classList.add("hide");end.classList.remove("hide");end.innerHTML=`<h1>遊戲結束</h1><h2>答對 ${c} 題</h2><p>跳過 ${s} 題</p><button onclick="location.reload()">再玩一次</button>`;}},1000)}
function correct(){c++;next()}
function skip(){s++;next()}