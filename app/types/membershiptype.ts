export interface Feature {
  featureid: number;
  description: string;
}

export interface MembershipType {
  membershiptypeid: number;
  name: string;
  description: string;
  duration: string;
  imageurl: string;
  imagealttext: string;
  activefromutc: Date;
  activetoutc: Date;
  price: number;
  includedcoins: number;
  createdat: Date;
  updatedat: Date;
  features: Feature[];
}
