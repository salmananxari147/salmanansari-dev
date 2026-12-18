import knowledge from '@/generated/knowledge.json';
import { retrieve } from './retrieve';

export function lookupPortfolio(question, previous = '') {
  return retrieve(question, knowledge, previous);
}

export function answerFromPortfolio(question, previous = '') {
  return lookupPortfolio(question, previous).text;
}
