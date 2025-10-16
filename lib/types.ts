export interface Question {
  id: number
  text: string
  options: Option[]
}

export interface Option {
  text: string
  score: number
}

export interface AssessmentData {
  type: 'quick' | 'full'
  title: string
  description: string
  questions: Question[]
  totalQuestions: number
}

export interface AssessmentResult {
  score: number
  maxScore: number
  percentage: number
  level: 'low' | 'medium' | 'high' | 'very-high'
  description: string
  recommendations: string[]
  timestamp: number
}

export interface HistoryRecord {
  id: string
  type: 'quick' | 'full'
  score: number
  percentage: number
  level: string
  timestamp: number
}
