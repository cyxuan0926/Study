'use strict'
const btn = document.getElementById('btn')
const box = document.getElementById('box1')
let i = 0

const debounceFn = (callback, time) => {
  let timer

  return function() {
    if (timer) {
      clearTimeout(timer)
    }

    timer = setTimeout(function() {
      callback()
    }, time)
  }
}

const throttle = (callback, time) => {
  let timer

  return function() {
    if (!timer) {
      timer = setTimeout(() => {
        callback.call(this)
        timer = null
      }, time)
    }
  }
}

const clickEvent = debounceFn(function() {
  alert('adasd')
}, 1000)

const mouseMoveFn = throttle(function() {
  this.innerHTML = i++
}, 5000)

// clickEvent
btn.addEventListener('click', clickEvent)

box.addEventListener('mousemove', mouseMoveFn)
// const a = { name: 'ad' }
// ;[1, 2, 44].forEach(function(item) {
//   console.log(item, this.name)
// }, a)
// mouseMoveFn()
// setTimeout(function() {
//   console.log('asdsad', this)
// })