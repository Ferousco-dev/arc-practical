# Project rules

Rules for anyone (human or agent) changing this app.

## Icons

- Use Hugeicons only: `@hugeicons/react` with `@hugeicons/core-free-icons`.
- Render every icon through the `Icon` component in `src/components/Icon.tsx`. Do not import another icon pack, and do not use emojis as icons.

## Text lines

- A short helper, hint, status, or error line is one sentence on one line. It must never wrap or break in the middle of a sentence.
- Put the `one-line` class on it (`white-space: nowrap`).
- If two sentences do not fit on one line, put each sentence in its own `<p>` so each stays whole. Do not shorten the wording to make it fit.
- Example: "Needs a little Arc Testnet USDC for gas." and "Use Get test USDC in the sidebar." are two lines, never one wrapped line.
- Longer explanatory paragraphs may wrap normally. Use `text-pretty` on them.

## Naming

- The app is called **My Savings**. Use that name in the page title, header, README, and AGENTS.md.
- The contract keeps the name `SavingJar`. Renaming it would change the compiled artifact and generated ABI file.

## Money

- USDC amounts use `@/onchain-money`. Chain and token facts come from `@/onchain-facts`.
- Show a single USDC balance. Never add the native gas balance to it.
