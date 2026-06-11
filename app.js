const images = [
  "assets/reference/image1.jpeg",
  "assets/reference/image2.jpeg",
  "assets/reference/image3.jpeg",
  "assets/reference/image4.jpeg",
  "assets/reference/image5.jpeg",
];

const accents = ["#50f7ef", "#9cff69", "#ff4eb8", "#ffbc61", "#ff6a6a"];

const memories = Array.from({ length: 24 }, (_, index) => {
  const titles = [
    "海边的蓝色午后",
    "毕业前夜",
    "第一次独自旅行",
    "屋顶上的风",
    "旧相机里的夏天",
    "雨后的城市",
    "生日餐桌",
    "凌晨三点的机场",
  ];
  const places = ["厦门", "成都", "上海", "京都", "香港", "台北"];
  const types = ["每日 Vlog", "每周回忆", "共同记忆", "收藏", "脑电匹配"];
  return {
    id: index + 1,
    title: titles[index % titles.length],
    place: places[index % places.length],
    type: types[index % types.length],
    date: `2026.${String((index % 6) + 1).padStart(2, "0")}.${String((index % 24) + 1).padStart(2, "0")}`,
    image: images[index % images.length],
    accent: accents[index % accents.length],
  };
});

const creations = Array.from({ length: 24 }, (_, index) => {
  const names = [
    "星海漫画分镜",
    "周末 Vlog 草稿",
    "朋友旅行纪念册",
    "雨夜播客脚本",
    "长文回忆录",
    "生日纪录片",
  ];
  const states = ["草稿", "待发布", "已保存", "可导出"];
  return {
    ...memories[index],
    title: names[index % names.length],
    type: index % 2 === 0 ? "漫画" : "Vlog",
    state: states[index % states.length],
  };
});

const posts = Array.from({ length: 24 }, (_, index) => {
  const users = ["Luna", "Kai", "Nora", "Yi", "Sol", "Ming"];
  return {
    ...memories[index],
    user: users[index % users.length],
    likes: 128 + index * 17,
    comments: 12 + (index % 8) * 4,
  };
});

const memorials = Array.from({ length: 24 }, (_, index) => {
  const names = [
    "未寄出的信",
    "擦亮的合照",
    "纪念日烛光",
    "那年今日",
    "长期未查看",
    "遗憾收藏箱",
  ];
  const types = ["遗憾", "擦亮回忆", "纪念日", "那年今日", "长期未查看", "擦除"];
  const places = ["旧公寓", "海边", "校门口", "老街", "车站", "天台"];
  return {
    id: index + 1,
    title: names[index % names.length],
    place: places[index % places.length],
    type: types[index % types.length],
    date: `2026.${String((index % 6) + 1).padStart(2, "0")}.${String((index % 24) + 1).padStart(2, "0")}`,
    image: images[(index + 2) % images.length],
    accent: accents[(index + 2) % accents.length],
  };
});

const mockMemories = Array.from({ length: 24 }, (_, index) => {
  const titles = [
    "海边的蓝色午后",
    "毕业前夜的走廊",
    "第一次独自旅行",
    "屋顶上的晚风",
    "旧相机里的夏天",
    "雨后的城市灯光",
    "生日餐桌合影",
    "凌晨三点的机场",
  ];
  const locations = ["厦门环岛路", "成都玉林", "上海外滩", "京都鸭川", "香港中环", "台北松山"];
  const states = ["Alpha 放松波", "Beta 专注波", "Theta 回忆波", "Gamma 高亮波", "Delta 深层波"];
  const tags = [["海边", "朋友"], ["毕业", "夜晚"], ["旅行", "独处"], ["家庭", "生日"]];
  return {
    id: `memory-${index + 1}`,
    title: titles[index % titles.length],
    date: `2026-${String((index % 6) + 1).padStart(2, "0")}-${String((index % 24) + 1).padStart(2, "0")}`,
    time: `${String(8 + (index % 12)).padStart(2, "0")}:${index % 2 === 0 ? "30" : "05"}`,
    location: locations[index % locations.length],
    description: "一段被标记为高相关度的个人记忆，等待补充真实照片和故事。",
    coverUrl: images[index % images.length],
    tags: tags[index % tags.length],
    mediaType: index % 3 === 0 ? "video" : "photo",
    brainMatchScore: 72 + (index % 24),
    brainState: states[index % states.length],
  };
});

