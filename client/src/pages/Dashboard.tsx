import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Coins, Award, BookOpen, TrendingUp, Play } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import type { EnrollmentWithDetails, User } from '@shared/schema';

export default function Dashboard() {
  const { data: user } = useQuery<User>({
    queryKey: ['/api/me'],
  });

  const { data: enrollments = [] } = useQuery<EnrollmentWithDetails[]>({
    queryKey: ['/api/my-enrollments'],
  });

  const { data: certificates = [] } = useQuery({
    queryKey: ['/api/my-certificates'],
  });

  const { data: earnings } = useQuery({
    queryKey: ['/api/my-earnings'],
  });

  const stats = [
    {
      title: user?.role === 'teacher' ? 'Total Earned' : 'Courses Enrolled',
      value: user?.role === 'teacher' ? `${earnings?.total || '0'} ETH` : enrollments.length,
      icon: user?.role === 'teacher' ? Coins : BookOpen,
      trend: '+12%',
    },
    {
      title: 'NFTs Earned',
      value: certificates.length,
      icon: Award,
      trend: `+${certificates.length}`,
    },
    {
      title: 'Reward Tokens',
      value: '250',
      icon: Coins,
      trend: '+50',
    },
    {
      title: 'Completion Rate',
      value: '85%',
      icon: TrendingUp,
      trend: '+5%',
    },
  ];

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="font-display font-bold text-5xl mb-2">Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Welcome back, {user?.username || 'Learner'}!
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-1">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid={`stat-${stat.title.toLowerCase().replace(' ', '-')}`}>
                  {stat.value}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-green-600">{stat.trend}</span> from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {user?.role === 'teacher' && (
          <div className="mb-8">
            <Link href="/upload">
              <Button size="lg" data-testid="button-upload-new-course">
                <BookOpen className="mr-2 h-5 w-5" />
                Upload New Course
              </Button>
            </Link>
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="font-display text-2xl">
              {user?.role === 'teacher' ? 'My Courses' : 'My Learning'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {enrollments.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No courses yet</p>
                <Link href="/courses">
                  <Button data-testid="button-browse-courses-empty">Browse Courses</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {enrollments.map((enrollment) => (
                  <div
                    key={enrollment.id}
                    className="flex items-center gap-4 p-4 rounded-lg border hover-elevate active-elevate-2"
                    data-testid={`enrollment-${enrollment.id}`}
                  >
                    <div className="w-20 h-20 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                      <img
                        src={enrollment.course.thumbnailUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(enrollment.course.title)}&size=80&background=6366f1&color=fff`}
                        alt={enrollment.course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg mb-1 truncate">
                        {enrollment.course.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        by {enrollment.course.instructor.username}
                      </p>
                      <div className="flex items-center gap-2">
                        <Progress value={enrollment.progress} className="flex-1 h-2" />
                        <span className="text-sm font-medium">{enrollment.progress}%</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {enrollment.completed && (
                        <Badge variant="secondary">
                          <Award className="w-3 h-3 mr-1" />
                          Completed
                        </Badge>
                      )}
                      <Link href={`/course/${enrollment.courseId}`}>
                        <Button variant="outline" data-testid={`button-continue-${enrollment.id}`}>
                          <Play className="w-4 h-4 mr-2" />
                          Continue
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
