export interface FeedbackPresentation { submitted: boolean; open: boolean }
export type FeedbackAction = 'submit' | 'dismiss' | 'reopen'
export const initialFeedbackPresentation = (recovered: boolean): FeedbackPresentation => ({ submitted: recovered, open: false })
export function reduceFeedbackPresentation(state: FeedbackPresentation, action: FeedbackAction): FeedbackPresentation {
  if (action === 'submit') return state.submitted ? state : { submitted: true, open: true }
  if (action === 'dismiss') return state.open ? { ...state, open: false } : state
  return state.submitted && !state.open ? { ...state, open: true } : state
}
