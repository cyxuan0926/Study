/**
 * echart: 容器节点被销毁以及被重建时： 图表容器被销毁之后 应调用echartsInstance.dispose销毁实例 在图片容器重新被添加后再次调用echart.init初始化
 * 颜色主题(Theme):内置颜色主题 echartsInstance.init(dom, Theme)
 */
// 如果主题保存为JSON 则需要自行加载和注册
// 假设主题名称是'vintage'
fetch('theme/vintage.json').then(r => r.json()).then(theme => {
  echart.registerTheme('vintage', theme)
  const chart = echart.init(dom, 'vintage')
})
// 如果保存为UMD格式的JS文件 文件内部已经做了自注册 直接引入JS即可：
const chart = echart.init(dom, 'vintage')
// 数据集：专门用来管理数据的组件
