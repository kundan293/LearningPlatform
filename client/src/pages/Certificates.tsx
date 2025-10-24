import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Award, Download, Share2, ExternalLink, CheckCircle2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import type { CertificateWithDetails } from '@shared/schema';

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateWithDetails | null>(null);

  const { data: certificates = [], isLoading } = useQuery<CertificateWithDetails[]>({
    queryKey: ['/api/my-certificates'],
  });

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="font-display font-bold text-5xl mb-4">My NFT Certificates</h1>
          <p className="text-lg text-muted-foreground">
            Your blockchain-verified achievements and credentials
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted rounded-xl h-96" />
              </div>
            ))}
          </div>
        ) : certificates.length === 0 ? (
          <Card className="text-center py-20">
            <CardContent className="pt-6">
              <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">No Certificates Yet</h3>
              <p className="text-muted-foreground mb-6">
                Complete courses to earn your first NFT certificate
              </p>
              <Button onClick={() => window.location.href = '/courses'} data-testid="button-browse-courses">
                Browse Courses
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((certificate) => (
              <Card
                key={certificate.id}
                className="overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl"
                onClick={() => setSelectedCertificate(certificate)}
                data-testid={`card-certificate-${certificate.id}`}
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-blue-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <Award className="w-20 h-20 text-primary mx-auto mb-4" />
                      <h3 className="font-display font-bold text-2xl mb-2 line-clamp-2">
                        {certificate.course.title}
                      </h3>
                      <Badge variant="secondary" className="mt-2">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Issued</span>
                      <span className="font-medium">{formatDate(certificate.issuedAt)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Token ID</span>
                      <span className="font-mono text-xs">#{certificate.tokenId}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <Dialog open={!!selectedCertificate} onOpenChange={() => setSelectedCertificate(null)}>
          <DialogContent className="sm:max-w-2xl animate-scale-in">
            {selectedCertificate && (
              <>
                <DialogHeader>
                  <DialogTitle className="font-display text-3xl">Certificate Details</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-blue-500/20 rounded-xl relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center p-8">
                      <div className="text-center">
                        <Award className="w-24 h-24 text-primary mx-auto mb-6" />
                        <h2 className="font-display font-bold text-3xl mb-4">
                          Certificate of Completion
                        </h2>
                        <h3 className="font-display text-2xl mb-2">
                          {selectedCertificate.course.title}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          Awarded to {selectedCertificate.student.username}
                        </p>
                        <Badge variant="secondary" className="mb-4">
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          Blockchain Verified
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-muted">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Token ID</div>
                      <div className="font-mono text-sm">#{selectedCertificate.tokenId}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Issued Date</div>
                      <div className="text-sm">{formatDate(selectedCertificate.issuedAt)}</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-sm text-muted-foreground mb-1">Transaction Hash</div>
                      <div className="font-mono text-xs break-all">
                        {selectedCertificate.transactionHash || 'Pending...'}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1" data-testid="button-download-certificate">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                    <Button variant="outline" className="flex-1" data-testid="button-share-certificate">
                      <Share2 className="mr-2 h-4 w-4" />
                      Share
                    </Button>
                    {selectedCertificate.transactionHash && (
                      <Button variant="outline" className="flex-1" data-testid="button-view-blockchain">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View on Explorer
                      </Button>
                    )}
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
