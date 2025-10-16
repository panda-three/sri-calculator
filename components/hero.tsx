"use client"

import { AlertCircle, X } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { hasValidInviteCode } from "@/lib/invite-code"
import InviteCodeModal from "./invite-code-modal"

export default function Hero() {
  const [showAlert, setShowAlert] = useState(true)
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
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Alert Banner */}
        {showAlert && (
          <div className="mb-8 bg-black rounded-2xl p-4 sm:p-6 relative">
            <button
              onClick={() => setShowAlert(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300"
            >
              <X size={20} />
            </button>
            <div className="flex gap-3 items-start">
              <AlertCircle className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
              <div className="flex-1">
                <h3 className="text-yellow-400 font-semibold mb-2">性压抑指数计算提示</h3>
                <p className="text-white text-sm">
                  如果受到网络诈骗或骚扰，请立即举报。以免他人上当受骗"<span className="text-yellow-400">仅供参考</span>
                  "。
                </p>
                <p className="text-gray-400 text-xs mt-2">
                  如果您的隐私信息被泄露或遭到骚扰，请立即举报，以免他人上当受骗。
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Main Hero */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-blue-600 mb-4">性压抑指数计算器</h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            专业的性心理健康自我评估工具，基于多个经过验证的心理测量量表，帮助您科学地了解自己的性心理特征，促进性健康和亲密关系的发展。
          </p>
        </div>

        {/* Feature Card */}
        <div className="bg-blue-50 rounded-xl p-6 sm:p-8 mb-8 border border-blue-100">
          <div className="flex gap-3 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm">👤</span>
            </div>
            <h3 className="text-lg font-semibold text-blue-900">智能适应性评估</h3>
          </div>
          <p className="text-gray-700 text-sm">
            系统会根据您的年龄段和个人背景自动调整问卷，为无性性取向提供个性化的评估体验。2014-17岁青少年提供性行为保护，为无性性取向提供个性化的评估体验。
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => handleStartAssessment('quick')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg flex items-center justify-center gap-2 transition"
          >
            <span>⚡</span> 开始快速测评
          </button>
          <button
            onClick={() => handleStartAssessment('full')}
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg transition"
          >
            完整测评
          </button>
        </div>

        {/* Invite Code Modal */}
        <InviteCodeModal
          open={showInviteModal}
          onOpenChange={setShowInviteModal}
          onSuccess={handleInviteSuccess}
        />

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">8-15</div>
            <p className="text-gray-600 text-xs sm:text-sm">分钟快测</p>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">4</div>
            <p className="text-gray-600 text-xs sm:text-sm">核心维度</p>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-purple-600 mb-1">100%</div>
            <p className="text-gray-600 text-xs sm:text-sm">隐私保护</p>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">👥</div>
            <p className="text-gray-600 text-xs sm:text-sm">科学研究证</p>
          </div>
        </div>
      </div>
    </section>
  )
}
