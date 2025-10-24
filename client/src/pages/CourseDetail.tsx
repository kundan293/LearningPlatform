import { useState } from 'react';
import { useParams, Link, useLocation } from 'wouter';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Star, Users, Coins, Clock, Award, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useWeb3 } from '@/contexts/Web3Context';
import { apiRequest, queryClient } from '@/lib/queryClient';
import type { CourseWithInstructor, EnrollmentWithDetails } from '@shared/schema';

export default function CourseDetail() {
  const { id } = useParams();
  const { account } = useWeb3();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isEnrolling, setIsEnrolling] = useState(false);

  const { data: course, isLoading } = useQuery<CourseWithInstructor>({
    queryKey: ['/api/courses', id],
  });

  const { data: enrollment } = useQuery<EnrollmentWithDetails>({
    queryKey: ['/api/enrollments', id],
    enabled: !!account,
  });

  const handleEnroll = async () => {
    if (!account) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to enroll",
        variant: "destructive",
      });
      return;
    }

    setIsEnrolling(true);
    try {
      await apiRequest('POST', '/api/enrollments', {
        courseId: id,
      });

      queryClient.invalidateQueries({ queryKey: ['/api/enrollments'] });
      queryClient.invalidateQueries({ queryKey: ['/api/my-enrollments'] });
      
      toast({
        title: "Enrollment Successful",
        description: `You're now enrolled in ${course?.title}`,
      });
    } catch (error: any) {
      toast({
        title: "Enrollment Failed",
        description: error.message || 'Failed to enroll in course',
        variant: "destructive",
      });
    } finally {
      setIsEnrolling(false);
    }
  };

  const handleMarkComplete = async () => {
    try {
      await apiRequest('POST', '/api/enrollments/complete', {
        courseId: id,
      });

      queryClient.invalidateQueries({ queryKey: ['/api/enrollments'] });
      queryClient.invalidateQueries({ queryKey: ['/api/my-enrollments'] });
      queryClient.invalidateQueries({ queryKey: ['/api/my-certificates'] });
      
      toast({
        title: "Course Completed!",
        description: "Your NFT certificate has been issued",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || 'Failed to mark course as complete',
        variant: "destructive",
      });
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full mx-6">
          <CardHeader>
            <CardTitle>Course Not Found</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">The course you're looking for doesn't exist.</p>
            <Link href="/courses">
              <Button data-testid="button-back-to-courses">Back to Courses</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const thumbnailUrl = course.thumbnailUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(course.title)}&size=800&background=6366f1&color=fff&bold=true`;

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-96 w-full overflow-hidden">
        <img
          src={thumbnailUrl}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                  <div className="flex-1">
                    <h1 className="font-display font-bold text-4xl mb-4" data-testid="text-course-title">
                      {course.title}
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">4.8</span>
                        <span>(245 reviews)</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{course.enrollmentCount} students</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={course.instructor.profileImage || undefined} />
                    <AvatarFallback>{getInitials(course.instructor.username)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm text-muted-foreground">Instructor</p>
                    <p className="font-semibold">{course.instructor.username}</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div>
                  <h2 className="font-display font-semibold text-2xl mb-3">About This Course</h2>
                  <p className="text-muted-foreground leading-relaxed">{course.description}</p>
                </div>

                {enrollment && !enrollment.completed && (
                  <div>
                    <h2 className="font-display font-semibold text-2xl mb-3">Your Progress</h2>
                    <div className="flex items-center gap-4">
                      <Progress value={enrollment.progress} className="flex-1 h-3" />
                      <span className="text-sm font-medium">{enrollment.progress}%</span>
                    </div>
                  </div>
                )}

                {enrollment?.completed && (
                  <Alert className="bg-green-500/10 border-green-500/20">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-600">
                      Congratulations! You've completed this course. Check your NFT certificate in your profile.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardContent className="p-6 space-y-6">
                <div>
                  <div className="text-4xl font-bold mb-2" data-testid="text-course-price">
                    {course.price} ETH
                  </div>
                  {course.rewardTokens > 0 && (
                    <Badge variant="secondary">
                      <Coins className="w-3 h-3 mr-1" />
                      +{course.rewardTokens} Tokens Reward
                    </Badge>
                  )}
                </div>

                {!account ? (
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Connect your wallet to enroll in this course
                    </AlertDescription>
                  </Alert>
                ) : enrollment ? (
                  <div className="space-y-3">
                    <Button className="w-full" onClick={() => setLocation('/dashboard')} data-testid="button-continue-learning">
                      Continue Learning
                    </Button>
                    {!enrollment.completed && enrollment.progress === 100 && (
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={handleMarkComplete}
                        data-testid="button-mark-complete"
                      >
                        <Award className="mr-2 h-4 w-4" />
                        Mark as Complete & Claim NFT
                      </Button>
                    )}
                  </div>
                ) : (
                  <Button
                    className="w-full"
                    onClick={handleEnroll}
                    disabled={isEnrolling}
                    data-testid="button-enroll-course"
                  >
                    {isEnrolling ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Enrolling...
                      </>
                    ) : (
                      'Enroll Now'
                    )}
                  </Button>
                )}

                <div className="space-y-3 pt-6 border-t">
                  <h3 className="font-semibold">This course includes:</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>Self-paced learning</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      <span>NFT Certificate upon completion</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Coins className="w-4 h-4" />
                      <span>{course.rewardTokens} token rewards</span>
                    </div>
                  </div>
                </div>

                {course.category && (
                  <div className="pt-6 border-t">
                    <p className="text-sm text-muted-foreground mb-2">Category</p>
                    <Badge>{course.category}</Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
