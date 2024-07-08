export interface Discount {
    discountid: number;
    discountcode: string;
    description: string;
    offertype: string;
    isredeemable: boolean;
    percent: number;
    amount: number | null;
    validfrom: string | null;
    validto: string | null;
    createdAt: string;
    updatedAt: string;
};

export interface Offer {
    offerid: number;
    userid: number;
    discountid: number;
    isused: boolean;
    offertype: string;
    isfirst: boolean;
    validfrom: string | null;
    validto: string | null;
    createdAt: string;
    updatedAt: string;
    Discount: Discount;
}
