"use client"

import { Zap, CheckCircle2 } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { hasValidInviteCode } from "@/lib/invite-code"
import InviteCodeModal from "./invite-code-modal"

export default function Versions() {
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [pendingAssessmentType, setPendingAssessmentType] = useState<'quick' | 'full' | null>(null)
  const router = useRouter()

  const handleStartAssessment = (type: 'quick' | 'full') => {
    if (hasValidInviteCode()) {
      router.push(`/assessment?type=${type}`)
    } else {
      setPendingAssessmentType(type)
      setShowInviteModal(true)
    }
  }

  const handleInviteSuccess = () => {
    if (pendingAssessmentType) {
      router.push(`/assessment?type=${pendingAssessmentType}`)
      setPendingAssessmentType(null)
    }
  }
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">选择适合您的测评版本</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          我们提供两种测评版本，您可根据您可用的时间和详细程度需求选择
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Version */}
          <div className="border-2 border-gray-200 rounded-xl p-8 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="text-blue-600" size={24} />
              <h3 className="text-2xl font-bold text-gray-900">快速测评版本</h3>
            </div>
            <p className="text-gray-600 mb-6">适合初次使用和快速了解</p>

            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="text-gray-700">SIS/SES-SF 14量表</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="text-gray-700">Mosher性内欲表问卷</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="text-gray-700">KISS-9量表测量</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="text-gray-700">SOS性观感调查</span>
              </li>
            </ul>

            <div className="space-y-2 mb-8 bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between">
                <span className="text-gray-600">预计时间</span>
                <span className="font-semibold text-blue-600">8-15 分钟</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">题目数量</span>
                <span className="font-semibold text-blue-600">33-42 题</span>
              </div>
            </div>

            <button
              onClick={() => handleStartAssessment('quick')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
            >
              开始快速测评 →
            </button>
          </div>

          {/* Complete Version */}
          <div className="border-2 border-blue-600 rounded-xl p-8 bg-blue-50 relative">
            <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
              推荐
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">✓</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">完整测评版本</h3>
            </div>
            <p className="text-gray-600 mb-6">更全面的专业分析</p>

            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="text-gray-700">完整SIS/SES量表</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="text-gray-700">完整Mosher性内欲表</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="text-gray-700">KISS-9 + 扩展分析</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="text-gray-700">BSAS性态度量表</span>
              </li>
            </ul>

            <div className="space-y-2 mb-8 bg-white p-4 rounded-lg">
              <div className="flex justify-between">
                <span className="text-gray-600">预计时间</span>
                <span className="font-semibold text-blue-600">25-40 分钟</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">题目数量</span>
                <span className="font-semibold text-blue-600">58-126 题</span>
              </div>
            </div>

            <button
              onClick={() => handleStartAssessment('full')}
              className="w-full bg-white hover:bg-gray-100 text-blue-600 font-semibold py-3 rounded-lg border-2 border-blue-600 transition"
            >
              开始完整测评 →
            </button>
          </div>
        </div>

        {/* Invite Code Modal */}
        <InviteCodeModal
          open={showInviteModal}
          onOpenChange={setShowInviteModal}
          onSuccess={handleInviteSuccess}
        />
      </div>
    </section>
  )
}
