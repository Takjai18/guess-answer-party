/**
 * Guess Answer Party Game (猜猜知識家 / Atetango) — Mode C Cloudflare Worker + Durable Objects
 * Deployed as a single Worker with Static Assets at https://guess-answer-party.ymtwill.workers.dev/
 */

export const GAME_CONFIG = {
  slug: 'guess-answer-party',
  maxTeams: 6,
  maxPlayers: 40,
  maxQuestionsPerRound: 6,
  defaultRounds: 6,
  defaultTimerSeconds: 45,
  buzzLockSeconds: 15,
  scoringByClueIndex: [6, 5, 4, 3, 2, 1],
  clueGiverBonusByClueIndex: [2, 2, 2, 1, 1, 1],
  flatScore: 1,
  streakMultipliers: { 2: 1.2, 4: 1.5, 6: 2.0 },
  coopTargetWords: 6,
  wsPingIntervalMs: 25000,
  reconnectMaxDelayMs: 10000
};

export const QUESTION_CARDS = [
  { id: 'q01', icon: '💰', label: '價錢', text: '如果攞去賣，大概值幾多錢？' },
  { id: 'q02', icon: '🔊', label: '聲音', text: '佢會發出咩聲音？（或者令人聯想到咩聲？）' },
  { id: 'q03', icon: '⚡', label: '力量', text: '如果佢有超能力或者特別功能，會係咩？' },
  { id: 'q04', icon: '📍', label: '出沒地點', text: '平時喺邊度最容易見到佢？' },
  { id: 'q05', icon: '✋', label: '質感', text: '摸落去或者拎上手係咩質感？' },
  { id: 'q06', icon: '⏳', label: '壽命', text: '佢嘅壽命／保質期大概有幾長？' },
  { id: 'q07', icon: '📏', label: '大細', text: '佢大概有幾大件？（用常見物品比喻）' },
  { id: 'q08', icon: '🎨', label: '顏色', text: '提到佢，你腦海第一時間浮現咩顏色？' },
  { id: 'q09', icon: '❤️', label: '感覺', text: '你見到佢嗰陣會有咩感覺或者情緒？' },
  { id: 'q10', icon: '🗓️', label: '頻率', text: '你大概幾耐會見到／用到佢一次？' },
  { id: 'q11', icon: '🌡️', label: '溫度', text: '佢俾你嘅感覺係暖笠笠、凍冰冰定常溫？' },
  { id: 'q12', icon: '🏝️', label: '荒島求生', text: '如果帶佢去荒島求生，幫唔幫到手？點幫？' },
  { id: 'q13', icon: '👃', label: '氣味', text: '佢有冇特別氣味？聞落似啲咩？' },
  { id: 'q14', icon: '🎬', label: '角色', text: '如果佢係一套電影嘅角色，係主角、反派定配角？' },
  { id: 'q15', icon: '⚖️', label: '重量', text: '佢大概有幾重？單手拎唔拎得起？' },
  { id: 'q16', icon: '🕰️', label: '年代', text: '一百年前嘅人識唔識佢？' }
];

export const DEFAULT_TOPIC_PACKS = {
  daily: {
    name: '日常萬物',
    emoji: '☕',
    topics: [
      { word: '蘋果', category: '食物' },
      { word: '鬧鐘', category: '日用品' },
      { word: '雨傘', category: '日用品' },
      { word: '長頸鹿', category: '動物' },
      { word: '過山車', category: '娛樂' },
      { word: '牙刷', category: '日用品' },
      { word: '無人島', category: '地點' },
      { word: '雪櫃', category: '電器' },
      { word: '企鵝', category: '動物' },
      { word: '彩虹', category: '自然現象' },
      { word: '棉花糖', category: '食物' },
      { word: '單車', category: '交通工具' },
      { word: '剪刀', category: '文具／工具' },
      { word: '仙人掌', category: '植物' },
      { word: '爆谷', category: '食物' },
      { word: '消防車', category: '交通工具' },
      { word: '枕頭', category: '日用品' },
      { word: '望遠鏡', category: '物品' },
      { word: '火山', category: '自然景觀' },
      { word: '八爪魚', category: '動物' },
      { word: '洗衣機', category: '電器' },
      { word: '風箏', category: '玩具' }
    ]
  },
  hk: {
    name: '香港地道',
    emoji: '🇭🇰',
    topics: [
      { word: '菠蘿油', category: '香港美食' },
      { word: '八達通', category: '日用品' },
      { word: '叮叮車', category: '交通工具' },
      { word: '絲襪奶茶', category: '香港飲品' },
      { word: '蛋撻', category: '香港美食' },
      { word: '天星小輪', category: '交通工具' },
      { word: '雞蛋仔', category: '街頭小食' },
      { word: '紅白藍膠袋', category: '香港物品' },
      { word: '打邊爐', category: '飲食文化' },
      { word: '太平山頂', category: '香港地標' },
      { word: '燒賣', category: '街頭小食' },
      { word: '小巴', category: '交通工具' },
      { word: '茶餐廳', category: '地點' },
      { word: '維多利亞港', category: '香港地標' },
      { word: '檸茶', category: '香港飲品' },
      { word: '大排檔', category: '地點' },
      { word: '魚蛋', category: '街頭小食' },
      { word: '涼茶', category: '香港飲品' },
      { word: '街市', category: '地點' },
      { word: '霓虹燈', category: '城市景觀' }
    ]
  },
  bible: {
    name: '聖經信仰',
    emoji: '📖',
    topics: [
      { word: '挪亞方舟', category: '聖經物件' },
      { word: '五餅二魚', category: '聖經神蹟' },
      { word: '嗎哪', category: '聖經食物' },
      { word: '大衛', category: '聖經人物' },
      { word: '摩西', category: '聖經人物' },
      { word: '約拿', category: '聖經人物' },
      { word: '紅海', category: '聖經地點' },
      { word: '芥菜種', category: '聖經比喻' },
      { word: '牧羊人', category: '聖經職業' },
      { word: '伯利恆', category: '聖經地點' },
      { word: '十誡', category: '聖經物件' },
      { word: '橄欖枝', category: '聖經象徵' },
      { word: '馬槽', category: '聖經物件' },
      { word: '火柱', category: '聖經奇蹟' },
      { word: '以利亞', category: '聖經人物' },
      { word: '耶利哥城', category: '聖經地點' },
      { word: '但以理', category: '聖經人物' },
      { word: '保羅', category: '聖經人物' },
      { word: '無花果樹', category: '聖經植物' },
      { word: '鹽和光', category: '聖經比喻' }
    ]
  }
};

