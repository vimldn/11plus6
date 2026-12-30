import { KENT_MOCK } from './kent';
import { KENT_MOCK_2 } from './kent2';
import { BUCKS_MOCK } from './bucks';
import { BIRMINGHAM_MOCK } from './birmingham';
import { ESSEX_MOCK } from './essex';
import { SUTTON_MOCK } from './sutton';
import { FSCE_MOCK } from './fsce';
import { marksFor, type MockTest } from './types';

export const MOCKS: MockTest[] = [KENT_MOCK, KENT_MOCK_2, BUCKS_MOCK, BIRMINGHAM_MOCK, ESSEX_MOCK, SUTTON_MOCK, FSCE_MOCK];
/** Drops the checking sums before the test is sent to the browser. */
export const publicMock = (m: MockTest): MockTest => ({ ...m, sections: m.sections.map((s) => ({ ...s, questions: s.questions.map(({ check: _c, ...q }) => q) })) });
export const countQuestions = (m: MockTest) => m.sections.reduce((n, s) => n + s.questions.length, 0);
export const totalMinutes = (m: MockTest) => m.sections.reduce((n, s) => n + s.minutes, 0);
export const totalMarks = (m: MockTest) => m.sections.reduce((n, s) => n + s.questions.reduce((a, q) => a + marksFor(q), 0), 0);
