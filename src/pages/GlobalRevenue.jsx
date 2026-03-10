import { useState } from 'react';
import { useGlobalAdmin } from '../contexts/GlobalAdminContext';
import Table from '../components/ui/Table';
import Select from '../components/ui/Select';
import Input from '../components/ui/Input';
import { 
  HiCurrencyDollar,
  HiCheckCircle,
  HiXCircle
} from 'react-icons/hi';

const GlobalRevenue = () => {
  const { transactions, getStats } = useGlobalAdmin();
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDate, setFilterDate] = useState('all');
  const stats = getStats();

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesStatus = filterStatus === 'all' || transaction.status === filterStatus;
    const matchesDate = filterDate === 'all' || transaction.date === filterDate;
    return matchesStatus && matchesDate;
  });

  const totalRevenue = filteredTransactions
    .filter((t) => t.status === 'success')
    .reduce((sum, t) => sum + t.amount, 0);

  const successCount = filteredTransactions.filter((t) => t.status === 'success').length;
  const failedCount = filteredTransactions.filter((t) => t.status === 'failed').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Payments & Revenue</h1>
        <p className="text-sm text-gray-600 mt-2">Track transactions and revenue</p>
      </div>

      {/* Revenue Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Revenue</p>
              <p className="text-3xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</p>
            </div>
            <div className="bg-green-500 rounded-xl p-3 text-white">
              <HiCurrencyDollar className="w-6 h-6" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Successful</p>
              <p className="text-3xl font-bold text-gray-900">{successCount}</p>
            </div>
            <div className="bg-green-500 rounded-xl p-3 text-white">
              <HiCheckCircle className="w-6 h-6" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Failed</p>
              <p className="text-3xl font-bold text-gray-900">{failedCount}</p>
            </div>
            <div className="bg-red-500 rounded-xl p-3 text-white">
              <HiXCircle className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'success', label: 'Success' },
              { value: 'failed', label: 'Failed' },
            ]}
          />
          <Input
            label="Date"
            type="date"
            value={filterDate === 'all' ? '' : filterDate}
            onChange={(e) => setFilterDate(e.target.value || 'all')}
          />
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Transaction ID</Table.Head>
              <Table.Head>Student</Table.Head>
              <Table.Head>Course</Table.Head>
              <Table.Head>Amount</Table.Head>
              <Table.Head>Status</Table.Head>
              <Table.Head>Date</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <Table.Row key={transaction.id}>
                  <Table.Cell>
                    <span className="font-mono text-xs text-gray-600">
                      {transaction.transactionId}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="font-medium text-gray-900">{transaction.studentName}</div>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="text-gray-600">{transaction.courseName}</div>
                  </Table.Cell>
                  <Table.Cell className="font-medium">${transaction.amount.toFixed(2)}</Table.Cell>
                  <Table.Cell>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        transaction.status === 'success'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {transaction.status === 'success' ? (
                        <>
                          <HiCheckCircle className="w-3 h-3 mr-1" />
                          Success
                        </>
                      ) : (
                        <>
                          <HiXCircle className="w-3 h-3 mr-1" />
                          Failed
                        </>
                      )}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    {new Date(transaction.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Table.Cell>
                </Table.Row>
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={6} className="text-center py-12">
                  <p className="text-gray-500">No transactions found.</p>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>
    </div>
  );
};

export default GlobalRevenue;

