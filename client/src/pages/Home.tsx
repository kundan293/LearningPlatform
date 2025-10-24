import { Hero } from '@/components/Hero';
import { CourseCard } from '@/components/CourseCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, Shield, Award, Coins, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import type { CourseWithInstructor } from '@shared/schema';

export default function Home() {
  const { data: courses = [] } = useQuery<CourseWithInstructor[]>({
    queryKey: ['/api/courses'],
  });

  const { data: stats } = useQuery({
    queryKey: ['/api/stats'],
  });

  const featuredCourses = courses.slice(0, 3);

  const features = [
    {
      icon: Shield,
      title: 'Blockchain Verified',
      description: 'All courses and certificates are stored on the blockchain, ensuring authenticity and permanence.',
    },
    {
      icon: Award,
      title: 'NFT Certificates',
      description: 'Earn unique NFT certificates upon course completion that you truly own forever.',
    },
    {
      icon: Coins,
      title: 'Token Rewards',
      description: 'Get rewarded with platform tokens for completing courses and achieving milestones.',
    },
    {
      icon: GraduationCap,
      title: 'Expert Instructors',
      description: 'Learn from verified educators and industry professionals in the Web3 space.',
    },
  ];

  return (
    <div className="min-h-screen">
      <Hero stats={stats} />
      
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-semibold text-4xl mb-4">Why BlockLearn?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The future of education is decentralized. Own your learning journey and credentials.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate active-elevate-2">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {featuredCourses.length > 0 && (
        <section className="py-20 bg-muted/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="font-display font-semibold text-4xl mb-2">Featured Courses</h2>
                <p className="text-muted-foreground text-lg">Start learning with our most popular courses</p>
              </div>
              <Link href="/courses">
                <Button variant="outline" data-testid="button-view-all-courses">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-gradient-to-br from-primary/10 to-blue-500/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display font-semibold text-4xl mb-4">Ready to Start Learning?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of learners earning verified credentials on the blockchain
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="h-12 px-8" data-testid="button-get-started">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/courses">
              <Button size="lg" variant="outline" className="h-12 px-8" data-testid="button-explore-courses">
                Explore Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
