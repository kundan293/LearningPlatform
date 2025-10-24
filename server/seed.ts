import { storage } from "./storage";

export async function seedDatabase() {
  const teacher1 = await storage.createUser({
    walletAddress: '0x1234567890123456789012345678901234567890',
    username: 'BlockchainGuru',
    role: 'teacher',
    bio: 'Expert blockchain developer with 10+ years of experience in Web3 technologies.',
    profileImage: 'https://ui-avatars.com/api/?name=Blockchain+Guru&size=200&background=6366f1&color=fff',
  });

  const teacher2 = await storage.createUser({
    walletAddress: '0xABCDEF1234567890ABCDEF1234567890ABCDEF12',
    username: 'CryptoTeacher',
    role: 'teacher',
    bio: 'Passionate educator focused on making blockchain accessible to everyone.',
    profileImage: 'https://ui-avatars.com/api/?name=Crypto+Teacher&size=200&background=8b5cf6&color=fff',
  });

  const student1 = await storage.createUser({
    walletAddress: '0x9876543210987654321098765432109876543210',
    username: 'EagerLearner',
    role: 'student',
    bio: 'Enthusiastic about learning blockchain and Web3 development.',
    profileImage: 'https://ui-avatars.com/api/?name=Eager+Learner&size=200&background=3b82f6&color=fff',
  });

  const course1 = await storage.createCourse(teacher1.id, {
    title: 'Introduction to Blockchain Development',
    description: 'Learn the fundamentals of blockchain technology, smart contracts, and decentralized applications. This comprehensive course covers Ethereum, Solidity, and Web3.js from the ground up.',
    price: '0.05',
    rewardTokens: 100,
    category: 'Blockchain',
    thumbnailUrl: 'https://ui-avatars.com/api/?name=Blockchain+Dev&size=400&background=6366f1&color=fff&bold=true',
    contentIpfsHash: 'QmXxxx1234567890',
  });

  const course2 = await storage.createCourse(teacher1.id, {
    title: 'Advanced Smart Contract Security',
    description: 'Deep dive into smart contract security best practices, common vulnerabilities, and how to write secure Solidity code. Includes real-world case studies and hands-on labs.',
    price: '0.08',
    rewardTokens: 150,
    category: 'Blockchain',
    thumbnailUrl: 'https://ui-avatars.com/api/?name=Smart+Contract+Security&size=400&background=8b5cf6&color=fff&bold=true',
    contentIpfsHash: 'QmYyy2345678901',
  });

  const course3 = await storage.createCourse(teacher2.id, {
    title: 'DeFi Fundamentals',
    description: 'Understand the core concepts of Decentralized Finance including liquidity pools, yield farming, and automated market makers. Build your first DeFi protocol.',
    price: '0.06',
    rewardTokens: 120,
    category: 'DeFi',
    thumbnailUrl: 'https://ui-avatars.com/api/?name=DeFi+Fundamentals&size=400&background=3b82f6&color=fff&bold=true',
    contentIpfsHash: 'QmZzz3456789012',
  });

  const course4 = await storage.createCourse(teacher2.id, {
    title: 'NFT Development Masterclass',
    description: 'Create, deploy, and market your own NFT collections. Learn ERC-721, ERC-1155 standards, IPFS storage, and NFT marketplace integration.',
    price: '0.07',
    rewardTokens: 130,
    category: 'NFT',
    thumbnailUrl: 'https://ui-avatars.com/api/?name=NFT+Development&size=400&background=ec4899&color=fff&bold=true',
    contentIpfsHash: 'QmAAA4567890123',
  });

  const course5 = await storage.createCourse(teacher1.id, {
    title: 'Web3 Frontend Development',
    description: 'Build modern decentralized applications using React, Ethers.js, and IPFS. Connect wallets, interact with smart contracts, and create beautiful Web3 UIs.',
    price: '0.055',
    rewardTokens: 110,
    category: 'Web3',
    thumbnailUrl: 'https://ui-avatars.com/api/?name=Web3+Frontend&size=400&background=10b981&color=fff&bold=true',
    contentIpfsHash: 'QmBBB5678901234',
  });

  const course6 = await storage.createCourse(teacher2.id, {
    title: 'DAO Governance and Development',
    description: 'Learn how to create and manage Decentralized Autonomous Organizations. Cover governance tokens, voting mechanisms, and treasury management.',
    price: '0.065',
    rewardTokens: 140,
    category: 'DAO',
    thumbnailUrl: 'https://ui-avatars.com/api/?name=DAO+Development&size=400&background=f59e0b&color=fff&bold=true',
    contentIpfsHash: 'QmCCC6789012345',
  });

  const enrollment1 = await storage.createEnrollment({
    studentId: student1.id,
    courseId: course1.id,
  });

  await storage.updateEnrollment(enrollment1.id, {
    progress: 45,
  });

  const enrollment2 = await storage.createEnrollment({
    studentId: student1.id,
    courseId: course3.id,
  });

  await storage.updateEnrollment(enrollment2.id, {
    progress: 100,
    completed: true,
    completedAt: new Date(),
  });

  const certificate1 = await storage.createCertificate({
    studentId: student1.id,
    courseId: course3.id,
    tokenId: '123456',
    transactionHash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
  });

  console.log('Database seeded successfully!');
  console.log(`Created ${2} teachers, ${1} students, ${6} courses, ${2} enrollments, and ${1} certificate`);
}
