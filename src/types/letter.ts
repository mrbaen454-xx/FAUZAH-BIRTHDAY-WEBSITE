export interface LetterParagraph {
  id: string
  text: string
  emphasis?: 'lead' | 'greeting'
}

export interface LetterData {
  eyebrow: string
  heading: string
  supportingText: string
  recipientLine: string
  dateLabel: string
  paragraphs: readonly LetterParagraph[]
  closingPhrase: string
  signature: string
}
