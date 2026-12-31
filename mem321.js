/* 321聖經講義 · 記在心裡（mem321.js，啟示錄）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["主說祂是誰？祂手裡拿著甚麼？",17,18], cloze: ["存活的","死亡和陰間的鑰匙"],
       keys: [["手","主用右手按著仆倒的約翰，說：不要懼怕","1:9–17"],["燈","主在七個金燈臺中間，就是在眾教會中間","1:12–20"],["鑰","祂拿著死亡和陰間的鑰匙","1:17–19"]],
       pic: "海島上一個人仆倒在地，一隻手按在他身上；背後是七盞金燈，燈與燈中間站著一位，手裡握著一把鑰匙。" },
  2: { ask: ["主要以弗所教會怎樣回到起初？",5,5], cloze: ["起初的愛心","回想"],
       keys: [["愛","以弗所有行為有忍耐，卻把起初的愛心離棄了","2:1–7"],["忠","士每拿受患難貧窮，主說務要至死忠心","2:8–11"],["勝","每封信都有給得勝者的應許","2:7–29"]],
       pic: "一盞還亮著的燈，油卻快乾了；有一隻手從燈臺中間伸過來，輕輕扶住它。" },
  3: { ask: ["主站在門外做甚麼？有人開門，祂要怎樣？",20,20], cloze: ["站在門外叩門","一同坐席"],
       keys: [["醒","撒狄按名是活的，其實是死的，主要他警醒","3:1–6"],["敞","主給非拉鐵非一個敞開的門，無人能關","3:7–13"],["叩","主站在門外叩門，要與開門的人同席","3:14–22"]],
       pic: "一扇從外面叩的門，門縫底下透出燈光；門外站著的人，手停在半空，等裡面的人轉動門把。" },
  4: { ask: ["長老們為甚麼說神配得榮耀、尊貴、權柄？",11,11], cloze: ["配得榮耀","創造了萬物"],
       keys: [["門","天上有門開了，有聲音說：你上到這裡來","4:1–2"],["座","寶座安置在天上，有一位坐在上面，周圍都是敬拜的","4:2–8"],["冠","二十四位長老把冠冕放在寶座前","4:9–11"]],
       pic: "一道敞開的門，門裡有一個安穩的寶座，彩虹圍著它；二十四個人一個接一個，把頭上的金冠放在地上。" },
  5: { ask: ["羔羊配拿書卷、揭開七印，是因為祂做了甚麼？",9,9], cloze: ["有羔羊站立","被殺過的"],
       keys: [["卷","寶座上的那一位右手中有書卷，用七印封嚴","5:1–5"],["獅","長老說猶大支派的獅子已經得勝","5:5–6"],["羔","寶座中間站著像是被殺過的羔羊，眾口頌讚","5:6–14"]],
       pic: "一位大力天使喊著：誰配？沒有人回應；一個人低頭哭泣；然後寶座中間，一隻身上有傷痕的羔羊站起來，接過書卷。" },
  6: { ask: ["祭壇底下的靈魂向主喊的是甚麼？",10,10], cloze: ["聖潔真實的主","要等到幾時"],
       keys: [["印","羔羊揭開七印中的前六印","6:1–8"],["喊","祭壇底下的靈魂喊：要等到幾時呢","6:9–11"],["站","忿怒的大日到了，誰能站得住呢","6:12–17"]],
       pic: "一個接一個被揭開的蠟印；祭壇底下一群人抬頭呼喊，天上有手一件一件遞下白衣。" },
  7: { ask: ["羔羊要怎樣牧養他們？神要為他們做甚麼？",17,17], cloze: ["必牧養他們","生命水的泉源"],
       keys: [["印","神的僕人額上受了神的印","7:1–8"],["群","許多沒有人能數過來的人，站在寶座和羔羊面前","7:9–12"],["淚","神必擦去他們一切的眼淚","7:13–17"]],
       pic: "額上蓋了印的人；鏡頭拉遠，白衣的人潮從四面八方走來，手拿棕樹枝；最前面，有一位親手擦去一個人臉上的眼淚。" },
  8: { ask: ["眾聖徒的祈禱和香的煙升到哪裡？",4,4], cloze: ["眾聖徒的祈禱","壇上的火"],
       keys: [["靜","第七印揭開，天上寂靜約有二刻","8:1–2"],["香","香的煙和眾聖徒的祈禱一同升到神面前","8:3–5"],["號","七位天使預備要吹號，前四號各擊打三分之一","8:6–13"]],
       pic: "整個天庭突然靜下來；一位天使舉著金香爐，一縷輕煙帶著無數細小的禱告往上升。" },
  9: { ask: ["其餘的人仍舊不肯脫離甚麼？",20,20], cloze: ["仍舊不悔改","拜鬼魔"],
       keys: [["坑","第五位天使吹號，無底坑被打開","9:1–11"],["河","第六位天使吹號，幼發拉底大河邊的四個使者被釋放","9:13–19"],["悔","其餘的人仍舊不悔改","9:20–21"]],
       pic: "一個打開的黑坑，煙往上冒；坑邊站著一個人，手裡緊抓著一個木頭雕的偶像，不肯放手。" },
  10: { ask: ["約翰吃了小書卷，口中和肚裡的感覺是甚麼？",10,10], cloze: ["甜如蜜","發苦"],
       keys: [["雷","七雷發聲，約翰卻被吩咐封上","10:1–7"],["甜","小書卷吃在口中甜如蜜","10:8–10"],["苦","吃了以後，肚子覺得發苦，還要再說預言","10:10–11"]],
       pic: "一位踏著海與地的天使，手裡展開一卷小書；約翰把書卷捧到嘴邊，一半臉帶著笑，一半臉皺著眉。" },
  11: { ask: ["第七位天使吹號時，天上的大聲音說甚麼？",15,15], cloze: ["都恐懼","歸榮耀"],
       keys: [["量","葦子賜給約翰，量神的殿、祭壇和禮拜的人","11:1–2"],["證","兩個見證人作見證，被殺，又被神叫起來","11:3–13"],["國","第七位天使吹號，世上的國成了主和主基督的國","11:15–19"]],
       pic: "街上兩個倒下的身影，人群圍著不敢散；三天半之後，那兩個人慢慢站起來，天上垂下一道光。" },
  12: { ask: ["弟兄勝過控告他們的，是因為甚麼？",11,11], cloze: ["羔羊的血","不愛惜性命"],
       keys: [["婦","天上現出大異象，一個婦人身披日頭，腳踏月亮","12:1–6"],["戰","天上有了爭戰，龍和牠的使者被摔在地上","12:7–9"],["勝","弟兄勝過牠，是因羔羊的血和自己所見證的道","12:10–17"]],
       pic: "天上一場爭戰，一條大龍從高處被摔下來；地上一個人靜靜站著，沒拿任何武器，只舉起一隻手。" },
  13: { ask: ["經文說聖徒的甚麼就在此？",10,10], cloze: ["忍耐","信心"],
       keys: [["獸","一個獸從海中上來，龍把能力、座位和大權柄給了牠","13:1–10"],["印","另一個獸叫眾人在右手上或額上受印記","13:11–17"],["忍","聖徒的忍耐和信心就是在此","13:9–10"]],
       pic: "一枚做得很像的印章，邊緣卻有點歪；另一個人的額上安靜地發著光，沒有伸手去拿它。" },
  14: { ask: ["聽見從天上來的聲音，說在主裡面而死的人怎樣？",13,13], cloze: ["在主裡面而死的人","勞苦"],
       keys: [["跟","羔羊無論往哪裡去，他們都跟隨他","14:1–5"],["福","永遠的福音要傳給各國各族；在主裡面而死的人有福了","14:6–13"],["收","雲上坐著好像人子的，手裡拿著快鐮刀，地上被收割","14:14–20"]],
       pic: "一隻羔羊走在山路上，後面一長串腳印踩著牠的腳印，一個接著一個，沒有人走偏。" },
  15: { ask: ["這些勝了獸的人唱的是甚麼歌？",3,3], cloze: ["玻璃海上","神的琴"],
       keys: [["海","勝了獸的人站在玻璃海上","15:1–2"],["歌","他們唱摩西的歌和羔羊的歌","15:3–4"],["殿","七位天使從殿中出來，殿中充滿了煙","15:5–8"]],
       pic: "一片像玻璃一樣平的海面，微微有火光；一群人站在上面，手裡各拿一把琴，琴聲和歌聲一起升起。" },
  16: { ask: ["第七位天使把碗倒在空中以後，從寶座上出來的聲音說甚麼？",17,17], cloze: ["把碗倒在空中","從殿中的寶座上"],
       keys: [["碗","七位天使把盛神大怒的七碗倒在地上","16:1–11"],["醒","看哪，我來像賊一樣，警醒的有福了","16:12–16"],["成","第七位天使倒碗，寶座上有大聲音說：成了","16:17–21"]],
       pic: "七個金碗依次傾倒；碗的另一頭，一個人把衣服緊緊抱在懷中，抬頭看著天空；殿裡傳出一聲洪亮的「成了」。" },
  17: { ask: ["同著羔羊的人是怎樣的人？結果如何？",14,14], cloze: ["萬王之王","有忠心的"],
       keys: [["女","女人騎在朱紅色的獸上，手拿金杯，額上有名寫著","17:1–6"],["獸","那獸有七頭十角，先前有，如今沒有，將要歸於沉淪","17:7–13"],["勝","他們與羔羊爭戰，羔羊必勝過他們","17:14–18"]],
       pic: "一個穿紫衣、金杯閃光的女人，坐在一頭有許多頭的獸上；畫面遠處，一個小小的白點慢慢走近，那是站著的羔羊。" },
  18: { ask: ["天上的聲音要神的民怎樣？為了甚麼？",4,4], cloze: ["我的民哪","從那城出來"],
       keys: [["倒","巴比倫大城傾倒了！傾倒了！","18:1–3"],["出","我的民哪，你們要從那城出來","18:4–8"],["哭","君王、客商、船主為她哭泣，天上卻要歡喜","18:9–24"]],
       pic: "一座高大發光的城在後方崩塌成煙；前方一條窄路，一群人背對著那座城，往另一個方向走。" },
  19: { ask: ["騎白馬的稱為甚麼？祂怎樣審判爭戰？",11,11], cloze: ["誠信真實","按著公義"],
       keys: [["婚","羔羊婚娶的時候到了；被請赴婚筵的有福了","19:1–10"],["馬","天開了，有一匹白馬；騎白馬的稱為誠信真實","19:11–14"],["名","祂的衣服和大腿上寫著：萬王之王，萬主之主","19:15–16"]],
       pic: "一桌長長的婚筵，白色桌布，有人正被迎進來；窗外天開了，白馬上的騎士濺了血的衣服在光裡。" },
  20: { ask: ["名字沒有記在生命冊上的人，結果是甚麼？",15,15], cloze: ["名字沒記在生命冊上","火湖"],
       keys: [["縛","天使把龍捆綁一千年，扔在無底坑裡","20:1–3"],["座","有人坐在寶座上，又有人與基督一同作王","20:4–6"],["冊","案卷與生命冊展開，死了的人受審判","20:11–15"]],
       pic: "一條被大鍊子纏住的龍沉入深坑，坑口被封；另一處，一座巨大的白色寶座前，一本厚厚的冊子被翻開。" },
  21: { ask: ["神的帳幕在哪裡？祂要怎樣與人同在？",3,3], cloze: ["神的帳幕在人間","親自與他們同在"],
       keys: [["新","先前的天地過去了，約翰看見新天新地","21:1–8"],["居","神的帳幕在人間，祂要與人同住，親自擦去眼淚","21:2–5"],["城","新耶路撒冷以神的榮耀為光，羔羊為城的燈","21:9–27"]],
       pic: "一座從天上降下來的城，像穿上婚紗的新婦；城門前，有一隻手輕輕擦去一個人臉頰上的淚。" },
  22: { ask: ["聖靈和新婦都說甚麼？誰可以來？",17,17], cloze: ["口渴的人","白白取生命水喝"],
       keys: [["河","生命水的河從神和羔羊的寶座流出來","22:1–5"],["樹","生命樹每月結果子，葉子醫治萬民","22:2–5"],["來","聖靈和新婦都說：來！主耶穌啊，我願你來","22:6–21"]],
       pic: "一道亮如水晶的河，兩岸滿是結果子的樹；岸邊有人彎下腰，雙手捧水，遠遠有聲音說：來。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^[啟启]/, '啟示錄 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '啟示錄 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { if (window.__SCPAGE === 1 && typeof toSC === 'function') w = toSC(w); t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【啟示錄 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321啟示錄講義';
  try { if ((S.set.sc || window.__SCPAGE === 1) && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
