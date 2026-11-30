import {boards, handleRequest} from '../lib/review.mjs';

export function POST(request) {
  return handleRequest(request, ({key}) => boards(key), 'padlet');
}
