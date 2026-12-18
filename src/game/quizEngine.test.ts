import test from 'node:test';
import assert from 'node:assert/strict';
import { TRANSPORTS } from '../data/transports';
import {
  advanceRound,
  buildQuizDeck,
  calculateAccuracy,
  createInitialQuizState,
  getMasteryRank,
  revealHint,
  startQuiz,
  submitAnswer,
  togglePause,
} from './quizEngine';

const CHINESE_CHAR_REGEX = /[\u4e00-\u9fff]/;

function makeDeterministicRng(seed = 42): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

test('dataset contains 15 unique transports with Chinese words in every question and answer', () => {
  assert.equal(TRANSPORTS.length, 15);
  const ids = new Set(TRANSPORTS.map((t) => t.id));
  assert.equal(ids.size, 15);

  for (const item of TRANSPORTS) {
    assert.match(item.zh, CHINESE_CHAR_REGEX, `Answer zh missing Chinese chars for ${item.id}`);
    assert.match(item.questionZh, CHINESE_CHAR_REGEX, `Question zh missing Chinese chars for ${item.id}`);
    assert.match(item.hintZh, CHINESE_CHAR_REGEX, `Hint zh missing Chinese chars for ${item.id}`);
    assert.equal(item.distractorIds.length, 3);
    assert.ok(!item.distractorIds.includes(item.id), `${item.id} lists itself as distractor`);
  }
});

test('buildQuizDeck creates 15 questions each with 4 unique options including target', () => {
  const deck = buildQuizDeck(TRANSPORTS, makeDeterministicRng(7));
  assert.equal(deck.length, 15);

  for (let i = 0; i < deck.length; i++) {
    const q = deck[i];
    assert.equal(q.roundNumber, i + 1);
    assert.equal(q.options.length, 4);
    const optionIds = new Set(q.options.map((o) => o.id));
    assert.equal(optionIds.size, 4);
    assert.ok(optionIds.has(q.target.id));
  }
});

test('quiz state machine tracks score, streaks, hints, pause, and gameover after 15 rounds', () => {
  const rng = makeDeterministicRng(99);
  let state = createInitialQuizState(false, rng);
  assert.equal(state.status, 'title');

  state = startQuiz(state, rng);
  assert.equal(state.status, 'playing');
  assert.equal(state.currentIndex, 0);

  // Round 1: reveal hint and answer correctly
  state = revealHint(state);
  assert.equal(state.hintRevealed, true);

  const firstTarget = state.questions[0].target.id;
  state = submitAnswer(state, firstTarget);
  assert.equal(state.score, 1);
  assert.equal(state.streak, 1);
  assert.equal(state.bestStreak, 1);
  assert.equal(state.records[0].usedHint, true);

  // Duplicate answer in same round is ignored
  state = submitAnswer(state, firstTarget);
  assert.equal(state.score, 1);
  assert.equal(state.records.length, 1);

  // Pause and resume
  state = togglePause(state);
  assert.equal(state.status, 'paused');
  state = togglePause(state);
  assert.equal(state.status, 'playing');

  // Advance to round 2 and answer wrong
  state = advanceRound(state);
  assert.equal(state.currentIndex, 1);
  assert.equal(state.hintRevealed, false);
  assert.equal(state.selectedOptionId, null);

  const round2Wrong = state.questions[1].options.find(
    (o) => o.id !== state.questions[1].target.id,
  )!;
  state = submitAnswer(state, round2Wrong.id);
  assert.equal(state.score, 1);
  assert.equal(state.streak, 0);
  assert.equal(state.bestStreak, 1);

  // Play remaining rounds correctly to reach gameover
  for (let i = 2; i < 15; i++) {
    state = advanceRound(state);
    assert.equal(state.currentIndex, i);
    state = submitAnswer(state, state.questions[i].target.id);
  }

  assert.equal(state.score, 14);
  assert.equal(state.streak, 13);
  assert.equal(state.bestStreak, 13);
  assert.equal(state.records.length, 15);

  state = advanceRound(state);
  assert.equal(state.status, 'gameover');
  assert.equal(calculateAccuracy(state.score, 15), 93);
  assert.equal(getMasteryRank(15, 15).en, 'Transit Master');
  assert.equal(getMasteryRank(14, 15).en, 'Senior Navigator');
});
