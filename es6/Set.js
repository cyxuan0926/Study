// 新的数据结构 set(集合) 类似于数组 但里面的成员是唯一的，set 实现了 iterator 接口， 所以可以使用[...]和for...of... ，set的本质是object
// const s = new Set([1, 2, 4, 5, 6, 7, 4])
// const { size } =  s
// console.log(s, typeof s, 1);
// // size: 元素个数
// console.log('size: ' + size)
// // add: 添加元素
// const _add = s.add('d')
// console.log('_add', _add)
// // has：检测元素
// const _has = s.has(10)
// console.log('_has', _has)
// // delete：删除元素
// const _del = s.delete(1)
// console.log('_del', _del)
// for (let v of s) {
//   console.log(v)
// }
// let arr = [1, 2, 3, 4, 5, 4, 3, 2, 1]
// // 去重
// const _arr = new Set(arr)
// console.log('_arr', [..._arr])
// // 交集
// const arr2 = [4, 5, 6, 5, 6]
// coog('result', result)
// // 并集
// const uni = [...new Set([...arr, ...arr2])]
// console.log('uni', uni)
// // 差集nst _arr2 = new Set(arr2)
// const result = [..._arr].filter(v => _arr2.has(v))
// // for (let v of _arr2) {
// //   if (_arr.has(v)) {
// //     result.push(v)
// //   }
// // }
// console.l
// const x = [..._arr].filter(v => !_arr2.has(v))
// console.log('x', x)
// Map: 新的数据结构，类似于对象，也是键值对的集合 但是 '键'的范围不限于 字符串或者symbol 还可是类型的值（包括 对象） 实现了 iterator 接口， 所以可以使用[...]和for...of... 
const map = new Map()
const key = '22'
const obj = {
  1: 'd',
  2: 'sada',
  abc: 'dad',
  [Symbol.for('asd')]: '222',
  [key]: 'key'
}
const obj2 = {
  school: 'dada'
}
// console.log('map: ', map, 'type: ', typeof map, 'obj: ', obj)

// set：添加
map.set('name', 12)
map.set('change', function() {
  console.log('asdas')
})
map.set(obj2, ['1', 2, 3])
console.log(map)
// size: 大小
console.log(map.size)
// get: 获取
const _obj2value = map.get(obj2)
console.log('val-obj2', _obj2value)
// has：检测
console.log(map.has('name'))
// 删除
console.log(map.delete('fsfsf'))
// clear：清空 -> 返回undefined
// console.log(map.clear())
// 都是数组：键值对 ['name', 12]
for (let v of map) {
  console.log(v)
}