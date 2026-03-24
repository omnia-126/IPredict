import React from 'react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { Users, Activity, AlertTriangle, Cpu, TrendingUp, Clock, AlertCircle } from 'lucide-react';

function Dashboard() {
  const { devices, users, sensors, alerts } = useData();
  const { currentUser } = useAuth();

  const totalDevices = devices.length;
  const activeUsers = users.filter(u => u.status === 'Active').length;
  const totalSensors = sensors.length;
  const activeAlerts = alerts.filter(a => a.status !== 'Resolved').length;

  // Basic mock data for recent alerts
  const recentAlerts = alerts.slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-32">
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Dashboard</h2>
          <p className="text-slate-500 mt-2">Welcome back, {currentUser?.name || 'Admin'}!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Devices Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-sm font-bold text-slate-500 tracking-wider">TOTAL DEVICES</span>
              <div className="p-2 bg-blue-50 rounded-lg">
                <Cpu className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-4xl font-black text-slate-800">{totalDevices}</div>
              <div className="text-xs font-medium mt-2 text-blue-600 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> Active and tracked
              </div>
            </div>
          </div>

          {/* Users Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-sm font-bold text-slate-500 tracking-wider">ACTIVE USERS</span>
              <div className="p-2 bg-indigo-50 rounded-lg">
                <Users className="w-5 h-5 text-indigo-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-4xl font-black text-slate-800">{activeUsers}</div>
              <div className="text-xs font-medium mt-2 text-slate-500 flex items-center gap-1">
                Out of {users.length} total
              </div>
            </div>
          </div>

          {/* Sensors Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-sm font-bold text-slate-500 tracking-wider">TOTAL SENSORS</span>
              <div className="p-2 bg-emerald-50 rounded-lg">
                <Activity className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-4xl font-black text-slate-800">{totalSensors}</div>
              <div className="text-xs font-medium mt-2 text-emerald-600 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> All systems normal
              </div>
            </div>
          </div>

          {/* Alerts Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-sm font-bold text-slate-500 tracking-wider">ACTIVE ALERTS</span>
              <div className="p-2 bg-red-50 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-4xl font-black text-slate-800">{activeAlerts}</div>
              <div className="text-xs font-medium mt-2 text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Requires attention
              </div>
            </div>
          </div>
        </div>

        {/* Lower Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Placeholder */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900">System Activity Overview</h3>
            </div>
            <div className="h-[300px] w-full flex items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <div className="text-center">
                <Activity className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-500">Live chart will be rendered here.</p>
                <p className="text-xs text-slate-400">Waiting for live sensor data stream...</p>
              </div>
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 line-clamp-2 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900">Recent Alerts</h3>
            </div>
            <div className="space-y-4">
              {recentAlerts.length > 0 ? recentAlerts.map(alert => (
                <div key={alert.id} className="p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${alert.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                        alert.severity === 'Warning' ? 'bg-orange-100 text-orange-700' :
                          'bg-blue-100 text-blue-700'
                      }`}>
                      {alert.severity}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {alert.triggeredAt}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">{alert.deviceName}</h4>
                  <p className="text-xs text-slate-500 whitespace-normal ">{alert.triggerReason}</p>
                </div>
              )) : (
                <div className="text-center py-8 text-slate-500 text-sm">No recent alerts.</div>
              )}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default Dashboard;
