export interface Network {
  chainId: number;
  name: string;
  displayName: string;
  hexChainId: string;
}

export const SUPPORTED_NETWORKS: Network[] = [
  {
    chainId: 1,
    name: 'ethereum',
    displayName: 'Ethereum Mainnet',
    hexChainId: '0x1',
  },
  {
    chainId: 137,
    name: 'polygon',
    displayName: 'Polygon',
    hexChainId: '0x89',
  },
  {
    chainId: 11155111,
    name: 'sepolia',
    displayName: 'Sepolia Testnet',
    hexChainId: '0xaa36a7',
  },
];

export function getNetworkName(chainId: number | null): string {
  if (!chainId) return 'Unknown Network';
  const network = SUPPORTED_NETWORKS.find(n => n.chainId === chainId);
  return network?.displayName || `Chain ${chainId}`;
}

export async function switchNetwork(chainId: number): Promise<void> {
  if (!window.ethereum) {
    throw new Error('MetaMask not installed');
  }

  const network = SUPPORTED_NETWORKS.find(n => n.chainId === chainId);
  if (!network) {
    throw new Error('Unsupported network');
  }

  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: network.hexChainId }],
    });
  } catch (error: any) {
    if (error.code === 4902) {
      throw new Error('Please add this network to MetaMask first');
    }
    throw error;
  }
}
