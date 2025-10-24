import { Button } from '@/components/ui/button';
import { ArrowRight, Upload } from 'lucide-react';
import { Link } from 'wouter';
import heroImage from '@assets/generated_images/Futuristic_blockchain_learning_hero_0c667bed.png';

interface HeroProps {
  stats?: {
    coursesCount: number;
    learnersCount: number;
    nftsIssued: number;
  };
}

export function Hero({ stats = { coursesCount: 0, learnersCount: 0, nftsIssued: 0 } }: HeroProps) {
  return (
    <div className="relative min-h-[600px] w-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/70 to-blue-600/70" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
          Learn, Earn, and Own Your Education
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
          The first decentralized e-learning platform powered by blockchain. Earn NFT certificates and token rewards for completing courses.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/courses">
            <Button
              size="lg"
              className="h-12 px-8 text-base font-semibold backdrop-blur-md bg-white/10 border border-white/20 hover:bg-white/20 text-white"
              data-testid="button-browse-courses"
            >
              Browse Courses
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/upload">
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base font-semibold backdrop-blur-md bg-white/5 border-white/30 hover:bg-white/10 text-white"
              data-testid="button-upload-course"
            >
              <Upload className="mr-2 h-5 w-5" />
              Upload Course
            </Button>
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-white/80" />
            <span className="font-medium">{stats.coursesCount} Courses Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-white/80" />
            <span className="font-medium">{stats.learnersCount} Active Learners</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-white/80" />
            <span className="font-medium">{stats.nftsIssued} NFTs Issued</span>
          </div>
        </div>
      </div>
    </div>
  );
}
