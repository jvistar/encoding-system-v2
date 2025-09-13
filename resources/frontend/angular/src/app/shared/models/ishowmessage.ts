import { Ivoter } from "./ivoter";

export interface Ishowmessage {
    title: string;
    body: string;
    yesBtn: string;
    noBtn?: string;
    hiddenNoBtn?: boolean;
    data?: Ivoter[];
}
