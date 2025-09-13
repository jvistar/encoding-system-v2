export function extractIds(data: any): { idkey: number, firstname?: string, lastname?: string, middle?: string }[] {
  let result: { idkey: number, firstname?: string, lastname?: string, middle?: string }[] = [];

  function traverse(node: any) {
    if (!node || typeof node !== 'object') return;

    if (node.id !== undefined) {
      result.push({ 
        idkey: node.id, 
        firstname: node.firstname, 
        lastname: node.lastname, 
        middle: node.middle 
      });
    }

    if (Array.isArray(node.children)) {
      node.children.forEach((child: any) => traverse(child));
    }
  }

  traverse(data);
  return result;
}