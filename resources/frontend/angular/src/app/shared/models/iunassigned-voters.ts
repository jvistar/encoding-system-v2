export interface IunassignedVoters {
    id: number, 
    firstname: string, 
    lastname: string, 
    middle: string, 
    brgy: number,
    brgyName: string,
    assignedCategory: string;
    dob: Date,
    precint: string,
    categoryId?: number,
    topId?: number,
    coordinatorId?: number,
    leaderId?: number,
}
