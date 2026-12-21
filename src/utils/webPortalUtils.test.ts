import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOverallCoursePercent,
  getStudyMilestones,
  searchCurriculum,
} from './webPortalUtils';
import { DEFAULT_PROGRESS } from './storage';

test('searchCurriculum finds Vietnamese topics, elements, and exercises accent-insensitively', () => {
  const atomMatches = searchCurriculum('nguyen tu');
  assert.ok(atomMatches.some((r) => r.kind === 'topic' && r.targetId === 'topic-1'));

  const sodiumMatches = searchCurriculum('natri');
  assert.ok(sodiumMatches.some((r) => r.kind === 'element' && r.title.includes('Na')));

  const caco3Matches = searchCurriculum('CaCO3');
  assert.ok(caco3Matches.some((r) => r.kind === 'exercise'));

  assert.deepEqual(searchCurriculum('   '), []);
});

test('calculateOverallCoursePercent and getStudyMilestones reflect real user progress', () => {
  assert.equal(calculateOverallCoursePercent(DEFAULT_PROGRESS), 0);

  const partial = {
    ...DEFAULT_PROGRESS,
    completedTopics: ['topic-1', 'topic-2'],
    completedExercises: ['ex-1', 'ex-2', 'ex-3', 'ex-4', 'ex-5'],
    bestQuizScore: 620,
  };
  assert.equal(calculateOverallCoursePercent(partial), 30);

  const milestones = getStudyMilestones(partial);
  assert.equal(milestones.find((m) => m.id === 'm-first-lesson')?.unlocked, true);
  assert.equal(milestones.find((m) => m.id === 'm-exercise-5')?.unlocked, true);
  assert.equal(milestones.find((m) => m.id === 'm-quiz-star')?.unlocked, true);
  assert.equal(milestones.find((m) => m.id === 'm-master')?.unlocked, false);
});
