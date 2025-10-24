import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Menu, X } from 'lucide-react';
import { useWeb3 } from '@/contexts/Web3Context';
import { useState } from 'react';
import { WalletConnectModal } from './WalletConnectModal';
import { getNetworkName } from '@/lib/networks';
import { cn } from '@/lib/utils';

export function Header() {
  const [location] = useLocation();
  const { account, chainId, disconnectWallet } = useWeb3();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'My NFTs', path: '/certificates' },
  ];

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md -ml-2 cursor-pointer">
              <GraduationCap className="w-8 h-8 text-primary" />
              <span className="font-display font-bold text-xl">BlockLearn</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <Link key={item.path} href={item.path} data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}>
                <div
                  className={cn(
                    "px-4 py-2 rounded-md text-sm font-medium transition-colors hover-elevate active-elevate-2 cursor-pointer",
                    location === item.path ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                  )}
                >
                  {item.name}
                </div>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {account ? (
              <div className="flex items-center gap-2">
                <div className="flex flex-col items-end gap-1">
                  <div className="px-4 py-2 rounded-lg bg-card border text-sm font-medium font-mono">
                    {truncateAddress(account)}
                  </div>
                  {chainId && (
                    <Badge variant="secondary" className="text-xs">
                      {getNetworkName(chainId)}
                    </Badge>
                  )}
                </div>
                <Button
                  variant="outline"
                  onClick={disconnectWallet}
                  data-testid="button-disconnect-wallet"
                >
                  Disconnect
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => setShowWalletModal(true)}
                data-testid="button-connect-wallet"
              >
                Connect Wallet
              </Button>
            )}
          </div>

          <button
            className="md:hidden p-2 hover-elevate active-elevate-2 rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background animate-fade-in">
            <nav className="flex flex-col p-4 gap-2">
              {navigation.map((item) => (
                <Link key={item.path} href={item.path}>
                  <div
                    className={cn(
                      "px-4 py-3 rounded-md text-sm font-medium transition-colors hover-elevate active-elevate-2 cursor-pointer",
                      location === item.path ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </div>
                </Link>
              ))}
              <div className="pt-2 border-t mt-2">
                {account ? (
                  <div className="flex flex-col gap-2">
                    <div className="px-4 py-2 rounded-lg bg-card border space-y-1">
                      <div className="text-sm font-medium font-mono">{truncateAddress(account)}</div>
                      {chainId && (
                        <Badge variant="secondary" className="text-xs">
                          {getNetworkName(chainId)}
                        </Badge>
                      )}
                    </div>
                    <Button
                      variant="outline"
                      onClick={disconnectWallet}
                      className="w-full"
                      data-testid="button-disconnect-wallet-mobile"
                    >
                      Disconnect
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={() => {
                      setShowWalletModal(true);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full"
                    data-testid="button-connect-wallet-mobile"
                  >
                    Connect Wallet
                  </Button>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      <WalletConnectModal
        open={showWalletModal}
        onOpenChange={setShowWalletModal}
      />
    </>
  );
}
