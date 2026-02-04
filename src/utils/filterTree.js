export function filterTree(tree, isActive) {
  return tree
    .map(node => {
      const filteredChildren = node.children ? filterTree(node.children, isActive) : [];
      return { ...node, children: filteredChildren };
    })
    .filter(node => node.isActive === isActive || (node.children && node.children.length > 0));
}
