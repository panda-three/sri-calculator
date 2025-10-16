// 有效的邀请码列表
const VALID_INVITE_CODES = [
  'SRI2024',
  'HEALTH2024',
  'WELCOME',
  'TEST123'
]

// 验证邀请码是否有效
export function validateInviteCode(code: string): boolean {
  return VALID_INVITE_CODES.includes(code.trim().toUpperCase())
}

// 检查用户是否已验证邀请码
export function hasValidInviteCode(): boolean {
  if (typeof window === 'undefined') return false
  const stored = localStorage.getItem('inviteCodeValidated')
  return stored === 'true'
}

// 保存邀请码验证状态
export function setInviteCodeValidated(validated: boolean): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('inviteCodeValidated', validated ? 'true' : 'false')
}

// 清除邀请码验证状态
export function clearInviteCodeValidation(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem('inviteCodeValidated')
}
