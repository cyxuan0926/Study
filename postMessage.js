/**
 * https://developer.mozilla.org/zh-CN/docs/Web/API/Window/postMessage
 * window.postMessage 方法可以安全地实现跨域通信 通常 对于两个不同页面的脚本 只有当执行它们的页面位于具有相同的协议(通常https) 端口号以及主机
 * 这两个脚本才能相互通信。window.postMessage()方法提供了一种受控机制来规避此限制/
 * 从广义上讲 一个窗口可以获得对另一个窗口的引用 然后在窗口上调用targetWindow.postMessage()方法分发一个 MessageEvent 消息 接收消息的窗口可以
 * 根据需要自由处理此事件 传递给window.postMessage的参数(比如 message) 将通过消息事件对象暴露给接收消息的窗口
 * otherWindow.postMessage(message, targetOrigin)
 * otherWindow：其他窗口的一个引用 比如iframe的contentWindow属性、执行window.open返回的窗口对象、或者是命名过或数值索引的window.frames
 * message: 将要发送到其他window的数据
 * targetOrigin: 通过窗口的origin属性来指定哪些窗口能接收到消息事件，其值可以是字符串'*'(表示无限制)或者一个URL/在发送消息的时候 如果目标窗口的协议、
 * 主机地址或端口这三者的任意一项不匹配targetOrigin提供的值 那么消息就不会被发送/如果你明确的知道消息应该发送到哪个窗口 那么请始终提供一个有确切值的
 * targetOrigin 而不是 * 
 * message事件：返回值的属性
 *    data: 从其他window中传递过来的对象
 *    origin: 
 *    source: 
 * window.parent/window.top/window.self https://blog.csdn.net/m0_63183645/article/details/124515808
 * 在应用有frameset或者iframe的页面时 parent是父窗口 top是最顶级窗口 self是当前窗口 opener是用open方法打开当前窗口的那个窗口
 */