const mockFriends = [
  { id: "friend-1", name: "Luna", avatar: "LU", relationship: "大学同学" },
  { id: "friend-2", name: "Kai", avatar: "KA", relationship: "旅行搭子" },
  { id: "friend-3", name: "Nora", avatar: "NO", relationship: "家人" },
  { id: "friend-4", name: "Yi", avatar: "YI", relationship: "高中好友" },
  { id: "friend-5", name: "Sol", avatar: "SO", relationship: "同事" },
  { id: "friend-6", name: "Ming", avatar: "MI", relationship: "共同创作者" },
];

const mockWeeklyVlogs = Array.from({ length: 8 }, (_, index) => ({
  id: `weekly-${index + 1}`,
  title: `第 ${index + 18} 周记忆 Vlog`,
  startDate: `2026-${String((index % 6) + 1).padStart(2, "0")}-01`,
  endDate: `2026-${String((index % 6) + 1).padStart(2, "0")}-07`,
  coverUrl: images[(index + 1) % images.length],
  memoryCount: 12 + index,
}));

const mockDailyVlogs = Array.from({ length: 10 }, (_, index) => ({
  id: `daily-${index + 1}`,
  title: `${index + 1} 日记忆切片`,
  date: `2026-${String((index % 6) + 1).padStart(2, "0")}-${String((index % 24) + 1).padStart(2, "0")}`,
  coverUrl: images[(index + 3) % images.length],
  memoryCount: 3 + (index % 5),
}));

const app = document.querySelector("#app");
const navLinks = [...document.querySelectorAll("[data-route]")];
const albumNavLinks = [...document.querySelectorAll("[data-album-tab]")];

const albumState = {
  tab: "album",
  period: "daily",
  modalOpen: false,
  modalStep: 1,
  selectedMemoryId: "",
  selectedFriendId: "",
};

albumNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    albumState.tab = link.dataset.albumTab;
    albumState.modalOpen = false;
    if (location.hash === "#album") {
      render();
    }
  });
});

const setStyle = (pairs) =>
  Object.entries(pairs)
    .map(([key, value]) => `${key}: ${value}`)
    .join(";");

function card(item, className = "memory-card") {
  return `
    <article class="${className}" style="${setStyle({
      "--card-image": `url('${item.image}')`,
      "--accent": item.accent,
    })}">
      <div class="card-body">
        <span class="tag">${item.type}</span>
        <h3>${item.title}</h3>
        <div class="meta">
          <span>${item.date}</span>
          <span>${item.place}</span>
          ${item.state ? `<span>${item.state}</span>` : ""}
          ${item.user ? `<span>@${item.user}</span>` : ""}
        </div>
        <div class="card-actions">
          <button class="btn icon" aria-label="编辑">E</button>
          <button class="btn icon" aria-label="分享">S</button>
          <button class="btn icon" aria-label="收藏">C</button>
        </div>
      </div>
    </article>
  `;
}

function rail(items) {
  return `
    <div class="rail">
      ${items
        .slice(0, 18)
        .map((item, index) => {
          const mid = 9;
          return `
            <article class="rail-card" style="${setStyle({
              "--card-image": `url('${item.image}')`,
              "--lift": `${Math.abs(index - mid) * -7}px`,
              "--tilt": `${(index - mid) * 2.6}deg`,
            })}">
              <span>${item.title}</span>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function miniStack(items, count = 20) {
  return `
    <div class="stack">
      ${items
        .slice(0, count)
        .map(
          (item) => `
            <article class="mini-card">
              <div class="mini-thumb" style="${setStyle({ "--card-image": `url('${item.image}')` })}"></div>
              <div>
                <h4>${item.title}</h4>
                <p>${item.date} · ${item.place} · ${item.type}</p>
              </div>
            </article>
          `,
        )
        .join("")}
    </div>
  `;
}

