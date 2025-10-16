export default function UserGuide() {
  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">什么是性压抑指数？</h3>
        <p className="text-gray-700 leading-relaxed">
          性压抑指数（Sexual Repression Index, SRI）是一个评估个体对性相关话题、态度和行为的开放程度的心理测评工具。
          它帮助您了解自己在性心理健康方面的状态，包括对性的态度、性知识的接纳程度、以及在亲密关系中的表达能力。
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">如何使用本测评？</h3>
        <ol className="space-y-3 list-decimal list-inside text-gray-700">
          <li>
            <strong>选择测评类型：</strong>
            <ul className="ml-6 mt-2 space-y-1 list-disc list-inside">
              <li>快速测评：10道题目，8-15分钟完成，适合初步了解</li>
              <li>完整测评：15道题目，15-25分钟完成，提供更深入的分析</li>
            </ul>
          </li>
          <li>
            <strong>认真回答问题：</strong>请根据您的真实感受选择最符合的选项，没有对错之分
          </li>
          <li>
            <strong>查看结果：</strong>完成后您将获得详细的评估报告和个性化建议
          </li>
          <li>
            <strong>隐私保护：</strong>所有数据仅存储在您的浏览器本地，不会上传到服务器
          </li>
        </ol>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">结果解读</h3>
        <div className="space-y-3">
          <div className="p-3 bg-green-50 rounded-lg">
            <strong className="text-green-700">开放健康型（0-25%）：</strong>
            <p className="text-gray-700 text-sm mt-1">
              对性持开放健康的态度，性心理状态良好
            </p>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg">
            <strong className="text-blue-700">基本平衡型（26-50%）：</strong>
            <p className="text-gray-700 text-sm mt-1">
              态度总体健康，某些方面可能存在顾虑
            </p>
          </div>
          <div className="p-3 bg-orange-50 rounded-lg">
            <strong className="text-orange-700">需要关注型（51-75%）：</strong>
            <p className="text-gray-700 text-sm mt-1">
              表现出较多不适和顾虑，建议采取改善措施
            </p>
          </div>
          <div className="p-3 bg-red-50 rounded-lg">
            <strong className="text-red-700">高度压抑型（76-100%）：</strong>
            <p className="text-gray-700 text-sm mt-1">
              存在严重抵触和压抑，建议寻求专业帮助
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">注意事项</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex gap-2">
            <span className="text-blue-600">•</span>
            <span>本测评仅供参考，不能替代专业心理评估</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600">•</span>
            <span>请在安静、放松的环境中完成测评</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600">•</span>
            <span>建议定期重新评估，了解自己的变化</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600">•</span>
            <span>如有持续困扰，建议咨询专业心理咨询师</span>
          </li>
        </ul>
      </section>
    </div>
  )
}
