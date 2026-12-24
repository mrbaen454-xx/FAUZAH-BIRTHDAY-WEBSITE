export interface WishEntry {
  id: string
  number: string
  category: string
  title: string
  message: string
}

export interface WishesContent {
  eyebrow: string
  headingPrefix: string
  headingAccent: string
  supportingText: string
  wishes: readonly WishEntry[]
}