function MemoriesPage() {
  return `
    <section class="memories-page">
      ${MemoriesHeader()}
      ${
        albumState.tab === "album"
          ? `
            <section class="album-layout">
              <div class="album-main">
                <div class="album-toolbar">
                  <div class="segmented-control">
                    <button class="${albumState.period === "daily" ? "active" : ""}" data-action="set-period" data-period="daily">每日</button>
                    <button class="${albumState.period === "weekly" ? "active" : ""}" data-action="set-period" data-period="weekly">每周</button>
                  </div>
                  <button class="btn" data-action="album-placeholder" data-name="查看详情">查看详情</button>
                </div>
                ${AlbumGrid()}
              </div>
              <aside class="album-side">
                ${BrainMatchList()}
                <div class="panel">
                  <div class="panel-title">
                    <h3>${albumState.period === "daily" ? "每日 Vlog" : "每周 Vlog"}</h3>
                    <span>${albumState.period === "daily" ? mockDailyVlogs.length : mockWeeklyVlogs.length} items</span>
                  </div>
                  <div class="vlog-list">
                    ${(albumState.period === "daily" ? mockDailyVlogs : mockWeeklyVlogs).map(VlogCard).join("")}
                  </div>
                </div>
              </aside>
            </section>
          `
          : TimelineView()
      }
      ${albumState.modalOpen ? AddSharedMemoryModal() : ""}
    </section>
  `;
}

function MemoriesHeader() {
  return `
    <section class="section-head memories-header">
      <div>
        <h2>记忆相册</h2>
        <p>按每日或每周查看记忆卡片，也可以进入人生时间线滑动浏览照片。</p>
      </div>
      <div class="action-row">
        <button class="btn" data-action="album-placeholder" data-name="播放">播放</button>
        <button class="btn" data-action="album-placeholder" data-name="重新生成">重新生成</button>
        <button class="btn primary" data-action="open-shared-modal">添加共同回忆</button>
      </div>
    </section>
  `;
}

function AlbumGrid() {
  const filtered = albumState.period === "daily" ? mockMemories : mockMemories.filter((_, index) => index % 2 === 0);
  return `
    <div class="album-grid">
      ${filtered.map(MemoryCard).join("")}
    </div>
  `;
}

function MemoryCard(memory) {
  return `
    <article class="album-memory-card ${albumState.selectedMemoryId === memory.id ? "selected" : ""}" data-memory-id="${memory.id}">
      <div class="album-cover" style="${setStyle({ "--card-image": `url('${memory.coverUrl}')` })}">
        <span>${memory.mediaType === "video" ? "Vlog" : "Photo"}</span>
      </div>
      <div class="album-card-body">
        <h3>${memory.title}</h3>
        <p>${memory.description}</p>
        <div class="memory-fields">
          <span>${memory.date} ${memory.time}</span>
          <span>${memory.location}</span>
          <span>${memory.brainState}</span>
        </div>
        <div class="brain-score">
          <span>脑电匹配</span>
          <strong>${memory.brainMatchScore}%</strong>
        </div>
      </div>
    </article>
  `;
}

function BrainMatchList() {
  return `
    <div class="panel">
      <div class="panel-title">
        <h3>脑电波波段</h3>
        <span>Top match</span>
      </div>
      <div class="brain-list">
        ${mockMemories
          .slice(0, 6)
          .map(
            (memory) => `
              <div class="brain-row">
                <div>
                  <strong>${memory.brainState}</strong>
                  <span>${memory.title}</span>
                </div>
                <em>${memory.brainMatchScore}%</em>
              </div>
            `,
          )
          .join("")}
      </div>
    </div>
  `;
}

function VlogCard(vlog) {
  const range = vlog.startDate ? `${vlog.startDate} - ${vlog.endDate}` : vlog.date;
  return `
    <article class="vlog-card" style="${setStyle({ "--card-image": `url('${vlog.coverUrl}')` })}">
      <div>
        <strong>${vlog.title}</strong>
        <span>${range}</span>
      </div>
      <em>${vlog.memoryCount} 条</em>
    </article>
  `;
}

