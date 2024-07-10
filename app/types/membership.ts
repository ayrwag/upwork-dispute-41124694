import { MembershipType } from "./membershipType";

export interface Membership {
    membershipid: string;
    startdateutc: string;
    enddateutc: string;
    status: string;
    pricepaid: string;
    nextmembershipid: number | null;
    createdat: string;
    updatedat: string;
    MembershipType: MembershipType;
}
