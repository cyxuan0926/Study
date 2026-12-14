class Promise {
  static PENDING = 'pending'
  static FULFILLED = 'fulfilled'
  static REJECTED = 'rejected'

  constructor(excutor) {
    this.status = PENDING // 状态 
    this.data = undefined // 值
    this.callbacks = [] // 回调队列

     const resolve = value => {
      if (this.status !== PENDING) return

      this.status = FULFILLED
      this.data = value
      if (this.callbacks.length) {
        setTimeout(() => {
          this.callbacks.forEach(({ onResolved } = {}) => {
            onResolved(value)
          })
        })
      }
    }

    const reject = reason => {
      if (this.status !== PENDING) return 

      this.status = REJECTED
      this.data = reason
      setTimeout(() => {
        if (this.callbacks.length) {
          this.callbacks.forEach(({ onRejected } = {}) => {
            onRejected(reason)
          })
        }
      })
    }

    try {
      excutor(resolve, reject)
    } catch (err) {
      reject(err)
    }
  }

  then(onResolved, onRejected) {
    return new Promise((resolve, reject) => {
      onResolved = typeof onResolved === 'function' ? onResolved : value => value
      onRejected = typeof onRejected === 'function' ? onRejected : reason => { throw reason }
      // 处理函数
      const handle = callbackFn => {
        try {
          const result = callbackFn(this.data)
          if (result instanceof Promise) {
            result.then(resolve, reject)
          } else {
            resolve(result)
          }
        } catch(err) {
          reject(err)
        }
      }

      if (this.status === PENDING) {
        this.callbacks.push({
          onResolved: () => {
            handle(onResolved)
          },
          onRejected: () =>  {
            handle(onRejected)
          }
        })
      } else if (this.status === FULFILLED) {
        setTimeout(() => {
          handle(onResolved)
        })
      } else {
        setTimeout(() => {
          handle(onRejected)
        })
      }
    })
  }

  catch(onRejected) {
    this.then(undefined, onRejected)
  }

  static all(promises) {
    return new Promise((resolve, reject) => {
      const results = new Array(promises.length)
      let count = 0

      promises.forEach((promise, index) => {
        promise.then(value => {
          results[index] = value
          count++

          if (count === promises.length) {
            resolve(results)
          }
        }, reason => {
          reject(reason)
        })
      })
    })
  }

  static race(promises) {
    return  new Promise((resolve, reject) => {
      promises.forEach(promise => {
        promise.then(resolve, reject)
      })
    })
  }

  static resolve(value) {
    return new Promise((resolve, reject) => {
      if (value instanceof Promise) {
        value.then(resolve, reject)
      } else {
        resolve(value)
      }
    })
  }

  static reject(reason) {
    return new Promise((_, reject) => {
      reject(reason)
    })
  }
}