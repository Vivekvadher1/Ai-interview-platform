export interface Interview {
  _id: string;
  role: string;
  experience: number;
  difficulty: string;
  technologies: string[];
  questionCount: number;
  createdAt: string;
}

export interface CreateInterviewPayload {
  role: string;
  experience: number;
  difficulty: string;
  technologies: string[];
  questionCount: number;
}

export interface PaginatedInterviews {
  totalInterviews: number;
  totalPages: number;
  currentPage: number;
  limit: number;
  interviews: Interview[];
}