function TimelineView() {
  const timelineMemories = [...mockMemories].sort((first, second) => `${first.date} ${first.time}`.localeCompare(`${second.date} ${second.time}`));
  return `
    <section class="timeline-shell">
      <div class="panel-title">
        <h3>人生时间线</h3>
        <span>滚轮或拖拽滑动，点击照片放大查看</span>
      </div>
      <div class="domino-timeline" data-timeline-scroll>
        <div class="domino-track">
          ${timelineMemories
          .map(
            (memory, index) => `
              <article class="timeline-domino" style="${setStyle({
                "--card-image": `url('${memory.coverUrl}')`,
                "--tilt": `${-24 + (index % 9) * 6}deg`,
                "--lift": `${Math.sin(index * 0.72) * 54}px`,
              })}" data-timeline-card>
                <div class="domino-date">${memory.date}</div>
                <button class="domino-photo" data-action="zoom-timeline-memory" data-memory-id="${memory.id}" aria-label="查看 ${memory.title}">
                  <span>${memory.mediaType === "video" ? "Vlog" : "Photo"}</span>
                </button>
                <div class="domino-time">${memory.time}</div>
                <h3 class="domino-title">${memory.title}</h3>
              </article>
            `,
          )
          .join("")}
        </div>
      </div>
    </section>
  `;
}

function AddSharedMemoryModal() {
  const selectedMemory = mockMemories.find((memory) => memory.id === albumState.selectedMemoryId);
  const selectedFriend = mockFriends.find((friend) => friend.id === albumState.selectedFriendId);
  return `
    <div class="modal-backdrop" data-action="close-shared-modal">
      <section class="shared-modal" role="dialog" aria-modal="true" aria-labelledby="shared-modal-title" data-modal>
        <header class="modal-header">
          <div>
            <p class="eyebrow">Step ${albumState.modalStep} / 3</p>
            <h2 id="shared-modal-title">添加共同回忆</h2>
          </div>
          <button class="btn icon" data-action="close-shared-modal" aria-label="关闭">X</button>
        </header>
        <div class="stepper">
          ${["选择记忆", "选择好友", "发送邀请"]
            .map((label, index) => `<span class="${albumState.modalStep === index + 1 ? "active" : ""}">${label}</span>`)
            .join("")}
        </div>
        <div class="modal-body">
          ${
            albumState.modalStep === 1
              ? `
                <div class="modal-memory-grid">
                  ${mockMemories
                    .slice(0, 12)
                    .map(
                      (memory) => `
                        <button class="modal-memory ${albumState.selectedMemoryId === memory.id ? "selected" : ""}" data-action="select-memory" data-memory-id="${memory.id}">
                          <span style="${setStyle({ "--card-image": `url('${memory.coverUrl}')` })}"></span>
                          <strong>${memory.title}</strong>
                          <em>${memory.date} ${memory.time}</em>
                        </button>
                      `,
                    )
                    .join("")}
                </div>
              `
              : albumState.modalStep === 2
                ? FriendSelector()
                : `
                  <div class="invite-preview">
                    <h3>确认邀请</h3>
                    <p>记忆：${selectedMemory ? selectedMemory.title : "未选择"}</p>
                    <p>好友：${selectedFriend ? `${selectedFriend.name} · ${selectedFriend.relationship}` : "未选择"}</p>
                  </div>
                `
          }
        </div>
        <footer class="modal-footer">
          <button class="btn" data-action="modal-prev" ${albumState.modalStep === 1 ? "disabled" : ""}>上一步</button>
          ${
            albumState.modalStep < 3
              ? `<button class="btn primary" data-action="modal-next">下一步</button>`
              : `<button class="btn primary" data-action="send-invite">发送邀请</button>`
          }
        </footer>
      </section>
    </div>
  `;
}

function FriendSelector() {
  return `
    <div class="friend-selector">
      ${mockFriends
        .map(
          (friend) => `
            <button class="friend-option ${albumState.selectedFriendId === friend.id ? "selected" : ""}" data-action="select-friend" data-friend-id="${friend.id}">
              <span>${friend.avatar}</span>
              <strong>${friend.name}</strong>
              <em>${friend.relationship}</em>
            </button>
          `,
        )
        .join("")}
    </div>
  `;
}

function showToast(message) {
  document.querySelector(".toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 2400);
}

function updateActiveTimelineCards(node) {
  const cards = [...node.querySelectorAll("[data-timeline-card]")];
  const viewport = node.getBoundingClientRect();
  const center = viewport.left + viewport.width / 2;
  let activeCard = cards[0];
  let activeDistance = Number.POSITIVE_INFINITY;

  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    const distance = Math.abs(rect.left + rect.width / 2 - center);
    if (distance < activeDistance) {
      activeCard = card;
      activeDistance = distance;
    }
  });

  cards.forEach((card) => card.classList.toggle("active", card === activeCard));
}

