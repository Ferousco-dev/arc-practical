import { useAccount, useReadContract } from 'wagmi'
import { erc20Abi, type Address } from 'viem'
import { CHAIN_ID, USDC_ADDRESS, jarAbi } from '@/lib/jar'

const POLL = { refetchInterval: 6000 }
export const PAGE_SIZE = 20

export function useJar(jar: Address, page: number) {
  const { address } = useAccount()

  const admin = useReadContract({ address: jar, abi: jarAbi, functionName: 'admin', chainId: CHAIN_ID, query: POLL })
  const totalSaved = useReadContract({ address: jar, abi: jarAbi, functionName: 'totalSaved', chainId: CHAIN_ID, query: POLL })
  const saverCount = useReadContract({ address: jar, abi: jarAbi, functionName: 'saverCount', chainId: CHAIN_ID, query: POLL })
  const savers = useReadContract({
    address: jar,
    abi: jarAbi,
    functionName: 'saversPage',
    args: [BigInt(page * PAGE_SIZE), BigInt(PAGE_SIZE)],
    chainId: CHAIN_ID,
    query: POLL,
  })
  const myBalance = useReadContract({
    address: jar,
    abi: jarAbi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    chainId: CHAIN_ID,
    query: { ...POLL, enabled: !!address },
  })
  const amApproved = useReadContract({
    address: jar,
    abi: jarAbi,
    functionName: 'isApproved',
    args: address ? [address] : undefined,
    chainId: CHAIN_ID,
    query: { ...POLL, enabled: !!address },
  })
  const walletUsdc = useReadContract({
    address: USDC_ADDRESS,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    chainId: CHAIN_ID,
    query: { ...POLL, enabled: !!address },
  })
  const allowance = useReadContract({
    address: USDC_ADDRESS,
    abi: erc20Abi,
    functionName: 'allowance',
    args: address ? [address, jar] : undefined,
    chainId: CHAIN_ID,
    query: { ...POLL, enabled: !!address },
  })

  const isAdmin = !!address && !!admin.data && admin.data.toLowerCase() === address.toLowerCase()

  return { address, admin, isAdmin, totalSaved, saverCount, savers, myBalance, amApproved, walletUsdc, allowance }
}
