"use client"

import { Shield } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Shield className="text-blue-600" size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">您的隐私是我们的首要关注</h3>
          <p className="text-gray-600 max-w-2xl">
            我们采用最高级别的数据加密和隐私保护措施，确保您的个人信息和测评结果完全保密。所有数据都经过安全加密存储，不会与第三方共享。
          </p>
        </div>

        <div className="border-t border-gray-200 pt-8 mt-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">产品</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-blue-600">
                    快速测评
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    完整测评
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">资源</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-blue-600">
                    用户指南
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    常见问题
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">法律</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-blue-600">
                    隐私政策
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    服务条款
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">联系</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-blue-600">
                    联系我们
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    反馈建议
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500 pt-6 border-t border-gray-200">
            <p>&copy; 2025 SRI Calculator. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
