export interface TreeNode {
/*     name: string; // The name of the node
    cat: 'Top Coordinator' | 'Coordinator' | 'Leader' | 'Member'; // The category/role
    children?: TreeNodeModel[]; // Recursive structure for children nodes */

        id?: number;
        name: string;
        name2?: string;
        lastname?: string;
        firstname?: string;
        brgyId?: number;
        barangay?: string;
        catId?: number;
        cat: string;
        children?: TreeNode[];
}
