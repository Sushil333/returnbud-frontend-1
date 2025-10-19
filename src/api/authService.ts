import { fetcher } from './fetcher';
export const login = (payload: any) => fetcher('POST', 'auth/google', payload, false);