// 表示処理・魚のイラスト・生態図鑑は実装済み。編集不要。
const $ = id => document.getElementById(id);
let selectedFish = null;
let selectedCount = 0;
let illustrationId = 0;

function fishIllustration(fish, locked = false) {
  const silhouette = 'M30 48 Q43 22 91 26 Q126 27 145 44 L174 25 L169 49 L174 73 L145 54 Q116 78 74 73 Q44 72 30 48Z';
  const bodies = {
    slender:'M24 50 Q43 33 84 33 Q126 34 146 48 Q118 66 77 66 Q41 65 24 50Z',
    round:'M27 50 Q44 17 85 21 Q125 20 145 48 Q130 77 85 80 Q46 78 27 50Z',
    diamond:'M30 50 Q51 35 82 14 Q125 23 143 50 Q112 71 82 86 Q51 65 30 50Z',
    box:'M35 35 Q68 20 115 29 Q146 34 143 63 Q117 83 63 78 L35 65 Q24 50 35 35Z',
    sun:'M29 49 Q36 14 88 15 Q130 12 151 44 Q150 78 101 84 Q48 91 29 49Z'
  };
  if (locked) return '<svg viewBox="0 0 200 100" aria-hidden="true"><path d="'+silhouette+'" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M67 34 L82 18 L110 29 M78 70 L100 83 L108 71" fill="currentColor" stroke="currentColor" stroke-width="3"/></svg>';
  const clipId = "fish-clip-" + (++illustrationId);
  const body = bodies[fish.shape];
  const tail = fish.shape === "sun" ? 'M145 30 Q175 48 145 69Z' : 'M138 48 L176 24 Q168 49 176 76 L138 54Z';
  const fins = fish.shape === "sun" ? 'M77 19 Q88 0 109 4 L119 20 M77 80 Q95 99 111 96 L118 79' : 'M66 34 Q88 5 114 29 L120 37 M80 64 L102 84 L115 66';
  let pattern = "";
  if ([2,4,9,11].includes(fish.id)) {
    for (let i=0;i<16;i++) pattern += '<circle cx="'+(65+i%6*12)+'" cy="'+(28+Math.floor(i/6)*15)+'" r="'+(fish.id===11?4:2.3)+'" fill="'+fish.accent+'" opacity=".8"/>';
  } else if ([3,5,6,8,10].includes(fish.id)) {
    for(let i=0;i<5;i++) pattern += '<path d="M'+(68+i*13)+' 25 q-10 18 2 40" stroke="'+fish.accent+'" stroke-width="5" opacity=".38" fill="none"/>';
  } else pattern='<path d="M48 49 Q88 35 140 49" stroke="'+fish.accent+'" stroke-width="5" opacity=".65" fill="none"/>';
  return '<svg viewBox="0 0 200 100" aria-hidden="true"><g stroke="#344d4f" stroke-width="1.5" stroke-linejoin="round"><path d="'+tail+'" fill="'+fish.accent+'"/><path d="'+fins+'" fill="'+fish.accent+'"/><path d="'+body+'" fill="'+fish.color+'"/></g><clipPath id="'+clipId+'"><path d="'+body+'"/></clipPath><g clip-path="url(#'+clipId+')"><path d="M20 62 Q90 45 154 59 L160 90 L20 99Z" fill="#fff9e8" opacity=".38"/>'+pattern+'</g><path d="M77 54 Q97 52 85 67Z" fill="'+fish.accent+'" stroke="#344d4f" stroke-width="1"/><path d="M51 36 Q64 49 51 63" stroke="#344d4f" opacity=".45" fill="none"/><circle cx="45" cy="44" r="6.5" fill="#fff9e8" stroke="#344d4f"/><circle cx="43.5" cy="44" r="3.5" fill="#263a40"/><path d="M30 51 L38 51" stroke="#344d4f" stroke-width="1.6" stroke-linecap="round"/></svg>';
}
// 釣果と図鑑はイラストで統一。実写は詳細画面だけ。
function displayFish(container, fish, locked = false) {
  container.innerHTML = fishIllustration(fish, locked);
}
function renderResult(fish, count = 0) {
  selectedFish = fish;
  selectedCount = count;
  if(fish) displayFish($("fish-art"), fish);
  else $("fish-art").innerHTML = '<div class="bobber"><i></i><span></span></div>';
  $("rarity").textContent = fish ? rarityGroups.find(g=>g.id===fish.rarity).label : "";
  $("rarity").hidden = !fish;
  $("rarity").className = "rarity " + (fish ? fish.rarity : "");
  $("catch-heading").textContent = fish ? fish.name : "釣りをはじめよう";
  $("fish-count").textContent = fish ? count+" 匹" : "—";
  $("detail-button").disabled = !fish;
  if(!fish && $("fish-detail").open) $("fish-detail").close();
}
function renderCollection(catches, onSelect) {
  const count = Object.keys(catches).filter(id=>catches[id]>0).length;
  const total = Object.values(catches).reduce((sum,n)=>sum+n,0);
  $("discovered").textContent = count+" / "+fishData.length;
  $("total").textContent = total+" 匹";
  const percentage = Math.round(count/fishData.length*100);
  $("progress-label").textContent = percentage+"%";
  $("progress-bar").style.width = percentage+"%";
  $("collection").replaceChildren();
  rarityGroups.forEach(group=>{
    const section = document.createElement("section");
    section.className = "group "+group.id;
    const groupFish = fishData.filter(f=>f.rarity===group.id);
    const heading = document.createElement("h3");
    heading.innerHTML = "<span>"+group.label+"</span><small>"+groupFish.filter(f=>catches[f.id]>0).length+" / "+groupFish.length+"</small>";
    section.append(heading);
    const grid = document.createElement("div"); grid.className="fish-grid";
    groupFish.forEach(fish=>{
      const n = catches[fish.id] || 0;
      const button = document.createElement("button");
      button.type="button"; button.className="fish-card"+(n?"":" locked"); button.disabled=!n;
      button.setAttribute("aria-label",n?fish.name+" "+n+"匹":"未発見の魚");
      const art = document.createElement("span");
      art.className="card-art";
      displayFish(art,fish,!n);
      button.append(art);
      if(n){
        const label=document.createElement("span");
        label.className="fish-name"; label.textContent=fish.name;
        const qty=document.createElement("span");
        qty.className="fish-qty";qty.textContent="×"+n;
        button.append(label,qty);
        button.addEventListener("click",()=>{onSelect(fish,n);openFishDetail(fish);});
      }
      grid.append(button);
    });
    section.append(grid); $("collection").append(section);
  });
}
function showNotice(message){ $("notice").textContent=message; }

