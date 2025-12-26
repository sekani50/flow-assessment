// Database table interfaces

export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  points: number
  created_at: string
  updated_at: string
}

export interface DailyClaim {
  id: string
  user_id: string
  claim_date: string
  points_earned: number
  created_at: string
}

export interface PointTransaction {
  id: string
  user_id: string
  points: number
      transaction_type: 'daily_reward' | 'reclaim_claim' | 'redeem' | 'referral' | string
  description: string | null
  created_at: string
}

export interface ReclaimClaim {
  id: string
  user_id: string
  email: string | null
  screenshot_url: string | null
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  updated_at: string
}

export interface Referral {
  id: string
  referrer_id: string
  referred_id: string
  points_awarded: number
  status: 'pending' | 'completed' | 'failed'
  created_at: string
}

// Database helper types
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Omit<Profile, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Profile, 'id' | 'created_at' | 'updated_at'>>
      }
      daily_claims: {
        Row: DailyClaim
        Insert: Omit<DailyClaim, 'id' | 'created_at'>
        Update: Partial<Omit<DailyClaim, 'id' | 'created_at'>>
      }
      point_transactions: {
        Row: PointTransaction
        Insert: Omit<PointTransaction, 'id' | 'created_at'>
        Update: Partial<Omit<PointTransaction, 'id' | 'created_at'>>
      }
      reclaim_claims: {
        Row: ReclaimClaim
        Insert: Omit<ReclaimClaim, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<ReclaimClaim, 'id' | 'created_at' | 'updated_at'>>
      }
      referrals: {
        Row: Referral
        Insert: Omit<Referral, 'id' | 'created_at'>
        Update: Partial<Omit<Referral, 'id' | 'created_at'>>
      }
    }
    Functions: {
      increment_points: {
        Args: {
          user_id_param: string
          points_to_add: number
        }
        Returns: unknown
      }
    }
  }
}

