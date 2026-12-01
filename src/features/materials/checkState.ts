import type { KnowledgeQuestion } from './checks'

export interface CheckAnswer {
  questionId: string
  firstChoice: string
  latestChoice: string
  submissions: number
}
export interface CheckState {
  phase: 'intro' | 'answering' | 'feedback' | 'summary'
  index: number
  choice: string | null
  answers: CheckAnswer[]
  run: number
}
export const initialCheckState: CheckState = { phase: 'intro', index: 0, choice: null, answers: [], run: 1 }
export type CheckAction = { type: 'start' | 'submit' | 'next' | 'retry' | 'restart' } | { type: 'choose'; value: string }

export function isCheckCorrect(question: KnowledgeQuestion, choice: string | null) {
  return choice === question.correctOptionId
}

export function reduceCheck(state: CheckState, action: CheckAction, questions: KnowledgeQuestion[]): CheckState {
  const question = questions[state.index]
  if (!question) return state
  if (action.type === 'start' && state.phase === 'intro') return { ...state, phase: 'answering' }
  if (action.type === 'restart' && state.phase === 'summary') return { ...initialCheckState, phase: 'answering', run: state.run + 1 }
  if (action.type === 'choose' && state.phase === 'answering' && question.options.some(option => option.id === action.value)) return { ...state, choice: action.value }
  if (action.type === 'submit' && state.phase === 'answering' && state.choice && question.options.some(option => option.id === state.choice)) {
    const previous = state.answers.find(answer => answer.questionId === question.id)
    const answer: CheckAnswer = { questionId: question.id, firstChoice: previous?.firstChoice ?? state.choice, latestChoice: state.choice, submissions: (previous?.submissions ?? 0) + 1 }
    return { ...state, phase: 'feedback', answers: [...state.answers.filter(item => item.questionId !== question.id), answer] }
  }
  if (action.type === 'retry' && state.phase === 'feedback') return { ...state, phase: 'answering', choice: null }
  if (action.type === 'next' && state.phase === 'feedback') return state.index === questions.length - 1
    ? { ...state, phase: 'summary' }
    : { ...state, phase: 'answering', index: state.index + 1, choice: null }
  return state
}

export function summarizeCheck(state: CheckState, questions: KnowledgeQuestion[]) {
  let firstCorrect = 0, latestCorrect = 0, retried = 0
  for (const answer of state.answers) {
    const question = questions.find(item => item.id === answer.questionId)
    if (!question) continue
    if (isCheckCorrect(question, answer.firstChoice)) firstCorrect++
    if (isCheckCorrect(question, answer.latestChoice)) latestCorrect++
    if (answer.submissions > 1) retried++
  }
  return { completed: state.answers.length, firstCorrect, latestCorrect, retried }
}
