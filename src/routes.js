import { environments, products } from './content.js';

export const pressPath = '/news/redqueen-funding';
export const titles = {
  '/team': 'Team',
  [pressPath]: 'RedQueen Fund investment',
  '/platform':'Platform','/use-cases':'Use cases','/demo':'Public demo','/pricing':'Pilot & pricing',
  '/pilot':'Request a paid pilot','/about':'About','/trust':'Trust','/contact':'Contact',
  '/methodology':'Methodology','/sign-in':'Sign in','/feedback':'Preview feedback',
  '/resources/example-record':'Example record','/resources/evaluation-scorecard':'Evaluation scorecard',
  '/sources':'Research sources','/privacy':'Privacy','/terms':'Terms',
  ...Object.fromEntries(products.map(item=>['/products/' + item.slug,item.name])),
  ...Object.fromEntries(environments.map(item=>['/use-cases/' + item.slug,item.name]))
};

