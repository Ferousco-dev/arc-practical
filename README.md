# My Savings

A USDC saving jar on Arc Testnet where only addresses on an approved list can deposit. Everyone can see each saver's balance, and savers can always withdraw their own funds. Whoever creates the jar from their wallet is its admin and manages the approved list.

Built with [Arc Studio](https://studio.arc.io)

## Tech stack

- React, Vite, TypeScript, Tailwind CSS
- wagmi, viem, ConnectKit
- Hugeicons for icons
- Solidity 0.8.28 with Foundry and OpenZeppelin
- Arc Testnet and USDC

## Development

Prerequisites: [Bun](https://bun.sh) and [Foundry](https://getfoundry.sh).

```bash
bun install
bun run dev
```

Other commands:

```bash
bun run contracts:build   # compile the contract
bun run check             # lint and typecheck
```

### Environment variables

- `VITE_JAR_ADDRESS` (optional): address of a jar to open by default. Without it, the app opens the jar from the `?jar=` link or the last jar used in the browser.

Arc Studio also provisions `RPC_PROXY_*` variables in its sandbox. They are optional and not read by this app.
