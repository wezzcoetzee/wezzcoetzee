import type { Entry } from './journal';

export const WRITING: Entry[] = [
  {
    date: '2024-04',
    category: 'Writing',
    title: 'Solidity Tips and Trick',
    paragraphs: [
      'A set of practical Solidity notes, from pinning the compiler version to dealing with “Stack too deep” errors and calculating percentages.',
    ],
    links: [
      {
        label: 'Read on CoinsBench',
        url: 'https://coinsbench.com/solidity-tips-and-trick-5201d08ce49f',
      },
    ],
  },
  {
    date: '2024-01',
    category: 'Writing',
    title: 'ERC20 Exploit with WETH',
    paragraphs: [
      'A closer look at a subtle assumption about WETH and why it matters when you integrate a token into a smart contract.',
    ],
    projects: [
      {
        name: 'WETH Permit Exploit',
        repo: 'weth-permit-exploit',
        description: 'Companion code for the article.',
      },
    ],
    links: [
      {
        label: 'Read on CoinsBench',
        url: 'https://coinsbench.com/erc20-exploit-with-weth-1c4ea02a52d8',
      },
    ],
  },
  {
    date: '2024-01',
    category: 'Writing',
    title: 'The BETH Stack',
    paragraphs: [
      'I put Bun, Elysia, Turso and htmx together and walked through building a web app with them.',
    ],
    projects: [
      {
        name: 'The BETH Stack',
        repo: 'beth-stack',
        description: 'Companion code for the article.',
      },
    ],
    links: [
      {
        label: 'Read on Medium',
        url: 'https://medium.com/@wezzcoetzee/the-beth-stack-c5887a606ed3',
      },
    ],
  },
];
