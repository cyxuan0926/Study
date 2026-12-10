// function findAllParents(tree, targetId, parents = []) {
//   // 遍历树形结构数组
//   for (let node of tree) {
//     // 如果找到目标元素
//     if (node.id === targetId) {
//       // 将目标元素的父元素添加到结果数组中
//       if (node.parentId) {
//         parents.push(node.parentId);
//       }
//       // 如果目标元素有父元素，继续向上查找
//       if (node.parentId) {
//         // 递归查找父元素的父元素
//         findAllParents(tree, node.parentId, parents);
//       }
//       // 返回找到的所有父元素ID
//       return parents;
//     }
//     // 如果当前元素有子元素，继续递归查找
//     if (node.children) {
//       const foundParents = findAllParents(node.children, targetId, parents);
//       if (foundParents.length) {
//         return foundParents;
//       }
//     }
//   }
//   // 如果未找到目标元素，返回空数组
//   return [];
// }
 
// function findItemRecursive(tree, itemId, path = []) {
//   for (const item of tree) {
//     if (item.id === itemId) {
//       // 找到目标项
//       return [...path, item];
//     }
    
//     if (item.children && item.children.length > 0) {
//       const result = findItemRecursive(item.children, itemId, [...path, item]);
//       if (result) {
//         // 子树中找到目标项
//         return result;
//       }
//     }
//   }
  
//   // 未找到目标项
//   return null;
// }

// // 示例树形结构数组
// const treeData = [
//   { id: 1, parentId: null, children: [{ id: 2, parentId: 1, children: [{ id: 4, parentId: 2 }] }] },
//   { id: 3, parentId: null }
// ];
 
// // 使用示例
// const targetId = 4; // 假设我们要找的目标元素ID是4
// const parents = findAllParents(treeData, targetId);
// console.log(parents); // 输出: [2, 1]
// const tree = [
//   {
//     id: 1,
//     name: 'Item 1',
//     children: [
//       {
//         id: 2,
//         name: 'Item 2',
//         children: [
//           {
//             id: 3,
//             name: 'Item 3',
//             children: []
//           },
//           {
//             id: 4,
//             name: 'Item 4',
//             children: []
//           }
//         ]
//       },
//       {
//         id: 5,
//         name: 'Item 5',
//         children: []
//       }
//     ]
//   }
// ];

// const itemId = 3;
// const result = findItemRecursive(tree, itemId);
// console.log(result); // 输出 [ { id: 1, name: 'Item 1', ... }, { id: 2, name: 'Item 2', ... }, { id: 3, name: 'Item 3', ... } ]
function findAllParentIds(targetId, tree) {
  let parentIds = [];
 
  function findParents(node) {
    if (node.children && node.children.length) {
      node.children.forEach(child => {
        if (child.id === targetId) {
          parentIds.push(node.id);
        } else {
          findParents(child);
        }
      });
    }
  }
 
  findParents(tree);
  return parentIds;
}
 
// 示例树形结构数组
const tree = {
  id: 1,
  children: [
    {
      id: 2,
      children: [
        { id: 4, children: [] },
        { id: 5, children: [] }
      ]
    },
    {
      id: 3,
      children: [
        { id: 6, children: [] },
        { id: 7, children: [] }
      ]
    }
  ]
};
 
// 使用示例
const targetId = 5; // 假设我们要找的目标元素的ID是5
const parentIds = findAllParentIds(targetId, tree);
console.log(parentIds); // 输出应该是 [1, 2]

var arrData = [{
  "label": "中国",
  "parentId": null,
  "id": "0",
  "children": [{
          "label": "河北",
          "parentId": "0",
          "id": "1",
          "children": [{
                  "label": "石家庄",
                  "parentId": "1",
                  "id": "1.1",
                  "children": null
              },
              {
                  "label": "保定",
                  "parentId": "1",
                  "id": "1.2",
                  "children": null
              },
              {
                  "label": "邯郸",
                  "parentId": "1",
                  "id": "1.3",
                  "children": [{
                          "label": "邯山区",
                          "parentId": "1.3",
                          "id": "1.3.1",
                          "children": [{
                              "label": "丛西街道",
                              "parentId": "1.3.1",
                              "id": "1.3.1.1",
                              "children": null
                          }]
                      },
                      {
                          "label": "涉县",
                          "parentId": "1.3",
                          "id": "1.3.2",
                          "children": null
                      },
                      {
                          "label": "丛台区",
                          "parentId": "1.3",
                          "id": "1.3.3",
                          "children": null
                      }
                  ]
              }
          ]
      },
      {
          "label": "山东",
          "parentId": "0",
          "id": "2",
          "children": [{
              "label": "济南",
              "parentId": "2",
              "id": "2.1",
              "children": null
          }]
      },
      {
          "label": "北京",
          "parentId": "0",
          "id": "3",
          "children": null
      }

  ]
},];
function findParents(treeData,id){
  let allparents = []
  if(treeData.length==0){
    return 
  }

  let findele = (data,id) => {
    if(!id) return
    data.forEach((item,index) => {
      if(item.id == id){
        allparents.unshift(item.id)
        findele(treeData,item.parentId)

      }else{
        if(!!item.children){
            findele(item.children,id)
        }
        
      }
    })
  }

  findele(treeData,id)
  return allparents

}
console.log('result',findParents(arrData,"1.3.1.1"))