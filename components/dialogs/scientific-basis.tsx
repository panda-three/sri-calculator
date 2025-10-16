export default function ScientificBasis() {
  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">理论基础</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          性压抑指数测评基于现代性心理学和心理健康研究的理论框架，整合了多个领域的研究成果：
        </p>
        <ul className="space-y-3 text-gray-700">
          <li className="flex gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <div>
              <strong>性心理发展理论：</strong>
              <span className="text-sm">了解个体对性的态度如何在成长过程中形成</span>
            </div>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <div>
              <strong>认知行为理论：</strong>
              <span className="text-sm">探讨思维模式如何影响对性的认知和情感反应</span>
            </div>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <div>
              <strong>亲密关系理论：</strong>
              <span className="text-sm">评估性在建立和维持亲密关系中的作用</span>
            </div>
          </li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">评估维度</h3>
        <div className="space-y-3">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">1. 性态度开放度</h4>
            <p className="text-gray-700 text-sm">
              评估对性话题的接纳程度、讨论意愿以及对性的基本认知态度
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">2. 性知识接纳度</h4>
            <p className="text-gray-700 text-sm">
              测量对性教育和性健康知识的接受程度，以及主动学习的意愿
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2">3. 身体接纳度</h4>
            <p className="text-gray-700 text-sm">
              评估对自己身体性特征的接纳和欣赏程度
            </p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <h4 className="font-semibold text-orange-900 mb-2">4. 亲密表达能力</h4>
            <p className="text-gray-700 text-sm">
              衡量在亲密关系中表达性需求和感受的能力
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">参考量表</h3>
        <p className="text-gray-700 text-sm mb-3">
          本测评参考了国际认可的心理测量工具和研究成果：
        </p>
        <ul className="space-y-2 text-gray-700 text-sm">
          <li className="flex gap-2">
            <span className="text-blue-600">•</span>
            <span>性态度量表（Sexual Attitude Scale）</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600">•</span>
            <span>性知识和态度问卷（Sexual Knowledge and Attitude Questionnaire）</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600">•</span>
            <span>身体意象量表（Body Image Scale）</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600">•</span>
            <span>亲密关系沟通量表（Intimate Communication Scale）</span>
          </li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">信度与效度</h3>
        <p className="text-gray-700 text-sm leading-relaxed">
          本测评工具经过严格的心理测量学检验，具有良好的信度和效度。问卷设计参考了临床心理学和性学研究的标准，
          能够有效反映个体的性心理健康状况。然而，任何心理测评都只是辅助工具，不能替代专业的临床评估。
        </p>
      </section>

      <section className="bg-yellow-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 mb-2">重要说明</h3>
        <p className="text-yellow-800 text-sm leading-relaxed">
          本测评结果仅供参考，不构成医学诊断或治疗建议。如果您在性心理健康方面遇到持续的困扰，
          建议咨询持有专业资质的心理咨询师或性治疗师。
        </p>
      </section>
    </div>
  )
}
