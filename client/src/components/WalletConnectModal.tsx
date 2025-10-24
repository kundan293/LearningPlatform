import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useWeb3 } from '@/contexts/Web3Context';
import { AlertCircle, Loader2, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { SUPPORTED_NETWORKS, switchNetwork } from '@/lib/networks';

interface WalletConnectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function WalletConnectModal({ open, onOpenChange }: WalletConnectModalProps) {
  const { connectWallet, isConnecting, chainId } = useWeb3();
  const { toast } = useToast();
  const [error, setError] = useState<string | null>(null);
  const [selectedNetwork, setSelectedNetwork] = useState<string>('11155111');

  const handleConnect = async () => {
    setError(null);
    try {
      await connectWallet();
      
      const targetChainId = parseInt(selectedNetwork);
      if (chainId && chainId !== targetChainId) {
        try {
          await switchNetwork(targetChainId);
        } catch (switchError: any) {
          toast({
            title: "Network Switch Required",
            description: `Please switch to ${SUPPORTED_NETWORKS.find(n => n.chainId === targetChainId)?.displayName} in MetaMask`,
            variant: "destructive",
          });
        }
      }
      
      onOpenChange(false);
      toast({
        title: "Wallet Connected",
        description: "Successfully connected to MetaMask",
      });
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to connect wallet';
      setError(errorMessage);
      toast({
        title: "Connection Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md animate-scale-in" data-testid="modal-wallet-connect">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Connect Wallet</DialogTitle>
          <DialogDescription>
            Connect your MetaMask wallet to access the decentralized learning platform
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
              <svg viewBox="0 0 40 40" className="w-16 h-16">
                <path fill="#fff" d="M32.7 6.9l-11.4 8.5 2.1-5 9.3-3.5z"/>
                <path fill="#fff" d="M7.3 6.9l11.3 8.6-2-5.1-9.3-3.5zM28 27.4l-3 4.6 6.5 1.8 1.9-6.3-5.4-.1zM7.6 27.5l1.8 6.3 6.5-1.8-3-4.6-5.3.1z"/>
                <path fill="#fff" d="M15.5 17.8l-1.8 2.7 6.4.3-.2-6.9-4.4 3.9zM24.5 17.8l-4.5-4-.1 7 6.4-.3-1.8-2.7zM15.9 32l3.8-1.9-3.3-2.6-.5 4.5zM20.3 30.1l3.8 1.9-.5-4.5-3.3 2.6z"/>
              </svg>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="network">Select Network</Label>
            <Select value={selectedNetwork} onValueChange={setSelectedNetwork}>
              <SelectTrigger id="network" data-testid="select-network">
                <SelectValue placeholder="Choose a network" />
              </SelectTrigger>
              <SelectContent>
                {SUPPORTED_NETWORKS.map((network) => (
                  <SelectItem key={network.chainId} value={network.chainId.toString()}>
                    {network.displayName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Select the blockchain network you want to connect to
            </p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={handleConnect}
              disabled={isConnecting}
              className="w-full h-12 text-base font-semibold"
              data-testid="button-connect-metamask"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  Connect MetaMask
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Don't have MetaMask?{' '}
              <a
                href="https://metamask.io/download/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Install it here
              </a>
            </p>
          </div>

          <div className="pt-4 border-t space-y-2">
            <p className="text-sm font-medium">Supported Networks:</p>
            <div className="space-y-2">
              {SUPPORTED_NETWORKS.map((network) => (
                <div
                  key={network.chainId}
                  className="flex items-center justify-between px-3 py-2 rounded-md bg-muted text-xs"
                >
                  <span className="font-medium">{network.displayName}</span>
                  {chainId === network.chainId && (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
