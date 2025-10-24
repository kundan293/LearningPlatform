import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Upload, FileText, DollarSign, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import { apiRequest, queryClient } from '@/lib/queryClient';

const steps = [
  { id: 1, name: 'Course Details', icon: FileText },
  { id: 2, name: 'Content Upload', icon: Upload },
  { id: 3, name: 'Pricing', icon: DollarSign },
  { id: 4, name: 'Review', icon: Eye },
];

export default function CourseUpload() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    thumbnailUrl: '',
    contentIpfsHash: '',
    price: '',
    rewardTokens: '100',
  });

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await apiRequest('POST', '/api/courses', {
        ...formData,
        price: formData.price,
        rewardTokens: parseInt(formData.rewardTokens),
      });

      queryClient.invalidateQueries({ queryKey: ['/api/courses'] });
      
      toast({
        title: "Course Created Successfully",
        description: "Your course is now live on the platform!",
      });
      
      setLocation('/dashboard');
    } catch (error: any) {
      toast({
        title: "Failed to Create Course",
        description: error.message || 'An error occurred',
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const progressPercentage = (currentStep / steps.length) * 100;

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="font-display font-bold text-5xl mb-4">Upload Course</h1>
          <p className="text-lg text-muted-foreground">
            Share your knowledge and earn from your expertise
          </p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className={`flex flex-col items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
                      currentStep >= step.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-sm font-medium ${currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {step.name}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-2 mt-[-24px] ${currentStep > step.id ? 'bg-primary' : 'bg-muted'}`} />
                )}
              </div>
            ))}
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-display text-2xl">
              {steps[currentStep - 1].name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Course Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Introduction to Blockchain Development"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    data-testid="input-course-title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what students will learn in this course..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={6}
                    required
                    data-testid="input-course-description"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    placeholder="e.g., Blockchain, Web3, DeFi"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    data-testid="input-course-category"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="thumbnail">Thumbnail URL</Label>
                  <Input
                    id="thumbnail"
                    placeholder="https://example.com/thumbnail.jpg"
                    value={formData.thumbnailUrl}
                    onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                    data-testid="input-thumbnail-url"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="border-2 border-dashed rounded-lg p-12 text-center hover-elevate active-elevate-2 cursor-pointer">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Upload Course Content</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Drag and drop your course files or click to browse
                  </p>
                  <Button variant="outline" data-testid="button-upload-content">Select Files</Button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ipfsHash">IPFS Hash (Optional)</Label>
                  <Input
                    id="ipfsHash"
                    placeholder="QmXxxx..."
                    value={formData.contentIpfsHash}
                    onChange={(e) => setFormData({ ...formData, contentIpfsHash: e.target.value })}
                    data-testid="input-ipfs-hash"
                  />
                  <p className="text-xs text-muted-foreground">
                    If you've already uploaded to IPFS, enter the hash here
                  </p>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="price">Course Price (ETH) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.001"
                    placeholder="0.05"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    data-testid="input-course-price"
                  />
                  <p className="text-xs text-muted-foreground">
                    Set a competitive price for your course
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rewardTokens">Reward Tokens</Label>
                  <Input
                    id="rewardTokens"
                    type="number"
                    placeholder="100"
                    value={formData.rewardTokens}
                    onChange={(e) => setFormData({ ...formData, rewardTokens: e.target.value })}
                    data-testid="input-reward-tokens"
                  />
                  <p className="text-xs text-muted-foreground">
                    Tokens awarded to students upon completion
                  </p>
                </div>

                <Card className="bg-muted">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Pricing Summary</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Course Price</span>
                        <span className="font-medium">{formData.price || '0'} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Platform Fee (5%)</span>
                        <span className="font-medium">{(parseFloat(formData.price || '0') * 0.05).toFixed(4)} ETH</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="font-medium">You Earn Per Sale</span>
                        <span className="font-bold">{(parseFloat(formData.price || '0') * 0.95).toFixed(4)} ETH</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="rounded-lg border p-6">
                  <h3 className="font-semibold text-xl mb-4">{formData.title}</h3>
                  <p className="text-muted-foreground mb-4">{formData.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-sm text-muted-foreground">Category</span>
                      <p className="font-medium">{formData.category || 'Not specified'}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Price</span>
                      <p className="font-medium">{formData.price} ETH</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Reward Tokens</span>
                      <p className="font-medium">{formData.rewardTokens}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Content</span>
                      <p className="font-medium">{formData.contentIpfsHash ? 'Uploaded' : 'Not uploaded'}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-muted p-4">
                  <p className="text-sm text-muted-foreground">
                    By publishing this course, you agree to our terms of service and content guidelines.
                    Your course will be reviewed and made available to students upon approval.
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-3 mt-8">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1"
                  data-testid="button-back-step"
                >
                  Back
                </Button>
              )}
              {currentStep < steps.length ? (
                <Button
                  onClick={handleNext}
                  className="flex-1"
                  data-testid="button-next-step"
                >
                  Next
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex-1"
                  data-testid="button-publish-course"
                >
                  {isSubmitting ? 'Publishing...' : 'Publish Course'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
