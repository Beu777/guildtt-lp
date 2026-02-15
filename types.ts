
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  description: string;
}

export interface Feedback {
  id: number;
  name: string;
  comment: string;
  rating: number;
  date: string;
}

export interface Benefit {
  id: number;
  title: string;
  icon: string;
}
