export function buildTree(data) {
const nodes = {}
const tree = []

data.forEach(item => {
    nodes[item.id] = { ...item, children: []}
});


data.forEach(item => {
    if (item.parentId === 0) {
        tree.push(nodes[item.id])
    }else {
        const parent = nodes[item.parentId]
        if (parent) {
        parent.children.push(nodes[item.id])
        }
    }
})

return tree
}