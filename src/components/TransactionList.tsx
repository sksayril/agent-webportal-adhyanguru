import { CheckCircle, Clock } from 'lucide-react';

interface Transaction {
  id: number;
  user: string;
  type: string;
  amount: number;
  status: string;
  date: string;
}

interface TransactionListProps {
  transactions: Transaction[];
}

export default function TransactionList({ transactions }: TransactionListProps) {
  return (
    <div className="space-y-4">
      {transactions.map((transaction) => (
        <div key={transaction.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-medium text-gray-700">
              {transaction.user.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-gray-900">{transaction.user}</p>
                <p className="text-sm text-gray-500">{transaction.type}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">${transaction.amount.toFixed(2)}</p>
                <div className="flex items-center gap-1 justify-end mt-1">
                  {transaction.status === 'completed' ? (
                    <>
                      <CheckCircle size={14} className="text-green-500" />
                      <span className="text-xs text-green-500 capitalize">{transaction.status}</span>
                    </>
                  ) : (
                    <>
                      <Clock size={14} className="text-orange-500" />
                      <span className="text-xs text-orange-500 capitalize">{transaction.status}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-1">{transaction.date}</p>
          </div>
        </div>
      ))}
      <button className="w-full text-center text-sm text-teal-500 font-medium hover:text-teal-600 pt-2">
        View more details
      </button>
    </div>
  );
}
