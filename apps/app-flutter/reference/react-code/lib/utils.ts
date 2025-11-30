import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: clsx.ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(amount);
}