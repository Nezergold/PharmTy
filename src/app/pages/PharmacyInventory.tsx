import { useState } from 'react';
import { Plus, Edit, Trash2, Package, DollarSign, FileText } from 'lucide-react';

interface Medicine {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  requiresPrescription: boolean;
  description: string;
}

export function PharmacyInventory() {
  const [medicines, setMedicines] = useState<Medicine[]>([
    {
      id: '1',
      name: 'Paracetamol 500mg',
      category: 'Pain Relief',
      price: 5.99,
      stock: 150,
      requiresPrescription: false,
      description: 'Effective pain relief and fever reduction',
    },
    {
      id: '2',
      name: 'Amoxicillin 250mg',
      category: 'Antibiotics',
      price: 15.99,
      stock: 75,
      requiresPrescription: true,
      description: 'Antibiotic for bacterial infections',
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newMedicine, setNewMedicine] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    requiresPrescription: false,
    description: '',
  });

  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    const medicine: Medicine = {
      id: Date.now().toString(),
      name: newMedicine.name,
      category: newMedicine.category,
      price: parseFloat(newMedicine.price),
      stock: parseInt(newMedicine.stock),
      requiresPrescription: newMedicine.requiresPrescription,
      description: newMedicine.description,
    };
    setMedicines([...medicines, medicine]);
    setNewMedicine({
      name: '',
      category: '',
      price: '',
      stock: '',
      requiresPrescription: false,
      description: '',
    });
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    setMedicines(medicines.filter(m => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl mb-2">Inventory Management</h1>
            <p className="text-gray-600">Manage your medicines and stock levels</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Medicine
          </button>
        </div>

        {showAddForm && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-xl mb-6">Add New Medicine</h2>
            <form onSubmit={handleAddMedicine} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Medicine Name *</label>
                  <input
                    type="text"
                    value={newMedicine.name}
                    onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="e.g., Paracetamol 500mg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Category *</label>
                  <select
                    value={newMedicine.category}
                    onChange={(e) => setNewMedicine({ ...newMedicine, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Pain Relief">Pain Relief</option>
                    <option value="Antibiotics">Antibiotics</option>
                    <option value="Allergy">Allergy</option>
                    <option value="Digestive Health">Digestive Health</option>
                    <option value="Diabetes">Diabetes</option>
                    <option value="Blood Pressure">Blood Pressure</option>
                    <option value="Vitamins">Vitamins</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Price (₦) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newMedicine.price}
                    onChange={(e) => setNewMedicine({ ...newMedicine, price: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Stock Quantity *</label>
                  <input
                    type="number"
                    value={newMedicine.stock}
                    onChange={(e) => setNewMedicine({ ...newMedicine, stock: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="0"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Description</label>
                <textarea
                  value={newMedicine.description}
                  onChange={(e) => setNewMedicine({ ...newMedicine, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  rows={3}
                  placeholder="Medicine description..."
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="prescription"
                  checked={newMedicine.requiresPrescription}
                  onChange={(e) => setNewMedicine({ ...newMedicine, requiresPrescription: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-600"
                />
                <label htmlFor="prescription" className="text-gray-700">
                  Requires Prescription
                </label>
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Medicine
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-xl">Your Medicines ({medicines.length})</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                    Medicine
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                    Prescription
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {medicines.map(medicine => (
                  <tr key={medicine.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p>{medicine.name}</p>
                        <p className="text-sm text-gray-500">{medicine.description}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">{medicine.category}</td>
                    <td className="px-6 py-4 text-blue-600">₦{medicine.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          medicine.stock > 50
                            ? 'bg-green-100 text-green-800'
                            : medicine.stock > 0
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {medicine.stock} units
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {medicine.requiresPrescription ? (
                        <FileText className="w-5 h-5 text-amber-500" />
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="text-blue-600 hover:text-blue-700">
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(medicine.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
