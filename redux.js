/**
 * 当前市面上最流行的React全局状态管理方案之一便是redux系和react-redux实现的Flux单向数据流框架 redux负责数据层的增删改查的核心操作和订阅逻辑
 * react-redux则负责把redux和UI层绑定。
 * 在Flux框架中 Store是一个全局状态数据的管理者 View(视图)中会根据页面的交互的同时绑定发出Action。Dispatcher(分派器)用于接受Action并修改全局Store 进而更新视图
 */
const dataURLtoFile = function(dataurl, filename) {
  let arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1],
      bstr = atob(arr[1]), n = bstr.length, u8arr = new Uint8Array(n)
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }
  return new File([u8arr], filename, { type: mime })
}
const url = ``