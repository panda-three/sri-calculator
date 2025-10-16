"use client"

import { useSearchParams, useRouter } from 'next/navigation'
import { useEffect, useState, Suspense } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Download, Share2, RotateCcw } from 'lucide-react'

interface ResultLevel {
  level: 'low' | 'medium' | 'high' | 'very-high'
  title: string
  description: string
  color: string
  bgColor: string
  recommendations: string[]
}

function ResultsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const type = searchParams.get('type') as 'quick' | 'full'
  const score = parseInt(searchParams.get('score') || '0')
  const maxScore = parseInt(searchParams.get('max') || '1')

  const [result, setResult] = useState<ResultLevel | null>(null)

  useEffect(() => {
    // 保存到历史记录
    const percentage = (score / maxScore) * 100
    const level = getLevel(percentage)

    const timestamp = Date.now()
    const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]')

    // 生成唯一ID：时间戳 + 随机数
    const uniqueId = `${timestamp}-${Math.random().toString(36).substr(2, 9)}`

    history.unshift({
      id: uniqueId,
      type,
      score,
      percentage: Math.round(percentage),
      level: level.title,
      timestamp
    })
    // 只保留最近10条记录
    localStorage.setItem('assessmentHistory', JSON.stringify(history.slice(0, 10)))

    setResult(level)
  }, [score, maxScore, type])

  const getLevel = (percentage: number): ResultLevel => {
    if (percentage <= 25) {
      return {
        level: 'low',
        title: '开放健康型',
        description: '您对性持有非常开放和健康的态度，能够自然地接纳性作为生活的一部分。您的性心理状态良好，能够坦然面对和表达自己的需求。',
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        recommendations: [
          '继续保持这种健康、开放的态度',
          '可以在适当的场合分享正确的性健康知识',
          '在亲密关系中保持良好的沟通',
          '继续关注和学习性健康相关知识'
        ]
      }
    } else if (percentage <= 50) {
      return {
        level: 'medium',
        title: '基本平衡型',
        description: '您对性的态度总体上是健康的，但在某些方面可能存在一些顾虑或不确定性。这是很正常的，您已经具备了良好的基础。',
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        recommendations: [
          '尝试识别让您感到不适或犹豫的具体方面',
          '增加对性健康知识的了解，消除不必要的疑虑',
          '在安全的环境中尝试更开放地讨论相关话题',
          '如果有伴侣，可以尝试加强沟通'
        ]
      }
    } else if (percentage <= 75) {
      return {
        level: 'high',
        title: '需要关注型',
        description: '您在性相关话题上表现出较多的不适和顾虑，这可能会影响您的生活质量和亲密关系。建议您关注这个问题，并考虑采取一些改善措施。',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        recommendations: [
          '了解性压抑的来源，可能与文化、教育背景有关',
          '通过阅读科学、可靠的性教育资料来更新认知',
          '如果影响到生活质量，考虑寻求专业心理咨询',
          '给自己时间，慢慢建立更健康的认知',
          '在亲密关系中尝试诚实地表达感受'
        ]
      }
    } else {
      return {
        level: 'very-high',
        title: '高度压抑型',
        description: '您对性表现出较为严重的抵触和压抑，这可能源于深层的认知模式或过往经历。这种状态可能会对您的心理健康和生活质量产生明显影响。',
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        recommendations: [
          '强烈建议寻求专业心理咨询师的帮助',
          '了解性是人类正常、健康的一部分',
          '探索这些观念的来源，可能需要处理过往经历',
          '不要强迫自己，给自己足够的时间和空间',
          '考虑参加相关的心理健康支持小组',
          '如果有伴侣，建议进行伴侣咨询'
        ]
      }
    }
  }

  const percentage = (score / maxScore) * 100

  const handleRetake = () => {
    router.push(`/assessment?type=${type}`)
  }

  const handleHome = () => {
    router.push('/')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: '性压抑指数测评结果',
        text: `我刚完成了${type === 'quick' ? '快速' : '完整'}测评，得分${Math.round(percentage)}%`,
      })
    }
  }

  if (!result) return null

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleHome}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft size={20} />
            返回首页
          </button>
          <h1 className="text-3xl font-bold text-gray-900">测评结果</h1>
        </div>

        {/* Score Card */}
        <Card className={`p-8 mb-6 ${result.bgColor} border-2`}>
          <div className="text-center mb-6">
            <div className={`text-6xl font-bold ${result.color} mb-2`}>
              {Math.round(percentage)}%
            </div>
            <div className="text-gray-600 text-sm mb-4">
              总分 {score} / {maxScore}
            </div>
            <Progress value={percentage} className="h-3 mb-4" />
            <h2 className={`text-2xl font-bold ${result.color} mb-2`}>
              {result.title}
            </h2>
          </div>

          <p className="text-gray-700 text-center text-lg leading-relaxed">
            {result.description}
          </p>
        </Card>

        {/* Recommendations */}
        <Card className="p-8 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">建议与指导</h3>
          <ul className="space-y-3">
            {result.recommendations.map((recommendation, index) => (
              <li key={index} className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span className="text-gray-700">{recommendation}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Disclaimer */}
        <Card className="p-6 mb-6 bg-yellow-50 border-yellow-200">
          <h3 className="text-lg font-semibold text-yellow-900 mb-2">重要提示</h3>
          <p className="text-yellow-800 text-sm">
            本测评结果仅供参考，不能替代专业的心理评估和诊断。如果您在性心理健康方面遇到困扰，建议咨询专业的心理健康工作者。
          </p>
        </Card>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button onClick={handleRetake} className="flex items-center gap-2">
            <RotateCcw size={18} />
            重新测评
          </Button>
          <Button onClick={handleHome} variant="outline" className="flex items-center gap-2">
            <ArrowLeft size={18} />
            返回首页
          </Button>
          <Button onClick={handleShare} variant="outline" className="flex items-center gap-2">
            <Share2 size={18} />
            分享结果
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载结果...</p>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  )
}
