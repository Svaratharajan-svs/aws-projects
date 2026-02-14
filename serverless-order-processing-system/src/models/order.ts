import { Status } from "aws-sdk/clients/directconnect";

export interface Order {
    orderId: string;
    userId: string;
    amount: number;
    status: Status
}