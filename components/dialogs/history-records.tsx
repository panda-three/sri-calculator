"use client"

import { useEffect, useState } from 'react'
import { HistoryRecord } from '@/lib/types'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function HistoryRecords() {
  const [history, setHistory] = useState<HistoryRecord[]>([])

  useEffect(() => {
    const savedHistory = localStorage.getItem('assessmentHistory')
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
  }, [])

  const clearHistory = () => {
    if (confirm('确定要清除所有历史记录吗？')) {
      localStorage.removeItem('assessmentHistory')
      setHistory([])
    }
  }

  const deleteRecord = (id: string) => {
    const newHistory = history.filter(record => record.id !== id)
    localStorage.setItem('assessmentHistory', JSON.stringify(newHistory))
    setHistory(newHistory)
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getLevelColor = (percentage: number) => {
    if (percentage <= 25) return 'text-green-600 bg-green-50'
    if (percentage <= 50) return 'text-blue-600 bg-blue-50'
    if (percentage <= 75) return 'text-orange-600 bg-orange-50'
    return 'text-red-600 bg-red-50'
  }

  if (history.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">暂无历史记录</h3>
        <p className="text-gray-600 text-sm">完成测评后，您的记录将显示在这里</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-600">共 {history.length} 条记录</p>
        <Button
          onClick={clearHistory}
          variant="outline"
          size="sm"
          className="text-red-600 hover:text-red-700"
        >
          <Trash2 size={16} className="mr-2" />
          清除全部
        </Button>
      </div>

      <div className="space-y-3">
        {history.map((record) => (
          <div
            key={record.id}
            className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                    {record.type === 'quick' ? '快速测评' : '完整测评'}
                  </span>
                  <span className={`px-2 py-1 text-xs font-semibold rounded ${getLevelColor(record.percentage)}`}>
                    {record.level}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>得分：{record.percentage}%</span>
                  <span>{formatDate(record.timestamp)}</span>
                </div>
              </div>
              <button
                onClick={() => deleteRecord(record.id)}
                className="text-gray-400 hover:text-red-600 transition"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  record.percentage <= 25
                    ? 'bg-green-600'
                    : record.percentage <= 50
                    ? 'bg-blue-600'
                    : record.percentage <= 75
                    ? 'bg-orange-600'
                    : 'bg-red-600'
                }`}
                style={{ width: `${record.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
