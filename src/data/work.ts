import type { Entry } from './journal';

export const WORK: Entry[] = [
  {
    date: '2026-04',
    category: 'Work',
    title: 'Leading Vello’s marketing platform',
    paragraphs: [
      'I became Tech Lead at IDEXX in April. I lead four engineers building the email and SMS campaign tools veterinary clinics use to reach pet owners.',
      'I’m also on the team building our software factory. Our Intent Spec Plan sets out the goal, the behaviour we expect and how the agent should approach the work.',
      'I want an engineer to pick any requirement and see what the agent checked, what passed and what still needs a human decision.',
      'I also build and distribute AI plugins and skills for teams across IDEXX.',
    ],
    projects: [
      {
        name: 'Vello (IDEXX)',
      },
    ],
  },
  {
    date: '2025-12',
    category: 'Work',
    title: 'Joining IDEXX in Auckland',
    paragraphs: [
      'I joined as a Senior Software Engineer and helped shape Vello’s marketing platform. I built MCP servers so teams could query platform usage and improved monitoring with Datadog.',
    ],
  },
  {
    date: '2025-06',
    category: 'Work',
    title: 'Eneco’s Virtual Power Plant',
    paragraphs: [
      'The assets we steered represented more than 50% of Dutch electricity demand. As Principal Software Engineer, I led four developers and two automation engineers and designed the platform to run across multiple regions.',
      'Onboarding a battery took six months. I led the investigation and designed the change that cut that to two weeks.',
      'I also designed our hosting migration strategy and helped teams agree on engineering standards for Claude Code and GitHub Copilot.',
    ],
    projects: [
      {
        name: 'Eneco Virtual Power Plant',
      },
    ],
    links: [
      {
        label: 'My work at Eneco',
        url: 'https://cv.wezzcoetzee.com',
      },
    ],
    diagram: 'onboarding',
  },
  {
    date: '2024-08',
    category: 'Work',
    title: 'Joining Eneco directly',
    paragraphs: [
      'After two years with Capgemini, I joined Eneco as a Senior Software Engineer and Tech Lead. I led the integration design for the new SCADA system, which monitors and controls equipment.',
      'I designed layers 3, 3.5 and 4 of the Purdue model for the plant and coached engineers as we replaced the previous control system.',
    ],
  },
  {
    date: '2024-01',
    category: 'Work',
    title: 'From grid demand to instructions',
    paragraphs: [
      'I moved into the technical lead role at Eneco through Capgemini. We combined live readings and schedules to calculate setpoints, the instructions that tell each energy asset how to respond.',
    ],
    steps: ['Live data', 'Setpoints', 'Assets'],
  },
  {
    date: '2022-03',
    category: 'Work',
    title: 'From Durban to the Netherlands',
    paragraphs: [
      'I joined Capgemini as a Managing Consultant and started at Eneco as a Senior Software Engineer. I worked on bringing new energy assets onto the platform before joining the team responsible for real-time control.',
      'At Capgemini I helped improve interviews and led an initiative to recruit engineers from South Africa.',
    ],
  },
  {
    date: '2020-03',
    category: 'Work',
    title: 'Starting Web Next',
    paragraphs: [
      'I founded Web Next in March 2020. I still run it today, and it’s where I’m preparing to launch my next SaaS product.',
      'For RCL Foods in South Africa, I built four progressive web apps, including two loyalty platforms, a people management app and a rewards platform with an insurance integration.',
    ],
    projects: [
      {
        name: 'Bobtail',
        description: 'Customers could upload purchases and claim insurance payouts.',
      },
      {
        name: 'Ultra Pet',
        description: 'Customers could submit proof of purchase to qualify for insurance benefits.',
      },
    ],
    links: [
      {
        label: 'Web Next',
        url: 'https://www.linkedin.com/company/webdotnext/',
      },
    ],
  },
  {
    date: '2019-10',
    category: 'Work',
    title: 'A faster casino lobby',
    paragraphs: [
      'I became a technical lead at Derivco. To speed up the lobby, I put one API in front of several backend systems, cached responses and changed the Angular app to load features only when people opened them. I led the rollout of feature flags and coached developers and automation engineers.',
    ],
  },
  {
    date: '2017-11',
    category: 'Work',
    title: 'Playing games to test the maths',
    paragraphs: [
      'As a developer at Derivco, I wrote software that simulated gameplay so we could check the mathematical models behind the games. The simulations helped us meet regulatory requirements.',
      'I also automated the creation of npm packages from Swagger documentation so teams could integrate with each other’s APIs.',
    ],
  },
  {
    date: '2017',
    category: 'Work',
    title: 'Finding a meeting room for an office of 2,000',
    paragraphs: [
      'I built a mobile app to find, book and manage meeting rooms in our Durban office. It won Derivco’s Tesla Innovation Award.',
    ],
    diagram: 'office',
  },
  {
    date: '2016-11',
    category: 'Work',
    title: 'A virtual machine in half an hour',
    paragraphs: [
      'Provisioning a virtual machine at Derivco used to take four to six hours. I built a platform that cut that wait to 30 minutes.',
    ],
  },
  {
    date: '2015-10',
    category: 'Work',
    title: 'Joining Derivco',
    paragraphs: [
      'I joined Derivco in Durban as a junior developer. I looked after the internal software people used to report incidents and track support tickets. I also upgraded legacy applications to .NET Framework 4.6.2.',
    ],
  },
  {
    date: '2014-02',
    category: 'Work',
    title: 'My first engineering job',
    paragraphs: [
      'I started at CompRSA in Port Elizabeth, South Africa. I helped build software that tracked charitable donations, including the hours people volunteered. I also set up website monitoring for our clients with New Relic.',
    ],
    links: [
      {
        label: 'Full CV',
        url: 'https://cv.wezzcoetzee.com',
      },
    ],
  },
];
