import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertUserSchema,
  insertCourseSchema,
  insertEnrollmentSchema,
  insertCertificateSchema,
  insertTransactionSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/stats", async (_req, res) => {
    try {
      const courses = await storage.getAllCourses();
      const users = await storage.getAllUsers();
      const students = users.filter(u => u.role === 'student');
      
      const totalCertificates = users.reduce(async (total, user) => {
        const certs = await storage.getCertificatesByStudent(user.id);
        return (await total) + certs.length;
      }, Promise.resolve(0));

      res.json({
        coursesCount: courses.length,
        learnersCount: students.length,
        nftsIssued: await totalCertificates,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/users", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      
      const existingUser = await storage.getUserByWalletAddress(data.walletAddress);
      if (existingUser) {
        return res.status(400).json({ message: "User with this wallet address already exists" });
      }

      const user = await storage.createUser(data);
      res.status(201).json(user);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/users/wallet/:address", async (req, res) => {
    try {
      const user = await storage.getUserByWalletAddress(req.params.address);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/me", async (req, res) => {
    try {
      const walletAddress = req.headers['x-wallet-address'] as string;
      if (!walletAddress) {
        return res.status(401).json({ message: "Wallet address not provided" });
      }

      const user = await storage.getUserByWalletAddress(walletAddress);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json(user);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/courses", async (_req, res) => {
    try {
      const courses = await storage.getAllCourses();
      res.json(courses);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/courses/:id", async (req, res) => {
    try {
      const course = await storage.getCourseWithInstructor(req.params.id);
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.json(course);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/courses", async (req, res) => {
    try {
      const walletAddress = req.headers['x-wallet-address'] as string;
      if (!walletAddress) {
        return res.status(401).json({ message: "Wallet address not provided" });
      }

      const user = await storage.getUserByWalletAddress(walletAddress);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.role !== 'teacher') {
        return res.status(403).json({ message: "Only teachers can create courses" });
      }

      const data = insertCourseSchema.parse(req.body);
      const course = await storage.createCourse(user.id, data);
      res.status(201).json(course);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/my-enrollments", async (req, res) => {
    try {
      const walletAddress = req.headers['x-wallet-address'] as string;
      if (!walletAddress) {
        return res.json([]);
      }

      const user = await storage.getUserByWalletAddress(walletAddress);
      if (!user) {
        return res.json([]);
      }

      const enrollments = await storage.getEnrollmentsByStudent(user.id);
      res.json(enrollments);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/enrollments/:courseId", async (req, res) => {
    try {
      const walletAddress = req.headers['x-wallet-address'] as string;
      if (!walletAddress) {
        return res.status(401).json({ message: "Wallet address not provided" });
      }

      const user = await storage.getUserByWalletAddress(walletAddress);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const enrollment = await storage.getEnrollment(user.id, req.params.courseId);
      if (!enrollment) {
        return res.status(404).json({ message: "Enrollment not found" });
      }

      const course = await storage.getCourseWithInstructor(enrollment.courseId);
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }

      res.json({ ...enrollment, course });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/enrollments", async (req, res) => {
    try {
      const walletAddress = req.headers['x-wallet-address'] as string;
      if (!walletAddress) {
        return res.status(401).json({ message: "Wallet address not provided" });
      }

      const user = await storage.getUserByWalletAddress(walletAddress);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const { courseId } = req.body;
      
      const existingEnrollment = await storage.getEnrollment(user.id, courseId);
      if (existingEnrollment) {
        return res.status(400).json({ message: "Already enrolled in this course" });
      }

      const course = await storage.getCourse(courseId);
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }

      const enrollmentData = {
        studentId: user.id,
        courseId,
      };

      const enrollment = await storage.createEnrollment(enrollmentData);

      await storage.createTransaction({
        userId: user.id,
        type: 'enrollment',
        status: 'completed',
        transactionHash: `0x${Math.random().toString(16).slice(2)}`,
        amount: course.price,
        metadata: JSON.stringify({ courseId: course.id }),
      });

      res.status(201).json(enrollment);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/enrollments/complete", async (req, res) => {
    try {
      const walletAddress = req.headers['x-wallet-address'] as string;
      if (!walletAddress) {
        return res.status(401).json({ message: "Wallet address not provided" });
      }

      const user = await storage.getUserByWalletAddress(walletAddress);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const { courseId } = req.body;
      
      const enrollment = await storage.getEnrollment(user.id, courseId);
      if (!enrollment) {
        return res.status(404).json({ message: "Enrollment not found" });
      }

      if (enrollment.completed) {
        return res.status(400).json({ message: "Course already completed" });
      }

      const updatedEnrollment = await storage.updateEnrollment(enrollment.id, {
        progress: 100,
        completed: true,
        completedAt: new Date(),
      });

      const tokenId = Math.floor(Math.random() * 1000000).toString();
      const transactionHash = `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2)}`;

      const certificate = await storage.createCertificate({
        studentId: user.id,
        courseId,
        tokenId,
        transactionHash,
      });

      await storage.createTransaction({
        userId: user.id,
        type: 'certificate_mint',
        status: 'completed',
        transactionHash,
        amount: '0',
        metadata: JSON.stringify({ certificateId: certificate.id, courseId }),
      });

      const course = await storage.getCourse(courseId);
      if (course && course.rewardTokens > 0) {
        await storage.createTransaction({
          userId: user.id,
          type: 'reward',
          status: 'completed',
          transactionHash: `0x${Math.random().toString(16).slice(2)}`,
          amount: course.rewardTokens.toString(),
          metadata: JSON.stringify({ courseId }),
        });
      }

      res.json({ enrollment: updatedEnrollment, certificate });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/my-certificates", async (req, res) => {
    try {
      const walletAddress = req.headers['x-wallet-address'] as string;
      if (!walletAddress) {
        return res.json([]);
      }

      const user = await storage.getUserByWalletAddress(walletAddress);
      if (!user) {
        return res.json([]);
      }

      const certificates = await storage.getCertificatesByStudent(user.id);
      res.json(certificates);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/my-earnings", async (req, res) => {
    try {
      const walletAddress = req.headers['x-wallet-address'] as string;
      if (!walletAddress) {
        return res.json({ total: '0' });
      }

      const user = await storage.getUserByWalletAddress(walletAddress);
      if (!user || user.role !== 'teacher') {
        return res.json({ total: '0' });
      }

      const courses = await storage.getAllCourses();
      const teacherCourses = courses.filter(c => c.instructor.id === user.id);
      
      let total = 0;
      for (const course of teacherCourses) {
        const courseTotal = parseFloat(course.price) * course.enrollmentCount;
        total += courseTotal * 0.95;
      }

      res.json({ total: total.toFixed(4) });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
