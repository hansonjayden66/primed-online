/**
 * PRIMED Online — Stage 1 foundation
 * Landing + Auto-graded Level Check + Weekly Content Player (interactive MVP slice)
 * Dependencies: jQuery, Tailwind (CDN)
 */

(function ($) {
  'use strict';

  const STORAGE_ONBOARDING = 'primed_onboarding_v1';
  const STORAGE_SESSION = 'primed_level_check_session_v1';
  const STORAGE_LAST_RESULT = 'primed_last_result_v1';
  const STORAGE_WEEKLY = 'primed_weekly_progress_v1';
  const STORAGE_STREAK = 'primed_streak_state_v1';
  const STORAGE_SIM_PLAN = 'primed_sim_plan_v1';
  const STORAGE_DIARY_DRAFT = 'primed_diary_draft_v1';

  const AGE_GROUPS = ['Baby', 'Kids', 'Teens', 'Adults'];

  /** Demo newsletter quiz aligned with marketing mock */
  const WCP_QUIZ = {
    prompt: '物語の中で、ペンギンはカメを助けるために何を使いましたか？',
    options: [
      { key: 'A', text: 'ヒレ（flippers）', correct: true },
      { key: 'B', text: 'ロープ', correct: false },
      { key: 'C', text: '魔法', correct: false },
      { key: 'D', text: 'マント（cape）', correct: false },
    ],
  };

  /**
   * Question bank: sectional tags for Phase A filter + difficulty for Phase B.
   * `listenNote` simulates newsletter listening until real audio exists.
   */
  const QUESTION_BANK = [
    {
      id: 'k1',
      agePools: ['Kids', 'Teens'],
      difficulty: 'easy',
      skill: 'vocab',
      promptEn: 'Choose the picture word: It is red and round. Monkeys love it.',
      promptJa: '赤くて丸い。サルが大好きなのは？',
      choicesEn: ['Banana', 'Apple', 'Carrot', 'Grape'],
      choicesJa: ['バナナ', 'りんご', 'にんじん', 'ぶどう'],
      correct: 1,
    },
    {
      id: 'k2',
      agePools: ['Kids', 'Teens', 'Adults'],
      difficulty: 'easy',
      skill: 'vocab',
      promptEn: 'What is the opposite of "hot"?',
      promptJa: '「暑い」の反対は？',
      choicesEn: ['cold', 'big', 'fast', 'loud'],
      choicesJa: ['寒い', '大きい', '速い', 'うるさい'],
      correct: 0,
    },
    {
      id: 'k3',
      agePools: ['Kids', 'Teens'],
      difficulty: 'easy',
      skill: 'reading',
      promptEn: 'Tom has 3 apples. He eats 1. How many apples are left?',
      promptJa: 'トムはりんごを3つ持っています。1つ食べました。残りは？',
      choicesEn: ['1', '2', '3', '4'],
      choicesJa: ['1', '2', '3', '4'],
      correct: 1,
    },
    {
      id: 'k4',
      agePools: ['Kids', 'Baby', 'Teens'],
      difficulty: 'easy',
      skill: 'grammar',
      promptEn: 'I ___ a student.',
      promptJa: 'I ___ a student.（私は学生です）',
      choicesEn: ['am', 'is', 'are', 'be'],
      choicesJa: ['am', 'is', 'are', 'be'],
      correct: 0,
    },
    {
      id: 'k5',
      agePools: ['Kids', 'Teens'],
      difficulty: 'easy',
      skill: 'vocab',
      promptEn: 'Which is a color?',
      promptJa: '「色」を表すのはどれ？',
      choicesEn: ['table', 'blue', 'run', 'eat'],
      choicesJa: ['テーブル', '青', '走る', '食べる'],
      correct: 1,
    },
    {
      id: 'k6',
      agePools: ['Kids', 'Teens'],
      difficulty: 'easy',
      skill: 'reading',
      promptEn: 'School starts in the ___.',
      promptJa: 'School starts in the ___.（学校は朝始まります）',
      choicesEn: ['morning', 'dinner', 'midnight', 'summer only'],
      choicesJa: ['朝', '夕食', '真夜中', '夏だけ'],
      correct: 0,
    },
    {
      id: 'k7',
      agePools: ['Kids', 'Teens', 'Adults'],
      difficulty: 'easy',
      skill: 'grammar',
      promptEn: 'She ___ English every day.',
      promptJa: 'She ___ English every day.',
      choicesEn: ['study', 'studies', 'studying', 'studied'],
      choicesJa: ['study', 'studies', 'studying', 'studied'],
      correct: 1,
    },
    {
      id: 'k8',
      agePools: ['Kids', 'Teens'],
      difficulty: 'easy',
      skill: 'listening',
      listenNote: "Teacher says: 'I like dogs.'",
      promptEn: 'Listen: What does the teacher like?',
      promptJa: 'リスニング（イメージ）: 先生は「I like dogs.」と言いました。何が好き？',
      choicesEn: ['cats', 'dogs', 'birds', 'fish'],
      choicesJa: ['ネコ', 'イヌ', 'トリ', 'サカナ'],
      correct: 1,
    },
    {
      id: 'm1',
      agePools: ['Kids', 'Teens', 'Adults'],
      difficulty: 'medium',
      skill: 'grammar',
      promptEn: 'If it rains tomorrow, I ___ at home.',
      promptJa: 'If it rains tomorrow, I ___ at home.',
      choicesEn: ['stay', 'stayed', 'will stay', 'staying'],
      choicesJa: ['stay', 'stayed', 'will stay', 'staying'],
      correct: 2,
    },
    {
      id: 'm2',
      agePools: ['Kids', 'Teens'],
      difficulty: 'medium',
      skill: 'vocab',
      promptEn: 'Choose the best word: We should ___ the rules at school.',
      promptJa: '学校ではルールを___すべきです。',
      choicesEn: ['break', 'follow', 'forget', 'draw'],
      choicesJa: ['破る', '守る', '忘れる', '描く'],
      correct: 1,
    },
    {
      id: 'm3',
      agePools: ['Teens', 'Adults', 'Kids'],
      difficulty: 'medium',
      skill: 'reading',
      promptEn: 'Read: "The library is quiet." What is the library like?',
      promptJa: 'Read: "The library is quiet." 図書館はどんなところ？',
      choicesEn: ['noisy', 'quiet', 'closed', 'dark only'],
      choicesJa: ['うるさい', 'しずか', '閉まっている', '暗いだけ'],
      correct: 1,
    },
    {
      id: 'm4',
      agePools: ['Kids', 'Teens'],
      difficulty: 'medium',
      skill: 'grammar',
      promptEn: 'I have never ___ sushi before.',
      promptJa: 'I have never ___ sushi before.',
      choicesEn: ['eat', 'ate', 'eaten', 'eating'],
      choicesJa: ['eat', 'ate', 'eaten', 'eating'],
      correct: 2,
    },
    {
      id: 'm5',
      agePools: ['Kids', 'Teens', 'Adults'],
      difficulty: 'medium',
      skill: 'listening',
      listenNote: "Two friends plan: 'Let’s meet at 4:30 at the station.'",
      promptEn: 'Listen: What time will they meet?',
      promptJa: 'リスニング: 「4時半に駅で会おう」→ 何時？',
      choicesEn: ['4:00', '4:30', '5:00', '6:30'],
      choicesJa: ['4:00', '4:30', '5:00', '6:30'],
      correct: 1,
    },
    {
      id: 'm6',
      agePools: ['Teens', 'Adults', 'Kids'],
      difficulty: 'medium',
      skill: 'vocab',
      promptEn: 'Which word means "準備する" in many school contexts?',
      promptJa: '学校の文脈で「準備する」に近い語は？',
      choicesEn: ['prepare', 'pretend', 'prevent', 'predict'],
      choicesJa: ['prepare', 'pretend', 'prevent', 'predict'],
      correct: 0,
    },
    {
      id: 'm7',
      agePools: ['Kids', 'Teens'],
      difficulty: 'medium',
      skill: 'reading',
      promptEn: 'Choose the sentence with NO mistake.',
      promptJa: '間違いのない文を選んでください。',
      choicesEn: [
        'She go to school by bus.',
        'She goes to school by bus.',
        'She going to school by bus.',
        'She goed to school by bus.',
      ],
      choicesJa: [
        'She go to school by bus.',
        'She goes to school by bus.',
        'She going to school by bus.',
        'She goed to school by bus.',
      ],
      correct: 1,
    },
    {
      id: 'h1',
      agePools: ['Teens', 'Adults', 'Kids'],
      difficulty: 'hard',
      skill: 'grammar',
      promptEn: 'By next month, I ___ the project.',
      promptJa: 'By next month, I ___ the project.',
      choicesEn: ['finish', 'finished', 'will have finished', 'am finishing'],
      choicesJa: ['finish', 'finished', 'will have finished', 'am finishing'],
      correct: 2,
    },
    {
      id: 'h2',
      agePools: ['Teens', 'Adults'],
      difficulty: 'hard',
      skill: 'reading',
      promptEn: 'The passage implies the author feels ___. "I stayed up late, but it was worth it."',
      promptJa: '本文のトーンに最も近いのは？（深夜まで起きていたが価値があった）',
      choicesEn: ['regretful', 'proud/satisfied', 'angry', 'bored'],
      choicesJa: ['後悔', '誇り／満足', '怒り', '退屈'],
      correct: 1,
    },
    {
      id: 'h3',
      agePools: ['Kids', 'Teens', 'Adults'],
      difficulty: 'hard',
      skill: 'vocab',
      promptEn: 'Choose the best word: Please ___ your answer sheet before leaving.',
      promptJa: '「答案用紙を提出してください」に最も自然な語は？',
      choicesEn: ['submit', 'submerge', 'subtract', 'subside'],
      choicesJa: ['submit', 'submerge', 'subtract', 'subside'],
      correct: 0,
    },
    {
      id: 'h4',
      agePools: ['Teens', 'Adults'],
      difficulty: 'hard',
      skill: 'listening',
      listenNote: "Announcement: 'The train will be delayed by 10 minutes due to weather.'",
      promptEn: 'Listen: Why is the train delayed?',
      promptJa: 'アナウンス: 天候のため10分遅れ。理由は？',
      choicesEn: ['weather', 'ticket check', 'holiday', 'strike'],
      choicesJa: ['天候', '改札', '祝日', 'スト'],
      correct: 0,
    },
    {
      id: 'h5',
      agePools: ['Teens', 'Adults', 'Kids'],
      difficulty: 'hard',
      skill: 'grammar',
      promptEn: 'Rare but test-style: If I ___ you, I would practice speaking every day.',
      promptJa: 'If I ___ you, I would practice…（仮定法過去）',
      choicesEn: ['am', 'was', 'were', 'be'],
      choicesJa: ['am', 'was', 'were', 'be'],
      correct: 2,
    },
    {
      id: 'b1',
      agePools: ['Baby', 'Kids'],
      difficulty: 'easy',
      skill: 'vocab',
      promptEn: 'Which animal says "woof"?',
      promptJa: '「ワンワン」と鳴くのは？',
      choicesEn: ['dog', 'cat', 'cow', 'duck'],
      choicesJa: ['イヌ', 'ネコ', 'ウシ', 'アヒル'],
      correct: 0,
    },
    {
      id: 'b2',
      agePools: ['Baby', 'Kids'],
      difficulty: 'easy',
      skill: 'vocab',
      promptEn: 'Count: ★★★ — How many stars?',
      promptJa: '★が3つ。いくつ？',
      choicesEn: ['2', '3', '4', '5'],
      choicesJa: ['2', '3', '4', '5'],
      correct: 1,
    },
    {
      id: 'a1',
      agePools: ['Adults', 'Teens'],
      difficulty: 'medium',
      skill: 'reading',
      promptEn: 'Choose the best closing for a polite work email.',
      promptJa: 'ビジネスメールの締めに自然なのは？',
      choicesEn: ['See ya!', 'Best regards,', 'Yo!', 'Bye bye now'],
      choicesJa: ['See ya!', 'Best regards,', 'Yo!', 'Bye bye now'],
      correct: 1,
    },
    {
      id: 'a2',
      agePools: ['Adults', 'Teens'],
      difficulty: 'hard',
      skill: 'grammar',
      promptEn: 'Not until yesterday ___ how serious the issue was.',
      promptJa: 'Not until yesterday ___ how serious the issue was.',
      choicesEn: ['I realized', 'did I realize', 'I did realize', 'realized I'],
      choicesJa: ['I realized', 'did I realize', 'I did realize', 'realized I'],
      correct: 1,
    },
  ];

  /**
   * Plan bands (PRIMED_Project_Plan.md): 0–3→L1, 7–9→L2, 10–12→L3, 15–16→L4, 19–20→L6.
   * Intermediate scores use gentle bridging (4–6, 13–14, 17–18).
   */
  function autoScoreToLevel(score) {
    const s = Math.max(0, Math.min(20, Math.round(score)));
    if (s <= 3) return 1;
    if (s <= 9) return 2;
    if (s <= 12) return 3;
    if (s <= 14) return 3;
    if (s <= 16) return 4;
    if (s <= 18) return 5;
    return 6;
  }

  function levelLabel(level) {
    return 'PRIMED Level ' + level;
  }

  function eikenLabel(code) {
    const map = {
      none: '未受験 / わからない',
      5: '英検5級相当',
      4: '英検4級相当',
      3: '英検3級相当',
      pre2: '英検準2級相当',
      2: '英検2級以上',
    };
    return map[code] || map.none;
  }

  function todayYmd() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function loadWeeklyProgress() {
    return (
      loadJSON(STORAGE_WEEKLY) || {
        listenProgress: 0,
        quizSolved: false,
        quizCorrect: false,
        points: 0,
      }
    );
  }

  function saveWeeklyProgress(obj) {
    saveJSON(STORAGE_WEEKLY, obj);
  }

  function loadStreakState() {
    return loadJSON(STORAGE_STREAK) || { lastYmd: '', count: 0 };
  }

  function bumpStreakOnSuccess() {
    const st = loadStreakState();
    const ymd = todayYmd();
    if (st.lastYmd === ymd) {
      return st.count;
    }
    const next = st.lastYmd ? st.count + 1 : Math.max(1, st.count || 1);
    const saved = { lastYmd: ymd, count: next };
    saveJSON(STORAGE_STREAK, saved);
    return saved.count;
  }

  function loadSimPlan() {
    const p = localStorage.getItem(STORAGE_SIM_PLAN);
    return p === 'starter' || p === 'plus' || p === 'live' ? p : 'free';
  }

  function setSimPlan(plan) {
    try {
      localStorage.setItem(STORAGE_SIM_PLAN, plan);
    } catch (e) {
      console.warn('[PRIMED] plan save failed', e);
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ':' + String(r).padStart(2, '0');
  }

  function emotionalResultCopy(result) {
    if (result.earlyFinished) {
      return {
        head: '大丈夫。いま必要なのは「無理のない距離感」だけです。',
        sub:
          '最初のブロックで負担が大きそうだったため、早めに区切りました。スコアは安全側に投影しています。週次の短い物語と音声から、ゆっくり耳を慣らしていきましょう。',
      };
    }
    if (result.autoScore >= 16) {
      return {
        head: '集中力と思考力が、はっきり光っています。',
        sub:
          '英検タグ付きのユニットとクイズを積み上げれば、伸びしろはさらに加速します。次のステップは「日記＋短い音声返信」で表現力を育てるのがおすすめです。',
      };
    }
    if (result.autoScore > 12) {
      return {
        head: '土台がしっかり見えます。ここからは「使う」練習が自信になります。',
        sub: '毎週のリスニングとクイズを回し、Plusの添削ループへつなげると、家庭でも変化が体感しやすくなります。',
      };
    }
    return {
      head: 'よくがんばりました。小さな成功を積み重ねれば、必ず形になります。',
      sub: '毎週の「できた！」を一緒に祝い、保護者の方と短く振り返る時間をつくるのがコツです。',
    };
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function filterPoolByAge(ageGroup) {
    if (ageGroup === 'Baby') {
      return QUESTION_BANK.filter(function (q) {
        return q.agePools.indexOf('Baby') !== -1 || q.agePools.indexOf('Kids') !== -1;
      });
    }
    return QUESTION_BANK.filter(function (q) {
      return q.agePools.indexOf(ageGroup) !== -1;
    });
  }

  function pickQuestions(ageGroup) {
    const pool = filterPoolByAge(ageGroup);
    const easy = shuffle(pool.filter(function (q) { return q.difficulty === 'easy'; }));
    const medium = shuffle(pool.filter(function (q) { return q.difficulty === 'medium'; }));
    const hard = shuffle(pool.filter(function (q) { return q.difficulty === 'hard'; }));

    const needEasy = 10;
    const needMed = 6;
    const needHard = 4;

    function take(arr, n) {
      return arr.slice(0, Math.min(n, arr.length));
    }

    let easyP = take(easy, needEasy);
    let medP = take(medium, needMed);
    let hardP = take(hard, needHard);

    // Backfill if a difficulty bucket is thin for an age group
    const all = shuffle(pool);
    function fill(from, want, have) {
      const ids = {};
      have.forEach(function (q) { ids[q.id] = true; });
      for (let i = 0; i < from.length && have.length < want; i++) {
        if (!ids[from[i].id]) {
          have.push(from[i]);
          ids[from[i].id] = true;
        }
      }
      return have;
    }

    easyP = fill(all, needEasy, easyP);
    medP = fill(all, needMed + needEasy, medP).filter(function (q) {
      return q.difficulty !== 'easy';
    });
    medP = take(medP, needMed);
    hardP = fill(all, 99, hardP).filter(function (q) {
      return q.difficulty === 'hard';
    });
    hardP = take(hardP, needHard);

    const ordered = easyP.slice(0, 5).concat(easyP.slice(5, 10), medP, hardP);
    return ordered.slice(0, 20);
  }

  /**
   * Build runtime test plan with Phase B pivot flags.
   * Positions 0-4: easy block. If 5/5, skip positions 5-9 (second easy wave).
   * If easy correct <= 2, early finish after position 4.
   */
  function buildTestPlan(ageGroup) {
    const baseOrder = pickQuestions(ageGroup);
    const easyBlock = baseOrder.slice(0, 5);
    const secondEasy = baseOrder.slice(5, 10);
    let rest = baseOrder.slice(10, 20);

    // When the learner aces the first easy block, we skip the second easy wave.
    // Pad `rest` so the fast path still offers up to 15 follow-up items (5 + 15 = 20).
    const pool = filterPoolByAge(ageGroup);
    const used = {};
    baseOrder.forEach(function (q) {
      used[q.id] = true;
    });
    const more = shuffle(pool);
    while (rest.length < 15 && more.length) {
      const q = more.pop();
      if (q && !used[q.id]) {
        rest.push(q);
        used[q.id] = true;
      }
    }

    const totalNormalPath = easyBlock.length + secondEasy.length + rest.length;
    const totalFastPath = easyBlock.length + rest.length;

    return {
      ageGroup: ageGroup,
      meta: {
        totalNormalPath: totalNormalPath,
        totalFastPath: totalFastPath,
      },
      phases: {
        easyBlock: easyBlock,
        secondEasy: secondEasy,
        rest: rest,
      },
      state: {
        phase: 'easy',
        indexInPhase: 0,
        activeQueue: easyBlock.slice(),
        skippedSecondEasy: false,
        earlyFinished: false,
        answers: [],
        pivotDecided: false,
      },
    };
  }

  function currentQuestion(plan) {
    const st = plan.state;
    if (!st.activeQueue.length) return null;
    return st.activeQueue[st.indexInPhase];
  }

  function advanceQueue(plan) {
    const st = plan.state;
    st.indexInPhase++;
    if (st.indexInPhase >= st.activeQueue.length) {
      if (st.phase === 'easy') {
        return afterEasyBlock(plan);
      }
      if (st.phase === 'secondEasy') {
        st.phase = 'rest';
        st.indexInPhase = 0;
        st.activeQueue = plan.phases.rest.slice();
        return true;
      }
      if (st.phase === 'rest') {
        return false;
      }
    }
    return true;
  }

  function afterEasyBlock(plan) {
    const st = plan.state;
    const easyScores = st.answers.filter(function (a) {
      return a.phase === 'easy';
    });
    const correct = easyScores.filter(function (a) { return a.correct; }).length;
    st.pivotDecided = true;

    if (correct <= 2) {
      st.earlyFinished = true;
      st.phase = 'done';
      st.activeQueue = [];
      st.indexInPhase = 0;
      return false;
    }

    if (correct === 5) {
      st.skippedSecondEasy = true;
      st.phase = 'rest';
      st.indexInPhase = 0;
      st.activeQueue = plan.phases.rest.slice();
      return st.activeQueue.length > 0;
    }

    st.phase = 'secondEasy';
    st.indexInPhase = 0;
    st.activeQueue = plan.phases.secondEasy.slice();
    if (!st.activeQueue.length) {
      st.phase = 'rest';
      st.indexInPhase = 0;
      st.activeQueue = plan.phases.rest.slice();
    }
    return st.activeQueue.length > 0;
  }

  function recordAnswer(plan, choiceIndex) {
    const q = currentQuestion(plan);
    if (!q) return;
    const st = plan.state;
    const ok = choiceIndex === q.correct;
    st.answers.push({
      id: q.id,
      phase: st.phase,
      difficulty: q.difficulty,
      correct: ok,
    });
    advanceQueue(plan);
  }

  function computeAutoScore(plan) {
    const st = plan.state;
    const totalCorrect = st.answers.filter(function (a) { return a.correct; }).length;
    const answered = st.answers.length;

    if (st.earlyFinished) {
      // Gentle projection so placement still maps across 0–20 scale
      const projected = Math.round((totalCorrect / Math.max(1, answered)) * 20);
      return Math.max(0, Math.min(20, projected));
    }

    return Math.max(0, Math.min(20, totalCorrect));
  }

  function confettiBurst(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = 420);
    const pieces = [];
    const colors = ['#10b981', '#34d399', '#f59e0b', '#0f172a', '#fcd34d', '#fff'];
    for (let i = 0; i < 120; i++) {
      pieces.push({
        x: Math.random() * w,
        y: Math.random() * -h,
        r: 4 + Math.random() * 6,
        vy: 2 + Math.random() * 4,
        vx: -2 + Math.random() * 4,
        rot: Math.random() * Math.PI,
        vr: -0.2 + Math.random() * 0.4,
        c: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    let frames = 0;
    function tick() {
      frames++;
      ctx.clearRect(0, 0, w, h);
      pieces.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 1.2);
        ctx.restore();
      });
      if (frames < 140) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, w, h);
    }
    tick();
  }

  function saveJSON(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch (e) {
      console.warn('[PRIMED] localStorage save failed', e);
    }
  }

  function loadJSON(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const SKILL_LABEL_JA = {
    vocab: '語彙',
    reading: '読解',
    grammar: '文法',
    listening: 'リスニング',
  };

  function setLcStep(active) {
    [1, 2, 3].forEach(function (i) {
      const $s = $('#lc-step-' + i);
      const on = i === active;
      $s.toggleClass(
        'border-transparent bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400/40',
        on
      );
      $s.toggleClass('border border-slate-200 bg-slate-50 text-slate-500 shadow-none ring-0', !on);
      $s
        .find('span')
        .first()
        .toggleClass('bg-white/20 text-white ring-0', on)
        .toggleClass('bg-white text-slate-400 ring-1 ring-slate-200', !on);
    });
  }

  function transitionLcPanels(name, instant) {
    const $onb = $('#lc-onboarding');
    const $test = $('#lc-test');
    const $res = $('#lc-results');
    const map = { onboarding: $onb, test: $test, results: $res };
    const $to = map[name];
    if (!$to || !$to.length) return;

    const $from = $onb.filter(':not(.hidden)').add($test.filter(':not(.hidden)')).add($res.filter(':not(.hidden)'));
    const $fromEl = $from.length ? $($from[0]) : null;

    if ($fromEl && $fromEl.attr('id') === $to.attr('id')) {
      return;
    }

    if (instant || !$fromEl) {
      $onb.add($test).add($res).addClass('hidden').removeClass('is-in is-out');
      $to.removeClass('hidden is-out').addClass('is-in');
      return;
    }

    $fromEl.removeClass('is-in').addClass('is-out');
    window.setTimeout(function () {
      $onb.add($test).add($res).addClass('hidden');
      $to.removeClass('hidden');
      window.requestAnimationFrame(function () {
        $to.removeClass('is-out').addClass('is-in');
      });
    }, 260);
  }

  const UI = {
    showSection: function (name, instant) {
      if (name === 'onboarding') setLcStep(1);
      if (name === 'test') setLcStep(2);
      if (name === 'results') setLcStep(3);
      transitionLcPanels(name, !!instant);
    },
    renderQuestion: function (q, idx, total) {
      $('#lc-progress-bar').css('width', Math.round(((idx + 1) / total) * 100) + '%');
      $('#lc-q-counter').text(idx + 1 + ' / ' + total);
      $('#lc-skill-badge').text(SKILL_LABEL_JA[q.skill] || q.skill);
      $('#lc-prompt-en').text(q.promptEn);
      $('#lc-prompt-ja').text(q.promptJa);
      const listen = q.listenNote
        ? '<p class="mt-4 text-sm leading-relaxed text-slate-700 rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-sm"><span class="font-bold text-emerald-900">リスニング用スクリプト：</span><span class="mt-1 block text-slate-600">' +
          q.listenNote +
          '</span></p>'
        : '';
      $('#lc-listen-slot').html(listen);
      const $opts = $('#lc-options').empty();
      const labels = q.choicesJa && q.choicesJa.length ? q.choicesJa : q.choicesEn;
      labels.forEach(function (label, i) {
        const en = q.choicesEn[i];
        const sub = en && en !== label ? '<span class="block text-xs text-slate-500 mt-1">' + en + '</span>' : '';
        const $b = $(
          '<button type="button" class="lc-option w-full text-left rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500" data-i="' +
            i +
            '">' +
            '<span class="font-semibold text-slate-900">' +
            label +
            '</span>' +
            sub +
            '</button>'
        );
        $opts.append($b);
      });
    },
    renderResults: function (result) {
      $('#result-level-badge').text(levelLabel(result.level));
      $('#result-autoscore').text(result.autoScore);
      $('#result-early').toggleClass('hidden', !result.earlyFinished);
      $('#result-skip').toggleClass('hidden', !result.skippedSecondEasy);
      $('#welcome-name').text(result.onboarding.nickname || 'PRIMEDファミリー');
      $('#dash-level-pill').text(levelLabel(result.level));
      $('#dash-eiken-pill').text('英検タグ：' + eikenLabel(result.onboarding.eiken || 'none'));
      syncStreakDisplay(false);
      $('#dash-points').text(String(result.totalPoints));
      $('#plan-nudge').toggleClass('hidden', !(result.autoScore > 15));
      $('#plan-nudge-copy').text(
        result.autoScore > 15
          ? 'AutoScoreが高めです。表現力を伸ばすなら、日記添削＋短い音声返信の Plus（¥6,980）。仲間と続けるなら週次グループの Live Club（¥9,800）が相性よさそうです。'
          : ''
      );
      refreshVisibleMeter();
      scrollToId('weekly-player');
    },
  };

  let activePlan = null;

  function estimateTotalSteps(plan) {
    if (!plan) return 20;
    const st = plan.state;
    if (st.earlyFinished) return Math.max(st.answers.length, 1);
    if (st.pivotDecided) {
      if (st.skippedSecondEasy) return plan.meta.totalFastPath;
      return plan.meta.totalNormalPath;
    }
    return plan.meta.totalNormalPath;
  }

  function refreshQuestionUI() {
    if (!activePlan) return;
    const st = activePlan.state;
    if (st.earlyFinished || !currentQuestion(activePlan)) {
      finishTest();
      return;
    }
    const q = currentQuestion(activePlan);
    const answered = st.answers.length;
    const total = estimateTotalSteps(activePlan);
    UI.renderQuestion(q, answered, total);
  }

  function finishTest() {
    const autoScore = computeAutoScore(activePlan);
    const level = autoScoreToLevel(autoScore);
    const onboarding = loadJSON(STORAGE_ONBOARDING) || {};
    const result = {
      autoScore: autoScore,
      level: level,
      earlyFinished: activePlan.state.earlyFinished,
      skippedSecondEasy: activePlan.state.skippedSecondEasy,
      onboarding: onboarding,
      streakDays: onboarding.streakSeed || 3,
      totalPoints: autoScore * 8 + 40,
      at: new Date().toISOString(),
    };
    saveJSON(STORAGE_LAST_RESULT, result);
    saveJSON(STORAGE_SESSION, null);

    $('#lc-final-score').text(autoScore);
    $('#lc-final-level').text(levelLabel(level));
    const copy = emotionalResultCopy(result);
    $('#lc-result-headline').text(copy.head);
    $('#lc-result-sub').text(copy.sub);
    const ek = onboarding.eiken && onboarding.eiken !== 'none';
    $('#lc-result-eiken').toggleClass('hidden', !ek);
    $('#lc-result-eiken').text(ek ? 'ご入力の英検目安：' + eikenLabel(onboarding.eiken) : '');
    UI.showSection('results', false);

    if (autoScore > 15) {
      confettiBurst(document.getElementById('confetti-canvas'));
    }

    UI.renderResults(result);
  }

  function startTestFromOnboarding() {
    const age = $('#ob-age').val();
    const schoolYear = $('#ob-year').val();
    const goals = $('#ob-goals').val();
    const eiken = $('#ob-eiken').val();
    const nickname = $('#ob-nickname').val().trim() || 'ゲスト';

    const ob = { ageGroup: age, schoolYear: schoolYear, goals: goals, eiken: eiken, nickname: nickname, streakSeed: 1 + Math.floor(Math.random() * 5) };
    saveJSON(STORAGE_ONBOARDING, ob);

    activePlan = buildTestPlan(age);
    saveJSON(STORAGE_SESSION, { ageGroup: age, startedAt: new Date().toISOString() });

    UI.showSection('test', false);
    refreshQuestionUI();
    scrollToId('level-check');
  }

  function wireLevelCheck() {
    let lcAnswering = false;

    $('#form-onboarding').on('submit', function (e) {
      e.preventDefault();
      startTestFromOnboarding();
    });

    $('#lc-options').on('click', '.lc-option', function () {
      if (lcAnswering || !activePlan) return;
      const $btn = $(this);
      const i = Number($btn.data('i'));
      const q = currentQuestion(activePlan);
      if (!q) return;
      lcAnswering = true;
      const ok = i === q.correct;
      $('#lc-options .lc-option').attr('disabled', 'disabled').addClass('pointer-events-none');
      $btn.removeClass('is-correct is-wrong').addClass(ok ? 'is-correct' : 'is-wrong');
      $('#lc-card').removeClass('lc-card-pulse-correct lc-card-pulse-wrong');
      window.requestAnimationFrame(function () {
        $('#lc-card').addClass(ok ? 'lc-card-pulse-correct' : 'lc-card-pulse-wrong');
      });
      window.setTimeout(function () {
        recordAnswer(activePlan, i);
        $('#lc-options .lc-option').removeClass('is-correct is-wrong').removeAttr('disabled').removeClass('pointer-events-none');
        $('#lc-card').removeClass('lc-card-pulse-correct lc-card-pulse-wrong');
        $('#lc-card').addClass('opacity-0 translate-y-1');
        window.setTimeout(function () {
          $('#lc-card').removeClass('opacity-0 translate-y-1');
          refreshQuestionUI();
          lcAnswering = false;
        }, 170);
      }, ok ? 420 : 520);
    });

    $('#btn-retake').on('click', function () {
      UI.showSection('onboarding', false);
      scrollToId('level-check');
    });
  }

  function restoreSession() {
    const last = loadJSON(STORAGE_LAST_RESULT);
    const ob = loadJSON(STORAGE_ONBOARDING);
    if (!last || !ob) return;

    $('#lc-final-score').text(last.autoScore);
    $('#lc-final-level').text(levelLabel(last.level));
    const copy = emotionalResultCopy(last);
    $('#lc-result-headline').text(copy.head);
    $('#lc-result-sub').text(copy.sub);
    const ek = ob.eiken && ob.eiken !== 'none';
    $('#lc-result-eiken').toggleClass('hidden', !ek);
    $('#lc-result-eiken').text(ek ? 'ご入力の英検目安：' + eikenLabel(ob.eiken) : '');
    $('#result-early').toggleClass('hidden', !last.earlyFinished);
    $('#result-skip').toggleClass('hidden', !last.skippedSecondEasy);
    UI.showSection('results', true);
    UI.renderResults(last);
  }

  function stickyNav() {
    const $nav = $('#site-nav');
    $(window).on('scroll', function () {
      if (window.scrollY > 8) $nav.addClass('shadow-md bg-white/95 backdrop-blur');
      else $nav.removeClass('shadow-md bg-white/95 backdrop-blur');
    });
  }

  function wireNav() {
    $('a[data-scroll]').on('click', function (e) {
      e.preventDefault();
      const id = $(this).attr('href').replace('#', '');
      scrollToId(id);
    });

    $('.js-open-levelcheck').on('click', function (e) {
      e.preventDefault();
      UI.showSection('onboarding', false);
      scrollToId('level-check');
    });
  }

  function wireMobileNav() {
    const $panel = $('#nav-mobile-panel');
    const $btn = $('#nav-mobile-toggle');
    if (!$panel.length || !$btn.length) return;

    function setOpen(open) {
      $panel.toggleClass('hidden', !open);
      $btn.attr('aria-expanded', open ? 'true' : 'false');
      $btn.attr('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    }

    $btn.on('click', function () {
      setOpen($panel.hasClass('hidden'));
    });

    $panel.find('a[data-scroll]').on('click', function () {
      setOpen(false);
    });

    $(document).on('keydown', function (e) {
      if (e.key === 'Escape' && !$panel.hasClass('hidden')) {
        setOpen(false);
      }
    });
  }

  function syncStreakDisplay(animate) {
    const st = loadStreakState();
    const n = String(st.count || 0);
    const $w = $('#dash-streak-wrap');
    $('#dash-streak').text(n);
    if (animate && $w.length) {
      $w.removeClass('animate-streak-pop');
      window.requestAnimationFrame(function () {
        $w.addClass('animate-streak-pop');
      });
    }
  }

  function refreshVisibleMeter() {
    const w = loadWeeklyProgress();
    const audio = document.getElementById('wcp-audio');
    let listenRatio = typeof w.listenRatio === 'number' ? w.listenRatio : 0;
    if (audio && audio.duration && !Number.isNaN(audio.duration)) {
      listenRatio = Math.max(listenRatio, audio.currentTime / audio.duration);
    }
    let score = listenRatio * 58;
    if (w.quizSolved) score += w.quizCorrect ? 32 : 12;
    const pct = Math.max(0, Math.min(100, Math.round(score)));
    $('#visible-progress-fill').css('width', pct + '%');
    $('#visible-pct-label').text(pct + '%');
  }

  function persistListenRatio(ratio) {
    const w = loadWeeklyProgress();
    w.listenRatio = Math.max(w.listenRatio || 0, ratio);
    saveWeeklyProgress(w);
    refreshVisibleMeter();
  }

  function paintWaveform() {
    const el = document.getElementById('wcp-wave');
    if (!el || el.childElementCount) return;
    for (let i = 0; i < 48; i++) {
      const d = document.createElement('div');
      d.className = 'wcp-bar rounded-sm bg-white/35';
      const h = 22 + Math.round(Math.random() * 68);
      d.style.height = h + '%';
      d.style.flex = '1';
      el.appendChild(d);
    }
  }

  function setWaveActive(on) {
    document.querySelectorAll('#wcp-wave .wcp-bar').forEach(function (b) {
      b.classList.toggle('is-active', !!on);
    });
  }

  function applySimPlan(plan) {
    setSimPlan(plan);
    $('.plan-chip').removeClass('bg-white ring-2 ring-emerald-500');
    $('.plan-chip[data-plan="' + plan + '"]').addClass('bg-white ring-2 ring-emerald-500');
    const lockedTeacher = plan === 'free' || plan === 'starter';
    $('#diary-gate-note').text(
      lockedTeacher
        ? 'Plus以上で日記の添削と短い音声返信が解放されます（シミュレータで Plus / Live を選ぶと表示が切り替わります）。'
        : '選択中のプランでは提出フローが開きます（デモ：ローカル保存のみ）。'
    );
  }

  function renderQuizOptions() {
    const $root = $('#wcp-quiz-opts').empty();
    $('#wcp-quiz-q').text(WCP_QUIZ.prompt);
    WCP_QUIZ.options.forEach(function (opt, idx) {
      const $b = $(
        '<button type="button" class="wcp-opt focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-800 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50/30" data-i="' +
          idx +
          '"><span class="mr-2 font-black text-emerald-700">' +
          opt.key +
          '</span>' +
          opt.text +
          '</button>'
      );
      $root.append($b);
    });
  }

  function hydrateDashboardFromLastResult() {
    const last = loadJSON(STORAGE_LAST_RESULT);
    const ob = loadJSON(STORAGE_ONBOARDING);
    if (last) {
      $('#result-level-badge').text(levelLabel(last.level));
      $('#result-autoscore').text(last.autoScore);
      $('#dash-level-pill').text(levelLabel(last.level));
      $('#dash-points').text(String(last.totalPoints));
      $('#plan-nudge').toggleClass('hidden', !(last.autoScore > 15));
      $('#plan-nudge-copy').text(
        last.autoScore > 15
          ? 'AutoScoreが高めです。表現力を伸ばすなら Plus（¥6,980）、仲間と続けるなら Live Club（¥9,800）が相性よさそうです。'
          : ''
      );
    } else {
      $('#result-level-badge').text('未診断');
      $('#result-autoscore').text('—');
      $('#dash-level-pill').text('PRIMED Level —');
      $('#plan-nudge').addClass('hidden');
    }
    if (ob) {
      $('#welcome-name').text(ob.nickname || 'PRIMEDファミリー');
      $('#dash-eiken-pill').text('英検タグ：' + eikenLabel(ob.eiken || 'none'));
    }
    syncStreakDisplay(false);
    refreshVisibleMeter();
  }

  function wireWeeklyPlayer() {
    paintWaveform();
    renderQuizOptions();

    const audio = document.getElementById('wcp-audio');
    const $play = $('#wcp-play');
    const $icon = $('#wcp-play-icon');
    const $fill = $('#wcp-seek-fill');
    const $time = $('#wcp-time');
    const $seek = $('#wcp-seek');
    if (!audio) return;

    let wcpPick = null;

    $('#wcp-quiz-opts').on('click', '.wcp-opt', function () {
      $('#wcp-quiz-opts .wcp-opt')
        .removeClass('border-emerald-400 bg-emerald-50 ring-1 ring-emerald-200 is-correct is-wrong')
        .removeAttr('aria-pressed');
      $(this).addClass('border-emerald-400 bg-emerald-50 ring-1 ring-emerald-200').attr('aria-pressed', 'true');
      wcpPick = Number($(this).data('i'));
      $('#wcp-quiz-feedback').addClass('hidden').text('');
    });

    $('#wcp-quiz-submit').on('click', function () {
      const done = loadWeeklyProgress();
      if (done.quizCorrect) {
        $('#wcp-quiz-feedback').removeClass('hidden text-rose-700 text-slate-700').addClass('text-emerald-900').text('すでに正解済みです。この調子で次のストーリーも楽しみましょう。');
        return;
      }
      if (wcpPick === null) {
        $('#wcp-quiz-feedback').removeClass('hidden text-emerald-800 text-rose-700').addClass('text-slate-700').text('選択肢を選んでから確定してください。');
        return;
      }
      const ok = !!WCP_QUIZ.options[wcpPick].correct;
      const $fb = $('#wcp-quiz-feedback').removeClass('hidden');
      const $picked = $('#wcp-quiz-opts .wcp-opt').filter('[data-i="' + wcpPick + '"]');
      $('#wcp-quiz-opts .wcp-opt').removeClass('is-correct is-wrong');
      if (ok) {
        $picked.addClass('is-correct');
        $fb.removeClass('text-slate-700 text-rose-700').addClass('text-emerald-900').text('正解です。物語の細部まで聞き取れていますね。+20 pt');
        const w = loadWeeklyProgress();
        w.quizSolved = true;
        w.quizCorrect = true;
        w.points = (w.points || 0) + 20;
        saveWeeklyProgress(w);
        bumpStreakOnSuccess();
        syncStreakDisplay(true);
        refreshVisibleMeter();
        $('#wcp-quiz-celebrate').removeClass('hidden').addClass('flex');
        window.setTimeout(function () {
          $('#wcp-quiz-celebrate').addClass('hidden').removeClass('flex');
        }, 1200);
      } else {
        $picked.addClass('is-wrong');
        $fb
          .removeClass('text-slate-700 text-emerald-900')
          .addClass('text-rose-700')
          .text('惜しい。ヒレ（flippers）で支え合いました。もう一度、ストーリーを聞きながら選んでみましょう。');
        window.setTimeout(function () {
          $picked.removeClass('is-wrong');
        }, 900);
      }
    });

    function updateTimeUi() {
      const dur = audio.duration || 0;
      const cur = audio.currentTime || 0;
      const ratio = dur ? cur / dur : 0;
      $fill.css('width', Math.round(ratio * 100) + '%');
      $time.text(formatTime(cur) + ' / ' + formatTime(dur || 0));
      $seek.attr('aria-valuenow', String(Math.round(ratio * 100)));
      const ring = document.getElementById('wcp-ring-fill');
      if (ring) {
        const c = 188.5;
        ring.style.strokeDashoffset = String(c * (1 - ratio));
      }
      persistListenRatio(ratio);
    }

    audio.addEventListener('timeupdate', updateTimeUi);
    audio.addEventListener('loadedmetadata', updateTimeUi);
    audio.addEventListener('play', function () {
      $icon.text('❚❚');
      setWaveActive(true);
    });
    audio.addEventListener('pause', function () {
      $icon.text('▶');
      setWaveActive(false);
    });
    audio.addEventListener('ended', function () {
      $icon.text('▶');
      setWaveActive(false);
      persistListenRatio(1);
    });

    $play.on('click', function () {
      if (audio.paused) {
        audio.play().catch(function () {});
      } else {
        audio.pause();
      }
    });

    $('.wcp-speed').on('click', function () {
      const sp = Number($(this).data('speed'));
      audio.playbackRate = sp;
      $('.wcp-speed').removeClass('bg-white text-slate-900').addClass('bg-white/10 text-white');
      $(this).removeClass('bg-white/10 text-white').addClass('bg-white text-slate-900');
    });

    function seekToClientX(clientX) {
      const r = $seek[0].getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      if (audio.duration) audio.currentTime = ratio * audio.duration;
    }

    $seek.on('click', function (e) {
      seekToClientX(e.clientX);
    });
    $seek.on('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const delta = e.key === 'ArrowRight' ? 5 : -5;
      audio.currentTime = Math.max(0, Math.min(audio.duration || 0, (audio.currentTime || 0) + delta));
    });

    $('#plan-sim').on('click', '.plan-chip', function () {
      applySimPlan($(this).data('plan'));
    });

    function updateDiaryCount() {
      const el = document.getElementById('diary-text');
      const n = el ? String(el.value.length) : '0';
      $('#diary-count').text(n);
    }

    $('#btn-open-diary').on('click', function () {
      const plan = loadSimPlan();
      if (plan === 'free' || plan === 'starter') {
        $('#diary-gate-note').addClass('animate-pulse-soft');
        window.setTimeout(function () {
          $('#diary-gate-note').removeClass('animate-pulse-soft');
        }, 600);
      }
      const draft = loadJSON(STORAGE_DIARY_DRAFT);
      $('#diary-text').val((draft && draft.text) || '');
      $('#diary-title').val((draft && draft.title) || '');
      $('input[name="diary-mood"]').prop('checked', false);
      if (draft && draft.mood) {
        $('input[name="diary-mood"][value="' + draft.mood + '"]').prop('checked', true);
      }
      updateDiaryCount();
      $('#modal-diary').removeClass('hidden');
      $('#diary-text').trigger('focus');
    });

    $('[data-close-diary]').on('click', function () {
      $('#modal-diary').addClass('hidden');
    });

    $('#diary-text').on('input', updateDiaryCount);

    $('#diary-save-btn').on('click', function () {
      saveJSON(STORAGE_DIARY_DRAFT, {
        text: $('#diary-text').val(),
        title: $('#diary-title').val(),
        mood: $('input[name="diary-mood"]:checked').val() || '',
        at: new Date().toISOString(),
      });
      $('#modal-diary').addClass('hidden');
    });

    $('#voice-teaser-btn').on('click', function () {
      window.alert('録音アップロードは次フェーズで有効化予定です。今は日記テキストの下書き保存をお試しください。');
    });

    $(document).on('keydown', function (e) {
      if (e.key === 'Escape' && !$('#modal-diary').hasClass('hidden')) {
        $('#modal-diary').addClass('hidden');
      }
    });

    const wp0 = loadWeeklyProgress();
    if (wp0.quizCorrect) {
      $('#wcp-quiz-feedback').removeClass('hidden text-rose-700 text-slate-700').addClass('text-emerald-900').text('すでに正解済みです。この調子で次のストーリーも楽しみましょう。');
    }
  }

  function initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  $(function () {
    wireNav();
    wireMobileNav();
    wireLevelCheck();
    stickyNav();
    applySimPlan(loadSimPlan());
    wireWeeklyPlayer();
    hydrateDashboardFromLastResult();
    initReveal();
    restoreSession();
  });
})(jQuery);
