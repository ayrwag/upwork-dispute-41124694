// types/coinpackage.ts
export interface CoinPackage {
    coinpackageid: number;
    name: string;
    coincount: number;
    price: number;
    discountedprice: number;
    description: string;
    isactive: boolean;
    createdat: string;
    updatedat: string;
};
