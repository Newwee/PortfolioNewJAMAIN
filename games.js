(() => {
  const bilingual = (th, en) => `<span lang="th">${th}</span><span lang="en">${en}</span>`;
  // Set each Trailer to its MP4 filename in assets/games when available.
  const games = [
    {
      title: 'Vertical Limbo',
      cover: 'vertical-limbo.jpg',
      genre: 'Puzzle Horror',
      clips: { Trailer: null, Gameplay: 'vertical-limbo-gameplay.mp4' },
      summary: bilingual(
        'เปิดประตูทางออกชั้นล่าง แต่กลับมาอยู่หน้าห้อง 904 อีกครั้ง สำรวจตึกที่วนซ้ำคนเดียวหรือกับเพื่อนรวม 1–4 คน ตามหาโน้ตและไขปริศนาเพื่อหาทางออก',
        'The ground-floor exit leads back to room 904. Explore a looping building alone or with friends, following notes and solving puzzles to escape. For 1–4 players.'
      ),
      detail: bilingual(
        'ทีมของเราสร้างเวอร์ชันแรกใน 3 วันสำหรับการแข่งขัน Hamster Hub หลังจบการแข่งขัน ผมเพิ่มระบบติดตามภารกิจบนเซิร์ฟเวอร์ เมื่อผู้เล่นคนหนึ่งเติมหมึกสำเร็จ ทางเดินจะเปิดและสมุดภารกิจของทุกคนจะอัปเดตพร้อมกัน',
        'Our team built the first version in three days for Hamster Hub. I later added server-side quest tracking. When one player refills the ink, the corridor opens and everyone’s journal updates together.'
      ),
      url: 'https://www.roblox.com/games/113158984391562/Vertical-Limbo'
    },
    {
      title: 'Blocky Tower Defense',
      cover: 'blocky.jpg',
      genre: 'Tower Defense',
      clips: { Trailer: 'blocky-trailer.mp4', Gameplay: 'blocky-gameplay.mp4', 'Shiny Units': 'blocky-showcase.mp4' },
      summary: bilingual(
        'จัดทีมยูนิตแล้วเลือกจุดวางตามเส้นทางของศัตรู คอยดูระยะโจมตีและตัดสินใจว่าจะลงยูนิตเพิ่มหรือเก็บเงินอัปเกรดทีมเพื่อรับมือกับศัตรูระลอกถัดไป',
        'Build a squad and position units along the enemy route. Watch their attack ranges and decide whether to deploy another unit or save for upgrades before the next wave.'
      ),
      detail: bilingual(
        'เกมอยู่ระหว่างพัฒนา ระบบวางยูนิตแสดงระยะโจมตีและค่าพลังหลังอัปเกรดให้เทียบก่อนใช้เงิน รองรับเมาส์ จอสัมผัส และเกมแพด ดูเอฟเฟกต์ประจำตัวของยูนิตทั้ง 5 แบบได้ในคลิป Shiny Units',
        'In development. Preview attack ranges and compare upgrade stats before spending. Placement supports mouse, touch and gamepad. The Shiny Units clip showcases five distinct aura effects.'
      )
    }
  ];

  const dialog = document.querySelector('#game-detail');
  const screen = dialog.querySelector('.game-screen');
  const clips = dialog.querySelector('.game-clips');
  const cover = game => `<img src="assets/games/${game.cover}" alt="${game.title}">`;

  function clearPlayer() {
    screen.querySelector('video')?.pause();
    screen.replaceChildren();
  }

  function selectClip(game, label) {
    clearPlayer();
    for (const button of clips.children) {
      button.setAttribute('aria-pressed', button.textContent === label);
    }
    const file = game.clips[label];
    if (!file) {
      screen.innerHTML = cover(game) + `<strong>${bilingual('Trailer เร็ว ๆ นี้', 'Trailer coming soon')}</strong>`;
      return;
    }
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.poster = 'assets/games/' + game.cover;
    video.src = 'assets/games/' + file;
    video.onerror = () => {
      if (video.isConnected) screen.innerHTML = bilingual('ไม่สามารถโหลดคลิปนี้ได้', 'Unable to load this clip.');
    };
    screen.append(video);
  }

  function openGame(game, label) {
    dialog.querySelector('h2').textContent = game.title;
    clips.replaceChildren();
    for (const name of Object.keys(game.clips)) {
      const button = document.createElement('button');
      button.textContent = name;
      button.onclick = () => selectClip(game, name);
      clips.append(button);
    }
    dialog.querySelector('.game-info').innerHTML = `<p>${game.summary}</p><p>${game.detail}</p>
      ${game.url ? `<a href="${game.url}" target="_blank" rel="noreferrer">${bilingual('ดูเกมบน Roblox', 'View on Roblox')} ↗</a>` : ''}`;
    selectClip(game, label);
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  dialog.addEventListener('close', clearPlayer);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  for (const game of games) {
    const card = document.createElement('article');
    card.className = 'spotlight-card game-card';
    card.innerHTML = `
      <button class="game-cover">${cover(game)}<span>▶ Trailer</span></button>
      <div class="game-genre">Roblox &nbsp; / &nbsp; ${game.genre}<time>2026</time></div>
      <h3>${game.title}</h3>
      <p>${game.summary}</p>
      <div class="game-actions">
        <button>${bilingual('ดูรายละเอียดเกม', 'Game details')} →</button>
        <button>▶ Gameplay</button>
      </div>`;
    card.querySelector('.game-cover').onclick = card.querySelector('.game-actions button').onclick =
      () => openGame(game, 'Trailer');
    card.querySelector('.game-actions button:last-child').onclick = () => openGame(game, 'Gameplay');
    document.querySelector('#featured-games').append(card);
  }
})();
