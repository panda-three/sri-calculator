"use client"

import { BarChart3, Heart, Shield, Leaf } from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: BarChart3,
      title: "双控制模型",
      description: "基于Janssen双人的SIS/SES双控制模型，测量性兴奋和性抑制的倾向",
    },
    {
      icon: Heart,
      title: "性内欲温度",
      description: "采用Mosher性内欲表，评估性欲望和性兴趣的强度",
    },
    {
      icon: Shield,
      title: "性暴露评估",
      description: "使用KISS-9量表测量性暴露的程度和相关的心理反应",
    },
    {
      icon: Leaf,
      title: "性观感调查",
      description: "SOS性表现对性别刻板印象的影响和性别角色认同",
    },
  ]

  return (
    <section className="bg-gray-50 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">科学可靠的评估基础</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          基于国际认可的心理测量量表，经过严格验证的科学工具
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-blue-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
