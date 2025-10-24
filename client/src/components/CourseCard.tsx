import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Users, Coins } from 'lucide-react';
import type { CourseWithInstructor } from '@shared/schema';
import { Link } from 'wouter';

interface CourseCardProps {
  course: CourseWithInstructor;
  isEnrolled?: boolean;
}

export function CourseCard({ course, isEnrolled = false }: CourseCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const thumbnailUrl = course.thumbnailUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(course.title)}&size=400&background=6366f1&color=fff&bold=true`;

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl" data-testid={`card-course-${course.id}`}>
      <CardHeader className="p-0 relative">
        <div className="aspect-video bg-muted relative overflow-hidden">
          <img
            src={thumbnailUrl}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-2">
            <Avatar className="w-8 h-8 border-2 border-white/50">
              <AvatarImage src={course.instructor.profileImage || undefined} />
              <AvatarFallback className="text-xs">{getInitials(course.instructor.username)}</AvatarFallback>
            </Avatar>
            <span className="text-white text-sm font-medium">{course.instructor.username}</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        <h3 className="font-semibold text-xl mb-2 line-clamp-2" data-testid={`text-course-title-${course.id}`}>
          {course.title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
          {course.description}
        </p>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">4.8</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{course.enrollmentCount}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <div className="text-2xl font-bold" data-testid={`text-price-${course.id}`}>
              {course.price} ETH
            </div>
            {course.rewardTokens > 0 && (
              <Badge variant="secondary" className="mt-1">
                <Coins className="w-3 h-3 mr-1" />
                +{course.rewardTokens} Tokens
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Link href={`/course/${course.id}`} className="w-full">
          <Button className="w-full" data-testid={`button-view-course-${course.id}`}>
            {isEnrolled ? 'Continue Learning' : 'View Course'}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