export const VALID_PHASES = new Set([
  'LOBBY',
  'TOPIC_SELECT',
  'CLUE_PHASE',
  'BUZZ_LOCK',
  'ROUND_RESULT',
  'SETTLEMENT'
]);

const DEFAULT_TEAMS = [
  { id: 'team-1', name: '赤陶組', emoji: '🦊', color: '#D95D39' },
  { id: 'team-2', name: '森林組', emoji: '🦉', color: '#2E6F5E' },
  { id: 'team-3', name: '暖陽組', emoji: '🐝', color: '#E09F3E' },
  { id: 'team-4', name: '藍莓組', emoji: '🐳', color: '#3D5A80' }
];

function sanitizeText(str, maxLen = 60) {
  if (typeof str !== 'string') return '';
  return str.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function normalizeAnswer(str) {
  return sanitizeText(str, 60)
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]/gu, '');
}

function shuffleArray(arr, rng = Math.random) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getStreakMultiplier(streak) {
  if (streak >= 6) return GAME_CONFIG.streakMultipliers[6];
  if (streak >= 4) return GAME_CONFIG.streakMultipliers[4];
  if (streak >= 2) return GAME_CONFIG.streakMultipliers[2];
  return 1;
}

export class GuessAnswerRoom {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.sessions = new Map(); // clientId -> { ws, role, name, teamId }
    this.room = this._createInitialState();
    this.rng = Math.random;
  }

  _createInitialState() {
    return {
      roomCode: '',
      phase: 'LOBBY',
      mode: 'competitive', // 'competitive' | 'cooperative'
      scoringMode: 'tiered', // 'tiered' | 'flat'
      enableStreak: true,
      showFirstChar: false,
      totalRounds: GAME_CONFIG.defaultRounds,
      currentRound: 0,
      enabledPacks: ['daily', 'hk', 'bible'],
      customTopics: [],
      usedWords: [],
      teams: DEFAULT_TEAMS.map(t => ({ ...t, score: 0, streak: 0, correctCount: 0, totalCluesUsed: 0 })),
      players: [], // { id, name, teamId, isHost, connected }
      hostId: null,
      clueGiverId: null,
      clueGiverTeamId: null,
      clueGiverQueueIndex: 0,
      topicChoices: [], // 3 secret choices shown ONLY to clue-giver/host
      secretWord: null, // { word, category, isCustom } — REDACTED from guessers until ROUND_RESULT
      questionDeck: [], // 6 drawn questions for this round
      revealedCount: 0, // 1..6
      clueNotes: {}, // { qId: string }
      activeBuzz: null, // { playerId, playerName, teamId, guessText, lockedAt }
      attemptedThisClue: [], // teamIds (or playerIds in coop) who already guessed on current clue
      guessLog: [], // { clueIndex, playerName, teamId, text, correct }
      roundResult: null, // { solved, winnerTeamId, winnerName, pointsAwarded, clueGiverBonus, secretWord, cluesUsed, streakApplied }
      coopStats: { solvedWords: 0, totalCluesUsed: 0, history: [] },
      timer: { running: false, duration: GAME_CONFIG.defaultTimerSeconds, remaining: GAME_CONFIG.defaultTimerSeconds, updatedAt: Date.now() },
      updatedAt: Date.now()
    };
  }

  async _persist() {
    this.room.updatedAt = Date.now();
    if (this.state && this.state.storage && typeof this.state.storage.put === 'function') {
      try {
        await this.state.storage.put('room', this.room);
      } catch (err) {
        console.error('[GuessAnswerRoom] storage.put failed:', err);
      }
    }
  }

  async _ensureLoaded(roomCode) {
    if (!this.room.roomCode && this.state && this.state.storage && typeof this.state.storage.get === 'function') {
      try {
        const saved = await this.state.storage.get('room');
        if (saved && typeof saved === 'object' && VALID_PHASES.has(saved.phase)) {
          this.room = saved;
        }
      } catch (err) {
        console.error('[GuessAnswerRoom] storage.get failed:', err);
      }
    }
    if (roomCode && !this.room.roomCode) {
      this.room.roomCode = roomCode;
    }
  }

  _getAvailableTopicPool() {
    const usedSet = new Set(this.room.usedWords);
    let pool = [];
    for (const packKey of this.room.enabledPacks) {
      const pack = DEFAULT_TOPIC_PACKS[packKey];
      if (pack && Array.isArray(pack.topics)) {
        pool.push(...pack.topics.map(t => ({ ...t, pack: packKey })));
      }
    }
    if (Array.isArray(this.room.customTopics) && this.room.customTopics.length > 0) {
      pool.push(...this.room.customTopics.map(t => ({
        word: sanitizeText(t.word, 30),
        category: sanitizeText(t.category || '自訂題目', 20),
        pack: 'custom'
      })).filter(t => t.word.length > 0));
    }
    // Deduplicate by word
    const seen = new Set();
    const deduped = [];
    for (const item of pool) {
      if (!seen.has(item.word) && !usedSet.has(item.word)) {
        seen.add(item.word);
        deduped.push(item);
      }
    }
    return deduped;
  }

  _drawTopicChoices(count = 3) {
    let pool = this._getAvailableTopicPool();
    if (pool.length < count) {
      // If pool exhausted across many games, reset usedWords cleanly and retry
      this.room.usedWords = [];
      pool = this._getAvailableTopicPool();
    }
    if (pool.length === 0) {
      pool = DEFAULT_TOPIC_PACKS.daily.topics.map(t => ({ ...t, pack: 'daily' }));
    }
    return shuffleArray(pool, this.rng).slice(0, Math.min(count, pool.length));
  }

  _pickNextClueGiver() {
    let connectedPlayers = this.room.players.filter(p => !p.isProjector && p.connected);
    if (connectedPlayers.length === 0) connectedPlayers = this.room.players.filter(p => !p.isProjector);
    if (connectedPlayers.length === 0) {
      this.room.clueGiverId = this.room.hostId;
      this.room.clueGiverTeamId = null;
      return;
    }
    const idx = this.room.clueGiverQueueIndex % connectedPlayers.length;
    const chosen = connectedPlayers[idx];
    this.room.clueGiverQueueIndex = idx + 1;
    this.room.clueGiverId = chosen.id;
    this.room.clueGiverTeamId = chosen.teamId || null;
  }

  _buildStarterClues() {
    if (!this.room.secretWord) return null;
    const word = this.room.secretWord.word;
    const chars = Array.from(word);
    return {
      category: this.room.secretWord.category,
      charCount: chars.length,
      firstChar: this.room.showFirstChar && chars.length > 0 ? chars[0] : null
    };
  }

  getPublicStateFor(clientId) {
    const isClueGiver = clientId && clientId === this.room.clueGiverId;
    const isHost = clientId && clientId === this.room.hostId;
    const revealSecret = this.room.phase === 'ROUND_RESULT' || this.room.phase === 'SETTLEMENT';
    const canSeeSecret = revealSecret || isClueGiver;

    return {
      roomCode: this.room.roomCode,
      phase: this.room.phase,
      mode: this.room.mode,
      scoringMode: this.room.scoringMode,
      enableStreak: this.room.enableStreak,
      showFirstChar: this.room.showFirstChar,
      totalRounds: this.room.totalRounds,
      currentRound: this.room.currentRound,
      enabledPacks: this.room.enabledPacks,
      customTopicCount: this.room.customTopics.length,
      usedWordCount: this.room.usedWords.length,
      teams: this.room.teams,
      players: this.room.players,
      hostId: this.room.hostId,
      clueGiverId: this.room.clueGiverId,
      clueGiverTeamId: this.room.clueGiverTeamId,
      starterClues: this._buildStarterClues(),
      topicChoices: isClueGiver && this.room.phase === 'TOPIC_SELECT' ? this.room.topicChoices : [],
      secretWord: canSeeSecret ? this.room.secretWord : null,
      questionDeck: this.room.questionDeck.slice(0, this.room.revealedCount),
      totalQuestionsInRound: this.room.questionDeck.length,
      revealedCount: this.room.revealedCount,
      clueNotes: this.room.clueNotes,
      activeBuzz: this.room.activeBuzz,
      attemptedThisClue: this.room.attemptedThisClue,
      guessLog: this.room.guessLog,
      roundResult: this.room.roundResult,
      coopStats: this.room.coopStats,
      timer: this.room.timer,
      serverNow: Date.now()
    };
  }

  _broadcastState() {
    for (const [clientId, session] of this.sessions.entries()) {
      try {
        if (session.ws && session.ws.readyState === 1) {
          session.ws.send(JSON.stringify({
            type: 'STATE_SYNC',
            state: this.getPublicStateFor(clientId)
          }));
        }
      } catch (_) {
        // Stale socket cleanup handled on close
      }
    }
  }

  _sendTo(clientId, payload) {
    const session = this.sessions.get(clientId);
    if (session && session.ws && session.ws.readyState === 1) {
      try {
        session.ws.send(JSON.stringify(payload));
      } catch (_) {}
    }
  }

  _isAuthorizedHostOrClueGiver(clientId) {
    return clientId === this.room.hostId || clientId === this.room.clueGiverId;
  }

  handleAction(clientId, msg) {
    if (!msg || typeof msg !== 'object') {
      return { ok: false, error: '無效訊息格式' };
    }
    const type = msg.type;
    const isHost = clientId === this.room.hostId;
    const isClueGiver = clientId === this.room.clueGiverId;

    switch (type) {
      case 'PING': {
        this._sendTo(clientId, { type: 'PONG', ts: Date.now() });
        return { ok: true, silent: true };
      }

      case 'JOIN': {
        const name = sanitizeText(msg.name || '團友', 20) || '團友';
        const isProjector = Boolean(msg.isProjector);
        const wantHost = Boolean(msg.wantHost);
        let teamId = msg.teamId && this.room.teams.some(t => t.id === msg.teamId) ? msg.teamId : null;
        if (!isProjector && !teamId && this.room.teams.length > 0) {
          // Auto-assign to least populated team
          const counts = new Map(this.room.teams.map(t => [t.id, 0]));
          for (const p of this.room.players) {
            if (p.teamId && counts.has(p.teamId)) counts.set(p.teamId, counts.get(p.teamId) + 1);
          }
          teamId = [...counts.entries()].sort((a, b) => a[1] - b[1])[0][0];
        }

        const existing = this.room.players.find(p => p.id === clientId);
        if (existing) {
          existing.name = name;
          existing.teamId = isProjector ? null : teamId;
          existing.isProjector = isProjector;
          existing.connected = true;
        } else {
          if (this.room.players.length >= GAME_CONFIG.maxPlayers) {
            return { ok: false, error: '房間已達人數上限' };
          }
          this.room.players.push({
            id: clientId,
            name,
            teamId: isProjector ? null : teamId,
            isProjector,
            isHost: false,
            connected: true
          });
        }

        if (!this.room.hostId || wantHost) {
          // Only allow claiming host if no host exists or already host
          if (!this.room.hostId || this.room.hostId === clientId) {
            this.room.hostId = clientId;
          }
        }
        this.room.players.forEach(p => { p.isHost = p.id === this.room.hostId; });
        return { ok: true };
      }

      case 'UPDATE_SETTINGS': {
        if (!isHost) return { ok: false, error: '只限主持更改設定' };
        if (msg.mode === 'competitive' || msg.mode === 'cooperative') this.room.mode = msg.mode;
        if (msg.scoringMode === 'tiered' || msg.scoringMode === 'flat') this.room.scoringMode = msg.scoringMode;
        if (typeof msg.enableStreak === 'boolean') this.room.enableStreak = msg.enableStreak;
        if (typeof msg.showFirstChar === 'boolean') this.room.showFirstChar = msg.showFirstChar;
        if (Number.isInteger(msg.totalRounds) && msg.totalRounds >= 1 && msg.totalRounds <= 30) {
          this.room.totalRounds = msg.totalRounds;
        }
        if (Array.isArray(msg.enabledPacks)) {
          const valid = msg.enabledPacks.filter(k => Boolean(DEFAULT_TOPIC_PACKS[k]));
          if (valid.length > 0 || this.room.customTopics.length > 0) {
            this.room.enabledPacks = valid;
          }
        }
        if (Array.isArray(msg.customTopics)) {
          this.room.customTopics = msg.customTopics
            .filter(t => t && typeof t.word === 'string' && sanitizeText(t.word, 30).length > 0)
            .slice(0, 200)
            .map(t => ({
              word: sanitizeText(t.word, 30),
              category: sanitizeText(t.category || '自訂題目', 20) || '自訂題目'
            }));
        }
        if (Array.isArray(msg.teams) && msg.teams.length >= 2 && msg.teams.length <= GAME_CONFIG.maxTeams && this.room.phase === 'LOBBY') {
          this.room.teams = msg.teams.map((t, i) => ({
            id: sanitizeText(t.id || `team-${i + 1}`, 20) || `team-${i + 1}`,
            name: sanitizeText(t.name || `第 ${i + 1} 組`, 16) || `第 ${i + 1} 組`,
            emoji: sanitizeText(t.emoji || '⭐', 4) || '⭐',
            color: sanitizeText(t.color || '#D95D39', 16),
            score: 0,
            streak: 0,
            correctCount: 0,
            totalCluesUsed: 0
          }));
        }
        return { ok: true };
      }

      case 'START_GAME': {
        if (!isHost) return { ok: false, error: '只限主持開始遊戲' };
        this.room.currentRound = 1;
        this.room.usedWords = [];
        this.room.clueGiverQueueIndex = 0;
        this.room.coopStats = { solvedWords: 0, totalCluesUsed: 0, history: [] };
        this.room.teams.forEach(t => {
          t.score = 0;
          t.streak = 0;
          t.correctCount = 0;
          t.totalCluesUsed = 0;
        });
        this._startRound(msg.clueGiverId || null);
        return { ok: true };
      }

      case 'ASSIGN_CLUE_GIVER': {
        if (!isHost) return { ok: false, error: '只限主持指派出題者' };
        const target = this.room.players.find(p => p.id === msg.playerId);
        if (!target) return { ok: false, error: '搵唔到該團友' };
        this.room.clueGiverId = target.id;
        this.room.clueGiverTeamId = target.teamId || null;
        return { ok: true };
      }

      case 'SELECT_TOPIC': {
        if (this.room.phase !== 'TOPIC_SELECT') return { ok: false, error: '現時唔係揀題階段' };
        if (!this._isAuthorizedHostOrClueGiver(clientId)) return { ok: false, error: '只限出題者或主持揀題' };

        let chosen = null;
        if (msg.isCustom) {
          const word = sanitizeText(msg.word, 30);
          const category = sanitizeText(msg.category || '自由出題', 20) || '自由出題';
          if (!word) return { ok: false, error: '請輸入秘密詞語' };
          chosen = { word, category, isCustom: true };
        } else {
          const idx = Number(msg.choiceIndex);
          if (!Number.isInteger(idx) || idx < 0 || idx >= this.room.topicChoices.length) {
            return { ok: false, error: '無效題目選擇' };
          }
          chosen = { ...this.room.topicChoices[idx], isCustom: false };
        }

        this.room.secretWord = chosen;
        if (!this.room.usedWords.includes(chosen.word)) {
          this.room.usedWords.push(chosen.word);
        }
        this.room.questionDeck = shuffleArray(QUESTION_CARDS, this.rng).slice(0, GAME_CONFIG.maxQuestionsPerRound);
        this.room.revealedCount = 1;
        this.room.clueNotes = {};
        this.room.activeBuzz = null;
        this.room.attemptedThisClue = [];
        this.room.guessLog = [];
        this.room.roundResult = null;
        this.room.phase = 'CLUE_PHASE';
        this.room.timer = {
          running: false,
          duration: GAME_CONFIG.defaultTimerSeconds,
          remaining: GAME_CONFIG.defaultTimerSeconds,
          updatedAt: Date.now()
        };
        return { ok: true };
      }

      case 'SET_CLUE_NOTE': {
        if (this.room.phase !== 'CLUE_PHASE' && this.room.phase !== 'BUZZ_LOCK') {
          return { ok: false, error: '現時未能記錄提示' };
        }
        if (!this._isAuthorizedHostOrClueGiver(clientId)) {
          return { ok: false, error: '只限出題者或主持填寫提示摘要' };
        }
        const qId = sanitizeText(msg.qId, 10);
        const note = sanitizeText(msg.note, 80);
        if (!this.room.questionDeck.some(q => q.id === qId)) {
          return { ok: false, error: '搵唔到該張問題牌' };
        }
        this.room.clueNotes[qId] = note;
        return { ok: true };
      }

      case 'REVEAL_NEXT_CLUE': {
        if (this.room.phase !== 'CLUE_PHASE' && this.room.phase !== 'BUZZ_LOCK') {
          return { ok: false, error: '現時未能翻開新問題牌' };
        }
        if (!this._isAuthorizedHostOrClueGiver(clientId)) {
          return { ok: false, error: '只限出題者或主持翻牌' };
        }
        if (this.room.revealedCount >= this.room.questionDeck.length) {
          return { ok: false, error: '已翻開全部 6 張問題牌' };
        }
        this.room.revealedCount += 1;
        this.room.activeBuzz = null;
        this.room.attemptedThisClue = [];
        this.room.phase = 'CLUE_PHASE';
        return { ok: true };
      }

      case 'BUZZ_GUESS': {
        if (this.room.phase !== 'CLUE_PHASE') {
          return { ok: false, error: '現時未能搶答（可能已有組別搶答中）' };
        }
        if (this.room.activeBuzz) {
          return { ok: false, error: '已經有其他團友搶答緊！' };
        }
        if (clientId === this.room.clueGiverId) {
          return { ok: false, error: '出題者唔可以搶答自己題目' };
        }
        const player = this.room.players.find(p => p.id === clientId);
        if (!player || player.isProjector) {
          return { ok: false, error: '請先加入團友身份再搶答' };
        }
        if (this.room.mode === 'competitive' && this.room.clueGiverTeamId && player.teamId === this.room.clueGiverTeamId) {
          // Allow only if there is 1 team or single-player demo; otherwise block same team from guessing own teammate's word
          const activeTeams = new Set(this.room.players.filter(p => p.teamId).map(p => p.teamId));
          if (activeTeams.size > 1) {
            return { ok: false, error: '同組隊友唔可以估自己組出嘅題目！' };
          }
        }
        const attemptKey = this.room.mode === 'competitive' && player.teamId ? player.teamId : player.id;
        if (this.room.attemptedThisClue.includes(attemptKey)) {
          return { ok: false, error: '你／你組喺呢張問題牌已經估過一次，等翻下一張牌再估！' };
        }

        const guessText = sanitizeText(msg.guessText || '', 40);
        // Atomic lock inside single-threaded Durable Object
        this.room.activeBuzz = {
          playerId: player.id,
          playerName: player.name,
          teamId: player.teamId,
          attemptKey,
          guessText,
          lockedAt: Date.now()
        };
        this.room.phase = 'BUZZ_LOCK';

        // Exact auto-match helper if player typed the exact secret word
        if (guessText && this.room.secretWord && normalizeAnswer(guessText) === normalizeAnswer(this.room.secretWord.word)) {
          return this._judgeBuzz(true, '系統自動判定完全命中！');
        }
        return { ok: true };
      }

      case 'JUDGE_BUZZ': {
        if (this.room.phase !== 'BUZZ_LOCK' || !this.room.activeBuzz) {
          return { ok: false, error: '現時冇待判定嘅搶答' };
        }
        if (!this._isAuthorizedHostOrClueGiver(clientId)) {
          return { ok: false, error: '只限出題者或主持判定對錯' };
        }
        return this._judgeBuzz(Boolean(msg.isCorrect), sanitizeText(msg.overrideText || '', 40));
      }

      case 'CANCEL_BUZZ': {
        if (this.room.phase !== 'BUZZ_LOCK') return { ok: false, error: '現時冇鎖定搶答' };
        if (!isHost && !isClueGiver) return { ok: false, error: '只限主持或出題者解除鎖定' };
        this.room.activeBuzz = null;
        this.room.phase = 'CLUE_PHASE';
        return { ok: true };
      }

      case 'HOST_AWARD_DIRECT': {
        // For verbal guesses shouted out in the fellowship room without mobile buzz
        if (this.room.phase !== 'CLUE_PHASE' && this.room.phase !== 'BUZZ_LOCK') {
          return { ok: false, error: '現時未能直接判定得分' };
        }
        if (!isHost && !isClueGiver) return { ok: false, error: '只限主持或出題者操作' };
        const teamId = msg.teamId || null;
        const winnerName = sanitizeText(msg.winnerName || '', 20);
        const team = this.room.teams.find(t => t.id === teamId);
        this.room.activeBuzz = {
          playerId: 'verbal',
          playerName: winnerName || (team ? team.name : '全場團友'),
          teamId: team ? team.id : null,
          attemptKey: team ? team.id : 'verbal',
          guessText: this.room.secretWord ? this.room.secretWord.word : '',
          lockedAt: Date.now()
        };
        this.room.phase = 'BUZZ_LOCK';
        return this._judgeBuzz(true, '現場口頭估中！');
      }

      case 'GIVE_UP_ROUND': {
        if (this.room.phase !== 'CLUE_PHASE' && this.room.phase !== 'BUZZ_LOCK') {
          return { ok: false, error: '現時未能揭曉謎底' };
        }
        if (!this._isAuthorizedHostOrClueGiver(clientId)) {
          return { ok: false, error: '只限出題者或主持揭曉謎底' };
        }
        this.room.activeBuzz = null;
        this.room.roundResult = {
          solved: false,
          winnerTeamId: null,
          winnerName: null,
          pointsAwarded: 0,
          clueGiverBonus: 0,
          secretWord: this.room.secretWord,
          cluesUsed: this.room.revealedCount,
          streakApplied: 1
        };
        if (this.room.mode === 'cooperative') {
          this.room.coopStats.totalCluesUsed += this.room.revealedCount;
          this.room.coopStats.history.push({
            round: this.room.currentRound,
            word: this.room.secretWord ? this.room.secretWord.word : '',
            solved: false,
            cluesUsed: this.room.revealedCount
          });
        }
        this.room.phase = 'ROUND_RESULT';
        return { ok: true };
      }

      case 'NEXT_ROUND': {
        if (this.room.phase !== 'ROUND_RESULT') return { ok: false, error: '現時未能進入下一局' };
        if (!isHost) return { ok: false, error: '只限主持進入下一局' };
        if (this.room.currentRound >= this.room.totalRounds) {
          this.room.phase = 'SETTLEMENT';
          return { ok: true };
        }
        this.room.currentRound += 1;
        this._startRound(msg.clueGiverId || null);
        return { ok: true };
      }

      case 'HOST_ADJUST_SCORE': {
        if (!isHost) return { ok: false, error: '只限主持調整分數' };
        const team = this.room.teams.find(t => t.id === msg.teamId);
        if (!team) return { ok: false, error: '搵唔到該組別' };
        const delta = Number(msg.delta);
        if (!Number.isFinite(delta)) return { ok: false, error: '無效分數變動' };
        team.score = Math.max(0, Math.round((team.score + delta) * 10) / 10);
        return { ok: true };
      }

      case 'HOST_TIMER': {
        if (!isHost && !isClueGiver) return { ok: false, error: '只限主持或出題者控制計時器' };
        const now = Date.now();
        if (msg.action === 'toggle') {
          if (this.room.timer.running) {
            const elapsed = Math.floor((now - this.room.timer.updatedAt) / 1000);
            this.room.timer.remaining = Math.max(0, this.room.timer.remaining - elapsed);
            this.room.timer.running = false;
            this.room.timer.updatedAt = now;
          } else {
            if (this.room.timer.remaining <= 0) this.room.timer.remaining = this.room.timer.duration;
            this.room.timer.running = true;
            this.room.timer.updatedAt = now;
          }
        } else if (msg.action === 'reset') {
          this.room.timer.running = false;
          this.room.timer.remaining = this.room.timer.duration;
          this.room.timer.updatedAt = now;
        }
        return { ok: true };
      }

      case 'HOST_JUMP_SETTLEMENT': {
        if (!isHost) return { ok: false, error: '只限主持跳轉結算' };
        this.room.activeBuzz = null;
        this.room.phase = 'SETTLEMENT';
        return { ok: true };
      }

      case 'RESET_GAME': {
        if (!isHost) return { ok: false, error: '只限主持重開遊戲' };
        const keepPlayers = this.room.players;
        const keepHost = this.room.hostId;
        const keepRoomCode = this.room.roomCode;
        const keepCustom = this.room.customTopics;
        const keepPacks = this.room.enabledPacks;
        const keepMode = this.room.mode;
        const keepScoring = this.room.scoringMode;
        const keepRounds = this.room.totalRounds;
        this.room = this._createInitialState();
        this.room.roomCode = keepRoomCode;
        this.room.players = keepPlayers;
        this.room.hostId = keepHost;
        this.room.customTopics = keepCustom;
        this.room.enabledPacks = keepPacks;
        this.room.mode = keepMode;
        this.room.scoringMode = keepScoring;
        this.room.totalRounds = keepRounds;
        return { ok: true };
      }

      default:
        return { ok: false, error: `未知指令: ${type}` };
    }
  }

  _startRound(explicitClueGiverId) {
    if (explicitClueGiverId && this.room.players.some(p => p.id === explicitClueGiverId)) {
      const target = this.room.players.find(p => p.id === explicitClueGiverId);
      this.room.clueGiverId = target.id;
      this.room.clueGiverTeamId = target.teamId || null;
    } else {
      this._pickNextClueGiver();
    }
    this.room.topicChoices = this._drawTopicChoices(3);
    this.room.secretWord = null;
    this.room.questionDeck = [];
    this.room.revealedCount = 0;
    this.room.clueNotes = {};
    this.room.activeBuzz = null;
    this.room.attemptedThisClue = [];
    this.room.guessLog = [];
    this.room.roundResult = null;
    this.room.phase = 'TOPIC_SELECT';
  }

  _judgeBuzz(isCorrect, noteText) {
    const buzz = this.room.activeBuzz;
    if (!buzz) return { ok: false, error: '冇待判定搶答' };
    const clueIdx = Math.max(0, Math.min(GAME_CONFIG.maxQuestionsPerRound - 1, this.room.revealedCount - 1));

    this.room.guessLog.unshift({
      clueIndex: this.room.revealedCount,
      playerName: buzz.playerName,
      teamId: buzz.teamId,
      text: buzz.guessText || noteText || (isCorrect ? '口頭答中' : '答錯'),
      correct: isCorrect
    });

    if (!isCorrect) {
      if (!this.room.attemptedThisClue.includes(buzz.attemptKey)) {
        this.room.attemptedThisClue.push(buzz.attemptKey);
      }
      if (buzz.teamId) {
        const team = this.room.teams.find(t => t.id === buzz.teamId);
        if (team) team.streak = 0;
      }
      this.room.activeBuzz = null;
      this.room.phase = 'CLUE_PHASE';
      return { ok: true };
    }

    // Correct guess!
    let pointsAwarded = 0;
    let clueGiverBonus = 0;
    let streakApplied = 1;

    if (this.room.mode === 'competitive') {
      const basePts = this.room.scoringMode === 'flat'
        ? GAME_CONFIG.flatScore
        : GAME_CONFIG.scoringByClueIndex[clueIdx];
      clueGiverBonus = this.room.scoringMode === 'flat'
        ? 0
        : GAME_CONFIG.clueGiverBonusByClueIndex[clueIdx];

      const winnerTeam = this.room.teams.find(t => t.id === buzz.teamId);
      if (winnerTeam) {
        winnerTeam.streak += 1;
        streakApplied = this.room.enableStreak ? getStreakMultiplier(winnerTeam.streak) : 1;
        pointsAwarded = Math.round(basePts * streakApplied);
        winnerTeam.score += pointsAwarded;
        winnerTeam.correctCount += 1;
        winnerTeam.totalCluesUsed += this.room.revealedCount;
      } else {
        pointsAwarded = basePts;
      }
      // Reset other teams' streaks
      this.room.teams.forEach(t => {
        if (!winnerTeam || t.id !== winnerTeam.id) t.streak = 0;
      });
      // Clue-giver team bonus
      if (clueGiverBonus > 0 && this.room.clueGiverTeamId && this.room.clueGiverTeamId !== buzz.teamId) {
        const cgTeam = this.room.teams.find(t => t.id === this.room.clueGiverTeamId);
        if (cgTeam) cgTeam.score += clueGiverBonus;
      }
    } else {
      // Cooperative mode
      pointsAwarded = GAME_CONFIG.scoringByClueIndex[clueIdx];
      this.room.coopStats.solvedWords += 1;
      this.room.coopStats.totalCluesUsed += this.room.revealedCount;
      this.room.coopStats.history.push({
        round: this.room.currentRound,
        word: this.room.secretWord ? this.room.secretWord.word : '',
        solved: true,
        cluesUsed: this.room.revealedCount,
        guesser: buzz.playerName
      });
    }

    this.room.roundResult = {
      solved: true,
      winnerTeamId: buzz.teamId,
      winnerName: buzz.playerName,
      pointsAwarded,
      clueGiverBonus,
      secretWord: this.room.secretWord,
      cluesUsed: this.room.revealedCount,
      streakApplied
    };
    this.room.activeBuzz = null;
    this.room.phase = 'ROUND_RESULT';
    return { ok: true };
  }

  async fetch(request) {
    const url = new URL(request.url);
    const roomCode = (url.searchParams.get('room') || '').toUpperCase().slice(0, 8);
    await this._ensureLoaded(roomCode);

    if (request.headers.get('Upgrade') === 'websocket') {
      const clientId = sanitizeText(url.searchParams.get('clientId') || crypto.randomUUID(), 40);
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      server.accept();

      this.sessions.set(clientId, { ws: server });

      // Send initial state immediately
      try {
        server.send(JSON.stringify({
          type: 'STATE_SYNC',
          clientId,
          state: this.getPublicStateFor(clientId)
        }));
      } catch (err) {
        console.error('[GuessAnswerRoom] initial send failed:', err);
      }

      server.addEventListener('message', async (event) => {
        let msg;
        try {
          msg = JSON.parse(event.data);
        } catch (_) {
          this._sendTo(clientId, { type: 'ERROR', error: 'JSON 解析失敗' });
          return;
        }
        const res = this.handleAction(clientId, msg);
        if (!res.ok) {
          this._sendTo(clientId, { type: 'ERROR', error: res.error });
          return;
        }
        if (!res.silent) {
          await this._persist();
          this._broadcastState();
        }
      });

      const handleDisconnect = async () => {
        const cur = this.sessions.get(clientId);
        if (cur && cur.ws === server) {
          this.sessions.delete(clientId);
          const player = this.room.players.find(p => p.id === clientId);
          if (player) {
            player.connected = false;
            await this._persist();
            this._broadcastState();
          }
        }
      };

      server.addEventListener('close', handleDisconnect);
      server.addEventListener('error', handleDisconnect);

      return new Response(null, { status: 101, webSocket: client });
    }

    if (url.pathname.endsWith('/status')) {
      return Response.json({
        roomCode: this.room.roomCode,
        phase: this.room.phase,
        playerCount: this.room.players.length
      });
    }

    return new Response('Expected WebSocket upgrade', { status: 426 });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // WebSocket / Room API: /api/room/:code/ws or /api/room/:code/status
    const roomMatch = url.pathname.match(/^\/api\/room\/([A-Za-z0-9_-]{3,8})\/(ws|status)$/);
    if (roomMatch) {
      const code = roomMatch[1].toUpperCase();
      const id = env.GAME_ROOMS.idFromName(code);
      const stub = env.GAME_ROOMS.get(id);
      const forwardUrl = new URL(request.url);
      forwardUrl.searchParams.set('room', code);
      return stub.fetch(new Request(forwardUrl.toString(), request));
    }

    // Serve static front-end assets from ./public via Worker Static Assets binding
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response('Assets binding not configured', { status: 500 });
  }
};