function openTimelineLightbox(memoryId) {
  const memory = mockMemories.find((item) => item.id === memoryId);
  if (!memory) return;
  document.querySelector(".timeline-lightbox")?.remove();
  const lightbox = document.createElement("div");
  lightbox.className = "timeline-lightbox";
  lightbox.innerHTML = `
    <section class="timeline-lightbox-panel">
      <button class="btn icon timeline-lightbox-close" aria-label="关闭">X</button>
      <img src="${memory.coverUrl}" alt="${memory.title}" />
      <div>
        <span>${memory.date} ${memory.time}</span>
        <h3>${memory.title}</h3>
        <p>${memory.location} · ${memory.brainState}</p>
      </div>
    </section>
  `;
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.classList.contains("timeline-lightbox-close")) {
      lightbox.remove();
    }
  });
  document.body.appendChild(lightbox);
}

function bindMemoriesPage() {
  document.querySelectorAll("[data-timeline-scroll]").forEach((node) => {
    let isDragging = false;
    let startX = 0;
    let startScrollLeft = 0;
    let moved = false;

    const refreshActive = () => updateActiveTimelineCards(node);

    node.addEventListener(
      "wheel",
      (event) => {
        event.preventDefault();
        node.scrollLeft += event.deltaY;
        window.requestAnimationFrame(refreshActive);
      },
      { passive: false },
    );

    node.addEventListener("scroll", () => window.requestAnimationFrame(refreshActive));
    node.addEventListener("pointerdown", (event) => {
      isDragging = true;
      moved = false;
      startX = event.clientX;
      startScrollLeft = node.scrollLeft;
      node.classList.add("dragging");
      node.setPointerCapture(event.pointerId);
    });
    node.addEventListener("pointermove", (event) => {
      if (!isDragging) return;
      const delta = event.clientX - startX;
      if (Math.abs(delta) > 4) moved = true;
      node.scrollLeft = startScrollLeft - delta;
    });
    node.addEventListener("pointerup", (event) => {
      isDragging = false;
      node.classList.remove("dragging");
      node.releasePointerCapture(event.pointerId);
      node.dataset.dragMoved = moved ? "true" : "false";
      window.setTimeout(() => {
        node.dataset.dragMoved = "false";
      }, 120);
    });
    node.addEventListener("pointercancel", () => {
      isDragging = false;
      node.classList.remove("dragging");
      node.dataset.dragMoved = "false";
    });
    window.requestAnimationFrame(refreshActive);
  });

  app.querySelectorAll("[data-action]").forEach((node) => {
    node.addEventListener("click", (event) => {
      const target = event.currentTarget;
      const action = target.dataset.action;

      if (action === "set-memory-tab") {
        albumState.tab = target.dataset.tab;
        render();
      }

      if (action === "set-period") {
        albumState.period = target.dataset.period;
        render();
      }

      if (action === "open-shared-modal") {
        albumState.modalOpen = true;
        albumState.modalStep = 1;
        albumState.selectedMemoryId = "";
        albumState.selectedFriendId = "";
        render();
      }

      if (action === "close-shared-modal") {
        if (target.classList.contains("modal-backdrop") && event.target !== target) return;
        albumState.modalOpen = false;
        render();
      }

      if (action === "select-memory") {
        albumState.selectedMemoryId = target.dataset.memoryId;
        render();
      }

      if (action === "select-friend") {
        albumState.selectedFriendId = target.dataset.friendId;
        render();
      }

      if (action === "modal-next") {
        if (albumState.modalStep === 1 && !albumState.selectedMemoryId) {
          showToast("请先选择一条记忆");
          return;
        }
        if (albumState.modalStep === 2 && !albumState.selectedFriendId) {
          showToast("请先选择好友");
          return;
        }
        albumState.modalStep += 1;
        render();
      }

      if (action === "modal-prev") {
        albumState.modalStep = Math.max(1, albumState.modalStep - 1);
        render();
      }

      if (action === "send-invite") {
        console.log("send shared memory invitation", {
          memoryId: albumState.selectedMemoryId,
          friendId: albumState.selectedFriendId,
        });
        albumState.modalOpen = false;
        render();
        showToast("共同回忆邀请已发送");
      }

      if (action === "album-placeholder") {
        console.log(target.dataset.name);
        showToast(`${target.dataset.name}功能待接入`);
      }

      if (action === "zoom-timeline-memory") {
        const scrollNode = target.closest("[data-timeline-scroll]");
        if (scrollNode?.dataset.dragMoved === "true") return;
        openTimelineLightbox(target.dataset.memoryId);
      }
    });
  });
}

