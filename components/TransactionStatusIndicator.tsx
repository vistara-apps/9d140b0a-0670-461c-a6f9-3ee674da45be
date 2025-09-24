'use client';

import { CheckCircle, Clock, XCircle } from 'lucide-react';

interface TransactionStatusIndicatorProps {
  status: 'pending' | 'success' | 'error';
  message?: string;
}

export function TransactionStatusIndicator({ 
  status, 
  message 
}: TransactionStatusIndicatorProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          color: 'text-yellow-500',
          bgColor: 'bg-yellow-500/20',
          text: message || 'Transaction pending...',
        };
      case 'success':
        return {
          icon: CheckCircle,
          color: 'text-green-500',
          bgColor: 'bg-green-500/20',
          text: message || 'Transaction successful!',
        };
      case 'error':
        return {
          icon: XCircle,
          color: 'text-red-500',
          bgColor: 'bg-red-500/20',
          text: message || 'Transaction failed',
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <div className={`flex items-center space-x-3 p-3 rounded-md ${config.bgColor} animate-fade-in`}>
      <Icon className={`w-5 h-5 ${config.color} ${status === 'pending' ? 'animate-spin' : ''}`} />
      <span className="text-sm text-white">{config.text}</span>
    </div>
  );
}
