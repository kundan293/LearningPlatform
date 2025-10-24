import {
  type User,
  type InsertUser,
  type Course,
  type InsertCourse,
  type Enrollment,
  type InsertEnrollment,
  type Certificate,
  type InsertCertificate,
  type Transaction,
  type InsertTransaction,
  type CourseWithInstructor,
  type EnrollmentWithDetails,
  type CertificateWithDetails,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByWalletAddress(walletAddress: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;

  getCourse(id: string): Promise<Course | undefined>;
  getCourseWithInstructor(id: string): Promise<CourseWithInstructor | undefined>;
  getAllCourses(): Promise<CourseWithInstructor[]>;
  createCourse(instructorId: string, course: InsertCourse): Promise<Course>;
  updateCourse(id: string, course: Partial<Course>): Promise<Course | undefined>;

  getEnrollment(studentId: string, courseId: string): Promise<Enrollment | undefined>;
  getEnrollmentsByStudent(studentId: string): Promise<EnrollmentWithDetails[]>;
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  updateEnrollment(id: string, enrollment: Partial<Enrollment>): Promise<Enrollment | undefined>;

  getCertificatesByStudent(studentId: string): Promise<CertificateWithDetails[]>;
  createCertificate(certificate: InsertCertificate): Promise<Certificate>;

  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransactionsByUser(userId: string): Promise<Transaction[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private courses: Map<string, Course>;
  private enrollments: Map<string, Enrollment>;
  private certificates: Map<string, Certificate>;
  private transactions: Map<string, Transaction>;

  constructor() {
    this.users = new Map();
    this.courses = new Map();
    this.enrollments = new Map();
    this.certificates = new Map();
    this.transactions = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByWalletAddress(walletAddress: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.walletAddress.toLowerCase() === walletAddress.toLowerCase()
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async getCourse(id: string): Promise<Course | undefined> {
    return this.courses.get(id);
  }

  async getCourseWithInstructor(id: string): Promise<CourseWithInstructor | undefined> {
    const course = this.courses.get(id);
    if (!course) return undefined;

    const instructor = await this.getUser(course.instructorId);
    if (!instructor) return undefined;

    return { ...course, instructor };
  }

  async getAllCourses(): Promise<CourseWithInstructor[]> {
    const courses = Array.from(this.courses.values());
    const coursesWithInstructors: CourseWithInstructor[] = [];

    for (const course of courses) {
      const instructor = await this.getUser(course.instructorId);
      if (instructor) {
        coursesWithInstructors.push({ ...course, instructor });
      }
    }

    return coursesWithInstructors;
  }

  async createCourse(instructorId: string, insertCourse: InsertCourse): Promise<Course> {
    const id = randomUUID();
    const course: Course = {
      ...insertCourse,
      id,
      instructorId,
      enrollmentCount: 0,
      createdAt: new Date(),
    };
    this.courses.set(id, course);
    return course;
  }

  async updateCourse(id: string, updates: Partial<Course>): Promise<Course | undefined> {
    const course = this.courses.get(id);
    if (!course) return undefined;

    const updated = { ...course, ...updates };
    this.courses.set(id, updated);
    return updated;
  }

  async getEnrollment(studentId: string, courseId: string): Promise<Enrollment | undefined> {
    return Array.from(this.enrollments.values()).find(
      (e) => e.studentId === studentId && e.courseId === courseId
    );
  }

  async getEnrollmentsByStudent(studentId: string): Promise<EnrollmentWithDetails[]> {
    const enrollments = Array.from(this.enrollments.values()).filter(
      (e) => e.studentId === studentId
    );

    const enrollmentsWithDetails: EnrollmentWithDetails[] = [];
    for (const enrollment of enrollments) {
      const course = await this.getCourseWithInstructor(enrollment.courseId);
      if (course) {
        enrollmentsWithDetails.push({ ...enrollment, course });
      }
    }

    return enrollmentsWithDetails;
  }

  async createEnrollment(insertEnrollment: InsertEnrollment): Promise<Enrollment> {
    const id = randomUUID();
    const enrollment: Enrollment = {
      ...insertEnrollment,
      id,
      progress: 0,
      completed: false,
      enrolledAt: new Date(),
      completedAt: null,
    };
    this.enrollments.set(id, enrollment);

    const course = await this.getCourse(insertEnrollment.courseId);
    if (course) {
      await this.updateCourse(course.id, {
        enrollmentCount: course.enrollmentCount + 1,
      });
    }

    return enrollment;
  }

  async updateEnrollment(id: string, updates: Partial<Enrollment>): Promise<Enrollment | undefined> {
    const enrollment = this.enrollments.get(id);
    if (!enrollment) return undefined;

    const updated = { ...enrollment, ...updates };
    this.enrollments.set(id, updated);
    return updated;
  }

  async getCertificatesByStudent(studentId: string): Promise<CertificateWithDetails[]> {
    const certificates = Array.from(this.certificates.values()).filter(
      (c) => c.studentId === studentId
    );

    const certificatesWithDetails: CertificateWithDetails[] = [];
    for (const certificate of certificates) {
      const course = await this.getCourse(certificate.courseId);
      const student = await this.getUser(certificate.studentId);
      if (course && student) {
        certificatesWithDetails.push({ ...certificate, course, student });
      }
    }

    return certificatesWithDetails;
  }

  async createCertificate(insertCertificate: InsertCertificate): Promise<Certificate> {
    const id = randomUUID();
    const certificate: Certificate = {
      ...insertCertificate,
      id,
      issuedAt: new Date(),
    };
    this.certificates.set(id, certificate);
    return certificate;
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = {
      ...insertTransaction,
      id,
      createdAt: new Date(),
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async getTransactionsByUser(userId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values()).filter(
      (t) => t.userId === userId
    );
  }
}

export const storage = new MemStorage();
