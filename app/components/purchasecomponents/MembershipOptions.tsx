export interface Feature {
  ID: number;
  Description: string;
}

export interface MembershipOption {
  Notes: string;
  Cost: string;
  Features: string;
}

const features: Feature[] = [
  { ID: 1, Description: "1 card- daily collective with interpretation" },
  { ID: 2, Description: "Some tarot knowledge" },
  { ID: 3, Description: "Membership plans table" },
  { ID: 4, Description: "1 card daily personal with partial interpretation (79 words)" },
  { ID: 5, Description: "Collective analytics with interpretation" },
  { ID: 6, Description: "Option to purchase everything a la carte" },
  { ID: 7, Description: "1 week (month?) look back personal reporting" },
  { ID: 8, Description: "7 card collective read every year" },
  { ID: 9, Description: "Access to some standard tarot readings - not personal (generic for the day)" },
  { ID: 10, Description: "limited free quizzes 2 a day" },
  { ID: 11, Description: "3 card daily personal with 150 word interpretation" },
  { ID: 12, Description: "30 day personal reporting" },
  { ID: 13, Description: "Pick three reads a week" },
  { ID: 14, Description: "3 deck access" },
  { ID: 15, Description: "lower cost on paid quizzes" },
  { ID: 16, Description: "lower cost on paid slots" },
  { ID: 17, Description: "3 card free read every 111 days post-launch collective" },
  { ID: 18, Description: "6 deck access" },
  { ID: 19, Description: "Pick 1 reads a day - personal interpretations" },
  { ID: 20, Description: "spirit animal early access and animations" },
  { ID: 21, Description: "5 card daily personal with 255 word interpretation" },
  { ID: 22, Description: "Origination of the account personal reporting" },
  { ID: 23, Description: "unlimited reads a week -no interpretation - cloud coins to interpret" },
  { ID: 24, Description: "All deck access" },
  { ID: 25, Description: "early access and free quizzes" },
  { ID: 26, Description: "free slot pulls and lower cost" },
  { ID: 27, Description: "spirit animal, and elemental spirit guides" },
  { ID: 28, Description: "Cloud coins per month" }
];

const membershipOptions: { [key: string]: MembershipOption } = {
  "Zephyr Member": {
    Notes: "4 MONTHS",
    Cost: "5.95",
    Features: "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15"
  },
  "Celestial Member": {
    Notes: "1 YEAR",
    Cost: "12.95",
    Features: "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20"
  },
  "Ethereal Member": {
    Notes: "5 YEARS",
    Cost: "33.95",
    Features: "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27"
  },
  "Astral Member": {
    Notes: "5 YEARS",
    Cost: "75.95",
    Features: "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27"
  },
  "Infinite Skies Member": {
    Notes: "UNTIL THE END OF ATMOSPHERIC ARCANA",
    Cost: "99.99",
    Features: "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27"
  }
};

export { features, membershipOptions };
