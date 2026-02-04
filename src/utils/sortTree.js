const parseBalance = balance =>
  parseFloat(balance.replace(/[$,]/g, ''));

export function sortTree(tree, field, order) {
  return [...tree]
    .map(node => ({
      ...node,
      children: sortTree(node.children || [], field, order),
    }))
    .sort((a, b) => {
      let aVal = field === 'balance'
        ? parseBalance(a.balance)
        : a.email.toLowerCase();

      let bVal = field === 'balance'
        ? parseBalance(b.balance)
        : b.email.toLowerCase();

      return order === 'asc'
        ? aVal > bVal ? 1 : -1
        : aVal < bVal ? 1 : -1;
    });
}
