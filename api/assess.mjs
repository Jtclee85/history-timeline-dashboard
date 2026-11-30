import {assess, handleRequest} from '../lib/review.mjs';

export function POST(request) {
  return handleRequest(request, ({key, posts}) => assess(key, posts), 'openai');
}
