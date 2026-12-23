import type { Entry } from './journal';

export const PROJECTS: Entry[] = [
  {
    date: '2026-12',
    category: 'Projects',
    title: 'Pinch',
    summary: 'Pin screenshots, text and colours above any Mac window.',
    paragraphs: [
      'Press ⌃ 1, drag a box around part of your screen and draw on it. Pin the result above every window, even when you switch Spaces. The clipboard works too, so you can keep a snippet of text or a colour swatch in sight.',
    ],
    projects: [
      {
        name: 'Pinch',
        repo: 'pinch',
      },
    ],
    links: [
      {
        label: 'v0.1.0',
        url: 'https://github.com/wezzcoetzee/pinch/releases/tag/v0.1.0',
      },
    ],
    image: {
      src: '/journal/pinch.webp',
      alt: 'Pinch showing a chart, a text note and a blue colour swatch pinned above a report',
      width: 1920,
      height: 1200,
    },
  },
  {
    date: '2026-12',
    category: 'Projects',
    title: 'Stats',
    summary: 'CPU and memory usage in two numbers.',
    paragraphs: [
      'Two numbers in the Mac menu bar tell me how hard the CPU is working and how much memory is in use. I built Stats in Swift with AppKit.',
    ],
    projects: [
      {
        name: 'Stats',
        repo: 'stats',
      },
    ],
    links: [
      {
        label: 'v0.1.0',
        url: 'https://github.com/wezzcoetzee/stats/releases/tag/v0.1.0',
      },
    ],
    image: {
      src: '/journal/stats.webp',
      alt: 'Stats showing CPU history, individual cores and the busiest processes',
      width: 1920,
      height: 1200,
    },
  },
  {
    date: '2026-11',
    category: 'Projects',
    title: 'Pomodoro',
    paragraphs: ['A focus timer for the Mac that turns completed sessions into streaks.'],
    projects: [
      {
        name: 'Pomodoro',
        repo: 'pomodoro',
      },
    ],
    links: [
      {
        label: 'v0.1.0',
        url: 'https://github.com/wezzcoetzee/pomodoro/releases/tag/v0.1.0',
      },
    ],
    image: {
      src: '/journal/pomodoro.webp',
      alt: 'Pomodoro showing a focus timer and six days of completed sessions',
      width: 1552,
      height: 960,
    },
  },
  {
    date: '2026-11',
    category: 'Projects',
    title: 'Hearsay',
    summary: 'Turn meetings into Obsidian notes, entirely on your Mac.',
    paragraphs: [
      'When a Slack huddle, Teams call or Google Meet starts, Hearsay asks before recording. WhisperKit transcribes both sides on the Mac and saves a Markdown note in Obsidian. For an in-person meeting, it can record from the laptop microphone alone.',
    ],
    projects: [
      {
        name: 'Hearsay',
        repo: 'hearsay',
      },
    ],
    links: [
      {
        label: 'v0.1.0',
        url: 'https://github.com/wezzcoetzee/hearsay/releases/tag/v0.1.0',
      },
    ],
    image: {
      src: '/journal/hearsay.webp',
      alt: 'A speaker-labelled meeting note in Obsidian',
      width: 1920,
      height: 1200,
    },
  },
  {
    date: '2026-11',
    category: 'Projects',
    title: 'Openings',
    summary: 'Practise the chess lines you keep getting wrong.',
    paragraphs: [
      'A chess opening looks simple until your opponent plays a different move. Openings lets you explore those branches on iPhone, iPad and Mac. You can practise against a scripted opponent and replay a line from its last fork.',
      'Miss a move and it comes straight back for review. Get it right and the next review moves further out.',
    ],
    projects: [
      {
        name: 'Openings',
        repo: 'gambit',
      },
    ],
    image: {
      src: '/journal/gambit.webp',
      alt: 'The chessboard and possible replies in Openings on iPad',
      width: 1920,
      height: 1440,
    },
  },
  {
    date: '2026-11',
    category: 'Projects',
    title: 'Hoarder',
    paragraphs: [
      'A Git worktree can take up gigabytes and still contain uncommitted work. Hoarder checks what’s in it and shows the exact cleanup command before you run it. It can also check other Macs and Linux machines on your tailnet. I can check old worktrees, Docker data and package caches from one menu.',
    ],
    projects: [
      {
        name: 'Hoarder',
        repo: 'hoarder',
      },
    ],
    links: [
      {
        label: 'v0.1.0',
        url: 'https://github.com/wezzcoetzee/hoarder/releases/tag/v0.1.0',
      },
    ],
    image: {
      src: '/journal/hoarder.webp',
      alt: 'Hoarder shows the cleanup command before it runs',
      width: 1920,
      height: 1200,
    },
  },
  {
    date: '2026-11',
    category: 'Projects',
    title: 'Metronome',
    paragraphs: ['A Mac metronome you can control from the keyboard while you practise.'],
    projects: [
      {
        name: 'Metronome',
        repo: 'metronome',
      },
    ],
    links: [
      {
        label: 'v0.1.0',
        url: 'https://github.com/wezzcoetzee/metronome/releases/tag/v0.1.0',
      },
    ],
    image: {
      src: '/journal/metronome.webp',
      alt: 'Metronome playing at 120 BPM in the numeric and grid layouts',
      width: 1232,
      height: 786,
    },
  },
  {
    date: '2026-11',
    category: 'Projects',
    title: 'Notchivity',
    paragraphs: [
      'I put usage across Claude, Codex and Grok accounts next to my open pull requests in the Mac’s notch. A glance tells me when a check fails or a review comes in.',
    ],
    projects: [
      {
        name: 'Notchivity',
        repo: 'notchivity',
      },
    ],
    links: [
      {
        label: 'v0.1.0',
        url: 'https://github.com/wezzcoetzee/notchivity/releases/tag/v0.1.0',
      },
    ],
    image: {
      src: '/journal/notchivity.webp',
      alt: 'Notchivity showing usage, spend and open pull requests',
      width: 1920,
      height: 1200,
    },
  },
  {
    date: '2026-11',
    category: 'Projects',
    title: 'Jarvis',
    paragraphs: [
      'A replacement for the Mac Dock with a box for notes and questions. Jarvis hands them to Claude Code in my Obsidian vault.',
    ],
    projects: [
      {
        name: 'Jarvis',
        repo: 'jarvis',
      },
    ],
    links: [
      {
        label: 'v0.1.0',
        url: 'https://github.com/wezzcoetzee/jarvis/releases/tag/v0.1.0',
      },
    ],
    image: {
      src: '/journal/jarvis.webp',
      alt: 'Jarvis showing matching notes as you type above the Mac Dock',
      width: 1920,
      height: 1200,
    },
  },
  {
    date: '2026-11',
    category: 'Projects',
    title: 'Tokengochi',
    paragraphs: [
      'A little menu bar pet that lives on Claude usage. The usage tracking later became part of Notchivity.',
    ],
    projects: [
      {
        name: 'Tokengochi',
        repo: 'tokengochi',
      },
    ],
    links: [
      {
        label: 'v0.1.1',
        url: 'https://github.com/wezzcoetzee/tokengochi/releases/tag/v0.1.1',
      },
    ],
    image: {
      src: '/journal/tokengochi.webp',
      alt: 'Tokengochi showing a thriving pet and a sick pet alongside Claude usage',
      width: 1232,
      height: 966,
    },
  },
  {
    date: '2026-11',
    category: 'Projects',
    title: 'PrivacyPods',
    paragraphs: [
      'What if your Mac could blur the screen you’ve just looked away from? PrivacyPods uses head direction from AirPods to decide which screen to cover. Losing the signal alone never triggers a lock.',
      'Prototype. The head tracking, blur and lock behaviour still need testing with paired AirPods.',
    ],
    projects: [
      {
        name: 'PrivacyPods',
        repo: 'privacypods',
      },
    ],
    links: [
      {
        label: 'v0.1.0',
        url: 'https://github.com/wezzcoetzee/privacypods/releases/tag/v0.1.0',
      },
    ],
    image: {
      src: '/journal/privacypods.webp',
      alt: 'PrivacyPods concept showing the same document sharp and blurred',
      width: 1920,
      height: 1200,
    },
  },
  {
    date: '2026-11',
    category: 'Projects',
    title: 'NZ Transport Planner',
    paragraphs: [
      'The question I need answered at work is “When do I leave my desk?” NZ Transport Planner checks Auckland’s bus timetable for direct routes and trips with one transfer, then counts down in the Mac menu bar.',
      'Miss the bus and it suggests the next one. Miss that one too and the reminders go quiet.',
    ],
    projects: [
      {
        name: 'NZ Transport Planner',
        repo: 'transport-planner-nz',
      },
    ],
    links: [
      {
        label: 'v0.1.1',
        url: 'https://github.com/wezzcoetzee/transport-planner-nz/releases/tag/v0.1.1',
      },
    ],
    image: {
      src: '/journal/transport-planner-nz.webp',
      alt: 'Auckland bus options and a countdown to leaving the office',
      width: 1920,
      height: 1200,
    },
  },
  {
    date: '2026-10',
    category: 'Projects',
    title: 'AgentVault',
    paragraphs: [
      'How do I let an agent sign in without handing it my password? In this prototype, Hermes asks for access. I can approve the request with Touch ID, and a separate browser enters the password.',
      'The agent gets a signed-in session. The password stays out of its conversation.',
    ],
    projects: [
      {
        name: 'AgentVault',
        repo: 'hermes-password-manager',
      },
    ],
    steps: ['Hermes asks', 'I approve', 'Browser signs in'],
    image: {
      src: '/journal/agentvault.svg',
      alt: 'AgentVault asks for approval before a browser signs in with a password from macOS Keychain',
      width: 960,
      height: 430,
    },
  },
  {
    date: '2026-10',
    category: 'Projects',
    title: 'Wezzkit',
    paragraphs: [
      'A collection of useful tools in one Chrome extension, including page capture and easier reading on GitHub.',
    ],
    projects: [
      {
        name: 'Wezzkit',
        repo: 'wezzkit',
      },
      {
        name: 'SnipSnapp',
        repo: 'snipsnapp',
        description:
          'The earlier extension that copies web pages as Markdown. I brought that workflow into Wezzkit.',
      },
    ],
  },
  {
    date: '2026-10',
    category: 'Projects',
    title: 'Gardena Plugin',
    paragraphs: [
      'A Homebridge plugin that lets me control Gardena Bluetooth watering devices from Apple Home.',
    ],
    projects: [
      {
        name: 'Gardena Plugin',
        repo: 'gardena-plugin',
      },
    ],
  },
  {
    date: '2026-09',
    category: 'Projects',
    title: 'Eufy Vacuum Plugin',
    paragraphs: [
      'A Homebridge plugin that connects Eufy Clean robot vacuums to Apple Home through Matter.',
    ],
    projects: [
      {
        name: 'Eufy Vacuum Plugin',
        repo: 'eufy-vacuum-plugin',
      },
    ],
  },
  {
    date: '2026-07',
    category: 'Projects',
    title: 'Four ways to automate a trade',
    paragraphs: [
      'I tried three approaches on Hyperliquid and built a recurring purchase bot for Solana.',
    ],
    projects: [
      {
        name: 'Copy Trade Bot',
        repo: 'copy-trade-bot',
        description: 'Follow positions taken by selected wallets.',
      },
      {
        name: 'Smart DCA Bot',
        repo: 'smart-dca-bot',
        description: 'Compare daily Bitcoin purchases of varying sizes with a fixed daily amount.',
      },
      {
        name: 'Moving Average Bot',
        repo: 'moving-average-bot',
        description: 'Use moving average crossovers to trigger trades.',
      },
      {
        name: 'Solana DCA Bot',
        repo: 'solana-dca-bot',
        description: 'Buy a chosen token with USDC on a schedule and send updates to Telegram.',
      },
    ],
  },
  {
    date: '2026-07',
    category: 'Projects',
    title: 'Hyperdash',
    paragraphs: [
      'An iPhone app for following Hyperliquid wallets. Widgets show what’s happening, and Face ID confirms each trade.',
    ],
    projects: [
      {
        name: 'Hyperdash',
        repo: 'hyperdash',
      },
    ],
  },
  {
    date: '2026-05',
    category: 'Projects',
    title: 'TradingView MCP Bridge',
    paragraphs: [
      'A bridge between Claude Code and TradingView Desktop for reading charts and working on Pine Script locally.',
    ],
    projects: [
      {
        name: 'TradingView MCP Bridge',
        repo: 'tradingview-mcp',
      },
    ],
  },
  {
    date: '2026-05',
    category: 'Projects',
    title: 'Hyperliquid Go SDK',
    paragraphs: [
      'I ported the Hyperliquid TypeScript SDK to Go. The test I cared about was whether the same action produced exactly the same bytes for signing in both languages.',
      'I captured examples from the TypeScript SDK and used them as fixtures for the Go tests. A one-byte difference is enough to fail the comparison.',
    ],
    projects: [
      {
        name: 'Hyperliquid Go SDK',
        repo: 'hyperliquid-go',
      },
    ],
    steps: ['Same action', 'TypeScript & Go', 'Compare bytes'],
  },
  {
    date: '2026-05',
    category: 'Projects',
    title: 'Hyperliquid CLI',
    paragraphs: [
      'A terminal client for Hyperliquid. Agents can inspect the command schema and read the results as JSON.',
    ],
    projects: [
      {
        name: 'Hyperliquid CLI',
        repo: 'hyperliquid-cli',
      },
    ],
  },
  {
    date: '2026-01',
    category: 'Projects',
    title: 'GRVT TypeScript SDK',
    paragraphs: [
      'A TypeScript client for the GRVT exchange with real-time market data over WebSockets. It runs in Deno, Node and Bun.',
    ],
    projects: [
      {
        name: 'GRVT TypeScript SDK',
        repo: 'grvt',
      },
    ],
    links: [
      {
        label: '0.1.0-alpha.1',
        url: 'https://github.com/wezzcoetzee/grvt/releases/tag/0.1.0-alpha.1',
      },
    ],
  },
  {
    date: '2026-01',
    category: 'Projects',
    title: 'Claude Code Config',
    paragraphs: ['The rules, hooks and skills I use with Claude Code, collected in one place.'],
    projects: [
      {
        name: 'Claude Code Config',
        repo: 'claude-code-config',
      },
    ],
  },
  {
    date: '2026-01',
    category: 'Projects',
    title: 'Trading Lab',
    archived: true,
    paragraphs: [
      'I built Trading Lab to test trading strategies against historical prices and see how changing the rules affected the results.',
    ],
    projects: [
      {
        name: 'Trading Lab',
        repo: 'tradinglab',
      },
    ],
  },
  {
    date: '2025-12',
    category: 'Projects',
    title: 'Email Verification',
    paragraphs: [
      'A Go service that divides email verification across a pool of workers so multiple checks can run at once.',
    ],
    projects: [
      {
        name: 'Email Verification',
        repo: 'email-verification',
      },
    ],
  },
  {
    date: '2024-09',
    category: 'Projects',
    title: 'What’s Risk Management',
    archived: true,
    paragraphs: [
      'I built a calculator to show how much of a trade depends on position size. Change the amount you’re willing to risk and see how it affects the size of the trade.',
    ],
    projects: [
      {
        name: 'What’s Risk Management',
        repo: 'whats-risk-management',
      },
    ],
  },
  {
    date: '2024-04',
    category: 'Projects',
    title: 'Uniswap V3 Arbitrage',
    paragraphs: [
      'An experiment comparing prices across Uniswap V3 liquidity pools to identify arbitrage opportunities.',
    ],
    projects: [
      {
        name: 'Uniswap V3 Arbitrage',
        repo: 'uniswap-v3-arbitrage',
      },
    ],
  },
  {
    date: '2024-01',
    category: 'Projects',
    title: 'A CV that prints cleanly',
    paragraphs: [
      'One configuration file supplies the information for the web page and the printed version.',
    ],
    projects: [
      {
        name: 'Printable CV',
        repo: 'printable-cv',
        description: 'The source for the reusable template.',
      },
    ],
    links: [
      {
        label: 'View my CV',
        url: 'https://cv.wezzcoetzee.com',
      },
    ],
  },
];
