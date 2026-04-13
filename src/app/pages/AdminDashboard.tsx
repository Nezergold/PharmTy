import { useState } from 'react';
import { Users, Store, Package, TrendingUp, CheckCircle, Clock, XCircle } from 'lucide-react';
import { pharmacies } from '../data/mockData';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'pharmacies' | 'orders'>('overview');

  const stats = {
    totalPharmacies: pharmacies.length,
    approvedPharmacies: pharmacies.filter(p => p.status === 'approved').length,
    pendingPharmacies: pharmacies.filter(p => p.status === 'pending').length,
    totalOrders: pharmacies.reduce((sum, p) => sum + p.totalOrders, 0),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage pharmacies, users, and platform operations</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Store className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-gray-500">Total Pharmacies</p>
                <p className="text-2xl">{stats.totalPharmacies}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-gray-500">Approved</p>
                <p className="text-2xl">{stats.approvedPharmacies}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-gray-500">Pending</p>
                <p className="text-2xl">{stats.pendingPharmacies}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-gray-500">Total Orders</p>
                <p className="text-2xl">{stats.totalOrders}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm">
          <div className="border-b">
            <div className="flex gap-4 px-6">
              {[
                { key: 'overview', label: 'Overview' },
                { key: 'pharmacies', label: 'Pharmacies' },
                { key: 'orders', label: 'Orders' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`py-4 px-4 border-b-2 transition-colors ${
                    activeTab === tab.key
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'overview' && (
            <div className="p-6">
              <h3 className="text-xl mb-6">Platform Overview</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border rounded-lg p-6">
                  <h4 className="mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Revenue Growth
                  </h4>
                  <p className="text-3xl text-green-600 mb-2">+32%</p>
                  <p className="text-gray-500">Compared to last month</p>
                </div>
                <div className="border rounded-lg p-6">
                  <h4 className="mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Active Users
                  </h4>
                  <p className="text-3xl text-blue-600 mb-2">12,847</p>
                  <p className="text-gray-500">Across all pharmacies</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pharmacies' && (
            <div className="p-6">
              <h3 className="text-xl mb-6">Pharmacy Management</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Pharmacy
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Contact
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Orders
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {pharmacies.map(pharmacy => (
                      <tr key={pharmacy.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <p>{pharmacy.name}</p>
                            <p className="text-sm text-gray-500">{pharmacy.id}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm">
                            <p>{pharmacy.email}</p>
                            <p className="text-gray-500">{pharmacy.phone}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {pharmacy.address}
                        </td>
                        <td className="px-6 py-4">{pharmacy.totalOrders}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm ${
                              pharmacy.status === 'approved'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {pharmacy.status.charAt(0).toUpperCase() + pharmacy.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {pharmacy.status === 'pending' ? (
                            <div className="flex gap-2">
                              <button className="text-green-600 hover:text-green-700">
                                Approve
                              </button>
                              <button className="text-red-600 hover:text-red-700">
                                Reject
                              </button>
                            </div>
                          ) : (
                            <button className="text-blue-600 hover:text-blue-700">
                              View Details
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="p-6">
              <h3 className="text-xl mb-6">Order Management</h3>
              <p className="text-gray-500">Order management features coming soon...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
