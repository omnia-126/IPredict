import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { FileText, Download, Filter, Search, Calendar, ChevronDown, CheckCircle } from 'lucide-react';

function Reports() {
  const { alerts } = useData();
  const [exporting, setExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  // We use alerts as the basis for our report data
  const reportData = alerts;

  const handleExport = (format) => {
    setExporting(true);
    setExportSuccess(false);

    // Simulate export delay
    setTimeout(() => {
      setExporting(false);
      setExportSuccess(true);

      // Hide success message after 3 seconds
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-32">
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Reports generator</h2>
            <p className="text-slate-500 mt-2">Generate, view, and export system performance data</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => handleExport('csv')}
              disabled={exporting}
              className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 disabled:opacity-50"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
            <button
              onClick={() => handleExport('pdf')}
              disabled={exporting}
              className="px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 flex items-center gap-2 shadow-sm shadow-blue-200 disabled:opacity-50 transition-all"
            >
              <FileText className="w-4 h-4" /> Generate PDF
            </button>
          </div>
        </div>

        {exportSuccess && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3 text-emerald-800 transition-all">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <span className="text-sm font-medium">Report generated and downloaded successfully.</span>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-4 mb-6">
          <div className="flex bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex-grow max-w-md items-center">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input type="text" placeholder="Search reports..." className="bg-transparent border-none outline-none text-sm w-full" />
          </div>

          <div className="flex gap-2 ml-auto">
            <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
              <Calendar className="w-4 h-4" /> This Week <ChevronDown className="w-3 h-3" />
            </button>
            <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
              <Filter className="w-4 h-4" /> All Types <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs">ID</th>
                  <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs">Date/Time</th>
                  <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs">Event Type</th>
                  <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs">Source</th>
                  <th className="px-6 py-4 font-medium uppercase tracking-wider text-xs">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reportData.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{item.id}</td>
                    <td className="px-6 py-4 text-slate-500">{item.triggeredAt}</td>
                    <td className="px-6 py-4 text-slate-700">System Alert - {item.severity}</td>
                    <td className="px-6 py-4 text-slate-500">{item.deviceName}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' :
                          item.status === 'Acknowledged' ? 'bg-blue-100 text-blue-700' :
                            'bg-slate-100 text-slate-700'
                        }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {reportData.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                      No data available for the selected period
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-slate-200 flex justify-between items-center text-sm text-slate-500">
            <span>Showing {reportData.length} entries</span>
            <div className="flex gap-1">
              <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
              <button className="px-3 py-1 bg-blue-50 text-blue-600 font-medium rounded">1</button>
              <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50" disabled>Next</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Reports;