// 詳細画面は同梱データで表示。実写は外部サイトへのリンクから閲覧する。
function openFishDetail(fish) {
  const profile=fishProfiles[fish.id];
  $("detail-art").innerHTML=fishIllustration(fish);
  $("detail-name").textContent=fish.name;
  $("detail-scientific").textContent=fish.scientific;
  $("detail-english").textContent=profile.english;
  $("detail-attribute").textContent=profile.type;
  $("detail-size").textContent=profile.size;
  $("detail-rarity").textContent=rarityGroups.find(g=>g.id===fish.rarity).label;
  $("detail-rarity").className="rarity "+fish.rarity;
  const list=$("detail-profile");
  list.replaceChildren();
  const rows=[
    ["分類",profile.family],
    ["属性",profile.type],
    ["生息場所",profile.habitat],
    ["分布",profile.range],
    ["食性",profile.diet],
    ["習性",profile.behavior],
    ["見た目",profile.appearance]
  ];
  rows.forEach(([label,value])=>{
    const dt=document.createElement("dt"),dd=document.createElement("dd");
    dt.textContent=label;dd.textContent=value;list.append(dt,dd);
  });
  $("detail-fact").textContent=profile.fact;
  $("detail-id").textContent="No. "+String(fish.id).padStart(2,"0");
  $("detail-count").textContent=selectedCount+" 匹";
  $("detail-chance").textContent=(rarityWeights[fish.rarity]/fishingPool.length*100).toFixed(1)+"%";
  $("detail-source").href="https://www.inaturalist.org/observations?taxon_name="+encodeURIComponent(fish.scientific);
  $("detail-photo-source").href=backupPhotos[fish.id].source;
  const references=$("detail-references");
  references.replaceChildren();
  profile.sources.forEach(([label,url])=>{
    const li=document.createElement("li"),a=document.createElement("a");
    a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label+" ↗";
    li.append(a);references.append(li);
  });
  if(!$("fish-detail").open)$("fish-detail").showModal();
  $("fish-detail").scrollTop=0;
}
$("detail-button").addEventListener("click",()=>{if(selectedFish)openFishDetail(selectedFish);});
$("close-detail").addEventListener("click",()=>$("fish-detail").close());
