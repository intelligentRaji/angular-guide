export interface CardType {
  title: string;
  description?: string;
  additionalInfo?: AdditionalInfoType;
}

export interface AdditionalInfoType {
  createdAt: string;
  updatedAt: string;
  author: string;
}
