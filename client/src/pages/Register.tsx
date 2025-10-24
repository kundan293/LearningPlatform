import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { GraduationCap, BookOpen } from 'lucide-react';
import { useWeb3 } from '@/contexts/Web3Context';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import { apiRequest, queryClient } from '@/lib/queryClient';

export default function Register() {
  const { account } = useWeb3();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    username: '',
    bio: '',
    profileImage: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!account) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet first",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await apiRequest('POST', '/api/users', {
        walletAddress: account,
        username: formData.username,
        role: selectedRole,
        bio: formData.bio,
        profileImage: formData.profileImage || null,
      });

      queryClient.invalidateQueries({ queryKey: ['/api/users'] });
      
      toast({
        title: "Registration Successful",
        description: `Welcome, ${formData.username}!`,
      });
      
      setLocation('/dashboard');
    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error.message || 'Failed to register',
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!account) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="max-w-md w-full mx-6">
          <CardHeader>
            <CardTitle className="font-display text-2xl">Connect Wallet Required</CardTitle>
            <CardDescription>Please connect your MetaMask wallet to register</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (!selectedRole) {
    return (
      <div className="min-h-screen py-20 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="font-display font-bold text-5xl mb-4">Choose Your Role</h1>
            <p className="text-lg text-muted-foreground">
              Select how you'd like to participate in the platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover-elevate active-elevate-2 cursor-pointer border-2 transition-all" onClick={() => setSelectedRole('student')} data-testid="card-role-student">
              <CardHeader className="text-center pb-8">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="font-display text-3xl mb-2">Student</CardTitle>
                <CardDescription className="text-base">
                  Enroll in courses, earn NFT certificates, and collect token rewards
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span>Access unlimited courses</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span>Earn NFT certificates upon completion</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span>Receive token rewards for achievements</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate active-elevate-2 cursor-pointer border-2 transition-all" onClick={() => setSelectedRole('teacher')} data-testid="card-role-teacher">
              <CardHeader className="text-center pb-8">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="font-display text-3xl mb-2">Teacher</CardTitle>
                <CardDescription className="text-base">
                  Create and publish courses, earn from enrollments, build your reputation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span>Upload and monetize your courses</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span>Earn ETH from course enrollments</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span>Build verifiable teaching credentials</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 bg-background">
      <div className="max-w-2xl mx-auto px-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-3xl">Complete Your Profile</CardTitle>
            <CardDescription>
              Set up your {selectedRole} profile to get started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username">Username *</Label>
                <Input
                  id="username"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  required
                  data-testid="input-username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us about yourself..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={4}
                  data-testid="input-bio"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="profileImage">Profile Image URL</Label>
                <Input
                  id="profileImage"
                  placeholder="https://example.com/image.jpg"
                  value={formData.profileImage}
                  onChange={(e) => setFormData({ ...formData, profileImage: e.target.value })}
                  data-testid="input-profile-image"
                />
              </div>

              <div className="rounded-lg bg-muted p-4 space-y-1">
                <div className="text-sm font-medium">Wallet Address</div>
                <div className="text-sm text-muted-foreground font-mono">{account}</div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedRole(null)}
                  className="flex-1"
                  data-testid="button-back"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1"
                  data-testid="button-complete-registration"
                >
                  {isSubmitting ? 'Registering...' : 'Complete Registration'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
