import type { DoodleName } from 'src/components/Doodle/Doodle';

export type ProjectKind = 'app' | 'open-source' | 'talk';

interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  kind: ProjectKind;
  doodle: DoodleName;
  description: string;
  links: [ProjectLink, ...ProjectLink[]];
}

export const projectKindLabels: Record<ProjectKind, string> = {
  'open-source': 'Open source',
  app: 'Apps and sites',
  talk: 'Talks and writing',
};

export const projects: Project[] = [
  {
    id: 'rsvp-keeper',
    name: 'RSVP Keeper',
    kind: 'app',
    doodle: 'envelope',
    description:
      "Easily accept RSVP's for your Wedding, Shower, Bar Mitzvah, or any other upcoming event. Simple for you to set up, easy for your guests to fill out.",
    links: [{ label: 'View website', href: 'https://www.rsvpkeeper.com' }],
  },
  {
    id: 'link-control',
    name: 'Link Control',
    kind: 'app',
    doodle: 'chain',
    description:
      'Link control is an extension that lets you adjust the color of your previously viewed links.',
    links: [
      {
        label: 'View in Chrome Web Store',
        href: 'https://chrome.google.com/webstore/detail/link-control/dibehcgiapedhoehgpinmkdmahlheekc',
      },
    ],
  },
  {
    id: 'file-upload-with-preview',
    name: 'file-upload-with-preview',
    kind: 'open-source',
    doodle: 'picture',
    description:
      'Simple file-upload utility that shows a preview of the uploaded image. Written in TypeScript. No dependencies. Works well with or without a framework.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/johndatserakis/file-upload-with-preview',
      },
      {
        label: 'View live demo',
        href: 'https://johndatserakis.github.io/file-upload-with-preview',
      },
    ],
  },
  {
    id: 'find-the-state',
    name: 'Find the State',
    kind: 'open-source',
    doodle: 'map',
    description: 'Find all the States in the contiguous USA on a map. Simple enough..',
    links: [
      { label: 'View live', href: 'https://find-the-state.netlify.app' },
      {
        label: 'View Frontend on GitHub',
        href: 'https://github.com/johndatserakis/find-the-state-ui',
      },
      {
        label: 'View Backend on GitHub',
        href: 'https://github.com/johndatserakis/find-the-state-api',
      },
    ],
  },
  {
    id: 'vue-navigation-bar',
    name: 'vue-navigation-bar',
    kind: 'open-source',
    doodle: 'compass',
    description: 'A simple, pretty navbar for your Vue projects.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/vue-navigation-bar' },
      { label: 'View live demo', href: 'https://johndatserakis.github.io/vue-navigation-bar' },
    ],
  },
  {
    id: 'spendstate',
    name: 'SpendState',
    kind: 'app',
    doodle: 'coin',
    description: 'Coasts cost. Find companies that sell American-made products.',
    links: [{ label: 'View website', href: 'https://www.spendstate.com' }],
  },
  {
    id: 'views-on-vue-125',
    name: 'Guest on the Views on Vue podcast',
    kind: 'talk',
    doodle: 'microphone',
    description: 'VoV 125: React and Typescript for a Vue developer with John Datserakis',
    links: [
      {
        label: 'Listen to the Podcast',
        href: 'https://podcasts.apple.com/us/podcast/vov-125-react-typescript-for-vue-developer-john-datserakis/id1364741105?i=1000495398406',
      },
    ],
  },
  {
    id: 'react-mailchimp-email-signup-form',
    name: 'react-mailchimp-email-signup-form',
    kind: 'open-source',
    doodle: 'mailbox',
    description: 'Easily collect email signups using MailChimp in your React projects.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/johndatserakis/react-mailchimp-email-signup-form',
      },
      {
        label: 'View live demo',
        href: 'https://johndatserakis.github.io/react-mailchimp-email-signup-form',
      },
    ],
  },
  {
    id: 'vue-mailchimp-email-signup-form',
    name: 'vue-mailchimp-email-signup-form',
    kind: 'open-source',
    doodle: 'stamp',
    description: 'Easily collect email signups using MailChimp in your Vue projects.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/johndatserakis/vue-mailchimp-email-signup-form',
      },
      {
        label: 'View live demo',
        href: 'https://johndatserakis.github.io/vue-mailchimp-email-signup-form',
      },
    ],
  },
  {
    id: 'vue-video-section',
    name: 'vue-video-section',
    kind: 'open-source',
    doodle: 'videotape',
    description:
      'A simple video header/section component for Vue. Good for video backgrounds and overlaying content on them.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/vue-video-section' },
      { label: 'View live demo', href: 'https://johndatserakis.github.io/vue-video-section' },
    ],
  },
  {
    id: 'bloom-website',
    name: 'bloom. website',
    kind: 'app',
    doodle: 'flower',
    description:
      'Website for the Boston band bloom. - a duo formed by Matt Dipietro and Torre Cioffi in mid 2017.',
    links: [{ label: 'View website', href: 'https://dreamy-bose-8eac92.netlify.app' }],
  },
  {
    id: 'vue-mock-layout',
    name: 'vue-mock-layout',
    kind: 'open-source',
    doodle: 'blueprint',
    description: 'Easily mock the layout of your Vue apps.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/vue-mock-layout' },
      { label: 'View live demo', href: 'https://johndatserakis.github.io/vue-mock-layout' },
    ],
  },
  {
    id: 'vue-screen-size',
    name: 'vue-screen-size',
    kind: 'open-source',
    doodle: 'ruler',
    description: 'Get easy and reactive access to the width and height of your screen.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/vue-screen-size' },
      { label: 'View live demo', href: 'https://johndatserakis.github.io/vue-screen-size' },
    ],
  },
  {
    id: 'views-on-vue-045',
    name: 'Guest on the Views on Vue podcast',
    kind: 'talk',
    doodle: 'headphones',
    description:
      'VoV 045: Comparing the React and Vue Ecosystems with a Real-World SPA with John Datserakis',
    links: [
      {
        label: 'Listen to the Podcast',
        href: 'https://podcasts.apple.com/np/podcast/vov-045-comparing-react-vue-ecosystems-real-world-spa/id1364741105?i=1000428351571',
      },
    ],
  },
  {
    id: 'best-meta',
    name: 'Best Meta',
    kind: 'app',
    doodle: 'medal',
    description: 'Best Meta makes it easy to browse the most popular products on Amazon.',
    links: [{ label: 'View Project', href: 'https://www.bestmeta.com' }],
  },
  {
    id: 'guest-blog-post-for-vuejsdevelopers-com',
    name: 'Guest blog post for vuejsdevelopers.com',
    kind: 'talk',
    doodle: 'typewriter',
    description: 'Comparing the React and Vue Ecosystems with a Real-World SPA',
    links: [
      {
        label: 'Read the post',
        href: 'https://vuejsdevelopers.com/2018/09/04/comparing-vue-and-react',
      },
    ],
  },
  {
    id: 'vue-programmatic-invisible-google-recaptcha',
    name: 'vue-programmatic-invisible-google-recaptcha',
    kind: 'open-source',
    doodle: 'key',
    description:
      'A simple invisible Google reCAPTCHA component focused solely on programmatic invocation.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/johndatserakis/vue-programmatic-invisible-google-recaptcha',
      },
      {
        label: 'View live demo',
        href: 'https://johndatserakis.github.io/vue-programmatic-invisible-google-recaptcha',
      },
    ],
  },
  {
    id: 'koa-react-notes-web',
    name: 'koa-react-notes-web',
    kind: 'open-source',
    doodle: 'notebook',
    description:
      'A simple SPA built using Koa (2.5.1) as the backend and React (16.4.1) as the frontend. Features MySQL integration, user authentication, CRUD note actions, and more.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/koa-react-notes-web' },
      { label: 'View live demo', href: 'https://koa-react-notes-web.innermonkdesign.com' },
    ],
  },
  {
    id: 'the-house-cup',
    name: 'The House Cup',
    kind: 'app',
    doodle: 'trophy',
    description: 'The easiest way to track your competitions.',
    links: [{ label: 'View Project', href: 'https://thehousecupapp.com' }],
  },
  {
    id: 'vue-countable',
    name: 'vue-countable',
    kind: 'open-source',
    doodle: 'abacus',
    description:
      'Vue binding for countable.js. Provides real-time paragraph, sentence, word, and character counting.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/vue-countable' },
      { label: 'View live demo', href: 'https://johndatserakis.github.io/vue-countable' },
    ],
  },
  {
    id: 'chrome-ribbon-reminder',
    name: 'chrome-ribbon-reminder',
    kind: 'open-source',
    doodle: 'ribbon',
    description:
      'A Chrome extension written using Vue and Async/Await. Uses a popup display and changes badge counts.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/chrome-ribbon-reminder' },
      {
        label: 'View in Chrome Web Store',
        href: 'https://chrome.google.com/webstore/detail/ribbon-reminder/ahdegcekcodbkojmccabgmfcfddabnbd?authuser=2',
      },
    ],
  },
  {
    id: 'vue-simple-context-menu',
    name: 'vue-simple-context-menu',
    kind: 'open-source',
    doodle: 'pointer',
    description:
      'Simple context-menu component built for Vue. Works well with both left and right clicks. Nothing too fancy, just works and is simple to use.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/johndatserakis/vue-simple-context-menu',
      },
      { label: 'View live demo', href: 'https://johndatserakis.github.io/vue-simple-context-menu' },
    ],
  },
  {
    id: 'modern-webpack-starter',
    name: 'modern-webpack-starter',
    kind: 'open-source',
    doodle: 'crate',
    description:
      'A modern JavaScript starter using Webpack 4. Made in a simple way - good for learning or starting a new project without having to rollout cli-auto-builders.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/modern-webpack-starter' },
      { label: 'View live demo', href: 'https://modern-webpack-starter.innermonkdesign.com' },
    ],
  },
  {
    id: 'vue-cookie-accept-decline',
    name: 'vue-cookie-accept-decline',
    kind: 'open-source',
    doodle: 'cookie',
    description:
      'Show a banner with text, a decline button, and an accept button on your page. Remembers selection using cookies. Emits an event with current selection and on creation. Good for GDPR requirements.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/johndatserakis/vue-cookie-accept-decline',
      },
      {
        label: 'View live demo',
        href: 'https://johndatserakis.github.io/vue-cookie-accept-decline',
      },
    ],
  },
  {
    id: 'koa-vue-notes-web',
    name: 'koa-vue-notes-web',
    kind: 'open-source',
    doodle: 'document',
    description:
      'A simple SPA built using Koa (2.5.1) as the backend and Vue (2.5.16) as the frontend. Features MySQL integration, user authentication, CRUD note actions, and Vuex store modules.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/koa-vue-notes-web' },
      { label: 'View live demo', href: 'https://koa-vue-notes-web.innermonkdesign.com' },
    ],
  },
  {
    id: 'john-datserakis-website',
    name: 'John Datserakis Website',
    kind: 'open-source',
    doodle: 'house',
    description: 'This website! Written using React, TypeScript, and Vite. Go ahead and fork it!',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/johndatserakis-dot-com' },
      { label: 'View live demo', href: 'https://www.johndatserakis.com' },
    ],
  },
  {
    id: 'koa-vue-notes-api',
    name: 'koa-vue-notes-api',
    kind: 'open-source',
    doodle: 'plug',
    description:
      'A simple SPA built using Koa (2.5.1) as the backend and Vue (2.5.16) as the frontend. Features MySQL integration, user authentication, CRUD note actions, and Vuex store modules.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/koa-vue-notes-api' },
      { label: 'View live demo', href: 'https://koa-vue-notes-web.innermonkdesign.com' },
    ],
  },
  {
    id: 'nickeys-pizza-website',
    name: "Nickey's Pizza Website",
    kind: 'app',
    doodle: 'pizza',
    description:
      'Every pizza is hand-made. Every sub is cooked to order. The same way for 40 years.',
    links: [{ label: 'View Project', href: 'https://nickeyspizza.com' }],
  },
  {
    id: 'koa-vue-notes-project',
    name: 'koa-vue-notes-project',
    kind: 'open-source',
    doodle: 'briefcase',
    description:
      'A single repo containing both the koa-vue-notes-api and koa-vue-notes-web projects.',
    links: [
      { label: 'View on GitHub', href: 'https://github.com/johndatserakis/koa-vue-notes-project' },
      { label: 'View live demo', href: 'https://koa-vue-notes-web.innermonkdesign.com' },
    ],
  },
  {
    id: 'the-hiphographies',
    name: 'The Hiphographies',
    kind: 'app',
    doodle: 'boombox',
    description: 'A Music Museum.',
    links: [{ label: 'View Project', href: 'https://thehiphographies.com' }],
  },
  {
    id: 'recordplayer',
    name: 'RecordPlayer',
    kind: 'open-source',
    doodle: 'turntable',
    description: 'Emulate a record player in Sprite Kit using Swift and Xcode.',
    links: [{ label: 'View on GitHub', href: 'https://github.com/johndatserakis/RecordPlayer' }],
  },
];
