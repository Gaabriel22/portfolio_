export const revealVocabulary = {
  heading: {
    transform: 'translateY(1rem)',
    duration: 0.36,
  },
  content: {
    transform: 'translateY(0.75rem)',
    duration: 0.3,
  },
  system: {
    transform: 'translateY(0.5rem)',
    duration: 0.24,
  },
} as const

export type RevealKind = keyof typeof revealVocabulary

export const revealEase = [0.16, 1, 0.3, 1] as const
export const revealSequenceStep = 0.07
