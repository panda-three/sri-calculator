"use client"

import { useSearchParams, useRouter } from 'next/navigation'
import { useState, useEffect, Suspense } from 'react'
import { quickAssessment } from '@/lib/assessments/quick'
import { fullAssessment } from '@/lib/assessments/full'
import { AssessmentData } from '@/lib/types'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react'
import { hasValidInviteCode } from '@/lib/invite-code'

function AssessmentContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const type = searchParams.get('type') as 'quick' | 'full' || 'quick'

  const [assessment, setAssessment] = useState<AssessmentData | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    // 检查邀请码
    if (!hasValidInviteCode()) {
      router.push('/')
      return
    }
    setIsAuthorized(true)
    setAssessment(type === 'quick' ? quickAssessment : fullAssessment)
  }, [type, router])

  // 显示加载状态或未授权
  if (!isAuthorized || !assessment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Lock className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-600">验证访问权限...</p>
        </div>
      </div>
    )
  }

  const progress = (currentQuestion / assessment.totalQuestions) * 100
  const question = assessment.questions[currentQuestion]

  const handleOptionSelect = (score: number) => {
    setSelectedOption(score)
  }

  const handleNext = () => {
    if (selectedOption !== null) {
      setAnswers({ ...answers, [question.id]: selectedOption })

      if (currentQuestion < assessment.totalQuestions - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedOption(null)
      } else {
        // 计算总分并跳转到结果页
        const totalScore = Object.values({ ...answers, [question.id]: selectedOption }).reduce((a, b) => a + b, 0)
        const maxScore = assessment.questions.reduce((sum, q) => sum + Math.max(...q.options.map(o => o.score)), 0)
        router.push(`/results?type=${type}&score=${totalScore}&max=${maxScore}`)
      }
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedOption(answers[assessment.questions[currentQuestion - 1].id] || null)
    }
  }

  const handleBack = () => {
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft size={20} />
            返回首页
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{assessment.title}</h1>
          <p className="text-gray-600">{assessment.description}</p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>问题 {currentQuestion + 1} / {assessment.totalQuestions}</span>
            <span>{Math.round(progress)}% 完成</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="p-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {question.text}
          </h2>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(option.score)}
                className={`w-full text-left p-4 rounded-lg border-2 transition ${
                  selectedOption === option.score
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === option.score
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-300'
                    }`}
                  >
                    {selectedOption === option.score && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <span className="text-gray-900">{option.text}</span>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ArrowLeft size={18} />
            上一题
          </Button>
          <Button
            onClick={handleNext}
            disabled={selectedOption === null}
            className="flex items-center gap-2"
          >
            {currentQuestion === assessment.totalQuestions - 1 ? '查看结果' : '下一题'}
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function AssessmentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载测评...</p>
        </div>
      </div>
    }>
      <AssessmentContent />
    </Suspense>
  )
}
