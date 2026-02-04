
export interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
}

export interface StatItemProps {
  label: string;
  value: string;
  isSuccess?: boolean;
}

export interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  isLast?: boolean;
}

export interface CaseCardProps {
  title: string;
  category: string;
  result: string;
  image: string;
}

export interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  image: string;
}
