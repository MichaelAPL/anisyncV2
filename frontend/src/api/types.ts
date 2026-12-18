export interface Account {
  id: number
  provider: string
  remote_username: string
  is_master: boolean
  sync_enabled: boolean
  prune_missing: boolean
  last_synced_at: string | null
  expires_at: string | null
  needs_relink: boolean
  expires_soon: boolean
  avatar_url: string | null
  hides_adult: boolean
  skip_adult: boolean
}

export interface Me {
  id: number
  display_name: string
  avatar_url: string | null
  avatar_provider: string | null
  theme: 'system' | 'light' | 'dark'
  show_adult_covers: boolean
  ignore_adult_titles: boolean
  master_account_id: number | null
  role: string
  permissions: string[]
  next_sync_at: string | null
  accounts: Account[]
}

export interface ProviderInfo {
  id: string
  name: string
  monogram: string
  colors: Record<string, string>
  auth_kind: string
  can_sign_in: boolean
  paused: boolean
  paused_reason: string | null
  adult_help: string | null
}

export interface Site {
  maintenance: boolean
  maintenance_message: string | null
  banner_text: string | null
  banner_level: string
  updated_at: string
  donation_url: string | null
  support_email: string | null
}

export interface Change {
  op: 'create' | 'update' | 'delete'
  media_id: string
  fields: string[]
  title: string
}

export interface MirrorResult {
  provider: string
  username: string
  create: number
  update: number
  delete: number
  unmapped: number
  unmapped_titles: string[]
  changes?: Change[]
  errors?: string[]
  skipped?: number
  adult_skipped?: number
  skipped_reason?: string
  error?: string
  reauth_required?: boolean
}

export interface SyncRun {
  id: number
  trigger: string
  status: string
  summary: Record<string, MirrorResult>
  started_at: string
  finished_at: string | null
  heartbeat_at?: string | null
  planned: number
  processed: number
}

export type Status = 'watching' | 'completed' | 'on_hold' | 'dropped' | 'planning'

export interface ListEntry {
  media_id: string
  status: Status
  progress: number
  score: number | null // 0-100
  rewatching: boolean
  started_at: string | null
  finished_at: string | null
  updated_at: string | null
  title: string
  total_episodes: number | null
  image_url: string | null
  adult: boolean
}

export interface EntryInput {
  status: Status
  progress: number
  score: number | null
  rewatching: boolean
  started_at: string | null
  finished_at: string | null
}

export interface SessionInfo {
  id: number
  created_at: string
  last_seen_at: string
  user_agent: string
  current: boolean
}