const pages = {
  home: () => `
    <section class="hero" style="${setStyle({ "--hero-image": "url('assets/reference/image5.jpeg')" })}">
      <div class="hero-content">
        <h2>把记忆变成可回看的星图</h2>
        <p>照片、对话、创作和朋友的共同片段都在这里汇聚成一条可探索的个人记忆线。</p>
        <div class="hero-actions">
          <a class="btn primary" href="#album">进入记忆相册</a>
          <a class="btn" href="#chat">打开记忆对话</a>
        </div>
      </div>
    </section>
    <section class="stats">
      <div class="stat"><strong>1,248</strong><span>记忆片段</span></div>
      <div class="stat"><strong>86</strong><span>共同回忆</span></div>
      <div class="stat"><strong>42</strong><span>创作草稿</span></div>
      <div class="stat"><strong>19</strong><span>城市足迹</span></div>
    </section>
    <section class="split">
      <div class="panel">
        <div class="panel-title">
          <h3>今日记忆流</h3>
          <span>Floating album</span>
        </div>
        ${rail(memories)}
      </div>
      <div class="panel">
        <div class="panel-title">
          <h3>高亮记忆</h3>
          <span>20 cards</span>
        </div>
        ${miniStack(memories)}
      </div>
    </section>
  `,
  album: () => MemoriesPage(),
  chat: () => `
    <section class="chat-layout">
      <div class="chat-window">
        <div class="chat-head">
          <div>
            <h2>记忆对话</h2>
            <p class="eyebrow">Agent conversation</p>
          </div>
          <div class="chat-tools">
            <button class="btn">总结</button>
            <button class="btn">生成漫画</button>
            <button class="btn">生成 Vlog</button>
          </div>
        </div>
        <div class="messages">
          <div class="message agent">我找到 3 段和“海边”“朋友”“夏天”有关的记忆，它们都集中在 2026 年 5 月。</div>
          <div class="message user">帮我把这些片段整理成一段适合分享的回忆。</div>
          <div class="message agent">可以。开头从傍晚的海风进入，中段切换到朋友们的合照，结尾保留那段安静的夜景。</div>
          <div class="message user">再加一点像纪录片旁白的感觉。</div>
          <div class="message agent">已保存为创作草稿：海边的蓝色午后。</div>
        </div>
        <div class="chat-input">
          <input value="输入一段你想找回的记忆" aria-label="对话输入框" />
          <button class="btn primary">发送</button>
        </div>
      </div>
      <aside class="panel">
        <div class="panel-title">
          <h3>推荐记忆卡片</h3>
          <span>20 cards</span>
        </div>
        ${miniStack(memories)}
      </aside>
    </section>
  `,
  memorial: () => `
    <section class="section-head">
      <div>
        <h2>纪念碑</h2>
        <p>把遗憾、纪念日和被尘封的回忆放进同一个安静的空间。</p>
      </div>
      <div class="action-row">
        <button class="btn primary">建立纪念碑</button>
        <button class="btn">擦亮回忆</button>
        <button class="btn">整理遗憾</button>
      </div>
    </section>
    <section class="memorial-stage">
      <div class="memorial-flow">
        <div class="flow-column">
          <div class="flow-node primary">纪念碑</div>
        </div>
        <div class="flow-column">
          <div class="flow-node">遗憾</div>
          <div class="flow-node">擦亮回忆</div>
        </div>
        <div class="flow-column flow-branch">
          <div class="flow-node dark">擦除</div>
          <div class="flow-node">纪念日</div>
          <div class="flow-node">那年今日</div>
          <div class="flow-node">长期未查看</div>
        </div>
      </div>
      <div class="memorial-summary">
        <div class="memorial-kpi"><strong>18</strong><span>遗憾待整理</span></div>
        <div class="memorial-kpi"><strong>36</strong><span>已擦亮回忆</span></div>
        <div class="memorial-kpi"><strong>12</strong><span>近期纪念日</span></div>
        <div class="memorial-kpi"><strong>47</strong><span>长期未查看</span></div>
      </div>
    </section>
    <section class="tabs">
      <button class="tab active">全部</button>
      <button class="tab">遗憾</button>
      <button class="tab">擦亮回忆</button>
      <button class="tab">纪念日</button>
      <button class="tab">那年今日</button>
      <button class="tab">长期未查看</button>
    </section>
    <section class="memorial-grid">
      ${memorials.map((item) => card(item, "memorial-card")).join("")}
    </section>
  `,
  creation: () => `
    <section class="section-head">
      <div>
        <h2>创作中心</h2>
        <p>统一管理漫画、Vlog、纪录片、播客和长文草稿。</p>
      </div>
      <div class="action-row">
        <button class="btn primary">新建创作</button>
        <button class="btn">导出</button>
        <button class="btn">发布</button>
      </div>
    </section>
    <section class="creation-board">
      <aside class="panel toolbox">
        <div class="panel-title">
          <h3>创作类型</h3>
          <span>AI draft</span>
        </div>
        <div class="tool-list">
          <div class="tool-item"><strong>漫画</strong><span>分镜、台词、封面、保存到草稿箱</span></div>
          <div class="tool-item"><strong>Vlog</strong><span>片段编排、字幕、音乐氛围、导出预览</span></div>
          <div class="tool-item"><strong>纪录片</strong><span>旁白结构、时间线、片尾回忆卡</span></div>
          <div class="tool-item"><strong>长文</strong><span>章节、摘录、好友共同署名</span></div>
        </div>
      </aside>
      <div class="creation-grid">
        ${creations.map((item) => card(item, "creation-card")).join("")}
      </div>
    </section>
  `,
  community: () => `
    <section class="section-head">
      <div>
        <h2>社区</h2>
        <p>浏览漫画、Vlog、好友圈和记忆地图里的公开片段。</p>
      </div>
      <div class="tabs">
        <button class="tab active">漫画</button>
        <button class="tab">Vlog</button>
        <button class="tab">好友圈</button>
        <button class="tab">记忆地图</button>
      </div>
    </section>
    <section class="community-layout">
      <div class="panel">
        <div class="panel-title">
          <h3>记忆地图</h3>
          <span>Geo heat view</span>
        </div>
        <div class="heatmap">
          ${[
            ["22%", "42%", "64px", "#50f7ef", "12"],
            ["36%", "58%", "96px", "#ff4eb8", "28"],
            ["58%", "46%", "78px", "#9cff69", "19"],
            ["74%", "60%", "62px", "#ffbc61", "9"],
            ["48%", "72%", "54px", "#ff6a6a", "6"],
          ]
            .map(
              ([x, y, s, accent, label]) =>
                `<span class="map-pin" style="${setStyle({ "--x": x, "--y": y, "--s": s, "--accent": accent })}">${label}</span>`,
            )
            .join("")}
        </div>
      </div>
      <aside class="panel">
        <div class="panel-title">
          <h3>好友动态</h3>
          <span>Circle</span>
        </div>
        <div class="friend-list">
          ${["Luna", "Kai", "Nora", "Yi", "Sol", "Ming", "Rae", "Chen"]
            .map(
              (name, index) => `
                <div class="friend">
                  <span class="friend-face" style="${setStyle({ "--accent": accents[index % accents.length] })}">${name.slice(0, 1)}</span>
                  <div>
                    <strong>${name}</strong>
                    <span>分享了 ${index + 2} 段共同回忆</span>
                  </div>
                </div>
              `,
            )
            .join("")}
        </div>
      </aside>
    </section>
    <section class="community-grid">
      ${posts.map((item) => card(item, "post-card")).join("")}
    </section>
  `,
};

function render() {
  const route = location.hash.replace("#", "") || "home";
  const key = pages[route] ? route : "home";
  app.innerHTML = pages[key]();
  navLinks.forEach((link) => {
    const isAlbumChild = Boolean(link.dataset.albumTab);
    const isActiveAlbumChild = key === "album" && isAlbumChild && link.dataset.albumTab === albumState.tab;
    const isActivePrimary = link.dataset.route === key && (!isAlbumChild || link.parentElement.classList.contains("nav-group"));
    link.classList.toggle("active", isActiveAlbumChild || isActivePrimary);
  });
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      tab.parentElement.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
    });
  });
  if (key === "album") {
    bindMemoriesPage();
  }
}

window.addEventListener("hashchange", render);
render();
