import { AssessmentData } from '../types'

export const quickAssessment: AssessmentData = {
  type: 'quick',
  title: '快速测评',
  description: '10道简单问题，帮助您快速了解自己的性心理健康状况',
  totalQuestions: 10,
  questions: [
    {
      id: 1,
      text: '您对性话题的态度如何？',
      options: [
        { text: '非常开放，可以自然讨论', score: 1 },
        { text: '比较开放，视情况而定', score: 2 },
        { text: '比较保守，不太愿意讨论', score: 3 },
        { text: '非常保守，感到尴尬或不适', score: 4 }
      ]
    },
    {
      id: 2,
      text: '您认为性欲望是否正常和健康的？',
      options: [
        { text: '完全正常健康，是人的基本需求', score: 1 },
        { text: '大部分情况下是正常的', score: 2 },
        { text: '有时感到不太确定', score: 3 },
        { text: '觉得性欲望是不好的或羞耻的', score: 4 }
      ]
    },
    {
      id: 3,
      text: '当您想到性相关内容时，通常的感受是？',
      options: [
        { text: '自然、放松、愉快', score: 1 },
        { text: '有时轻松有时紧张', score: 2 },
        { text: '经常感到紧张或焦虑', score: 3 },
        { text: '总是感到羞愧、内疚或恐惧', score: 4 }
      ]
    },
    {
      id: 4,
      text: '您是否愿意主动了解性健康知识？',
      options: [
        { text: '非常愿意，经常主动学习', score: 1 },
        { text: '比较愿意，偶尔会了解', score: 2 },
        { text: '不太愿意，觉得不太重要', score: 3 },
        { text: '完全不愿意，觉得不应该了解', score: 4 }
      ]
    },
    {
      id: 5,
      text: '您对自己身体的性特征持什么态度？',
      options: [
        { text: '接纳和欣赏', score: 1 },
        { text: '基本接纳', score: 2 },
        { text: '有些不满或回避', score: 3 },
        { text: '强烈的不满或羞耻感', score: 4 }
      ]
    },
    {
      id: 6,
      text: '在亲密关系中，您能否自然表达自己的需求和感受？',
      options: [
        { text: '可以自然坦诚地表达', score: 1 },
        { text: '大部分时候可以表达', score: 2 },
        { text: '很难开口表达', score: 3 },
        { text: '完全无法表达，感到极度不适', score: 4 }
      ]
    },
    {
      id: 7,
      text: '您认为性在亲密关系中的重要性如何？',
      options: [
        { text: '很重要，是关系的重要组成部分', score: 1 },
        { text: '比较重要，但不是最重要的', score: 2 },
        { text: '不太重要，可有可无', score: 3 },
        { text: '不重要，甚至觉得是负担', score: 4 }
      ]
    },
    {
      id: 8,
      text: '您是否会因为性相关的想法而感到内疚？',
      options: [
        { text: '从不会感到内疚', score: 1 },
        { text: '很少感到内疚', score: 2 },
        { text: '经常感到内疚', score: 3 },
        { text: '总是感到强烈的内疚和自责', score: 4 }
      ]
    },
    {
      id: 9,
      text: '您对性教育的态度是？',
      options: [
        { text: '非常支持，认为很有必要', score: 1 },
        { text: '比较支持，有一定价值', score: 2 },
        { text: '不太支持，认为不太合适', score: 3 },
        { text: '完全反对，认为不应该进行', score: 4 }
      ]
    },
    {
      id: 10,
      text: '您对性幻想的看法是？',
      options: [
        { text: '正常健康，是人类想象力的一部分', score: 1 },
        { text: '可以理解，但有些顾虑', score: 2 },
        { text: '觉得不太好，尽量避免', score: 3 },
        { text: '认为是错误的，感到羞耻', score: 4 }
      ]
    }
  ]
}
