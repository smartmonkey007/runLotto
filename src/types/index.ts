export type RaceType = 'road' | 'trail'
export type ApprovalStatus = 'pending' | 'approved' | 'rejected'

export interface Lottery {
  id: string
  name: string
  type: RaceType
  status: ApprovalStatus
  openDate: string
  closeDate: string
  url: string
  infoUrl: string
  distance: string
  description: string
  eligibility?: string | null
  createdAt: string
}

export interface Email {
  id: string
  email: string
  createdAt: string
}

export interface NextLotteries {
  trail: Lottery | null
  road: Lottery | null
}

export interface SubmitLotteryForm {
  name: string
  type: RaceType
  openDate: string
  closeDate: string
  url: string
  infoUrl: string
  distance: string
  description: string
  eligibility?: string
}
