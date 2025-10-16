"use client"

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { AlertCircle, Lock } from 'lucide-react'
import { validateInviteCode, setInviteCodeValidated } from '@/lib/invite-code'

interface InviteCodeModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export default function InviteCodeModal({ open, onOpenChange, onSuccess }: InviteCodeModalProps) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [isValidating, setIsValidating] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsValidating(true)

    // 模拟验证延迟
    setTimeout(() => {
      if (validateInviteCode(code)) {
        setInviteCodeValidated(true)
        setCode('')
        onOpenChange(false)
        onSuccess()
      } else {
        setError('邀请码无效，请检查后重试')
      }
      setIsValidating(false)
    }, 500)
  }

  const handleClose = () => {
    setCode('')
    setError('')
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Lock className="text-blue-600" size={20} />
            </div>
            <DialogTitle>输入邀请码</DialogTitle>
          </div>
          <DialogDescription>
            本测评需要邀请码才能访问。如果您还没有邀请码，请联系管理员获取。
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Input
              type="text"
              placeholder="请输入邀请码"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="text-center text-lg tracking-wider uppercase"
              autoFocus
              disabled={isValidating}
            />
            {error && (
              <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1"
              disabled={isValidating}
            >
              取消
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={!code.trim() || isValidating}
            >
              {isValidating ? '验证中...' : '确认'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
