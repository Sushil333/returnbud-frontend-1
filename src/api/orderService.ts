import { fetcher } from './fetcher';
export const placeOrder = (payload: any) => fetcher('POST', 'orders/PlaceOrder', payload, true);
export const orders = () => fetcher('GET', 'orders', null, true);