const zodiacInfo={sign:'双子座',english:'Gemini',symbol:'♊',theme:'言葉の扉',bookUrl:'https://amzn.asia/d/0dwAUMVn',authorUrl:'https://amzn.asia/d/0hHoIS2C'};
const questions=[
 ['新しいことを知ったとき、あなたが最初にしたくなることは？',['もっと詳しく調べたい','誰かに話したい','自分の考えをまとめたい','その人の話をもっと聞きたい']],
 ['友だちとの会話で楽しいと感じるのは？',['知らなかった話を聞くこと','テンポよく会話が続くこと','自分の気持ちを伝えられること','相手の本音に気づけること']],
 ['休日のある午後、あなたがしてみたいことは？',['とりあえず外を散歩してみる','静かに読書をして一日を楽しむ','SNSや文章で発信する','親しい人に電話する']],
 ['誰かに何かを伝えるとき、大切にしているのは？',['新しい情報','楽しさや親しみやすさ','自分らしい言葉','相手がどう感じるか']],
 ['困ったとき、どのように答えを探しますか？',['本やネットで調べる','いろいろな人に聞く','静かに考える','信頼できる人の話をじっくり聞く']],
 ['あなたが褒められると嬉しいことは？',['話が面白い・知識がある','話しやすい・人をつなげる','言葉選びが素敵','聞き上手で安心する']],
 ['思いを伝えたいと思うことは？',['知ったことを分かち合いたい','人と話して楽しみたい','今の自分の言葉を届けたい','誰かの気持ちを受け止めたい']],
 ['あなたにとって「言葉」に一番近いものは？',['知りたいことを探す鍵','人と楽しくつながる橋','自分の想いを表現する光','人の心をそっと開く扉']]
];
const resultTypes={
 A:{icon:'✦',title:'好奇心で世界を広げるタイプ',power:'知りたいことを探し、新しい世界へ進む力',description:'あなたの言葉の力は、\n新しいことに好奇心を向け、どんどん世界を広げていくこと。\n\n「もっと知りたい」という気持ちが、あなたをまだ見ぬ場所へ連れていきます。\n気になったことを調べることも、立派な言葉の冒険です。',challenge:'気になっていることを、ひとつ調べてみよう。',cardImage:'assets/cards/type4.png'},
 B:{icon:'☁',title:'ことばで人とつながるタイプ',power:'会話を通して、人と人の間に風を通す力',description:'あなたの言葉の力は、\n会話を通して人と人をつなげること。\n\n楽しい話題を見つけたり、相手と笑い合ったり。\nあなたの軽やかな言葉が、場を明るくしてくれます。',challenge:'大切な人に、ひとこと声をかけてみよう。',cardImage:'assets/cards/type3.png'},
 C:{icon:'✒',title:'自分の想いを伝えるタイプ',power:'心の中にある想いを、言葉にして届ける力',description:'あなたの言葉の力は、\n自分の心にある想いを、言葉にしていくこと。\n\n言葉にすることで、あなた自身の気持ちにも光が当たります。\nうまく言えなくても大丈夫。あなたらしい表現には力があります。',challenge:'今の気持ちを、一文だけ書いてみよう。',cardImage:'assets/cards/type1.png'},
 D:{icon:'❋',title:'聞いて見つけるタイプ',power:'相手の声に耳を澄まし、本音を受け取る力',description:'あなたの言葉の力は、\n誰かの話を丁寧に聞き、その人の心に寄り添うこと。\n\n「ちゃんと聞いてもらえた」と感じるだけで、心が軽くなる人がいます。\nあなたの静かな力を信じて。',challenge:'誰かの話を、答えを急がず聞いてみよう。',cardImage:'assets/cards/type2.png'}
};
const $=id=>document.getElementById(id);let current=0,answers=[],resultKey='A';
function show(name){document.querySelectorAll('.screen').forEach(s=>{s.hidden=true;s.classList.remove('active')});const next=$(`${name}-screen`);next.hidden=false;next.classList.add('active');window.scrollTo({top:0,behavior:'smooth'});const h=next.querySelector('h1,h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
function renderQuestion(){const [q,choices]=questions[current];$('count').textContent=`${current+1} / ${questions.length}`;$('progress-fill').style.width=`${(current+1)/questions.length*100}%`;$('question-number').textContent=`QUESTION ${String(current+1).padStart(2,'0')}`;$('question-text').textContent=q;$('answers').innerHTML=choices.map((c,i)=>`<button class="answer" type="button" data-choice="${i}"><b>${'ABCD'[i]}</b>${c}</button>`).join('');document.querySelectorAll('.answer').forEach(b=>b.onclick=()=>select(+b.dataset.choice));$('back-button').disabled=current===0}
function select(choice){answers[current]=choice;if(current<questions.length-1){current++;renderQuestion()}else finish()}
function pickResult(){const scores={A:0,B:0,C:0,D:0};answers.forEach(a=>scores['ABCD'[a]]++);const best=Math.max(...Object.values(scores));return ['ABCD'[answers[7]],'ABCD'[answers[6]],'ABCD'[answers[5]],...answers.map(a=>'ABCD'[a])].find(k=>scores[k]===best)}
function finish(){resultKey=pickResult();const r=resultTypes[resultKey];$('result-icon').textContent=r.icon;$('result-title').textContent=r.title;$('result-description').textContent=r.description;$('result-power').textContent=r.power;$('result-challenge').textContent=r.challenge;$('card-image').src=r.cardImage;$('card-image').alt=`あなたの診断結果：${r.title}`;$('card-section').hidden=true;show('result')}
$('start-button').onclick=()=>{current=0;answers=[];renderQuestion();show('quiz')};$('back-button').onclick=()=>{if(current){current--;renderQuestion()}};$('retry-button').onclick=()=>show('start');$('create-card-button').onclick=()=>{$('card-section').hidden=false;$('card-section').scrollIntoView({behavior:'smooth',block:'start'})};
async function saveCard(){const r=resultTypes[resultKey],blob=await (await fetch(r.cardImage)).blob(),link=document.createElement('a');link.download=`gemini-words-${resultKey}.png`;link.href=URL.createObjectURL(blob);link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)}
$('save-button').onclick=()=>saveCard().catch(()=>{$('share-note').textContent='カードを保存できませんでした。もう一度お試しください。'});$('share-button').onclick=async()=>{const r=resultTypes[resultKey],text=`わたしの双子座力は「${r.title}」でした！ #星の学園リリス #双子座`;try{if(navigator.share)await navigator.share({title:'双子座の診断・言葉の扉',text});else{await navigator.clipboard.writeText(text);$('share-note').textContent='シェア用の文章をコピーしました。'}}catch{$('share-note').textContent='カードを保存して、好きな方法でシェアしてね。'}};
['book-link','footer-book-link'].forEach(id=>$(id).href=zodiacInfo.bookUrl);['author-link','footer-author-link'].forEach(id=>$(id).href=zodiacInfo.authorUrl);
