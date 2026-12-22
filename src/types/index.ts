export type Role = "STUDENT" | "INSTRUCTOR" | "ADMIN";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  isBlocked?: boolean;
  createdAt?: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  price: number;
  thumbnail?: string | null;
  category: string;
  level: string;
  status: string;
  instructorId: string;
  instructor?: {
    id: string;
    name: string;
    email: string;
  };
  lessons?: Lesson[];
  _count?: {
    lessons: number;
    enrollments: number;
    reviews: number;
  };
  createdAt?: string;
  updatedAt?: string;
};

export type Lesson = {
  id: string;
  courseId: string;
  title: string;
  videoUrl?: string | null;
  content?: string | null;
  position: number;
  createdAt?: string;
};

export type Enrollment = {
  id: string;
  studentId: string;
  courseId: string;
  paymentId?: string | null;
  status: string;
  enrolledAt: string;
  course?: Course;
  payment?: Payment;
  student?: {
    id: string;
    name: string;
    email: string;
  };
};

export type Payment = {
  id: string;
  studentId: string;
  courseId: string;
  amount: number;
  transactionId: string;
  paymentStatus: string;
  gateway: string;
  createdAt: string;
  course?: Course;
};

export type AuthUser = {
  id: string;
  email: string;
  role: Role;
};

export type ApiResponse<T = unknown> = {
  success: boolean;
  message?: string;
  data?: T;
  meta?: any;
};
