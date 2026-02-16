export type Category =
  | 'focus'
  | 'admin'
  | 'meeting'
  | 'personal'
  | 'rest'
  | 'errand'

export interface Activity {
  id: string
  title: string
  category: Category
  startMin: number
  durationMin: number
}
